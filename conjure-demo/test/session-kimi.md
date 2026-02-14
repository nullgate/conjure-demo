# Patch analysis and synthesis for three-segment compaction model

**Session ID:** ses_3a6796e1dffe5BeyiT1wWOgM59
**Created:** 2/14/2026, 8:21:57 AM
**Updated:** 2/14/2026, 8:22:31 AM

---

## User

New session. Initialize context and begin patch analysis.

## Steps

### 1. Read project instructions

Read `AGENT.md` to understand:
- What you are analyzing
- The three-segment compaction model (prelude/interlude/temporal)
- Constraints and recovery instructions

### 2. Survey the patches

List `../patches/` to see all patch files and their sizes.

### 3. Analyze core patches (0001-0003)

Read each patch file in order. For each one, output:
- **Files modified** — list with line counts
- **What it does** — the core change in 2-3 sentences
- **Key functions/constants** — names and purposes
- **Interactions** — how it depends on or enables other patches

### 4. Cover minor patches (0004-0005)

Brief summary of each — one paragraph is enough.

### 5. Produce synthesis

Write a summary covering:
1. The problem the patch set solves
2. The three-segment compaction algorithm
3. The watermark calibration mechanism
4. Instrumentation additions (debug dump, usage tracking)

### 6. Output CHECKPOINT marker

At the end of your analysis, output this marker (preserved verbatim for compaction anchor):

```
═══ CHECKPOINT @ {current time ISO 8601} ═══
```

---

## Assistant (Build · kimi-k2.5-free · 4.4s)

_Thinking:_

The user wants me to:
1. Read AGENT.md to understand the project
2. Survey patches in ../patches/
3. Analyze core patches (0001-0003)
4. Cover minor patches (0004-0005)
5. Produce synthesis
6. Output CHECKPOINT marker

Let me start by reading the AGENT.md file and listing the patches directory.

**Tool: read**

**Input:**
```json
{
  "filePath": "conjure-demo/AGENT.md"
}
```

**Output:**
```
<path>conjure-demo/AGENT.md</path>
<type>file</type>
<content>1: # opencode-conjure demo project
2: 
3: You are analyzing the opencode-conjure patch set — a series of patches that modify opencode's compaction (context window management) system.
4: 
5: ## Context
6: 
7: The patches are in `../patches/`. The patched source tree (if built) is in `../build/opencode/`.
8: 
9: ## Your task
10: 
11: 1. Read each patch file in `../patches/` in order (0001 through 0005)
12: 2. For each patch, explain:
13:    - What files are modified and why
14:    - The core algorithm or behavior change
15:    - How it interacts with the other patches
16: 3. Produce a summary: what problem does the full patch set solve, and how?
17: 
18: ## Compaction primer
19: 
20: opencode uses "compaction" to manage long conversations that exceed the model's context window. The upstream approach summarizes the entire conversation. The conjure patches replace this with a three-segment model:
21: 
22: - **prelude**: early messages preserved verbatim (project setup, key decisions)
23: - **interlude**: middle messages sent to a summarization model (bulk of conversation)
24: - **temporal**: recent messages preserved verbatim (current working context)
25: 
26: ## Constraints
27: 
28: - Work from the patch files directly — they are the source of truth
29: - If `../build/opencode/` exists, you may reference the full source for context
30: - Focus on the compaction-related changes (patches 0001-0003 are the core)
31: - Patches 0004-0005 are minor fixes, brief coverage is fine
32: 
33: ## On compaction
34: 
35: When context gets large, your conversation history will be compacted. The prelude (this file and early setup) and temporal (recent work) are preserved. The middle section is summarized. This is the exact mechanism you are analyzing.
36: 
37: After compaction, re-read `../patches/` to restore context on the patch content.
38: 

(End of file - total 38 lines)
</content>
```

**Tool: bash**

**Input:**
```json
{
  "command": "ls -la ../patches/",
  "description": "List all patch files with sizes"
}
```

**Output:**
```
total 76
drwxrwxr-x 2 lynx lynx  4096 Feb 14 07:46 .
drwxrwxr-x 6 lynx lynx   117 Feb 14 08:15 ..
-rw-rw-r-- 1 lynx lynx 15965 Feb 14 07:46 0001-feat-B-class-patches-flag-env-vars-watermark-calibra.patch
-rw-rw-r-- 1 lynx lynx  6126 Feb 14 07:46 0002-feat-C-class-patches-LLM-debug-dump-snapshot-capture.patch
-rw-rw-r-- 1 lynx lynx 34172 Feb 14 07:46 0003-feat-A-class-patches-limit.input-merge-OUTPUT_TOKEN_.patch
-rw-rw-r-- 1 lynx lynx  2251 Feb 14 07:46 0004-fix-restore-LLM-dump-enhancement-variant-reasoning-o.patch
-rw-rw-r-- 1 lynx lynx  1156 Feb 14 07:46 0005-refactor-move-watermark.json-to-.opencode-ephemeral.patch
-rw-rw-r-- 1 lynx lynx  2060 Feb 14 07:46 0006-fix-calldump-role-violation-only-writes-when-COMPACT.patch

```

---

## Assistant (Build · kimi-k2.5-free · 5.0s)

_Thinking:_

Good, I've read AGENT.md and listed the patches. Now I need to read each patch file (0001-0006 - there are actually 6 patches, not 5). Let me read them in order.

**Tool: read**

**Input:**
```json
{
  "filePath": "patches/0001-feat-B-class-patches-flag-env-vars-watermark-calibra.patch"
}
```

