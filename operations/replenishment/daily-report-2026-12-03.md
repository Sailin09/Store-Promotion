# 执行日报 2026-12-03
<!-- store-promotion-daily:2026-12-03 -->

**仓库：** [Sailin09/Store-Promotion](https://github.com/Sailin09/Store-Promotion)  
**日报文件：** [daily-report-2026-12-03.md](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/daily-report-2026-12-03.md)  
**配套证据：** [daily-report-2026-12-03.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/daily-report-2026-12-03.json)  
**状态文件：** [cloud-daily-report-state.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-daily-report-state.json)  
**业务状态 Issue：** [Issue #2](https://github.com/Sailin09/Store-Promotion/issues/2)

## 1. 区间、逻辑截止与证据覆盖

- **逻辑截止：** 2026-12-03 10:00:00（Asia/Shanghai，2026-12-03T02:00:00Z）。
- **统计区间：** [2026-12-02T02:00:00Z，2026-12-03T02:00:00Z)，即北京时间 12 月 2 日 10:00（含）至 12 月 3 日 10:00（不含）。
- **上一次成功日报截止：** 2026-12-02T02:00:00Z；状态文件记录上日报 Issue #2 评论 ID 7332591090。未使用历史累计 62 条作为每日基线。
- **本次实际只读核验：** Verify Supabase Data，run [46797898554](https://github.com/Sailin09/Store-Promotion/actions/runs/46797898554)，attempt 6，job [143946382250](https://github.com/Sailin09/Store-Promotion/actions/runs/46797898554/job/143946382250)。重跑开始约 2026-12-03T02:00:55Z，job 日志数据库读取时间 02:01:05.684Z，计划最后一条记录时间 02:01:10.4772036Z，run 完成约 02:01:16Z。相对逻辑截止延迟约 **76 秒**。
- **数据库数据时间：** shops/products/mappings/queue 计数于 02:01:06.536Z；32 条 replenishment_plan 最后一条记录为 02:01:10.4772036Z。均晚于逻辑截止，故库存作为核验时点当前库存，不计入区间新增。
- **最新 main：** 核验前 HEAD 为 c02ff66489bd2f3a9545c114a0f522d7924ad0cb。
- **发布历史快照：** Issue #2 评论 [7340258964](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7340258964)，快照核验时间 2026-12-02T09:01:26.547489Z（北京时间 17:01:26）。该快照未显示 02:00Z 区间起点后新增的 Pin；快照之后至逻辑截止没有取得新的完整 published_at 历史。
- **去重：** 已读取 Issue #2 全部 229 条评论，未发现 2026-12-03 日报标记。比较快照时按唯一 Pin ID 与真实 published_at 去重；同一 Pin 不重复计数。
- **覆盖结论：不完整。** 09:01:26Z 后的发布历史缺失；Publisher 在 16:08Z 的 job 只返回 idle，不能代替后续完整发布历史；没有全区间连续 scheduler/job 证据。当前可确认“截至快照未见区间新增”，但全区间最终发布数量仍未确认。

## 2. Pinterest 实际发布

### 五账号区间计数

| 账号 | Handle | 区间确认新增 Pin | 当前结论 |
|---|---|---:|---|
| P1 | icyndizhang | 0 条已观察 | 09:01:26Z 快照未见区间新增；之后未确认 |
| P2 | sailing_981 | 0 条已观察 | 09:01:26Z 快照未见区间新增；之后未确认 |
| P3 | mydecorshop | 0 条已观察 | 09:01:26Z 快照未见区间新增；之后未确认 |
| P4 | cindyzhang62 | 0 条已观察 | 09:01:26Z 快照未见区间新增；之后未确认 |
| P5 | ivy5205 | 0 条已观察 | 09:01:26Z 快照未见区间新增；之后未确认 |

**区间可核实新增 Pin：0 条；全区间最终数量未确认。** 截至 09:01:26Z 的发布快照中，没有一条 published_at 落在本日报区间内。该快照中出现的 Pin [801218590010130336](https://www.pinterest.com/pin/801218590010130336/) 属于 TunaMunStudio，Etsy 商品 ID 461?（快照仅给出 Pin 链接，未取得对应 Etsy listing ID 与完整 published_at 行）；另有 Issue #2 评论 [7332507668](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7332507668) 明确记录其北京时间 12 月 2 日 08:05:03 发布，换算 UTC 为 2026-12-02T00:05:03Z，**早于本区间 02:00Z 起点，不计入本日报**。

### 未发布、失败与待处理

- 最近可读取的 Publisher：run [46922771823](https://github.com/Sailin09/Store-Promotion/actions/runs/46922771823)，job 143608772480，2026-12-02T16:08:33Z 启动；日志结果为 status=idle、reason=outside_publish_window，batch published=0、jobs=1。该结果仅表示这次 job 未发布，不代表全区间发布成功。
- 没有取得区间内可核实的失败 Pin ID；不能据此断言没有失败或待处理任务。
- 09:01:26Z 的发布快照是本次可取得的最后完整历史；其后至 02:00Z 没有完整 Pin 列表、published_at 或最终队列状态。P1–P5 的最终区间数量均列为未确认，而不是将快照缺口推断为完整区间 0。
- Verify attempt 6 的只读检查确认 Pinterest queue 检查步骤成功，scheduler 检查步骤成功；scheduler 名称 store-promotion-pinterest，表达式 */5 * * * *，active=true。这是核验时点配置/状态，不证明每次调度均发布成功。
- 按标题搜索发布复核 Issue，仍可找到旧 Issue [#3：Pinterest 2026-10-23 21:35 发布复核](https://github.com/Sailin09/Store-Promotion/issues/3)；没有找到本区间新建的发布复核 Issue。

## 3. 区间新增补货素材与入库

**区间新增入库：0 条已确认。** 本区间没有取得新 batch、可验证的 queue 插入事件、首次 inserted 记录或实际幂等重跑记录。

| Shop | Etsy 链接 / listing_id | Account / handle | Board 名称 / ID | queue_id | queue_status | snapshot_matches | 来源 / 实际视觉核验时间及证据 | 首次 inserted | 幂等重跑 inserted |
|---|---|---|---|---|---|---|---|---|---|
| 无区间可核实新增素材 | 未取得 | 未确认 | 未确认 | not_run | not_run | not_run | 未完成本区间 Etsy 来源与商品主图视觉核验 | not_run | not_run |

### 未入库候选、批次与阻断

- 区间证据目录内可读取的 cloud-run 文件为：
  - [cloud-run-20261202-051032.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-run-20261202-051032.json)
  - [cloud-run-20261202-111902.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-run-20261202-111902.json)
  - [cloud-run-20261202-171858.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-run-20261202-171858.json)
- 三份 cloud-run 都没有形成可入库的区间新增素材；Etsy 请求、候选发现、batch 创建或入库均没有形成完整可核验证据。证据目录没有 12 月 2 日区间新 batch，也没有本区间 verification 文件。
- 12 月 2 日 17:18Z 的云端审计记录 Browser.list_tabs 需要 originating browser context；当前运行上下文没有 CDP 导航、点击或截图能力。没有完成 Etsy listing 页面、卖家信息、Add to cart 或主图视觉核验。
- Etsy Capture 最近失败 run [46792548120](https://github.com/Sailin09/Store-Promotion/actions/runs/46792548120)，job 143158352255，日志明确记录 HTTP 403 challenge，retry_not_before=2026-12-03T02:07:25.525Z。逻辑截止 02:00Z 时冷却尚未结束；本次未提前重试或绕过限制。
- 最近 batch 仍是 [batch-20261122-051903.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/batch-20261122-051903.json)，其 listing IDs 为 1884132251、1883988142、4405714144、4314290016、4537650021；最新 known_listing_ids 已包含这些 ID，均不得重复入库。
- 历史实际幂等证据仍是区间外 run [44988950045](https://github.com/Sailin09/Store-Promotion/actions/runs/44988950045)：历史 batch 首次 inserted=5、failed=0，真实第二次执行 inserted=0。它不属于本区间，不作为本日报新增素材或幂等成功。
- 因本区间没有候选入库，queue_id、queue_status、snapshot_matches、首次 inserted 和重跑 inserted 均为 not_run/未确认；不得把 not_run 写成成功的 0 条幂等重跑。

### 首次缺口跟进

[first-deficit-followup.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/first-deficit-followup.json) 状态仍为 **completed**：first_inserted=2、retry_inserted=0、remaining_deficit=0，完成时间 2026-10-23T13:52:56.578Z。历史入库记录：

| Shop | Listing ID | Account / handle | Board 名称 / ID | queue_id | queue_status | snapshot_matches |
|---|---|---|---|---|---|---|
| GavinHome | 1588948144 | P1 / icyndizhang | CyndiZhangStudio / 801218658646993070 | 636f5127-1a35-4fef-8ba7-1a98ab69ae41 | ready | true |
| MiawoodStudio | 1876737077 | P2 / sailing_981 | storage / 863494997243989843 | c8e5f580-30c5-460b-8d29-191f63d35bbb | ready | true |

首次缺口跟进没有重复执行；长期每 6 小时补货自动化 ID 6adb18502ca08191b0b05f436915aee4 保持原样。

## 4. 当前素材库存与路线缺口

目标仍为每条有效店铺/账号路线 3 条。以下为逻辑截止后 Verify attempt 6 的当前库存快照，计划最后记录时间 2026-12-03T02:01:10.4772036Z；不作为日报区间新增量。

### 账号汇总

| 账号 | Handle | 路线数 | 可用库存 | 目标 | 缺口 |
|---|---|---:|---:|---:|---:|
| P1 | icyndizhang | 18 | 20 | 54 | 34 |
| P2 | sailing_981 | 6 | 0 | 18 | 18 |
| P3 | mydecorshop | 3 | 0 | 9 | 9 |
| P4 | cindyzhang62 | 3 | 0 | 9 | 9 |
| P5 | ivy5205 | 2 | 0 | 6 | 6 |
| **总计** | **5 个账号** | **32** | **20** | **96** | **76** |

路线分布：20 条库存为 0，3 条库存为 1，8 条库存为 2，1 条库存为 3。总库存 20/96，当前缺口 76。

### 32 条路线明细

| 账号 | Shop | Board ID | 可用 / 目标 | 缺口 |
|---|---|---|---:|---:|
| P1 | Chtte | 801218658646993070 | 0 / 3 | 3 |
| P1 | MiraKiuStudio | 801218658646993070 | 0 / 3 | 3 |
| P1 | Parkermo | 801218658646993070 | 0 / 3 | 3 |
| P1 | ShirieHomeShow | 801218658646993070 | 0 / 3 | 3 |
| P1 | SobiaStudio | 801218658646993070 | 0 / 3 | 3 |
| P1 | StellaGoodsGifts | 801218658646993070 | 0 / 3 | 3 |
| P1 | TunaMunStudio | 801218658646993070 | 0 / 3 | 3 |
| P1 | GavinHome | 801218658646993070 | 1 / 3 | 2 |
| P1 | HeyDream | 801218658646993070 | 1 / 3 | 2 |
| P1 | KorusStore | 801218658646993070 | 1 / 3 | 2 |
| P1 | AmyHomeCrafts | 801218658646993070 | 2 / 3 | 1 |
| P1 | beou | 801218658646993070 | 2 / 3 | 1 |
| P1 | ChicDecorHK | 801218658646993070 | 2 / 3 | 1 |
| P1 | CustomCurtainsStudio | 801218658646993070 | 2 / 3 | 1 |
| P1 | DanyHomeDesign | 801218658646993070 | 2 / 3 | 1 |
| P1 | FrenchStyleDecor | 801218658646993070 | 2 / 3 | 1 |
| P1 | NiceCraftStudioHK | 801218658646993070 | 2 / 3 | 1 |
| P1 | WOGOL | 801218658646993070 | 3 / 3 | 0 |
| P2 | Adamideal | 863494997243989843 | 0 / 3 | 3 |
| P2 | HibiChStudio | 863494997243989843 | 0 / 3 | 3 |
| P2 | KoltCraftStudio | 863494997243989843 | 0 / 3 | 3 |
| P2 | LambertHouse | 863494997243989843 | 0 / 3 | 3 |
| P2 | MiawoodStudio | 863494997243989843 | 0 / 3 | 3 |
| P2 | WoodHomeLiang | 863494997243989843 | 0 / 3 | 3 |
| P3 | CellaHo | 499618221101238533 | 0 / 3 | 3 |
| P3 | Chtte | 499618221101215211 | 0 / 3 | 3 |
| P3 | LoomGoStudio | 499618221101238533 | 0 / 3 | 3 |
| P4 | ChicDecorHK | 675399344058025061 | 0 / 3 | 3 |
| P4 | PearlsTreasuresArt | 675399344058025061 | 0 / 3 | 3 |
| P4 | QuGifts | 675399344056772225 | 0 / 3 | 3 |
| P5 | NinaJiaStudio | 713820678377803445 | 0 / 3 | 3 |
| P5 | NngGoods | 713820678377803412 | 0 / 3 | 3 |

### 重复、失败、已修复与未解决

- known_listing_id_occurrences=629、unique_known_listing_ids=584，存在 45 次跨路线重复引用；这是历史 ID 引用重复，不是本区间 45 次新增入库。
- 与前一份已完成计划（2026-12-02T23:12:43Z，21/96、缺口 75）相比，本次 attempt 6 为 20/96、缺口 76；净减少 1 条可用库存。只读 replenishment_plan 没有提供对应素材失效原因，故原因未确认。
- 已保持的 Chtte 路由修复：P1 使用 Board 801218658646993070；P3 使用 mydecorshop 的 Kitchen & Dining Board 499618221101215211。旧 listing ID 4325858718 继续排除，P1/P3 新 listing ID 必须不同。
- 未解决：当前缺口 76；P2、P3、P4、P5 全部 0 库存；P1 缺口 34；库存减少 1 条的具体路线与原因未能从当前计划差异中确认；Etsy 403 冷却与浏览器上下文限制仍阻断新候选视觉核验。

### 数据库计数与只读检查

| 项目 | 数量 / 状态 |
|---|---:|
| shops / classified shops | 30 / 30 |
| products | 584 |
| Pinterest variants | 584 |
| Facebook variants | 584 |
| draft_queue | 246 |
| active shop-account mappings | 32 |
| Pinterest accounts | 5 |
| Pinterest routed queue | 584 |
| scheduler store-promotion-pinterest | active |
| scheduler expression | */5 * * * * |
| Pinterest queue inspection | success |
| scheduler inspection | success |

这些数据库行数和检查结果不是区间发布成功数或新增补货数。

## 5. 工作流与运行状态

| 工作流 / 证据 | 最新可核实结果 | 业务含义 |
|---|---|---|
| Verify Supabase Data | run 46797898554 / attempt 6 / job 143946382250，success | 只读核验；32 条 replenishment_plan、队列与 scheduler 检查均完成 |
| Verify attempt 5 | 同一 run / job 143862745664，2026-12-02T23:12Z | 截止前库存 21/96、缺口 75；attempt 6 为截止后最新快照 |
| Cloud promotion operations | [run 46846648527](https://github.com/Sailin09/Store-Promotion/actions/runs/46846648527) / job 143340786787，success | 09:00Z 运行；发布历史快照评论 7340258964，库存缺口 74 |
| Cloud promotion operations | [run 46876398417](https://github.com/Sailin09/Store-Promotion/actions/runs/46876398417) / job 143443841137，failure | 11:58Z 的 Verify cloud stock and publication evidence 步骤失败；日志仅给出通用错误，根因未暴露 |
| Run Pinterest publisher | [run 46922771823](https://github.com/Sailin09/Store-Promotion/actions/runs/46922771823) / job 143608772480 | 16:08Z，idle / outside_publish_window，published=0；不作为区间发布成功证明 |
| Capture Etsy stock evidence | [run 46792548120](https://github.com/Sailin09/Store-Promotion/actions/runs/46792548120) / job 143158352255 | HTTP 403 challenge；retry_not_before 02:07:25.525Z，逻辑截止时冷却未结束 |
| Replenish verified stock | 本区间未发现实际入库 run/job | 没有触发补货；没有新 batch 或幂等重跑证据 |

本次只通过 GitHub 连接器读取仓库、Issue、工作流与 job 日志，并重跑获授权的只读 Verify job。没有触发发布、补货、入队、修复、重置历史或更改任何发布/补货/跟进任务。没有依赖用户电脑、桌面会话、本地路径、Codex 进程或 heartbeat；没有要求用户配置 OpenAI/Etsy API key。现有 Supabase 云端发布、每 6 小时补货自动化 ID 6adb18502ca08191b0b05f436915aee4、首次缺口跟进状态与已有修复安排保持原样；本地日报 ID10 未触碰。

## 6. 截止后事件与结论

- **截止后只读核验：** attempt 6 于逻辑截止后启动，02:01:16Z 左右完成；其 20/96 库存、缺口 76 及数据库计数只作为核验时点状态，不计入区间新增。
- **截止后 Etsy 冷却：** retry_not_before 为 02:07:25.525Z，晚于逻辑截止；本次未提前请求 Etsy。
- **区间发布：** 截至 09:01:26Z 的最新完整 Pin 快照没有本区间新增 Pin；后续历史缺失，五账号最终区间数量未确认。唯一明确的 TunaMunStudio Pin 时间为 12 月 2 日 00:05Z，早于区间起点，排除。
- **区间补货：** 没有可核实的新候选、batch、queue 入库、首次 inserted 或实际幂等重跑。不能把 not_run 当作 inserted=0 的成功证明。
- **最终结论：** 可观察证据中区间新增 Pin 为 0 条；完整区间最终发布总数未确认。区间新增补货素材 0 条已确认入库，且没有实际幂等重跑。最新当前库存快照为 20/96，缺口 76；首次缺口跟进仍 completed，长期补货安排未修改。