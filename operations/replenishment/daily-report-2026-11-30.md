# 执行日报 2026-11-30
<!-- store-promotion-daily:2026-11-30 -->

## 一、区间、核验时间与证据覆盖

- 仓库：[Sailin09/Store-Promotion](https://github.com/Sailin09/Store-Promotion)。本次报告写入前 main HEAD：`28269542e2e4f1f7440a964bc257d486cdee3f50`。
- 上一份成功日报：2026-11-29，Issue #2 评论 [7249286364](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7249286364)；state 记录的上一成功截止为 `2026-11-29T02:00:00Z`。
- 本次逻辑区间（起点含、终点不含）：**2026-11-29T02:00:00Z 至 2026-11-30T02:00:00Z**，即北京时间 **2026-11-29 10:00 至 2026-11-30 10:00**。逻辑截止固定为 **2026-11-30 10:00:00（UTC 02:00:00Z）**。
- 最新只读 Verify Supabase Data：[run 45016861552](https://github.com/Sailin09/Store-Promotion/actions/runs/45016861552)，attempt **38**，job **141583525452**；实际核验时间 **2026-11-30T02:01:09.9422134Z**（北京时间 **10:01:09.942**），较逻辑截止晚 **69.942秒**。数据库计数数据时间 **02:01:09.4392433Z**，32条 replenishment_plan 输出至 **02:01:09.6923714Z**。
- Verify job checkout SHA 为 `08bd574e693260093ec58af508fbad2ecba2bb03`；当前 main 的 `scripts/replenishment-plan.sql` Blob SHA 为 `f2cdd7c4af1661683fe79da2f06617b438d29299`，`.github/workflows/verify-supabase.yml` Blob SHA 为 `7f7ab3498aa641784b10bbafa53fa8e8635bbd78`，与该 checkout 中对应文件一致。该次重跑源自原 push 事件，**“Inspect Pinterest queue without changing data”及“Inspect database scheduler and actual publication health”两步被 skipped**；Verify 只确认数据库计数和 replenishment_plan，不能作为完整发布队列/调度健康证明。
- Issue #2 共读取 **214条评论**；此前没有 `store-promotion-daily:2026-11-30` 标记。最新完整 Pin 历史快照由 [Cloud promotion operations run 46338421692](https://github.com/Sailin09/Store-Promotion/actions/runs/46338421692) 更新，核验时间 **2026-11-30T02:03:14.146329Z**（北京时间10:03:14.146），晚于逻辑截止 **194.146秒**。按每条真实 `published_at` 过滤至截止前，并由 Issue #2 评论 [7266696766](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7266696766) 的完整自然日核账交叉确认，本区间 Pin 数可确认。
- 区间内补货 cloud-run 证据有4份（05:12、11:22、17:15、23:14 UTC）；未发现11月29–30日新增 batch 文件或区间 verification JSON。最新历史 batch 仍为 `batch-20261122-051903.json`（11月22日），不计入本区间。
- 发布复核 Issue 按标题搜索定位为 [Issue #3：Pinterest 2026-10-23 21:35 发布复核](https://github.com/Sailin09/Store-Promotion/issues/3)，仍为 open、0条评论。
- `operations/cloud-operations.md` 仍保留“116条可用素材”的旧库存文字；该值与最新 Verify 的30/96不符，本报告不采用该静态旧值。
- 覆盖结论：**Pin历史覆盖到逻辑截止之后，已按真实发布时间完整过滤；scheduler逐次日志仍只覆盖部分样本；补货素材发现受访问能力限制，未形成入库证据。**不以workflow success、HTTP 200 idle或缺口数字替代业务成功。

## 二、Pinterest 实际发布

### 2.1 五账号区间新增

| 账号 | Handle | 区间真实新增 Pin | 截止核账结果 | 最新快照待发布 |
|---|---|---:|---|---:|
| P1 | icyndizhang | **3** | 已确认3条 | 30 |
| P2 | sailing_981 | **0** | 已确认0条 | 0 |
| P3 | mydecorshop | **2** | 已确认2条 | 0 |
| P4 | cindyzhang62 | **0** | 已确认0条 | 0 |
| P5 | ivy5205 | **0** | 已确认0条 | 0 |
| **合计** | **5个账号** | **5** | **5条唯一Pin** | **30** |

计数范围为 `[2026-11-29T02:00:00Z, 2026-11-30T02:00:00Z)`，按唯一 Pin ID 去重，并按真实 `published_at` 判断。没有使用历史累计62条作为每日基线。11月29日完整自然日核账中的 P1 08:00、P3 08:10 两条早于本区间起点，未计入；11月30日08:00、08:15两条在本区间内，已计入。

### 2.2 本区间全部可核实 Pin

| 账号 | 店铺 | Etsy 商品 | Pinterest Pin | 真实发布时间（UTC） | 北京时间 |
|---|---|---|---|---|---|
| P1 / icyndizhang | HeyDream | [1812173937](https://www.etsy.com/listing/1812173937) | [801218590010077703](https://www.pinterest.com/pin/801218590010077703/) | 2026-11-29T02:05:03.707758+00:00 | 2026-11-29 10:05:03.707758 +08:00 |
| P1 / icyndizhang | CustomCurtainsStudio | [4615365890](https://www.etsy.com/listing/4615365890) | [801218590010083945](https://www.pinterest.com/pin/801218590010083945/) | 2026-11-29T13:00:05.545625+00:00 | 2026-11-29 21:00:05.545625 +08:00 |
| P1 / icyndizhang | FrenchStyleDecor | [4586340988](https://www.etsy.com/listing/4586340988) | [801218590010093669](https://www.pinterest.com/pin/801218590010093669/) | 2026-11-30T00:00:03.564457+00:00 | 2026-11-30 08:00:03.564457 +08:00 |
| P3 / mydecorshop | CellaHo | [4362868081](https://www.etsy.com/listing/4362868081) | [499618152434490310](https://www.pinterest.com/pin/499618152434490310/) | 2026-11-29T13:10:03.020786+00:00 | 2026-11-29 21:10:03.020786 +08:00 |
| P3 / mydecorshop | LoomGoStudio | [4364584865](https://www.etsy.com/listing/4364584865) | [499618152434493910](https://www.pinterest.com/pin/499618152434493910/) | 2026-11-30T00:15:03.146669+00:00 | 2026-11-30 08:15:03.146669 +08:00 |

### 2.3 未发布、失败与待处理

- 最新 Pin 历史快照时的待发布量：P1 **30**、P2 **0**、P3 **0**、P4 **0**、P5 **0**。这是 **2026-11-30T02:03:14.146329Z** 快照时点值，不是区间新增 Pin 数，也不等同于失败数。
- 区间内 GitHub Pinterest publisher 的实际 job 输出：
  - [run 46252360031](https://github.com/Sailin09/Store-Promotion/actions/runs/46252360031)，job 141313247039：`status=idle`、`outside_publish_window`、`published=0`。
  - [run 46299825679](https://github.com/Sailin09/Store-Promotion/actions/runs/46299825679)，job 141461944818：`status=idle`、`outside_publish_window`、`published=0`。
  - [run 46334794043](https://github.com/Sailin09/Store-Promotion/actions/runs/46334794043)，job 141572528947：`status=idle`、`published=0`。
- 上述GitHub publisher job均未发布Pin；本区间5条实际Pin由真实 Supabase 发布历史中的唯一 Pin ID 与 `published_at` 确认，不能把GitHub job的idle算作发布成功。
- 最新 Issue #2 正文列出的 scheduler 样本覆盖约11月30日01:15–02:00 UTC；其中 **02:00:00.079922Z** 的HTTP pending发生在逻辑截止之后79毫秒，单列为截止后事件，不计入本区间。其余HTTP200/idle样本也不用于证明整段调度无失败。
- 最新Pin快照与完整自然日核账均未列出失败 Pin ID；P1待发布30条仍是pending，不直接判为失败。

## 三、区间补货素材与入库

### 3.1 区间 cloud-run

| 记录时间（UTC） | 证据文件 | Verify attempt / job | 当次库存计划 | Etsy发现与入库结果 |
|---|---|---|---|---|
| 2026-11-29T05:12:07Z | [cloud-run-20261129-051207.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-run-20261129-051207.json) | attempt 33 / job 141237519826 | 34/96，缺口 62 | CDP不可用；候选0、视觉核验0、batch=false、ingestion=not_run |
| 2026-11-29T11:22:08Z | [cloud-run-20261129-112208.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-run-20261129-112208.json) | attempt 34 / job 141327336722 | 34/96，缺口 62 | CDP不可用；候选0、视觉核验0、batch=false、ingestion=not_run |
| 2026-11-29T17:15:34Z | [cloud-run-20261129-171534.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-run-20261129-171534.json) | attempt 35 / job 141426677925 | 32/96，缺口 64 | CDP不可用；候选0、视觉核验0、batch=false、ingestion=not_run |
| 2026-11-29T23:14:26Z | [cloud-run-20261129-231426.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-run-20261129-231426.json) | attempt 36 / job 141532555296 | 32/96，缺口 64 | CDP不可用；候选0、视觉核验0、batch=false、ingestion=not_run |

四份 cloud-run 均记录远程 CDP 导航/点击/截图能力不可用或 browser context 不可用；没有请求 Etsy，`candidates_observed=0`、`visual_verified=0`、`batch_created=false`。本区间没有真实新增补货素材。

### 3.2 新增素材明细

| shop | Etsy链接 / listing_id | account / handle | Board名称 / ID | queue_id | queue_status | snapshot_matches | 来源 / 实际视觉核验时间与证据 | 首次 inserted | 幂等重跑 inserted=0 |
|---|---|---|---|---|---|---|---|---:|---:|
| **本区间无已确认新增素材** | — | — | — | — | **not_run** | **not_run** | 无候选；无商品详情、卖家、Add to cart或主图截图核验 | **not_run** | **not_run** |

- 未入库候选：**0条已观察到**。发现步骤未能访问 Etsy，不存在可逐条列出的候选。
- 没有本区间首次插入、queue_id、ready状态或 `snapshot_matches=true` 的新素材；也没有本区间幂等重跑证据。**`ingestion=not_run` 不等于实际幂等重跑 `inserted=0`。**
- 区间内 Etsy Capture workflow [run 46213948113](https://github.com/Sailin09/Store-Promotion/actions/runs/46213948113)，job 141193631736，于 **2026-11-29T02:02:55Z** 启动，返回 **HTTP 403 challenge**，停止并记录 `retry_not_before=2026-11-30T02:03:14.840Z`；失败发生在本区间，冷却截止晚于逻辑截止。
- 最近一次 Etsy 云端补货 automation 运行 `c19c79df-a1a0-8330-9c07-adb9f2060139`，计划2026-11-29T23:15:00Z，实际23:12:45–23:18:48Z完成；结果仍为没有CDP导航/点击/截图能力、没有Etsy请求、没有候选、没有batch。automation **6adb18502ca08191b0b05f436915aee4** 当前仍 enabled，下一次计划2026-11-30T05:15:00Z。
- 最新历史 batch `batch-20261122-051903.json` 的5条素材在后续 known_listing_ids 中均已存在，全部排除，不计入本区间。最新真实 Replenish verified stock workflow 仍为 [run 44988950045](https://github.com/Sailin09/Store-Promotion/actions/runs/44988950045)，job 137105705490（11月22日），不在本区间；本区间没有新的 Replenish verified stock workflow。
- 首次缺口跟进文件 [first-deficit-followup.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/first-deficit-followup.json) 仍为 **completed**：历史 first_inserted=2、retry_inserted=0、remaining_deficit=0，完成时间2026-10-23T13:52:56.578Z；本次未重置或修改。

## 四、当前素材库存与缺口（核验时点值）

数据时间：Verify replenishment_plan **2026-11-30T02:01:09.6923714Z**；随后 Cloud promotion operations 报告于 **02:03:14.146329Z** 再次显示可用30/96、缺口66。该值是当前库存快照，不是区间新增素材数。每条有效路线 target 仍为 **3**。

| 账号 | Handle | 路线数 | 可用库存 | 目标库存 | 当前缺口 |
|---|---|---:|---:|---:|---:|
| P1 | icyndizhang | 18 | 30 | 54 | 24 |
| P2 | sailing_981 | 6 | 0 | 18 | 18 |
| P3 | mydecorshop | 3 | 0 | 9 | 9 |
| P4 | cindyzhang62 | 3 | 0 | 9 | 9 |
| P5 | ivy5205 | 2 | 0 | 6 | 6 |
| **合计** | **5个账号** | **32** | **30** | **96** | **66** |

路线分布：**15条零库存、8条库存1条、5条库存2条、4条达到3条目标**。

### 4.1 全部32条路线

| 账号 / handle | 店铺 | Board ID | 可用 / target | 缺口 |
|---|---|---|---:|---:|
| P2 / sailing_981 | Adamideal | 863494997243989843 | 0 / 3 | 3 |
| P3 / mydecorshop | CellaHo | 499618221101238533 | 0 / 3 | 3 |
| P4 / cindyzhang62 | ChicDecorHK | 675399344058025061 | 0 / 3 | 3 |
| P1 / icyndizhang | Chtte | 801218658646993070 | 0 / 3 | 3 |
| P3 / mydecorshop | Chtte | 499618221101215211 | 0 / 3 | 3 |
| P2 / sailing_981 | HibiChStudio | 863494997243989843 | 0 / 3 | 3 |
| P2 / sailing_981 | KoltCraftStudio | 863494997243989843 | 0 / 3 | 3 |
| P2 / sailing_981 | LambertHouse | 863494997243989843 | 0 / 3 | 3 |
| P3 / mydecorshop | LoomGoStudio | 499618221101238533 | 0 / 3 | 3 |
| P2 / sailing_981 | MiawoodStudio | 863494997243989843 | 0 / 3 | 3 |
| P5 / ivy5205 | NinaJiaStudio | 713820678377803445 | 0 / 3 | 3 |
| P5 / ivy5205 | NngGoods | 713820678377803412 | 0 / 3 | 3 |
| P4 / cindyzhang62 | PearlsTreasuresArt | 675399344058025061 | 0 / 3 | 3 |
| P4 / cindyzhang62 | QuGifts | 675399344056772225 | 0 / 3 | 3 |
| P2 / sailing_981 | WoodHomeLiang | 863494997243989843 | 0 / 3 | 3 |
| P1 / icyndizhang | GavinHome | 801218658646993070 | 1 / 3 | 2 |
| P1 / icyndizhang | HeyDream | 801218658646993070 | 1 / 3 | 2 |
| P1 / icyndizhang | MiraKiuStudio | 801218658646993070 | 1 / 3 | 2 |
| P1 / icyndizhang | Parkermo | 801218658646993070 | 1 / 3 | 2 |
| P1 / icyndizhang | ShirieHomeShow | 801218658646993070 | 1 / 3 | 2 |
| P1 / icyndizhang | SobiaStudio | 801218658646993070 | 1 / 3 | 2 |
| P1 / icyndizhang | StellaGoodsGifts | 801218658646993070 | 1 / 3 | 2 |
| P1 / icyndizhang | TunaMunStudio | 801218658646993070 | 1 / 3 | 2 |
| P1 / icyndizhang | AmyHomeCrafts | 801218658646993070 | 2 / 3 | 1 |
| P1 / icyndizhang | beou | 801218658646993070 | 2 / 3 | 1 |
| P1 / icyndizhang | CustomCurtainsStudio | 801218658646993070 | 2 / 3 | 1 |
| P1 / icyndizhang | FrenchStyleDecor | 801218658646993070 | 2 / 3 | 1 |
| P1 / icyndizhang | KorusStore | 801218658646993070 | 2 / 3 | 1 |
| P1 / icyndizhang | ChicDecorHK | 801218658646993070 | 3 / 3 | 0 |
| P1 / icyndizhang | DanyHomeDesign | 801218658646993070 | 3 / 3 | 0 |
| P1 / icyndizhang | NiceCraftStudioHK | 801218658646993070 | 3 / 3 | 0 |
| P1 / icyndizhang | WOGOL | 801218658646993070 | 3 / 3 | 0 |
| **总计** | **32条路线** | — | **30 / 96** | **66** |

数据库计数：30家店铺、584个 products、584条 Pinterest content_variants、584条 Facebook content_variants、246条 draft_queue、5个 Pinterest accounts、584条 Pinterest routed queue。路线级 known listing ID 共629次记录、584个唯一 ID，存在45次跨路线重复引用；这不是本区间新 queue 重复插入的证据。本区间没有新增 queue 行证据。

与上一份 cloud-run（2026-11-29T23:14:26Z，32/96、缺口64）相比，本次为30/96、缺口66。减少的两条可用库存分别对应本区间实际发布的 P1 / FrenchStyleDecor 与 P3 / LoomGoStudio 两条 Pin；其 `published_at` 分别为00:00:03Z和00:15:03Z，且两条路线可用库存各减少1。该变化与真实发布记录吻合，不是补货插入。

## 五、工作流异常、截止后事件与未解决事项

- **Cloud promotion operations 失败后恢复：**[run 46312107759](https://github.com/Sailin09/Store-Promotion/actions/runs/46312107759)，job 141500698741，于2026-11-29 21:26Z失败；日志仅给出 `Cloud report failed; inspect workflow steps`，退出码1，根因未确认。随后 [run 46321588837](https://github.com/Sailin09/Store-Promotion/actions/runs/46321588837)，job 141530819405，于23:08Z成功输出 `mode=stock`、`deficit=64`。这是库存报告恢复，不代表发布或补货成功。
- **截止后 Cloud promotion operations：**[run 46338421692](https://github.com/Sailin09/Store-Promotion/actions/runs/46338421692)，job 141584179038，于2026-11-30 02:02:40Z启动，02:03:14Z输出 `mode=stock`、`deficit=66`；它的Pin历史快照用于按 `published_at` 回溯过滤本区间，不将该工作流本身计为区间发布事件。
- **截止后 Capture 重试：**[run 46338563430](https://github.com/Sailin09/Store-Promotion/actions/runs/46338563430)，job 141584535974，于02:04:05Z启动，仍返回 **HTTP 403**，新的 `retry_not_before=2026-12-01T02:04:42.913Z`。这是截止后失败，不计入本区间失败次数。
- **截止后代码变更：**main commit [28269542](https://github.com/Sailin09/Store-Promotion/commit/28269542e2e4f1f7440a964bc257d486cdee3f50) 于02:03:38Z更新 Capture workflow/script，使其读取 canonical cloud stock evidence 和前次 capture cooldown。该提交发生在截止后，不是本日报任务修改；本次未改动该安排。
- **素材缺口仍未解决：**当前32条路线缺口66条，P2、P3、P4、P5全部为零库存；本区间没有新素材完成真实核验和入库。
- **首次缺口跟进已完成：**保持 completed，不重复执行额外首次跟进；长期补货 automation 仍启用。
- **修复边界：**本次没有修改发布/补货脚本、账号映射、Board、发布记录、队列或既有修复安排；没有触发发布、补货、入队、修复、重试 Etsy 或重置历史。

## 六、归档与保护边界

- 本日报 Markdown：[`daily-report-2026-11-30.md`](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/daily-report-2026-11-30.md)。
- 配套 JSON 证据：[`daily-report-2026-11-30.json`](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/daily-report-2026-11-30.json)。
- 完整 Markdown 正文同时写入本云端任务聊天与 [GitHub Issue #2](https://github.com/Sailin09/Store-Promotion/issues/2) 评论；Issue 评论正文与本文件正文一致。状态文件仅在评论成功并完成报告文件回读后记录本次逻辑截止与 comment_id。
- Supabase 云端发布流程、Etsy 每6小时云端补货 automation `6adb18502ca08191b0b05f436915aee4`、首次缺口跟进状态及已有修复安排均保持原样；本地日报 ID10 未触碰，也没有创建本地任务。
- 本次纯云端使用 GitHub 连接器与云端只读 Verify job；不依赖用户电脑、桌面会话、本地路径、Codex 进程或 heartbeat，不要求用户配置 OpenAI/Etsy API key。