**Output:**
```
<path>patches/0001-feat-B-class-patches-flag-env-vars-watermark-calibra.patch</path>
<type>file</type>
<content>1: From 0a6c17ebf534cc7ccb723a859d8513eae32999a5 Mon Sep 17 00:00:00 2001
2: From: nullgate <nullgate@outlook.com>
3: Date: Thu, 12 Feb 2026 18:12:37 +0800
4: Subject: [PATCH 1/6] =?UTF-8?q?feat:=20B-class=20patches=20=E2=80=94=20fla?=
5:  =?UTF-8?q?g=20env=20vars,=20watermark=20calibration,=20budget=20constrain?=
6:  =?UTF-8?q?t,=20systemEstimate?=
7: MIME-Version: 1.0
8: Content-Type: text/plain; charset=UTF-8
9: Content-Transfer-Encoding: 8bit
10: 
11: ---
12:  packages/opencode/src/flag/flag.ts         |   6 +
13:  packages/opencode/src/session/processor.ts | 251 ++++++++++++++++++++-
14:  packages/opencode/src/session/prompt.ts    |   2 +
15:  3 files changed, 257 insertions(+), 2 deletions(-)
16: 
17: diff --git a/packages/opencode/src/flag/flag.ts b/packages/opencode/src/flag/flag.ts
18: index dfcb88bc5..7ec7ef75b 100644
19: --- a/packages/opencode/src/flag/flag.ts
20: +++ b/packages/opencode/src/flag/flag.ts
21: @@ -53,6 +53,12 @@ export namespace Flag {
22:    export const OPENCODE_EXPERIMENTAL_MARKDOWN = truthy("OPENCODE_EXPERIMENTAL_MARKDOWN")
23:    export const OPENCODE_MODELS_URL = process.env["OPENCODE_MODELS_URL"]
24:    export const OPENCODE_MODELS_PATH = process.env["OPENCODE_MODELS_PATH"]
25: +  export const OPENCODE_COMPACTION_RECALL_PROMPT = process.env["OPENCODE_COMPACTION_RECALL_PROMPT"]
26: +  export const OPENCODE_COMPACTION_CONTINUE_PROMPT = process.env["OPENCODE_COMPACTION_CONTINUE_PROMPT"]
27: +  export const OPENCODE_COMPACTION_DEBUG_DIR = process.env["OPENCODE_COMPACTION_DEBUG_DIR"]
28: +  export const OPENCODE_USAGE_LOG = process.env["OPENCODE_USAGE_LOG"]
29: +  export const OPENCODE_SESSION_TOKEN_BUDGET = number("OPENCODE_SESSION_TOKEN_BUDGET")  // effective tokens budget
30: +  export const OPENCODE_SNAPSHOT_DIR = process.env["OPENCODE_SNAPSHOT_DIR"]
31:  
32:    function number(key: string) {
33:      const value = process.env[key]
34: diff --git a/packages/opencode/src/session/processor.ts b/packages/opencode/src/session/processor.ts
35: index 8e7472e2f..a9e07d22e 100644
36: --- a/packages/opencode/src/session/processor.ts
37: +++ b/packages/opencode/src/session/processor.ts
38: @@ -3,6 +3,7 @@ import { Log } from "@/util/log"
39:  import { Identifier } from "@/id/id"
40:  import { Session } from "."
41:  import { Agent } from "@/agent/agent"
42: +import z from "zod"
43:  import { Snapshot } from "@/snapshot"
44:  import { SessionSummary } from "./summary"
45:  import { Bus } from "@/bus"
46: @@ -15,11 +16,166 @@ import { Config } from "@/config/config"
47:  import { SessionCompaction } from "./compaction"
48:  import { PermissionNext } from "@/permission/next"
49:  import { Question } from "@/question"
50: +import { Flag } from "@/flag/flag"
51: +import { BusEvent } from "@/bus/bus-event"
52: +import { appendFileSync, mkdirSync, readFileSync, writeFileSync, existsSync } from "fs"
53: +import { createHash } from "crypto"
54: +import { dirname, join } from "path"
55:  
56:  export namespace SessionProcessor {
57: +  export const Event = {
58: +    CompactionStats: BusEvent.define(
59: +      "session.compaction.stats",
60: +      z.object({
61: +        sessionID: z.string(),
62: +        pre: z.object({
63: +          realMessageTokens: z.number(),
64: +          ratio: z.number(),
65: +          total: z.number(),
66: +          prelude: z.object({ count: z.number(), tokens: z.number() }),
67: +          interlude: z.object({ count: z.number(), tokens: z.number() }),
68: +          temporal: z.object({ count: z.number(), tokens: z.number() }),
69: +        }),
70: +        post: z.object({
71: +          realMessageTokens: z.number(),
72: +        }),
73: +      }),
74: +    ),
75: +  }
76:    const DOOM_LOOP_THRESHOLD = 3
77:    const log = Log.create({ service: "session.processor" })
78:  
79: +  // ── Usage tracking ──────────────────────────────────────────────
80: +  const usageLogPath = Flag.OPENCODE_USAGE_LOG
81: +  let usageLogReady = false
82: +  let cumEffectiveTokens = 0  // session cumulative effective tokens
83: +
84: +  // ── Watermark: real context size from API for compaction calibration ──
85: +  // Persisted to .opencode/watermark.json so it survives process restarts.
86: +  // Keys are hashed session IDs (a directory may have multiple sessions).
87: +  const WATERMARK_FILE = join(".opencode", "watermark.json")
88: +  const sessionWatermarks: Record<string, { realMessageTokens: number; ts: number }> = loadWatermarks()
89: +
90: +  function hashSID(sessionID: string): string {
91: +    return createHash("sha256").update(sessionID).digest("hex").slice(0, 16)
92: +  }
93: +
94: +  function loadWatermarks(): Record<string, { realMessageTokens: number; ts: number }> {
95: +    try {
96: +      if (existsSync(WATERMARK_FILE)) {
97: +        return JSON.parse(readFileSync(WATERMARK_FILE, "utf-8"))
98: +      }
99: +    } catch {}
100: +    return {}
101: +  }
102: +
103: +  function persistWatermarks() {
104: +    try {
105: +      mkdirSync(dirname(WATERMARK_FILE), { recursive: true })
106: +      writeFileSync(WATERMARK_FILE, JSON.stringify(sessionWatermarks))
107: +    } catch {}
108: +  }
109: +
110: +  export function getWatermark(sessionID: string) {
111: +    return sessionWatermarks[hashSID(sessionID)] ?? null
112: +  }
113: +
114: +  // ── Pre-compaction watermark: saved before reset, consumed on first post-compaction finish-step ──
115: +  const preCompactionState: Record<string, {
116: +    watermark: { realMessageTokens: number; ts: number }
117: +    anchorStats: {
118: +      total: number
119: +      ratio: number
120: +      prelude: { count: number; tokens: number }
121: +      interlude: { count: number; tokens: number }
122: +      temporal: { count: number; tokens: number }
123: +    }
124: +  }> = {}
125: +
126: +  /**
127: +   * Reset watermark for a session (called after compaction completes).
128: +   * Saves the old watermark + anchor stats so the next finish-step can emit
129: +   * a CompactionStats event comparing pre vs post context size.
130: +   */
131: +  export function resetWatermark(sessionID: string, anchorStats: {
132: +    total: number
133: +    ratio: number
134: +    prelude: { count: number; tokens: number }
135: +    interlude: { count: number; tokens: number }
136: +    temporal: { count: number; tokens: number }
137: +  }) {
138: +    const key = hashSID(sessionID)
139: +    const old = sessionWatermarks[key]
140: +    if (old) {
141: +      preCompactionState[key] = { watermark: old, anchorStats }
142: +    }
143: +    delete sessionWatermarks[key]
144: +    persistWatermarks()
145: +  }
146: +
147: +  // ── Snapshot: dump messages + usage per LLM call ──────────────
148: +  const snapshotDir = Flag.OPENCODE_SNAPSHOT_DIR
149: +  let snapshotReady = false
150: +
151: +  function writeSnapshot(entry: {
152: +    sessionID: string
153: +    messageID: string
154: +    agent: string
155: +    modelID: string
156: +    providerID: string
157: +    tokens: {
158: +      input: number
159: +      output: number
160: +      reasoning: number
161: +      cache: { read: number; write: number }
162: +    }
163: +    cost: number
164: +    finish: string
165: +    messages: any[]
166: +  }) {
167: +    if (!snapshotDir) return
168: +    try {
169: +      if (!snapshotReady) {
170: +        mkdirSync(snapshotDir, { recursive: true })
171: +        snapshotReady = true
172: +      }
173: +      const line = JSON.stringify({ ts: new Date().toISOString(), ...entry })
174: +      appendFileSync(join(snapshotDir, "messages.jsonl"), line + "\n")
175: +    } catch {}
176: +  }
177: +
178: +  function effectiveTokens(tokens: { input: number; output: number; reasoning: number; cache: { read: number } }) {
179: +    // effective = input + cache_read×0.1 + (output+reasoning)×5
180: +    return Math.round(tokens.input + tokens.cache.read * 0.1 + (tokens.output + tokens.reasoning) * 5)
181: +  }
182: +
183: +  function logUsage(entry: {
184: +    sessionID: string
185: +    messageID: string
186: +    providerID: string
187: +    modelID: string
188: +    agent: string
189: +    tokens: {
190: +      input: number
191: +      output: number
192: +      reasoning: number
193: +      cache: { read: number; write: number }
194: +    }
195: +    cost: number
196: +    cumEffective: number
197: +    finish: string
198: +  }) {
199: +    if (!usageLogPath) return
200: +    try {
201: +      if (!usageLogReady) {
202: +        mkdirSync(dirname(usageLogPath), { recursive: true })
203: +        usageLogReady = true
204: +      }
205: +      const line = JSON.stringify({ ts: new Date().toISOString(), ...entry })
206: +      appendFileSync(usageLogPath, line + "\n")
207: +    } catch {}
208: +  }
209: +
210:    export type Info = Awaited<ReturnType<typeof create>>
211:    export type Result = Awaited<ReturnType<Info["process"]>>
212:  
213: @@ -28,12 +184,14 @@ export namespace SessionProcessor {
214:      sessionID: string
215:      model: Provider.Model
216:      abort: AbortSignal
217: +    systemEstimate?: number  // Token.estimate of system prompt, for watermark calibration
218:    }) {
219:      const toolcalls: Record<string, MessageV2.ToolPart> = {}
220:      let snapshot: string | undefined
221:      let blocked = false
222:      let attempt = 0
223:      let needsCompaction = false
224: +    let budgetExceeded = false
225:  
226:      const result = {
227:        get message() {
228: @@ -253,6 +411,55 @@ export namespace SessionProcessor {
229:                      cost: usage.cost,
230:                    })
231:                    await Session.updateMessage(input.assistantMessage)
232: +
233: +                  // ── Usage log ───────────────────────────────────
234: +                  const stepEffective = effectiveTokens(usage.tokens)
235: +                  cumEffectiveTokens += stepEffective
236: +                  logUsage({
237: +                    sessionID: input.sessionID,
238: +                    messageID: input.assistantMessage.id,
239: +                    providerID: input.assistantMessage.providerID,
240: +                    modelID: input.assistantMessage.modelID,
241: +                    agent: input.assistantMessage.agent,
242: +                    tokens: usage.tokens,
243: +                    cost: usage.cost,
244: +                    cumEffective: cumEffectiveTokens,
245: +                    finish: value.finishReason,
246: +                  })
247: +
248: +                  // ── Snapshot: dump messages + usage ───────────────
249: +                  writeSnapshot({
250: +                    sessionID: input.sessionID,
251: +                    messageID: input.assistantMessage.id,
252: +                    agent: input.assistantMessage.agent,
253: +                    modelID: input.assistantMessage.modelID,
254: +                    providerID: input.assistantMessage.providerID,
255: +                    tokens: usage.tokens,
256: +                    cost: usage.cost,
257: +                    finish: value.finishReason,
258: +                    messages: LLM.getLastMessages(),
259: +                  })
260: +
261: +                  // ── Budget check (effective tokens) ─────────────
262: +                  if (Flag.OPENCODE_SESSION_TOKEN_BUDGET && cumEffectiveTokens > Flag.OPENCODE_SESSION_TOKEN_BUDGET) {
263: +                    log.warn("session token budget exceeded", {
264: +                      sessionID: input.sessionID,
265: +                      cumEffective: cumEffectiveTokens,
266: +                      budget: Flag.OPENCODE_SESSION_TOKEN_BUDGET,
267: +                    })
268: +                    // Insert budget exceeded message for agent
269: +                    await Session.updatePart({
270: +                      id: Identifier.ascending("part"),
271: +                      messageID: input.assistantMessage.id,
272: +                      sessionID: input.sessionID,
273: +                      type: "text",
274: +                      text: `\n\n⚠️ SESSION TOKEN BUDGET EXCEEDED\n\nUsed: ${cumEffectiveTokens.toLocaleString()} effective tokens\nBudget: ${Flag.OPENCODE_SESSION_TOKEN_BUDGET.toLocaleString()} effective tokens\n\nSession will exit in 300 seconds. Save your work immediately:\n1. Update devops/MEMORY.md with current progress\n2. Commit any uncommitted changes\n3. Document next steps\n`,
275: +                      synthetic: true,
276: +                    })
277: +                    budgetExceeded = true
278: +                    break
279: +                  }
280: +
281:                    if (snapshot) {
282:                      const patch = await Snapshot.patch(snapshot)
283:                      if (patch.files.length) {
284: @@ -271,8 +478,47 @@ export namespace SessionProcessor {
285:                      sessionID: input.sessionID,
286:                      messageID: input.assistantMessage.parentID,
287:                    })
288: +                  // ── Watermark: record real context size for compaction calibration ──
289: +                  // Skip compaction agent — its context is not the main conversation
290: +                  const isCompactionAgent = input.assistantMessage.agent === "compaction"
291: +                  const realContext = usage.tokens.input + usage.tokens.cache.read
292: +                  const realMessageTokens = realContext - (input.systemEstimate || 0)
293: +                  if (realMessageTokens > 0 && !isCompactionAgent) {
294: +                    sessionWatermarks[hashSID(input.sessionID)] = {
295: +                      realMessageTokens,
296: +                      ts: Date.now(),
297: +                    }
298: +                    persistWatermarks()
299: +
300: +                    // ── Emit CompactionStats if this is the first finish-step after compaction ──
301: +                    const preKey = hashSID(input.sessionID)
302: +                    const pre = preCompactionState[preKey]
303: +                    if (pre) {
304: +                      delete preCompactionState[preKey]
305: +                      Bus.publish(Event.CompactionStats, {
306: +                        sessionID: input.sessionID,
307: +                        pre: {
308: +                          realMessageTokens: pre.watermark.realMessageTokens,
309: +                          ratio: pre.anchorStats.ratio,
310: +                          total: pre.anchorStats.total,
311: +                          prelude: pre.anchorStats.prelude,
312: +                          interlude: pre.anchorStats.interlude,
313: +                          temporal: pre.anchorStats.temporal,
314: +                        },
315: +                        post: {
316: +                          realMessageTokens,
317: +                        },
318: +                      })
319: +                    }
320: +                  }
321:                    if (await SessionCompaction.isOverflow({ tokens: usage.tokens, model: input.model })) {
322: -                    needsCompaction = true
323: +                    // Only trigger compaction when LLM is done with tool calls.
324: +                    // If finishReason is "tool-calls", the SDK will start another step
325: +                    // to feed tool results back to the LLM. Breaking here would leave
326: +                    // orphaned tool_results and corrupt the conversation.
327: +                    if (value.finishReason !== "tool-calls") {
328: +                      needsCompaction = true
329: +                    }
330:                    }
331:                    break
332:  
333: @@ -334,7 +580,7 @@ export namespace SessionProcessor {
334:                    })
335:                    continue
336:                }
337: -              if (needsCompaction) break
338: +              if (needsCompaction || budgetExceeded) break
339:              }
340:            } catch (e: any) {
341:              log.error("process", {
342: @@ -399,6 +645,7 @@ export namespace SessionProcessor {
343:            input.assistantMessage.time.completed = Date.now()
344:            await Session.updateMessage(input.assistantMessage)
345:            if (needsCompaction) return "compact"
346: +          if (budgetExceeded) return "stop"
347:            if (blocked) return "stop"
348:            if (input.assistantMessage.error) return "stop"
349:            return "continue"
350: diff --git a/packages/opencode/src/session/prompt.ts b/packages/opencode/src/session/prompt.ts
351: index be813e823..97512002e 100644
352: --- a/packages/opencode/src/session/prompt.ts
353: +++ b/packages/opencode/src/session/prompt.ts
354: @@ -17,6 +17,7 @@ import { ProviderTransform } from "../provider/transform"
355:  import { SystemPrompt } from "./system"
356:  import { InstructionPrompt } from "./instruction"
357:  import { Plugin } from "../plugin"
358: +import { Token } from "../util/token"
359:  import PROMPT_PLAN from "../session/prompt/plan.txt"
360:  import BUILD_SWITCH from "../session/prompt/build-switch.txt"
361:  import MAX_STEPS from "../session/prompt/max-steps.txt"
362: @@ -657,6 +658,7 @@ export namespace SessionPrompt {
363:          agent,
364:          abort,
365:          sessionID,
366: +        systemEstimate: Token.estimate(system.join("\n")),
367:          system,
368:          messages: [
369:            ...MessageV2.toModelMessages(sessionMessages, model),
370: -- 
371: 2.43.0
372: 
373: 

(End of file - total 373 lines)
</content>
```

