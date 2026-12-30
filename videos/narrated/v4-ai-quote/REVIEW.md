# SailCRM V4 Promo — Review Log (`v4-ai-quote`, Mode B Narrated Dual-Voice Edition)

- **Title**: 《一张老 Excel 报价单，1 分钟变身 AI 免录单与审单引擎》
- **Composition**: `v4-ai-quote` (`1920×1080`, `30 fps`, `65.70 s` / `1971 frames`, 5 scenes, 8 phrase-level VO clips)
- **Visual World**: World ③ — Swiss Geek Optical Scanning Darkroom (`#090910` + Electric Violet `#7C3AED` / Cyan Laser `#22D3EE`) × Pure White Engineering Grid Desk (`#F8FAFC`)
- **Voice Models (`doubao-seed-tts-3.0`)**:
  - **Male Edition** (Default Active in `index.html`): `ICL_uranus_male_zh_1048_vlog_tob_v3` → `renders/sailcrm-v4-ai-quote-male.mp4`
  - **Female Edition**: `multi_female_zhixingnv_v3_uranus_bigtts` → `renders/sailcrm-v4-ai-quote-female.mp4`

## Scene-by-Scene Master Clock & Phrase-Level Voiceover Script

| Scene | Window (Dur) | VO Clip ID | Start | Male / Female / Max | Spoken Mandarin Script | Visual Beat & Causal Sync Anchor |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **S1** `s1-optical-capture` | `0.00–14.16 s` (`14.16 s`) | `vo-s1a` | `0.22 s` | `5.816 s` / `5.573 s` / `5.816 s` | 外贸报价，不该花四十分钟，手动整理零散的客户语音、图片和老表格。 | Live darkroom desk B-roll (`s1-chaos-desk.mp4` @ `0.80x` for `6.12 s` = `4.896 s` physical); split-flap stopwatch ticks `39:56 → 40:00` at `3.90 s`. |
| **S1** (Beat 2) | — | `vo-s1b` | `6.52 s` | `6.640 s` / `6.567 s` / `6.640 s` | SailCRM 将 AI 光学识别植入三十九类外贸单据，零散询盘一扫成单。 | Viewfinder snaps on in breath gap (`6.22 s`); cyan-violet laser sweeps desk (`6.85–8.37 s`), converging fragments into `#s1-optical-core` (`01:00` cyan timer). Z-zoom exit at `13.68 s`. |
| **S2** `s2-sailprint-restore` | `14.16–25.14 s` (`10.98 s`) | `vo-s2` | `14.40 s` | `8.923 s` / `9.647 s` / `9.647 s` | 拖入公司老 Excel 报价单，两百八十八 DPI 光学还原，一分钟一比一保留表头、排版与红公章，零习惯改变。 | `40 分钟` struck out → `01:00` (`15.26 s`); 288-DPI laser wipes aged Excel sheet into `#Q-2026-1108` (`16.21–19.26 s`); red corporate chop stamps down with 2-frame jolt right on “红公章” (`21.01 s`). Paper expand morph at `24.58 s`. |
| **S3** `s3-multimodal-quote` | `25.14–41.00 s` (`15.86 s`) | `vo-s3a` | `25.38 s` | `7.238 s` / `7.812 s` / `7.812 s` | 甩入客户产品图和语音，AI 视觉自动命中 BT零一不锈钢保温杯与二零二六版海关编码。 | Rotating macro tumbler B-roll (`s3-tumbler-vision.mp4` @ `0.80x` for `12.40 s` = `9.920 s` physical, backed by `product_tumbler_end.jpg`); `BT-01` (`27.49 s`), `2026 海关库 HS 9617.0019` (`29.99 s`), missing element reminder (`31.59 s`) pop on cue. |
| **S3** (Beat 2) | — | `vo-s3b` | `33.68 s` | `6.377 s` / `6.371 s` / `6.377 s` | 每次写入必经深色确认卡，AI 完成繁琐预填，人工一键拍板才正式落库。 | Dark immutable Diff modal Z-elevates in breath gap (`33.34 s`); cursor clicks confirmation button right on “一键拍板” (`37.84 s`), flipping to emerald `✓ 已原子落库 · 英文 PDF 已锁定`. Whip-slide exit at `40.56 s`. |
| **S4** `s4-lc-audit-shield` | `41.00–56.10 s` (`15.10 s`) | `vo-s4a` | `41.24 s` | `7.437 s` / `8.222 s` / `8.222 s` | 出货前，六份信用证单据全文交叉审单，瞬间揪出十一月十五号与十八号三天船期不符。 | Green (`42.35 s`) → Amber (`43.65 s`) → Red critical interception (`45.05 s`) + macro document slips `15 NOV 2026` vs `18 NOV 2026` (`超期 3 天` at `45.64 s`) synced to “瞬间揪出十一月十五号与十八号三天船期不符”. |
| **S4** (Beat 2) | — | `vo-s4b` | `49.94 s` | `4.926 s` / `5.223 s` / `5.223 s` | 配合秒算装柜体积与漏附件拦截，提前挡住银行拒付与失误。 | Twin 0-Token guard cards reveal in breath gap (`49.62 s` / `49.88 s`), with sequential active spotlight lifts on “秒算装柜体积” (`50.55 s`) and “漏附件拦截” (`52.05 s`). Darkroom shutter exit at `55.68 s`. |
| **S5** `s5-closing` | `56.10–65.70 s` (`9.60 s`) | `vo-s5` | `56.36 s` | `7.753 s` / `7.825 s` / `7.825 s` | 四十分钟手工录单，压缩到五十八秒零差错。带你的老报价样单，现场实测 SailCRM。 | Mechanical split-flap reverses `40:00 → 00:58` right on “五十八秒” (`58.48 s`); VO finishes `1.59 s` (Male) / `1.52 s` (Female) before `65.70 s` end; cursor clicks CTA at `64.22 s` as BGM swells to `0.28` and fades cleanly to `0`. |

