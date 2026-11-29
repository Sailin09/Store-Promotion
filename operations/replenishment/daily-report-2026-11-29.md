# 执行日报 2026-11-29
<!-- store-promotion-daily:2026-11-29 -->

## 一、区间、核验时间与证据覆盖

- 仓库：[Sailin09/Store-Promotion](https://github.com/Sailin09/Store-Promotion)；写入前 main HEAD：`475b9dae141a722759ab9b3254ca13fbd10b12ce`。
- 上一份成功日报：2026-11-28，Issue #2 评论 [7232187020](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7232187020)。状态文件记录的上一成功截止：`2026-11-28T02:00:00Z`。
- 本次逻辑区间（起点含、终点不含）：**2026-11-28T02:00:00Z 至 2026-11-29T02:00:00Z**，即北京时间 **2026-11-28 10:00 至 2026-11-29 10:00**。逻辑截止固定为北京时间 2026-11-29 10:00，不随实际运行延后。
- 发布历史快照时间：**2026-11-29T02:03:42.13273Z（北京时间 10:03:42.132730）**，较逻辑截止晚 **222.133 秒**。该快照在截止后生成，但 Pin 明细按每条真实 `published_at` 过滤，只计入 `[2026-11-28T02:00:00Z, 2026-11-29T02:00:00Z)` 的记录。
- 最新只读 Verify Supabase Data 重跑：run [45016861552](https://github.com/Sailin09/Store-Promotion/actions/runs/45016861552)，attempt **32**，job **141194345918**；北京时间 **10:05:48 开始、10:06:02 完成**，较逻辑截止晚 **362 秒**。数据库计数输出时间为 **2026-11-29T02:05:58.2626165Z**；32 条 replenishment_plan 输出时间为 **02:05:58.9858549Z–02:05:58.9984838Z**。这是截止后的当前库存快照，不计作区间事件。
- Verify checkout SHA：`08bd574e693260093ec58af508fbad2ecba2bb03`；当前 main 的 `scripts/replenishment-plan.sql` Blob SHA 为 `f2cdd7c4af1661683fe79da2f06617b438d29299`，`.github/workflows/verify-supabase.yml` Blob SHA 为 `7f7ab3498aa641784b10bbafa53fa8e8635bbd78`。两份文件均已核对。
- **覆盖结论：部分覆盖。** Pin 历史快照晚于截止，能够按真实发布时间筛出本区间记录；但 Supabase scheduler 日志仅提供滚动的近期样本，不能证明整个 24 小时没有其他失败/待处理尝试。补货 automation 的 peek 只暴露最近一次结果，证据目录本区间仅有一份 cloud-run，缺少完整的逐次运行历史，因此补货全区间覆盖不完整。未以 workflow success、HTTP 200、idle 或“零缺口/零入队”替代业务成功。
- 已读取 state、main 最新 `operations/replenishment` 证据目录、[operations/cloud-operations.md](https://github.com/Sailin09/Store-Promotion/blob/main/operations/cloud-operations.md)、Issue #2 全部 **208 条评论**、发布/补货/Verify 工作流及实际 job 日志。Issue #2 中此前没有 2026-11-29 标记；本次同日 marker 原先不存在，未重复评论。
- 发布复核 Issue 按标题搜索后找到 [Issue #3：Pinterest 2026-10-23 21:35 发布复核](https://github.com/Sailin09/Store-Promotion/issues/3)，仍为 open、无评论；未发现当期新复核 Issue。
- 区间证据目录中可见的 cloud-run 文件为 [cloud-run-20261128-051754.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-run-20261128-051754.json)；没有区间新增的 `batch-*.json` 或 `verification-*.json`。最新 batch 仍是 11 月 22 日的 [batch-20261122-051903.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/batch-20261122-051903.json)。
- 最新发布快照来源为 Issue #2 当前云端报告；相关后续核对评论：[7249185621](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7249185621)、[7249192928](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7249192928)。

## 二、Pinterest 实际发布

### 2.1 五账号区间汇总

| 账号 | Handle | 本区间真实新增 Pin | 截止后快照时待发布 |
|---|---|---:|---:|
| P1 | icyndizhang | **3** | 33 |
| P2 | sailing_981 | **0** | 0 |
| P3 | mydecorshop | **2** | 2 |
| P4 | cindyzhang62 | **0** | 0 |
| P5 | ivy5205 | **0** | 0 |
| **合计** | 5 个账号 | **5** | **35** |

“待发布”是 02:03:42Z 快照时点值，不是区间新增数。五账号的累计历史数、Issue 中的累计“实际新增”数均未用作本区间基线；本表只按唯一 Pin ID 和真实发布时间计算。

### 2.2 本区间全部可核实 Pin

| 账号 | 店铺 | Etsy 商品 | Pin | published_at（UTC） | 北京时间 |
|---|---|---|---|---|---|
| P1 / icyndizhang | beou | [4513492864](https://www.etsy.com/listing/4513492864) | [801218590010061169](https://www.pinterest.com/pin/801218590010061169/) | 2026-11-28T02:05:02.19616+00:00 | 2026-11-28 10:05:02.196160 |
| P1 / icyndizhang | TunaMunStudio | [4532871582](https://www.etsy.com/listing/4532871582) | [801218590010067490](https://www.pinterest.com/pin/801218590010067490/) | 2026-11-28T13:00:05.521551+00:00 | 2026-11-28 21:00:05.521551 |
| P1 / icyndizhang | Chtte | [4577559034](https://www.etsy.com/listing/4577559034) | [801218590010075794](https://www.pinterest.com/pin/801218590010075794/) | 2026-11-29T00:00:05.534343+00:00 | 2026-11-29 08:00:05.534343 |
| P3 / mydecorshop | CellaHo | [4362240382](https://www.etsy.com/listing/4362240382) | [499618152434483997](https://www.pinterest.com/pin/499618152434483997/) | 2026-11-28T13:05:03.62465+00:00 | 2026-11-28 21:05:03.624650 |
| P3 / mydecorshop | LoomGoStudio | [4442565893](https://www.etsy.com/listing/4442565893) | [499618152434487476](https://www.pinterest.com/pin/499618152434487476/) | 2026-11-29T00:10:03.2347+00:00 | 2026-11-29 08:10:03.234700 |

P2、P4、P5 在该完整 Pin 历史快照中没有落入本区间的 published_at，故区间值为**已确认 0**，不是“未确认”。

### 2.3 未发布、失败与待处理

- 截止后快照时 P1 有 **33** 条待发布、P3 有 **2** 条待发布；P2/P4/P5 为 0。现有证据没有给出这 35 条逐条的失败原因或可归因的失败 Pin ID，因此原因标为**未确认**，不把待发布数说成发布失败数。
- 区间内 GitHub Pinterest publisher 的四次实际 job 日志均未发布新 Pin：
  - [run 46099381542](https://github.com/Sailin09/Store-Promotion/actions/runs/46099381542)，job 140838106341：`status=idle`，`published=0`。
  - [run 46141679317](https://github.com/Sailin09/Store-Promotion/actions/runs/46141679317)，job 140968774421：`status=idle`、`outside_publish_window`，`published=0`。
  - [run 46184655076](https://github.com/Sailin09/Store-Promotion/actions/runs/46184655076)，job 141101733039：`status=idle`、`outside_publish_window`，`published=0`。
  - [run 46210559180](https://github.com/Sailin09/Store-Promotion/actions/runs/46210559180)，job 141183088767：`status=idle`，`published=0`。
- 上述 Actions job 的 workflow conclusion 为 success，但业务输出是 idle/0 published，**不计为发布成功**。本区间 5 条 Pin 来自真实发布历史记录，而不是这些 GitHub publisher job。
- Issue #2 的 scheduler 近期样本出现 `2026-11-29T02:00:00.095581Z` 的 HTTP pending 记录；它比逻辑截止晚 0.095581 秒，**不计入本区间**。该样本不是完整 24 小时 scheduler 日志，因此无法据此断言整个区间不存在其他失败尝试。

## 三、补货素材与入队核验

### 3.1 本区间新增素材

<badge color="warning">0 条有完整入库证据</badge>

本区间没有可核实的新 batch、首次插入或幂等重跑记录。按用户要求的字段逐项核对结果：

| shop | Etsy listing | account / handle | Board 名称 / ID | queue_id | queue_status | snapshot_matches | 来源 / 实际视觉核验 | 首次 inserted | 幂等重跑 inserted |
|---|---|---|---|---|---|---|---|---:|---:|
| 无已确认新增项 | — | — | — | — | **not_run / 未确认** | 未确认 | 最新自动化运行未打开 Etsy 商品详情、未做卖家核验、未查看主图截图；没有视觉核验时间或证据 | **not_run** | **not_run** |

- 区间 cloud-run [05:17:54Z 记录](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/cloud-run-20261128-051754.json)显示 Verify attempt 28 / job 140875659851 成功，库存当时为 39/96、缺口 57；`discovery.status=blocked_before_storefront_request`，`candidates_observed=0`、`visual_verified=0`，没有创建 batch。
- Etsy 云端补货 automation 最近一次可读结果：run `920d7ba6-4edc-832a-87bd-254448366b03`，计划 2026-11-28T23:15:00Z，实际 23:12:48Z 开始、23:15:28Z 完成。结果说明当前运行上下文只有 Browser.list_tabs / get_tab_context，没有 CDP 导航、点击和截图能力；浏览器上下文不可用，因此没有请求 Etsy、没有候选、没有商品详情/卖家/Add to cart/主图核验，也没有 batch、首次插入或幂等重跑。该次结果明确为 `not_run`，不是 `inserted=0` 的幂等验证成功。
- 由于 automation peek 只返回最近一次运行，且本区间没有完整的 cloud-run 序列，**全区间补货候选发现覆盖不完整**。当前可确认新增素材为 0；不能把缺失的运行历史解释成所有计划轮次都已成功检查。
- 11 月 22 日的历史 batch 不计入本区间：最近一次成功的 [Replenish verified stock run 44988950045](https://github.com/Sailin09/Store-Promotion/actions/runs/44988950045)，job 137105705490，首次插入 5 条、failed 0、pending 5；同一 job 随后的幂等重跑输出 `no_new_verified_material`、`inserted=0`。这是历史成功证据，不是本区间新增。
- 首次缺口跟进文件 [first-deficit-followup.json](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/first-deficit-followup.json) 状态仍为 **completed**：历史 first_inserted=2、retry_inserted=0、remaining_deficit=0（完成时间 2026-10-23T13:52:56.578Z）。本次没有重置或改动该状态。
- 最新自动补货 workflow-run [45929967457](https://github.com/Sailin09/Store-Promotion/actions/runs/45929967457) 于 11 月 27 日 skipped，发生在本区间开始前；对应部署 job 的日志显示 Supabase CLI 要求非交互确认 `--yes`，并明确 `Nothing was changed`。本区间没有新的 Replenish verified stock workflow 执行。
- 补货 automation `6adb18502ca08191b0b05f436915aee4` 当前仍 **enabled**；最近运行完成时间 2026-11-28T23:15:28Z，下一次计划时间 2026-11-29T05:15:00Z。其配置未修改。

### 3.2 截止后事件（不计入本区间）

- [Capture Etsy stock evidence run 46213948113](https://github.com/Sailin09/Store-Promotion/actions/runs/46213948113)，02:02:55Z 开始、02:03:18Z 结束，job 141193631736；Etsy 请求返回 **HTTP 403**，停止原因为 403，`retry_not_before=2026-11-30T02:03:14.840Z`。artifact [15291485006](https://github.com/Sailin09/Store-Promotion/actions/runs/46213948113/artifacts/15291485006) 已保存。该事件发生在截止后，不计为区间补货失败/新增。
- 没有从该失败推断出新素材、queue_id 或 snapshot_matches；也没有在本次日报中重试 Etsy。

## 四、当前素材库存与缺口（只读快照）

### 4.1 数据库计数

<text color="secondary" size="sm">数据时间：2026-11-29T02:05:58.2626165Z；当前库存路线输出：02:05:58.9858549Z–02:05:58.9984838Z。均为截止后快照。</text>

| 指标 | 当前值 |
|---|---:|
| 店铺 / 已分类店铺 | 30 / 30 |
| products | 584 |
| Pinterest content_variants | 584 |
| Facebook content_variants | 584 |
| draft_queue | 246 |
| active shop-account mappings | 32 |
| Pinterest accounts | 5 |
| Pinterest routed queue | 584 |
| 有效补货路线 | 32 |
| 唯一 known Etsy listing ID | 584 |

### 4.2 按账号汇总（每条路线 target=3）

| 账号 | 可用库存 | 目标库存 | 缺口 |
|---|---:|---:|---:|
| P1 / icyndizhang | 32 | 54 | 22 |
| P2 / sailing_981 | 0 | 18 | 18 |
| P3 / mydecorshop | 2 | 9 | 7 |
| P4 / cindyzhang62 | 0 | 9 | 9 |
| P5 / ivy5205 | 0 | 6 | 6 |
| **总计** | **34** | **96** | **62** |

路线分布：**13 条零库存、10 条有 1 条、3 条有 2 条、6 条达到 3 条目标**。当前 34/96 是库存快照，不是本区间新增补货数量。与 11 月 28 日 23:13Z automation 结果的 37/96 相比，当前可用数少 3；现有证据不足以归因原因。

### 4.3 32 条路线明细

| 账号 / handle | 店铺 | Board ID | 可用 / target | 缺口 |
|---|---|---|---:|---:|
| P1 / icyndizhang | AmyHomeCrafts | 801218658646993070 | 2 / 3 | 1 |
| P1 / icyndizhang | beou | 801218658646993070 | 2 / 3 | 1 |
| P1 / icyndizhang | ChicDecorHK | 801218658646993070 | 3 / 3 | 0 |
| P1 / icyndizhang | Chtte | 801218658646993070 | 0 / 3 | 3 |
| P1 / icyndizhang | CustomCurtainsStudio | 801218658646993070 | 3 / 3 | 0 |
| P1 / icyndizhang | DanyHomeDesign | 801218658646993070 | 3 / 3 | 0 |
| P1 / icyndizhang | FrenchStyleDecor | 801218658646993070 | 3 / 3 | 0 |
| P1 / icyndizhang | GavinHome | 801218658646993070 | 1 / 3 | 2 |
| P1 / icyndizhang | HeyDream | 801218658646993070 | 1 / 3 | 2 |
| P1 / icyndizhang | KorusStore | 801218658646993070 | 2 / 3 | 1 |
| P1 / icyndizhang | MiraKiuStudio | 801218658646993070 | 1 / 3 | 2 |
| P1 / icyndizhang | NiceCraftStudioHK | 801218658646993070 | 3 / 3 | 0 |
| P1 / icyndizhang | Parkermo | 801218658646993070 | 1 / 3 | 2 |
| P1 / icyndizhang | ShirieHomeShow | 801218658646993070 | 1 / 3 | 2 |
| P1 / icyndizhang | SobiaStudio | 801218658646993070 | 1 / 3 | 2 |
| P1 / icyndizhang | StellaGoodsGifts | 801218658646993070 | 1 / 3 | 2 |
| P1 / icyndizhang | TunaMunStudio | 801218658646993070 | 1 / 3 | 2 |
| P1 / icyndizhang | WOGOL | 801218658646993070 | 3 / 3 | 0 |
| P2 / sailing_981 | Adamideal | 863494997243989843 | 0 / 3 | 3 |
| P2 / sailing_981 | HibiChStudio | 863494997243989843 | 0 / 3 | 3 |
| P2 / sailing_981 | KoltCraftStudio | 863494997243989843 | 0 / 3 | 3 |
| P2 / sailing_981 | LambertHouse | 863494997243989843 | 0 / 3 | 3 |
| P2 / sailing_981 | MiawoodStudio | 863494997243989843 | 0 / 3 | 3 |
| P2 / sailing_981 | WoodHomeLiang | 863494997243989843 | 0 / 3 | 3 |
| P3 / mydecorshop | CellaHo | 499618221101238533 | 1 / 3 | 2 |
| P3 / mydecorshop | Chtte | 499618221101215211 | 0 / 3 | 3 |
| P3 / mydecorshop | LoomGoStudio | 499618221101238533 | 1 / 3 | 2 |
| P4 / cindyzhang62 | ChicDecorHK | 675399344058025061 | 0 / 3 | 3 |
| P4 / cindyzhang62 | PearlsTreasuresArt | 675399344058025061 | 0 / 3 | 3 |
| P4 / cindyzhang62 | QuGifts | 675399344056772225 | 0 / 3 | 3 |
| P5 / ivy5205 | NinaJiaStudio | 713820678377803445 | 0 / 3 | 3 |
| P5 / ivy5205 | NngGoods | 713820678377803412 | 0 / 3 | 3 |
| **总计** | **32 条路线** | — | **34 / 96** | **62** |

## 五、发布/补货工作流、已修复与未解决事项

### 5.1 Cloud promotion operations

- [run 46153476600](https://github.com/Sailin09/Store-Promotion/actions/runs/46153476600)，job 141005079799，14:12:40Z 启动：workflow success，实际报告输出 `mode=stock`、`deficit=59`。
- [run 46190569482](https://github.com/Sailin09/Store-Promotion/actions/runs/46190569482)，job 141120272289，21:14:33Z 启动：workflow failure，实际日志为 `Cloud report failed; inspect workflow steps`，退出码 1；artifact [15280684179](https://github.com/Sailin09/Store-Promotion/actions/runs/46190569482/artifacts/15280684179) 已保留。日志未给出更具体根因，故根因**未确认**。
- [run 46198409256](https://github.com/Sailin09/Store-Promotion/actions/runs/46198409256)，job 141144888472，22:47:34Z 启动：后续 workflow success，报告输出 `mode=stock`、`deficit=59`。这表示云端报告任务恢复，不等于发布了新 Pin，也不改变本次 target=3 的最新 SQL 库存快照。
- 截止后 [run 46213964153](https://github.com/Sailin09/Store-Promotion/actions/runs/46213964153) 于 02:03:07Z–02:03:54Z 成功，Issue #2 快照时间为 02:03:42.13273Z。它属于截止后报告事件，不计入区间。

### 5.2 已修复与未解决

- **已保持完成：**首次缺口跟进仍为 completed；历史 P3 2026-11-13 的 503 尝试已在 [Issue #2 评论 7208678853](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7208678853) 中核对为实际已发布并补记，未重发。
- **未解决：**本区间 21:14Z Cloud report 一次失败，后续恢复成功，但失败根因仍未确认。
- **未解决：**Etsy 来源访问能力仍受限制。最近 automation 结果无法取得可用 CDP 导航/点击/截图上下文；截止后独立 capture workflow 又遇 HTTP 403，冷却时间延至 2026-11-30T02:03:14.840Z。
- **未解决：**32 条路线仍有 62 条目标缺口；其中 P2、P4、P5 为全零库存。由于本区间没有新素材经视觉核验和入库，不能把任何候选计入库存。
- **未解决：**自动 Replenish workflow 的部署前置仍有非交互确认问题；11 月 27 日 skipped 的 workflow-run 发生在本区间之前，本次没有部署或修复它。
- **未确认：**scheduler 全区间失败/待处理历史与补货 automation 每一轮历史均未完整暴露；本报告只列有证据的 Pin、job 和快照，不推断缺失部分。

## 六、本次操作边界与报告归档

- 本次只读核验并重跑了 Verify Supabase Data；**没有触发发布、补货、入队、重试 Etsy、修复、重置历史或更改发布/补货/跟进任务**。
- Supabase 云端发布流程、每 6 小时 Etsy 云端补货 automation、首次缺口跟进状态和既有修复安排均保持原样；本地日报 ID10 未触碰。
- 全程使用 GitHub/云端自动化证据；没有依赖用户电脑、桌面会话、本地路径、Codex 进程或 heartbeat，也没有要求配置 OpenAI/Etsy API key。
- 本日报 Markdown：[`operations/replenishment/daily-report-2026-11-29.md`](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/daily-report-2026-11-29.md)；配套 JSON 证据：[`operations/replenishment/daily-report-2026-11-29.json`](https://github.com/Sailin09/Store-Promotion/blob/main/operations/replenishment/daily-report-2026-11-29.json)。
- 本文同文发布到 [Issue #2](https://github.com/Sailin09/Store-Promotion/issues/2)；状态文件仅在日报评论和两份报告文件成功保存、读回后推进逻辑截止。