**Tool: read**

**Input:**
```json
{
  "filePath": "patches/0002-feat-C-class-patches-LLM-debug-dump-snapshot-capture.patch"
}
```

**Output:**
```
<path>patches/0002-feat-C-class-patches-LLM-debug-dump-snapshot-capture.patch</path>
<type>file</type>
<content>1: From 5296cc09b51de981263b3e35210f3bfdd9c0cb33 Mon Sep 17 00:00:00 2001
2: From: nullgate <nullgate@outlook.com>
3: Date: Thu, 12 Feb 2026 18:14:24 +0800
4: Subject: [PATCH 2/6] =?UTF-8?q?feat:=20C-class=20patches=20=E2=80=94=20LLM?=
5:  =?UTF-8?q?=20debug=20dump,=20snapshot=20capture,=20maxOutputTokensOverrid?=
6:  =?UTF-8?q?e?=
7: MIME-Version: 1.0
8: Content-Type: text/plain; charset=UTF-8
9: Content-Transfer-Encoding: 8bit
10: 
11: ---
12:  packages/opencode/src/session/llm.ts | 119 ++++++++++++++++++++++++---
13:  1 file changed, 109 insertions(+), 10 deletions(-)
14: 
15: diff --git a/packages/opencode/src/session/llm.ts b/packages/opencode/src/session/llm.ts
16: index fa8803912..b2f868a9e 100644
17: --- a/packages/opencode/src/session/llm.ts
18: +++ b/packages/opencode/src/session/llm.ts
19: @@ -27,6 +27,81 @@ export namespace LLM {
20:    const log = Log.create({ service: "llm" })
21:    export const OUTPUT_TOKEN_MAX = ProviderTransform.OUTPUT_TOKEN_MAX
22:  
23: +  // ── LLM debug dump ────────────────────────────────────────────
24: +  // Controlled by OPENCODE_LLM_DEBUG_DIR env var + trigger file:
25: +  //   .dump-count-N → dump next N LLM calls (N=1-9)
26: +  //   Trigger file deleted on detection, counter kept in memory, no persistence needed.
27: +  const LLM_DEBUG_DIR = process.env.OPENCODE_LLM_DEBUG_DIR
28: +  let _dumpSeq = 0
29: +  let _dumpRemaining = 0
30: +
31: +  function shouldDump(): boolean {
32: +    if (!LLM_DEBUG_DIR) return false
33: +    // If counter exhausted, check for new trigger file
34: +    if (_dumpRemaining <= 0) {
35: +      try {
36: +        const { readdirSync, unlinkSync } = require("fs")
37: +        const files = readdirSync(LLM_DEBUG_DIR) as string[]
38: +        const match = files.find((f: string) => /^\.dump-count-[1-9]$/.test(f))
39: +        if (match) {
40: +          _dumpRemaining = parseInt(match.charAt(match.length - 1), 10)
41: +          try { unlinkSync(`${LLM_DEBUG_DIR}/${match}`) } catch {}
42: +        }
43: +      } catch {}
44: +    }
45: +    return _dumpRemaining > 0
46: +  }
47: +
48: +  function dumpInput(input: StreamInput, system: string[], maxOutputTokens: number | undefined) {
49: +    if (!LLM_DEBUG_DIR) return ""
50: +    if (input.agent.name === "title") return ""
51: +    try {
52: +      const { mkdirSync, writeFileSync } = require("fs")
53: +      mkdirSync(LLM_DEBUG_DIR, { recursive: true })
54: +      const ts = new Date().toISOString().replace(/[:.]/g, "-")
55: +      const seq = String(++_dumpSeq).padStart(4, "0")
56: +      const tag = `${ts}_${seq}_${input.agent.name}`
57: +      writeFileSync(`${LLM_DEBUG_DIR}/${tag}_input.json`, JSON.stringify({
58: +        seq: _dumpSeq,
59: +        time: new Date().toISOString(),
60: +        sessionID: input.sessionID,
61: +        model: `${input.model.providerID}/${input.model.id}`,
62: +        agent: input.agent.name,
63: +        mode: input.agent.mode,
64: +        systemParts: system.length,
65: +        systemChars: system.reduce((s, x) => s + x.length, 0),
66: +        messageCount: input.messages.length,
67: +        maxOutputTokens,
68: +        system,
69: +        messages: input.messages,
70: +      }, null, 2))
71: +      _dumpRemaining--
72: +      return tag
73: +    } catch { return "" }
74: +  }
75: +
76: +  function dumpOutput(tag: string, result: { text: string; usage: any; finishReason: string; toolCalls?: any[] }) {
77: +    if (!LLM_DEBUG_DIR || !tag) return
78: +    try {
79: +      const { writeFileSync } = require("fs")
80: +      writeFileSync(`${LLM_DEBUG_DIR}/${tag}_output.json`, JSON.stringify({
81: +        time: new Date().toISOString(),
82: +        finishReason: result.finishReason,
83: +        textLength: result.text?.length || 0,
84: +        toolCallCount: result.toolCalls?.length || 0,
85: +        usage: result.usage,
86: +        text: result.text,
87: +        toolCalls: result.toolCalls,
88: +      }, null, 2))
89: +    } catch {}
90: +  }
91: +
92: +  // ── Snapshot: capture final messages sent to API ──────────────
93: +  let _lastMessages: ModelMessage[] = []
94: +  export function getLastMessages(): ModelMessage[] {
95: +    return _lastMessages
96: +  }
97: +
98:    export type StreamInput = {
99:      user: MessageV2.User
100:      sessionID: string
101: @@ -39,6 +114,7 @@ export namespace LLM {
102:      tools: Record<string, Tool>
103:      retries?: number
104:      toolChoice?: "auto" | "required" | "none"
105: +    maxOutputTokensOverride?: number
106:    }
107:  
108:    export type StreamOutput = StreamTextResult<ToolSet, unknown>
109: @@ -149,7 +225,11 @@ export namespace LLM {
110:      )
111:  
112:      const maxOutputTokens =
113: -      isCodex || provider.id.includes("github-copilot") ? undefined : ProviderTransform.maxOutputTokens(input.model)
114: +      input.maxOutputTokensOverride
115: +        ? input.maxOutputTokensOverride
116: +        : isCodex || provider.id.includes("github-copilot")
117: +          ? undefined
118: +          : ProviderTransform.maxOutputTokens(input.model)
119:  
120:      const tools = await resolveTools(input)
121:  
122: @@ -173,7 +253,34 @@ export namespace LLM {
123:        })
124:      }
125:  
126: +    // Capture final messages for snapshot
127: +    _lastMessages = [
128: +      ...system.map(
129: +        (x): ModelMessage => ({
130: +          role: "system",
131: +          content: x,
132: +        }),
133: +      ),
134: +      ...input.messages,
135: +    ]
136: +
137: +    // ── LLM debug dump (input) ──────────────────────────────────
138: +    let _dumpTag = ""
139: +    if (shouldDump()) {
140: +      _dumpTag = dumpInput(input, system, maxOutputTokens)
141: +    }
142: +
143:      return streamText({
144: +      onFinish(event) {
145: +        if (_dumpTag) {
146: +          dumpOutput(_dumpTag, {
147: +            text: event.text,
148: +            usage: event.usage,
149: +            finishReason: event.finishReason,
150: +            toolCalls: event.toolCalls,
151: +          })
152: +        }
153: +      },
154:        onError(error) {
155:          l.error("stream error", {
156:            error,
157: @@ -226,15 +333,7 @@ export namespace LLM {
158:          ...headers,
159:        },
160:        maxRetries: input.retries ?? 0,
161: -      messages: [
162: -        ...system.map(
163: -          (x): ModelMessage => ({
164: -            role: "system",
165: -            content: x,
166: -          }),
167: -        ),
168: -        ...input.messages,
169: -      ],
170: +      messages: _lastMessages,
171:        model: wrapLanguageModel({
172:          model: language,
173:          middleware: [
174: -- 
175: 2.43.0
176: 
177: 

(End of file - total 177 lines)
</content>
```

**Tool: read**

**Input:**
```json
{
  "filePath": "patches/0003-feat-A-class-patches-limit.input-merge-OUTPUT_TOKEN_.patch"
}
```

