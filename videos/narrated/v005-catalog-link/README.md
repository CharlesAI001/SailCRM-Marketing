# V005 · 画册换新，链接照旧

第一批已勾选项目 team-catalog-link。全片以虚构的户外电源画册为例，演示 SailCRM 企业资料库里同一个分享链接在换版前后的内容。产品、价格、联系人、网址和界面为讲解示例。使用 example.com 示例域名。

| 时间 | 内容 |
|---|---|
| 00–12 秒 | 已发给 200 位客户，单价从 399 美元调整到 369 美元 |
| 12–23 秒 | 选中画册，生成免登录分享链接 |
| 23–32 秒 | Rachel 在手机上第一次打开，看到第 1 版 |
| 32–49 秒 | 在原画册上替换版本，保留原链接 |
| 49–62 秒 | 客户从昨天的聊天记录再次打开，看到第 2 版 |
| 62–70 秒 | 区分本地旧文件与在线分享链接 |
| 70–77 秒 | 品牌收尾 |

## 制作

film.tpl 为画册、资料库、手机界面的动画源文件。script.txt 为中文解说。assets/vo/fast*.wav 使用云希男声并以 FFmpeg atempo=1.2 保调变速一次。户外实景、产品图沿用项目 v2-buyer-edm，配乐为项目 _toolkit/bgm/Elegance_in_Motion.mp3，转场使用 SailMotionKit。

运行 python3 build.py 可重建 HyperFrames 入口 index.html 和 renders/V005-zh.srt。渲染到 renders/draft.mp4 后执行 sh master.sh 输出成片和封面。镜头时间及字幕对应当前文稿，换稿后需重新对齐。
