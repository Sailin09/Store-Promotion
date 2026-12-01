# 执行日报 2026-12-01
<!-- store-promotion-daily:2026-12-01 -->

**仓库：** [Sailin09/Store-Promotion](https://github.com/Sailin09/Store-Promotion)  
**本日报：** [daily-report-2026-12-01.md](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/daily-report-2026-12-01.md)  
**配套证据：** [daily-report-2026-12-01.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/daily-report-2026-12-01.json)

## 1. 区间、截止与核验口径

- **逻辑截止：** 2026-12-01 10:00:00（Asia/Shanghai，2026-12-01T02:00:00Z）。
- **统计区间：** [2026-11-30 10:00:00，2026-12-01 10:00:00)（北京时间）；续接上次成功截止 2026-11-30T02:00:00Z。
- **实际核验：** 只读 Verify Supabase Data，run [45016861552](https://github.com/Sailin09/Store-Promotion/actions/runs/45016861552)，attempt 44，job 142338352319；02:03:30.8328985Z 开始、02:03:49Z 完成（北京时间 10:03:49），比逻辑截止晚 **229 秒（3分49秒）**。
- **数据时间：** 数据库计数 02:03:46.5148546Z；replenishment_plan 最后一条记录 02:03:46.8594526Z。两者均晚于逻辑截止约 3分46秒。该库存只作为**核验时点当前库存**，不计入日报区间新增量。
- **发布历史最新快照：** Issue #2 评论 [7285450170](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7285450170)，核验时间 2026-11-30T16:55:46.540702Z（北京时间 12-01 00:55:46），距逻辑截止早 9小时04分13秒。快照包含截至该时点的 published_at 记录，但没有截止前最后 9小时的后续历史快照。
- **去重：** 已读取 Issue #2 全部 218 条评论及状态文件；没有发现 2026-12-01 的日报标记，因此本次追加当日评论。Pin 计数按真实 published_at 落入区间的唯一 Pin ID 统计，不使用累计 62 条作为每日基线。
- **主分支写入前 HEAD：** 07d554fc9fdb08c4437ada527f6f2abbda7c60b5。

**覆盖结论：不完整。** 已确认的 Pin 是区间下限，不代表区间最终总数；16:55:46Z 之后至 02:00Z 的 Pin 历史、完整发布调度日志及发布 job 明细未能取得。不能用 HTTP 200 idle、workflow success 或零缺口替代业务成功。

## 2. Pinterest 实际发布

### 五账号区间统计

| 账号 | Handle | 区间确认新增 Pin | 最新快照待发布数（16:55Z） | 说明 |
|---|---|---:|---:|---|
| P1 | icyndizhang | 2 条 | 28 | 已确认 2 条；16:55Z 后总数未确认 |
| P2 | sailing_981 | 0 条已确认 | 0 | 快照截至 16:55Z 未见新增；之后未确认 |
| P3 | mydecorshop | 0 条已确认 | 0 | 快照截至 16:55Z 未见新增；之后未确认 |
| P4 | cindyzhang62 | 0 条已确认 | 0 | 快照截至 16:55Z 未见新增；之后未确认 |
| P5 | ivy5205 | 0 条已确认 | 0 | 快照截至 16:55Z 未见新增；之后未确认 |

**区间至少确认 2 条；最终总数未确认。** 两条均来自 P1 的 published_at 记录：

| 账号 | 店铺 | Etsy 商品 | Pinterest Pin | 真实发布时间（UTC） | 北京时间 |
|---|---|---|---|---|---|
| P1 / icyndizhang | Parkermo | [4501357371](https://www.etsy.com/listing/4501357371) | [801218590010095073](https://www.pinterest.com/pin/801218590010095073/) | 2026-11-30 02:05:03.341679Z | 11-30 10:05:03 |
| P1 / icyndizhang | KorusStore | [1623541470](https://www.etsy.com/listing/1623541470) | [801218590010102204](https://www.pinterest.com/pin/801218590010102204/) | 2026-11-30 13:00:04.964291Z | 11-30 21:00:04 |

### 未发布、失败与待处理

- 最新完整发布历史快照显示 P1 待发布 28 条，P2–P5 各为 0；这是 16:55Z 时点数据，不是逻辑截止时点的实时队列。
- Issue #2 中调度样本只覆盖 14:10–14:55Z，记录为 HTTP 200 / idle。它只说明这些采样时刻没有执行批次，不能证明整段时间发布成功或没有失败。
- 可读取的最近一次 Run Pinterest publisher job 是区间开始前的 run [46334794043](https://github.com/Sailin09/Store-Promotion/actions/runs/46334794043) / job 141572528947，日志为 idle、published=0；没有取得本区间更新的 publisher run ID/job 日志。工作流仍配置为每小时第 17 分钟运行，本次没有触发它。
- 当前证据中没有可核实的区间失败 Pin ID；16:55Z 后的发布成功、失败及待处理状态均为**未确认**。
- 发布复核 Issue [#3：Pinterest 2026-10-23 21:35 发布复核](https://github.com/Sailin09/Store-Promotion/issues/3) 仍为 open，0 条评论；按标题搜索未发现更新的发布复核 Issue。

## 3. 区间新增补货素材

**区间确认新增素材：0 条。** 这不是“成功入库 0 条”或“幂等重跑 inserted=0”的结论，而是本区间没有观察到可核验的新候选、批次或入库执行。

| Shop | Etsy listing / listing_id | Account / handle | Board / ID | queue_id | queue_status | snapshot_matches | 来源及视觉核验时间 | 首次 inserted | 幂等重跑 inserted |
|---|---|---|---|---|---|---|---|---|---|
| 无区间新增候选 | — | — | — | — | not_run | not_run | 未取得候选，未请求 Etsy，未进行视觉核验 | not_run | not_run |

### 未入库候选与失败证据

- 远程 Browser.list_tabs 返回 originating browser context 不可用；本次可用能力没有 CDP 导航、点击或截图。因此没有请求 Etsy、没有观察候选，也没有视觉核验。
- 最近一次 Etsy Capture 工作流 [run 46338563430](https://github.com/Sailin09/Store-Promotion/actions/runs/46338563430) / job 141584535974 于 2026-11-30T02:04:42.914Z 因 **HTTP 403 challenge** 停止，记录 retry_not_before 为 **2026-12-01T02:04:42.913Z**。本次实际核验完成于 02:03:49Z，冷却仍未到期；没有绕过限制或发起重试。
- 区间 cloud-run 审计文件有 3 份：[05:13:40Z](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-run-20261130-051340.json)、[17:21:19Z](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-run-20261130-172119.json)、[23:18:20Z](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-run-20261130-231820.json)。没有 11:xx 对应的 cloud-run 文件，覆盖存在缺口。
- 三份审计均未形成区间新批次；inserted、retry_inserted、queue_status、snapshot_matches 均为 not_run。不能将其写成 0 条成功入库或成功幂等验证。
- 当前证据目录最新批次仍是 [batch-20261122-051903.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/batch-20261122-051903.json)。其中 FrenchStyleDecor / 1884132251、KoltCraftStudio / 1883988142、KorusStore / 4405714144、LambertHouse / 4314290016、NngGoods / 4537650021 五项均已存在于 known_listing_ids，已被排除；它们不属于本日报区间新增素材。
- 最近一次实际 Replenish verified stock 是 [run 44988950045](https://github.com/Sailin09/Store-Promotion/actions/runs/44988950045) / job 137105705490（11月22日，区间外）：当时 5 条 inserted、failed=0；第二次调用输出 no_new_verified_material、inserted=0。这是历史批次的幂等证据，不是本区间素材的首次入库或重跑证据。

### 首次缺口跟进

[first-deficit-followup.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/first-deficit-followup.json) 状态仍为 **completed**：首次实际入库 2 条、幂等重跑 0 条、当时 remaining_deficit=0，完成时间 2026-10-23T13:52:56.578Z。一次性跟进没有重复执行；每 6 小时补货自动化 ID 6adb18502ca08191b0b05f436915aee4 仍启用，未修改。

## 4. 当前素材库存与缺口

目标继续按当前 README 与 scripts/replenishment-plan.sql：**每条有效店铺/账号路线 3 条**。operations/cloud-operations.md 中历史 7 条储备 / 116 条基线不用于本次目标计算。

### 账号汇总（核验时点：2026-12-01T02:03:46.8594526Z）

| 账号 | Handle | 路线数 | 可用库存 | 目标 | 缺口 |
|---|---|---:|---:|---:|---:|
| P1 | icyndizhang | 18 | 27 | 54 | 27 |
| P2 | sailing_981 | 6 | 0 | 18 | 18 |
| P3 | mydecorshop | 3 | 0 | 9 | 9 |
| P4 | cindyzhang62 | 3 | 0 | 9 | 9 |
| P5 | ivy5205 | 2 | 0 | 6 | 6 |
| **总计** | **5 个账号** | **32** | **27** | **96** | **69** |

路线分布：17 条路线库存为 0，7 条为 1，4 条为 2，4 条达到 3 条目标。当前总库存 27/96，缺口 69；这是 10:03:46 北京时间左右的当前库存快照，不是区间新增数。

### 32 条路线明细

| 账号 | Shop | Board ID | 可用 / 目标 | 缺口 |
|---|---|---|---:|---:|
| P1 | Chtte | 801218658646993070 | 0 / 3 | 3 |
| P1 | Parkermo | 801218658646993070 | 0 / 3 | 3 |
| P1 | SobiaStudio | 801218658646993070 | 0 / 3 | 3 |
| P1 | GavinHome | 801218658646993070 | 1 / 3 | 2 |
| P1 | HeyDream | 801218658646993070 | 1 / 3 | 2 |
| P1 | KorusStore | 801218658646993070 | 1 / 3 | 2 |
| P1 | MiraKiuStudio | 801218658646993070 | 1 / 3 | 2 |
| P1 | ShirieHomeShow | 801218658646993070 | 1 / 3 | 2 |
| P1 | StellaGoodsGifts | 801218658646993070 | 1 / 3 | 2 |
| P1 | TunaMunStudio | 801218658646993070 | 1 / 3 | 2 |
| P1 | AmyHomeCrafts | 801218658646993070 | 2 / 3 | 1 |
| P1 | beou | 801218658646993070 | 2 / 3 | 1 |
| P1 | CustomCurtainsStudio | 801218658646993070 | 2 / 3 | 1 |
| P1 | FrenchStyleDecor | 801218658646993070 | 2 / 3 | 1 |
| P1 | ChicDecorHK | 801218658646993070 | 3 / 3 | 0 |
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

### 重复、变化与未解决项

- 本次 Verify 日志记录 known_listing_id_occurrences=629、unique_known_listing_ids=584，存在 45 次跨路线重复引用；这是历史 ID 引用重复，不是本区间新增入库 45 条。
- P1 的 SobiaStudio 路线从 23:18Z 的 1 条降至本次 02:03Z 的 0 条；期间没有新 batch 或 ingestion，现有只读 plan 未给出该素材失效的具体原因，列为**原因未确认**。
- Chtte 的 P3 路线映射已修复为 mydecorshop 的 Kitchen & Dining Board（499618221101215211），但当前仍为 0/3；P1 Chtte 路线同样 0/3。旧 listing_id 4325858718 已确认不可用，P1/P3 必须使用不同的新 listing ID，不能复用旧 ID。
- 已修复：Chtte P3 Board 路由配置；首次缺口跟进已完成。
- 未解决：总缺口 69；P2、P3、P4、P5 全部 0 库存；P1 仍缺 27；SobiaStudio 库存下降原因未确认；Etsy 403 冷却及远程浏览器上下文限制仍阻断新候选核验。

### 数据库计数（同一只读 Verify）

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

draft_queue 和 routed_queue 是数据库行计数，不代表实际发布成功数量。

## 5. 工作流与保护状态

| 工作流 / 证据 | 最新可核实结果 | 业务含义 |
|---|---|---|
| Verify Supabase Data | run 45016861552 / attempt 44 / job 142338352319，success | 数据库计数与 replenishment_plan 已读取；因 event=push，Pinterest queue 和 scheduler 检查步骤 skipped，不代表发布健康 |
| Cloud promotion operations | [run 46467365120](https://github.com/Sailin09/Store-Promotion/actions/runs/46467365120) / job 142019874539，16:55Z，REPORT_MODE=stock | 生成库存报告，deficit=68；不是发布或补货成功证明 |
| Run Pinterest publisher | 最近可读取的 run 46334794043 / job 141572528947，区间前 | idle、published=0；区间内后续 job 日志未取得 |
| Capture Etsy stock evidence | [run 46338563430](https://github.com/Sailin09/Store-Promotion/actions/runs/46338563430) / job 141584535974 | HTTP 403 challenge，停止；冷却截至 02:04:42.913Z |
| Replenish verified stock | [run 44988950045](https://github.com/Sailin09/Store-Promotion/actions/runs/44988950045) / job 137105705490，11月22日 | 区间外历史批次：5 inserted、0 failed，第二次调用 inserted=0；本区间未触发 |

本次没有触发发布、补货、入队、修复、重置历史或改变发布/补货/跟进任务。Supabase 自动发布、每 6 小时补货自动化、账号映射、去重历史、首次缺口跟进及既有修复安排均保持原样；没有使用用户电脑、桌面会话、本地路径或 Codex 进程，也没有要求配置 Etsy/OpenAI API key。

## 6. 截止后事件与证据缺口

- **截止后只读核验：** Verify attempt 44 于 2026-12-01T02:03:30.8328985Z–02:03:49Z 运行。它只用于取得截止后的当前库存快照，不计入日报区间 Pin 或补货新增量。
- Etsy Capture 的 retry_not_before 为 02:04:42.913Z，晚于逻辑截止；本次没有在截止后发起 Capture。
- **未确认部分：** 16:55:46Z 之后至 02:00Z 的完整 Pin 历史；区间内每小时 publisher job 的完整 run 列表与日志；14:55Z 之后的完整 scheduler 记录；缺失的 11:xx cloud-run 证据；没有候选时的 Etsy 来源/视觉核验、queue 状态和 snapshot_matches。
- 因上述证据缺口，本日报保留“至少确认 2 条 Pin、最终发布总数未确认”和“区间新增补货素材未确认/未入库”的结论，不把缺失数据写成 0。

**本次结论：** 区间内可核实至少新增 2 条 Pinterest Pin（均为 P1）；没有可核实的新补货素材入库。当前库存快照为 27/96，缺口 69。发布历史覆盖不完整；Etsy 候选发现与视觉核验仍被浏览器上下文不可用及 403 冷却阻断。