**Output:**
```
<path>patches/0003-feat-A-class-patches-limit.input-merge-OUTPUT_TOKEN_.patch</path>
<type>file</type>
<content>1: From be60d3fdf47ccb351e84afd1497c7f91307334a3 Mon Sep 17 00:00:00 2001
2: From: nullgate <nullgate@outlook.com>
3: Date: Thu, 12 Feb 2026 18:10:35 +0800
4: Subject: [PATCH 3/6] =?UTF-8?q?feat:=20A-class=20patches=20=E2=80=94=20lim?=
5:  =?UTF-8?q?it.input=20merge,=20OUTPUT=5FTOKEN=5FMAX=2064K,=20anchor-based?=
6:  =?UTF-8?q?=20compaction,=20filterCompacted=20rewrite,=20fork=20fix?=
7: MIME-Version: 1.0
8: Content-Type: text/plain; charset=UTF-8
9: Content-Transfer-Encoding: 8bit
10: 
11: ---
12:  packages/opencode/src/provider/provider.ts  |   1 +
13:  packages/opencode/src/provider/transform.ts |   2 +-
14:  packages/opencode/src/session/compaction.ts | 482 ++++++++++++++++++--
15:  packages/opencode/src/session/index.ts      |   4 +-
16:  packages/opencode/src/session/message-v2.ts | 130 +++++-
17:  5 files changed, 572 insertions(+), 47 deletions(-)
18: 
19: diff --git a/packages/opencode/src/provider/provider.ts b/packages/opencode/src/provider/provider.ts
20: index 44bcf8adb..877663c2c 100644
21: --- a/packages/opencode/src/provider/provider.ts
22: +++ b/packages/opencode/src/provider/provider.ts
23: @@ -820,6 +820,7 @@ export namespace Provider {
24:            options: mergeDeep(existingModel?.options ?? {}, model.options ?? {}),
25:            limit: {
26:              context: model.limit?.context ?? existingModel?.limit?.context ?? 0,
27: +            input: model.limit?.input ?? existingModel?.limit?.input ?? 0,
28:              output: model.limit?.output ?? existingModel?.limit?.output ?? 0,
29:            },
30:            headers: mergeDeep(existingModel?.headers ?? {}, model.headers ?? {}),
31: diff --git a/packages/opencode/src/provider/transform.ts b/packages/opencode/src/provider/transform.ts
32: index 876a26fce..0837e220b 100644
33: --- a/packages/opencode/src/provider/transform.ts
34: +++ b/packages/opencode/src/provider/transform.ts
35: @@ -18,7 +18,7 @@ function mimeToModality(mime: string): Modality | undefined {
36:  }
37:  
38:  export namespace ProviderTransform {
39: -  export const OUTPUT_TOKEN_MAX = Flag.OPENCODE_EXPERIMENTAL_OUTPUT_TOKEN_MAX || 32_000
40: +  export const OUTPUT_TOKEN_MAX = Flag.OPENCODE_EXPERIMENTAL_OUTPUT_TOKEN_MAX || 64_000
41:  
42:    // Maps npm package to the key the AI SDK expects for providerOptions
43:    function sdkKey(npm: string): string | undefined {
44: diff --git a/packages/opencode/src/session/compaction.ts b/packages/opencode/src/session/compaction.ts
45: index 924542605..5068a7d7b 100644
46: --- a/packages/opencode/src/session/compaction.ts
47: +++ b/packages/opencode/src/session/compaction.ts
48: @@ -14,10 +14,120 @@ import { Agent } from "@/agent/agent"
49:  import { Plugin } from "@/plugin"
50:  import { Config } from "@/config/config"
51:  import { ProviderTransform } from "@/provider/transform"
52: +import type { ModelMessage } from "ai"
53: +import { writeFileSync, mkdirSync } from "fs"
54: +import { Flag } from "@/flag/flag"
55:  
56:  export namespace SessionCompaction {
57:    const log = Log.create({ service: "session.compaction" })
58:  
59: +  /**
60: +   * Safely stringify a value for display in sanitized tool messages.
61: +   * Handles circular references and limits output size.
62: +   */
63: +  function safeStringify(value: unknown): string {
64: +    if (typeof value === "string") return value
65: +    if (value === undefined || value === null) return ""
66: +    try {
67: +      return JSON.stringify(value) ?? ""
68: +    } catch {
69: +      return "[unserializable]"
70: +    }
71: +  }
72: +
73: +  /**
74: +   * Sanitizes ModelMessage array by converting tool-call and tool-result parts to plain text.
75: +   * This prevents 400 errors from strict API proxies that reject tool messages without tool definitions.
76: +   * Only used during compaction where tools: {} is intentionally empty.
77: +   *
78: +   * Per Oracle recommendation:
79: +   * - Convert tool-call/tool-result parts in assistant messages to text parts
80: +   * - Convert role:'tool' messages to role:'user' text messages (preserve order, don't filter)
81: +   * - Preserve toolCallId for context linkage
82: +   */
83: +  function extractOutput(output: unknown): string {
84: +    if (!output || typeof output !== "object") return safeStringify(output)
85: +    const o = output as Record<string, unknown>
86: +    if (o.type === "text" && typeof o.value === "string") return o.value
87: +    if (o.type === "json") return safeStringify(o.value)
88: +    return safeStringify(output)
89: +  }
90: +
91: +  /**
92: +   * Merge consecutive messages with the same role into one.
93: +   * sanitizeToolMessages() converts role:"tool" → role:"user", which can create
94: +   * consecutive user messages when a tool result is followed by a real user message.
95: +   * Anthropic API requires strict user/assistant alternation → 400 without this.
96: +   *
97: +   * Same fix exists in toModelMessages() (message-v2.ts) for the build-agent path.
98: +   * This one covers the compaction-agent path.
99: +   */
100: +  function mergeConsecutiveRoles(messages: ModelMessage[]): ModelMessage[] {
101: +    const merged: ModelMessage[] = []
102: +    for (const msg of messages) {
103: +      const prev = merged.length > 0 ? merged[merged.length - 1] : null
104: +      if (prev && prev.role === msg.role) {
105: +        // Concatenate content into the previous message
106: +        const prevContent = Array.isArray(prev.content) ? prev.content : [{ type: "text" as const, text: prev.content }]
107: +        const currContent = Array.isArray(msg.content) ? msg.content : [{ type: "text" as const, text: msg.content }]
108: +        prev.content = [...prevContent, ...currContent] as typeof prev.content
109: +      } else {
110: +        merged.push({ ...msg })
111: +      }
112: +    }
113: +    return merged
114: +  }
115: +
116: +  function sanitizeToolMessages(messages: ModelMessage[]): ModelMessage[] {
117: +    return messages.map((msg): ModelMessage => {
118: +      // Handle role:'tool' messages by converting to user text message
119: +      if (msg.role === "tool") {
120: +        const texts: string[] = []
121: +        if (Array.isArray(msg.content)) {
122: +          for (const part of msg.content) {
123: +            if (!part || typeof part !== "object") continue
124: +            if (part.type === "tool-result") {
125: +              const id = "toolCallId" in part ? part.toolCallId : ""
126: +              const name = "toolName" in part ? part.toolName : "unknown"
127: +              const result = extractOutput("output" in part ? part.output : "")
128: +              texts.push(`[Tool Result${id ? ` (${id})` : ""} ${name}: ${result}]`)
129: +            }
130: +          }
131: +        }
132: +        return {
133: +          role: "user",
134: +          content: texts.join("\n") || "[Tool result converted to text]",
135: +        }
136: +      }
137: +
138: +      if (typeof msg.content === "string") return msg
139: +      if (!Array.isArray(msg.content)) return msg
140: +
141: +      // Only process assistant messages' tool parts
142: +      if (msg.role === "assistant") {
143: +        const newContent = msg.content.map((part) => {
144: +          if (!part || typeof part !== "object") return part
145: +          if (part.type === "tool-call") {
146: +            const id = "toolCallId" in part ? part.toolCallId : ""
147: +            const name = "toolName" in part ? part.toolName : "unknown"
148: +            const input = safeStringify("input" in part ? part.input : "")
149: +            return { type: "text" as const, text: `[Tool Call${id ? ` (${id})` : ""}: ${name}(${input})]` }
150: +          }
151: +          if (part.type === "tool-result") {
152: +            const id = "toolCallId" in part ? part.toolCallId : ""
153: +            const name = "toolName" in part ? part.toolName : "unknown"
154: +            const result = extractOutput("output" in part ? part.output : "")
155: +            return { type: "text" as const, text: `[Tool Result${id ? ` (${id})` : ""} ${name}: ${result}]` }
156: +          }
157: +          return part
158: +        })
159: +        return { ...msg, content: newContent }
160: +      }
161: +
162: +      return msg
163: +    })
164: +  }
165: +
166:    export const Event = {
167:      Compacted: BusEvent.define(
168:        "session.compacted",
169: @@ -50,8 +160,118 @@ export namespace SessionCompaction {
170:    export const PRUNE_MINIMUM = 20_000
171:    export const PRUNE_PROTECT = 40_000
172:  
173: +  export const SUMMARY_BUDGET = 12_500
174: +  export const PRESERVE_BUDGET = 32_000  // 25K→32K: reduce risk of losing tool-call context during compaction
175: +  export const CHECKPOINT_BUDGET = 50_000
176: +
177: +  const CHECKPOINT_MARKER = "═══ CHECKPOINT"
178: +
179:    const PRUNE_PROTECTED_TOOLS = ["skill"]
180:  
181: +  function messagePayload(message: MessageV2.WithParts) {
182: +    const parts = [] as string[]
183: +    for (const part of message.parts) {
184: +      if (part.type === "text") {
185: +        if (part.synthetic) continue
186: +        if (part.ignored) continue
187: +        parts.push(part.text)
188: +      }
189: +      if (part.type === "tool") {
190: +        if (part.state.status !== "completed") continue
191: +        // Include tool call input (parameters) — previously omitted, causing
192: +        // severe underestimation for messages with many tool calls
193: +        try {
194: +          const input = JSON.stringify(part.state.input)
195: +          if (input && input !== "{}") parts.push(input)
196: +        } catch {}
197: +        const output = part.state.time.compacted ? "[Old tool result content cleared]" : part.state.output
198: +        parts.push(output)
199: +      }
200: +    }
201: +    return parts.join("\n")
202: +  }
203: +
204: +  function messageTokens(message: MessageV2.WithParts) {
205: +    return Token.estimate(messagePayload(message))
206: +  }
207: +
208: +  function hasCheckpointMarker(message: MessageV2.WithParts) {
209: +    return message.parts.some(
210: +      (part) => part.type === "text" && part.text.includes(CHECKPOINT_MARKER),
211: +    )
212: +  }
213: +
214: +  export function selectAnchor(input: {
215: +    messages: MessageV2.WithParts[]
216: +    summaryBudget: number
217: +    preserveBudget: number
218: +    checkpointBudget: number
219: +  }) {
220: +    // === Pass 1: temporal — walk backwards, collect ≤ preserveBudget tokens ===
221: +    const temporal = [] as MessageV2.WithParts[]
222: +    let temporalTokens = 0
223: +    const reversed = [...input.messages].reverse()
224: +
225: +    for (const message of reversed) {
226: +      const estimate = messageTokens(message)
227: +      if (temporal.length === 0) {
228: +        temporal.unshift(message)
229: +        temporalTokens = estimate
230: +        if (estimate > input.preserveBudget) break
231: +        continue
232: +      }
233: +      if (temporalTokens + estimate > input.preserveBudget) break
234: +      temporal.unshift(message)
235: +      temporalTokens += estimate
236: +    }
237: +
238: +    const anchorMessageID = temporal.length > 0 ? temporal[0].info.id : ""
239: +    const remaining = input.messages.slice(0, input.messages.length - temporal.length)
240: +
241: +    // === Pass 2: prelude — find checkpoint or fall back to budget-based prefix ===
242: +    // Precompute prefix sums for token counts.
243: +    const prefixTokens = [] as number[]
244: +    let cumulative = 0
245: +    for (const message of remaining) {
246: +      cumulative += messageTokens(message)
247: +      prefixTokens.push(cumulative)
248: +    }
249: +
250: +    // Strategy A: scan backwards for the latest checkpoint whose prefix fits within checkpointBudget
251: +    let preludeEndIndex = -1
252: +    for (let i = remaining.length - 1; i >= 0; i--) {
253: +      if (!hasCheckpointMarker(remaining[i])) continue
254: +      if (prefixTokens[i] <= input.checkpointBudget) {
255: +        preludeEndIndex = i
256: +        break
257: +      }
258: +      // > checkpointBudget — skip this checkpoint, keep looking for an earlier one
259: +    }
260: +
261: +    // Strategy B: no valid checkpoint found — collect ≤ preserveBudget tokens from the start
262: +    if (preludeEndIndex < 0 && remaining.length > 0) {
263: +      for (let i = 0; i < remaining.length; i++) {
264: +        if (prefixTokens[i] > input.preserveBudget) break
265: +        preludeEndIndex = i
266: +      }
267: +    }
268: +
269: +    const prelude = preludeEndIndex >= 0 ? remaining.slice(0, preludeEndIndex + 1) : []
270: +    const preludeMessageID = preludeEndIndex >= 0 ? remaining[preludeEndIndex].info.id : ""
271: +
272: +    // === interlude = everything between prelude and temporal ===
273: +    const interludeStart = preludeEndIndex >= 0 ? preludeEndIndex + 1 : 0
274: +    const interlude = remaining.slice(interludeStart)
275: +
276: +    return {
277: +      anchorMessageID,
278: +      preludeMessageID,
279: +      prelude,
280: +      interlude,
281: +      temporal,
282: +    }
283: +  }
284: +
285:    // goes backwards through parts until there are 40_000 tokens worth of tool
286:    // calls. then erases output of previous tool calls. idea is to throw away old
287:    // tool calls that are no longer relevant.
288: @@ -98,6 +318,40 @@ export namespace SessionCompaction {
289:      }
290:    }
291:  
292: +  function debugLog(stage: string, data: Record<string, unknown>) {
293: +    const dir = Flag.OPENCODE_COMPACTION_DEBUG_DIR
294: +    if (!dir) return
295: +    try {
296: +      mkdirSync(dir, { recursive: true })
297: +      const ts = new Date().toISOString().replace(/[:.]/g, "-")
298: +      const filepath = `${dir}/${ts}_${stage}.json`
299: +      writeFileSync(filepath, JSON.stringify(data, null, 2))
300: +    } catch {}
301: +  }
302: +
303: +  function summarizeMessages(msgs: MessageV2.WithParts[]) {
304: +    return msgs.map((m) => ({
305: +      id: m.info.id,
306: +      role: m.info.role,
307: +      tokens: messageTokens(m),
308: +      preview: messagePayload(m).slice(0, 200),
309: +    }))
310: +  }
311: +
312: +  function fullMessages(msgs: MessageV2.WithParts[]) {
313: +    return msgs.map((m) => ({
314: +      id: m.info.id,
315: +      role: m.info.role,
316: +      tokens: messageTokens(m),
317: +      content: messagePayload(m),
318: +    }))
319: +  }
320: +
321: +  function sectionStats(label: string, msgs: MessageV2.WithParts[]) {
322: +    const tokens = msgs.reduce((n, m) => n + messageTokens(m), 0)
323: +    return { label, count: msgs.length, tokens }
324: +  }
325: +
326:    export async function process(input: {
327:      parentID: string
328:      messages: MessageV2.WithParts[]
329: @@ -106,6 +360,71 @@ export namespace SessionCompaction {
330:      auto: boolean
331:    }) {
332:      const userMessage = input.messages.findLast((m) => m.info.id === input.parentID)!.info as MessageV2.User
333: +
334: +    // ── Watermark calibration: use real API token count to calibrate budget ──
335: +    const watermark = SessionProcessor.getWatermark(input.sessionID)
336: +    const estimatedTokens = input.messages.reduce((n, m) => n + messageTokens(m), 0)
337: +    const FALLBACK_RATIO = 2.5  // empirical: real tokens ≈ 2-2.6x estimated (no system prompt, no JSON overhead in estimate)
338: +    let ratio = FALLBACK_RATIO
339: +    if (watermark && estimatedTokens > 0) {
340: +      ratio = watermark.realMessageTokens / estimatedTokens
341: +      ratio = Math.max(1, Math.min(ratio, 5))  // clamp [1, 5]
342: +    }
343: +
344: +    // Safety: refuse manual compaction if context is too small.
345: +    // Need at least PRESERVE_BUDGET * 2 real tokens to have a meaningful interlude.
346: +    const MIN_CONTEXT = PRESERVE_BUDGET * 2  // 64K
347: +    const realContext = watermark?.realMessageTokens ?? estimatedTokens * FALLBACK_RATIO
348: +    if (!input.auto && realContext < MIN_CONTEXT) {
349: +      log.warn("compaction skipped: context too small", {
350: +        realContext: Math.round(realContext),
351: +        minContext: MIN_CONTEXT,
352: +        hasWatermark: !!watermark,
353: +      })
354: +      return "continue"
355: +    }
356: +
357: +    const calibratedPreserve = Math.floor(PRESERVE_BUDGET / ratio)
358: +    const calibratedCheckpoint = Math.floor(CHECKPOINT_BUDGET / ratio)
359: +
360: +    const anchor = selectAnchor({
361: +      messages: input.messages,
362: +      summaryBudget: SUMMARY_BUDGET,
363: +      preserveBudget: calibratedPreserve,
364: +      checkpointBudget: calibratedCheckpoint,
365: +    })
366: +    const { anchorMessageID, preludeMessageID, prelude, interlude, temporal } = anchor
367: +
368: +    debugLog("1-select", {
369: +      total: input.messages.length,
370: +      totalTokens: estimatedTokens,
371: +      watermark,
372: +      ratio,
373: +      anchorMessageID,
374: +      preludeMessageID,
375: +      budgets: { summary: SUMMARY_BUDGET, preserve: PRESERVE_BUDGET, checkpoint: CHECKPOINT_BUDGET },
376: +      calibratedBudgets: { preserve: calibratedPreserve, checkpoint: calibratedCheckpoint },
377: +      stats: {
378: +        prelude: sectionStats("prelude", prelude),
379: +        interlude: sectionStats("interlude", interlude),
380: +        temporal: sectionStats("temporal", temporal),
381: +      },
382: +      prelude: { count: prelude.length, messages: summarizeMessages(prelude) },
383: +      interlude: { count: interlude.length, messages: summarizeMessages(interlude) },
384: +      temporal: { count: temporal.length, messages: summarizeMessages(temporal) },
385: +    })
386: +
387: +    // Safety: refuse compaction if interlude is too small to be meaningful.
388: +    // With < 3 messages, the compaction agent has nothing useful to summarize.
389: +    if (interlude.length < 3) {
390: +      log.warn("compaction skipped: interlude too small", {
391: +        interlude: interlude.length,
392: +        total: input.messages.length,
393: +        auto: input.auto,
394: +      })
395: +      return "continue"
396: +    }
397: +
398:      const agent = await Agent.get("compaction")
399:      const model = agent.model
400:        ? await Provider.getModel(agent.model.providerID, agent.model.modelID)
401: @@ -136,6 +455,18 @@ export namespace SessionCompaction {
402:          created: Date.now(),
403:        },
404:      })) as MessageV2.Assistant
405: +    const parentMessage = await MessageV2.get({
406: +      sessionID: input.sessionID,
407: +      messageID: input.parentID,
408: +    })
409: +    const compactionPart = parentMessage.parts.find((part) => part.type === "compaction")
410: +    if (compactionPart) {
411: +      await Session.updatePart({
412: +        ...compactionPart,
413: +        anchorMessageID,
414: +        preludeMessageID,
415: +      })
416: +    }
417:      const processor = SessionProcessor.create({
418:        assistantMessage: msg,
419:        sessionID: input.sessionID,
420: @@ -148,58 +479,120 @@ export namespace SessionCompaction {
421:        { sessionID: input.sessionID },
422:        { context: [], prompt: undefined },
423:      )
424: -    const defaultPrompt = `Provide a detailed prompt for continuing our conversation above.
425: -Focus on information that would be helpful for continuing the conversation, including what we did, what we're doing, which files we're working on, and what we're going to do next.
426: -The summary that you construct will be used so that another agent can read it and continue the work.
427:  
428: -When constructing the summary, try to stick to this template:
429: ----
430: -## Goal
431: +    // ── Serialize conversation into XML-wrapped single user message ──
432: +    // This prevents the model from entering "continuation mode" by treating
433: +    // the conversation as quoted data rather than an active dialogue.
434: +    const sanitize = (msgs: MessageV2.WithParts[]) =>
435: +      msgs.length > 0 ? mergeConsecutiveRoles(sanitizeToolMessages(MessageV2.toModelMessages(msgs, model))) : []
436:  
437: -[What goal(s) is the user trying to accomplish?]
438: +    function serializeMessages(msgs: ModelMessage[]): string {
439: +      return msgs.map((m) => {
440: +        const role = m.role === "assistant" ? "assistant" : "user"
441: +        const text = typeof m.content === "string"
442: +          ? m.content
443: +          : Array.isArray(m.content)
444: +            ? m.content.map((p: any) => (typeof p === "string" ? p : p?.text ?? "")).join("\n")
445: +            : ""
446: +        return `[${role}]\n${text}`
447: +      }).join("\n\n")
448: +    }
449:  
450: -## Instructions
451: +    const preludeMessages = sanitize(prelude)
452: +    const interludeMessages = sanitize(interlude)
453: +    const preludeText = serializeMessages(preludeMessages)
454: +    const interludeText = serializeMessages(interludeMessages)
455:  
456: -- [What important instructions did the user give you that are relevant]
457: -- [If there is a plan or spec, include information about it so next agent can continue using it]
458: +    const COMPLETION_MARKER = "═══ COMPACTION COMPLETED ═══"
459:  
460: -## Discoveries
461: +    // Build the compaction instruction that goes after the conversation block
462: +    const defaultInstruction = [
463: +      "═══ COMPACTION INSTRUCTION ═══",
464: +      "Generate a summary of ONLY the <interlude> section above.",
465: +      "Do NOT continue the conversation. Do NOT execute tool calls. Do NOT repeat prelude content.",
466: +      "Output ONLY a structured summary following the format in the system prompt.",
467: +      `End your output with exactly: ${COMPLETION_MARKER}`,
468: +    ].join("\n")
469: +    const instruction = compacting.prompt ?? [defaultInstruction, ...compacting.context].join("\n\n")
470:  
471: -[What notable things were learned during this conversation that would be useful for the next agent to know when continuing the work]
472: +    // Single user message with XML-wrapped conversation + repeated instruction
473: +    const conversationBlock = [
474: +      "<conversation>",
475: +      ...(preludeText ? ["<prelude>", preludeText, "</prelude>"] : []),
476: +      "<interlude>",
477: +      interludeText,
478: +      "</interlude>",
479: +      "</conversation>",
480: +      "",
481: +      instruction,
482: +    ].join("\n")
483:  
484: -## Accomplished
485: +    const compactionMessages: ModelMessage[] = [
486: +      { role: "user" as const, content: conversationBlock },
487: +    ]
488:  
489: -[What work has been completed, what work is still in progress, and what work is left?]
490: +    debugLog("2-pre-compact", {
491: +      model: `${model.providerID}/${model.id}`,
492: +      agentPrompt: agent.prompt ?? null,
493: +      instruction,
494: +      messageCount: compactionMessages.length,
495: +      preludeChars: preludeText.length,
496: +      interludeChars: interludeText.length,
497: +      messages: compactionMessages,
498: +    })
499:  
500: -## Relevant files / directories
501: +    // ── Execute compaction with retry on missing completion marker ──
502: +    const MAX_ATTEMPTS = 2
503:  
504: -[Construct a structured list of relevant files that have been read, edited, or created that pertain to the task at hand. If all the files in a directory are relevant, include the path to the directory.]
505: ----`
506: +    let summaryText = ""
507: +    let result: string = "continue"
508:  
509: -    const promptText = compacting.prompt ?? [defaultPrompt, ...compacting.context].join("\n\n")
510: -    const result = await processor.process({
511: -      user: userMessage,
512: -      agent,
513: -      abort: input.abort,
514: -      sessionID: input.sessionID,
515: -      tools: {},
516: -      system: [],
517: -      messages: [
518: -        ...MessageV2.toModelMessages(input.messages, model),
519: -        {
520: -          role: "user",
521: -          content: [
522: -            {
523: -              type: "text",
524: -              text: promptText,
525: -            },
526: -          ],
527: -        },
528: -      ],
529: -      model,
530: +    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
531: +      result = await processor.process({
532: +        user: userMessage,
533: +        agent,
534: +        abort: input.abort,
535: +        sessionID: input.sessionID,
536: +        tools: {},
537: +        system: [],
538: +        messages: compactionMessages,
539: +        model,
540: +        maxOutputTokensOverride: SUMMARY_BUDGET,
541: +      })
542: +
543: +      const summaryParts = (await MessageV2.parts(msg.id)).filter((p) => p.type === "text")
544: +      summaryText = summaryParts.map((p) => p.type === "text" ? p.text : "").join("\n")
545: +
546: +      // Truncate at first completion marker to prevent repeated output
547: +      const markerPos = summaryText.indexOf(COMPLETION_MARKER)
548: +      if (markerPos >= 0) {
549: +        summaryText = summaryText.slice(0, markerPos + COMPLETION_MARKER.length)
550: +        log.info("compaction completed", { attempt, tokens: Token.estimate(summaryText) })
551: +        break
552: +      }
553: +
554: +      if (attempt < MAX_ATTEMPTS) {
555: +        log.warn("compaction missing completion marker, retrying", { attempt, tokens: Token.estimate(summaryText), preview: summaryText.slice(0, 200) })
556: +        // Retry with the same messages — the model may produce a valid summary on second attempt
557: +        continue
558: +      }
559: +
560: +      log.warn("compaction failed after retries", { attempts: MAX_ATTEMPTS, tokens: Token.estimate(summaryText), preview: summaryText.slice(0, 200) })
561: +    }
562: +    debugLog("3-post-compact", {
563: +      result,
564: +      error: processor.message.error ?? null,
565: +      summaryTokens: Token.estimate(summaryText),
566: +      completionMarkerFound: summaryText.includes(COMPLETION_MARKER),
567: +      summary: summaryText,
568: +      sections: {
569: +        prelude: fullMessages(prelude),
570: +        interlude: fullMessages(interlude),
571: +        temporal: fullMessages(temporal),
572: +      },
573:      })
574:  
575: -    if (result === "continue" && input.auto) {
576: +    if (result === "continue") {
577:        const continueMsg = await Session.updateMessage({
578:          id: Identifier.ascending("message"),
579:          role: "user",
580: @@ -216,7 +609,7 @@ When constructing the summary, try to stick to this template:
581:          sessionID: input.sessionID,
582:          type: "text",
583:          synthetic: true,
584: -        text: "Continue if you have next steps, or stop and ask for clarification if you are unsure how to proceed.",
585: +        text: Flag.OPENCODE_COMPACTION_CONTINUE_PROMPT || "Continue if you have next steps, or stop and ask for clarification if you are unsure how to proceed.",
586:          time: {
587:            start: Date.now(),
588:            end: Date.now(),
589: @@ -224,6 +617,15 @@ When constructing the summary, try to stick to this template:
590:        })
591:      }
592:      if (processor.message.error) return "stop"
593: +    // Reset watermark so the build agent's first finish-step writes a fresh one.
594: +    // Pass pre-compaction anchor stats for the CompactionStats event.
595: +    SessionProcessor.resetWatermark(input.sessionID, {
596: +      total: input.messages.length,
597: +      ratio,
598: +      prelude: { count: prelude.length, tokens: prelude.reduce((n, m) => n + messageTokens(m), 0) },
599: +      interlude: { count: interlude.length, tokens: interlude.reduce((n, m) => n + messageTokens(m), 0) },
600: +      temporal: { count: temporal.length, tokens: temporal.reduce((n, m) => n + messageTokens(m), 0) },
601: +    })
602:      Bus.publish(Event.Compacted, { sessionID: input.sessionID })
603:      return "continue"
604:    }
605: diff --git a/packages/opencode/src/session/index.ts b/packages/opencode/src/session/index.ts
606: index b0ffaaf70..e73bacb35 100644
607: --- a/packages/opencode/src/session/index.ts
608: +++ b/packages/opencode/src/session/index.ts
609: @@ -170,7 +170,9 @@ export namespace Session {
610:          directory: Instance.directory,
611:          title,
612:        })
613: -      const msgs = await messages({ sessionID: input.sessionID })
614: +      // Use filterCompacted to only copy messages the model actually sees,
615: +      // excluding interlude messages from previous compactions.
616: +      const msgs = await MessageV2.filterCompacted(MessageV2.stream(input.sessionID))
617:        const idMap = new Map<string, string>()
618:  
619:        for (const msg of msgs) {
620: diff --git a/packages/opencode/src/session/message-v2.ts b/packages/opencode/src/session/message-v2.ts
621: index 70763548c..8d5591a1e 100644
622: --- a/packages/opencode/src/session/message-v2.ts
623: +++ b/packages/opencode/src/session/message-v2.ts
624: @@ -3,6 +3,7 @@ import z from "zod"
625:  import { NamedError } from "@opencode-ai/util/error"
626:  import { APICallError, convertToModelMessages, LoadAPIKeyError, type ModelMessage, type UIMessage } from "ai"
627:  import { Identifier } from "../id/id"
628: +import { appendFileSync } from "fs"
629:  import { LSP } from "../lsp"
630:  import { Snapshot } from "@/snapshot"
631:  import { fn } from "@/util/fn"
632: @@ -11,6 +12,7 @@ import { ProviderError } from "@/provider/error"
633:  import { iife } from "@/util/iife"
634:  import { type SystemError } from "bun"
635:  import type { Provider } from "@/provider/provider"
636: +import { Flag } from "@/flag/flag"
637:  
638:  export namespace MessageV2 {
639:    export const OutputLengthError = NamedError.create("MessageOutputLengthError", z.object({}))
640: @@ -192,6 +194,8 @@ export namespace MessageV2 {
641:    export const CompactionPart = PartBase.extend({
642:      type: z.literal("compaction"),
643:      auto: z.boolean(),
644: +    anchorMessageID: z.string().optional(),
645: +    preludeMessageID: z.string().optional(),
646:    }).meta({
647:      ref: "CompactionPart",
648:    })
649: @@ -560,7 +564,7 @@ export namespace MessageV2 {
650:            if (part.type === "compaction") {
651:              userMessage.parts.push({
652:                type: "text",
653: -              text: "What did we do so far?",
654: +              text: Flag.OPENCODE_COMPACTION_RECALL_PROMPT || "What did we do so far?",
655:              })
656:            }
657:            if (part.type === "subtask") {
658: @@ -691,8 +695,44 @@ export namespace MessageV2 {
659:  
660:      const tools = Object.fromEntries(Array.from(toolNames).map((toolName) => [toolName, { toModelOutput }]))
661:  
662: +    // [PATCH] Merge consecutive messages with the same role to ensure strict
663: +    // user/assistant alternation (required by Anthropic API).
664: +    //
665: +    // Root cause: opencode's multi-step tool loop stores each step as a separate
666: +    // assistant message. Normally harmless, but after compaction filterCompacted()
667: +    // removes interlude messages, leaving adjacent assistant messages without
668: +    // intervening user messages.
669: +    //
670: +    // This covers the BUILD-AGENT path (toModelMessages → convertToModelMessages).
671: +    // The COMPACTION-AGENT path has a parallel fix: mergeConsecutiveRoles() in
672: +    // compaction.ts, applied after sanitizeToolMessages().
673: +    const merged: UIMessage[] = []
674: +    const violations: Array<{ index: number; role: string; prevId: string; currId: string }> = []
675: +    for (const msg of result) {
676: +      if (merged.length > 0 && merged[merged.length - 1].role === msg.role) {
677: +        violations.push({
678: +          index: result.indexOf(msg),
679: +          role: msg.role,
680: +          prevId: merged[merged.length - 1].id,
681: +          currId: msg.id,
682: +        })
683: +        merged[merged.length - 1].parts.push(...msg.parts)
684: +      } else {
685: +        merged.push({ ...msg, parts: [...msg.parts] })
686: +      }
687: +    }
688: +    if (violations.length > 0) {
689: +      // Warn: data violates Anthropic's strict user/assistant alternation requirement.
690: +      // Dump to ./calldump-role-violation.log in cwd for post-mortem analysis.
691: +      try {
692: +        const ts = new Date().toISOString()
693: +        appendFileSync("calldump-role-violation.log",
694: +          `${ts} WARN consecutive-role-merge: ${result.length}→${merged.length} msgs, ${violations.length} violations: ${violations.map(v => `[${v.index}]${v.role}`).join(",")}\n`)
695: +      } catch {}
696: +    }
697: +
698:      return convertToModelMessages(
699: -      result.filter((msg) => msg.parts.some((part) => part.type !== "step-start")),
700: +      merged.filter((msg) => msg.parts.some((part) => part.type !== "step-start")),
701:        {
702:          //@ts-expect-error (convertToModelMessages expects a ToolSet but only actually needs tools[name]?.toModelOutput)
703:          tools,
704: @@ -736,17 +776,97 @@ export namespace MessageV2 {
705:    export async function filterCompacted(stream: AsyncIterable<MessageV2.WithParts>) {
706:      const result = [] as MessageV2.WithParts[]
707:      const completed = new Set<string>()
708: +    const state = {
709: +      anchor: "",
710: +      prelude: "",
711: +      marker: -1,
712: +      markerID: "",
713: +      anchorFound: false,
714: +    }
715: +    // Debug: track filterCompacted behavior
716: +    const debugDir = process.env.OPENCODE_COMPACTION_DEBUG_DIR
717: +    const debugLines: string[] = []
718: +    const dbg = (msg: string) => { if (debugDir) debugLines.push(msg) }
719: +
720:      for await (const msg of stream) {
721:        result.push(msg)
722: +
723: +      // Phase 3: past anchor, collecting prelude prefix — read to end of stream
724: +      if (state.anchorFound && state.prelude) continue
725: +
726: +      // Phase 1: looking for anchor (temporal suffix boundary)
727: +      if (state.anchor && msg.info.id === state.anchor) {
728: +        state.anchorFound = true
729: +        dbg(`anchorFound: ${msg.info.id} at result[${result.length - 1}]`)
730: +        if (!state.prelude) break
731: +        continue
732: +      }
733: +
734: +      // Find the compaction marker
735:        if (
736: +        state.marker < 0 &&
737:          msg.info.role === "user" &&
738:          completed.has(msg.info.id) &&
739:          msg.parts.some((part) => part.type === "compaction")
740: -      )
741: -        break
742: -      if (msg.info.role === "assistant" && msg.info.summary && msg.info.finish) completed.add(msg.info.parentID)
743: +      ) {
744: +        state.marker = result.length - 1
745: +        state.markerID = msg.info.id
746: +        const part = msg.parts.find((part) => part.type === "compaction") as MessageV2.CompactionPart | undefined
747: +        const anchor = part?.anchorMessageID
748: +        if (!anchor) break
749: +        state.anchor = anchor
750: +        state.prelude = part?.preludeMessageID ?? ""
751: +        dbg(`markerFound: ${msg.info.id} at result[${result.length - 1}], anchor=${anchor}, prelude=${state.prelude}`)
752: +        if (msg.info.id === anchor) {
753: +          state.anchorFound = true
754: +          if (!state.prelude) break
755: +        }
756: +      }
757: +      // Debug: log compaction markers that fail the completed check
758: +      if (
759: +        state.marker < 0 &&
760: +        msg.info.role === "user" &&
761: +        !completed.has(msg.info.id) &&
762: +        msg.parts.some((part) => part.type === "compaction")
763: +      ) {
764: +        dbg(`markerSkipped: ${msg.info.id} NOT in completed (completed=${JSON.stringify([...completed])})`)
765: +      }
766: +      if (msg.info.role === "assistant" && msg.info.summary && msg.info.finish) {
767: +        completed.add(msg.info.parentID)
768: +        dbg(`completed: added ${msg.info.parentID} from assistant ${msg.info.id} (summary=${msg.info.summary}, finish=${msg.info.finish})`)
769: +      }
770:      }
771: +
772: +    // Safety: if anchor was set but never found, truncate to marker
773: +    if (state.anchor && !state.anchorFound && state.marker >= 0) result.length = state.marker + 1
774: +
775:      result.reverse()
776: +    // result is now chronological: [prelude...] [compaction+summary] [temporal...]
777: +    // Drop the interlude (messages between prelude and compaction marker)
778: +    if (state.prelude && state.anchorFound) {
779: +      const preludeIdx = result.findIndex((m) => m.info.id === state.prelude)
780: +      const anchorIdx = result.findIndex((m) => m.info.id === state.anchor)
781: +      const markerIdx = result.findIndex((m) => m.info.id === state.markerID)
782: +      dbg(`splice: preludeIdx=${preludeIdx}, anchorIdx=${anchorIdx}, markerIdx=${markerIdx}, total=${result.length}`)
783: +      // Drop interlude only: [prelude+1 .. anchor-1]
784: +      // Chronological order: [prelude] [interlude] [anchor=temporal start] [temporal] [marker+summary] [new msgs]
785: +      if (preludeIdx >= 0 && anchorIdx > preludeIdx + 1) {
786: +        const removed = anchorIdx - preludeIdx - 1
787: +        result.splice(preludeIdx + 1, anchorIdx - preludeIdx - 1)
788: +        dbg(`spliced: removed ${removed} interlude messages, result=${result.length}`)
789: +      }
790: +    }
791: +
792: +    // Write debug log
793: +    if (debugDir && debugLines.length > 0) {
794: +      try {
795: +        const { mkdirSync, appendFileSync } = await import("fs")
796: +        mkdirSync(debugDir, { recursive: true })
797: +        const ts = new Date().toISOString().replace(/[:.]/g, "-")
798: +        appendFileSync(`${debugDir}/${ts}_filterCompacted.log`, debugLines.join("\n") + "\n\nstate=" + JSON.stringify(state) + "\nresult.length=" + result.length + "\n")
799: +      } catch {}
800: +    }
801: +
802:      return result
803:    }
804:  
805: -- 
806: 2.43.0
807: 
808: 

(End of file - total 808 lines)
</content>
```

