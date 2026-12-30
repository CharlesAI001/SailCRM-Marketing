import { domains as data } from '../../data/capabilities';
import { heroHighlights } from '../../data/hero-highlights';
import { mountVideoControls } from '../../scripts/shared/video-controls';
import movies from './movies.json';
const root = document.querySelector('[data-sail-home]');
const $ = (s) => root.querySelector(s),
  all = (s) => [...root.querySelectorAll(s)],
  modal = $('dialog'),
  sea = $('.sea');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const compactHeroMedia = matchMedia('(max-width: 920px)');
function motion() {
  const stop = reducedMotion || $('#hero').getBoundingClientRect().bottom < 0 || modal.open;
  if (stop || compactHeroMedia.matches) sea.pause();
  else sea.play().catch(() => {});
  $('#hero').classList.toggle('paused', stop);
}
compactHeroMedia.addEventListener('change', motion);
new IntersectionObserver(motion).observe($('#hero'));
motion();

// Hero Primary CTA: Gentle Magnetic Cursor Pull on Desktop
const heroCta = $('[data-hero-cta]');
if (heroCta && !reducedMotion && matchMedia('(pointer: fine)').matches) {
  heroCta.addEventListener(
    'pointermove',
    (e) => {
      const r = heroCta.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      const dx = ((e.clientX - r.left) / r.width - 0.5) * 7;
      const dy = ((e.clientY - r.top) / r.height - 0.5) * 5;
      heroCta.style.setProperty('--cta-mx', `${dx.toFixed(2)}px`);
      heroCta.style.setProperty('--cta-my', `${dy.toFixed(2)}px`);
    },
    { passive: true },
  );
  heroCta.addEventListener('pointerleave', () => {
    heroCta.style.setProperty('--cta-mx', '0px');
    heroCta.style.setProperty('--cta-my', '0px');
  });
}

const checkIcon =
  '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.4 6.5 11.4 12.5 4.8"/></svg>';
const arrowRightIcon =
  '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8h9m-3.6-3.6L12.5 8l-3.6 3.6"/></svg>';

let activeDomain = -1;

function renderModalBody() {
  const d = data[activeDomain];
  if (!d) return;
  const highlights = d.chips.slice(0, 6);
  $('#content').innerHTML =
    '<ul class="fd-list">' +
    highlights
      .map(
        (c) =>
          '<li class="fd-item is-pro"><div class="fd-item-main"><span class="fd-check" aria-hidden="true">' +
          checkIcon +
          '</span><span class="fd-name">' +
          c.name +
          '</span></div></li>',
      )
      .join('') +
    '</ul>' +
    '<p style="margin:14px 2px 0;font-size:13px;line-height:1.6;color:#56677f;">更多细分流程、岗位保密规则与打印单据均支持按贵司实际业务按需裁剪配置，联系顾问即可获取完整方案清单。</p>';
  $('#content').scrollTop = 0;
}

function openFeatureModal(domainIndex) {
  const d = data[domainIndex];
  if (!d) return;
  activeDomain = domainIndex;
  player.pause();
  modal.style.setProperty('--c', colors[domainIndex]);
  $('#fd-kicker').innerHTML = '<span class="fd-dot" aria-hidden="true"></span>' + d.code;
  $('#caption').textContent = d.name;
  $('#fd-sub').textContent = d.title;

  renderModalBody();

  const secLink = d.altHref
    ? '<a class="fd-sec-link" href="' + d.altHref + '">' + (d.altLabel || '查看关联方案 ↗') + '</a>'
    : '<button type="button" class="fd-sec-link" data-open-consult="功能弹窗咨询团队专属配置与报价">咨询团队配置与报价 →</button>';

  $('#fd-foot').innerHTML =
    secLink +
    '<a class="fd-cta" href="' +
    d.href +
    '">进入「' +
    (d.altHref ? '客户与跟进' : d.name) +
    '」专页' +
    arrowRightIcon +
    '</a>';

  if (!modal.open) modal.showModal();
  motion();
}

