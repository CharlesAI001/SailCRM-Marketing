# SailCRM V018 · 九招销售教练，客户要打九折怎么办

成片、封面和中文字幕在 renders 目录。script.txt 为普通话旁白，使用云希 1.2 倍速，配乐为项目素材库的 City Pulse，原速播放。画面中的界面和业务数据为演示示例。

## 在本目录重新导出

保留现有配音和素材，执行以下命令。需要 HyperFrames、Python 3 和 FFmpeg。

```sh
python3 build.py
hyperframes render -w 4 -o renders/draft.mp4
sh master.sh
```
