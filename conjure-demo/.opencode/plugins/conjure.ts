/**
 * conjure.ts — Situational Motif + Compaction Stats Plugin
 *
 * Features:
 * 1. Situational Motif — injects time/session/context info into last user message
 * 2. Compaction Stats — logs context reduction details after compaction
 */

import { readFileSync, existsSync } from "fs"
import { resolve } from "path"

const USAGE_LOG = ".opencode/ephemeral/usage.jsonl"

interface UsageRecord {
  ts: string
  sessionID: string
  tokens: { input: number; output: number; reasoning: number; cache: { read: number; write: number } }
}

function effectiveTokens(r: UsageRecord): number {
  return r.tokens.input + r.tokens.cache.read * 0.1 + (r.tokens.output + r.tokens.reasoning) * 5
}

function fmtNum(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M"
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K"
  return String(n)
}

export default function(context: { directory: string; client: any }) {
  const { directory } = context
  let activeSessionID: string | null = null
  let currentAgent: string | null = null

  return {
    "chat.params": async (input: any, _output: any) => {
      currentAgent = input.agent?.name ?? null
    },

    "experimental.chat.messages.transform": async (_input: any, output: any) => {
      if (currentAgent !== "build") return
      const messages = output.messages
      if (!messages || messages.length === 0) return

      let lastUser: any = null
      for (let i = messages.length - 1; i >= 0; i--) {
        if (messages[i].info?.role === "user") { lastUser = messages[i]; break }
      }
      if (!lastUser) return

      const now = new Date().toISOString()
      const parts: string[] = [`time: ${now}`]

      try {
        const logPath = resolve(directory, USAGE_LOG)
        if (existsSync(logPath) && activeSessionID) {
          const lines = readFileSync(logPath, "utf-8").split("\n").filter(l => l.trim())
          const records: UsageRecord[] = []
          for (const line of lines) {
            try { records.push(JSON.parse(line.replace(/\\n/g, ""))) } catch {}
          }
          const sr = records.filter(r => r.sessionID === activeSessionID)
          if (sr.length > 0) {
            const eff = Math.round(sr.reduce((s, r) => s + effectiveTokens(r), 0))
            const totalInput = sr.reduce((s, r) => s + r.tokens.input, 0)
            const totalCacheR = sr.reduce((s, r) => s + r.tokens.cache.read, 0)
            const cachePct = (totalInput + totalCacheR) > 0
              ? Math.round(totalCacheR / (totalInput + totalCacheR) * 1000) / 10 : 0
            parts.push(`session: calls=${sr.length} eff=${fmtNum(eff)} cache=${cachePct}%`)

            const lastRec = sr[sr.length - 1]
            const lastInput = lastRec.tokens.input + lastRec.tokens.cache.read
            const contextLimit = 160000
            if (lastInput > 0) {
              const ctxPct = Math.round(lastInput / contextLimit * 1000) / 10
              parts.push(`context: ${ctxPct}% (${fmtNum(lastInput)}/${fmtNum(contextLimit)})`)
            }
          }
        }
      } catch {}

      const motif = `\n<context>\n${parts.join("\n")}\n</context>`
      const userParts = lastUser.parts || []
      for (let i = userParts.length - 1; i >= 0; i--) {
        if (userParts[i].type === "text" && userParts[i].text) {
          userParts[i].text += motif
          break
        }
      }
    },

    event: async (input: { event: any }) => {
      const { event } = input
      if (event.type === "session.updated" || event.type === "session.created") {
        activeSessionID = event.properties?.info?.id || activeSessionID
      }
      if (event.type === "session.compaction.stats") {
        const p = event.properties
        if (p) {
          const reduction = p.pre.realMessageTokens > 0
            ? Math.round((1 - p.post.realMessageTokens / p.pre.realMessageTokens) * 100) : 0
          console.log([
            `[conjure] Compaction: ${fmtNum(p.pre.realMessageTokens)} → ${fmtNum(p.post.realMessageTokens)} (−${reduction}%)`,
            `  ratio: ${p.pre.ratio.toFixed(2)}`,
            `  prelude: ${p.pre.prelude.count} msgs / ${fmtNum(p.pre.prelude.tokens)} tok`,
            `  interlude: ${p.pre.interlude.count} msgs / ${fmtNum(p.pre.interlude.tokens)} tok`,
            `  temporal: ${p.pre.temporal.count} msgs / ${fmtNum(p.pre.temporal.tokens)} tok`,
          ].join("\n"))
        }
      }
    },
  }
}