$('#fd-close').onclick = () => modal.close();
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.close();
    return;
  }
  const trigger = e.target.closest?.('[data-open-video], [data-open-consult]');
  if (trigger && modal.open) {
    modal.close();
  }
});
modal.onclose = () => {
  motion();
};

const escapeAttr = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

function openHighlightModal(idx) {
  const item = heroHighlights[idx];
  if (!item) return;
  player.pause();
  modal.style.setProperty('--c', item.accent);
  $('#fd-kicker').innerHTML = '<span class="fd-dot" aria-hidden="true"></span>' + item.kicker;
  $('#caption').textContent = item.title;
  $('#fd-sub').textContent = item.summary;

  const videoBlock = item.video
    ? '<div class="fd-video-bar">' +
      '<div class="fd-video-meta">' +
      '<img class="fd-video-thumb" src="' +
      escapeAttr(item.video.poster) +
      '" alt="" loading="lazy">' +
      '<div class="fd-video-copy">' +
      '<small>实机操作短片</small>' +
      '<strong>' +
      item.video.title +
      '</strong>' +
      '</div>' +
      '</div>' +
      '<button type="button" class="fd-video-btn" data-open-video="' +
      escapeAttr(item.video.src) +
      '" data-video-title="' +
      escapeAttr(item.video.title) +
      '" data-video-poster="' +
      escapeAttr(item.video.poster) +
      '" data-video-chapters="' +
      escapeAttr(JSON.stringify(item.video.chapters)) +
      '" data-video-page-url="' +
      escapeAttr(item.href) +
      '" data-video-page-label="' +
      escapeAttr(item.ctaLabel + ' →') +
      '">▶　看 70 秒实机演示</button>' +
      '</div>'
    : '';

  $('#content').innerHTML =
    '<ul class="fd-list">' +
    item.bullets
      .map(
        (b) =>
          '<li class="fd-item is-pro"><div class="fd-item-main"><span class="fd-check" aria-hidden="true">' +
          checkIcon +
          '</span><span class="fd-name">' +
          b +
          '</span></div></li>',
      )
      .join('') +
    '</ul>' +
    videoBlock;
  $('#content').scrollTop = 0;

  $('#fd-foot').innerHTML =
    '<a class="fd-sec-link" href="/contact/?source=hero">免费预约 1v1 演示 →</a>' +
    '<a class="fd-cta" href="' +
    escapeAttr(item.href) +
    '">' +
    item.ctaLabel +
    arrowRightIcon +
    '</a>';

  if (!modal.open) modal.showModal();
  motion();
}

const tickerRoot = $('[data-hl-ticker]');
const tickerViewport = $('[data-hl-viewport]');
const tickerTrack = $('[data-hl-track]');
const primaryGroup = $('[data-hl-group="primary"]');

