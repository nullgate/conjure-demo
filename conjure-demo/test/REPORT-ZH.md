# opencode-conjure 技术报告

## 概述

opencode-conjure 是一组针对 [opencode](https://github.com/anomalyco/opencode) v1.1.65 的 patch，改进其 compaction（上下文窗口管理）机制，使其适用于长时间运行的 agentic 会话。

项目源自 xxfork 的实验性分支，经过 rebase 和精简后以 patch 形式发布，是最后一个通用可分发版本。

## 问题

opencode 原生 compaction 将整个对话历史送去摘要，存在三个核心问题：

1. **Token 估算偏差** — 内部用 `length/4` 估算 token 数，不含 system prompt、tool call 结构开销，实测偏差 2-3 倍
2. **全量摘要丢失关键上下文** — 项目初始化阶段的决策、配置等信息在摘要中被稀释
3. **重复 compaction 时 splice 错误** — `filterCompacted` 用简单截断，多次 compaction 后消息边界错乱

## 方案：三段式 compaction

将对话历史切分为三段，而非全量摘要：

```
[prelude: 保留原文] [interlude: 送去摘要] [temporal: 保留原文]
     ≤50K(有ckpt)         剩余部分          ≤32K
     ≤32K(无ckpt)
```

- **prelude** — 对话开头的关键消息（项目设置、架构决策），保留原文不摘要
- **interlude** — 中间的大量工作对话，送给 compaction model 生成摘要
- **temporal** — 最近的工作上下文，保留原文确保连续性

`selectAnchor()` 算法：
1. Pass 1: 从末尾向前收集 temporal（≤32K）
2. Pass 2: 从开头找 CHECKPOINT 标记确定 prelude（≤50K），无标记则取前 32K
3. 剩余部分即为 interlude

## Patch 清单

| # | 类别 | 内容 |
|---|------|------|
| 0001 | B-class | 环境变量 flag、watermark 校准、session budget 约束、systemEstimate 传递 |
| 0002 | C-class | LLM debug dump、消息快照、maxOutputTokensOverride |
| 0003 | A-class | limit.input 修复、OUTPUT_TOKEN_MAX 64K、anchor-based compaction、filterCompacted 重写 |
| 0004 | Fix | LLM dump 增强字段恢复（rebase 后丢失） |
| 0005 | Refactor | watermark.json 迁移到 .opencode/ephemeral/ |
| 0006 | Fix | calldump-role-violation 日志仅在设置 debug dir 时写入 |

### 核心改动（Patch 0003）

`compaction.ts` +332 行：
- `selectAnchor()` — 三段切分算法
- `sanitizeToolMessages()` — tool call/result 转纯文本，避免无 schema 时 API 400
- `mergeConsecutiveRoles()` — 合并连续同 role 消息，满足 Anthropic 交替要求
- `messagePayload()` — 消息序列化用于 token 估算
- `hasCheckpointMarker()` — 检测 `═══ CHECKPOINT` 标记

`message-v2.ts` +86 行：
- `filterCompacted()` 重写 — 从简单截断改为 anchor/prelude/marker 三阶段算法
- `CompactionPart` schema 新增 `anchorMessageID` / `preludeMessageID`

### Watermark 校准（Patch 0001）

每次 LLM 调用后记录 API 返回的真实 token 数，计算校准系数：

```
ratio = realMessageTokens / estimatedTokens    // 典型值 1.5-3x
calibratedBudget = BUDGET / ratio
```

解决了估算 49K vs 真实 150K 导致 interlude=0、compaction 空操作的问题。Watermark 持久化到 `.opencode/ephemeral/watermark.json`，进程重启不丢失。

## 验证结果

自然触发 compaction 验证通过：
- 160.5K → 40.9K（−75%），ratio 1.98
- prelude 5 msgs / 773 tok，interlude 229 msgs / 66.3K tok，temporal 88 msgs / 14K tok

使用 opencode zen + Kimi（免费）测试 demo 项目，patch 分析任务完成，见 `conjure-demo/test/session-kimi.md`。

## 项目结构

```
opencode-conjure/
  build.sh              # clone + apply patches + compile
  README.md
  patches/              # 6 个 git format-patch 文件
  conjure-demo/         # 自引用 demo 项目
    AGENT.md            # 任务指令：分析自身 patch
    conjure.sh          # 启动脚本
    opencode.json       # 项目配置
    .opencode/
      commands/bootstrap.md
      plugins/conjure.ts  # 精简版插件（motif + compaction stats）
    test/               # 测试输出
```

总计 16 个文件，3,776 行，45KB（打包后）。

## 使用

```bash
# 编译
./build.sh                                          # 从 GitHub clone
./build.sh --local /path/to/opencode                # 从本地 clone
./build.sh --proxy http://host:port                  # 通过代理 clone
./build.sh --clean                                   # 清理重建

# 运行 demo
cd conjure-demo && ./conjure.sh
# 输入 /bootstrap 开始 patch 分析
```

## 局限

- 仅支持 Linux x86-64
- 依赖 bun >= 1.3.8
- Patch 基于 v1.1.65，upstream 更新后可能需要 rebase
- Watermark 校准依赖 API 返回的 usage 数据，不同 provider 行为可能不同
