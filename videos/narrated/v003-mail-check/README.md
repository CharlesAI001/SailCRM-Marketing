# V003 · 这封报价邮件，敢发吗？

2026-12-28 选题清单第一批 tool-mail-check。用一封虚构的外贸报价邮件演示发送前检查，保留了三秒独立找错时间。画面为功能动效示意，示例邮箱采用 example.com。业务员根据提示自行修正内容，交期由工厂和客户确认。

| 片段 | 画面 |
|---|---|
| 00–09 秒 | 三秒找错倒计时 |
| 09–19 秒 | 点击发送，提示四处问题 |
| 19–28 秒 | 收件人 Amy，草稿误称 Daniel |
| 28–38 秒 | 替换未填的产品名占位符 |
| 38–47 秒 | 补上报价单 PDF |
| 47–61 秒 | 发现交期撞假期，确认新日期 |
| 61–74 秒 | 复核，发送，品牌收尾 |

## 制作

- film.tpl 管理动画与排版，script.txt 是中文旁白。原声采用云希，assets/vo/fast*.wav 已做过一次 1.2 倍保调变速。项目原速配乐取自 videos/_toolkit/bgm/City_Pulse.mp3。转场使用 SailMotionKit，纸张、笔迹和纸飞机由 HTML 与 SVG 构成。
- 运行 python3 build.py 重建 index.html 和 SRT，然后使用 HyperFrames 渲染到 renders/draft.mp4，再执行 sh master.sh 生成交付版和封面。动画节点匹配当前文稿，换稿时需重新对齐。