**Tool: read**

**Input:**
```json
{
  "filePath": "patches/0004-fix-restore-LLM-dump-enhancement-variant-reasoning-o.patch"
}
```

**Output:**
```
<path>patches/0004-fix-restore-LLM-dump-enhancement-variant-reasoning-o.patch</path>
<type>file</type>
<content>1: From 6ac01a9ae3425c50e680a328fc1a6f0afa7fc36c Mon Sep 17 00:00:00 2001
2: From: nullgate <nullgate@outlook.com>
3: Date: Fri, 13 Feb 2026 16:42:13 +0800
4: Subject: [PATCH 4/6] fix: restore LLM dump enhancement
5:  (variant/reasoning/options/providerOptions) after rebase
6: 
7: ---
8:  packages/opencode/src/session/llm.ts | 17 +++++++++++++++--
9:  1 file changed, 15 insertions(+), 2 deletions(-)
10: 
11: diff --git a/packages/opencode/src/session/llm.ts b/packages/opencode/src/session/llm.ts
12: index b2f868a9e..e7a18cee2 100644
13: --- a/packages/opencode/src/session/llm.ts
14: +++ b/packages/opencode/src/session/llm.ts
15: @@ -52,7 +52,12 @@ export namespace LLM {
16:      return _dumpRemaining > 0
17:    }
18:  
19: -  function dumpInput(input: StreamInput, system: string[], maxOutputTokens: number | undefined) {
20: +  function dumpInput(
21: +    input: StreamInput,
22: +    system: string[],
23: +    maxOutputTokens: number | undefined,
24: +    extra?: { options?: Record<string, any>; providerOptions?: Record<string, any>; variant?: string },
25: +  ) {
26:      if (!LLM_DEBUG_DIR) return ""
27:      if (input.agent.name === "title") return ""
28:      try {
29: @@ -68,10 +73,14 @@ export namespace LLM {
30:          model: `${input.model.providerID}/${input.model.id}`,
31:          agent: input.agent.name,
32:          mode: input.agent.mode,
33: +        variant: extra?.variant,
34: +        reasoning: input.model.capabilities?.reasoning,
35:          systemParts: system.length,
36:          systemChars: system.reduce((s, x) => s + x.length, 0),
37:          messageCount: input.messages.length,
38:          maxOutputTokens,
39: +        options: extra?.options,
40: +        providerOptions: extra?.providerOptions,
41:          system,
42:          messages: input.messages,
43:        }, null, 2))
44: @@ -267,7 +276,11 @@ export namespace LLM {
45:      // ── LLM debug dump (input) ──────────────────────────────────
46:      let _dumpTag = ""
47:      if (shouldDump()) {
48: -      _dumpTag = dumpInput(input, system, maxOutputTokens)
49: +      _dumpTag = dumpInput(input, system, maxOutputTokens, {
50: +        options: params.options,
51: +        providerOptions: ProviderTransform.providerOptions(input.model, params.options),
52: +        variant: input.user.variant,
53: +      })
54:      }
55:  
56:      return streamText({
57: -- 
58: 2.43.0
59: 
60: 

(End of file - total 60 lines)
</content>
```

