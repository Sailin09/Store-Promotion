# 执行日报 2026-12-11
<!-- store-promotion-daily:2026-12-11 -->

**逻辑截止：** 2026-12-11 10:00:00 Asia/Shanghai（2026-12-11T02:00:00Z）  
**统计区间：** [2026-12-06T02:00:00Z，2026-12-11T02:00:00Z)  
**上次成功截止：** 2026-12-06T02:00:00Z。12 月 8、9、10 日日报虽已留存，但均未推进成功截止；本次沿用同一起点。  
**实际核验：** 2026-12-11T02:02:02.326Z（北京时间 10:02:02），延迟约 2分02秒。  
**数据库数据时间：** Verify Supabase Data 重跑于 02:01:47Z 启动，02:02:02Z 完成读取；Pin history 与 queue 检查日志时间覆盖至 02:02:00Z 左右。统计严格排除 published_at ≥ 02:00:00Z 的事件。

## 1. 证据与覆盖范围

- 仓库 main：`22bd23ac5ce9441595bd0faf35e6c93a10d69591`；已读取 `operations/cloud-operations.md`、`cloud-daily-report-state.json`、`first-deficit-followup.json`、Issue #2 全部 285 条评论、发布复核 Issue 标题搜索结果。
- 最新发布/库存云端快照 run [48694414450](https://github.com/Sailin09/Store-Promotion/actions/runs/48694414450)，job [149677960130](https://github.com/Sailin09/Store-Promotion/actions/runs/48694414450)；报告数据时间 2026-12-11T01:59:03.930Z，stock deficit=92（该报告按 7 条安全库存口径，不作为本报告 target=3 的缺口）。
- 经授权重跑只读 Verify Supabase Data：run [48461628342](https://github.com/Sailin09/Store-Promotion/actions/runs/48461628342)，job [149679332764](https://github.com/Sailin09/Store-Promotion/actions/runs/48461628342)，attempt 2，完成时间 02:02:02Z。日志直接读取数据库、Pinterest queue、scheduler health 和 replenishment_plan；未写业务数据。
- 补货实际 job：run [48461512400](https://github.com/Sailin09/Store-Promotion/actions/runs/48461512400)，job [148862954371](https://github.com/Sailin09/Store-Promotion/actions/runs/48461512400)。Issue #2 跟进评论 [7573570590](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7573570590)。
- Issue #2 最新发布明细快照 [7607117140](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7607117140)；晚间库存运行 [48694414450](https://github.com/Sailin09/Store-Promotion/actions/runs/48694414450)。
- 证据覆盖限制：仓库 replenishment 目录的 batch 文件最新到 2026-11-22，cloud-run 文件最新到 2026-12-03；12 月 10 日 03:04 有一笔补货 job 的完整 job log 与 Issue 评论，但 12 月 10 日其余 6 小时补货周期缺少可逐条核对的 batch/cloud-run/verification 文件。故补货区间总新增、全部失败候选与未入库候选**覆盖不完整/未确认**。Pin history 则由本次只读 Verify 日志核出区间内 39 个唯一 Pin ID；按真实 published_at 去重，不使用累计 62 条基线。

## 2. Pinterest 区间真实新增 Pin

本次 Verify 日志中按 published_at 过滤、以唯一 Pin ID 去重：**39 条**。全部 Pin 均有真实 Pin URL、店铺、Etsy listing ID 和发布时间。

| 账号 | 区间新增 |
|---|---:|
| P1 · icyndizhang | 15 |
| P2 · sailing_981 | 11 |
| P3 · mydecorshop | 7 |
| P4 · cindyzhang62 | 2 |
| P5 · ivy5205 | 4 |
| **合计** | **39** |

| 账号 | 店铺 | Etsy listing | Pinterest Pin | published_at |
|---|---|---|---|---|
| P1 icyndizhang | DanyHomeDesign | [1850549017](https://www.etsy.com/listing/1850549017) | [801218590010198813](https://www.pinterest.com/pin/801218590010198813/) | 2026-12-06 02:05:02.603363 UTC |
| P1 icyndizhang | WOGOL | [4334264915](https://www.etsy.com/listing/4334264915) | [801218590010205207](https://www.pinterest.com/pin/801218590010205207/) | 2026-12-06 13:00:04.449871 UTC |
| P1 icyndizhang | beou | [4513969343](https://www.etsy.com/listing/4513969343) | [801218590010215317](https://www.pinterest.com/pin/801218590010215317/) | 2026-12-07 00:00:05.427059 UTC |
| P1 icyndizhang | CustomCurtainsStudio | [4318913374](https://www.etsy.com/listing/4318913374) | [801218590010216639](https://www.pinterest.com/pin/801218590010216639/) | 2026-12-07 02:05:03.108312 UTC |
| P1 icyndizhang | ChicDecorHK | [4450232183](https://www.etsy.com/listing/4450232183) | [801218590010223780](https://www.pinterest.com/pin/801218590010223780/) | 2026-12-07 13:00:04.753883 UTC |
| P1 icyndizhang | DanyHomeDesign | [4363667019](https://www.etsy.com/listing/4363667019) | [801218590010232567](https://www.pinterest.com/pin/801218590010232567/) | 2026-12-08 00:00:04.721087 UTC |
| P1 icyndizhang | FrenchStyleDecor | [4586862091](https://www.etsy.com/listing/4586862091) | [801218590010233567](https://www.pinterest.com/pin/801218590010233567/) | 2026-12-08 02:05:03.013407 UTC |
| P1 icyndizhang | GavinHome | [1310230212](https://www.etsy.com/listing/1310230212) | [801218590010240141](https://www.pinterest.com/pin/801218590010240141/) | 2026-12-08 13:00:04.694725 UTC |
| P1 icyndizhang | HeyDream | [4453137591](https://www.etsy.com/listing/4453137591) | [801218590010249132](https://www.pinterest.com/pin/801218590010249132/) | 2026-12-09 00:00:06.009255 UTC |
| P1 icyndizhang | KorusStore | [4405714144](https://www.etsy.com/listing/4405714144) | [801218590010250416](https://www.pinterest.com/pin/801218590010250416/) | 2026-12-09 02:05:02.098768 UTC |
| P1 icyndizhang | FrenchStyleDecor | [1884132251](https://www.etsy.com/listing/1884132251) | [801218590010258242](https://www.pinterest.com/pin/801218590010258242/) | 2026-12-09 13:00:03.778549 UTC |
| P1 icyndizhang | StellaGoodsGifts | [4623827652](https://www.etsy.com/listing/4623827652) | [801218590010266708](https://www.pinterest.com/pin/801218590010266708/) | 2026-12-10 00:00:06.896828 UTC |
| P1 icyndizhang | AmyHomeCrafts | [1626274567](https://www.etsy.com/listing/1626274567) | [801218590010268193](https://www.pinterest.com/pin/801218590010268193/) | 2026-12-10 02:05:03.362637 UTC |
| P1 icyndizhang | beou | [1715619229](https://www.etsy.com/listing/1715619229) | [801218590010275424](https://www.pinterest.com/pin/801218590010275424/) | 2026-12-10 13:00:06.561937 UTC |
| P1 icyndizhang | CustomCurtainsStudio | [1807817608](https://www.etsy.com/listing/1807817608) | [801218590010284033](https://www.pinterest.com/pin/801218590010284033/) | 2026-12-11 00:00:05.647353 UTC |
| P2 sailing_981 | Adamideal | [4523335419](https://www.etsy.com/listing/4523335419) | [863494928599964570](https://www.pinterest.com/pin/863494928599964570/) | 2026-12-07 13:10:02.868466 UTC |
| P2 sailing_981 | KoltCraftStudio | [1769969804](https://www.etsy.com/listing/1769969804) | [863494928599972409](https://www.pinterest.com/pin/863494928599972409/) | 2026-12-08 00:05:03.760706 UTC |
| P2 sailing_981 | LambertHouse | [1801591171](https://www.etsy.com/listing/1801591171) | [863494928599973520](https://www.pinterest.com/pin/863494928599973520/) | 2026-12-08 02:10:03.071098 UTC |
| P2 sailing_981 | WoodHomeLiang | [1748111783](https://www.etsy.com/listing/1748111783) | [863494928599979363](https://www.pinterest.com/pin/863494928599979363/) | 2026-12-08 13:05:03.474777 UTC |
| P2 sailing_981 | HibiChStudio | [4559684799](https://www.etsy.com/listing/4559684799) | [863494928599987986](https://www.pinterest.com/pin/863494928599987986/) | 2026-12-09 00:05:02.853903 UTC |
| P2 sailing_981 | KoltCraftStudio | [1850901097](https://www.etsy.com/listing/1850901097) | [863494928599989225](https://www.pinterest.com/pin/863494928599989225/) | 2026-12-09 02:10:04.493562 UTC |
| P2 sailing_981 | LambertHouse | [4314277398](https://www.etsy.com/listing/4314277398) | [863494928599995612](https://www.pinterest.com/pin/863494928599995612/) | 2026-12-09 13:05:04.143251 UTC |
| P2 sailing_981 | WoodHomeLiang | [1783435085](https://www.etsy.com/listing/1783435085) | [863494928600003670](https://www.pinterest.com/pin/863494928600003670/) | 2026-12-10 00:05:03.813166 UTC |
| P2 sailing_981 | Adamideal | [4540300724](https://www.etsy.com/listing/4540300724) | [863494928600004795](https://www.pinterest.com/pin/863494928600004795/) | 2026-12-10 02:10:04.082232 UTC |
| P2 sailing_981 | KoltCraftStudio | [1841077245](https://www.etsy.com/listing/1841077245) | [863494928600010161](https://www.pinterest.com/pin/863494928600010161/) | 2026-12-10 13:05:04.290061 UTC |
| P2 sailing_981 | LambertHouse | [1803034985](https://www.etsy.com/listing/1803034985) | [863494928600018210](https://www.pinterest.com/pin/863494928600018210/) | 2026-12-11 00:05:04.271601 UTC |
| P3 mydecorshop | CellaHo | [4540684453](https://www.etsy.com/listing/4540684453) | [499618152434545516](https://www.pinterest.com/pin/499618152434545516/) | 2026-12-07 13:15:03.779715 UTC |
| P3 mydecorshop | CellaHo | [4540725659](https://www.etsy.com/listing/4540725659) | [499618152434551199](https://www.pinterest.com/pin/499618152434551199/) | 2026-12-08 13:20:05.008812 UTC |
| P3 mydecorshop | LoomGoStudio | [4572996375](https://www.etsy.com/listing/4572996375) | [499618152434554488](https://www.pinterest.com/pin/499618152434554488/) | 2026-12-09 00:10:03.363786 UTC |
| P3 mydecorshop | CellaHo | [4540718199](https://www.etsy.com/listing/4540718199) | [499618152434557432](https://www.pinterest.com/pin/499618152434557432/) | 2026-12-09 13:25:04.494952 UTC |
| P3 mydecorshop | LoomGoStudio | [4363950178](https://www.etsy.com/listing/4363950178) | [499618152434561234](https://www.pinterest.com/pin/499618152434561234/) | 2026-12-10 00:15:05.515606 UTC |
| P3 mydecorshop | CellaHo | [4487254031](https://www.etsy.com/listing/4487254031) | [499618152434564255](https://www.pinterest.com/pin/499618152434564255/) | 2026-12-10 13:30:03.318973 UTC |
| P3 mydecorshop | LoomGoStudio | [4390457392](https://www.etsy.com/listing/4390457392) | [499618152434567399](https://www.pinterest.com/pin/499618152434567399/) | 2026-12-11 00:20:04.990752 UTC |
| P4 cindyzhang62 | QuGifts | [4399009375](https://www.etsy.com/listing/4399009375) | [675399275415295371](https://www.pinterest.com/pin/675399275415295371/) | 2026-12-08 13:15:03.692443 UTC |
| P4 cindyzhang62 | QuGifts | [4535556837](https://www.etsy.com/listing/4535556837) | [675399275415312983](https://www.pinterest.com/pin/675399275415312983/) | 2026-12-09 13:20:03.215122 UTC |
| P5 ivy5205 | NngGoods | [4626809322](https://www.etsy.com/listing/4626809322) | [713820609738362546](https://www.pinterest.com/pin/713820609738362546/) | 2026-12-07 13:05:05.468527 UTC |
| P5 ivy5205 | NngGoods | [4626799413](https://www.etsy.com/listing/4626799413) | [713820609738380938](https://www.pinterest.com/pin/713820609738380938/) | 2026-12-08 13:10:03.574262 UTC |
| P5 ivy5205 | NngGoods | [4626797517](https://www.etsy.com/listing/4626797517) | [713820609738398974](https://www.pinterest.com/pin/713820609738398974/) | 2026-12-09 13:15:04.319886 UTC |
| P5 ivy5205 | NngGoods | [4626813806](https://www.etsy.com/listing/4626813806) | [713820609738416955](https://www.pinterest.com/pin/713820609738416955/) | 2026-12-10 13:20:05.008772 UTC |

**未发布/失败/待处理：**
- 本区间 39 条记录均为 queue_status=published，history_pin_id 与 Pin URL 对应，snapshot_matches=true。
- Verify queue 读取样本中状态计数：published 525、ready 132、paused 1；这是核验时点的队列状态样本，不是区间新增数。
- P1 历史失败尝试 `e023bf19-ea61-4064-9af8-c4fb6c8fc406`（request_failed）发生于 2026-12-02，区间前，不计入本区间失败。此次返回的区间 Pin 中未见失败项；因调度全区间日志并非完整归档，不将“未见”扩大为全区间失败数为 0。
- 最新 stock 快照与 Verify 日志中的 ready/published 不是所有待发布任务的逐账号失败审计；未完成尝试全量仍标未确认。

## 3. 区间新增补货素材与幂等验证

### 可确认新增入库

| Shop | Etsy listing | Account / handle | Board | queue_id | queue_status | snapshot_matches | 来源/核验 | 首次 inserted | 幂等重跑 |
|---|---|---|---|---|---|---|---|---:|---|
| NngGoods | [4634941616](https://www.etsy.com/listing/4634941616) | P5 / ivy5205 | Furniture / 713820678377803412 | `a4d599ba-6eb4-489b-a870-2615d39050e8` | ready | true | Etsy listing 来源；listing_checked_at 2026-12-10T03:02:50Z；reviewed_at 03:05:12.325799Z；source_matches=true。Issue #2 评论确认原图 SHA-256 与本人公共图板核对。 | 1 | 0 |

- 首次入库日志：run 48461512400 / job 148862954371，2026-12-10T03:05:12.527925Z，`input=1, inserted=1, skipped_existing=0`。
- 幂等重跑日志：同 job，2026-12-10T03:05:14.180784Z，`inserted=0`；持久化回读 queue_id 相同、status=ready、review_matches=true。
- Verify Supabase Data attempt 2 于 2026-12-11T02:01:59.759Z 再次读到该 queue_id、listing_id 4634941616、ready、snapshot_matches=true；replenishment_plan known_listing_ids 包含该 listing。
- 实际图片文件/原始 SHA-256 值未在当前可读日志正文展开，故不声称本次重新查看了原图像素；使用补货 job 与 Issue 评论中已记录的视觉/来源核验回执。

### 未入库候选、重复与失败

- 本区间可核实新增入库：1 条（唯一 queue_id 如上）。
- 其他未入库候选：缺少完整区间 discovery/cloud-run 证据，无法给出完整 listing 清单；**未确认，不计入成功**。
- 上述 NngGoods 条目无重复插入；实际幂等重跑 inserted=0。区间其他路线的重复/失败事件总数因 job 日志归档不全而未确认。
- 不能将 12 月 10 日前已存在的 132 条历史队列/素材累计量算成本区间新增。

## 4. 当前库存与路线缺口（核验时点 2026-12-11T02:02:02Z）

本节采用数据库 replenishment_plan 的 target=3/路线。32 条路线，usable 合计 132，target 合计 96；按路线分别求正缺口合计 **24**（不是用总量 132-96 的净额抵消路线缺口）。

| Account / shop | usable | target | deficit |
|---|---:|---:|---:|
| P4 / ChicDecorHK | 0 | 3 | 3 |
| P1 / Chtte | 0 | 3 | 3 |
| P2 / NinaJiaStudio | 0 | 3 | 3 |
| P5 / NinaJiaStudio | 0 | 3 | 3 |
| P4 / PearlsTreasuresArt | 0 | 3 | 3 |
| P4 / QuGifts | 0 | 3 | 3 |
| P1 / StellaGoodsGifts | 1 | 3 | 2 |
| P1 / KorusStore | 2 | 3 | 1 |
| P1 / MiraKiuStudio | 2 | 3 | 1 |
| P1 / Parkermo | 2 | 3 | 1 |
| P1 / WOGOL | 2 | 3 | 1 |
| P1 / DanyHomeDesign | 3 | 3 | 0 |
| P5 / NngGoods | 3 | 3 | 0 |
| P3 / CellaHo | 5 | 3 | 0 |
| P1 / FrenchStyleDecor | 5 | 3 | 0 |
| P2 / LambertHouse | 5 | 3 | 0 |
| P3 / LoomGoStudio | 5 | 3 | 0 |
| P2 / Adamideal | 6 | 3 | 0 |
| P1 / AmyHomeCrafts | 6 | 3 | 0 |
| P1 / beou | 6 | 3 | 0 |
| P1 / CustomCurtainsStudio | 6 | 3 | 0 |
| P1 / GavinHome | 6 | 3 | 0 |
| P1 / HeyDream | 6 | 3 | 0 |
| P2 / KoltCraftStudio | 6 | 3 | 0 |
| P2 / WoodHomeLiang | 6 | 3 | 0 |
| P1 / ChicDecorHK | 7 | 3 | 0 |
| P2 / HibiChStudio | 7 | 3 | 0 |
| P2 / MiawoodStudio | 7 | 3 | 0 |
| P1 / NiceCraftStudioHK | 7 | 3 | 0 |
| P1 / ShirieHomeShow | 7 | 3 | 0 |
| P1 / SobiaStudio | 7 | 3 | 0 |
| P1 / TunaMunStudio | 7 | 3 | 0 |

**合计：** usable 132；target 96；路线正缺口 24；有缺口路线 11 条；零缺口路线 21 条。该值为只读 Verify 时点值，不是日报区间入库数量。Issue #2 stock 报告的 deficit=92 使用 7 条安全库存目标，不与本节 target=3 混用。

## 5. 首次缺口跟进与未解决事项

- `first-deficit-followup.json` 状态仍为 completed：first_inserted=2、retry_inserted=0、remaining_deficit=0；完成于 2026-10-23T13:52:56.578Z。它是首次缺口的历史闭环，不代表本区间新增入库，也不覆盖当前 24 条路线缺口。
- 每 6 小时 Etsy 云端补货自动化 ID `6adb18502ca08191b0b05f436915aee4` 保持现有状态；Supabase 云端发布调度及已有修复安排未更改。
- 已确认修复：本区间 NngGoods 4634941616 首次入库 1、幂等重跑 0、持久化 ready。
- 未解决：11 条路线合计缺口 24；区间其他补货周期的 discovery、逐条候选、重复/失败与视觉核验明细缺失；P1 历史失败虽在区间前，仍留在历史记录中，未重置。

## 6. 截止与执行边界

**本次日报已完成读取与核验，但不推进 last_successful_cutoff。** 原因：Pin history 与本次只读 Verify 已覆盖本区间发布数据；补货目录的 batch/cloud-run 归档只到更早日期，无法证明 12 月 10 日至 11 日所有 6 小时补货周期均已完整核账。保留 interval_start=2026-12-06T02:00:00Z，后续日报继续复核该未结区间，不把本次报告误记为 coverage_complete。

本次仅读取 GitHub、Issue 评论、Actions 实际 job 日志和只读 Supabase 查询；获授权重跑 Verify Supabase Data。未触发发布、补货、入队、修复、重置历史或更改任何发布/补货/跟进任务；未使用用户电脑、桌面会话、本地路径、Codex 或 heartbeat，也未要求用户配置 OpenAI/Etsy API key。
