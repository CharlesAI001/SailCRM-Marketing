/**
 * SailCRM HyperFrames Themes & Narrative SVG Charts
 * Ported & expanded from video-gen/frontend/web/src/code-driven/skill-assets/style-pack/
 *
 * Includes:
 * - 10 harmonious theme palettes (dark & light) with CSS variable injection
 * - 9 narrative chart blueprints (with beat-by-beat storytelling cues)
 * - Deterministic SVG chart builder (bars, line, waterfall, bullet, donut, radar)
 *   obeying the Chart Animation Separation Contract (draw in first 35%-45%, then hold static)
 */
(function (globalScope) {
  "use strict";

  const THEMES = {
    "slate-cyan": {
      id: "slate-cyan",
      name: "Slate Cyan Control",
      tagline: "冷静的数据中控台（SaaS / 流程演示）",
      background: "#08111f",
      pageGlow:
        "radial-gradient(circle at top left, rgba(56, 189, 248, 0.24), transparent 28%), radial-gradient(circle at top right, rgba(14, 165, 233, 0.18), transparent 26%), linear-gradient(180deg, #08111f 0%, #0f1b2d 100%)",
      panel: "rgba(9, 21, 40, 0.86)",
      panelAlt: "rgba(14, 30, 52, 0.9)",
      border: "rgba(125, 211, 252, 0.22)",
      text: "#e8f2ff",
      muted: "#98abc7",
      accent: "#38bdf8",
      accentAlt: "#22d3ee",
      accentSoft: "rgba(56, 189, 248, 0.14)",
      positive: "#34d399",
      warning: "#fbbf24",
      shadow: "0 30px 80px rgba(3, 10, 23, 0.45)",
      displayFont: '"Montserrat", "Noto Sans SC", sans-serif',
      bodyFont: '"Noto Sans SC", "Inter", sans-serif',
    },
    "cobalt-fog": {
      id: "cobalt-fog",
      name: "Cobalt Fog Strategy",
      tagline: "冷静蓝灰（B2B 策略汇报与亮色工作台）",
      background: "#eef3f8",
      pageGlow:
        "radial-gradient(circle at top left, rgba(59, 130, 246, 0.14), transparent 28%), radial-gradient(circle at bottom right, rgba(96, 165, 250, 0.12), transparent 22%), linear-gradient(180deg, #f4f7fb 0%, #e6edf5 100%)",
      panel: "rgba(252, 254, 255, 0.9)",
      panelAlt: "rgba(232, 239, 247, 0.94)",
      border: "rgba(72, 111, 156, 0.16)",
      text: "#1d2b3a",
      muted: "#62768a",
      accent: "#2563eb",
      accentAlt: "#60a5fa",
      accentSoft: "rgba(37, 99, 235, 0.12)",
      positive: "#0f766e",
      warning: "#ea580c",
      shadow: "0 22px 56px rgba(48, 75, 108, 0.14)",
      displayFont: '"Montserrat", "Noto Sans SC", sans-serif',
      bodyFont: '"Noto Sans SC", "Inter", sans-serif',
    },
    "ink-gold": {
      id: "ink-gold",
      name: "Ink Gold Prestige",
      tagline: "黑金编辑感（大师课 / 战略战情室 / 老板视角）",
      background: "#14110f",
      pageGlow:
        "radial-gradient(circle at top left, rgba(245, 158, 11, 0.18), transparent 24%), radial-gradient(circle at 80% 20%, rgba(251, 191, 36, 0.14), transparent 22%), linear-gradient(180deg, #14110f 0%, #1f1a17 100%)",
      panel: "rgba(26, 22, 19, 0.88)",
      panelAlt: "rgba(38, 31, 27, 0.92)",
      border: "rgba(245, 158, 11, 0.18)",
      text: "#f7efe4",
      muted: "#baa790",
      accent: "#f59e0b",
      accentAlt: "#fbbf24",
      accentSoft: "rgba(245, 158, 11, 0.14)",
      positive: "#84cc16",
      warning: "#f97316",
      shadow: "0 28px 72px rgba(8, 5, 2, 0.48)",
      displayFont: '"Playfair Display", "Noto Sans SC", serif',
      bodyFont: '"Noto Sans SC", sans-serif',
    },
    "midnight-lime": {
      id: "midnight-lime",
      name: "Midnight Lime Terminal",
      tagline: "深色终端感（AI 规则 / 自动化 / 增长实验）",
      background: "#07110b",
      pageGlow:
        "radial-gradient(circle at 18% 18%, rgba(163, 230, 53, 0.22), transparent 24%), radial-gradient(circle at 84% 10%, rgba(74, 222, 128, 0.18), transparent 22%), linear-gradient(180deg, #07110b 0%, #0d1b12 100%)",
      panel: "rgba(10, 23, 16, 0.88)",
      panelAlt: "rgba(15, 31, 22, 0.92)",
      border: "rgba(163, 230, 53, 0.2)",
      text: "#efffe8",
      muted: "#9fbaaa",
      accent: "#a3e635",
      accentAlt: "#4ade80",
      accentSoft: "rgba(163, 230, 53, 0.14)",
      positive: "#22c55e",
      warning: "#facc15",
      shadow: "0 30px 80px rgba(1, 8, 4, 0.5)",
      displayFont: '"Montserrat", "DingTalk JinBuTi", "Noto Sans SC", sans-serif',
      bodyFont: '"Noto Sans SC", monospace',
    },
    "neon-grid": {
      id: "neon-grid",
      name: "Neon Grid Signal",
      tagline: "高对比深底霓虹青紫（AI 扫描 / 快节奏转场）",
      background: "#050816",
      pageGlow:
        "radial-gradient(circle at 15% 20%, rgba(45, 212, 191, 0.24), transparent 24%), radial-gradient(circle at 80% 12%, rgba(168, 85, 247, 0.24), transparent 24%), linear-gradient(180deg, #050816 0%, #0b1230 100%)",
      panel: "rgba(9, 15, 35, 0.86)",
      panelAlt: "rgba(15, 24, 54, 0.92)",
      border: "rgba(96, 165, 250, 0.22)",
      text: "#eff6ff",
      muted: "#a8b7df",
      accent: "#2dd4bf",
      accentAlt: "#a855f7",
      accentSoft: "rgba(45, 212, 191, 0.14)",
      positive: "#4ade80",
      warning: "#f59e0b",
      shadow: "0 28px 80px rgba(2, 5, 18, 0.5)",
      displayFont: '"Montserrat", "Noto Sans SC", sans-serif',
      bodyFont: '"Noto Sans SC", sans-serif',
    },
    "forest-ledger": {
      id: "forest-ledger",
      name: "Forest Ledger Report",
      tagline: "财报与里程碑复盘（稳健盈利 / 经营总账）",
      background: "#eef1ea",
      pageGlow:
        "radial-gradient(circle at top left, rgba(22, 163, 74, 0.12), transparent 28%), radial-gradient(circle at bottom right, rgba(132, 204, 22, 0.11), transparent 25%), linear-gradient(180deg, #f2f5ef 0%, #e6ebdf 100%)",
      panel: "rgba(253, 254, 251, 0.88)",
      panelAlt: "rgba(236, 241, 232, 0.94)",
      border: "rgba(62, 94, 59, 0.18)",
      text: "#1f2b1d",
      muted: "#65735d",
      accent: "#15803d",
      accentAlt: "#65a30d",
      accentSoft: "rgba(21, 128, 61, 0.1)",
      positive: "#16a34a",
      warning: "#ca8a04",
      shadow: "0 24px 60px rgba(56, 76, 47, 0.16)",
      displayFont: '"Playfair Display", "Noto Sans SC", serif',
      bodyFont: '"Noto Sans SC", sans-serif',
    },
    "paper-coral": {
      id: "paper-coral",
      name: "Paper Coral Briefing",
      tagline: "浅纸感解说（字幕 + 业务场景说明并存）",
      background: "#f8f4ee",
      pageGlow:
        "radial-gradient(circle at top left, rgba(251, 146, 60, 0.16), transparent 28%), radial-gradient(circle at top right, rgba(244, 114, 182, 0.1), transparent 22%), linear-gradient(180deg, #fbf8f3 0%, #f3ece2 100%)",
      panel: "rgba(255, 252, 247, 0.9)",
      panelAlt: "rgba(246, 237, 227, 0.94)",
      border: "rgba(156, 91, 71, 0.16)",
      text: "#30231d",
      muted: "#7e685d",
      accent: "#f97316",
      accentAlt: "#fb7185",
      accentSoft: "rgba(249, 115, 22, 0.12)",
      positive: "#65a30d",
      warning: "#d97706",
      shadow: "0 24px 60px rgba(110, 80, 55, 0.16)",
      displayFont: '"Playfair Display", "Noto Sans SC", serif',
      bodyFont: '"Noto Sans SC", sans-serif',
    },
    "sand-amber": {
      id: "sand-amber",
      name: "Sand Amber Editorial",
      tagline: "温暖米沙金棕（杂志感封面与方法论）",
      background: "#f4efe6",
      pageGlow:
        "radial-gradient(circle at top left, rgba(217, 119, 6, 0.14), transparent 30%), radial-gradient(circle at top right, rgba(146, 64, 14, 0.12), transparent 25%), linear-gradient(180deg, #f7f2ea 0%, #efe7d9 100%)",
      panel: "rgba(255, 250, 243, 0.88)",
      panelAlt: "rgba(246, 237, 223, 0.92)",
      border: "rgba(146, 64, 14, 0.16)",
      text: "#33231a",
      muted: "#7c6553",
      accent: "#c2410c",
      accentAlt: "#d97706",
      accentSoft: "rgba(194, 65, 12, 0.11)",
      positive: "#3f6212",
      warning: "#b45309",
      shadow: "0 26px 68px rgba(99, 61, 17, 0.18)",
      displayFont: '"Playfair Display", "Noto Sans SC", serif',
      bodyFont: '"Noto Sans SC", sans-serif',
    },
    "rose-stone": {
      id: "rose-stone",
      name: "Rose Stone Magazine",
      tagline: "杂志化封面与人物故事页",
      background: "#1f1620",
      pageGlow:
        "radial-gradient(circle at top left, rgba(244, 114, 182, 0.24), transparent 28%), radial-gradient(circle at bottom right, rgba(251, 113, 133, 0.18), transparent 24%), linear-gradient(180deg, #1f1620 0%, #2a1d2c 100%)",
      panel: "rgba(43, 30, 45, 0.86)",
      panelAlt: "rgba(58, 39, 57, 0.9)",
      border: "rgba(251, 182, 206, 0.18)",
      text: "#fceff5",
      muted: "#d4b8c8",
      accent: "#fb7185",
      accentAlt: "#f472b6",
      accentSoft: "rgba(251, 113, 133, 0.14)",
      positive: "#6ee7b7",
      warning: "#f59e0b",
      shadow: "0 30px 78px rgba(17, 9, 19, 0.42)",
      displayFont: '"Playfair Display", "Noto Sans SC", serif',
      bodyFont: '"Noto Sans SC", sans-serif',
    },
    "terracotta-olive": {
      id: "terracotta-olive",
      name: "Terracotta Olive Habitat",
      tagline: "暖感自然系（案例故事与阶段复盘）",
      background: "#f3ede4",
      pageGlow:
        "radial-gradient(circle at 16% 16%, rgba(194, 65, 12, 0.16), transparent 26%), radial-gradient(circle at 82% 18%, rgba(101, 163, 13, 0.14), transparent 24%), linear-gradient(180deg, #f6f0e8 0%, #ece2d5 100%)",
      panel: "rgba(255, 251, 246, 0.88)",
      panelAlt: "rgba(242, 230, 217, 0.94)",
      border: "rgba(115, 88, 61, 0.16)",
      text: "#31231d",
      muted: "#7d6959",
      accent: "#c2410c",
      accentAlt: "#65a30d",
      accentSoft: "rgba(194, 65, 12, 0.11)",
      positive: "#4d7c0f",
      warning: "#d97706",
      shadow: "0 24px 58px rgba(109, 79, 52, 0.16)",
      displayFont: '"Playfair Display", "Noto Sans SC", serif',
      bodyFont: '"Noto Sans SC", sans-serif',
    },
  };

  /** 9 Narrative Chart Blueprints (from video-gen style-pack/charts/*.ts) */
  const CHART_BLUEPRINTS = {
    "delta-waterfall": {
      id: "delta-waterfall",
      name: "Delta Waterfall（净利拆解瀑布图）",
      type: "waterfall",
      description: "适合把最终毛利/净利拆解为多个正向贡献和负向扣减（非常适合 SailCRM 老板看账 V5）。",
      labels: ["签单总额", "工厂底价", "国际海运", "退税补贴", "汇损费用", "实算净利"],
      data: [48.5, -26.2, -4.1, 3.2, -1.0, 20.4],
      narrativeBeats: [
        { label: "Overview", focus: "先给出签单基线与最终净利结果。" },
        { label: "Cost Drivers", focus: "逐项拆开采购底价与海运成本。" },
        { label: "Positive Lift", focus: "突出退税或高毛利附加项。" },
        { label: "Takeaway", focus: "锁死实算净利数字并稳停阅读。" },
      ],
    },
    "brand-radar": {
      id: "brand-radar",
      name: "Profile Radar（多维能力雷达图）",
      type: "radar",
      description: "适合展示九招团队能力矩阵或客户画像多维评分（每维名称保持 2-4 字）。",
      labels: ["背调", "开发", "破冰", "控价", "复购"],
      data: [86, 74, 82, 91, 79],
    },
    "bar-race-lite": {
      id: "bar-race-lite",
      name: "Bar Race Lite（业务排行演变图）",
      type: "bars",
      description: "适合对比团队成员业绩、渠道转化或市场增量排名变化。",
      labels: ["独立子域 EDM", "官网背调直联", "社媒跟进", "展会沉淀", "老客转介绍"],
      data: [92, 86, 79, 68, 61],
      secondaryData: [48, 52, 64, 60, 55],
      narrativeBeats: [
        { label: "Starting Rank", focus: "先展示初始排名。" },
        { label: "Reorder", focus: "中段触发名次反超，并在反转瞬间停顿。" },
        { label: "Final Board", focus: "定格最终榜单。" },
      ],
    },
    "growth-line": {
      id: "growth-line",
      name: "Growth Curve（增长折线图）",
      type: "line",
      description: "适合展示月度回款、毛利率或询盘转化趋势。",
      labels: ["M1", "M2", "M3", "M4", "M5", "M6", "M7"],
      data: [28, 36, 33, 52, 58, 71, 86],
    },
    "guided-trend": {
      id: "guided-trend",
      name: "Guided Trend Reveal（分段注释趋势图）",
      type: "line",
      description: "折线按讲解节奏逐段绘制，并在拐点与峰值位置补注释。",
      labels: ["Q1", "Q2", "Q3", "Q4", "Q5", "Q6"],
      data: [24, 32, 48, 44, 67, 88],
      narrativeBeats: [
        { label: "Overview", focus: "先看整体趋势，不一次性塞满标签。" },
        { label: "Dip", focus: "解释中段回落原因。" },
        { label: "Peak", focus: "单独高亮拐点与峰值。" },
      ],
    },
    "progress-bullet": {
      id: "progress-bullet",
      name: "Progress Bullet（KPI 目标子弹图）",
      type: "bullet",
      description: "同屏呈现目标线、当前完成度与上期基准值，适合团队 KPI 复盘。",
      labels: ["有效背调", "报价转化", "净回款率"],
      data: [82, 68, 76],
      target: 85,
      secondaryData: [52, 44, 58],
    },
    "mix-donut": {
      id: "mix-donut",
      name: "Channel Mix（构成占比环图）",
      type: "donut",
      description: "适合展示渠道/成本/币种构成，严格控制在 3-5 个切片。",
      labels: ["USD 结汇", "EUR 结汇", "CNY 采购", "物流杂费"],
      data: [44, 26, 20, 10],
    },
    "milestone-timeline": {
      id: "milestone-timeline",
      name: "Milestone Timeline（阶段里程碑轴）",
      type: "timeline",
      description: "适合讲外贸 5 步闭环或企业私有库零迁移演进路线。",
      labels: ["找买家", "深背调", "AI 报价", "排产装柜", "算净利"],
      data: [20, 40, 60, 80, 100],
    },
    "reach-bars": {
      id: "reach-bars",
      name: "Reach Snapshot（横向对比柱图）",
      type: "bars",
      description: "适合产品模块或渠道触达横向对比。",
      labels: ["AI 背调", "独立 EDM", "报价 PI", "底价隔离", "老板看板"],
      data: [88, 82, 95, 90, 86],
    },
  };

  function applyThemeCssVars(el, themeId) {
    const t = THEMES[themeId] || THEMES["slate-cyan"];
    const vars = {
      "--smk-bg": t.background,
      "--smk-glow": t.pageGlow,
      "--smk-panel": t.panel,
      "--smk-panel-alt": t.panelAlt,
      "--smk-border": t.border,
      "--smk-text": t.text,
      "--smk-muted": t.muted,
      "--smk-accent": t.accent,
      "--smk-accent-alt": t.accentAlt,
      "--smk-accent-soft": t.accentSoft,
      "--smk-positive": t.positive,
      "--smk-warning": t.warning,
      "--smk-shadow": t.shadow,
      "--smk-font-display": t.displayFont,
      "--smk-font-body": t.bodyFont,
    };
    Object.keys(vars).forEach((k) => el.style.setProperty(k, vars[k]));
    return t;
  }

  /**
   * Render a crisp deterministic SVG chart at normalized progress [0..1].
   * Contract reminder: drive `progress` to 1.0 during the first 35%-45% of the visible phase,
   * then hold at 1.0 so the viewer can read the chart cleanly!
   */
  function renderSvgChart(containerEl, chartSpec, themeOrId, progress) {
    const p = Math.max(0, Math.min(1, Number(progress ?? 1)));
    const theme = typeof themeOrId === "string" ? THEMES[themeOrId] || THEMES["slate-cyan"] : themeOrId || THEMES["slate-cyan"];
    const spec = typeof chartSpec === "string" ? CHART_BLUEPRINTS[chartSpec] : chartSpec;
    if (!spec) return;

    const type = spec.type || "bars";
    const labels = spec.labels || [];
    const data = spec.data || [];

    if (type === "line") {
      const W = 560, H = 240, padX = 36, padY = 28;
      const max = Math.max(...data, 1);
      const min = Math.min(...data, 0);
      const range = Math.max(1, max - min);
      const pts = data.map((v, i) => {
        const x = padX + (i / Math.max(1, data.length - 1)) * (W - padX * 2);
        const y = H - padY - ((v - min) / range) * (H - padY * 2);
        return [x, y];
      });
      const poly = pts.map((pt) => pt.join(",")).join(" ");
      const dots = pts
        .map(([x, y], i) => {
          const thresh = i / Math.max(1, pts.length - 1);
          const vis = p >= thresh ? 1 : 0;
          return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${i % 2 ? theme.accentAlt : theme.accent}" opacity="${vis}"/>
            <text x="${x.toFixed(1)}" y="${H - 6}" text-anchor="middle" fill="${theme.muted}" font-size="13">${labels[i] || ""}</text>`;
        })
        .join("");

      containerEl.innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%;overflow:visible">
        <line x1="${padX}" y1="${H - padY}" x2="${W - padX}" y2="${H - padY}" stroke="${theme.border}" stroke-width="1.5"/>
        <polyline points="${poly}" fill="none" stroke="${theme.accent}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - p).toFixed(4)}"/>
        ${dots}
      </svg>`;
      return;
    }

    if (type === "donut") {
      const total = data.reduce((a, b) => a + Math.abs(b), 0) || 1;
      const colors = [theme.accent, theme.accentAlt, theme.positive, theme.warning, theme.muted];
      const r = 74, circ = 2 * Math.PI * r;
      let acc = 0;
      const slices = data
        .map((v, i) => {
          const frac = (Math.abs(v) / total) * p;
          const dash = frac * circ;
          const offset = -acc * circ;
          acc += frac;
          return `<circle cx="110" cy="110" r="${r}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="26" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" transform="rotate(-90 110 110)"/>`;
        })
        .join("");
      const legend = labels
        .map((lb, i) => `<div style="display:flex;align-items:center;gap:8px;font-size:14px;color:${theme.text}"><span style="width:10px;height:10px;border-radius:99px;background:${colors[i % colors.length]}"></span><span>${lb}</span><strong style="margin-left:auto;color:${theme.muted}">${data[i]}%</strong></div>`)
        .join("");
      containerEl.innerHTML = `<div style="display:flex;align-items:center;gap:24px;width:100%;height:100%">
        <svg viewBox="0 0 220 220" style="width:200px;height:200px;flex:none">${slices}</svg>
        <div style="display:grid;gap:10px;flex:1">${legend}</div>
      </div>`;
      return;
    }

    if (type === "radar") {
      const cx = 140, cy = 120, R = 82, n = data.length || 5;
      const max = Math.max(...data, 100);
      const ring = [0.33, 0.66, 1]
        .map((scale) => {
          const pts = Array.from({ length: n }, (_, i) => {
            const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
            return `${(cx + Math.cos(ang) * R * scale).toFixed(1)},${(cy + Math.sin(ang) * R * scale).toFixed(1)}`;
          }).join(" ");
          return `<polygon points="${pts}" fill="none" stroke="${theme.border}" stroke-width="1.2"/>`;
        })
        .join("");
      const dataPts = data
        .map((v, i) => {
          const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
          const dist = (v / max) * R * p;
          return `${(cx + Math.cos(ang) * dist).toFixed(1)},${(cy + Math.sin(ang) * dist).toFixed(1)}`;
        })
        .join(" ");
      const lbls = labels
        .map((lb, i) => {
          const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
          const x = cx + Math.cos(ang) * (R + 22);
          const y = cy + Math.sin(ang) * (R + 18);
          return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="${theme.text}" font-size="13" font-weight="600">${lb}</text>`;
        })
        .join("");
      containerEl.innerHTML = `<svg viewBox="0 0 280 240" style="width:100%;height:100%">${ring}<polygon points="${dataPts}" fill="${theme.accentSoft}" stroke="${theme.accent}" stroke-width="3"/>${lbls}</svg>`;
      return;
    }

    if (type === "waterfall") {
      const W = 560, H = 240, padX = 24, padY = 28;
      const maxVal = Math.max(...data.map((d) => Math.abs(d)), 1) * 1.15;
      const colW = (W - padX * 2) / data.length;
      let running = 0;
      const bars = data
        .map((v, i) => {
          const isTotal = i === 0 || i === data.length - 1;
          const start = isTotal ? 0 : running;
          const end = isTotal ? v : running + v;
          if (!isTotal) running = end;
          const hi = Math.max(start, end);
          const lo = Math.min(start, end);
          const barH = Math.max(4, ((hi - lo) / maxVal) * (H - padY * 2) * p);
          const y = H - padY - (lo / maxVal) * (H - padY * 2) - barH;
          const x = padX + i * colW + colW * 0.18;
          const bw = colW * 0.64;
          const fill = isTotal ? theme.accent : v >= 0 ? theme.positive : theme.warning;
          return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${barH.toFixed(1)}" rx="6" fill="${fill}"/>
            <text x="${(x + bw / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" fill="${theme.text}" font-size="12" font-weight="700">${v > 0 && !isTotal ? "+" : ""}${v}</text>
            <text x="${(x + bw / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle" fill="${theme.muted}" font-size="12">${labels[i] || ""}</text>`;
        })
        .join("");
      containerEl.innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%">${bars}</svg>`;
      return;
    }

    // Default: Horizontal bars / bullet
    const max = Math.max(...data, ...(spec.secondaryData || []), spec.target || 0, 1);
    const rows = data
      .map((val, i) => {
        const pct = ((val / max) * 100 * p).toFixed(1);
        const targetLine = spec.target
          ? `<div style="position:absolute;top:-3px;bottom:-3px;left:${((spec.target / max) * 100).toFixed(1)}%;width:3px;background:${theme.text};border-radius:2px"></div>`
          : "";
        return `<div style="display:grid;gap:6px">
          <div style="display:flex;justify-content:space-between;font-size:15px;color:${theme.text}">
            <span>${labels[i] || "Item " + (i + 1)}</span>
            <strong style="font-variant-numeric:tabular-nums;color:${theme.accent}">${Math.round(val * p)}</strong>
          </div>
          <div style="position:relative;height:14px;border-radius:999px;background:${theme.accentSoft};overflow:visible">
            <div style="height:100%;width:${pct}%;border-radius:999px;background:${i % 2 ? theme.accentAlt : theme.accent}"></div>
            ${targetLine}
          </div>
        </div>`;
      })
      .join("");
    containerEl.innerHTML = `<div style="display:grid;gap:14px;width:100%">${rows}</div>`;
  }

  const api = {
    THEMES,
    CHART_BLUEPRINTS,
    applyThemeCssVars,
    renderSvgChart,
  };

  globalScope.SailStyleKit = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
