/**
 * SailCRM HyperFrames Motion, Transition & Camera Kit
 * Ported & curated from video-gen/frontend/web/src/code-driven/
 * (transition-pack, effects-pack, components/transitions, components/text-animations,
 *  components/media-animations, components/effects, and production contracts)
 *
 * Strictly obeys the HyperFrames Render Contract:
 * - 100% deterministic (seeded math only, no wall-clock calls, no timers, no infinite repeats)
 * - Every animation attaches directly to a paused GSAP timeline (`gsap.timeline({ paused: true })`)
 * - Never tweens display/visibility on `.clip` elements (uses autoAlpha on inner layers)
 * - Respects Transition Clarity Contract (overlays always return to autoAlpha: 0 outside window)
 */
(function (globalScope) {
  "use strict";

  const PI = Math.PI;

  /* =========================================================================
   * 1. DETERMINISTIC MATH, EASING & SAFETY FORMULAS
   * ========================================================================= */
  function clamp01(value) {
    return Math.max(0, Math.min(1, value));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(edge0, edge1, value) {
    const x = clamp01((value - edge0) / (edge1 - edge0));
    return x * x * (3 - 2 * x);
  }

  function cosInterpolation(value) {
    return -Math.cos(clamp01(value) * PI) / 2 + 0.5;
  }

  function rand01(x, y) {
    const dot = x * 12.9898 + y * 78.233;
    const s = Math.sin(dot) * 43758.5453;
    return s - Math.floor(s);
  }

  function voronoi(x, y) {
    const px = Math.floor(x);
    const py = Math.floor(y);
    const fx = x - px;
    const fy = y - py;
    let result = 8;
    for (let j = -1; j <= 1; j += 1) {
      for (let i = -1; i <= 1; i += 1) {
        const rx = i - fx + rand01(px + i, py + j);
        const ry = j - fy + rand01(px + i, py + j);
        result = Math.min(result, rx * rx + ry * ry);
      }
    }
    return Math.sqrt(result);
  }

  function glitchEase1(value) {
    if (value <= 0) return 0;
    if (value >= 1) return 1;
    if (value < 0.5) return 0.5 * Math.pow(2, 20 * value - 10);
    return -0.5 * Math.pow(2, 10 - value * 20) + 1;
  }

  function glitchEase2(value) {
    return value >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp01(value));
  }

  /**
   * Ken Burns / Pan Safety Margin Formula (from video-gen estate_produce):
   * Maximum safe single-side translate (%) for a given scale so edges never expose background.
   */
  function computeSafePanPercent(scale) {
    return Math.max(0, ((Number(scale) - 1) / 2) * 100);
  }

  function computeSafeScaleForPan(panPercent) {
    return 1 + (Math.abs(Number(panPercent)) * 2) / 100;
  }

  /** Deterministic stagger index order: "forward" | "reverse" | "center" | "random" */
  function resolveStaggerOrder(index, total, order, seed) {
    const mode = order || "forward";
    if (mode === "reverse") return total - 1 - index;
    if (mode === "center") return Math.abs(index - Math.floor((total - 1) / 2));
    if (mode === "random") {
      const indices = Array.from({ length: total }, (_, i) => i);
      const s = Number(seed || 17);
      for (let i = indices.length - 1; i > 0; i -= 1) {
        const j = Math.floor(rand01(i + s, s * 3.17) * (i + 1));
        const tmp = indices[i];
        indices[i] = indices[j];
        indices[j] = tmp;
      }
      return indices.indexOf(index);
    }
    return index;
  }

  /** Helper: ensure an overlay layer exists inside hostEl */
  function createOverlay(hostEl, className) {
    const el = document.createElement("div");
    el.className = "smk-overlay" + (className ? " " + className : "");
    hostEl.appendChild(el);
    return el;
  }

  /* =========================================================================
   * 2. TRANSITIONS (Curated Overlays + Reveal Wipes)
   *    Contract: normal transitions 0.27s-0.40s (8-12f @30fps), complex <= 0.53s (16f)
   * ========================================================================= */
  const transitions = {
    /**
     * Twin curtains opening from center (from CinematicDoors.tsx)
     */
    cinematicDoors(tl, hostEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.45;
      const color = o.color || "rgba(9, 9, 11, 0.94)";

      const overlay = createOverlay(hostEl, "smk-doors");
      const left = document.createElement("div");
      const right = document.createElement("div");
      left.className = "smk-fill smk-door-left";
      right.className = "smk-fill smk-door-right";
      left.style.background = color;
      right.style.background = color;
      overlay.appendChild(left);
      overlay.appendChild(right);

      const proxy = { p: 0 };
      const apply = (p) => {
        const doorEdge = lerp(50, 0, p);
        left.style.clipPath = `inset(0 ${100 - doorEdge}% 0 0)`;
        right.style.clipPath = `inset(0 0 0 ${100 - doorEdge}%)`;
        overlay.style.opacity = p < 0.8 ? String(lerp(1, 0.3, p / 0.8)) : String(lerp(0.3, 0, (p - 0.8) / 0.2));
      };

      tl.set(overlay, { autoAlpha: 0 }, 0);
      tl.set(overlay, { autoAlpha: 1 }, at);
      tl.fromTo(
        proxy,
        { p: 0 },
        { p: 1, duration, ease: o.ease || "power3.inOut", onUpdate: () => apply(proxy.p) },
        at
      );
      tl.set(overlay, { autoAlpha: 0 }, at + duration + 0.01);
      return overlay;
    },

    /**
     * Cinema letterbox bars opening vertically (from CinematicFraming.tsx)
     */
    cinematicFraming(tl, hostEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.45;
      const color = o.color || "rgba(8, 15, 28, 0.92)";
      const insetPct = o.insetPct ?? 36;

      const overlay = createOverlay(hostEl, "smk-framing");
      const topBar = document.createElement("div");
      const botBar = document.createElement("div");
      const veil = document.createElement("div");
      topBar.className = "smk-bar-top";
      botBar.className = "smk-bar-bottom";
      veil.className = "smk-fill";
      Object.assign(topBar.style, { left: 0, right: 0, top: 0, height: `${insetPct}%`, background: color });
      Object.assign(botBar.style, { left: 0, right: 0, bottom: 0, height: `${insetPct}%`, background: color });
      veil.style.background = "rgba(0,0,0,0.32)";
      overlay.append(veil, topBar, botBar);

      const proxy = { p: 0 };
      const apply = (p) => {
        const h = lerp(insetPct, 0, p);
        topBar.style.height = `${h}%`;
        botBar.style.height = `${h}%`;
        veil.style.opacity = String(1 - p);
        overlay.style.opacity = p < 0.85 ? String(lerp(1, 0.5, p / 0.85)) : String(lerp(0.5, 0, (p - 0.85) / 0.15));
      };

      tl.set(overlay, { autoAlpha: 0 }, 0);
      tl.set(overlay, { autoAlpha: 1 }, at);
      tl.fromTo(
        proxy,
        { p: 0 },
        { p: 1, duration, ease: o.ease || "power3.out", onUpdate: () => apply(proxy.p) },
        at
      );
      tl.set(overlay, { autoAlpha: 0 }, at + duration + 0.01);
      return overlay;
    },

    /**
     * Architectural slanted blade sweep (from GeometricSpaceSplit.tsx)
     */
    geometricSpaceSplit(tl, hostEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.42;
      const color = o.color || "#09090B";

      const overlay = createOverlay(hostEl, "smk-geo-split");
      const blade = document.createElement("div");
      blade.className = "smk-fill smk-geo-blade";
      blade.style.background = color;
      overlay.appendChild(blade);

      const proxy = { p: 0 };
      const apply = (p) => {
        const edge = lerp(145, -35, p);
        blade.style.clipPath = `polygon(${edge - 35}% 0%, ${edge}% 0%, ${edge - 22}% 100%, ${edge - 57}% 100%)`;
      };

      tl.set(overlay, { autoAlpha: 0 }, 0);
      tl.set(overlay, { autoAlpha: 1 }, at);
      tl.fromTo(
        proxy,
        { p: 0 },
        { p: 1, duration, ease: o.ease || "power4.out", onUpdate: () => apply(proxy.p) },
        at
      );
      tl.set(overlay, { autoAlpha: 0 }, at + duration + 0.01);
      return overlay;
    },

    /**
     * Dark curtain wipe with luminous leading edge beam (from LuxuryWipeReveal.tsx)
     */
    luxuryWipeReveal(tl, hostEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.45;
      const curtainColor = o.curtainColor || "rgba(15, 18, 28, 0.96)";
      const glowColor = o.glowColor || "rgba(163, 230, 53, 0.95)";

      const overlay = createOverlay(hostEl, "smk-luxury-wipe");
      const curtain = document.createElement("div");
      const beam = document.createElement("div");
      curtain.className = "smk-fill smk-wipe-curtain";
      beam.className = "smk-wipe-beam";
      curtain.style.background = curtainColor;
      Object.assign(beam.style, {
        top: 0,
        bottom: 0,
        width: "4%",
        background: `linear-gradient(90deg, transparent 0%, ${glowColor} 50%, transparent 100%)`,
        filter: "blur(3px)",
      });
      overlay.append(curtain, beam);

      const proxy = { p: 0 };
      const apply = (p) => {
        const wipeLeft = lerp(0, 100, p);
        curtain.style.clipPath = `inset(0 0 0 ${wipeLeft}%)`;
        beam.style.left = `${wipeLeft - 2}%`;
        const beamAlpha = p < 0.12 ? p / 0.12 : p > 0.88 ? (1 - p) / 0.12 : 1;
        beam.style.opacity = String(clamp01(beamAlpha));
      };

      tl.set(overlay, { autoAlpha: 0 }, 0);
      tl.set(overlay, { autoAlpha: 1 }, at);
      tl.fromTo(
        proxy,
        { p: 0 },
        { p: 1, duration, ease: o.ease || "power2.out", onUpdate: () => apply(proxy.p) },
        at
      );
      tl.set(overlay, { autoAlpha: 0 }, at + duration + 0.01);
      return overlay;
    },

    /**
     * Circular aperture unmasking overlay (from IrisCircleReveal.tsx)
     */
    irisCircleReveal(tl, hostEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.48;
      const color = o.color || "rgba(9, 9, 11, 0.96)";
      const cx = o.cx ?? 50;
      const cy = o.cy ?? 50;

      const overlay = createOverlay(hostEl, "smk-iris-overlay");
      overlay.style.background = color;

      const proxy = { p: 0 };
      const apply = (p) => {
        const r = lerp(0, 150, p);
        const mask = `radial-gradient(circle at ${cx}% ${cy}%, transparent ${r}%, black ${r + 1.2}%)`;
        overlay.style.webkitMaskImage = mask;
        overlay.style.maskImage = mask;
      };

      tl.set(overlay, { autoAlpha: 0 }, 0);
      tl.set(overlay, { autoAlpha: 1 }, at);
      tl.fromTo(
        proxy,
        { p: 0 },
        { p: 1, duration, ease: o.ease || "power3.inOut", onUpdate: () => apply(proxy.p) },
        at
      );
      tl.set(overlay, { autoAlpha: 0 }, at + duration + 0.01);
      return overlay;
    },

    /**
     * Optical depth-of-field mist + vignette pulse (from DofFocusPull.tsx)
     */
    dofFocusPull(tl, hostEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.40;
      const mistColor = o.mistColor || "rgba(220, 226, 238, 0.85)";
      const peakMist = o.peakMist ?? 0.42;

      const overlay = createOverlay(hostEl, "smk-dof-pull");
      const mist = document.createElement("div");
      const vig = document.createElement("div");
      mist.className = "smk-fill";
      vig.className = "smk-fill";
      mist.style.background = mistColor;
      vig.style.background =
        "radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.58) 100%)";
      overlay.append(mist, vig);

      const proxy = { p: 0 };
      const apply = (p) => {
        const bell = Math.sin(clamp01(p) * PI);
        mist.style.opacity = String(bell * peakMist);
        vig.style.opacity = String(bell * 0.28);
      };

      tl.set(overlay, { autoAlpha: 0 }, 0);
      tl.set(overlay, { autoAlpha: 1 }, at);
      tl.fromTo(
        proxy,
        { p: 0 },
        { p: 1, duration, ease: "sine.inOut", onUpdate: () => apply(proxy.p) },
        at
      );
      tl.set(overlay, { autoAlpha: 0 }, at + duration + 0.01);
      return overlay;
    },

    /**
     * Skewed light sweep across frame (from ElegantSkewSlide.tsx)
     */
    elegantSkewSlide(tl, hostEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.36;
      const glowColor = o.glowColor || "rgba(255, 255, 255, 0.72)";

      const overlay = createOverlay(hostEl, "smk-skew-slide");
      const band = document.createElement("div");
      band.className = "smk-fill smk-skew-band";
      band.style.background = `linear-gradient(90deg, transparent 0%, ${glowColor} 50%, transparent 100%)`;
      overlay.appendChild(band);

      const proxy = { p: 0 };
      const apply = (p) => {
        const x = lerp(120, -120, p);
        const skew = p < 0.5 ? lerp(-6, 0, p * 2) : lerp(0, -6, (p - 0.5) * 2);
        const alpha = p < 0.2 ? p / 0.2 : p > 0.8 ? (1 - p) / 0.2 : 1;
        band.style.transform = `translateX(${x}%) skewX(${skew}deg)`;
        band.style.opacity = String(clamp01(alpha));
      };

      tl.set(overlay, { autoAlpha: 0 }, 0);
      tl.set(overlay, { autoAlpha: 1 }, at);
      tl.fromTo(
        proxy,
        { p: 0 },
        { p: 1, duration, ease: "power3.out", onUpdate: () => apply(proxy.p) },
        at
      );
      tl.set(overlay, { autoAlpha: 0 }, at + duration + 0.01);
      return overlay;
    },

    /**
     * Warm optical bloom + vignette compound transition (from LuxuryCompound.tsx)
     */
    luxuryCompound(tl, hostEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.44;
      const glowRgb = o.glowRgb || "255, 240, 200";

      const overlay = createOverlay(hostEl, "smk-luxury-compound");
      const glow = document.createElement("div");
      const vig = document.createElement("div");
      glow.className = "smk-fill";
      vig.className = "smk-fill";
      glow.style.background = `radial-gradient(ellipse at 50% 50%, rgba(${glowRgb},0.92) 0%, rgba(${glowRgb},0.42) 38%, rgba(${glowRgb},0) 70%)`;
      glow.style.mixBlendMode = "screen";
      vig.style.background = "radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.48) 100%)";
      overlay.append(glow, vig);

      const proxy = { p: 0 };
      const apply = (p) => {
        const bell = Math.sin(clamp01(p) * PI);
        glow.style.opacity = String(bell * 0.78);
        vig.style.opacity = String(bell * 0.30);
      };

      tl.set(overlay, { autoAlpha: 0 }, 0);
      tl.set(overlay, { autoAlpha: 1 }, at);
      tl.fromTo(
        proxy,
        { p: 0 },
        { p: 1, duration, ease: "power2.inOut", onUpdate: () => apply(proxy.p) },
        at
      );
      tl.set(overlay, { autoAlpha: 0 }, at + duration + 0.01);
      return overlay;
    },

    /**
     * Element clip-path wipe reveal: left | right | up | down | center (from wipe-mask.tsx)
     */
    wipeReveal(tl, targetEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.42;
      const dir = o.direction || "left";
      const ease = o.ease || "power3.out";

      const fromInset =
        dir === "left"
          ? "inset(0 100% 0 0)"
          : dir === "right"
          ? "inset(0 0 0 100%)"
          : dir === "up"
          ? "inset(100% 0 0 0)"
          : dir === "down"
          ? "inset(0 0 100% 0)"
          : "inset(50% 50% 50% 50%)";

      tl.fromTo(
        targetEl,
        { clipPath: fromInset, autoAlpha: 1 },
        { clipPath: "inset(0% 0% 0% 0%)", duration, ease },
        at
      );
      return targetEl;
    },

    /**
     * Circular clip-path reveal on a target element (from renderRadialCircle)
     */
    radialIris(tl, targetEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.45;
      const cx = o.cx ?? 50;
      const cy = o.cy ?? 50;

      tl.fromTo(
        targetEl,
        { clipPath: `circle(0% at ${cx}% ${cy}%)`, autoAlpha: 1 },
        { clipPath: `circle(115% at ${cx}% ${cy}%)`, duration, ease: o.ease || "power3.inOut" },
        at
      );
      return targetEl;
    },

    /**
     * Diamond / rhombus clip-path reveal (from MediaClipRhombus.tsx)
     */
    rhombusReveal(tl, targetEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.45;
      const proxy = { p: 0 };
      const apply = (p) => {
        const d = lerp(0, 105, p);
        targetEl.style.clipPath = `polygon(50% ${50 - d}%, ${50 + d}% 50%, 50% ${50 + d}%, ${50 - d}% 50%)`;
      };
      tl.set(targetEl, { autoAlpha: 1 }, at);
      tl.fromTo(
        proxy,
        { p: 0 },
        { p: 1, duration, ease: o.ease || "power3.out", onUpdate: () => apply(proxy.p) },
        at
      );
      return targetEl;
    },

    /**
     * Center vertical split reveal (from MediaClipVerticalSplit.tsx)
     */
    verticalSplitReveal(tl, targetEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.40;
      tl.fromTo(
        targetEl,
        { clipPath: "inset(0% 50% 0% 50%)", autoAlpha: 1 },
        { clipPath: "inset(0% 0% 0% 0%)", duration, ease: o.ease || "power3.out" },
        at
      );
      return targetEl;
    },

    /**
     * Deterministic Voronoi Glitch Shift burst (ported from glitch-light.tsx)
     */
    glitchShift(tl, targetEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.34;
      const strengthPx = o.strengthPx ?? 34;

      const proxy = { p: 0 };
      tl.fromTo(
        proxy,
        { p: 0 },
        {
          p: 1,
          duration,
          ease: "none",
          onUpdate: () => {
            const p = clamp01(proxy.p);
            const f = p * 30;
            const env = Math.sin(p * PI);
            const dx = (voronoi(f * 0.21 + 2, f * 0.17) * 2 - 1) * strengthPx * env;
            const dy = (voronoi(f * 0.13 - 1, f * 0.19) * 2 - 1) * (strengthPx * 0.16) * env;
            const skew = (rand01(Math.floor(f), 3) - 0.5) * 6 * env;
            targetEl.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) skewX(${skew.toFixed(2)}deg)`;
            targetEl.style.filter = env > 0.08 ? `contrast(${(1 + env * 0.45).toFixed(2)}) saturate(${(1 + env * 0.6).toFixed(2)})` : "none";
          },
          onComplete: () => {
            targetEl.style.transform = "translate3d(0px, 0px, 0) skewX(0deg)";
            targetEl.style.filter = "none";
          },
        },
        at
      );
      return targetEl;
    },

    /**
     * SailCRM Signature Motif Iris Wipe (from VIDEO_STANDARD.md: ✦ or sail motif scaling 1 -> 38x)
     */
    motifIrisWipe(tl, motifEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.36;
      const scaleTo = o.scaleTo ?? 38;
      const rotate = o.rotate ?? 90;

      tl.fromTo(
        motifEl,
        { scale: o.scaleFrom ?? 0.8, rotation: 0, autoAlpha: 1 },
        { scale: scaleTo, rotation: rotate, duration, ease: o.ease || "power3.in" },
        at
      );
      if (o.hideAfter) {
        tl.set(motifEl, { autoAlpha: 0 }, at + duration + 0.02);
      }
      return motifEl;
    },
  };

  /* =========================================================================
   * 3. KINETIC TEXT ANIMATIONS (ported from components/text-animations/*.tsx)
   * ========================================================================= */
  const text = {
    /**
     * Text appears crisp, then a highlighter sweep glides behind it (from HighlightSweep.tsx)
     */
    highlightSweep(tl, el, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.65;
      const color = o.color || "rgba(163, 230, 53, 0.38)";

      const bar = document.createElement("span");
      bar.className = "smk-highlight-bar";
      const fg = document.createElement("span");
      fg.className = "smk-text-fg";
      while (el.firstChild) fg.appendChild(el.firstChild);
      el.classList.add("smk-text-wrap");
      el.append(bar, fg);

      const proxy = { pos: -15 };
      const apply = (pos) => {
        bar.style.background = `linear-gradient(90deg, transparent ${pos - 22}%, ${color} ${pos - 6}%, ${color} ${pos + 6}%, transparent ${pos + 22}%)`;
      };

      tl.fromTo(el, { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.28, ease: "power3.out" }, at);
      tl.fromTo(
        proxy,
        { pos: -15 },
        { pos: 115, duration, ease: "power2.inOut", onUpdate: () => apply(proxy.pos) },
        at + 0.16
      );
      return el;
    },

    /**
     * Headline enters cleanly, then accent rule draws smoothly beneath (from UnderlineDraw.tsx)
     */
    underlineDraw(tl, el, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const color = o.color || "#2563EB";
      const height = o.height ?? 4;

      const line = document.createElement("span");
      line.className = "smk-underline-bar";
      line.style.background = color;
      line.style.height = `${height}px`;
      el.appendChild(line);

      tl.fromTo(
        el,
        { autoAlpha: 0, y: o.y ?? 18 },
        { autoAlpha: 1, y: 0, duration: o.textDuration ?? 0.38, ease: "power3.out" },
        at
      );
      tl.fromTo(
        line,
        { scaleX: 0 },
        { scaleX: 1, duration: o.lineDuration ?? 0.42, ease: "expo.out" },
        at + 0.18
      );
      return line;
    },

    /**
     * Outline stroke appears first, then solid fill reveals (from StrokeOutline.tsx)
     */
    strokeOutlineFill(tl, el, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const strokeColor = o.strokeColor || "#E5B567";
      const strokeWidth = o.strokeWidth ?? 2;
      const label = el.textContent || "";

      el.textContent = "";
      el.classList.add("smk-text-wrap");
      const outline = document.createElement("span");
      const fill = document.createElement("span");
      outline.textContent = label;
      fill.textContent = label;
      Object.assign(outline.style, {
        display: "inline-block",
        color: "transparent",
        webkitTextStroke: `${strokeWidth}px ${strokeColor}`,
      });
      Object.assign(fill.style, {
        position: "absolute",
        inset: 0,
        display: "inline-block",
        color: o.fillColor || "currentColor",
      });
      el.append(outline, fill);

      tl.fromTo(outline, { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.36, ease: "power3.out" }, at);
      tl.fromTo(fill, { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.38, ease: "power3.out" }, at + 0.24);
      return el;
    },

    /**
     * Clean blur-to-sharp editorial reveal (from BlurReveal.tsx)
     */
    blurReveal(tl, el, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.5;
      const fromBlur = o.fromBlur ?? 18;
      const y = o.y ?? 16;
      const proxy = { b: fromBlur };

      tl.fromTo(
        el,
        { autoAlpha: 0, y },
        { autoAlpha: 1, y: 0, duration, ease: o.ease || "power3.out" },
        at
      );
      tl.fromTo(
        proxy,
        { b: fromBlur },
        {
          b: 0,
          duration,
          ease: o.ease || "power3.out",
          onUpdate: () => {
            el.style.filter = proxy.b > 0.2 ? `blur(${proxy.b.toFixed(1)}px)` : "none";
          },
        },
        at
      );
      return el;
    },

    /**
     * 3D Y-axis flip reveal per word or character (from WordFlipReveal.tsx & FlipInChar.tsx)
     */
    flipReveal(tl, el, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const mode = o.mode || "char";
      const order = o.order || "forward";
      const stagger = o.stagger ?? 0.045;
      const duration = o.duration ?? 0.36;
      const raw = el.textContent || "";

      const units = mode === "word" ? raw.split(/(\s+)/) : Array.from(raw);
      el.textContent = "";
      el.classList.add("smk-flip-stage");

      const spans = [];
      units.forEach((u) => {
        const s = document.createElement("span");
        s.className = "smk-flip-unit";
        s.textContent = u === " " ? "\u00A0" : u;
        el.appendChild(s);
        if (u.trim().length > 0) spans.push(s);
      });

      spans.forEach((span, idx) => {
        const stIdx = resolveStaggerOrder(idx, spans.length, order, o.seed || 7);
        tl.fromTo(
          span,
          { rotateY: 88, autoAlpha: 0 },
          { rotateY: 0, autoAlpha: 1, duration, ease: o.ease || "back.out(1.4)" },
          at + stIdx * stagger
        );
      });
      return spans;
    },

    /**
     * Tabular-nums KPI counter rollup (from CounterRollup.tsx)
     * Obeys Chart/Metric Separation Contract: finishes rollup cleanly, then holds static.
     */
    counterRollup(tl, el, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.85;
      const from = o.from ?? 0;
      const to = o.to ?? 100;
      const decimals = o.decimals ?? 0;
      const prefix = o.prefix || "";
      const suffix = o.suffix || "";
      const useGrouping = o.separator !== false;

      el.classList.add("smk-tabular");
      const formatNum = (val) => {
        const fixed = val.toFixed(decimals);
        if (!useGrouping) return prefix + fixed + suffix;
        const parts = fixed.split(".");
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        return prefix + parts.join(".") + suffix;
      };

      const proxy = { v: from };
      el.textContent = formatNum(from);
      tl.fromTo(
        proxy,
        { v: from },
        {
          v: to,
          duration,
          ease: o.ease || "power2.out",
          onUpdate: () => {
            el.textContent = formatNum(proxy.v);
          },
          onComplete: () => {
            el.textContent = formatNum(to);
          },
        },
        at
      );
      return el;
    },

    /**
     * Deterministic typewriter (from CursorTypewrite.tsx — zero timers!)
     */
    typewrite(tl, el, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.9;
      const fullText = o.text != null ? String(o.text) : el.textContent || "";
      const chars = Array.from(fullText);

      const textNode = document.createElement("span");
      el.textContent = "";
      el.appendChild(textNode);

      let cursorNode = null;
      if (o.cursor !== false) {
        cursorNode = document.createElement("span");
        cursorNode.className = "smk-type-cursor";
        el.appendChild(cursorNode);
      }

      const proxy = { count: 0 };
      tl.fromTo(
        proxy,
        { count: 0 },
        {
          count: chars.length,
          duration,
          ease: "none",
          onUpdate: () => {
            const n = Math.round(proxy.count);
            textNode.textContent = chars.slice(0, n).join("");
            if (cursorNode) {
              // Deterministic cursor blink tied strictly to timeline progress
              const blink = Math.floor(proxy.count * 0.5) % 2 === 0 ? 1 : 0.25;
              cursorNode.style.opacity = n >= chars.length ? "1" : String(blink);
            }
          },
        },
        at
      );
      return el;
    },
  };

  /* =========================================================================
   * 4. CAMERA MOVES, 3D STAGE & ATMOSPHERIC EFFECTS
   *    Ported from CameraLuxuryFamily, SpatialScene, Media3dPerspective,
   *    MediaFoldFlip, LightLeak, ParallaxHeroReveal
   * ========================================================================= */
  const camera = {
    /**
     * Editorial Ken Burns / camera drift (respects Safety Margin Formula)
     * variants: 'pushIn' | 'pullOut' | 'driftRight' | 'driftLeft' | 'tiltDown' | 'pushCorner'
     */
    luxuryMove(tl, targetEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 4.0;
      const variant = o.variant || "pushIn";
      const zoom = o.zoom ?? 0.06;
      const ease = o.ease || "sine.inOut";

      if (variant === "pushIn") {
        tl.set(targetEl, { transformOrigin: "50% 44%" }, at);
        tl.fromTo(targetEl, { scale: 1 }, { scale: 1 + zoom, duration, ease }, at);
      } else if (variant === "pullOut") {
        tl.set(targetEl, { transformOrigin: "50% 56%" }, at);
        tl.fromTo(targetEl, { scale: 1 + zoom }, { scale: 1, duration, ease }, at);
      } else if (variant === "driftRight" || variant === "driftLeft") {
        const panPct = o.panPercent ?? 2.2;
        const safeScale = Math.max(1.05, computeSafeScaleForPan(panPct) + 0.01);
        const sign = variant === "driftRight" ? 1 : -1;
        tl.set(targetEl, { transformOrigin: "50% 50%" }, at);
        tl.fromTo(
          targetEl,
          { scale: safeScale, xPercent: -panPct * sign },
          { scale: safeScale, xPercent: panPct * sign, duration, ease },
          at
        );
      } else if (variant === "tiltDown") {
        const panPct = o.panPercent ?? 1.8;
        const safeScale = Math.max(1.05, computeSafeScaleForPan(panPct) + 0.01);
        tl.set(targetEl, { transformOrigin: "50% 42%" }, at);
        tl.fromTo(
          targetEl,
          { scale: safeScale, yPercent: -panPct },
          { scale: safeScale, yPercent: panPct, duration, ease },
          at
        );
      } else if (variant === "pushCorner") {
        tl.set(targetEl, { transformOrigin: o.origin || "30% 30%" }, at);
        tl.fromTo(targetEl, { scale: 1 }, { scale: 1 + zoom, duration, ease }, at);
      }
      return targetEl;
    },

    /**
     * Multi-keyframe CSS 3D spatial camera track (ported from SpatialScene.tsx)
     * keyframes: [{ at: 0, x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1, ease }]
     */
    spatialCameraTrack(tl, cameraEl, keyframes) {
      if (!Array.isArray(keyframes) || keyframes.length === 0) return cameraEl;
      const sorted = keyframes.slice().sort((a, b) => (a.at ?? 0) - (b.at ?? 0));
      const first = sorted[0];
      tl.set(
        cameraEl,
        {
          x: -(first.x ?? 0),
          y: -(first.y ?? 0),
          z: -(first.z ?? 0),
          rotationX: -(first.rotateX ?? 0),
          rotationY: -(first.rotateY ?? 0),
          rotationZ: -(first.rotateZ ?? 0),
          scale: first.scale ?? 1,
        },
        first.at ?? 0
      );

      for (let i = 1; i < sorted.length; i += 1) {
        const prev = sorted[i - 1];
        const curr = sorted[i];
        const dur = Math.max(0.01, (curr.at ?? 0) - (prev.at ?? 0));
        tl.to(
          cameraEl,
          {
            x: -(curr.x ?? 0),
            y: -(curr.y ?? 0),
            z: -(curr.z ?? 0),
            rotationX: -(curr.rotateX ?? 0),
            rotationY: -(curr.rotateY ?? 0),
            rotationZ: -(curr.rotateZ ?? 0),
            scale: curr.scale ?? 1,
            duration: dur,
            ease: curr.ease || "power2.inOut",
          },
          prev.at ?? 0
        );
      }
      return cameraEl;
    },

    /**
     * 2.5D bottom-hinged UI card settle (from Media3dPerspective.tsx)
     */
    perspectiveCardEnter(tl, el, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.65;
      tl.set(el, { transformPerspective: o.perspective ?? 1200, transformOrigin: "50% 100%" }, at);
      tl.fromTo(
        el,
        { rotationX: o.rotateX ?? 16, scale: o.scale ?? 1.05, autoAlpha: 0 },
        { rotationX: 0, scale: 1, autoAlpha: 1, duration, ease: o.ease || "power3.out" },
        at
      );
      return el;
    },

    /**
     * Side-hinged panel fold enter (from MediaFoldFlip.tsx)
     */
    foldFlipEnter(tl, el, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.55;
      tl.set(el, { transformPerspective: o.perspective ?? 1400, transformOrigin: o.origin || "0% 50%" }, at);
      tl.fromTo(
        el,
        { rotationY: o.rotateY ?? 24, autoAlpha: 0 },
        { rotationY: 0, autoAlpha: 1, duration, ease: o.ease || "power3.out" },
        at
      );
      return el;
    },

    /**
     * Diagonal metallic/glass sheen sweep across a hero card or stage (from ParallaxHeroReveal)
     */
    shimmerBand(tl, hostEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 0.9;
      const color = o.color || "rgba(255, 255, 255, 0.34)";

      const overlay = createOverlay(hostEl, "smk-shimmer");
      const band = document.createElement("div");
      band.className = "smk-shimmer-band";
      Object.assign(band.style, {
        top: "-30%",
        left: "-40%",
        width: "260px",
        height: "180%",
        transform: "rotate(-16deg)",
        background: `linear-gradient(105deg, transparent 0%, ${color} 50%, transparent 100%)`,
      });
      overlay.appendChild(band);

      tl.set(overlay, { autoAlpha: 0 }, 0);
      tl.set(overlay, { autoAlpha: 1 }, at);
      tl.fromTo(band, { x: -300, opacity: 0 }, { x: 2300, opacity: 1, duration, ease: "power2.inOut" }, at);
      tl.set(overlay, { autoAlpha: 0 }, at + duration + 0.01);
      return overlay;
    },

    /**
     * Subtle optical light leak drift (from LightLeak.tsx)
     */
    lightLeakSweep(tl, hostEl, opts) {
      const o = opts || {};
      const at = o.at ?? 0;
      const duration = o.duration ?? 2.2;
      const colorA = o.colorA || "rgba(56, 189, 248, 0.42)";
      const colorB = o.colorB || "rgba(37, 99, 235, 0.16)";
      const peakOpacity = o.peakOpacity ?? 0.32;

      const overlay = createOverlay(hostEl, "smk-light-leak");
      overlay.style.mixBlendMode = "screen";
      const glow = document.createElement("div");
      glow.className = "smk-fill";
      overlay.appendChild(glow);

      const proxy = { p: 0 };
      const apply = (p) => {
        const px = lerp(12, 84, p);
        const py = lerp(18, 46, p);
        const size = lerp(28, 52, p);
        const env = Math.sin(clamp01(p) * PI);
        glow.style.opacity = String(env * peakOpacity);
        glow.style.background = `radial-gradient(ellipse ${size}% ${size}% at ${px}% ${py}%, ${colorA} 0%, ${colorB} 42%, transparent 72%)`;
      };

      tl.set(overlay, { autoAlpha: 0 }, 0);
      tl.set(overlay, { autoAlpha: 1 }, at);
      tl.fromTo(proxy, { p: 0 }, { p: 1, duration, ease: "sine.inOut", onUpdate: () => apply(proxy.p) }, at);
      tl.set(overlay, { autoAlpha: 0 }, at + duration + 0.01);
      return overlay;
    },
  };

  /* =========================================================================
   * 5. DETERMINISTIC LOTTIE SCRUBBING (Zero play()/timers!)
   * ========================================================================= */
  function attachLottieToTimeline(tl, lottieAnim, opts) {
    const o = opts || {};
    const at = o.at ?? 0;
    const totalFrames = Math.max(1, (lottieAnim.totalFrames || 60) - 1);
    const fromFrame = o.fromFrame ?? 0;
    const toFrame = o.toFrame ?? totalFrames;
    const duration = o.duration ?? totalFrames / (lottieAnim.frameRate || 30);

    lottieAnim.goToAndStop(fromFrame, true);
    const proxy = { f: fromFrame };
    tl.fromTo(
      proxy,
      { f: fromFrame },
      {
        f: toFrame,
        duration,
        ease: o.ease || "none",
        onUpdate: () => {
          lottieAnim.goToAndStop(proxy.f, true);
        },
      },
      at
    );
    return lottieAnim;
  }

  /* =========================================================================
   * 6. ANIMATION -> SAILCRM SFX MAPPING (+1 Frame / +0.033s Lag Rule)
   *    Adapted from video-gen animation_effect_sound_map.json
   * ========================================================================= */
  const sfxMap = {
    AUDIO_LAG_SECONDS: 0.033, // +1 frame @ 30fps ("light faster than sound")
    slide: ["assets/sfx/whoosh-short.mp3", "assets/sfx/whoosh.mp3"],
    wipe: ["assets/sfx/whoosh-short.mp3", "assets/sfx/whoosh-cinematic.mp3"],
    irisWipe: ["assets/sfx/whoosh.mp3", "assets/sfx/impact-bass-1.mp3"],
    glitch: ["assets/sfx/glitch-1.mp3", "assets/sfx/glitch-2.mp3", "assets/sfx/glitch-3.mp3"],
    pop: ["assets/sfx/pop.mp3", "assets/sfx/ping.mp3"],
    click: ["assets/sfx/click.mp3", "assets/sfx/click-soft.mp3"],
    confirm: ["assets/sfx/chime.mp3", "assets/sfx/sparkle.mp3"],
    typewrite: ["assets/sfx/typing.mp3", "assets/sfx/key-press.mp3"],
    impact: ["assets/sfx/impact-bass-1.mp3", "assets/sfx/impact-bass-2.mp3"],
    alert: ["assets/sfx/error.mp3", "assets/sfx/notification.mp3"],
  };

  const api = {
    math: {
      clamp01,
      lerp,
      smoothstep,
      cosInterpolation,
      rand01,
      voronoi,
      glitchEase1,
      glitchEase2,
      computeSafePanPercent,
      computeSafeScaleForPan,
      resolveStaggerOrder,
    },
    transitions,
    text,
    camera,
    attachLottieToTimeline,
    sfxMap,
  };

  globalScope.SailMotionKit = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
