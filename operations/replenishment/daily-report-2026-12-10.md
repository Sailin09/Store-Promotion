# 执行日报 2026-12-10
<!-- store-promotion-daily:2026-12-10 -->

**逻辑截止：** 2026-12-10 10:00:00 Asia/Shanghai（2026-12-10T02:00:00Z）  
**统计区间：** [2026-12-06T02:00:00Z，2026-12-10T02:00:00Z)  
**上次成功截止：** 2026-12-06T02:00:00Z。12 月 8 日、9 日日报均已评论/保存但 coverage_complete=false、cutoff_advanced=false；本次继续同一起点，未把 pending report 当成功截止。  
**实际核验时间：** 2026-12-10 10:02:01 Asia/Shanghai（2026-12-10T02:02:01Z），晚于逻辑截止 2分01秒。  
**最新数据时间：** 2026-12-10T01:30:34.957958Z（北京时间 09:30:34.958），早于逻辑截止 29分25秒；因此末端 29分25秒未覆盖。延迟运行未改变原逻辑截止。

## 1. 证据与覆盖范围

- GitHub main 最新云端运行：run [48448864063](https://github.com/Sailin09/Store-Promotion/actions/runs/48448864063)，checkout SHA `24962217506476edb1eb32a8f07230ddceaa6d43`；cloud job `148819811026` 成功。该 job 实际执行 `scripts/cloud-publication-report.sql` 和 `scripts/cloud-report.mjs`，mode=stock，输出 deficit=84，并上传报告 artifact `16355553905`。这是云端库存/发布快照成功，不是专用 Verify Supabase Data 工作流，也不能单凭 workflow success 证明发布业务成功。
- artifact 报告 `report.md/report.json` 已下载并解析；五账号 `published_at`、Pin ID、店铺、listing_id 可按唯一 Pin 去重。最新快照覆盖至 01:30:34.958Z。
- 最新可识别的专用只读 Verify Supabase Data 仍为 run [47769710687](https://github.com/Sailin09/Store-Promotion/actions/runs/47769710687)，job `146463009368`，数据库数据时间 2026-12-07T07:11:21Z；其 `replenishment_plan` 为 32 条路线、usable 110、target 96、路线缺口 37。没有发现更晚的专用 Verify Supabase Data run/job 或新的可读 `replenishment_plan` 数据库日志。故专用 Verify 数据过旧；本日报另列 01:30:34Z 云端 stock 报告快照，不冒充专用 Verify。
- 已读取 `cloud-daily-report-state.json`、`first-deficit-followup.json`、`operations/cloud-operations.md`、Issue #2 正文及全部评论、12 月 8/9 日日报及 JSON、按标题搜索的发布复核 Issue。Issue #2 全部评论中没有 12 月 10 日唯一标记。
- 补货区间证据：12 月 7 日 Ops 主档 96 条 + NngGoods 5 条，见 run 47748762014 等批次及 Issue #2 评论 7474165960、7471712893；12 月 8 日另有 31 个可识别 queue_id，见 runs 47979827457、47982609502、47982995253、47983229086、47984129658。两组批次时间不同。item-level listing/source/视觉核验/幂等重跑字段仍不完整；后续 12 月 9–10 日没有取得可读的新增入库批次清单。
- 发布复核 Issue 最新标题搜索结果为 [Pinterest 云端库存与运行状态](https://github.com/Sailin09/Store-Promotion/issues/2)，最新正文引用 run 48448864063。最新晚间发布复核 Issue 仍为 [Pinterest 2026-12-08 21:35 发布复核](https://github.com/Sailin09/Store-Promotion/issues/23)，job `147930865421` 在报告生成后 exit code 1；其 12 月 9 日快照仅作为历史证据，不覆盖本次最新时间。

**覆盖结论：** Pin history/五账号报告覆盖至 01:30:34.958Z，未覆盖截止前最后 29分25秒；专用 Verify 数据时间停在 12 月 7 日；补货 item-level 证据覆盖不完整。不得将未取得记录写成 0。

## 2. Pinterest：区间新增 Pin

按唯一 Pin ID 和真实 `published_at` 过滤 [2026-12-06T02:00:00Z, 2026-12-10T02:00:00Z)。最新报告可核实 30 条；由于快照早于截止，区间最终总数为**至少 30，末端未确认**。

| 账号 | Handle | 可核实新增 | 说明 |
|---|---|---:|---|
| P1 | icyndizhang | 12 | 至少 12；末端未确认 |
| P2 | sailing_981 | 8 | 至少 8；末端未确认 |
| P3 | mydecorshop | 5 | 至少 5；末端未确认 |
| P4 | cindyzhang62 | 2 | 至少 2；末端未确认 |
| P5 | ivy5205 | 3 | 至少 3；末端未确认 |
| **合计** | | **至少 30** | 最终区间数未确认 |

### P1 · icyndizhang（12）

| 店铺 | Etsy listing | Pin | published_at UTC |
|---|---|---|---|
| DanyHomeDesign | [1850549017](https://www.etsy.com/listing/1850549017) | [801218590010198813](https://www.pinterest.com/pin/801218590010198813/) | 2026-12-06 02:05:02.603 |
| WOGOL | [4334264915](https://www.etsy.com/listing/4334264915) | [801218590010205207](https://www.pinterest.com/pin/801218590010205207/) | 2026-12-06 13:00:04.449 |
| beou | [4513969343](https://www.etsy.com/listing/4513969343) | [801218590010215317](https://www.pinterest.com/pin/801218590010215317/) | 2026-12-07 00:00:05.427 |
| CustomCurtainsStudio | [4318913374](https://www.etsy.com/listing/4318913374) | [801218590010216639](https://www.pinterest.com/pin/801218590010216639/) | 2026-12-07 02:05:03.108 |
| ChicDecorHK | [4450232183](https://www.etsy.com/listing/4450232183) | [801218590010223780](https://www.pinterest.com/pin/801218590010223780/) | 2026-12-07 13:00:04.753 |
| DanyHomeDesign | [4363667019](https://www.etsy.com/listing/4363667019) | [801218590010232567](https://www.pinterest.com/pin/801218590010232567/) | 2026-12-08 00:00:04.721 |
| FrenchStyleDecor | [4586862091](https://www.etsy.com/listing/4586862091) | [801218590010233567](https://www.pinterest.com/pin/801218590010233567/) | 2026-12-08 02:05:03.013 |
| GavinHome | [1310230212](https://www.etsy.com/listing/1310230212) | [801218590010240141](https://www.pinterest.com/pin/801218590010240141/) | 2026-12-08 13:00:04.694 |
| HeyDream | [4453137591](https://www.etsy.com/listing/4453137591) | [801218590010249132](https://www.pinterest.com/pin/801218590010249132/) | 2026-12-09 00:00:06.009 |
| KorusStore | [4405714144](https://www.etsy.com/listing/4405714144) | [801218590010250416](https://www.pinterest.com/pin/801218590010250416/) | 2026-12-09 02:05:02.098 |
| FrenchStyleDecor | [1884132251](https://www.etsy.com/listing/1884132251) | [801218590010258242](https://www.pinterest.com/pin/801218590010258242/) | 2026-12-09 13:00:03.778 |
| StellaGoodsGifts | [4623827652](https://www.etsy.com/listing/4623827652) | [801218590010266708](https://www.pinterest.com/pin/801218590010266708/) | 2026-12-10 00:00:06.896 |

### P2 · sailing_981（8）

| 店铺 | Etsy listing | Pin | published_at UTC |
|---|---|---|---|
| Adamideal | [4523335419](https://www.etsy.com/listing/4523335419) | [863494928599964570](https://www.pinterest.com/pin/863494928599964570/) | 2026-12-07 13:10:02.868 |
| KoltCraftStudio | [1769969804](https://www.etsy.com/listing/1769969804) | [863494928599972409](https://www.pinterest.com/pin/863494928599972409/) | 2026-12-08 00:05:03.760 |
| LambertHouse | [1801591171](https://www.etsy.com/listing/1801591171) | [863494928599973520](https://www.pinterest.com/pin/863494928599973520/) | 2026-12-08 02:10:03.071 |
| WoodHomeLiang | [1748111783](https://www.etsy.com/listing/1748111783) | [863494928599979363](https://www.pinterest.com/pin/863494928599979363/) | 2026-12-08 13:05:03.474 |
| HibiChStudio | [4559684799](https://www.etsy.com/listing/4559684799) | [863494928599987986](https://www.pinterest.com/pin/863494928599987986/) | 2026-12-09 00:05:02.853 |
| KoltCraftStudio | [1850901097](https://www.etsy.com/listing/1850901097) | [863494928599989225](https://www.pinterest.com/pin/863494928599989225/) | 2026-12-09 02:10:04.493 |
| LambertHouse | [4314277398](https://www.etsy.com/listing/4314277398) | [863494928599995612](https://www.pinterest.com/pin/863494928599995612/) | 2026-12-09 13:05:04.143 |
| WoodHomeLiang | [1783435085](https://www.etsy.com/listing/1783435085) | [863494928600003670](https://www.pinterest.com/pin/863494928600003670/) | 2026-12-10 00:05:03.813 |

### P3 · mydecorshop（5）

| 店铺 | Etsy listing | Pin | published_at UTC |
|---|---|---|---|
| CellaHo | [4540684453](https://www.etsy.com/listing/4540684453) | [499618152434545516](https://www.pinterest.com/pin/499618152434545516/) | 2026-12-07 13:15:03.779 |
| CellaHo | [4540725659](https://www.etsy.com/listing/4540725659) | [499618152434551199](https://www.pinterest.com/pin/499618152434551199/) | 2026-12-08 13:20:05.008 |
| LoomGoStudio | [4572996375](https://www.etsy.com/listing/4572996375) | [499618152434554488](https://www.pinterest.com/pin/499618152434554488/) | 2026-12-09 00:10:03.363 |
| CellaHo | [4540718199](https://www.etsy.com/listing/4540718199) | [499618152434557432](https://www.pinterest.com/pin/499618152434557432/) | 2026-12-09 13:25:04.494 |
| LoomGoStudio | [4363950178](https://www.etsy.com/listing/4363950178) | [499618152434561234](https://www.pinterest.com/pin/499618152434561234/) | 2026-12-10 00:15:05.515 |

### P4 · cindyzhang62（2）

| 店铺 | Etsy listing | Pin | published_at UTC |
|---|---|---|---|
| QuGifts | [4399009375](https://www.etsy.com/listing/4399009375) | [675399275415295371](https://www.pinterest.com/pin/675399275415295371/) | 2026-12-08 13:15:03.692 |
| QuGifts | [4535556837](https://www.etsy.com/listing/4535556837) | [675399275415312983](https://www.pinterest.com/pin/675399275415312983/) | 2026-12-09 13:20:03.215 |

### P5 · ivy5205（3）

| 店铺 | Etsy listing | Pin | published_at UTC |
|---|---|---|---|
| NngGoods | [4626809322](https://www.etsy.com/listing/4626809322) | [713820609738362546](https://www.pinterest.com/pin/713820609738362546/) | 2026-12-07 13:05:05.468 |
| NngGoods | [4626799413](https://www.etsy.com/listing/4626799413) | [713820609738380938](https://www.pinterest.com/pin/713820609738380938/) | 2026-12-08 13:10:03.574 |
| NngGoods | [4626797517](https://www.etsy.com/listing/4626797517) | [713820609738398974](https://www.pinterest.com/pin/713820609738398974/) | 2026-12-09 13:15:04.319 |

**未发布/失败/待处理：** 最新快照中 P1 有历史失败尝试 `e023bf19-ea61-4064-9af8-c4fb6c8fc406`，started_at=2026-12-02T00:00:03Z，error=request_failed；发生在本区间前，不计入本区间失败。P2–P5 最新快照 attempts 为空。各账号 ready 数为 P1 85、P2 40、P3 12、P4 0、P5 3（01:30:34Z 快照值），不等于区间新增发布数。最后发布时点分别为 P1 00:00:06Z、P2 00:05:03Z、P3 00:15:05Z、P4 12 月 9 日 13:20:03Z、P5 12 月 9 日 13:15:04Z；快照后至 cutoff 未确认。

## 3. 补货素材与入库

### 区间可确认批次

| 时间（UTC） | Shop / account | 数量 | 证据与状态 |
|---|---|---:|---|
| 2026-12-07 | Ops 主档，多店铺路线 | 96 | 11 个补货 workflow runs；Issue #2 comment 7474165960 汇总确认 inserted=96、ready、snapshot_matches=true、reported failures=0 |
| 2026-12-07 | NngGoods / P5 / ivy5205 | 5 | run 47748616891、47748762014；comment 7471712893；5 条 ready、snapshot_matches=true；实际幂等重跑 inserted=0 |
| 2026-12-08 | QuGifts/P4、NngGoods/P5、Adamideal/P2、HibiChStudio/P2、MiawoodStudio/P2、LoomGoStudio/P3 | 31 | runs 47979827457、47982609502、47982995253、47983229086、47984129658；按唯一 queue_id 去重；回执 ready、source_matches=true、snapshot_matches=true |

**已确认入库汇总：** 132 条（96+5+31，按批次时间及 run 组区分；不是 Pinterest 发布数）。失败：上述批次回执报告 0；完整区间独立失败事件清单未确认。  
**逐条字段缺口：** 96 条 Ops 主档缺完整逐条 queue_id/listing_id/source URL 对照；31 条中可见的 31 个 queue_id 见 12 月 9 日日报，listing_id、Etsy URL、Board 名称及逐件视觉核验时间未全部提供；NngGoods 5 条仅有 5 个 queue_id（见 12 月 8 日日报），listing 映射未确认。不能伪造这些字段。  
**幂等重跑：** NngGoods 5 条有真实 retry inserted=0 证据；96 条 Ops 主档没有完整逐批 inserted=0 证明；31 条中仅两条先行队列有重复执行 inserted=0 证据，其余 29 条未确认。  
**候选未入库：** 12 月 8 日核图候选 Etsy listing 4536206015、4536203754 因图板不匹配未入队，不计入成功；后续候选完整清单未确认。  
**12 月 9–10 日新增入库：** 没有取得新的可读批次日志/verification，状态为未确认，不写作 0。

### 31 条可见 queue_id（2026-12-08 UTC）

| Shop / account | Board ID | queue_id（created_at UTC） |
|---|---|---|
| QuGifts / P4 | 675399344056772225 | a94f2430-ad61-4bb7-988f-a9d3f58c0c21（03:34:52）；816932c7-cdab-4f21-bdf7-bfcc2ace7a87（03:56:46） |
| NngGoods / P5 | 713820678377803412 | 1e337cd6-555c-4030-b34c-7a9e7bc1786a（03:34:53） |
| Adamideal / P2 | 863494997243989843 | 921fda2c-5c2b-4450-8646-dfd4cb04e111（03:56:40）；f93d2dc8-2762-40bd-b46d-204e862da151（03:56:48）；a1e05215-2f41-4679-a165-b50bd27cf1a9（03:59:52）；cec5a58f-eaca-47f3-9468-532f022b2ba0（03:59:55）；a86ecb78-aa17-43b0-a414-1be975a0947a（03:59:58）；29ea1ab9-05a3-4641-bfbb-103dcb33911b（04:01:39）；a0a95cfd-0ff3-483e-be9a-1d0cd98088ac（04:01:43） |
| HibiChStudio / P2 | 863494997243989843 | 6c71d41a-2eb9-4a15-b148-0773ffd00689（03:56:39）；da2f8e03-a391-4f2f-b3a2-9b15cc8b7f97（03:56:47）；5dc36f2e-4a27-4aae-ae71-864b0a99103d（03:59:51）；ce7d6d59-194e-49da-b754-d25e0183a200（03:59:55）；06d06e50-28d3-4cf3-a089-017e18425783（03:59:57）；4537c84e-b569-4b31-9965-067cc8b45f72（04:01:38）；c7f109ae-0618-456e-86ad-a33c36b9af57（04:01:42） |
| MiawoodStudio / P2 | 863494997243989843 | 350a357e-21da-4ce3-a0ed-ad361546a513（03:56:41）；44fc0cca-6c04-4560-9884-78dc32de474d（03:56:49）；33a93b22-4ead-4543-94cf-342b355c4a9b（03:59:52）；e8b222a3-fd0f-4c39-925e-d525833b9f3f（03:59:56）；36047077-8f78-472a-a86d-ec8e925faf39（04:01:40）；0dbda8dc-c337-47df-8f69-d79a90836aa7（04:01:44）；fa278b14-909d-4c3c-8a43-c51ab7f81143（04:01:46） |
| LoomGoStudio / P3 | 499618221101238533 | 10710c88-44de-4d28-bb92-0012dea44cf5（03:56:43）；e9726d63-f2e0-41ff-a76f-ac8a01eccba4（03:56:49）；09432419-e9a1-4d45-8e85-b0d9e2279140（03:59:54）；44db28e9-751e-481b-957b-b098a9627a74（03:59:57）；d1dda4e9-ae49-47d9-9e89-823d05d7143f（04:01:41）；cc80963e-0fd7-4eb5-aa3d-b9b8ad0cfde6（04:08:58）；24c09062-3a51-4b00-af90-806849e166cf（04:09:00） |

## 4. 库存与路线缺口

### 最新云端 stock 报告快照（2026-12-10T01:30:34.958Z）

32 条路线，usable=140，target=3/路线，目标总量=96。逐路线正缺口合计 **24**；库存总量高于目标总量不代表路线之间可互相抵消。

| Account | Shop | Usable | Target | Deficit |
|---|---|---:|---:|---:|
| P4 | ChicDecorHK | 0 | 3 | 3 |
| P1 | Chtte | 0 | 3 | 3 |
| P2 | NinaJiaStudio | 0 | 3 | 3 |
| P5 | NinaJiaStudio | 0 | 3 | 3 |
| P4 | PearlsTreasuresArt | 0 | 3 | 3 |
| P4 | QuGifts | 0 | 3 | 3 |
| P1 | StellaGoodsGifts | 1 | 3 | 2 |
| P1 | KorusStore | 2 | 3 | 1 |
| P1 | MiraKiuStudio | 2 | 3 | 1 |
| P1 | Parkermo | 2 | 3 | 1 |
| P1 | WOGOL | 2 | 3 | 1 |
| 其余 21 条路线 | — | 各自至少 3 | 3 | 0 |

合计：32 路线、usable 140、target 96、路线正缺口 24。此为 01:30:34.958Z 云端 stock 快照，不是 02:00 cutoff 的精确库存。专用 Verify Supabase Data 的旧快照仍为 usable 110、target 96、路线缺口 37（2026-12-07T07:11:21Z），不可与新 stock 快照混为同一时点。

### 排程模拟（非发布承诺）

01:30:36Z 的未来 7 天条件模拟：队列候选 140，实际槽位 3，模拟可排 55；P1 20、P2 20、P3 12、P4 0、P5 3。P1/P2/P3 模拟覆盖 7/7 天，P5 3/7 天，P4 0/7 天。该模拟不是实际发布，不计入 Pin 数。

## 5. 首次缺口跟进与保护状态

`first-deficit-followup.json`：completed；first_inserted=2、retry_inserted=0、remaining_deficit=0；完成时间 2026-10-23T13:52:56.578Z。历史两条为 GavinHome/P1 listing 1588948144、MiawoodStudio/P2 listing 1876737077，不计本区间。  
每 6 小时 Etsy 云端补货自动化 ID `6adb18502ca08191b0b05f436915aee4` 保持原样；Supabase 云端发布调度、已有修复安排及本地日报 ID10 未修改。

## 6. 结论与截止状态

- Pin：区间可核实至少 30 条（P1 12、P2 8、P3 5、P4 2、P5 3）；截止前最后 29分25秒未覆盖。
- 补货：按批次回执确认 132 条实际入库（96+5+31）；逐条映射、部分视觉核验时间及大部分幂等重跑证明不完整；12 月 9–10 日新增入库未确认。
- 库存：最新 stock 快照 140/96 usable/target，路线正缺口 24；时点为 01:30:34.958Z。专用 Verify 仍停留在 12 月 7 日。
- 首次缺口跟进已完成，现有自动化和修复安排不变。

**本次不推进 `last_successful_cutoff`。** 原因：Pin history 在 cutoff 前 29分25秒结束，专用 Verify 无更新数据，补货区间后段没有完整 batch/cloud-run/verification 证据。下一次重核继续使用 2026-12-06T02:00:00Z 起点。  
本次只读检查 GitHub、Actions logs/artifact、Issue 与数据库快照；未触发发布、补货、入队、修复、重置历史或更改任务。未使用用户电脑、桌面会话、本地路径、Codex 或 heartbeat，也未要求用户提供 API key。
