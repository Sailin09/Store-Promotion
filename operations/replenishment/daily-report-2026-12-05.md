# 执行日报 2026-12-05
<!-- store-promotion-daily:2026-12-05 -->

**仓库：** [Sailin09/Store-Promotion](https://github.com/Sailin09/Store-Promotion)  
**逻辑截止：** 2026-12-05 10:00:00（Asia/Shanghai，2026-12-05T02:00:00Z）  
**统计区间：** [2026-12-04T02:00:00Z，2026-12-05T02:00:00Z)  
**上次成功日报截止：** 2026-12-04T02:00:00Z；上日报评论 [7398464256](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7398464256)。

## 1. 核验时间、区间和证据覆盖

- 本次实际核验通过 GitHub 连接器完成。核验时 main HEAD：`9fa2f866a50f4e1241b5cc892e180d08d3800123`。
- 已读取 `operations/replenishment/cloud-daily-report-state.json`、`operations/cloud-operations.md`、补货证据目录、`first-deficit-followup.json`、Issue #2 全部 **245** 条评论，以及按标题搜索到的发布复核 Issue。
- Issue #2 未发现 `store-promotion-daily:2026-12-05`；12 月 4 日日报标记仅一条（comment 7398464256）。本次使用新评论，不覆盖其他日期历史。
- 最新只读 Verify Supabase Data：run [46797898554](https://github.com/Sailin09/Store-Promotion/actions/runs/46797898554)，attempt **10**，job [145500394232](https://github.com/Sailin09/Store-Promotion/actions/runs/46797898554/job/145500394232)，重跑既有只读核验 job 后 success。job 开始 **2026-12-05T02:04:12Z**，数据库查询/队列检查约 **02:04:30Z**，32 条 replenishment_plan 记录最后输出约 **02:04:33.375Z**，job 于 **02:04:33Z** 完成。
- 核验晚于逻辑截止 **约 273 秒（4分33秒）**。因此本次库存为截止后核验时点值，不是逻辑截止瞬时值；区间事件仍严格按 02:00Z 截止。
- 最新完整发布历史快照来自 Issue #2 的云端报告评论 [7422293549](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7422293549)，报告核验时间 **2026-12-04T19:43:21.850596Z**；之后发布复核 Issue [#14：Pinterest 2026-12-04 21:35 发布复核](https://github.com/Sailin09/Store-Promotion/issues/14) 的报告时间为 **2026-12-04T13:35:00.2288Z**，仍显示相同的最新 Pin 清单。之后至逻辑截止缺少新的完整五账号 Pin 历史快照。
- 补货证据目录中最后一份 cloud-run 仍是 2026-12-03 的文件；没有 12 月 4 日或 12 月 5 日区间 cloud-run、batch 或 verification JSON。Issue #2 评论 [7399655508](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7399655508) 记录 12 月 4 日 11:03（北京时间）P4/P5 免登录采集均未产生候选或入库，P4 店铺首页 HTTP 403。
- **覆盖结论：不完整。** Pin 快照可确认区间内至少 2 条真实新增；19:43Z 之后到 02:00Z 没有完整 Pin 历史。补货没有完整连续采集记录，故只能报告已核实事件，不能将缺少日志推断为整个区间业务成功或候选绝对为零。

## 2. Pinterest 实际发布

### 五账号区间计数

| 账号 | Handle | 区间已确认新增 | 证据结论 |
|---|---|---:|---|
| P1 | icyndizhang | **2** | 两条 Pin 均有唯一 ID、真实 published_at、店铺及 Etsy listing；最新完整报告中可核实 |
| P2 | sailing_981 | **0（截至 2026-12-04T13:35:00Z 快照）** | 最新快照未见区间新增；之后至截止未确认 |
| P3 | mydecorshop | **0（截至 2026-12-04T13:35:00Z 快照）** | 最新快照未见区间新增；之后至截止未确认 |
| P4 | cindyzhang62 | **0（截至 2026-12-04T13:35:00Z 快照）** | 最新快照未见区间新增；之后至截止未确认 |
| P5 | ivy5205 | **0（截至 2026-12-04T13:35:00Z 快照）** | 最新快照未见区间新增；之后至截止未确认 |

**截至可核实快照至少新增 2 条唯一 Pin；全区间最终总数未确认。** 按真实 published_at 过滤本区间（2026-12-04T02:00:00Z 至 2026-12-05T02:00:00Z）：

| 账号 | 店铺 | Etsy listing | Pinterest Pin | 真实发布时间 UTC | 北京时间 |
|---|---|---|---|---|---|
| P1 / icyndizhang | NiceCraftStudioHK | [4613872163](https://www.etsy.com/listing/4613872163) | [801218590010166773](https://www.pinterest.com/pin/801218590010166773/) | 2026-12-04T02:05:03.419702Z | 12-04 10:05:03 |
| P1 / icyndizhang | AmyHomeCrafts | [1659605397](https://www.etsy.com/listing/1659605397) | [801218590010172383](https://www.pinterest.com/pin/801218590010172383/) | 2026-12-04T13:00:04.254673Z | 12-04 21:00:04 |

两条 Pin 均见 Issue #2 评论 7422293549 及发布复核 Issue #14 的完整运行报告。P1 的其他近期 Pin：beou 的 2026-12-04T00:00:04Z 早于区间起点，不计入本日报；12 月 5 日 01:49Z 的 Publisher job 没有发布。

### 未发布、失败与待处理

- Publisher run [47308978918](https://github.com/Sailin09/Store-Promotion/actions/runs/47308978918)，job **144959149397**，2026-12-04T09:42Z：`idle / outside_publish_window`，published=0。
- Publisher run [47404676861](https://github.com/Sailin09/Store-Promotion/actions/runs/47404676861)，job **145291942273**，2026-12-04T19:05Z：`idle / outside_publish_window`，published=0。
- Publisher run [47463759956](https://github.com/Sailin09/Store-Promotion/actions/runs/47463759956)，job **145495352803**，2026-12-05T01:49Z：`status=idle`、published=0。该 job 在截止前约 11 分钟运行；它只说明这次未发布，不替代整个区间 Pin 历史。
- Cloud promotion operations run [47430097273](https://github.com/Sailin09/Store-Promotion/actions/runs/47430097273)，job **145380999501**，2026-12-04T21:35Z 生成发布复核 Issue #14 后退出码 1；失败原因未在日志中进一步说明。Issue #14 的快照没有提供 13:35Z 后完整发布记录。
- 最新复核 Issue 按标题检索为 **#14：Pinterest 2026-12-04 21:35 发布复核**。其中仍列有历史未完成尝试 `e023bf19-ea61-4064-9af8-c4fb6c8fc406`（failed / request_failed），没有创建时间，无法确认属于本日报区间，不计入区间失败数量。
- P2–P5 在最新完整快照中未见区间新增，但快照之后状态未确认；没有足够证据把它们的全区间最终数量定为 0。

## 3. 区间新增补货素材与入库

**区间新增实际入库：0 条已确认。** 本区间没有可核实的新增 batch、首次 inserted 或实际幂等重跑 inserted=0 记录。

| Shop | Etsy 链接 / listing_id | Account / handle | Board 名称 / ID | queue_id | queue_status | snapshot_matches | 来源 / 实际视觉核验时间及证据 | 首次 inserted | 实际幂等重跑 inserted |
|---|---|---|---|---|---|---|---|---|---|
| 无可核实的区间新增入库素材 | 未取得 | 未确认 | 未确认 | 未取得 | 未取得 | 未取得 | 没有区间候选商品页面、来源图及视觉核验记录 | 未取得 | 未取得 |

### 未入库候选与采集失败

- 证据目录中没有 `cloud-run-20261204-*.json`、`cloud-run-20261205-*.json`、区间 batch 或 verification 文件；最新 batch 仍为 [batch-20261122-051903.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/batch-20261122-051903.json)。其中 listing IDs 属于历史已知集合，不作为本区间新增。
- 12 月 4 日 11:03 北京时间的 P4/P5 实测见 Issue #2 评论 [7399655508](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7399655508)：P4 ChicDecorHK 店铺主文档导航 HTTP 403，采集器停止；P4 另外两店及 P5 两店没有访问；没有商品候选、队列或入库任务。
- GitHub Actions Capture Etsy stock evidence run [47256163382](https://github.com/Sailin09/Store-Promotion/actions/runs/47256163382)，job **144783858659**，2026-12-04T03:03:13.922Z 的 Etsy 主文档导航返回 HTTP 403；日志明确 `retry_not_before=2026-12-05T03:03:14.076Z`。该允许重试时间晚于本日报逻辑截止 1小时03分14秒，本次未提前重试或绕过冷却。
- 没有候选进入视觉复核，也没有可列出的 queue_id / queue_status / snapshot_matches。这里的“0 条已确认入库”不等于证明区间每个补货时段都完成了完整候选扫描。
- 最近真实幂等证据仍为区间外 run [44988950045](https://github.com/Sailin09/Store-Promotion/actions/runs/44988950045)：历史 batch 首次 inserted=5、failed=0，实际第二次重跑 inserted=0。不能把历史幂等结果当作本区间重跑证据。

### 首次缺口跟进

[first-deficit-followup.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/first-deficit-followup.json) 仍为 **completed**：first_inserted=2、retry_inserted=0、remaining_deficit=0，完成时间 2026-10-23T13:52:56.578Z。历史两条素材：
- GavinHome / listing [1588948144](https://www.etsy.com/listing/1588948144/embroidered-lace-sheer-curtain-french)，P1 / icyndizhang，Board CyndiZhangStudio / 801218658646993070，queue_id `636f5127-1a35-4fef-8ba7-1a98ab69ae41`，ready，snapshot_matches=true。
- MiawoodStudio / listing [1876737077](https://www.etsy.com/listing/1876737077/solid-wood-clothes-hangers-elegant)，P2 / sailing_981，Board storage / 863494997243989843，queue_id `c8e5f580-30c5-460b-8d29-191f63d35bbb`，ready，snapshot_matches=true。

一次性首次缺口跟进没有重跑；每 6 小时补货自动化 ID `6adb18502ca08191b0b05f436915aee4` 保持原样。

## 4. 当前库存与路线缺口

以下库存来自本次 Verify attempt 10 的 **2026-12-05T02:04:33Z 左右** 只读 replenishment_plan，晚于逻辑截止约 4分33秒。每条路线目标仍为 **3**。这些数字是核验时点库存，不是日报区间新增素材数。

### 五账号汇总

| 账号 | Handle | 路线数 | 可用库存 | 目标 | 当前缺口 |
|---|---|---:|---:|---:|---:|
| P1 | icyndizhang | 18 | 14 | 54 | 40 |
| P2 | sailing_981 | 6 | 0 | 18 | 18 |
| P3 | mydecorshop | 3 | 0 | 9 | 9 |
| P4 | cindyzhang62 | 3 | 0 | 9 | 9 |
| P5 | ivy5205 | 2 | 0 | 6 | 6 |
| **总计** | **5 个账号** | **32** | **14** | **96** | **82** |

路线分布：22 条路线库存为 0，6 条为 1，4 条为 2；没有路线达到 3。总库存 14/96，当前缺口 82。

### 32 条路线明细

| 账号 | Shop | Board ID | 可用 / 目标 | 缺口 |
|---|---|---|---:|---:|
| P2 | Adamideal | 863494997243989843 | 0 / 3 | 3 |
| P1 | AmyHomeCrafts | 801218658646993070 | 0 / 3 | 3 |
| P3 | CellaHo | 499618221101238533 | 0 / 3 | 3 |
| P4 | ChicDecorHK | 675399344058025061 | 0 / 3 | 3 |
| P1 | Chtte | 801218658646993070 | 0 / 3 | 3 |
| P3 | Chtte | 499618221101215211 | 0 / 3 | 3 |
| P2 | HibiChStudio | 863494997243989843 | 0 / 3 | 3 |
| P2 | KoltCraftStudio | 863494997243989843 | 0 / 3 | 3 |
| P2 | LambertHouse | 863494997243989843 | 0 / 3 | 3 |
| P3 | LoomGoStudio | 499618221101238533 | 0 / 3 | 3 |
| P2 | MiawoodStudio | 863494997243989843 | 0 / 3 | 3 |
| P1 | MiraKiuStudio | 801218658646993070 | 0 / 3 | 3 |
| P5 | NinaJiaStudio | 713820678377803445 | 0 / 3 | 3 |
| P5 | NngGoods | 713820678377803412 | 0 / 3 | 3 |
| P1 | Parkermo | 801218658646993070 | 0 / 3 | 3 |
| P4 | PearlsTreasuresArt | 675399344058025061 | 0 / 3 | 3 |
| P4 | QuGifts | 675399344056772225 | 0 / 3 | 3 |
| P1 | ShirieHomeShow | 801218658646993070 | 0 / 3 | 3 |
| P1 | SobiaStudio | 801218658646993070 | 0 / 3 | 3 |
| P1 | StellaGoodsGifts | 801218658646993070 | 0 / 3 | 3 |
| P1 | TunaMunStudio | 801218658646993070 | 0 / 3 | 3 |
| P2 | WoodHomeLiang | 863494997243989843 | 0 / 3 | 3 |
| P1 | beou | 801218658646993070 | 1 / 3 | 2 |
| P1 | ChicDecorHK | 801218658646993070 | 1 / 3 | 2 |
| P1 | GavinHome | 801218658646993070 | 1 / 3 | 2 |
| P1 | HeyDream | 801218658646993070 | 1 / 3 | 2 |
| P1 | KorusStore | 801218658646993070 | 1 / 3 | 2 |
| P1 | NiceCraftStudioHK | 801218658646993070 | 1 / 3 | 2 |
| P1 | CustomCurtainsStudio | 801218658646993070 | 2 / 3 | 1 |
| P1 | DanyHomeDesign | 801218658646993070 | 2 / 3 | 1 |
| P1 | FrenchStyleDecor | 801218658646993070 | 2 / 3 | 1 |
| P1 | WOGOL | 801218658646993070 | 2 / 3 | 1 |

Board 名称未在本次 replenishment_plan 日志中逐路线返回，因此以 Board ID 报告；不猜测未返回的 Board 名称。

### 重复、变化、已修复与未解决事项

- known_listing_id_occurrences=**629**，unique_known_listing_ids=**584**，跨路线重复引用 **45**。这是历史 ID 引用重复，不是本区间新增入库。
- 与上一份日报的截止前核验快照（17/96、缺口79）比较，本次截止后只读快照为 14/96、缺口82，净减少 **3** 条可用库存。当前计划日志没有提供这 3 条库存变化的失效/删除原因，原因未确认。
- Chtte 路由修复保持：P1 使用 Board 801218658646993070；P3 使用 Board 499618221101215211（Kitchen & Dining）。旧 listing ID 4325858718 继续排除，P1/P3 新 listing ID 必须不同。
- 未解决：总缺口82；P2、P3、P4、P5 当前库存均为0；P1缺口40；3条库存净减少原因未确认；Etsy 403 冷却及页面访问限制仍阻断新增候选的来源与视觉核验。

### 数据库计数与调度只读状态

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
| replenishment_plan rows | 32 |
| Pinterest scheduler | active |
| scheduler expression | `*/5 * * * *` |

这些计数和 scheduler active 状态只表示数据库/调度核验结果，不等同于区间发布成功或补货成功。

## 5. 工作流与实际 job 日志

| 工作流 / 运行 | 实际结果 | 业务解释 |
|---|---|---|
| Verify Supabase Data [run 46797898554 attempt 10](https://github.com/Sailin09/Store-Promotion/actions/runs/46797898554)，job 145500394232 | success；02:04:33Z 完成 | 只读数据库、队列、scheduler、32 条路线计划核验 |
| Cloud promotion operations [run 47248380035](https://github.com/Sailin09/Store-Promotion/actions/runs/47248380035)，job 144757585768 | success；日志 deficit=207 | 12 月 4 日 02:02Z 的 stock 报告，使用其自身库存报告口径；不是区间新增数 |
| Capture Etsy stock evidence [run 47256163382](https://github.com/Sailin09/Store-Promotion/actions/runs/47256163382)，job 144783858659 | failure；HTTP 403 | 12 月 4 日 03:03:13Z 店铺主文档导航被拒绝；冷却至 12 月 5 日 03:03:14Z |
| Cloud promotion operations [run 47303899722](https://github.com/Sailin09/Store-Promotion/actions/runs/47303899722) | success；Issue #2 报告 deficit=208 | 12 月 4 日 09:10Z 的 stock 报告，不证明发布/补货成功 |
| Pinterest publisher [run 47308978918](https://github.com/Sailin09/Store-Promotion/actions/runs/47308978918)，job 144959149397 | idle / outside_publish_window / published=0 | 该次运行没有发布 |
| Pinterest publisher [run 47404676861](https://github.com/Sailin09/Store-Promotion/actions/runs/47404676861)，job 145291942273 | idle / outside_publish_window / published=0 | 该次运行没有发布 |
| Cloud promotion operations [run 47411127773](https://github.com/Sailin09/Store-Promotion/actions/runs/47411127773)，job 145314838790 | success；Issue #2 deficit=209 | 19:43Z 发布历史快照及库存报告 |
| Cloud promotion operations [run 47430097273](https://github.com/Sailin09/Store-Promotion/actions/runs/47430097273)，job 145380999501 | failure；退出码1 | 21:35Z 创建 Issue #14 后失败；日志没有进一步根因 |
| Pinterest publisher [run 47463759956](https://github.com/Sailin09/Store-Promotion/actions/runs/47463759956)，job 145495352803 | idle / published=0 | 截止前 01:49Z 运行，未发布 |
| Replenish verified stock | 本区间未找到新 batch / 入库 job | 没有区间首次 inserted 或幂等重跑证据 |

## 6. 截止后事件与保护状态

- Verify attempt 10 于 **2026-12-05T02:04:12Z** 开始，02:04:33Z 完成，晚于逻辑截止；14/96 与缺口82只作为核验时点库存，不回填为截止时库存。
- Etsy 403 的 retry_not_before 为 **2026-12-05T03:03:14.076Z**，在逻辑截止后；本次没有提前请求 Etsy。
- 没有确认 02:00Z 后的 Pin 或补货业务事件；若之后发生，均不计入本日报区间。
- 本次只重跑既有只读 Verify Supabase Data job；没有触发发布、补货、入队、修复、重置历史或修改任何发布/补货/跟进任务。
- 现有 Supabase 云端发布、每 6 小时补货自动化 ID `6adb18502ca08191b0b05f436915aee4`、首次缺口跟进 completed 状态、Chtte 路由修复及已有安排保持原样。本次未依赖用户电脑、桌面会话、本地路径、Codex 进程或 heartbeat；未要求 OpenAI/Etsy API key；未触碰本地日报 ID10。

**结论：** 截至最后完整发布快照，区间确认新增2条唯一 Pin，均为 P1（NiceCraftStudioHK、AmyHomeCrafts）；P2–P5截至 2026-12-04T13:35Z 快照未见新增，之后至截止未确认。区间新增补货素材0条已确认入库，没有实际幂等重跑。最新截止后只读库存为14/96，缺口82。首次缺口跟进仍 completed。发布与补货证据覆盖不完整；没有把 idle、workflow success、HTTP 403 或 not_run 误判为业务成功。
