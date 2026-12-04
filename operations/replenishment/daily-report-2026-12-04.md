# 执行日报 2026-12-04
<!-- store-promotion-daily:2026-12-04 -->

**仓库：** [Sailin09/Store-Promotion](https://github.com/Sailin09/Store-Promotion)  
**逻辑截止：** 2026-12-04 10:00:00（Asia/Shanghai，2026-12-04T02:00:00Z）  
**统计区间：** [2026-12-03T02:00:00Z，2026-12-04T02:00:00Z)  
**上次成功截止：** 2026-12-03T02:00:00Z；上日报评论 [7365041389](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7365041389)。

## 1. 核验时间与证据覆盖

- 本次通过 GitHub 连接器读取最新 main，写入前 HEAD：`a3e4001e20e0752cd31a84a9013739ee90bec037`。读取 `operations/replenishment/cloud-daily-report-state.json`、`operations/cloud-operations.md`、补货 README、证据目录、`first-deficit-followup.json`、Issue #2 全部 239 条评论及按标题检索到的发布复核 Issue。
- 最新只读 Verify Supabase Data job 已重跑并完成：run [46797898554](https://github.com/Sailin09/Store-Promotion/actions/runs/46797898554)，attempt **9**，job [144755362518](https://github.com/Sailin09/Store-Promotion/actions/runs/46797898554/job/144755362518)，workflow_dispatch，success。job 开始 **2026-12-04T01:57:10Z**，数据库计数时间约 **01:57:34Z**，32 条 replenishment_plan 最后一条记录 **01:57:36.974Z**，job 完成 **01:57:40Z**。
- 核验完成早于逻辑截止约 **140 秒**；本次没有延迟跨过截止。库存时间为截止前约 2分23秒的计划快照。没有把截止后的数据混入区间统计。
- Issue #2 全部评论中未找到 `store-promotion-daily:2026-12-04`，本次可追加新评论；其他日期历史保留。
- 发布历史最近的完整快照为 Issue #2 评论 [7379805286](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7379805286)，核验时间 **2026-12-03T13:25:54.673423Z**。同一发布复核 Issue [#12：Pinterest 2026-12-03 21:35 发布复核](https://github.com/Sailin09/Store-Promotion/issues/12) 于 16:02Z 更新过一次运行报告。之后到本次逻辑截止没有取得完整 published_at 历史快照。
- **覆盖结论：不完整。** 可确认至少 2 条区间 Pin；13:25Z 后的发布历史、完整 scheduler 事件与后续 queue 状态未能全部证明。不得将 idle 或工作流 success 当作全区间发布成功。

## 2. Pinterest 区间实际发布

### 五账号统计

| 账号 | Handle | 区间已确认新增 | 证据边界 |
|---|---|---:|---|
| P1 | icyndizhang | **2** | 两条均有唯一 Pin ID、published_at、店铺及 Etsy listing；最后完整报告至 13:25:54Z，之后未确认 |
| P2 | sailing_981 | **0（截至 13:25:54Z）** | 最近快照没有区间新增；13:25:54Z 后未确认 |
| P3 | mydecorshop | **0（截至 13:25:54Z）** | 最近快照没有区间新增；13:25:54Z 后未确认 |
| P4 | cindyzhang62 | **0（截至 13:25:54Z）** | 最近快照没有区间新增；13:25:54Z 后未确认 |
| P5 | ivy5205 | **0（截至 13:25:54Z）** | 最近快照没有区间新增；13:25:54Z 后未确认 |

**至少确认 2 条；全区间最终总数未确认。** 按真实 published_at 和唯一 Pin ID 计数：

| 账号 | 店铺 | Etsy 商品 | Pinterest Pin | 发布时间 UTC | 北京时间 |
|---|---|---|---|---|---|
| P1 / icyndizhang | AmyHomeCrafts | [4549644887](https://www.etsy.com/listing/4549644887) | [801218590010149418](https://www.pinterest.com/pin/801218590010149418/) | 2026-12-03T02:05:02.405002Z | 12-03 10:05:02 |
| P1 / icyndizhang | WOGOL | [4548766143](https://www.etsy.com/listing/4548766143) | [801218590010156007](https://www.pinterest.com/pin/801218590010156007/) | 2026-12-03T13:00:04.690077Z | 12-03 21:00:04 |

两条均来自 [Cloud promotion operations run 47115510379](https://github.com/Sailin09/Store-Promotion/actions/runs/47115510379) 的完整发布报告及 Issue #2 评论 7379805286；同一 Pin 不重复计数。

### 未发布、失败与待处理

- 最新可读取的 Publisher 为 run [47171048102](https://github.com/Sailin09/Store-Promotion/actions/runs/47171048102)，job **144484193630**，2026-12-03T18:12:07Z 日志明确为 `status=idle`、`reason=outside_publish_window`、`published=0`。它只说明该次运行没有发布，不证明之后没有发布。
- 发布复核 Issue #12 的报告列有未完成尝试 `e023bf19-ea61-4064-9af8-c4fb6c8fc406`，状态 `failed / request_failed`。该报告没有给出此尝试的创建时间，因此**无法确认是否属于本日报区间**，不能将其硬计入区间失败数。
- 未取得可核实的区间失败 Pin ID 或完整最终待发布队列；13:25:54Z 之后的发布状态列为未确认。
- Verify attempt 9 只读检查确认 Pinterest scheduler `store-promotion-pinterest` 仍 active，表达式 `*/5 * * * *`。这是核验时点配置，不代表每次调度均成功。
- 发布复核 Issue 按标题检索到 #12（2026-12-03 21:35）；旧复核 Issue #3 仍保留，不更改其状态。

## 3. 区间新增补货素材

**区间新增入库：0 条已确认。** 区间内没有可核实的新 batch、queue 插入事件、首次 inserted 或真实幂等重跑。

| Shop | Etsy 链接 / listing_id | Account / handle | Board 名称 / ID | queue_id | queue_status | snapshot_matches | 来源 / 视觉核验 | 首次 inserted | 重跑 inserted |
|---|---|---|---|---|---|---|---|---|---|
| 无已核实新增候选 | 未取得 | 未确认 | 未确认 | not_run | not_run | not_run | 未取得本区间候选；未完成商品来源及原图视觉核验 | not_run | not_run |

### 未入库候选与失败证据

- 本区间证据目录只有一份 cloud-run：[cloud-run-20261203-051414.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-run-20261203-051414.json)，检查时间 2026-12-03T05:14:14Z。记录 Etsy requests=0、candidates=0、batch_created=false；ingestion、inserted、retry_inserted、queue_status、snapshot_matches 均为 not_run。
- 该审计记录 Browser.list_tabs 需要 originating browser context，当前云端运行没有可用 CDP 导航、点击和截图能力；未请求 Etsy，未完成店铺页面、商品详情、Add to cart 或原始商品图视觉核验。
- Etsy Capture run [47019691809](https://github.com/Sailin09/Store-Promotion/actions/runs/47019691809)，job **143957991296**，于 **2026-12-03T02:26:42.656Z** 返回 HTTP 403，产物记录 `retry_not_before=2026-12-04T02:26:42.656Z`。该冷却时间晚于本日报逻辑截止 26分42秒；本次没有提前请求或绕过冷却。
- 截止前未取得 11:xx、17:xx、23:xx 对应的 cloud-run JSON；缺少这些时段的证据覆盖，不能推断整天没有候选或请求。
- 最新历史 batch 仍为 [batch-20261122-051903.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/batch-20261122-051903.json)。其 listing IDs 已在 known_listing_ids 中，不作为本区间新增。
- 最近真实幂等验证仍是区间外历史 run [44988950045](https://github.com/Sailin09/Store-Promotion/actions/runs/44988950045)：历史 batch 首次 inserted=5、failed=0，第二次实际重跑 inserted=0。它不属于本区间，不作为本日报的新增入库或幂等证据。

### 首次缺口跟进

[first-deficit-followup.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/first-deficit-followup.json) 仍为 **completed**：first_inserted=2、retry_inserted=0、remaining_deficit=0，完成时间 2026-10-23T13:52:56.578Z。两条历史素材仍为 GavinHome / listing 1588948144（P1）和 MiawoodStudio / listing 1876737077（P2），历史 queue 均为 ready、snapshot_matches=true。一次性跟进未重跑；每 6 小时补货自动化 ID `6adb18502ca08191b0b05f436915aee4` 保持启用且未修改。

## 4. 当前库存与路线缺口

目标严格按用户要求和当前补货 SQL：每条有效店铺/账号路线 **3 条**。以下是 Verify attempt 9 在逻辑截止前的当前计划快照，不是区间新增数。

### 账号汇总

| 账号 | Handle | 路线数 | 可用库存 | 目标 | 缺口 |
|---|---|---:|---:|---:|---:|
| P1 | icyndizhang | 18 | 17 | 54 | 37 |
| P2 | sailing_981 | 6 | 0 | 18 | 18 |
| P3 | mydecorshop | 3 | 0 | 9 | 9 |
| P4 | cindyzhang62 | 3 | 0 | 9 | 9 |
| P5 | ivy5205 | 2 | 0 | 6 | 6 |
| **总计** | **5 个账号** | **32** | **17** | **96** | **79** |

路线分布：21 条为 0，5 条为 1，6 条为 2；共 17 条可用库存，缺口 79。

### 32 条路线明细

| 账号 | Shop | Board ID | 可用 / 目标 | 缺口 |
|---|---|---|---:|---:|
| P2 | Adamideal | 863494997243989843 | 0 / 3 | 3 |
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
| P1 | AmyHomeCrafts | 801218658646993070 | 1 / 3 | 2 |
| P1 | beou | 801218658646993070 | 1 / 3 | 2 |
| P1 | GavinHome | 801218658646993070 | 1 / 3 | 2 |
| P1 | HeyDream | 801218658646993070 | 1 / 3 | 2 |
| P1 | KorusStore | 801218658646993070 | 1 / 3 | 2 |
| P1 | ChicDecorHK | 801218658646993070 | 2 / 3 | 1 |
| P1 | CustomCurtainsStudio | 801218658646993070 | 2 / 3 | 1 |
| P1 | DanyHomeDesign | 801218658646993070 | 2 / 3 | 1 |
| P1 | FrenchStyleDecor | 801218658646993070 | 2 / 3 | 1 |
| P1 | NiceCraftStudioHK | 801218658646993070 | 2 / 3 | 1 |
| P1 | WOGOL | 801218658646993070 | 2 / 3 | 1 |

### 重复、变化、已修复与未解决

- 当前 known_listing_id_occurrences=629、unique_known_listing_ids=584，存在 45 次跨路线重复引用。这是历史 ID 引用重复，不是本区间新增入库。
- 对比上一份可读计划（2026-12-03T05:14:13.861Z，19/96、缺口77），本次为17/96、缺口79，净减少2条可用库存；只读计划未给出具体失效原因，原因未确认。
- Chtte 路由修复保持：P1 使用 Board 801218658646993070；P3 使用 mydecorshop 的 Kitchen & Dining Board 499618221101215211。旧 listing 4325858718 继续排除，P1/P3 新 listing ID 必须不同。
- 未解决：总缺口79；P2–P5库存均为0；P1缺37；2条净库存下降的具体路线/原因未由计划提供；Etsy公开页面403冷却及浏览器上下文限制仍阻断候选视觉核验。

### 数据库计数与调度只读状态

| 项目 | 数量 / 状态 |
|---|---:|
| shops | 30 |
| classified shops | 30 |
| products | 584 |
| Pinterest variants | 584 |
| draft_queue | 246 |
| Pinterest routed queue | 584 |
| 有效店铺/账号路线 | 32 |
| Pinterest scheduler | active |
| scheduler expression | `*/5 * * * *` |

这些数据库行数与调度状态不是区间发布成功数或补货新增数。

## 5. 工作流与实际 job 日志

| 工作流 / 证据 | 结果 | 业务解释 |
|---|---|---|
| Verify Supabase Data | run 46797898554 / attempt 9 / job 144755362518，success | 只读查询完成；32条计划记录，target=3 |
| Cloud promotion operations | run [47115510379](https://github.com/Sailin09/Store-Promotion/actions/runs/47115510379) / job 144285533554，success | 13:25Z 报告；确认 P1 两条区间 Pin，报告库存按其自身 7 条目标口径生成，不用于本日报3条目标库存 |
| Cloud promotion operations | run [47145697293](https://github.com/Sailin09/Store-Promotion/actions/runs/47145697293) / job 144393273703，failure | 16:02Z cloud 步骤写出 Issue #12 后退出码1；底层失败原因未在日志中说明 |
| Run Pinterest publisher | run [47171048102](https://github.com/Sailin09/Store-Promotion/actions/runs/47171048102) / job 144484193630 | 18:12Z idle / outside_publish_window / published=0；不能代替后续发布历史 |
| Capture Etsy stock evidence | run [47019691809](https://github.com/Sailin09/Store-Promotion/actions/runs/47019691809) / job 143957991296 | 02:26:42Z HTTP 403；retry_not_before 2026-12-04T02:26:42.656Z |
| Replenish verified stock | 本区间未发现入库 run/job | 没有新 batch；没有首次 inserted 或真实幂等重跑 |

## 6. 截止后事件与保护状态

- Etsy Capture 的 retry_not_before 为 2026-12-04T02:26:42.656Z，晚于逻辑截止；本日报区间内未发起新的候选采集请求。
- 逻辑截止后发生的采集、发布或补货事件（若有）不计入本区间；本次未取得可核实的截止后业务事件。
- 本次只读重跑 Verify Supabase Data；没有触发发布、补货、入队、修复、重置历史或更改发布/补货/跟进任务。
- 现有 Supabase 云端发布、每 6 小时补货自动化 ID `6adb18502ca08191b0b05f436915aee4`、首次缺口跟进 completed 状态、Chtte 路由修复和既有安排均保持原样；没有依赖用户电脑、桌面会话、本地路径、Codex 进程或 heartbeat，没有要求 OpenAI/Etsy API key；本地日报 ID10 未触碰。

**结论：** 区间至少确认新增2条 Pin，均为 P1；P2–P5截至13:25:54Z未见新增，但该时点后至截止的最终数量未确认。区间新增补货素材0条已确认入库，且没有实际幂等重跑。最新截止前库存快照为17/96，缺口79。首次缺口跟进仍 completed。发布历史与补货采集证据均覆盖不完整，未将 idle、workflow success 或 not_run 当作业务成功。
