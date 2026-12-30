/**
 * SailAI Custom Chinese Video Player Controls
 * Replaces native browser-locale <video controls> with a unified Chinese UI:
 * - Play / Pause / Replay + center pulse feedback
 * - Volume mute toggle & smooth range slider
 * - Progress bar scrubbing + buffered range + hover timestamp preview
 * - Chinese Playback Speed popover (0.75x / 1.0x 正常 / 1.25x / 1.5x / 2.0x)
 * - Chinese Picture-in-Picture toggle + in-stage Chinese PiP placeholder
 * - Container Fullscreen (preserving custom Chinese UI in fullscreen) with iOS fallback
 */

export interface VideoControlsOptions {
  container?: HTMLElement;
  active?: boolean;
}

export interface VideoControlsHandle {
  setActive: (active: boolean) => void;
  closeMenus: () => void;
  exitPipIfActive: () => void;
  getRate: () => number;
  setRate: (rate: number) => void;
}

type WebkitVideoElement = HTMLVideoElement & {
  webkitSupportsPresentationMode?: (mode: string) => boolean;
  webkitSetPresentationMode?: (mode: string) => void;
  webkitPresentationMode?: string;
  webkitEnterFullscreen?: () => void;
};

type WebkitDocument = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

const SPEED_OPTIONS: { rate: number; tag: string }[] = [
  { rate: 2.0, tag: '极速' },
  { rate: 1.5, tag: '快进' },
  { rate: 1.25, tag: '稍快' },
  { rate: 1.0, tag: '正常' },
  { rate: 0.75, tag: '慢放' },
];

const SVG_PLAY =
  '<svg viewBox="0 0 20 20" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M6.2 4.3c0-.65.72-1.04 1.26-.69l8.1 5.2a.82.82 0 0 1 0 1.38l-8.1 5.2c-.54.35-1.26-.04-1.26-.69V4.3Z"/></svg>';

const SVG_PAUSE =
  '<svg viewBox="0 0 20 20" width="17" height="17" fill="currentColor" aria-hidden="true"><rect x="5.2" y="4.2" width="3.3" height="11.6" rx="1.1"/><rect x="11.5" y="4.2" width="3.3" height="11.6" rx="1.1"/></svg>';

const SVG_REPLAY =
  '<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.2 8.8a6.2 6.2 0 1 1 1.4 5.3"/><path d="M4 4.4v4.5h4.5"/></svg>';

const SVG_VOL_HIGH =
  '<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.6 4.5 5.8 7.6H3.3a.8.8 0 0 0-.8.8v3.2c0 .44.36.8.8.8h2.5l3.8 3.1c.52.42 1.3.05 1.3-.62V5.12c0-.67-.78-1.04-1.3-.62Z" fill="currentColor" stroke="none"/><path d="M13.6 7.3a3.8 3.8 0 0 1 0 5.4"/><path d="M15.8 5.2a6.8 6.8 0 0 1 0 9.6"/></svg>';

const SVG_VOL_LOW =
  '<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.6 4.5 5.8 7.6H3.3a.8.8 0 0 0-.8.8v3.2c0 .44.36.8.8.8h2.5l3.8 3.1c.52.42 1.3.05 1.3-.62V5.12c0-.67-.78-1.04-1.3-.62Z" fill="currentColor" stroke="none"/><path d="M13.7 7.3a3.8 3.8 0 0 1 0 5.4"/></svg>';

const SVG_VOL_MUTE =
  '<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.6 4.5 5.8 7.6H3.3a.8.8 0 0 0-.8.8v3.2c0 .44.36.8.8.8h2.5l3.8 3.1c.52.42 1.3.05 1.3-.62V5.12c0-.67-.78-1.04-1.3-.62Z" fill="currentColor" stroke="none"/><path d="m13.5 7.8 4 4.4M17.5 7.8l-4 4.4"/></svg>';