**Tool: read**

**Input:**
```json
{
  "filePath": "patches/0005-refactor-move-watermark.json-to-.opencode-ephemeral.patch"
}
```

**Output:**
```
<path>patches/0005-refactor-move-watermark.json-to-.opencode-ephemeral.patch</path>
<type>file</type>
<content>1: From 8a061462195af6b50b1b1aff82d30acd6804795b Mon Sep 17 00:00:00 2001
2: From: nullgate <nullgate@outlook.com>
3: Date: Fri, 13 Feb 2026 21:13:42 +0800
4: Subject: [PATCH 5/6] refactor: move watermark.json to .opencode/ephemeral/
5: 
6: ---
7:  packages/opencode/src/session/processor.ts | 2 +-
8:  1 file changed, 1 insertion(+), 1 deletion(-)
9: 
10: diff --git a/packages/opencode/src/session/processor.ts b/packages/opencode/src/session/processor.ts
11: index a9e07d22e..1d08c17cd 100644
12: --- a/packages/opencode/src/session/processor.ts
13: +++ b/packages/opencode/src/session/processor.ts
14: @@ -53,7 +53,7 @@ export namespace SessionProcessor {
15:    // ── Watermark: real context size from API for compaction calibration ──
16:    // Persisted to .opencode/watermark.json so it survives process restarts.
17:    // Keys are hashed session IDs (a directory may have multiple sessions).
18: -  const WATERMARK_FILE = join(".opencode", "watermark.json")
19: +  const WATERMARK_FILE = join(".opencode", "ephemeral", "watermark.json")
20:    const sessionWatermarks: Record<string, { realMessageTokens: number; ts: number }> = loadWatermarks()
21:  
22:    function hashSID(sessionID: string): string {
23: -- 
24: 2.43.0
25: 
26: 

(End of file - total 26 lines)
</content>
```