if (tickerRoot && tickerViewport && tickerTrack && primaryGroup) {
  let offset = 0;
  let loopWidth = 0;
  let currentSpeed = reducedMotion ? 0 : 38;
  const baseSpeed = 38;
  let isHovered = false;
  let isFocused = false;
  let isDragging = false;
  let dragMoved = false;
  let suppressClickUntil = 0;
  let dragStartX = 0;
  let dragStartOffset = 0;
  let lastPointerX = 0;
  let lastPointerTime = 0;
  let flingVelocity = 0;
  let nudgeRemaining = 0;
  let lastTs = 0;

  const measureLoop = () => {
    const w = primaryGroup.getBoundingClientRect().width;
    if (w > 0) {
      loopWidth = w;
      offset = ((offset % loopWidth) + loopWidth) % loopWidth;
    }
  };

  let lastRenderedX = NaN;

  const applyTransform = () => {
    if (loopWidth > 0) {
      offset = ((offset % loopWidth) + loopWidth) % loopWidth;
    }
    const dpr = window.devicePixelRatio || 1;
    const snapped = Math.round(offset * dpr) / dpr;
    if (snapped === lastRenderedX) return;
    lastRenderedX = snapped;
    tickerTrack.style.transform = `translateX(${-snapped}px)`;
  };

  measureLoop();
  if ('ResizeObserver' in window) {
    new ResizeObserver(measureLoop).observe(primaryGroup);
  } else {
    window.addEventListener('resize', measureLoop);
  }

  const tick = (ts) => {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.064, (ts - lastTs) / 1000);
    lastTs = ts;

    const heroPaused = $('#hero').classList.contains('paused') || modal.open;

    if (!isDragging && loopWidth > 0) {
      if (Math.abs(nudgeRemaining) > 0.4) {
        const step = nudgeRemaining * Math.min(1, dt * 11);
        offset += step;
        nudgeRemaining -= step;
        applyTransform();
      } else {
        nudgeRemaining = 0;
        if (Math.abs(flingVelocity) > 4) {
          offset += flingVelocity * dt;
          flingVelocity *= Math.pow(0.04, dt);
          applyTransform();
        } else {
          flingVelocity = 0;
          const targetSpeed =
            reducedMotion || heroPaused || isHovered || isFocused ? 0 : baseSpeed;
          currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, dt * 8);
          if (currentSpeed > 0.15) {
            offset += currentSpeed * dt;
            applyTransform();
          }
        }
      }
    }

    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  tickerRoot.addEventListener('mouseenter', () => {
    isHovered = true;
  });
  tickerRoot.addEventListener('mouseleave', () => {
    isHovered = false;
  });
  tickerRoot.addEventListener('focusin', (e) => {
    if (e.target?.matches?.(':focus-visible')) {
      isFocused = true;
    }
  });
  tickerRoot.addEventListener('focusout', (e) => {
    if (!tickerRoot.contains(e.relatedTarget)) {
      isFocused = false;
    }
  });

  tickerViewport.addEventListener(
    'wheel',
    (e) => {
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      if (absX > absY && absX > 0.5) {
        e.preventDefault();
        nudgeRemaining = 0;
        flingVelocity = 0;
        offset += e.deltaX;
        applyTransform();
      } else if (e.shiftKey && absY > 0.5) {
        e.preventDefault();
        nudgeRemaining = 0;
        flingVelocity = 0;
        offset += e.deltaY;
        applyTransform();
      }
    },
    { passive: false },
  );

  tickerViewport.addEventListener('dragstart', (e) => {
    e.preventDefault();
  });

  tickerViewport.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    isDragging = true;
    dragMoved = false;
    nudgeRemaining = 0;
    flingVelocity = 0;
    dragStartX = e.clientX;
    lastPointerX = e.clientX;
    lastPointerTime = performance.now();
    dragStartOffset = offset;
    tickerViewport.classList.add('is-dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    if (Math.abs(dx) > 6) {
      dragMoved = true;
    }
    if (dragMoved) {
      const now = performance.now();
      const dtMs = Math.max(8, now - lastPointerTime);
      const instVel = ((lastPointerX - e.clientX) / dtMs) * 1000;
      flingVelocity = flingVelocity * 0.4 + instVel * 0.6;
      lastPointerX = e.clientX;
      lastPointerTime = now;
      offset = dragStartOffset - dx;
      applyTransform();
    }
  });

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    tickerViewport.classList.remove('is-dragging');
    if (dragMoved) {
      suppressClickUntil = performance.now() + 180;
    } else {
      flingVelocity = 0;
    }
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  $('[data-hl-prev]')?.addEventListener('click', () => {
    flingVelocity = 0;
    nudgeRemaining -= 320;
  });
  $('[data-hl-next]')?.addEventListener('click', () => {
    flingVelocity = 0;
    nudgeRemaining += 320;
  });

  tickerTrack.addEventListener('click', (e) => {
    const card = e.target.closest?.('[data-hl-card]');
    if (!card) return;
    if (performance.now() < suppressClickUntil) {
      e.preventDefault();
      return;
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const idx = Number(card.dataset.hlCard);
    if (Number.isFinite(idx)) {
      openHighlightModal(idx);
    }
  });
}