const SVG_SPEED =
  '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.4 11.4a6 6 0 1 1 11.2 0"/><path d="M8 8.6 10.9 5.5"/><circle cx="8" cy="8.8" r="1.15" fill="currentColor" stroke="none"/></svg>';

const SVG_PIP =
  '<svg viewBox="0 0 16 16" width="14.5" height="14.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1.8" y="2.6" width="12.4" height="10.8" rx="2"/><rect x="8.1" y="7.7" width="4.6" height="3.6" rx="0.9" fill="currentColor" stroke="none"/></svg>';

const SVG_PIP_LARGE =
  '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4" width="19" height="16" rx="2.8"/><rect x="12" y="11.5" width="7.2" height="5.5" rx="1.3" fill="currentColor" stroke="none"/></svg>';

const SVG_FS_ENTER =
  '<svg viewBox="0 0 18 18" width="15.5" height="15.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 6.6V3.2h3.4M11.4 3.2h3.4v3.4M14.8 11.4v3.4h-3.4M6.6 14.8H3.2v-3.4"/></svg>';

const SVG_FS_EXIT =
  '<svg viewBox="0 0 18 18" width="15.5" height="15.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.6 3.2v3.4H3.2M14.8 6.6h-3.4V3.2M11.4 14.8v-3.4h3.4M3.2 11.4h3.4v3.4"/></svg>';

const SVG_CHECK =
  '<svg class="svp-speed-check" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.4 8.3 6.5 11.4 12.7 4.8"/></svg>';

