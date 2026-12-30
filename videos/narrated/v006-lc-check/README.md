# V006 · 最迟装船日，差了两天

第一批勾选项目 ai-lc-check。参考 src/pages/ai.astro 的 LC-8829 核验示例和 videos/SailCRM-视频选题已选清单-20261228.html。订单、抬头、毛重及单据画面为演示数据，非真实客户档案。

| 片段 | 演示 |
|---|---|
| 00–13 秒 | 港口翻牌显示订单金额与两个日期 |
| 13–19 秒 | 码头吊机和集装箱船引入单证核验 |
| 19–34 秒 | 信用证、合同、形式发票、商业发票、装箱单及提单草稿拖入核对 |
| 34–40 秒 | 绿灯，买方及 48,500 美元金额一致 |
| 40–54 秒 | 黄灯，比较 1,200.00 kg 和 1,200.20 kg，提示核实差异 |
| 54–67 秒 | 红灯，最迟装船日 5 月 18 日，计划完检日 5 月 20 日，相差两天 |
| 67–82 秒 | 确认工厂排期、与客户沟通、品牌片尾 |

## 制作说明

film.tpl 为画面与动画，script.txt 为中文文稿。使用云希男声生成 12 段旁白，经 FFmpeg atempo=1.2 一次保调加速，存放于 assets/vo/fast*.wav。港口实景来自项目 v5-boss-profit，配乐采用项目 _toolkit/bgm/Forward_Momentum.mp3。转场使用 SailMotionKit，码头、机械翻牌和信号灯由 SVG、CSS 和 GSAP 实现。

运行 python3 build.py 可重建 HyperFrames 入口 index.html 和字幕文件。使用 HyperFrames 渲染到 renders/draft.mp4 后，运行 sh master.sh 生成交付版和封面。镜头时间对应当前旁白，换稿后需重新对齐。