const demo = $('.demo'),
  port = $('#port');
port.onchange = () => {
  $('.stamp').textContent = port.value ? '待核对' : '待补充';
  $('.stamp').classList.toggle('ready', !!port.value);
  $('#tip').textContent = port.value
    ? '已补充目的港。请核对单价和运输条款后再发送。'
    : '建议追问　Which port should we quote for?';
};
$('#replay').onclick = () => {
  port.value = '';
  port.onchange();
  demo.classList.remove('run');
  void demo.offsetWidth;
  demo.classList.add('run');
};
new IntersectionObserver(
  ([e], obs) => {
    if (e.isIntersecting) {
      demo.classList.add('run');
      obs.disconnect();
    }
  },
  { threshold: 0.23 },
).observe(demo);
const base = [
  '老报价表，1 分钟变英文 PI',
  '客户聊过什么，一处查清',
  '按目标毛利反推美金报价',
  '哪笔订单延期，及时预警',
  '按真实结汇水单核对回款',
  '不同岗位，看到不同信息',
];
const extra = [
  '聊天记录一键生成报价单',
  '独立通道安全群发开发信',
  '多厂比价，锁死采购底价',
  '驻厂验货合格，再放行出运',
  '算清每笔订单到手真净利',
  '订单群协同，自动隐藏底价',
];
const filmDestinations = [
  ['/videos/', '进入演示中心看 10 部短片 →'],
  ['/marketing-system/', '进入「营销获客体系」专页 →'],
  ['/marketing-system/#nine-moves', '查看「九招谈单教练」详情 →'],
  ['/ai/', '进入「AI 智能提效」专页 →'],
  ['/product/insights/', '进入「财务与利润核算」专页 →'],
  ['/product/collaboration/', '进入「权限保密与自定义」专页 →'],
];
const colors = ['#165bec', '#2563eb', '#0d7a5f', '#1d4ed8', '#1e50b5', '#3b5998'];
const upRightIcon =
  '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4.6 11.4 11.4 4.6M5.8 4.6h5.6v5.6"/></svg>';
const flowArrow =
  '<span class="m-flow"><svg viewBox="0 0 22 12" width="19" height="11" fill="none"><path d="M1.5 6h16.5M14.2 2.2 18.5 6l-4.3 3.8" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
const waTinyIcon =
  '<svg viewBox="0 0 16 16" width="13" height="13" fill="none"><path d="M8 2a5.7 5.7 0 0 0-4.96 8.53L2.4 13.6l3.05-.77A5.7 5.7 0 1 0 8 2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M6.3 5.8c-.28-.02-.52.14-.67.42-.2.38-.42.98-.1 1.72.37.85 1.28 1.9 2.38 2.45.78.39 1.4.36 1.84.1.32-.19.5-.52.46-.84l-.86-.45-.46.48c-.17.16-.42.18-.7.03-.58-.3-1.15-.88-1.45-1.46-.14-.26-.12-.5.04-.66l.38-.42-.43-.88c-.1-.2-.24-.28-.43-.29Z" fill="currentColor"/></svg>';
const docTinyIcon =
  '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.4 2.2h4.9l3.1 3.1v8.1a1.3 1.3 0 0 1-1.3 1.3H4.4a1.3 1.3 0 0 1-1.3-1.3V3.5a1.3 1.3 0 0 1 1.3-1.3Z"/><path d="M9.1 2.3v3.1h3.1M5.4 8.7h5.2M5.4 11.2h3.5"/></svg>';
const gaugeTinyIcon =
  '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="M2.8 11.2a5.5 5.5 0 1 1 10.4 0"/><path d="M8 8.6 10.6 5.7"/><circle cx="8" cy="8.8" r="1.2" fill="currentColor" stroke="none"/></svg>';