const fmtClock = (sec: number): string => {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

const fmtRate = (rate: number): string =>
  Number.isInteger(rate) ? `${rate.toFixed(1)}x` : `${rate}x`;

const instances = new WeakMap<HTMLVideoElement, VideoControlsHandle>();

export function mountVideoControls(
  rawVideo: HTMLVideoElement,
  options: VideoControlsOptions = {},
): VideoControlsHandle {
  const existing = instances.get(rawVideo);
  if (existing) {
    if (typeof options.active === 'boolean') existing.setActive(options.active);
    return existing;
  }

  const video = rawVideo as WebkitVideoElement;
  const doc = document as WebkitDocument;
  const host = options.container || video.parentElement;
  if (!host) {
    throw new Error('mountVideoControls requires video to have a parent container');
  }

  host.classList.add('svp-host');
  video.controls = false;
  video.removeAttribute('controls');

  let isActive = options.active !== false;
  let desiredRate = 1.0;
  let lastNonZeroVolume = video.volume > 0 ? video.volume : 1;
  let isScrubbing = false;
  let isSpeedOpen = false;
  let idleTimer: number | undefined;

  const canStandardPip = () =>
    Boolean(document.pictureInPictureEnabled && !video.disablePictureInPicture);
  const canWebkitPip = () =>
    Boolean(
      typeof video.webkitSupportsPresentationMode === 'function' &&
        video.webkitSupportsPresentationMode('picture-in-picture'),
    );
  const supportsPip = canStandardPip() || canWebkitPip();

  const isInPip = () =>
    document.pictureInPictureElement === video ||
    video.webkitPresentationMode === 'picture-in-picture';

  const isFullscreen = () => {
    const fsEl = document.fullscreenElement || doc.webkitFullscreenElement;
    return fsEl === host || fsEl === video;
  };

  // Build custom Chinese UI DOM
  const ui = document.createElement('div');
  ui.className = `svp-ui${isActive ? '' : ' is-inactive'}`;
  ui.innerHTML = `
    <div class="svp-pulse" data-svp-pulse aria-hidden="true"></div>
    <div class="svp-pip-banner" data-svp-pip-banner hidden>
      <span class="svp-pip-badge" aria-hidden="true">${SVG_PIP_LARGE}</span>
      <strong>正在画中画小窗播放</strong>
      <small>您可边浏览页面其他内容，边在小窗观看演示</small>
      <button type="button" class="svp-pip-return" data-svp-pip-return>切回主窗口播放</button>
    </div>
    <div class="svp-bar" data-svp-bar>
      <div
        class="svp-progress"
        data-svp-progress
        role="slider"
        tabindex="0"
        aria-label="播放进度"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="0"
        aria-valuetext="00:00 / 00:00"
      >
        <div class="svp-track">
          <div class="svp-buffered" data-svp-buffered></div>
          <div class="svp-fill" data-svp-fill></div>
          <div class="svp-thumb" data-svp-thumb></div>
        </div>
        <div class="svp-seek-tip" data-svp-seek-tip>00:00</div>
      </div>

      <div class="svp-row">
        <div class="svp-left">
          <button
            type="button"
            class="svp-icon-btn"
            data-svp-play
            data-tip="播放"
            data-tip-align="left"
            aria-label="播放"
          >${SVG_PLAY}</button>

          <div class="svp-vol">
            <button
              type="button"
              class="svp-icon-btn"
              data-svp-mute
              data-tip="静音"
              aria-label="静音"
            >${SVG_VOL_HIGH}</button>
            <div class="svp-vol-slider">
              <input
                type="range"
                class="svp-vol-range"
                data-svp-vol-range
                min="0"
                max="1"
                step="0.02"
                value="1"
                aria-label="音量大小"
              />
            </div>
          </div>

          <div class="svp-time" aria-label="播放时间">
            <b data-svp-cur>00:00</b>
            <span>/</span>
            <span data-svp-dur>00:00</span>
          </div>
        </div>

        <div class="svp-right">
          <div class="svp-speed-wrap" data-svp-speed-wrap>
            <button
              type="button"
              class="svp-pill-btn"
              data-svp-speed-btn
              aria-haspopup="menu"
              aria-expanded="false"
              aria-label="播放倍速"
            >
              ${SVG_SPEED}
              <span data-svp-speed-label>倍速</span>
            </button>
            <div class="svp-speed-menu" data-svp-speed-menu role="menu" aria-label="播放倍速" hidden>
              <div class="svp-menu-head">
                <span>播放倍速</span>
              </div>
              ${SPEED_OPTIONS.map(
                (opt) => `
                <button
                  type="button"
                  class="svp-speed-opt${opt.rate === 1 ? ' is-selected' : ''}"
                  role="menuitemradio"
                  aria-checked="${opt.rate === 1 ? 'true' : 'false'}"
                  data-svp-rate="${opt.rate}"
                >
                  <span class="svp-speed-opt-main">
                    <b>${fmtRate(opt.rate)}</b>
                    <small>${opt.tag}</small>
                  </span>
                  ${SVG_CHECK}
                </button>`,
              ).join('')}
            </div>
          </div>

          <button
            type="button"
            class="svp-pill-btn"
            data-svp-pip
            aria-label="开启画中画小窗播放"
            aria-pressed="false"
            ${supportsPip ? '' : 'hidden'}
          >
            ${SVG_PIP}
            <span class="svp-pip-text" data-svp-pip-label>画中画</span>
          </button>

          <button
            type="button"
            class="svp-icon-btn"
            data-svp-fs
            data-tip="全屏"
            data-tip-align="right"
            aria-label="全屏"
          >${SVG_FS_ENTER}</button>
        </div>
      </div>
    </div>
  `;
  host.append(ui);

  const pulseEl = ui.querySelector<HTMLElement>('[data-svp-pulse]')!;
  const pipBanner = ui.querySelector<HTMLElement>('[data-svp-pip-banner]')!;
  const pipReturnBtn = ui.querySelector<HTMLButtonElement>('[data-svp-pip-return]')!;
  const barEl = ui.querySelector<HTMLElement>('[data-svp-bar]')!;
  const progressEl = ui.querySelector<HTMLElement>('[data-svp-progress]')!;
  const bufferedEl = ui.querySelector<HTMLElement>('[data-svp-buffered]')!;
  const fillEl = ui.querySelector<HTMLElement>('[data-svp-fill]')!;
  const thumbEl = ui.querySelector<HTMLElement>('[data-svp-thumb]')!;
  const seekTipEl = ui.querySelector<HTMLElement>('[data-svp-seek-tip]')!;
  const playBtn = ui.querySelector<HTMLButtonElement>('[data-svp-play]')!;
  const muteBtn = ui.querySelector<HTMLButtonElement>('[data-svp-mute]')!;
  const volRange = ui.querySelector<HTMLInputElement>('[data-svp-vol-range]')!;
  const curEl = ui.querySelector<HTMLElement>('[data-svp-cur]')!;
  const durEl = ui.querySelector<HTMLElement>('[data-svp-dur]')!;
  const speedWrap = ui.querySelector<HTMLElement>('[data-svp-speed-wrap]')!;
  const speedBtn = ui.querySelector<HTMLButtonElement>('[data-svp-speed-btn]')!;
  const speedLabel = ui.querySelector<HTMLElement>('[data-svp-speed-label]')!;
  const speedMenu = ui.querySelector<HTMLElement>('[data-svp-speed-menu]')!;
  const speedOpts = Array.from(ui.querySelectorAll<HTMLButtonElement>('[data-svp-rate]'));
  const pipBtn = ui.querySelector<HTMLButtonElement>('[data-svp-pip]')!;
  const pipLabel = ui.querySelector<HTMLElement>('[data-svp-pip-label]')!;
  const fsBtn = ui.querySelector<HTMLButtonElement>('[data-svp-fs]')!;

  const flashPulse = (iconHtml: string) => {
    pulseEl.innerHTML = iconHtml;
    pulseEl.classList.remove('is-animating');
    void pulseEl.offsetWidth;
    pulseEl.classList.add('is-animating');
  };

  const setIdle = (idle: boolean) => {
    const shouldIdle =
      idle && !video.paused && !video.ended && !isSpeedOpen && !isScrubbing && !isInPip();
    ui.classList.toggle('is-idle', shouldIdle);
    host.classList.toggle('is-svp-idle', shouldIdle);
  };

  const wakeControls = () => {
    window.clearTimeout(idleTimer);
    setIdle(false);
    if (!video.paused && !video.ended && !isSpeedOpen && !isScrubbing) {
      idleTimer = window.setTimeout(() => {
        if (!barEl.matches(':hover') && !ui.matches(':focus-within')) {
          setIdle(true);
        }
      }, 2400);
    }
  };

  const setSpeedMenuOpen = (open: boolean) => {
    isSpeedOpen = open;
    speedMenu.hidden = !open;
    speedBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      window.clearTimeout(idleTimer);
      setIdle(false);
    } else {
      wakeControls();
    }
  };

  const syncPlayState = () => {
    if (video.ended) {
      playBtn.innerHTML = SVG_REPLAY;
      playBtn.setAttribute('aria-label', '重新播放');
      playBtn.setAttribute('data-tip', '重新播放');
    } else if (video.paused) {
      playBtn.innerHTML = SVG_PLAY;
      playBtn.setAttribute('aria-label', '播放');
      playBtn.setAttribute('data-tip', '播放');
    } else {
      playBtn.innerHTML = SVG_PAUSE;
      playBtn.setAttribute('aria-label', '暂停');
      playBtn.setAttribute('data-tip', '暂停');
    }
  };

  const syncVolumeState = () => {
    const effectiveVol = video.muted ? 0 : video.volume;
    if (video.volume > 0 && !video.muted) {
      lastNonZeroVolume = video.volume;
    }
    volRange.value = String(effectiveVol);
    volRange.style.setProperty('--vol-pct', `${Math.round(effectiveVol * 100)}%`);

    if (video.muted || effectiveVol === 0) {
      muteBtn.innerHTML = SVG_VOL_MUTE;
      muteBtn.setAttribute('aria-label', '开启声音');
      muteBtn.setAttribute('data-tip', '开启声音');
    } else if (effectiveVol < 0.5) {
      muteBtn.innerHTML = SVG_VOL_LOW;
      muteBtn.setAttribute('aria-label', '静音');
      muteBtn.setAttribute('data-tip', '静音');
    } else {
      muteBtn.innerHTML = SVG_VOL_HIGH;
      muteBtn.setAttribute('aria-label', '静音');
      muteBtn.setAttribute('data-tip', '静音');
    }
  };

  const syncTimeAndProgress = () => {
    const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
    const cur = Number.isFinite(video.currentTime) ? Math.min(video.currentTime, dur || Infinity) : 0;
    const pct = dur > 0 ? Math.max(0, Math.min(100, (cur / dur) * 100)) : 0;

    curEl.textContent = fmtClock(cur);
    durEl.textContent = fmtClock(dur);

    if (!isScrubbing) {
      fillEl.style.width = `${pct}%`;
      thumbEl.style.left = `${pct}%`;
    }

    progressEl.setAttribute('aria-valuemax', String(Math.round(dur || 100)));
    progressEl.setAttribute('aria-valuenow', String(Math.round(cur)));
    progressEl.setAttribute('aria-valuetext', `${fmtClock(cur)} / ${fmtClock(dur)}`);

    if (dur > 0 && video.buffered && video.buffered.length > 0) {
      let bufferedEnd = 0;
      for (let i = 0; i < video.buffered.length; i += 1) {
        if (video.buffered.start(i) <= cur + 0.5) {
          bufferedEnd = Math.max(bufferedEnd, video.buffered.end(i));
        }
      }
      const bufPct = Math.max(0, Math.min(100, (bufferedEnd / dur) * 100));
      bufferedEl.style.width = `${bufPct}%`;
    } else {
      bufferedEl.style.width = '0%';
    }
  };

  const syncRateState = () => {
    const rate = Number.isFinite(video.playbackRate) && video.playbackRate > 0 ? video.playbackRate : 1;
    const isModified = Math.abs(rate - 1) > 0.01;
    speedLabel.textContent = isModified ? fmtRate(rate) : '倍速';
    speedBtn.classList.toggle('is-active', isModified);
    speedOpts.forEach((opt) => {
      const optRate = Number(opt.dataset.svpRate || 1);
      const selected = Math.abs(optRate - rate) < 0.01;
      opt.classList.toggle('is-selected', selected);
      opt.setAttribute('aria-checked', String(selected));
    });
  };

  const applyRate = (rate: number) => {
    desiredRate = rate;
    try {
      video.defaultPlaybackRate = rate;
      video.playbackRate = rate;
    } catch {}
    syncRateState();
  };

  const syncPipState = () => {
    const active = isInPip();
    pipBtn.classList.toggle('is-active', active);
    pipBtn.setAttribute('aria-pressed', String(active));
    pipBtn.setAttribute('aria-label', active ? '退出画中画小窗' : '开启画中画小窗播放');
    pipLabel.textContent = active ? '退出小窗' : '画中画';
    pipBanner.hidden = !active;
    if (active) setIdle(false);
  };

  const syncFullscreenState = () => {
    const fs = isFullscreen();
    fsBtn.innerHTML = fs ? SVG_FS_EXIT : SVG_FS_ENTER;
    fsBtn.setAttribute('aria-label', fs ? '退出全屏' : '全屏');
    fsBtn.setAttribute('data-tip', fs ? '退出全屏' : '全屏');
  };

  const togglePlay = (withPulse = false) => {
    if (!isActive) return;
    if (video.paused || video.ended) {
      if (video.ended) {
        try {
          video.currentTime = 0;
        } catch {}
      }
      video.play().catch(() => {});
      if (withPulse) flashPulse(SVG_PLAY);
    } else {
      video.pause();
      if (withPulse) flashPulse(SVG_PAUSE);
    }
    wakeControls();
  };

  const toggleMute = () => {
    if (video.muted || video.volume === 0) {
      video.muted = false;
      video.volume = lastNonZeroVolume > 0 ? lastNonZeroVolume : 1;
    } else {
      lastNonZeroVolume = video.volume;
      video.muted = true;
    }
    syncVolumeState();
    wakeControls();
  };

  const exitPip = async () => {
    try {
      if (document.pictureInPictureElement === video) {
        await document.exitPictureInPicture();
      } else if (
        video.webkitPresentationMode === 'picture-in-picture' &&
        typeof video.webkitSetPresentationMode === 'function'
      ) {
        video.webkitSetPresentationMode('inline');
      }
    } catch {}
    syncPipState();
  };

  const togglePip = async () => {
    if (!supportsPip) return;
    setSpeedMenuOpen(false);
    if (isInPip()) {
      await exitPip();
      return;
    }
    const enter = async () => {
      try {
        if (canStandardPip() && typeof video.requestPictureInPicture === 'function') {
          await video.requestPictureInPicture();
        } else if (canWebkitPip() && typeof video.webkitSetPresentationMode === 'function') {
          video.webkitSetPresentationMode('picture-in-picture');
        }
      } catch {}
      syncPipState();
    };
    if (video.readyState >= 1) {
      await enter();
    } else if (video.src || video.currentSrc) {
      video.addEventListener('loadedmetadata', () => void enter(), { once: true });
    }
  };

  const toggleFullscreen = async () => {
    setSpeedMenuOpen(false);
    try {
      if (isFullscreen()) {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
      } else if (host.requestFullscreen) {
        await host.requestFullscreen();
      } else if (
        'webkitRequestFullscreen' in host &&
        typeof (host as HTMLElement & { webkitRequestFullscreen?: () => void })
          .webkitRequestFullscreen === 'function'
      ) {
        (host as HTMLElement & { webkitRequestFullscreen: () => void }).webkitRequestFullscreen();
      } else if (typeof video.webkitEnterFullscreen === 'function') {
        video.webkitEnterFullscreen();
      }
    } catch {
      if (typeof video.webkitEnterFullscreen === 'function') {
        try {
          video.webkitEnterFullscreen();
        } catch {}
      }
    }
    syncFullscreenState();
    wakeControls();
  };

  // Timeline scrubbing & hover preview
  const getFractionFromClientX = (clientX: number): number => {
    const rect = progressEl.getBoundingClientRect();
    if (rect.width <= 0) return 0;
    return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  };

  const updateSeekPreview = (clientX: number) => {
    const rect = progressEl.getBoundingClientRect();
    if (rect.width <= 0) return;
    const frac = getFractionFromClientX(clientX);
    const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
    seekTipEl.textContent = fmtClock(frac * dur);
    const clampedPx = Math.max(22, Math.min(rect.width - 22, frac * rect.width));
    seekTipEl.style.left = `${clampedPx}px`;
  };

  const scrubToClientX = (clientX: number) => {
    const frac = getFractionFromClientX(clientX);
    const pct = frac * 100;
    fillEl.style.width = `${pct}%`;
    thumbEl.style.left = `${pct}%`;
    updateSeekPreview(clientX);
    const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
    if (dur > 0) {
      try {
        video.currentTime = frac * dur;
      } catch {}
      curEl.textContent = fmtClock(frac * dur);
    }
  };

  progressEl.addEventListener('pointermove', (e) => {
    updateSeekPreview(e.clientX);
    if (isScrubbing) {
      scrubToClientX(e.clientX);
    }
  });

  progressEl.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    isScrubbing = true;
    progressEl.classList.add('is-scrubbing');
    try {
      progressEl.setPointerCapture(e.pointerId);
    } catch {}
    scrubToClientX(e.clientX);
    wakeControls();
  });

  const finishScrub = (e: PointerEvent) => {
    if (!isScrubbing) return;
    isScrubbing = false;
    progressEl.classList.remove('is-scrubbing');
    try {
      if (progressEl.hasPointerCapture(e.pointerId)) {
        progressEl.releasePointerCapture(e.pointerId);
      }
    } catch {}
    syncTimeAndProgress();
    wakeControls();
  };

  progressEl.addEventListener('pointerup', finishScrub);
  progressEl.addEventListener('pointercancel', finishScrub);

  progressEl.addEventListener('keydown', (e) => {
    const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
    if (dur <= 0) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      video.currentTime = Math.max(0, video.currentTime - 5);
      wakeControls();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      video.currentTime = Math.min(dur, video.currentTime + 5);
      wakeControls();
    }
  });

  // Control button bindings
  barEl.addEventListener('click', (e) => e.stopPropagation());
  barEl.addEventListener('dblclick', (e) => e.stopPropagation());

  playBtn.addEventListener('click', () => togglePlay(false));
  muteBtn.addEventListener('click', toggleMute);

  volRange.addEventListener('input', () => {
    const nextVol = Math.max(0, Math.min(1, Number(volRange.value)));
    video.volume = nextVol;
    video.muted = nextVol === 0;
    if (nextVol > 0) lastNonZeroVolume = nextVol;
    syncVolumeState();
    wakeControls();
  });

  speedBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setSpeedMenuOpen(!isSpeedOpen);
  });

  speedOpts.forEach((opt) => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      const rate = Number(opt.dataset.svpRate || 1);
      applyRate(rate);
      setSpeedMenuOpen(false);
    });
  });

  pipBtn.addEventListener('click', () => void togglePip());
  pipReturnBtn.addEventListener('click', () => void exitPip());
  fsBtn.addEventListener('click', () => void toggleFullscreen());

  // Click / touch / double-click on video surface
  let lastPointerType = 'mouse';
  video.addEventListener('pointerdown', (e) => {
    lastPointerType = e.pointerType || 'mouse';
  });

  video.addEventListener('click', (e) => {
    if (!isActive) return;
    if (isSpeedOpen) {
      setSpeedMenuOpen(false);
      return;
    }
    if (lastPointerType === 'touch' && ui.classList.contains('is-idle') && !video.paused) {
      e.preventDefault();
      wakeControls();
      return;
    }
    togglePlay(true);
  });

  video.addEventListener('dblclick', (e) => {
    if (!isActive || lastPointerType === 'touch') return;
    e.preventDefault();
    void toggleFullscreen();
  });

  // Pointer activity wake / idle auto-hide
  host.addEventListener('pointermove', () => {
    if (isActive) wakeControls();
  });
  host.addEventListener('pointerleave', () => {
    if (isActive && !video.paused && !isSpeedOpen && !isScrubbing) {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setIdle(true), 450);
    }
  });

  // Close speed menu on outside click or Escape (without closing parent <dialog>)
  document.addEventListener('pointerdown', (e) => {
    if (isSpeedOpen && !speedWrap.contains(e.target as Node)) {
      setSpeedMenuOpen(false);
    }
  });

  document.addEventListener(
    'keydown',
    (e) => {
      if (!isActive) return;
      if (e.key === 'Escape' && isSpeedOpen) {
        e.preventDefault();
        e.stopPropagation();
        setSpeedMenuOpen(false);
        speedBtn.focus();
        return;
      }

      // Keyboard shortcuts when focus is within this player's host or dialog
      const activeEl = document.activeElement;
      const inInteractiveInput =
        activeEl instanceof HTMLInputElement ||
        activeEl instanceof HTMLTextAreaElement ||
        activeEl instanceof HTMLSelectElement;
      if (inInteractiveInput && activeEl !== volRange) return;

      const parentDialog = host.closest('dialog');
      const scopeActive =
        host.contains(activeEl) ||
        isFullscreen() ||
        Boolean(parentDialog && parentDialog.open && parentDialog.contains(activeEl));
      if (!scopeActive) return;

      if ((e.key === ' ' || e.key === 'k' || e.key === 'K') && !(activeEl instanceof HTMLButtonElement) && !(activeEl instanceof HTMLAnchorElement)) {
        e.preventDefault();
        togglePlay(true);
      } else if (e.key === 'ArrowLeft' && activeEl !== progressEl && activeEl !== volRange) {
        const dur = Number.isFinite(video.duration) ? video.duration : 0;
        if (dur > 0) {
          e.preventDefault();
          video.currentTime = Math.max(0, video.currentTime - 5);
          wakeControls();
        }
      } else if (e.key === 'ArrowRight' && activeEl !== progressEl && activeEl !== volRange) {
        const dur = Number.isFinite(video.duration) ? video.duration : 0;
        if (dur > 0) {
          e.preventDefault();
          video.currentTime = Math.min(dur, video.currentTime + 5);
          wakeControls();
        }
      } else if ((e.key === 'm' || e.key === 'M') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        toggleMute();
      } else if ((e.key === 'f' || e.key === 'F') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        void toggleFullscreen();
      }
    },
    true,
  );

  // Media events synchronization
  video.addEventListener('play', () => {
    if (Math.abs(video.playbackRate - desiredRate) > 0.01) {
      try {
        video.playbackRate = desiredRate;
      } catch {}
    }
    syncPlayState();
    wakeControls();
  });
  video.addEventListener('playing', () => {
    syncPlayState();
    wakeControls();
  });
  video.addEventListener('pause', () => {
    syncPlayState();
    window.clearTimeout(idleTimer);
    setIdle(false);
  });
  video.addEventListener('ended', () => {
    syncPlayState();
    window.clearTimeout(idleTimer);
    setIdle(false);
  });
  video.addEventListener('loadedmetadata', () => {
    if (Math.abs(video.playbackRate - desiredRate) > 0.01) {
      try {
        video.defaultPlaybackRate = desiredRate;
        video.playbackRate = desiredRate;
      } catch {}
    }
    syncTimeAndProgress();
    syncRateState();
  });
  video.addEventListener('durationchange', syncTimeAndProgress);
  video.addEventListener('timeupdate', syncTimeAndProgress);
  video.addEventListener('progress', syncTimeAndProgress);
  video.addEventListener('volumechange', syncVolumeState);
  video.addEventListener('ratechange', syncRateState);
  video.addEventListener('enterpictureinpicture', syncPipState);
  video.addEventListener('leavepictureinpicture', syncPipState);
  video.addEventListener('webkitpresentationmodechanged', syncPipState);

  document.addEventListener('fullscreenchange', syncFullscreenState);
  document.addEventListener('webkitfullscreenchange', syncFullscreenState);

  // Initial sync
  syncPlayState();
  syncVolumeState();
  syncTimeAndProgress();
  syncRateState();
  syncPipState();
  syncFullscreenState();

  const handle: VideoControlsHandle = {
    setActive(nextActive: boolean) {
      isActive = nextActive;
      video.controls = false;
      video.removeAttribute('controls');
      ui.classList.toggle('is-inactive', !nextActive);
      if (!nextActive) {
        setSpeedMenuOpen(false);
        window.clearTimeout(idleTimer);
        setIdle(false);
      } else {
        syncPlayState();
        syncTimeAndProgress();
        wakeControls();
      }
    },
    closeMenus() {
      setSpeedMenuOpen(false);
    },
    exitPipIfActive() {
      if (isInPip()) {
        void exitPip();
      }
    },
    getRate() {
      return desiredRate;
    },
    setRate(rate: number) {
      applyRate(rate);
    },
  };

  instances.set(rawVideo, handle);
  return handle;
}
