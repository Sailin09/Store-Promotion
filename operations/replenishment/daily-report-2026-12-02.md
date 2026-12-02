# 执行日报 2026-12-02
<!-- store-promotion-daily:2026-12-02 -->

**仓库：** [Sailin09/Store-Promotion](https://github.com/Sailin09/Store-Promotion)  
**日报文件：** [daily-report-2026-12-02.md](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/daily-report-2026-12-02.md)  
**配套证据：** [daily-report-2026-12-02.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/daily-report-2026-12-02.json)  
**状态续接：** [cloud-daily-report-state.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-daily-report-state.json)  
**状态 Issue：** [Issue #2](https://github.com/Sailin09/Store-Promotion/issues/2)

## 1. 统计区间、截止与证据覆盖

- **逻辑截止：** 2026-12-02 10:00:00（Asia/Shanghai，2026-12-02T02:00:00Z）。
- **统计区间：** [2026-12-01T02:00:00Z，2026-12-02T02:00:00Z)，即 2026-12-01 10:00 至 2026-12-02 10:00 北京时间。
- **上一次成功日报截止：** 2026-12-01T02:00:00Z，来自状态文件；上日报 Issue #2 评论 ID 7298278694。未用历史累计 62 条作为每日基线。
- **实际只读核验：** Verify Supabase Data，run [45016861552](https://github.com/Sailin09/Store-Promotion/actions/runs/45016861552)，attempt 49，job [143157950316](https://github.com/Sailin09/Store-Promotion/actions/runs/45016861552/job/143157950316)。开始 2026-12-02T02:05:53.7971079Z，完成 02:06:05Z；相对逻辑截止延迟 **365 秒（6分05秒）**。
- **数据库计数时间：** 02:06:02.6561042Z；replenishment_plan 最后一条记录时间：02:06:03.2158781Z。该次核验在逻辑截止后，库存仅作为核验时点快照，不计入区间新增。
- **逻辑截止前最后一份库存计划：** 同一 Verify run attempt 48，job 143076569156，计划最后记录时间 2026-12-01T23:20:44.1385183Z，25/96，可用缺口 71。它比逻辑截止早约 2小时39分16秒；没有更接近截止的完整计划。
- **发布历史最新快照：** Issue #2 评论 [7304414454](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7304414454)，快照时间 2026-12-01T07:43:58.824250Z（北京时间 15:43:58）。与逻辑截止相差约 18小时16分；该快照之后至截止的完整 published_at 历史未取得。
- **去重与续接：** 读取了 Issue #2 全部 224 条评论及状态文件；未发现 2026-12-02 日报标记。Pin 按唯一 Pin ID 和真实 published_at 去重。上一份完整 Pin 快照 [7285450170](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7285450170) 有 409 条记录，本次可用快照有 411 条记录；两条差异 Pin 中只有一条落入本日报区间，另一条早于区间开始。
- **覆盖结论：不完整。** 发布历史仅确认至 07:43:58Z；调度采样只覆盖 02:10–02:55Z；可读的 publisher job 仅有两次 idle 结果；后续无完整发布历史快照。最新 Verify attempt 49 是 push 事件，实际队列检查与调度器检查均 skipped，不能据此认定发布成功或无失败。

## 2. Pinterest 区间实际发布

### 五账号区间计数

| 账号 | Handle | 区间确认新增 Pin | 覆盖说明 | 07:43Z 快照待发布 |
|---|---|---:|---|---:|
| P1 | icyndizhang | 1 | 确认 1 条；07:43Z 后至截止未确认 | 26 |
| P2 | sailing_981 | 0 | 截至 07:43Z 快照未见新增；之后未确认 | 0 |
| P3 | mydecorshop | 0 | 截至 07:43Z 快照未见新增；之后未确认 | 0 |
| P4 | cindyzhang62 | 0 | 截至 07:43Z 快照未见新增；之后未确认 | 0 |
| P5 | ivy5205 | 0 | 截至 07:43Z 快照未见新增；之后未确认 | 0 |

**区间至少确认新增 1 条，最终总数未确认。** 可核实的区间 Pin 如下：

| 账号 | 店铺 | Etsy 商品 ID / 链接 | Pinterest Pin | 真实发布时间 UTC | 北京时间 |
|---|---|---|---|---|---|
| P1 / icyndizhang | MiraKiuStudio | 4535984109 / [Etsy 商品](https://www.etsy.com/listing/4535984109) | [801218590010113758](https://www.pinterest.com/pin/801218590010113758/) | 2026-12-01T02:05:02.894659Z | 2026-12-01 10:05:02.894659 |

### 快照差异中不计入本区间的 Pin

本次与上一份发布快照比较还发现一条新出现的唯一 Pin，但其 published_at 早于本区间起点，故不计入本日报：

| 账号 | 店铺 | Etsy 商品 ID / 链接 | Pinterest Pin | 真实发布时间 UTC | 处理 |
|---|---|---|---|---|---|
| P1 / icyndizhang | SobiaStudio | 4425775629 / [Etsy 商品](https://www.etsy.com/listing/4425775629) | [801218590010111406](https://www.pinterest.com/pin/801218590010111406/) | 2026-12-01T00:00:03.971897Z | 早于 02:00Z 区间起点，不计入 |

### 未发布、失败与待处理

- 07:43:58Z 发布快照记录：P1 待发布 26 条；P2、P3、P4、P5 各 0 条。这些是该快照时点值，不是逻辑截止时点的实时队列。
- 该快照未提供可确认的区间失败 Pin ID；不能据此断言没有失败。
- Publisher run [46558858587](https://github.com/Sailin09/Store-Promotion/actions/runs/46558858587)，job 142340804268，2026-12-01T02:09Z：日志返回 status=idle、published=0。
- Publisher run [46725227196](https://github.com/Sailin09/Store-Promotion/actions/runs/46725227196)，job 142921212620，2026-12-01T19:20Z：日志返回 idle、reason=outside_publish_window、published=0。
- 以上 idle 只说明该次 job 没有发布，不代表整个区间发布成功。02:10–02:55Z 的十条 HTTP 200 idle 调度样本也只覆盖该段采样时间。
- 按标题搜索到的发布复核 Issue 仍是 [#3：Pinterest 2026-10-23 21:35 发布复核](https://github.com/Sailin09/Store-Promotion/issues/3)，没有本区间的新复核 Issue；该旧 Issue 当前无评论。

## 3. 区间新增补货素材与入库

<badge color="warning">区间新增入库未确认</badge>

**区间真实新增且有完整入库证据的补货素材：0 条已确认。** 这不是一次成功的零条幂等重跑；本区间没有观察到可核验候选，也没有执行入库或幂等重跑。

| Shop | Etsy 链接 / listing_id | Account / handle | Board 名称 / ID | queue_id | queue_status | snapshot_matches | 来源 / 实际视觉核验时间及证据 | 首次 inserted | 幂等重跑 inserted |
|---|---|---|---|---|---|---|---|---|---|
| 无区间可核实候选 | 未观察到 | 未确认 | 未确认 | not_run | not_run | not_run | 未发起 Etsy 请求；未完成来源或原图视觉核验 | not_run | not_run |

### 未入库候选与阻断证据

- 三份区间 cloud-run 证据：[05:21:32Z](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-run-20261201-052132.json)、[11:19:56Z](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-run-20261201-111956.json)、[17:13:42Z](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-run-20261201-171342.json)。三份均记录 Etsy requests=0、candidates=0、batch_created=false，ingestion、inserted、retry_inserted、queue_status、snapshot_matches 均为 not_run。
- 23:20Z 的 Verify attempt 48 有 job 日志及库存计划，但证据目录没有对应 cloud-run JSON；不能把它当成一次 Etsy 候选核验或补货入库。
- Browser.list_tabs 返回：需要 originating browser context；本次没有可用的 CDP 导航、点击和截图控制。因此没有访问 Etsy 商品详情、没有查看原始商品主图，也没有把未核验商品写入队列。
- 最近一次 Etsy Capture 工作流 [46338563430](https://github.com/Sailin09/Store-Promotion/actions/runs/46338563430)，job 141584535974，曾返回 HTTP 403 challenge，retry_not_before 为 2026-12-01T02:04:42.913Z。冷却时间已过，但浏览器上下文仍不可用；本区间没有新的 Capture 成功证据。
- 最新 batch 仍为 [batch-20261122-051903.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/batch-20261122-051903.json)，包含 FrenchStyleDecor/1884132251、KoltCraftStudio/1883988142、KorusStore/4405714144、LambertHouse/4314290016、NngGoods/4537650021；三份 cloud-run 均确认这些 listing_id 已存在于 known_listing_ids，不能重复计作新增。
- 最近一次实际 Replenish verified stock 是区间外 run [44988950045](https://github.com/Sailin09/Store-Promotion/actions/runs/44988950045)，job 137105705490：历史 batch 首次 inserted=5、failed=0、pending=5；第二次真实幂等调用返回 no_new_verified_material、inserted=0。该证据只证明 11 月 22 日历史 batch 的入库与幂等性，不是本区间新增素材。

### 首次缺口跟进

[first-deficit-followup.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/first-deficit-followup.json) 仍为 **completed**，first_inserted=2、retry_inserted=0、remaining_deficit=0，完成时间 2026-10-23T13:52:56.578Z。历史两条实际入库记录为：

| Shop | Listing ID | Account / handle | Board 名称 / ID | queue_id | queue_status | snapshot_matches |
|---|---|---|---|---|---|---|
| GavinHome | 1588948144 | P1 / icyndizhang | CyndiZhangStudio / 801218658646993070 | 636f5127-1a35-4fef-8ba7-1a98ab69ae41 | ready | true |
| MiawoodStudio | 1876737077 | P2 / sailing_981 | storage / 863494997243989843 | c8e5f580-30c5-460b-8d29-191f63d35bbb | ready | true |

一次性首次缺口跟进没有重复执行；每 6 小时补货自动化 ID 6adb18502ca08191b0b05f436915aee4 保持启用且未修改。

## 4. 各路线库存、缺口与重复记录

目标仍为每条有效店铺/账号路线 3 条。以下**当前库存**来自逻辑截止后的 Verify attempt 49，计划时间 2026-12-02T02:06:03.2158781Z；不作为区间新增数。

### 账号汇总（核验时点快照）

| 账号 | Handle | 路线数 | 可用库存 | 目标 | 缺口 |
|---|---|---:|---:|---:|---:|
| P1 | icyndizhang | 18 | 23 | 54 | 31 |
| P2 | sailing_981 | 6 | 0 | 18 | 18 |
| P3 | mydecorshop | 3 | 0 | 9 | 9 |
| P4 | cindyzhang62 | 3 | 0 | 9 | 9 |
| P5 | ivy5205 | 2 | 0 | 6 | 6 |
| **总计** | **5 个账号** | **32** | **23** | **96** | **73** |

当前路线分布：20 条路线库存为 0，4 条为 1，5 条为 2，3 条达到 3 条目标。当前库存 23/96，缺口 73。

### 32 条路线明细（核验时点）

| 账号 | Shop | Board ID | 可用 / 目标 | 缺口 |
|---|---|---|---:|---:|
| P1 | Chtte | 801218658646993070 | 0 / 3 | 3 |
| P1 | MiraKiuStudio | 801218658646993070 | 0 / 3 | 3 |
| P1 | Parkermo | 801218658646993070 | 0 / 3 | 3 |
| P1 | ShirieHomeShow | 801218658646993070 | 0 / 3 | 3 |
| P1 | SobiaStudio | 801218658646993070 | 0 / 3 | 3 |
| P1 | TunaMunStudio | 801218658646993070 | 0 / 3 | 3 |
| P1 | GavinHome | 801218658646993070 | 1 / 3 | 2 |
| P1 | HeyDream | 801218658646993070 | 1 / 3 | 2 |
| P1 | KorusStore | 801218658646993070 | 1 / 3 | 2 |
| P1 | StellaGoodsGifts | 801218658646993070 | 1 / 3 | 2 |
| P1 | AmyHomeCrafts | 801218658646993070 | 2 / 3 | 1 |
| P1 | beou | 801218658646993070 | 2 / 3 | 1 |
| P1 | ChicDecorHK | 801218658646993070 | 2 / 3 | 1 |
| P1 | CustomCurtainsStudio | 801218658646993070 | 2 / 3 | 1 |
| P1 | FrenchStyleDecor | 801218658646993070 | 2 / 3 | 1 |
| P1 | DanyHomeDesign | 801218658646993070 | 3 / 3 | 0 |
| P1 | NiceCraftStudioHK | 801218658646993070 | 3 / 3 | 0 |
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

### 库存变化、重复与修复状态

- 上日报核验时点为 27/96。区间内 attempt 45（05:21Z）记录 MiraKiuStudio/P1 从 1 降为 0，可用总量变为 26；attempt 47（17:13Z）记录 ChicDecorHK/P1 从 3 降为 2，可用总量变为 25。两次计划均未给出库存下降原因。
- 逻辑截止前最后快照 attempt 48 仍为 25/96、缺口 71。逻辑截止后的 attempt 49 变为 23/96、缺口 73；ShirieHomeShow/P1 和 TunaMunStudio/P1 各从 1 降为 0。这两项变化发生在截止后，不计入本区间业务事件；具体原因未由只读计划说明。
- 当前 known_listing_id_occurrences=629、unique_known_listing_ids=584，存在 45 次跨路线重复引用。它们是历史 ID 重复引用，不是本区间新增素材或 45 次新入库。
- 已修复并保持：Chtte 的 P3 路由为 mydecorshop 的 Kitchen & Dining Board（499618221101215211）；P1 Chtte 使用独立 Board 801218658646993070；旧 listing_id 4325858718 继续排除，P1/P3 新 listing_id 必须不同。
- 未解决：当前缺口 73；P2、P3、P4、P5 库存均为 0；P1 仍缺 31；MiraKiuStudio、ChicDecorHK 区间内库存下降原因未确认；ShirieHomeShow、TunaMunStudio 截止后库存下降原因未确认；Etsy 新候选发现与视觉核验仍受浏览器上下文阻断。

### 数据库计数（Verify attempt 49）

| 项目 | 数量 |
|---|---:|
| shops / classified shops | 30 / 30 |
| products | 584 |
| Pinterest variants | 584 |
| Facebook variants | 584 |
| draft_queue | 246 |
| active shop-account mappings | 32 |
| Pinterest accounts | 5 |
| Pinterest routed queue | 584 |

这些是数据库表计数，不等于区间发布成功数或新增补货数。

## 5. 工作流与保护状态

| 工作流 / 证据 | 可核实结果 | 业务含义 |
|---|---|---|
| Verify Supabase Data attempt 49 | run 45016861552 / job 143157950316，success | 只读读取数据库计数和 32 条 replenishment_plan；因 event=push，Pinterest queue 与 scheduler 检查 skipped |
| Verify attempt 48 | 同一 run / job 143076569156，23:20Z，25/96 | 逻辑截止前最后库存计划；没有对应 cloud-run JSON |
| Cloud promotion operations | [run 46573553969](https://github.com/Sailin09/Store-Promotion/actions/runs/46573553969) / job 142390463068，failure | “Verify cloud stock and publication evidence”步骤失败；日志只显示 Cloud report failed，未取得可确认根因 |
| Cloud promotion operations | [run 46600682651](https://github.com/Sailin09/Store-Promotion/actions/runs/46600682651) / job 142481052722，success | 07:43Z stock 报告，deficit=70；发布历史快照评论 7304414454 |
| Run Pinterest publisher | [run 46558858587](https://github.com/Sailin09/Store-Promotion/actions/runs/46558858587) / job 142340804268 | idle、published=0 |
| Run Pinterest publisher | [run 46725227196](https://github.com/Sailin09/Store-Promotion/actions/runs/46725227196) / job 142921212620 | idle、outside_publish_window、published=0 |
| Replenish verified stock | 最近实际 run 44988950045 / job 137105705490，11 月 22 日，区间外 | 历史 batch inserted=5、failed=0；真实第二次调用 inserted=0；本区间没有执行补货 |
| Capture Etsy stock | 最近可读 run 46338563430 / job 141584535974，区间前 | HTTP 403 challenge；冷却到期后仍无可用 Browser/CDP 核验能力 |

本次仅通过 GitHub 连接器读取仓库、Issue、工作流与 job 日志，并重跑了获授权的只读 Verify job。没有触发发布、补货、入队、修复、重置历史，也没有修改任何发布、补货或跟进任务；没有使用用户电脑、桌面会话、本地路径、Codex 进程或 heartbeat，没有要求配置 OpenAI/Etsy API key。现有 Supabase 云端发布、每 6 小时补货自动化 ID 6adb18502ca08191b0b05f436915aee4、首次缺口跟进状态及已有修复安排均保持原样；本地日报 ID10 未触碰。

## 6. 截止后事件与最终结论

- **截止后核验：** attempt 49 在 2026-12-02T02:05:53.7971079Z–02:06:05Z 运行；只用于取得当前数据库与库存快照，不计入日报区间 Pin 或补货新增量。
- **截止后库存变化：** ShirieHomeShow/P1、TunaMunStudio/P1 各减少 1 条可用库存；当前快照因此为 23/96、缺口 73。原因未确认。
- **区间内确认：** 至少新增 1 条 Pinterest Pin（P1/MiraKiuStudio）；P2–P5 截至 07:43Z 快照未见新增，但该快照之后至逻辑截止的最终数量未确认。
- **补货：** 本区间没有可核实的新候选、批次、queue 事件、首次入库或幂等重跑；不得把 not_run 写成 inserted=0。
- **主要证据缺口：** 07:43Z 后完整 Pin 历史与队列状态、完整 scheduler 结果、23:xx cloud-run JSON、Etsy 候选来源与实际视觉核验均未取得。Cloud operations 有一次报告步骤失败；Verify success 和 HTTP 200 idle 均未作为业务成功依据。

**本次结论：** 区间至少确认新增 1 条 Pinterest Pin；最终发布总量因历史快照覆盖不完整而未确认。区间新增补货素材未确认、没有可核实入库。逻辑截止前最后库存快照为 25/96、缺口 71；截止后最新只读库存快照为 23/96、缺口 73。当前首要未解决项是 Etsy 候选发现/视觉核验受阻，以及五账号路线库存缺口仍为 73。