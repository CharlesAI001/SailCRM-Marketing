/**
 * SailCRM HyperFrames WebGL GLSL Transition Runner
 * Ported & adapted from video-gen/frontend/web/src/code-driven/skill-assets/transition-pack/glsl/runtime.tsx
 *
 * Key adaptations for HyperFrames:
 * - Zero React / Remotion dependencies (pure vanilla JS + WebGL)
 * - Zero network fetches when paired with shaders/gl-transitions-bundle.js or inline shader objects
 * - Supports HTMLImageElement, HTMLCanvasElement, HTMLVideoElement, or solid color strings as from/to textures
 * - `preserveDrawingBuffer: true` for deterministic headless Chromium frame capture
 * - Direct GSAP timeline binding via `attachToTimeline(tl, runner, opts)`
 */
(function (globalScope) {
  "use strict";

  const VERTEX_SHADER_SOURCE = `
attribute vec2 position;
varying vec2 vUv;

void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

  /** Curated top GLSL transitions best suited for B2B SaaS & Keynote videos */
  const CURATED_PRESETS = {
    editorial: ["BookFlip", "InvertedPageCurl", "Doorway", "LinearBlur", "FilmBurn"],
    kinetic: ["CrossZoom", "DirectionalWarp", "TangentMotionBlur", "StarWipe", "BowTieHorizontal"],
    techGlitch: ["GlitchDisplace", "GlitchMemories", "parametric_glitch", "WindowSlice", "Mosaic"],
    cleanReveal: ["WindowBlinds", "CircleOpen", "Radial", "Box", "Overexposure"],
    spatial3d: ["cube", "GridFlip", "SimpleFlip", "RotateScaleVanish", "StereoViewer"],
  };

  function clamp01(value) {
    return Math.max(0, Math.min(1, Number(value) || 0));
  }

  function sanitizeFragmentShader(glsl) {
    return String(glsl || "")
      .replace(/#ifdef GL_ES\s*precision\s+\w+\s+float;\s*#endif/g, "")
      .replace(/precision\s+\w+\s+float;\s*/g, "")
      .trim();
  }

  function buildFragmentShaderSource(transitionGlsl) {
    return `
precision highp float;

uniform sampler2D from;
uniform sampler2D to;
uniform float progress;
uniform float ratio;

varying vec2 vUv;

vec4 getFromColor(vec2 uv) {
  return texture2D(from, clamp(uv, vec2(0.0), vec2(1.0)));
}

vec4 getToColor(vec2 uv) {
  return texture2D(to, clamp(uv, vec2(0.0), vec2(1.0)));
}

${sanitizeFragmentShader(transitionGlsl)}

void main() {
  gl_FragColor = transition(vUv);
}
`;
  }

  function compileShader(gl, type, source) {
    const shader = gl.createShader(type);
    if (!shader) {
      throw new Error("SailGLTransition: Failed to create WebGL shader");
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const info = gl.getShaderInfoLog(shader) || "Unknown GLSL compile error";
      gl.deleteShader(shader);
      throw new Error("SailGLTransition shader compile error: " + info);
    }
    return shader;
  }

  /**
   * Normalize texture source: accepts HTMLImageElement, HTMLCanvasElement,
   * HTMLVideoElement, ImageBitmap, or a CSS color string (e.g. "#09090B").
   */
  function normalizeSource(source, width, height) {
    if (typeof source === "string") {
      const off = document.createElement("canvas");
      off.width = Math.max(2, width || 1920);
      off.height = Math.max(2, height || 1080);
      const ctx = off.getContext("2d");
      ctx.fillStyle = source;
      ctx.fillRect(0, 0, off.width, off.height);
      return off;
    }
    return source;
  }

  function createTexture(gl, source, unit) {
    const texture = gl.createTexture();
    if (!texture) {
      throw new Error("SailGLTransition: Failed to create WebGL texture");
    }
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    return texture;
  }

  function setUniformValue(gl, location, type, value) {
    if (!location) return;
    if (type === "float") {
      gl.uniform1f(location, Number(value ?? 0));
      return;
    }
    if (type === "int" || type === "bool") {
      gl.uniform1i(location, value === true ? 1 : value === false ? 0 : Number(value ?? 0));
      return;
    }
    if (type === "vec2" || type === "ivec2") {
      const list = Array.isArray(value) ? value : [0, 0];
      if (type === "vec2") {
        gl.uniform2f(location, Number(list[0] ?? 0), Number(list[1] ?? 0));
      } else {
        gl.uniform2i(location, Number(list[0] ?? 0), Number(list[1] ?? 0));
      }
      return;
    }
    if (type === "vec3") {
      const list = Array.isArray(value) ? value : [0, 0, 0];
      gl.uniform3f(location, Number(list[0] ?? 0), Number(list[1] ?? 0), Number(list[2] ?? 0));
      return;
    }
    if (type === "vec4") {
      const list = Array.isArray(value) ? value : [0, 0, 0, 1];
      gl.uniform4f(
        location,
        Number(list[0] ?? 0),
        Number(list[1] ?? 0),
        Number(list[2] ?? 0),
        Number(list[3] ?? 1)
      );
    }
  }

  /**
   * Look up a shader definition by name (case-insensitive fallback) from
   * `window.GL_TRANSITIONS_MAP` / `window.GL_TRANSITIONS` or accept a raw shader object.
   */
  function resolveShader(shaderOrName) {
    if (shaderOrName && typeof shaderOrName === "object" && shaderOrName.glsl) {
      return shaderOrName;
    }
    const name = String(shaderOrName || "");
    const map = globalScope.GL_TRANSITIONS_MAP;
    if (map && map[name]) return map[name];
    const list = globalScope.GL_TRANSITIONS;
    if (Array.isArray(list)) {
      const exact = list.find((s) => s.name === name);
      if (exact) return exact;
      const lower = name.toLowerCase();
      const ci = list.find((s) => s.name.toLowerCase() === lower);
      if (ci) return ci;
    }
    throw new Error(
      `SailGLTransition: Shader "${name}" not found. Load shaders/gl-transitions-bundle.js first or pass a { glsl, paramsTypes, defaultParams } object.`
    );
  }

  /**
   * Create a synchronous, deterministic WebGL transition runner bound to a canvas.
   *
   * @param {Object} options
   * @param {HTMLCanvasElement} options.canvas - Target canvas element
   * @param {string|Object} options.shader - Shader name (from gl-transitions) or shader definition object
   * @param {HTMLImageElement|HTMLCanvasElement|string} options.from - Outgoing image/canvas/color
   * @param {HTMLImageElement|HTMLCanvasElement|string} options.to - Incoming image/canvas/color
   * @param {number} [options.width=1920]
   * @param {number} [options.height=1080]
   * @param {Object} [options.params={}] - Custom GLSL uniform overrides
   */
  function createRunner(options) {
    const canvas = options.canvas;
    const width = options.width || canvas.width || 1920;
    const height = options.height || canvas.height || 1080;
    const definition = resolveShader(options.shader);
    const params = Object.assign({}, definition.defaultParams || {}, options.params || {});

    canvas.width = width;
    canvas.height = height;

    const gl = canvas.getContext("webgl", {
      premultipliedAlpha: true,
      preserveDrawingBuffer: true,
      antialias: true,
    });
    if (!gl) {
      throw new Error("SailGLTransition: WebGL context is not available");
    }

    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const fragmentShader = compileShader(
      gl,
      gl.FRAGMENT_SHADER,
      buildFragmentShaderSource(definition.glsl)
    );
    const program = gl.createProgram();
    if (!program) {
      throw new Error("SailGLTransition: Failed to create WebGL program");
    }
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const info = gl.getProgramInfoLog(program) || "Unknown WebGL link error";
      gl.deleteProgram(program);
      throw new Error("SailGLTransition link error: " + info);
    }

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const positionLocation = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const fromSource = normalizeSource(options.from, width, height);
    const toSource = normalizeSource(options.to, width, height);
    let fromTexture = createTexture(gl, fromSource, 0);
    let toTexture = createTexture(gl, toSource, 1);

    const paramTypes = definition.paramsTypes || {};
    const uniformLocations = {
      from: gl.getUniformLocation(program, "from"),
      to: gl.getUniformLocation(program, "to"),
      progress: gl.getUniformLocation(program, "progress"),
      ratio: gl.getUniformLocation(program, "ratio"),
    };
    Object.keys(paramTypes).forEach((key) => {
      uniformLocations[key] = gl.getUniformLocation(program, key);
    });

    function render(progress, overrideParams) {
      const p = clamp01(progress);
      gl.viewport(0, 0, width, height);
      gl.useProgram(program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fromTexture);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, toTexture);

      gl.uniform1i(uniformLocations.from, 0);
      gl.uniform1i(uniformLocations.to, 1);
      gl.uniform1f(uniformLocations.progress, p);
      gl.uniform1f(uniformLocations.ratio, width / height);

      const merged = overrideParams ? Object.assign({}, params, overrideParams) : params;
      Object.keys(paramTypes).forEach((key) => {
        setUniformValue(gl, uniformLocations[key], paramTypes[key], merged[key]);
      });

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    function updateTextures(nextFrom, nextTo) {
      if (nextFrom) {
        gl.deleteTexture(fromTexture);
        fromTexture = createTexture(gl, normalizeSource(nextFrom, width, height), 0);
      }
      if (nextTo) {
        gl.deleteTexture(toTexture);
        toTexture = createTexture(gl, normalizeSource(nextTo, width, height), 1);
      }
    }

    function destroy() {
      gl.deleteBuffer(positionBuffer);
      gl.deleteTexture(fromTexture);
      gl.deleteTexture(toTexture);
      gl.deleteProgram(program);
    }

    // Draw initial frame (progress = 0) immediately
    render(0);

    return {
      name: definition.name,
      render,
      updateTextures,
      destroy,
    };
  }

  /**
   * Bind a GLSL transition runner to a paused GSAP timeline (HyperFrames contract compliant).
   *
   * @param {gsap.core.Timeline} tl
   * @param {ReturnType<typeof createRunner>} runner
   * @param {Object} [opts]
   * @param {number|string} [opts.at=0] - Timeline start position in seconds
   * @param {number} [opts.duration=0.45] - Recommended 0.27s-0.53s (8-16 frames @ 30fps)
   * @param {string} [opts.ease="power2.inOut"]
   * @param {boolean} [opts.reverse=false]
   * @param {HTMLElement} [opts.autoShowCanvas] - Optional canvas/wrapper to reveal only during transition window
   */
  function attachToTimeline(tl, runner, opts) {
    const o = opts || {};
    const at = o.at ?? 0;
    const duration = o.duration ?? 0.45;
    const ease = o.ease || "power2.inOut";
    const fromVal = o.reverse ? 1 : 0;
    const toVal = o.reverse ? 0 : 1;
    const proxy = { p: fromVal };

    if (o.autoShowCanvas) {
      tl.set(o.autoShowCanvas, { autoAlpha: 0 }, 0);
      tl.set(o.autoShowCanvas, { autoAlpha: 1 }, at);
    }

    tl.fromTo(
      proxy,
      { p: fromVal },
      {
        p: toVal,
        duration,
        ease,
        onUpdate: function () {
          runner.render(proxy.p);
        },
      },
      at
    );

    if (o.autoShowCanvas && o.hideAfter) {
      tl.set(o.autoShowCanvas, { autoAlpha: 0 }, (typeof at === "number" ? at : 0) + duration + 0.02);
    }

    return tl;
  }

  function listShaders() {
    const list = globalScope.GL_TRANSITIONS;
    return Array.isArray(list) ? list.map((s) => s.name) : [];
  }

  const api = {
    createRunner,
    attachToTimeline,
    resolveShader,
    listShaders,
    CURATED_PRESETS,
  };

  globalScope.SailGLTransition = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
