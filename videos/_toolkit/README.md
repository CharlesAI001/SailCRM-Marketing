# SailCRM Video Toolkit（从 `video-gen` 精选移植 · HyperFrames 适配版）

本目录沉淀了从前置项目 `/Users/charles/workspace/project/video-gen` 甄选、清洗并适配到 **HyperFrames（HTML + CSS + GSAP + WebGL）** 渲染契约的可复用视频资产与动效工具库，供后续重制 `V2 / V4 / V5` 及批量制作新宣传片时直接复用。

> [!TIP]
> 在浏览器直接打开 [preview.html](./preview.html) 即可交互预览全部 **114 个 WebGL GLSL 转场**、**10 种 GSAP 遮罩/叠层转场**、**7 类动能文字动效**、**10 套主题配色** 与 **9 类叙事 SVG 图表**。

---

## 一、目录结构与包含内容

```text
videos/_toolkit/
├── README.md                        # 本说明文档 + 工程防坑契约
├── preview.html                     # 交互式浏览器预览板
├── gl-transition-runner.js          # 原生 WebGL GLSL 转场引擎（零 React 依赖，GSAP 帧同步）
├── motion-kit.js                    # GSAP 过渡/文字/运镜/3D 空间/Lottie 同步/确定性数学库
├── motion-kit.css                   # motion-kit 配套样式表
├── themes-and-charts.js             # 10 套高辨识度配色主题 + 9 类叙事 SVG 图表引擎
├── shaders/
│   ├── gl-transitions.json          # 114 个 MIT 开源 GLSL 转场着色器原始 JSON
│   └── gl-transitions-bundle.js     # 零 fetch 同步加载包（满足 HyperFrames 禁网络请求契约）
├── fonts/                           # 14 个精选高频中英文展示字体（约 8.5 MB）
├── lottie/                          # 10 个轻量 B2B/庆祝微动效 JSON（约 1.4 MB）
└── bgm/                             # 8 首精选 SaaS/科技/Funk/暗夜高管风 BGM + 全量标签目录
```

---

## 二、在 HyperFrames 场景中的用法

> [!IMPORTANT]
> **HyperFrames 路径契约**：单个视频项目（如 `videos/v4-ai-quote/`）内的 HTML 必须引用本项目内相对路径 `assets/...`（不能用 `../` 越界或网络 `fetch`）。因此制作具体视频时，只需把需要用到的单个文件拷贝进该视频的 `assets/`（如 `assets/fonts/`、`assets/toolkit/`、`assets/bgm/`）即可。

### 1) 使用 114 种 WebGL GLSL 转场（图片/截图/Canvas 间丝滑过渡）
```html
<canvas id="t-canvas" width="1920" height="1080" style="position:absolute;inset:0;width:1920px;height:1080px"></canvas>
<script src="assets/toolkit/gl-transitions-bundle.js"></script>
<script src="assets/toolkit/gl-transition-runner.js"></script>
<script>
  const tl = gsap.timeline({ paused: true });
  const runner = SailGLTransition.createRunner({
    canvas: document.getElementById("t-canvas"),
    shader: "CrossZoom", // 也可用 BookFlip / DirectionalWarp / GlitchDisplace / Doorway / WindowBlinds / StarWipe 等
    from: document.getElementById("img-before"), // 支持 <img> / <canvas> / 纯色字符串 "#09090B"
    to: document.getElementById("img-after"),
    width: 1920,
    height: 1080,
  });
  SailGLTransition.attachToTimeline(tl, runner, { at: 2.4, duration: 0.45, ease: "power2.inOut" });
  window.__timelines["s1"] = tl;
</script>
```

**B2B SaaS 高频推荐 GLSL 转场**：
- **杂志/战略风（V3）**：`BookFlip`、`InvertedPageCurl`、`Doorway`、`LinearBlur`、`FilmBurn`
- **极速动能/极客风（V4/V6）**：`CrossZoom`、`DirectionalWarp`、`TangentMotionBlur`、`StarWipe`、`BowTieHorizontal`
- **科技/故障风（AI 扫描/风险拦截）**：`GlitchDisplace`、`GlitchMemories`、`WindowSlice`、`Mosaic`
- **干净办公揭示（V2/Hero）**：`WindowBlinds`、`CircleOpen`、`Radial`、`Box`

### 2) 使用 GSAP 遮罩/文字/运镜库（`SailMotionKit`）
```html
<link rel="stylesheet" href="assets/toolkit/motion-kit.css" />
<script src="assets/toolkit/motion-kit.js"></script>
<script>
  const tl = gsap.timeline({ paused: true });
  // 叠层流光擦除转场（自动在转场窗口外归零，绝不残留遮挡）
  SailMotionKit.transitions.luxuryWipeReveal(tl, document.getElementById("root"), {
    at: 0, duration: 0.42, curtainColor: "#09090B", glowColor: "#A3E635"
  });
  // 荧光笔扫过强调
  SailMotionKit.text.highlightSweep(tl, document.getElementById("headline"), {
    at: 0.5, duration: 0.65, color: "rgba(163, 230, 53, 0.36)"
  });
  // 安全边界运镜（自动按 (Scale-1)/2*100 计算安全缩放，绝不露边）
  SailMotionKit.camera.luxuryMove(tl, document.getElementById("hero-img"), {
    at: 0, duration: 4.0, variant: "driftRight", panPercent: 2.5
  });
  // 确定性 Lottie 帧同步（禁止调用 lottie.play()）
  // SailMotionKit.attachLottieToTimeline(tl, lottieAnim, { at: 3.2, duration: 1.2 });
</script>
```

