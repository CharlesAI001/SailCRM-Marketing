# SailCRM V008 · 现金流预测

对照应付采购单与预期回款，确认 16 天资金缺口和分期方案。

本片为业务场景动画。旁白使用与 V007 相同的 Edge TTS 7.4.3 云希男声（zh-CN-YunxiNeural），保调加速 1.2 倍一次。原音与处理后音轨位于 assets/vo。配乐为项目素材库中的 Futuristic_Smart_Home，保持原速。

## 使用现有音轨重新导出

```sh
python3 build.py
hyperframes render -w 5 -o renders/draft.mp4
sh master.sh
```

修改 script.txt 后可用 python3 narrate.py 调用微软 Edge TTS 更新改动的段落。检查新时长并同步调整 film.tpl 与 cues.json。仅修改画面时无需联网合成旁白。
