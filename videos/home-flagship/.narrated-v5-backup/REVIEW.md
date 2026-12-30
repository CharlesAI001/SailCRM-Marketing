# SailCRM Homepage Flagship Promo — Review Log (v5 · Boss-Centric Narrated Overhaul)

- **Composition**: `home-flagship` (`1920×1080`, `30 fps`, `57.50 s = 1725 frames`, 5 cohesive long-breathing scenes)
- **Outputs**:
  - Male Edition (`商务男声 · ICL_uranus_male_zh_1048_vlog_tob_v3`): `renders/sailcrm-home-flagship-male.mp4` (and copied to `renders/sailcrm-home-flagship.mp4`)
  - Female Edition (`知性女声 · multi_female_zhixingnv_v3_uranus_bigtts`): `renders/sailcrm-home-flagship-female.mp4`
- **Audio Master**:
  - Pure Volcengine Doubao Speech `doubao-seed-tts-3.0` Chinese voiceover (`1.0` gain, 6 scene-locked segments with `>= 0.45 s` breath spacing).
  - Mid-tempo corporate BGM `assets/bgm/forward-momentum.mp3` (`106.9 BPM`) ducked to `0.15` under speech with a `2.6 kHz` (`-3.8 dB`) vocal-clarity EQ pocket + 10 restrained causal UI SFX (`0.34–0.44` gain).

## 1. Automated Gate & Visual Review (`hyperframes check --json` & `snapshot --review`)
- **Lint**: `0 errors, 0 warnings, 0 infos` (6 files scanned)
- **Runtime**: `0 errors, 0 warnings`
- **Layout**: `0 errors, 0 warnings, 0 infos`
- **Contrast**: `100% passed` (`0 errors, 0 warnings`)
- **Craft**: `0 errors, 0 warnings` (`dead_stretch: 0`, `line_unread: 0`, `text_below_floor: 0`)
- **Audio**: `0 errors, 0 warnings`
- **Measured vs Looked At**:
  - Measured: Seed-TTS 3.0 segment durations (`ffprobe`), BGM beat grid (`106.9 BPM`), DOM overlaps/occlusions, WCAG AA contrast, font size floor (`>= 29 px` at `1080p`), reading hold floors, and rendered output audio metrics (`hyperframes audio --json`).
  - Looked at & listened to: full beat sheet (`review-beats.jpg`), 4 cut-seam strips (`review-seam-01..04.jpg`), `360 px` phone readability sheet (`review-phone.jpg`), polished sub-beat keyframes (`34 s`, `44.5 s`, `57.25 s`), plus direct audio verification of synthesized male & female `SailCRM` pronunciation.

## 2. Creative Calls & Overhaul Decisions (v4 → v5)
1. **From 850-Word Auto-Flipping PPT to Voice-Driven Single-Focus Film**:
   - Cut on-screen text by ~80% and reduced full-page transitions from 9 frantic swaps in `45 s` to **5 spacious scenes across `57.5 s`** (`8.0 s–17.0 s` each).
   - Eliminated 100% of programmer/architecture jargon from the screen (`secret.*`, `ai_read`, `不可变 Diff 确认卡`, `0 Redis`, `单台 4核8G`, `FDA 510(k)`) and converted non-focal CRM navigation/lists into wordless SUI skeleton bars.
2. **Re-Weighted Around the Foreign-Trade Boss's #1 Priority (Team Sales Capability)**:
   - Dedicated the first `38 s` (~67% of the film) to solving scattered sales management: overnight missed inquiries & blind 10% price-cut requests (`s1-pain`) → 24h personal AI reception avatar with bargain-redline circuit breaker & 08:00 handover brief (`s2-ai-reception`) → real-time Nine-Moves shield blocking rookie price cuts, followed by a smooth camera pullback into the **Boss's Weekly Team Nine-Moves Capability Board** (`s3-sales-power`) showing top-sales playbook replication across the whole team.
   - Framed `1-minute pure-English PI` (`s4-fast-pi`) briskly in `8 s` as freeing sales reps' hours back to selling, and closed with physical bottom-price isolation + `+$15,400` tax-rebate-reconciled true net profit (`s5-profit-finale`).
3. **Review Pass Polish Applied Before Final Render**:
   - `t=34.0s · s3-sales-power #s3-team-board · excess vertical gap below header → switched to flex-fill rows with balanced spacing`.
   - `t=44.5s · s4-fast-pi #s4-seal · bottom edge of red corporate stamp slightly clipped by paper container → lifted bottom offset to 14px`.

## 3. Weakest Remaining Shot & Future Opportunity
- **Weakest shot**: `s4-fast-pi` (`38.0–40.2 s`) uses stylized dark input cards for chat and legacy templates before the optical laser scan; swapping in an actual cropped screenshot of a messy customer WhatsApp thread + legacy `.xlsx` header from a customer showcase would heighten the documentary contrast even further.