**Tool: read**

**Input:**
```json
{
  "filePath": "patches/0006-fix-calldump-role-violation-only-writes-when-COMPACT.patch"
}
```

**Output:**
```
<path>patches/0006-fix-calldump-role-violation-only-writes-when-COMPACT.patch</path>
<type>file</type>
<content>1: From 00893208ebf9ac4d7698a6906f0b694fffdca1e7 Mon Sep 17 00:00:00 2001
2: From: nullgate <nullgate@outlook.com>
3: Date: Sat, 14 Feb 2026 07:46:21 +0800
4: Subject: [PATCH 6/6] fix: calldump-role-violation only writes when
5:  COMPACTION_DEBUG_DIR is set
6: 
7: ---
8:  packages/opencode/src/session/message-v2.ts | 15 +++++++++------
9:  1 file changed, 9 insertions(+), 6 deletions(-)
10: 
11: diff --git a/packages/opencode/src/session/message-v2.ts b/packages/opencode/src/session/message-v2.ts
12: index 8d5591a1e..b4a7affc0 100644
13: --- a/packages/opencode/src/session/message-v2.ts
14: +++ b/packages/opencode/src/session/message-v2.ts
15: @@ -4,6 +4,7 @@ import { NamedError } from "@opencode-ai/util/error"
16:  import { APICallError, convertToModelMessages, LoadAPIKeyError, type ModelMessage, type UIMessage } from "ai"
17:  import { Identifier } from "../id/id"
18:  import { appendFileSync } from "fs"
19: +import { join } from "path"
20:  import { LSP } from "../lsp"
21:  import { Snapshot } from "@/snapshot"
22:  import { fn } from "@/util/fn"
23: @@ -723,12 +724,14 @@ export namespace MessageV2 {
24:      }
25:      if (violations.length > 0) {
26:        // Warn: data violates Anthropic's strict user/assistant alternation requirement.
27: -      // Dump to ./calldump-role-violation.log in cwd for post-mortem analysis.
28: -      try {
29: -        const ts = new Date().toISOString()
30: -        appendFileSync("calldump-role-violation.log",
31: -          `${ts} WARN consecutive-role-merge: ${result.length}→${merged.length} msgs, ${violations.length} violations: ${violations.map(v => `[${v.index}]${v.role}`).join(",")}\n`)
32: -      } catch {}
33: +      const debugDir = process.env.OPENCODE_COMPACTION_DEBUG_DIR
34: +      if (debugDir) {
35: +        try {
36: +          const ts = new Date().toISOString()
37: +          appendFileSync(join(debugDir, "calldump-role-violation.log"),
38: +            `${ts} WARN consecutive-role-merge: ${result.length}→${merged.length} msgs, ${violations.length} violations: ${violations.map(v => `[${v.index}]${v.role}`).join(",")}\n`)
39: +        } catch {}
40: +      }
41:      }
42:  
43:      return convertToModelMessages(
44: -- 
45: 2.43.0
46: 
47: 

(End of file - total 47 lines)
</content>
```

