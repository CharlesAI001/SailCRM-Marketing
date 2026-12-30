# V002 · 八万美元，先找谁催款？

选题来自 2026-12-28 HTML 清单中第一批已勾选的 ai-ask-chart。以逾期美元应收为例，演示用自然语言查账、按客户汇总、点回原始订单并核对收款记录。画面为动效演示，客户、金额、凭证均为虚构示例。

| 订单 | 客户 | 应收 USD | 已收 USD | 未收 USD |
|---|---|---:|---:|---:|
| SO-1086 | 北岸家居 | 50,000 | 18,000 | 32,000 |
| SO-1092 | 北岸家居 | 20,000 | 4,000 | 16,000 |
| SO-1103 | 松岭商贸 | 24,000 | 0 | 24,000 |
| SO-1118 | 远湾百货 | 8,000 | 0 | 8,000 |
| 合计 | 3 家 | 102,000 | 22,000 | 80,000 |

北岸家居两单合计未收 48,000 美元，占全部逾期未收的 60%。

## 工程

- 75 秒，1920×1080，30 fps。script.txt 为旁白原稿，assets/vo/fast*.wav 为云希原声经 FFmpeg atempo=1.2 一次变速后的成品。
- 编辑 film.tpl 后执行 python3 build.py 重建 index.html 和 renders/V002-zh.srt。HyperFrames 渲染入口为 index.html。时间线按这 12 段配音编排，修改旁白需重排相应镜头。
- 实景和原速配乐 Futuristic Smart Home 沿用 V5，出处见 assets/bgm/CREDITS.md。转场来自 videos/_toolkit 的 SailMotionKit。
在工程目录渲染到 renders/draft.mp4 后，运行 sh master.sh 导出带响度调整的成片和封面。
