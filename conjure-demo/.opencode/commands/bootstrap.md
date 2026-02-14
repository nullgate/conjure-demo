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
