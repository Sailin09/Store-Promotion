# 执行日报 2026-12-08
<!-- store-promotion-daily:2026-12-08 -->

**仓库：** [Sailin09/Store-Promotion](https://github.com/Sailin09/Store-Promotion)  
**逻辑截止：** 2026-12-08 10:00:00（Asia/Shanghai，2026-12-08T02:00:00Z）  
**统计区间：** [2026-12-06T02:00:00Z，2026-12-08T02:00:00Z)  
**上次成功保存的截止：** 2026-12-06T02:00:00Z（state 文件仍停在 12 月 6 日）。12 月 7 日同日评论 [7469361353](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7469361353) 存在，但此前未保存日报文件及状态，因此未将其当作成功截止，12 月 7 日区间并入本次续接区间，避免漏计。

## 1. 核验时间与证据覆盖

- 实际核验时间：2026-12-08 09:55:22（Asia/Shanghai，2026-12-08T01:55:22Z），比逻辑截止提前 4分38秒。本次不能证明最后 4分38秒内的事件；该部分未确认，不能提前推进成功截止。
- main HEAD：`4143a0941bd4b3375b109f5de0feeb22632b3a5a`。
- 已读取：`operations/replenishment/cloud-daily-report-state.json`、`first-deficit-followup.json`、`operations/cloud-operations.md)、Issue #2 三页评论（包含全部可见评论）、Issue #2 正文、发布复核 Issue 标题搜索结果、近期 Actions runs/jobs/logs。
- Issue #2 无 2026-12-08 唯一标记；12 月 7 日唯一标记对应 comment 7469361353。保留该历史评论，不创建重复的 12 月 7 日评论。
- 最新可用发布快照：[Cloud promotion operations run 47873177141](https://github.com/Sailin09/Store-Promotion/actions/runs/47873177141)，cloud job [146818103403](https://github.com/Sailin09/Store-Promotion/actions/runs/47873177141/job/146818103403)，数据时间 2026-12-07T16:59:57.393342Z。它列出五账号 Pin 记录及 stock report，但距本次逻辑截止约 9小时；后续发布器 run [47938942582](https://github.com/Sailin09/Store-Promotion/actions/runs/47938942582)，job [147046988286](https://github.com/Sailin09/Store-Promotion/actions/runs/47938942582/job/147046988286)，在 2026-12-07T22:54:26Z 返回 `published=0, status=idle`。该结果只代表该批 idle，不证明此后完整发布历史。
- 最新可读只读 Verify Supabase Data：[run 47769710687](https://github.com/Sailin09/Store-Promotion/actions/runs/47769710687)，job [146463009368](https://github.com/Sailin09/Store-Promotion/actions/runs/47769710687/job/146463009368)，数据库日志时间约 2026-12-07T07:10:58Z–07:11:21Z。另一个关联核验 run [47769767661](https://github.com/Sailin09/Store-Promotion/actions/runs/47769767661)，job [146463183067](https://github.com/Sailin09/Store-Promotion/actions/runs/47769767661/job/146463183067)，输出相同 32 条路线计划。两者均远早于本次截止，作为最近一次真实数据库快照，不冒充截止时点库存。
- 补货批次及实际 jobs：run [47748762014](https://github.com/Sailin09/Store-Promotion/actions/runs/47748762014)、[47755205089](https://github.com/Sailin09/Store-Promotion/actions/runs/47755205089)、[47760914094](https://github.com/Sailin09/Store-Promotion/actions/runs/47760914094)、[47761966270](https://github.com/Sailin09/Store-Promotion/actions/runs/47761966270)、[47762232531](https://github.com/Sailin09/Store-Promotion/actions/runs/47762232531)、[47762936083](https://github.com/Sailin09/Store-Promotion/actions/runs/47762936083)、[47763073697](https://github.com/Sailin09/Store-Promotion/actions/runs/47763073697)、[47763433383](https://github.com/Sailin09/Store-Promotion/actions/runs/47763433383)、[47764359902](https://github.com/Sailin09/Store-Promotion/actions/runs/47764359902)、[47764537550](https://github.com/Sailin09/Store-Promotion/actions/runs/47764537550)、[47765725642](https://github.com/Sailin09/Store-Promotion/actions/runs/47765725642)、[47765883844](https://github.com/Sailin09/Store-Promotion/actions/runs/47765883844)。Issue #2 comment [7474165960](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7474165960) 汇总确认 Ops 主档实际新增 96 条，全部 ready、snapshot_matches=true；NngGoods 另有 5 条，见 comment [7471712893](https://github.com/Sailin09/Store-Promotion/issues/2#issuecomment-7471712893)。
- 证据覆盖结论：Pin history 截止 2026-12-07T16:59:57Z；Verify 数据截止 2026-12-07T07:11:21Z；补货插入记录集中在 2026-12-07T04:23Z–06:43Z。没有连续覆盖至 2026-12-08T02:00Z 的 Pin history / verify 数据，且本次提前核验，区间末端覆盖不完整。

## 2. Pinterest 发布：五账号

按真实 `published_at` 和唯一 Pin ID 去重。最新完整 Pin 明细快照来自 2026-12-07T16:59:57Z 的运行报告；以下为本统计区间内可核实的记录。区间末端快照后至逻辑截止未确认。

| 账号 | Handle | 可核实新增 | 区间最终计数 |
|---|---|---:|---|
| P1 | icyndizhang | 4 | 至少 4；快照后未确认 |
| P2 | sailing_981 | 1 | 至少 1；快照后未确认 |
| P3 | mydecorshop | 1 | 至少 1；快照后未确认 |
| P4 | cindyzhang62 | 0 | 快照截至 16:59Z 为 0；之后未确认 |
| P5 | ivy5205 | 1 | 至少 1；快照后未确认 |

### 可核实 Pin 清单

| 账号 | 店铺 | Etsy 商品 | Pin | published_at（UTC） |
|---|---|---|---|---|
| P1 / icyndizhang | DanyHomeDesign | [1850549017](https://www.etsy.com/listing/1850549017) | [801218590010198813](https://www.pinterest.com/pin/801218590010198813/) | 2026-12-06T02:05:02.603363Z |
| P1 / icyndizhang | WOGOL | [4334264915](https://www.etsy.com/listing/4334264915) | [801218590010205207](https://www.pinterest.com/pin/801218590010205207/) | 2026-12-06T13:00:04.449871Z |
| P1 / icyndizhang | beou | [4513969343](https://www.etsy.com/listing/4513969343) | [801218590010215317](https://www.pinterest.com/pin/801218590010215317/) | 2026-12-07T00:00:05.427059Z |
| P1 / icyndizhang | ChicDecorHK | [4450232183](https://www.etsy.com/listing/4450232183) | [801218590010223780](https://www.pinterest.com/pin/801218590010223780/) | 2026-12-07T13:00:04.753883Z |
| P2 / sailing_981 | Adamideal | [4523335419](https://www.etsy.com/listing/4523335419) | [863494928599964570](https://www.pinterest.com/pin/863494928599964570/) | 2026-12-07T13:10:02.868466Z |
| P3 / mydecorshop | CellaHo | [4540684453](https://www.etsy.com/listing/4540684453) | [499618152434545516](https://www.pinterest.com/pin/499618152434545516/) | 2026-12-07T13:15:03.779715Z |
| P5 / ivy5205 | NngGoods | [4626809322](https://www.etsy.com/listing/4626809322) | [713820609738362546](https://www.pinterest.com/pin/713820609738362546/) | 2026-12-07T13:05:05.468527Z |

12 月 6 日 00:00:03Z 的 CustomCurtainsStudio Pin 801218590010197662 早于本区间起点 2026-12-06T02:00:00Z，明确排除。未使用历史累计 62 条作为区间基线。

### 未发布、失败及待处理

- 最新五账号快照显示待发布：P1 80、P2 21、P3 1、P4 0、P5 4；这是 2026-12-07T16:59:57Z 的快照值，不是 12 月 8 日 10:00 截止时点。
- 最新发布器 run 47938942582 / job 147046988286 返回 `published=0`、`idle`。这是一次实际 job 的结果，但不能推导其后所有账号均无发布或失败。
- P1 有未完成尝试 `e023bf19-ea61-4064-9af8-c4fb6c8fc406`，历史状态 failed / request_failed；本区间未取得其新发生时间，故不计入本区间失败数，继续保留待排查。
- P2–P5 没有本区间可确认的失败 Pin 事件；由于完整 history 不覆盖截止，不能把未发现等同于 0。

## 3. 区间新增补货素材

### 已确认实际入库

- P5 / NngGoods：12:23 北京时间回执确认 5 条新增、0 失败，数据库回读 5 条均 ready，5 个复核快照匹配；实际重复执行新增 0。对应 run [47748616891](https://github.com/Sailin09/Store-Promotion/actions/runs/47748616891) 与入队/复核 run [47748762014](https://github.com/Sailin09/Store-Promotion/actions/runs/47748762014)。queue_id 可从 verify 日志读取：
  - `5eec51eb-1fff-4e72-ac16-18624b95316f`
  - `2c9f40ee-0da9-4c95-bc5b-66acc0d76297`
  - `d674b086-66cb-487a-bbf8-332a6204c528`
  - `b7472401-dbf3-4451-b484-4fd4cf97bd27`
  - `31454201-eaf2-46ec-83c1-bcf65a3b1857`
  - account P5 / ivy5205；Board ID `713820678377803412`；Board 名称未确认。单条 listing_id 与 listing URL 未在该回执中列明，标记未确认。
- Ops 主档随后 11 批实际入库合计 96 条，全部 ready、逐条复核 `snapshot_matches=true`，失败 0；批次链接见第 1 节。按 comment 7474165960 的逐店汇总：
  - P1：AmyHomeCrafts 7、beou 7、ChicDecorHK 1、Chtte 0、CustomCurtainsStudio 7、DanyHomeDesign 3、FrenchStyleDecor 5、GavinHome 6、HeyDream 6、KorusStore 2、MiraKiuStudio 2、NiceCraftStudioHK 7、Parkermo 2、ShirieHomeShow 1、SobiaStudio 7、StellaGoodsGifts 2、TunaMunStudio 7、WOGOL 2。
  - P2：Adamideal 1、HibiChStudio 0、KoltCraftStudio 7、LambertHouse 7、MiawoodStudio 0、WoodHomeLiang 7。
  - P3：CellaHo 0、Chtte 0、LoomGoStudio 0。
  - P4：ChicDecorHK 0、PearlsTreasuresArt 0、QuGifts 0。
  - P5：NinaJiaStudio 0、NngGoods 0（NngGoods 此前已入队 5 条，计入前一批，不重复计入这 96 条）。
- 96 条的 run/job 级成功与总体 ready、snapshot_matches 由上述 11 个 replenish run 和 comment 7474165960 确认；但本次读取到的可见汇总回执没有完整的逐条 listing_id、source URL、queue_id 对照表。不能伪造逐条映射；这些字段标为未确认。实际 inserted 总数可确认 96，逐条素材属性覆盖不完整。
- 两批合计新增入库 101 条（96+5），不包括历史 first-deficit-followup 的两条。

### 幂等重跑

- NngGoods 5 条：回执明确重复执行新增 0。
- Ops 主档 96 条：本次找到各批实际插入和 Verify 回读，但没有找到一份能逐条对应每个 batch 的专用 retry run、并明确显示 `inserted=0` 的完整记录。主档回执证明入库 96 条，不据此推断 96 条都做过幂等重跑。
- 重复/失败：上述入库回执报告失败 0；重复新增数未有独立完整的区间重复事件清单，标记未确认。

### 未入库候选

- 12 月 7 日早前 QuGifts listing 4399009375 曾作为公开索引候选，仍须真实商品页、卖家及图像核验；不计入入库。
- 后续 12 月 7 日 P3 CellaHo 商品 4540684453、4540725659 经 Ops 用途及原图核验后入队；其中 4540684453 随后出现 Pin 499618152434545516。4540725659 的逐条队列字段未在本次可见汇总中核实。
- 其他未入库候选的完整清单未取得，候选总数未确认。

## 4. 路线库存与缺口（target=3）

最近一次可读 Verify Supabase Data 数据时间：2026-12-07T07:11:21Z。32 条路线，usable 合计 110；每路线 target=3，目标合计 96。逐路线正缺口合计 37（路线间超额库存不抵消其他路线缺口）。这是一份较旧的核验时点快照，不代表本次逻辑截止当前库存。

| Account | Shop | Board ID | Usable | Target | Deficit |
|---|---|---|---:|---:|---:|
| P2 | Adamideal | 863494997243989843 | 1 | 3 | 2 |
| P1 | AmyHomeCrafts | 801218658646993070 | 7 | 3 | 0 |
| P1 | beou | 801218658646993070 | 7 | 3 | 0 |
| P3 | CellaHo | 499618221101238533 | 2 | 3 | 1 |
| P4 | ChicDecorHK | 675399344058025061 | 0 | 3 | 3 |
| P1 | ChicDecorHK | 801218658646993070 | 2 | 3 | 1 |
| P1 | Chtte | 801218658646993070 | 0 | 3 | 3 |
| P3 | Chtte | 499618221101215211 | 0 | 3 | 3 |
| P1 | CustomCurtainsStudio | 801218658646993070 | 7 | 3 | 0 |
| P1 | DanyHomeDesign | 801218658646993070 | 4 | 3 | 0 |
| P1 | FrenchStyleDecor | 801218658646993070 | 7 | 3 | 0 |
| P1 | GavinHome | 801218658646993070 | 7 | 3 | 0 |
| P2 | HibiChStudio | 863494997243989843 | 0 | 3 | 3 |
| P1 | HeyDream | 801218658646993070 | 7 | 3 | 0 |
| P2 | KoltCraftStudio | 863494997243989843 | 7 | 3 | 0 |
| P1 | KorusStore | 801218658646993070 | 3 | 3 | 0 |
| P2 | LambertHouse | 863494997243989843 | 7 | 3 | 0 |
| P3 | LoomGoStudio | 499618221101238533 | 0 | 3 | 3 |
| P2 | MiawoodStudio | 863494997243989843 | 0 | 3 | 3 |
| P1 | MiraKiuStudio | 801218658646993070 | 2 | 3 | 1 |
| P1 | NiceCraftStudioHK | 801218658646993070 | 7 | 3 | 0 |
| P5 | NinaJiaStudio | 713820678377803445 | 0 | 3 | 3 |
| P2 | NinaJiaStudio | 863494997243989843 | 0 | 3 | 3 |
| P1 | Parkermo | 801218658646993070 | 2 | 3 | 1 |
| P4 | PearlsTreasuresArt | 675399344058025061 | 0 | 3 | 3 |
| P4 | QuGifts | 675399344056772225 | 0 | 3 | 3 |
| P1 | ShirieHomeShow | 801218658646993070 | 1 | 3 | 2 |
| P1 | SobiaStudio | 801218658646993070 | 7 | 3 | 0 |
| P1 | StellaGoodsGifts | 801218658646993070 | 2 | 3 | 1 |
| P1 | TunaMunStudio | 801218658646993070 | 7 | 3 | 0 |
| P1 | WOGOL | 801218658646993070 | 2 | 3 | 1 |
| P2 | WoodHomeLiang | 863494997243989843 | 7 | 3 | 0 |

**快照合计：** 32 路线；usable 110；target 96；逐路线缺口合计 37。注意 110 大于 96 是路线间超额储备抵消不了其他路线缺口的结果。逻辑截止时的最新库存/缺口未确认。

## 5. 工作流与未解决事项

- Pinterest publisher 最近可见 run 47938942582 / job 147046988286，返回 idle、published=0；不能当作完整区间无发布证据。
- Verify job 47769710687 成功读取 32 条 `replenishment_plan`；该结果是实际数据库数据，仍因时间较早不能代表 10:00 时库存。
- 12 月 7 日 Ops 补货主档共新增 96 条，NngGoods 5 条另计；这是真实入队，不是 Pinterest 已发布 Pin。
- 首次缺口跟进 `first-deficit-followup.json` 仍为 completed：first_inserted=2、retry_inserted=0、remaining_deficit=0，完成于 2026-10-23T13:52:56.578Z。GavinHome/P1 listing 1588948144、MiawoodStudio/P2 listing 1876737077 属历史记录，不计入本区间。
- 每 6 小时 Etsy 云端补货任务 ID `6adb18502ca08191b0b05f436915aee4` 保持不变；Supabase 云端发布调度及现有修复安排不变。
- 未解决：区间末端缺少 Pin history 和 Verify 新快照；96 条主档新增缺少本次可见的逐条 listing/queue/source 对照；96 条专用幂等重跑记录不完整；当前时点库存及缺口未确认。

## 6. 截止边界与执行保护

- 本次核验时间早于逻辑截止 4分38秒；截止前最后 4分38秒事件未确认。
- 12 月 7 日的实际补货事件（5 条 NngGoods、96 条 Ops 主档）及 7 条 Pin 均按实际 created_at / published_at 计入；没有将 workflow success、HTTP 200 idle 或历史累计 62 条当作业务成功。
- 本次只读检查 GitHub 文件、Issue、workflow/job 日志和既有 Verify 输出；没有重跑发布、补货、入队、修复或重置历史。
- 未使用用户电脑、桌面会话、本地路径、Codex 进程或 heartbeat；未要求配置 OpenAI/Etsy API key。
- 未修改 Supabase 云端发布、每 6 小时补货自动化、首次缺口跟进状态、既有修复安排或本地日报 ID10。

**结论：** 截至最新可核实发布快照，区间内至少确认 P1 4 条、P2 1 条、P3 1 条、P5 1 条 Pin，P4 快照截至时为 0；之后至逻辑截止的发布历史未确认。补货实际新增 101 条（NngGoods 5 + Ops 主档 96），入库回执为 ready 且快照匹配；逐条 listing/queue 对照及主档幂等重跑证据不完整。最近 Verify 快照 110/96 usable/target、路线正缺口合计 37，但时点较旧。报告保留覆盖限制，不提前推进成功截止。