## Broadcast Audio Architecture
- **Track 2 (Voiceover)**: 8 phrase-level `<audio>` clips (`data-volume="1"`), strictly non-overlapping (`>= 0.478 s` breath gaps). Iterative TTS pronunciation audit replaced `"WhatsApp 语音"` with `"客户语音"` and `"重活预填"` with `"繁琐预填"` to guarantee zero polyphone ambiguity across both Male and Female voices.
- **Track 3 (BGM — `funkorama.mp3`)**: Vocal-clarity `data-fx-chain` (`75 Hz` highpass + `2600 Hz, -3.8 dB, Q=1.0` peaking pocket) + smooth `data-automation` ducking (`0.24` intro → `0.14` under speech → `0.20` gentle lift on 4 major act transitions → `0.28` end-card swell at `64.48 s` → `0` at `65.70 s`).
- **Tracks 4 & 5 (Causal UI SFX)**: Aligned `+0.033 s` (+1 frame) after visual triggers, attenuated to `0.26–0.42` so consonants stay crystal clear, with zero same-track overlaps and noisy typing chatter pruned.

## Automated Gate (`hyperframes check --json`)
- `ok`: **`true`**
- `lint`: **0 errors, 0 warnings, 0 info** (`6` files scanned; verified for both Male and Female `index.html`)
- `runtime`: **0 errors, 0 warnings, 0 info**
- `layout`: **0 errors, 0 warnings, 0 info** (`totalIssueCount: 0`, `faceCheck`: `ran: true, candidates: 4, faces: 0`)
- `motion`: **0 errors, 0 warnings, 0 info**
- `contrast`: **0 errors, 0 warnings, 0 info** (`94/94` text elements passed `100% WCAG AA >= 4.5:1`)
- `craft`: **0 errors, 0 warnings, 0 info** (`526` timeline samples at `0.125 s` step)
- `audio`: **0 errors, 0 warnings, 0 info**

## Dual Master Render & Loudness Verification (`ffprobe` + `ebur128`)
- **Male Master** (`renders/sailcrm-v4-ai-quote-male.mp4`, synced to `videos/v4-ai-quote/renders/`):
  - `1920×1080`, `30/1 fps` H.264 (`1971 frames`, `65.700000 s`, `24.35 MB`) + `48 kHz` Stereo AAC
  - EBU R128: Integrated **`-12.9 LUFS`**, LRA **`4.2 LU`**, True Peak **`-1.1 dBFS`** (zero clipping)
- **Female Master** (`renders/sailcrm-v4-ai-quote-female.mp4`, synced to `videos/v4-ai-quote/renders/`):
  - `1920×1080`, `30/1 fps` H.264 (`1971 frames`, `65.700000 s`, `24.34 MB`) + `48 kHz` Stereo AAC
  - EBU R128: Integrated **`-18.3 LUFS`**, LRA **`5.7 LU`**, True Peak **`-1.0 dBFS`** (zero clipping)

## Multimodal Watch + Listen Self-Review Verdict
- Reviewed the full rendered `sailcrm-v4-ai-quote-male.mp4` (`0–65.7 s` frames + audio track) and 20 full-res snapshots across Frame 0, scene midpoints, and `±0.15 s` cut boundaries:
  1. Frame 0 high-CTR cover poster holds cleanly without layout interference.
  2. Both live B-roll plates (`s1-chaos-desk.mp4` and `s3-tumbler-vision.mp4` at `0.80x` playback rate) remain smoothly in motion within physical source bounds with seamless plate handoffs.
  3. Every spoken milestone (“四十分钟”, “红公章”, “BT零一…二零二六版海关编码”, “人工一键拍板”, “十一月十五号与十八号三天船期不符”, “五十八秒零差错”) lands squarely on its visual action, and the closing CTA click + BGM swell breathes for `1.59 s` to the final frame.