const checkBadgeIcon =
  '<svg viewBox="0 0 14 14" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3.1 7.2 5.8 9.9 10.9 4.3"/></svg>';
const eyeTinyIcon =
  '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1.8 8s2.3-4.1 6.2-4.1S14.2 8 14.2 8s-2.3 4.1-6.2 4.1S1.8 8 1.8 8Z"/><circle cx="8" cy="8" r="1.9"/></svg>';
const lockTinyIcon =
  '<svg viewBox="0 0 16 16" width="12.5" height="12.5" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><rect x="3.4" y="7.2" width="9.2" height="6.4" rx="1.8"/><path d="M5.4 7.2V5.3a2.6 2.6 0 0 1 5.2 0v1.9"/></svg>';
const chart =
  '<svg class="m-chart-svg" viewBox="0 0 132 50" fill="none">' +
  '<defs><linearGradient id="m-profit-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e50b5" stop-opacity="0.22"/><stop offset="100%" stop-color="#1e50b5" stop-opacity="0"/></linearGradient></defs>' +
  '<line class="m-chart-base" x1="4" y1="43" x2="128" y2="43"/>' +
  '<path class="m-chart-area" d="M5 39 L22 32 L34 35 L53 21 L69 25 L94 12 L104 17 L123 7 L123 43 L5 43 Z"/>' +
  '<path class="m-chart-line" pathLength="1" d="M5 39 L22 32 L34 35 L53 21 L69 25 L94 12 L104 17 L123 7"/>' +
  '<circle class="m-chart-halo" cx="123" cy="7" r="5.5"/>' +
  '<circle class="m-chart-dot" cx="123" cy="7" r="2.7"/>' +
  '</svg>';
function render() {
  $('.grid').replaceChildren();
  data.forEach((d, i) => {
    const pro = [0, 3, 4].includes(i);
    const visual = [
      '<span class="m-pill"><span class="m-ico is-wa">' +
        waTinyIcon +
        '</span>WhatsApp</span>' +
        flowArrow +
        '<span class="mini-ai-wrap"><img class="mini-ai" src="/images/brand/sailai-suffix-vertical.svg" alt="SailAI"></span>' +
        flowArrow +
        '<span class="m-pill"><span class="m-ico is-blue">' +
        docTinyIcon +
        '</span>报价单</span>',
      '<span class="m-avatar"><img src="/media/showcase/posters/mark.jpg" alt=""><em class="m-online"></em></span>' +
        '<span class="m-chat-bubble"><span class="m-chat-top"><em class="m-unread"></em>Mark · 2 条消息</span><em class="m-chat-bar"></em></span>',
      '<span class="m-pill"><span class="m-ico is-emerald">' +
        gaugeTinyIcon +
        '</span>毛利 25%</span>' +
        flowArrow +
        '<span class="m-price-chip"><b>$4.80</b></span>',
      '<span class="m-pill is-done"><span class="m-check">' +
        checkBadgeIcon +
        '</span>验货</span>' +
        flowArrow +
        '<span class="m-pill is-next"><em class="m-pulse-dot"></em>待出运</span>',
      chart + '<span class="m-profit-chip"><b>+$15.4k</b></span>',
      '<span class="m-pill"><span class="m-ico is-slate">' +
        eyeTinyIcon +
        '</span>销售视角</span>' +
        '<span class="m-mask-chip"><span class="m-lock">' +
        lockTinyIcon +
        '</span>成本<span class="m-mask-dots"><em></em><em></em><em></em><em></em></span></span>',
    ][i];
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tile';
    b.style.setProperty('--c', colors[i]);
    b.innerHTML =
      '<span class="tile-head between"><span class="tile-cat"><em class="tile-dot" aria-hidden="true"></em>' +
      d.name +
      '</span><span class="arrow" aria-hidden="true">' +
      upRightIcon +
      '</span></span><strong>' +
      (pro ? extra : base)[i] +
      '</strong><span class="mini mini-' +
      i +
      '" aria-hidden="true">' +
      visual +
      '</span>';
    b.onclick = () => openFeatureModal(i);
    $('.grid').append(b);
  });
}
render();
const player = $('#feature');
const playerControls = mountVideoControls(player, { active: false });
let selected = 0;
const clock = (s) =>
  String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.floor(s % 60)).padStart(2, '0');
