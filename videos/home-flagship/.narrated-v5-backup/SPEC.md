# SailCRM 官网首页宣传片 v5 · 老板视角真人口播与极简高直观规格书（SPEC.md）

GOAL:    面向外贸企业老板，以从容有信任感的中文真人口播驱动叙事，将屏幕文字砍掉 80%、彻底清除代码黑话，用 67% 核心篇幅打透老板最关心的「团队销售能力（AI 数字分身夜守 + 九招教练拦砍价 + 每周团队复盘复制销冠）」，辅以「1 分钟免录单出纯正英文 PI」与「底价物理隔离 + 含退税真净利」，一眼即懂、过目不忘。
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps
TIME:    57.50 s x 30 fps = 1725 frames (5 long-breathing scenes, 8.0s–17.0s per scene)
VOICES:  Dual Seed-TTS 3.0 Master Editions:
         - Male Edition (`renders/sailcrm-home-flagship-male.mp4`): `ICL_uranus_male_zh_1048_vlog_tob_v3`（商务男声 · 沉稳顾问）
         - Female Edition (`renders/sailcrm-home-flagship-female.mp4`): `multi_female_zhixingnv_v3_uranus_bigtts`（知性女声 · 干练清晰）
LOOK:    3-Act Executive Clarity Arc + SUI Wordless Skeleton Chrome:
         - Act I (s1-pain, 0.00–8.80s, Pearl Daylight #F6F9FF): Single-focus scattered-team crisis (02:30 unmonitored inquiries -> daytime 10% price-cut panic & collapsing margin bar) -> sapphire circular portal at 8.28–8.80s;
         - Act II (s2-ai-reception -> s3-sales-power -> s4-fast-pi -> s5A-profit, 8.80–53.20s, Deep-Ocean OS Stage #061024): Authentic 68px nav rail + wordless skeleton sidebars isolating ONE hero interaction per frame;
         - Act III (s5B-finale, 53.20–57.50s, Pearl Daylight Victory #F6F9FF): Emerald-sapphire iris opens from +$15,400 net profit onto performed 3-Sail SailCRM lockup, team-building claim & CTA held cleanly to 57.50s.
SOUND:   - Voiceover (`assets/vo/male|female/vo-*.mp3`) at 1.0 gain, clear center stage with >= 0.45s natural breath gaps between acts;
         - Mid-tempo corporate momentum BGM (`assets/bgm/forward-momentum.mp3`, 106.9 BPM) ducked cleanly to 0.15 under speech with a 2.6 kHz vocal-clarity EQ pocket, swelling to 0.32 on the end card;
         - 10 restrained causal UI SFX cues (0.30–0.44 gain) strictly subservient to the voice.
SHOTS:   - s1-pain (0.00–8.80s): Frame 0 cover ("外贸团队还在靠散养？" + single 02:30 missed-inquiry counter) -> 4.24s flips in-place to daytime buyer 10% bargain & rookie "申请降价 10%？" button with margin bar dropping 28.6% -> 8.2% -> sapphire portal!
         - s2-ai-reception (8.80–21.00s): Single-focus CRM reception window (wordless skeleton list on left): 02:34 personal AI avatar replies in human tone -> buyer asks 10% cut -> redline circuit breaker snaps shut -> 08:00 morning handover brief rises!
         - s3-sales-power (21.00–38.00s): Beat 3A (21.00–30.40s) Nine-Moves shield blocks rookie 10% price-cut button -> Move 5 500-unit rebate strategy wins $48,500 deal at 28.6% gross margin -> Beat 3B (30.40–38.00s) camera pulls back smoothly into Boss's Weekly Team Nine-Moves Capability Board (Top Sales Lisa 94 -> Rookie Chen 62->86 ↑ -> Rep Wang coached by AI)!
         - s4-fast-pi (38.00–46.00s): Chat + Legacy Sheet glide into optical viewfinder -> cyan laser sweeps top-to-bottom revealing stamped pure-English PROFORMA INVOICE ($48,500.00) flanked by "40分钟手抄" (crossed out) -> "1分钟直出 · 0残留汉字"!
         - s5-profit-finale (46.00–57.50s): Beat 5A (46.00–53.20s) clean 2-card Boss vs Rep comparison: left Rep view physically locks factory/cost & blocks AI prompt probing; right Boss view spotlights giant emerald "+$15,400 实算真净利" (营收 − 成本 + 退税 − 港杂) -> Beat 5B (53.20–57.50s) iris opens onto performed SailCRM lockup + "告别个人散养，用一套 AI 体系带出外贸铁军" + CTA button & sailcrm.cn.
BANNED:  - Programmer/architecture jargon on screen (`secret.*`, `ai_read`, `不可变 Diff`, `0 Redis`, `4核8G`, `FDA 510(k)`);
         - Multi-corner 4-card scatter grids, 3-row Word tables, or 3-card directory table-of-contents slides;
         - Dual-topic split screens (e.g. buyer dossier fighting live chat simultaneously) or walls of English sentences inside chat/coaching cards;
         - Uniform 29px bold text walls without skeleton-bar hierarchy, text < 29px, raw emojis, or frantic < 4s full-page cuts.
