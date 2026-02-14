# opencode-conjure demo project

You are analyzing the opencode-conjure patch set — a series of patches that modify opencode's compaction (context window management) system.

## Context

The patches are in `../patches/`. The patched source tree (if built) is in `../build/opencode/`.

## Your task

1. Read each patch file in `../patches/` in order (0001 through 0005)
2. For each patch, explain:
   - What files are modified and why
   - The core algorithm or behavior change
   - How it interacts with the other patches
3. Produce a summary: what problem does the full patch set solve, and how?

## Compaction primer

opencode uses "compaction" to manage long conversations that exceed the model's context window. The upstream approach summarizes the entire conversation. The conjure patches replace this with a three-segment model:

- **prelude**: early messages preserved verbatim (project setup, key decisions)
- **interlude**: middle messages sent to a summarization model (bulk of conversation)
- **temporal**: recent messages preserved verbatim (current working context)

## Constraints

- Work from the patch files directly — they are the source of truth
- If `../build/opencode/` exists, you may reference the full source for context
- Focus on the compaction-related changes (patches 0001-0003 are the core)
- Patches 0004-0005 are minor fixes, brief coverage is fine

## On compaction

When context gets large, your conversation history will be compacted. The prelude (this file and early setup) and temporal (recent work) are preserved. The middle section is summarized. This is the exact mechanism you are analyzing.

After compaction, re-read `../patches/` to restore context on the patch content.