function choose(i) {
  selected = i;
  const [slug, title, , , chapters, duration] = movies[i];
  player.pause();
  playerControls.setActive(false);
  $('#watch').hidden = false;
  const [first, last, tint] = [
    ['从第一条询盘', '到最后一笔回款', '#bed9f6'],
    ['找到海外买家', '联系采购负责人', '#b3ecde'],
    ['客户要求降价', '怎么保住利润？', '#ccdcff'],
    ['沿用老模板', '快速生成报价单', '#dcd3fb'],
    ['一笔订单', '到底赚了多少？', '#b2e7d8'],
    ['改表格、调权限', '团队自己来', '#c9ddfa'],
  ][i];
  const intro = $('#intro');
  intro.hidden = false;
  intro.style.setProperty('--tint', tint);
  intro.innerHTML =
    (i
      ? '<img alt="" class="shot" src="/media/showcase/' + slug + '.jpg">'
      : '<img alt="" class="photo" src="/images/editorial/trade-manufacturing-chain.jpg">') +
    '<div class="copy">' +
    title +
    '　/　' +
    clock(Math.round(duration)) +
    '<strong>' +
    first +
    '<br><b>' +
    last +
    '</b></strong></div>';
  intro.onclick = playSelected;
  player.poster = '/media/showcase/' + slug + '.jpg';
  player.src = '/media/showcase/V' + (i + 1) + '-' + slug + '-light.mp4';
  player.setAttribute('aria-label', title);
  $('#download').href = player.src;
  $('#download').download = 'SailAI-' + title + '.mp4';
  const filmMore = $('#film-more');
  if (filmMore && filmDestinations[i]) {
    filmMore.href = filmDestinations[i][0];
    filmMore.textContent = filmDestinations[i][1];
  }
  $('#desc').textContent =
    title + '　/　' + clock(Math.round(duration)) + '　有声版';
  $('.cuts').replaceChildren();
  chapters.forEach(([time, label]) => {
    const btn = document.createElement('button');
    btn.innerHTML = '<small>' + clock(time) + '</small>' + label;
    btn.onclick = () => {
      player.currentTime = time;
      playSelected();
    };
    $('.cuts').append(btn);
  });
  all('.choices button').forEach((el, j) => el.setAttribute('aria-pressed', j === i));
  sync();
}
function sync() {
  let active = 0;
  movies[selected][4].forEach(([s], j) => {
    if (player.currentTime >= s) active = j;
  });
  all('.cuts button').forEach((btn, j) => btn.classList.toggle('on', j === active));
}
movies.forEach(([, name, q], i) => {
  const btn = document.createElement('button');
  btn.innerHTML = '<b>' + name + '</b><small>' + q + '</small>';
  btn.onclick = () => choose(i);
  $('.choices').append(btn);
});
function playSelected() {
  $('#intro').hidden = true;
  $('#watch').hidden = true;
  playerControls.setActive(true);
  player.play().catch(() => {
    $('#watch').hidden = false;
    playerControls.setActive(false);
  });
}
$('#watch').onclick = playSelected;
player.ontimeupdate = sync;
player.onended = () => choose(selected);
choose(0);
function showFilm(i) {
  choose(i);
  $('#films').scrollIntoView();
  playSelected();
}
$('#film').onclick = () => showFilm(0);
all('[data-pick-film]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const idx = Number(link.dataset.pickFilm || 0);
    choose(idx);
    $('#films').scrollIntoView({ behavior: 'smooth' });
  });
});
modal.addEventListener('toggle', () => {
  if (modal.open) player.pause();
});
