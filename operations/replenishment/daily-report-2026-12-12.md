# 执行日报 2026-12-12
<!-- store-promotion-daily:2026-12-12 -->

**逻辑截止：** 2026-12-12 10:00:00 Asia/Shanghai（2026-12-12T02:00:00Z）  
**统计区间：** [2026-12-06T02:00:00Z，2026-12-12T02:00:00Z)  
**上次成功截止：** 2026-12-06T02:00:00Z。12 月 8–11 日日报均未满足完整覆盖条件，故不推进截止；本次仍沿用该起点。  
**实际核验完成：** 2026-12-12T02:03:24Z（北京时间 10:03:24），较逻辑截止延迟约 3分24秒。  
**数据时间：** Verify Supabase Data 第 3 次运行的数据库读取约 02:03:20–02:03:23Z；发布/队列明细在 02:03:22Z 输出，replenishment_plan 在 02:03:23Z 输出。截止后事件另行排除。

## 1. 证据与覆盖范围

- 已确认仓库 `Sailin09/Store-Promotion` 可读写，默认分支 main。此次读取时 main HEAD 为 `f863a111c644f516ddd65269c3f77e280dbb317f`。
- 已读取 `operations/replenishment/cloud-daily-report-state.json`、`operations/replenishment/first-deficit-followup.json`、`operations/cloud-operations.md`、Issue #2 全部 290 条评论，以及按标题搜索到的发布复核 Issue。
- 当日发布/库存快照：[Cloud promotion operations run 48916512415](https://github.com/Sailin09/Store-Promotion/actions/runs/48916512415)，cloud job 150444954098。它是 stock 模式，报告库存缺口 78（7 条安全库存口径），不作为本报告 target=3 的缺口。
- 经授权重跑只读 Verify Supabase Data：[run 48461628342](https://github.com/Sailin09/Store-Promotion/actions/runs/48461628342)，第 3 次 attempt，job 150445515091；job 完成 success。实际数据库 SQL 输出包括 Pinterest 发布/队列记录及 32 条 replenishment_plan 路线。该核验只读，无业务写入。
- 12 月 11 日三批补货工作流：[第一批 run 48696235298](https://github.com/Sailin09/Store-Promotion/actions/runs/48696235298)、[第二批 run 48696725706](https://github.com/Sailin09/Store-Promotion/actions/runs/48696725706)、[第三批 run 48697123978](https://github.com/Sailin09/Store-Promotion/actions/runs/48697123978)；对应补货 job 分别为 149684184457、149685886575、149687249077。Issue #2 的当日 Ops 回执为 [comment 7607543897](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7607543897)。
- 覆盖限制：仓库 replenishment 证据目录中的 batch/cloud-run/verification 归档并未覆盖 12 月 6–12 日每个 6 小时周期；12 月 11 日三批有实际 job 与 Ops 汇总回执，但日志展示大量 reserve_item 快照，未提供每一条新增素材完整的 listing_id、queue_id、Board、视觉来源及幂等回读组合。故补货区间的完整逐素材清单、全部未入库候选及全部失败/重复总数仍标为**未确认/覆盖不完整**。不得把工作流 success 或 HTTP 200 idle 当业务成功。
- Pin 方面，Verify 日志逐条输出有 history_pin_id、history_url、published_at、queue_status=published、snapshot_matches=true 的记录；本区间按 published_at 过滤并按唯一 Pin ID 去重，共确认 48 条。此前 12 月 11 日日报的 39 条在本次日志中再次出现，已按 Pin ID 去重，未重复累计。

## 2. Pinterest 区间真实新增 Pin

| 账号 | handle | 区间新增 Pin |
|---|---|---:|
| P1 | icyndizhang | 18 |
| P2 | sailing_981 | 14 |
| P3 | mydecorshop | 9 |
| P4 | cindyzhang62 | 2 |
| P5 | ivy5205 | 5 |
| **合计** | | **48** |

以下为全部可核实的区间 Pin。时间为真实 `published_at`（UTC）；Etsy 链接以 listing_id 构造的规范 listing 地址。

| 账号 | 店铺 | Etsy listing | Pinterest Pin | published_at (UTC) |
|---|---|---|---|---|
| P1 icyndizhang | DanyHomeDesign | [1850549017](https://www.etsy.com/listing/1850549017) | [801218590010198813](https://www.pinterest.com/pin/801218590010198813/) | 2026-12-06 02:05:02 |
| P1 icyndizhang | WOGOL | [4334264915](https://www.etsy.com/listing/4334264915) | [801218590010205207](https://www.pinterest.com/pin/801218590010205207/) | 2026-12-06 13:00:04 |
| P1 icyndizhang | beou | [4513969343](https://www.etsy.com/listing/4513969343) | [801218590010215317](https://www.pinterest.com/pin/801218590010215317/) | 2026-12-07 00:00:05 |
| P1 icyndizhang | CustomCurtainsStudio | [4318913374](https://www.etsy.com/listing/4318913374) | [801218590010216639](https://www.pinterest.com/pin/801218590010216639/) | 2026-12-07 02:05:03 |
| P1 icyndizhang | ChicDecorHK | [4450232183](https://www.etsy.com/listing/4450232183) | [801218590010223780](https://www.pinterest.com/pin/801218590010223780/) | 2026-12-07 13:00:04 |
| P1 icyndizhang | DanyHomeDesign | [4363667019](https://www.etsy.com/listing/4363667019) | [801218590010232567](https://www.pinterest.com/pin/801218590010232567/) | 2026-12-08 00:00:04 |
| P1 icyndizhang | FrenchStyleDecor | [4586862091](https://www.etsy.com/listing/4586862091) | [801218590010233567](https://www.pinterest.com/pin/801218590010233567/) | 2026-12-08 02:05:03 |
| P1 icyndizhang | GavinHome | [1310230212](https://www.etsy.com/listing/1310230212) | [801218590010240141](https://www.pinterest.com/pin/801218590010240141/) | 2026-12-08 13:00:04 |
| P1 icyndizhang | HeyDream | [4453137591](https://www.etsy.com/listing/4453137591) | [801218590010249132](https://www.pinterest.com/pin/801218590010249132/) | 2026-12-09 00:00:06 |
| P1 icyndizhang | KorusStore | [4405714144](https://www.etsy.com/listing/4405714144) | [801218590010250416](https://www.pinterest.com/pin/801218590010250416/) | 2026-12-09 02:05:02 |
| P1 icyndizhang | FrenchStyleDecor | [1884132251](https://www.etsy.com/listing/1884132251) | [801218590010258242](https://www.pinterest.com/pin/801218590010258242/) | 2026-12-09 13:00:03 |
| P1 icyndizhang | StellaGoodsGifts | [4623827652](https://www.etsy.com/listing/4623827652) | [801218590010266708](https://www.pinterest.com/pin/801218590010266708/) | 2026-12-10 00:00:06 |
| P1 icyndizhang | AmyHomeCrafts | [1626274567](https://www.etsy.com/listing/1626274567) | [801218590010268193](https://www.pinterest.com/pin/801218590010268193/) | 2026-12-10 02:05:03 |
| P1 icyndizhang | beou | [1715619229](https://www.etsy.com/listing/1715619229) | [801218590010275424](https://www.pinterest.com/pin/801218590010275424/) | 2026-12-10 13:00:06 |
| P1 icyndizhang | CustomCurtainsStudio | [1807817608](https://www.etsy.com/listing/1807817608) | [801218590010284033](https://www.pinterest.com/pin/801218590010284033/) | 2026-12-11 00:00:05 |
| P1 icyndizhang | MiraKiuStudio | [4535990462](https://www.etsy.com/listing/4535990462) | [801218590010285473](https://www.pinterest.com/pin/801218590010285473/) | 2026-12-11 02:05:03 |
| P1 icyndizhang | NiceCraftStudioHK | [4344921555](https://www.etsy.com/listing/4344921555) | [801218590010291787](https://www.pinterest.com/pin/801218590010291787/) | 2026-12-11 13:00:06 |
| P1 icyndizhang | Parkermo | [4402753744](https://www.etsy.com/listing/4402753744) | [801218590010300372](https://www.pinterest.com/pin/801218590010300372/) | 2026-12-12 00:00:04 |
| P2 sailing_981 | Adamideal | [4523335419](https://www.etsy.com/listing/4523335419) | [863494928599964570](https://www.pinterest.com/pin/863494928599964570/) | 2026-12-07 13:10:02 |
| P2 sailing_981 | KoltCraftStudio | [1769969804](https://www.etsy.com/listing/1769969804) | [863494928599972409](https://www.pinterest.com/pin/863494928599972409/) | 2026-12-08 00:05:03 |
| P2 sailing_981 | LambertHouse | [1801591171](https://www.etsy.com/listing/1801591171) | [863494928599973520](https://www.pinterest.com/pin/863494928599973520/) | 2026-12-08 02:10:03 |
| P2 sailing_981 | WoodHomeLiang | [1748111783](https://www.etsy.com/listing/1748111783) | [863494928599979363](https://www.pinterest.com/pin/863494928599979363/) | 2026-12-08 13:05:03 |
| P2 sailing_981 | HibiChStudio | [4559684799](https://www.etsy.com/listing/4559684799) | [863494928599987986](https://www.pinterest.com/pin/863494928599987986/) | 2026-12-09 00:05:02 |
| P2 sailing_981 | KoltCraftStudio | [1850901097](https://www.etsy.com/listing/1850901097) | [863494928599989225](https://www.pinterest.com/pin/863494928599989225/) | 2026-12-09 02:10:04 |
| P2 sailing_981 | LambertHouse | [4314277398](https://www.etsy.com/listing/4314277398) | [863494928599995612](https://www.pinterest.com/pin/863494928599995612/) | 2026-12-09 13:05:04 |
| P2 sailing_981 | WoodHomeLiang | [1783435085](https://www.etsy.com/listing/1783435085) | [863494928600003670](https://www.pinterest.com/pin/863494928600003670/) | 2026-12-10 00:05:03 |
| P2 sailing_981 | Adamideal | [4540300724](https://www.etsy.com/listing/4540300724) | [863494928600004795](https://www.pinterest.com/pin/863494928600004795/) | 2026-12-10 02:10:04 |
| P2 sailing_981 | KoltCraftStudio | [1841077245](https://www.etsy.com/listing/1841077245) | [863494928600010161](https://www.pinterest.com/pin/863494928600010161/) | 2026-12-10 13:05:04 |
| P2 sailing_981 | LambertHouse | [1803034985](https://www.etsy.com/listing/1803034985) | [863494928600018210](https://www.pinterest.com/pin/863494928600018210/) | 2026-12-11 00:05:04 |
| P2 sailing_981 | WoodHomeLiang | [1716258179](https://www.etsy.com/listing/1716258179) | [863494928600019743](https://www.pinterest.com/pin/863494928600019743/) | 2026-12-11 02:10:03 |
| P2 sailing_981 | MiawoodStudio | [4533849182](https://www.etsy.com/listing/4533849182) | [863494928600025620](https://www.pinterest.com/pin/863494928600025620/) | 2026-12-11 13:05:04 |
| P2 sailing_981 | KoltCraftStudio | [1827475228](https://www.etsy.com/listing/1827475228) | [863494928600032922](https://www.pinterest.com/pin/863494928600032922/) | 2026-12-12 00:05:03 |
| P3 mydecorshop | CellaHo | [4540684453](https://www.etsy.com/listing/4540684453) | [499618152434545516](https://www.pinterest.com/pin/499618152434545516/) | 2026-12-07 13:15:03 |
| P3 mydecorshop | CellaHo | [4540725659](https://www.etsy.com/listing/4540725659) | [499618152434551199](https://www.pinterest.com/pin/499618152434551199/) | 2026-12-08 13:20:05 |
| P3 mydecorshop | LoomGoStudio | [4572996375](https://www.etsy.com/listing/4572996375) | [499618152434554488](https://www.pinterest.com/pin/499618152434554488/) | 2026-12-09 00:10:03 |
| P3 mydecorshop | CellaHo | [4540718199](https://www.etsy.com/listing/4540718199) | [499618152434557432](https://www.pinterest.com/pin/499618152434557432/) | 2026-12-09 13:25:04 |
| P3 mydecorshop | LoomGoStudio | [4363950178](https://www.etsy.com/listing/4363950178) | [499618152434561234](https://www.pinterest.com/pin/499618152434561234/) | 2026-12-10 00:15:05 |
| P3 mydecorshop | CellaHo | [4487254031](https://www.etsy.com/listing/4487254031) | [499618152434564255](https://www.pinterest.com/pin/499618152434564255/) | 2026-12-10 13:30:03 |
| P3 mydecorshop | LoomGoStudio | [4390457392](https://www.etsy.com/listing/4390457392) | [499618152434567399](https://www.pinterest.com/pin/499618152434567399/) | 2026-12-11 00:20:04 |
| P3 mydecorshop | CellaHo | [4478444494](https://www.etsy.com/listing/4478444494) | [499618152434569707](https://www.pinterest.com/pin/499618152434569707/) | 2026-12-11 13:35:05 |
| P3 mydecorshop | LoomGoStudio | [4416527655](https://www.etsy.com/listing/4416527655) | [499618152434572891](https://www.pinterest.com/pin/499618152434572891/) | 2026-12-12 00:25:04 |
| P4 cindyzhang62 | QuGifts | [4399009375](https://www.etsy.com/listing/4399009375) | [675399275415295371](https://www.pinterest.com/pin/675399275415295371/) | 2026-12-08 13:15:03 |
| P4 cindyzhang62 | QuGifts | [4535556837](https://www.etsy.com/listing/4535556837) | [675399275415312983](https://www.pinterest.com/pin/675399275415312983/) | 2026-12-09 13:20:03 |
| P5 ivy5205 | NngGoods | [4626809322](https://www.etsy.com/listing/4626809322) | [713820609738362546](https://www.pinterest.com/pin/713820609738362546/) | 2026-12-07 13:05:05 |
| P5 ivy5205 | NngGoods | [4626799413](https://www.etsy.com/listing/4626799413) | [713820609738380938](https://www.pinterest.com/pin/713820609738380938/) | 2026-12-08 13:10:03 |
| P5 ivy5205 | NngGoods | [4626797517](https://www.etsy.com/listing/4626797517) | [713820609738398974](https://www.pinterest.com/pin/713820609738398974/) | 2026-12-09 13:15:04 |
| P5 ivy5205 | NngGoods | [4626813806](https://www.etsy.com/listing/4626813806) | [713820609738416955](https://www.pinterest.com/pin/713820609738416955/) | 2026-12-10 13:20:05 |
| P5 ivy5205 | NngGoods | [4626806398](https://www.etsy.com/listing/4626806398) | [713820609738432615](https://www.pinterest.com/pin/713820609738432615/) | 2026-12-11 13:25:02 |

**发布状态与待处理：**
- 48 条区间 Pin 的 history 与 Pin 链接匹配，均显示 published 且 snapshot_matches=true。
- 当前 Issue #2 快照（2026-12-12T02:01:49Z）显示待发布：P1 92、P2 40、P3 12、P4 0、P5 2；这些是核验时点积压数，不是区间新增数。
- P1 历史失败队列 `e023bf19-ea61-4064-9af8-c4fb6c8fc406` / listing 4438747143 / request_failed / paused 仍可在 Verify 日志中见到，发生于 2026-12-02，属于区间前历史失败，未重置。区间内未从所读 Pin 历史发现失败发布，但 scheduler/attempt 全量归档不完整，因此全区间失败尝试总数仍为未确认。

## 3. 区间补货素材、幂等与候选

### 可逐项完整核实的入库记录

| Shop | Etsy listing | Account / handle | Board | queue_id | queue_status | snapshot_matches | 来源与视觉核验 | 首次 inserted | 幂等重跑 |
|---|---|---|---|---|---|---|---|---:|---:|
| NngGoods | [4634941616](https://www.etsy.com/listing/4634941616) | P5 / ivy5205 | Furniture / 713820678377803412 | `a4d599ba-6eb4-489b-a870-2615d39050e8` | ready | true | Etsy listing_checked_at 2026-12-10T03:02:50Z；reviewed_at 03:05:12.325799Z；source_matches=true；Issue #2 回执记录原图 SHA-256 与本人公共图板核对。 | 1 | 0 |

- 该条首次入库：[run 48461512400](https://github.com/Sailin09/Store-Promotion/actions/runs/48461512400) / job 148862954371；job 日志 03:05:12Z 记录首次 inserted=1，随后幂等重跑 inserted=0；queue_id 回读为 ready 且 snapshot_matches=true。
- 12 月 11 日另有三批补货，Ops 回执确认分别入队 10、10、3 条，共 **23 条**，23 个 ready 队列、23 个匹配复核快照及 23 份 Facebook 草稿，三次幂等复查均新增 0。证据：[run 48696235298](https://github.com/Sailin09/Store-Promotion/actions/runs/48696235298)、[run 48696725706](https://github.com/Sailin09/Store-Promotion/actions/runs/48696725706)、[run 48697123978](https://github.com/Sailin09/Store-Promotion/actions/runs/48697123978)、[Ops 回执](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7607543897)。但可读日志没有提供这 23 条每一条的 Etsy listing_id 与 queue_id 一一对应表，不能满足逐项核验字段要求；故 23 条只作为**汇总层面确认**，不冒充完整逐项清单。
- 本区间可确认入队总数：汇总确认 23 + 逐项完整确认 1 = **24 条**。其中只有上述 NngGoods 4634941616 的 listing/queue/source/视觉回执/首次插入与零插入重跑链路在本次可读证据中完整。其余 23 条逐项 listing、queue_id、Board、视觉来源及各自首次插入时间未确认。
- 未入库候选：缺少覆盖所有 6 小时发现周期的完整 cloud-run/batch 归档，无法列出全部 Etsy listing；**未确认，不计入成功**。重复/失败素材事件总数同样未确认。不能把历史累计队列数计作本区间新增。

## 4. 当前库存与路线缺口（Verify 时点 2026-12-12T02:03:23Z）

以下为数据库 `replenishment_plan` 的 32 条路线，target=3。按每条路线正缺口求和，usable=146、target=96、路线缺口合计=19；7 条路线有缺口，25 条路线无缺口。

| Account / shop | usable | target | deficit |
|---|---:|---:|---:|
| P4 / ChicDecorHK | 0 | 3 | 3 |
| P1 / Chtte | 0 | 3 | 3 |
| P2 / NinaJiaStudio | 0 | 3 | 3 |
| P5 / NinaJiaStudio | 0 | 3 | 3 |
| P4 / PearlsTreasuresArt | 0 | 3 | 3 |
| P4 / QuGifts | 0 | 3 | 3 |
| P5 / NngGoods | 2 | 3 | 1 |
| P1 / Parkermo | 3 | 3 | 0 |
| P1 / DanyHomeDesign | 4 | 3 | 0 |
| P1 / KorusStore | 4 | 3 | 0 |
| P1 / MiraKiuStudio | 4 | 3 | 0 |
| P1 / StellaGoodsGifts | 4 | 3 | 0 |
| P1 / WOGOL | 4 | 3 | 0 |
| P1 / FrenchStyleDecor | 5 | 3 | 0 |
| P1 / AmyHomeCrafts | 6 | 3 | 0 |
| P1 / beou | 6 | 3 | 0 |
| P3 / CellaHo | 6 | 3 | 0 |
| P1 / CustomCurtainsStudio | 6 | 3 | 0 |
| P1 / GavinHome | 6 | 3 | 0 |
| P1 / HeyDream | 6 | 3 | 0 |
| P2 / KoltCraftStudio | 6 | 3 | 0 |
| P3 / LoomGoStudio | 6 | 3 | 0 |
| P2 / MiawoodStudio | 6 | 3 | 0 |
| P1 / NiceCraftStudioHK | 6 | 3 | 0 |
| P2 / Adamideal | 7 | 3 | 0 |
| P1 / ChicDecorHK | 7 | 3 | 0 |
| P2 / HibiChStudio | 7 | 3 | 0 |
| P2 / LambertHouse | 7 | 3 | 0 |
| P1 / ShirieHomeShow | 7 | 3 | 0 |
| P1 / SobiaStudio | 7 | 3 | 0 |
| P1 / TunaMunStudio | 7 | 3 | 0 |
| P2 / WoodHomeLiang | 7 | 3 | 0 |
| **合计** | **146** | **96** | **19** |

库存是当前核验时点快照，不是日报期间入库数。Issue #2 stock 模式报告的缺口 78 使用每路线 7 条安全库存口径，与本表 target=3 不同，不能混用。

## 5. 首次缺口跟进、修复与未解决事项

- `first-deficit-followup.json` 仍为 completed：2026-10-23 完成，first_inserted=2、retry_inserted=0、remaining_deficit=0；历史两条为 GavinHome/P1 listing 1588948144 与 MiawoodStudio/P2 listing 1876737077。此项为首次缺口闭环，不是本区间新增。
- 每 6 小时 Etsy 云端补货任务 ID `6adb18502ca08191b0b05f436915aee4` 维持原状态；Supabase 云端发布调度及既有修复安排未更改。
- 本次核验确认当前 target=3 路线缺口 19 条，集中在 P4 ChicDecorHK、P1 Chtte、P2/P5 NinaJiaStudio、P4 PearlsTreasuresArt、P4 QuGifts、P5 NngGoods。
- 已确认的逐项新素材为 NngGoods 4634941616；另有 23 条入队只具汇总级回执，仍缺逐项字段；全部未入库候选、其他 6 小时周期覆盖及重复/失败总数未解决。

## 6. 截止与执行边界

**本次日报不推进 last_successful_cutoff。** 虽然 48 条 Pin 与最新只读 Verify 已覆盖发布历史，且当前数据库库存计划已读取，但补货区间缺少所有周期的完整 batch/cloud-run/verification 归档及 23 条新增素材的逐项字段。state 继续保留 `last_successful_cutoff=2026-12-06T02:00:00Z`，后续日报续接同一逻辑区间。

本次只读取 GitHub 仓库、Issue 评论、Actions 实际 job 日志和 Supabase 数据；获授权重跑 Verify Supabase Data。没有触发发布、补货、入队、修复、重置历史或更改任何发布/补货/跟进任务；没有依赖用户电脑、桌面会话、本地路径、Codex 或 heartbeat，也没有要求配置 OpenAI/Etsy API key。