---

## Assistant (Build · kimi-k2.5-free · 24.4s)

_Thinking:_

I've now read all 6 patches. Let me analyze them according to the AGENT.md instructions:

**Patch 0001** (16K lines):
- Files modified: `flag.ts`, `processor.ts`, `prompt.ts`
- Core: Adds environment variable flags, watermark calibration for compaction, usage tracking, session token budget
- Key functions: `resetWatermark()`, `loadWatermarks()`, `persistWatermarks()`, `effectiveTokens()`, `logUsage()`, `writeSnapshot()`

**Patch 0002** (6K lines):
- Files modified: `llm.ts`
- Core: LLM debug dump, snapshot capture, maxOutputTokensOverride
- Key functions: `shouldDump()`, `dumpInput()`, `dumpOutput()`, `getLastMessages()`

**Patch 0003** (34K lines):
- Files modified: `provider.ts`, `transform.ts`, `compaction.ts`, `index.ts`, `message-v2.ts`
- Core: Three-segment compaction (prelude/interlude/temporal), anchor-based selection, OUTPUT_TOKEN_MAX bumped to 64K, filterCompacted rewrite, fork fix
- Key functions: `selectAnchor()`, `sanitizeToolMessages()`, `mergeConsecutiveRoles()`, `messageTokens()`, `hasCheckpointMarker()`, `debugLog()`

**Patch 0004** (2K lines):
- Files modified: `llm.ts`
- Core: Adds variant/reasoning/options/providerOptions to LLM dump

**Patch 0005** (1K lines):
- Files modified: `processor.ts`
- Core: Moves watermark.json to .opencode/ephemeral/

**Patch 0006** (1K lines):
- Files modified: `message-v2.ts`
- Core: Only writes calldump-role-violation when COMPACTION_DEBUG_DIR is set

Now let me write the full analysis and synthesis.

## Patch Analysis

### Survey (6 patches, ~60KB total)

| Patch | Size | Files | Class |
|-------|------|-------|-------|
| 0001 | 16KB | flag.ts, processor.ts, prompt.ts | B (env/tracking) |
| 0002 | 6KB | llm.ts | C (debug/snapshot) |
| 0003 | 34KB | provider.ts, transform.ts, compaction.ts, index.ts, message-v2.ts | A (core algorithm) |
| 0004 | 2KB | llm.ts | Fix |
| 0005 | 1KB | processor.ts | Refactor |
| 0006 | 1KB | message-v2.ts | Fix |

---

### Core Patches (0001-0003)

#### 0001 — B-class: Environment Flags, Watermark Calibration, Usage Tracking

**Files:** 3 files, +255 lines

**Core change:** Introduces the infrastructure for monitoring and controlling compaction. Adds 6 environment variables (`OPENCODE_COMPACTION_RECALL_PROMPT`, `OPENCODE_COMPACTION_CONTINUE_PROMPT`, `OPENCODE_COMPACTION_DEBUG_DIR`, `OPENCODE_USAGE_LOG`, `OPENCODE_SESSION_TOKEN_BUDGET`, `OPENCODE_SNAPSHOT_DIR`). Implements watermark tracking to measure real API token counts vs estimates, and a session token budget with emergency shutdown.

**Key functions/constants:**
- `WATERMARK_FILE` — persists real token counts to `.opencode/watermark.json`
- `hashSID()` — SHA256 hash of session ID for watermark keys
- `resetWatermark()` — called post-compaction to clear and save stats
- `effectiveTokens()` — weighted token formula: `input + cache_read×0.1 + (output+reasoning)×5`
- `logUsage()` — append-only JSONL usage logging
- `writeSnapshot()` — dumps messages + usage per LLM call
- `Event.CompactionStats` — bus event for pre/post compaction metrics

**Interactions:** Provides the calibration data (watermark) that 0003 uses for anchor selection. The usage tracking and budget are independent monitoring features.

---

#### 0002 — C-class: LLM Debug Dump, Snapshot Capture

**Files:** 1 file, +109 lines

**Core change:** Adds on-demand LLM call debugging via `OPENCODE_LLM_DEBUG_DIR`. Triggered by creating `.dump-count-N` files (N=1-9). Also adds `getLastMessages()` to capture final messages sent to API for the snapshot feature.

**Key functions/constants:**
- `shouldDump()` — checks for trigger files, manages in-memory counter
- `dumpInput()` / `dumpOutput()` — writes JSON files with full request/response
- `getLastMessages()` — returns last messages array for external capture
- `_lastMessages` — module-level cache of final message array

**Interactions:** Enables 0001's snapshot feature (processor calls `LLM.getLastMessages()`). The `maxOutputTokensOverride` parameter is used by 0003's compaction agent to limit summary length.

---

#### 0003 — A-class: Three-Segment Compaction Algorithm

**Files:** 5 files, +572 lines

**Core change:** Replaces single-summary compaction with anchor-based three-segment model. Bumps `OUTPUT_TOKEN_MAX` from 32K→64K. Adds `limit.input` merging. Rewrites `filterCompacted()` to properly reconstruct message stream post-compaction. Fixes fork to use filtered messages.

**Key functions/constants:**
- `selectAnchor()` — three-pass algorithm: temporal (reverse), prelude (checkpoint scan), interlude (remainder)
- `SUMMARY_BUDGET = 12_500`, `PRESERVE_BUDGET = 32_000`, `CHECKPOINT_BUDGET = 50_000` — segment budgets
- `CHECKPOINT_MARKER = "═══ CHECKPOINT"` — marker for prelude boundary
- `messageTokens()` — estimates tokens including tool call inputs (previously missed)
- `sanitizeToolMessages()` / `mergeConsecutiveRoles()` — converts tool messages to text for APIs without tool support
- `serializeMessages()` — wraps conversation in XML tags to prevent continuation mode
- `filterCompacted()` — rebuilt to handle prelude/interlude/temporal boundaries using anchor/prelude message IDs

**Interactions:** Uses 0001's watermark for calibration (`getWatermark()`), calls `resetWatermark()` post-compaction. Uses 0002's `maxOutputTokensOverride`. Provides anchor IDs stored in CompactionPart for `filterCompacted()` to use.

---

### Minor Patches (0004-0006)

**0004:** Enhances LLM dump to include `variant`, `reasoning`, `options`, and `providerOptions` for better debugging. Restores fields lost in rebase.

**0005:** Refactors watermark.json location from `.opencode/watermark.json` to `.opencode/ephemeral/watermark.json` to clarify it's non-essential state.

**0006:** Fixes role violation logging to only write when `OPENCODE_COMPACTION_DEBUG_DIR` is set (previously always wrote to cwd).

---

### Synthesis

**1. Problem solved:** Upstream opencode summarizes the entire conversation when context overflows. This loses important early context (project setup, key decisions) and recent context (current working state). The patch set replaces this with a surgical approach that preserves critical segments while summarizing only the bulk middle section.

**2. Three-segment compaction algorithm:**
- **Prelude:** Early messages preserved verbatim. Selection prefers messages after the latest `CHECKPOINT_MARKER` within budget, falling back to simple prefix budget if no checkpoint exists.
- **Interlude:** Middle messages sent to a dedicated compaction agent for summarization. Must be ≥3 messages or compaction is skipped.
- **Temporal:** Recent messages preserved verbatim, collected backwards from the latest message up to `PRESERVE_BUDGET`.

The algorithm uses **watermark calibration**: real API token counts (from usage responses) are compared to estimates to compute a ratio (typically 2-2.5x). Budgets are divided by this ratio to convert real tokens to estimated tokens for selection.

**3. Watermark calibration mechanism:** Each finish-step records `realMessageTokens = input + cache_read - system_estimate`. These are persisted to `watermark.json` keyed by hashed session ID. Before compaction, the latest watermark divides real budgets to get estimated budgets. After compaction, the watermark is reset and a `CompactionStats` event compares pre/post context sizes.

**4. Instrumentation additions:**
- **Debug dump (0002):** On-demand JSON dumps of LLM requests/responses via trigger files.
- **Snapshot (0001):** Continuous append-only log of messages + usage per call.
- **Usage tracking (0001):** JSONL log with cumulative effective tokens and budget enforcement.
- **Compaction debug (0003):** Stage-by-stage JSON logs of anchor selection and message filtering.
- **Role violation log (0006):** Tracks Anthropic API alternation requirement violations.

```
═══ CHECKPOINT @ 2026-02-14T00:22:07Z ═══
```

---