---

## 三、精选资产清单

### 字体（`fonts/`，共 14 个，8.5 MB）
| 分类 | 文件名 | 适用视觉世界 |
| :--- | :--- | :--- |
| **中文动能黑体** | `DingTalk-JinBuTi.ttf`、`DouyinSansBold.otf`、`SmileySans-Oblique.ttf` | V2 / V4 / V6 巨幅动能标题（免费商用） |
| **杂志黑金衬线** | `PlayfairDisplay-{Regular,Bold,ExtraBold}.ttf` | V3 大师课书卷与黑金战情室 |
| **现代几何无衬线** | `Montserrat-{Regular,Medium,ExtraBold,Black}.ttf`、`Gilroy-HeavyItalic.ttf` | 英文标题、品牌 Slogan、Keynote 封面 |
| **海报/数据/手写** | `Staatliches-Regular.ttf`、`Roboto_Condensed-Bold.ttf`、`Caveat-Bold.ttf` | V5 金融终端大数字、Flike 手写圈注 |

### Lottie 微动效（`lottie/`，共 10 个，1.4 MB）
`confetti.json`（成交/一键填入彩带庆祝）、`star.json`（AI 航标星）、`rocket.json`（增长/出海）、`coins.json` / `money-stack.json` / `money-fly.json`（净利回款点缀）、`clap.json`、`bubble.json`、`boom.json`、`dual_circle_unfold_animation.json`（双圆展开）。

### BGM 精选（`bgm/`，共 8 首，33 MB + `bgm-catalog.json`）
| 文件 | 风格标签 | 推荐适配视频 |
| :--- | :--- | :--- |
| `Energy_Surge.mp3` | Fast / Funk / Bass Guitar / Energetic | 高燃无旁白快片（iBanPay / Supahub 流） |
| `Futuristic_Smart_Home.mp3` | 4/4 Beat / Tech House / Synth | V4 AI 免录单 / 技术演示 |
| `Elegance_in_Motion.mp3` | Deep House / Luxurious / Synth | V5 暗夜老板看板与底价隔离 |
| `Luxury_Groove.mp3` | Deep House / Groovy / Constant | 首页品牌全景 / 高端 B2B 质感 |
| `Progressive_Pulse.mp3` | Light Electronic / Marimba / Mid-Tempo | V2 一镜到底横向空间长河（Flike 流） |
| `Forward_Momentum.mp3` | Corporate / Electric Guitar / Driving | 5 步全链路闭环 / 团队成长叙事 |
| `City_Pulse.mp3` | Indie Rock / Driving Bass / Energetic | 痛点钩子 / 快节奏开场 |
| `Viral_Beat.mp3` | Kick Drum / Fast Electronic / Confident | 短视频强卡点社媒传播 |

> 其余 20+ 首偏温暖人声/民谣/舒缓类 BGM 以及其余装饰性字库仍保留在 `/Users/charles/workspace/project/video-gen`，可按 `bgm/bgm-catalog.json` 随时按需调取。

---

## 四、从 `video-gen` 提炼的 5 条核心视频工程契约（避免踩坑）

1. **转场清晰度契约（Transition Clarity）**
   - 普通转场严格控制在 **8–12 帧（0.27s–0.40s @ 30fps）**，复杂转场不超过 **16 帧（0.53s）**。
   - 两个稳定画面同时 `opacity > 0.35` 的重叠期不超过 **8 帧（0.27s）**。
   - 所有转场遮罩、色条、光带必须在转场窗口之外明确归零（`autoAlpha: 0`），严禁靠 clamp 停留在边缘遮挡后续画面。
2. **转场舒适度契约（Transition Comfort）**
   - **卡点 ≠ 闪屏**：节拍同步意味着让镜头切点落在鼓点上，严禁用全屏白闪/黑闪或 2–8 帧鬼畜快切凑节奏。
3. **图表绘制与阅读分离契约（Chart Animation Separation）**
   - 图表生长/描线动效只占该图表可见生命周期的 **前 35%–45%**；绘制完成后必须保持 **100% 静止挂载**，让观众看清数字与结论。
4. **运镜安全边界公式（Safety Margin Formula）**
   - `最大单侧安全位移(%) = (Scale - 1.0) / 2 × 100`。
   - 直接调用 `SailMotionKit.math.computeSafeScaleForPan(panPercent)` 或 `SailMotionKit.camera.luxuryMove(...)`，永不露黑边。
5. **声画因果延迟映射（Animation → SFX Map）**
   - 拟音主瞬态放在视觉触发点后 **+1 帧（`+0.033s`）**，参考 `SailMotionKit.sfxMap` 轮换 `whoosh` / `whoosh-short` / `pop` / `ping` / `click` / `chime`，避免听觉疲劳。
