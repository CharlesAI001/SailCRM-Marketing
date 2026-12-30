import { mountVideoControls } from '../../scripts/shared/video-controls';
const root = document.querySelector('[data-module][data-clips]');
const productPage = !!root.closest('.business-page');
const moduleId = root.dataset.module,
  clips = JSON.parse(root.dataset.clips);
const $ = (s) => root.querySelector(s),
  v = $('#feature'),
  playerControls = mountVideoControls(v, { active: false }),
  clock = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const labels = clips.map((c, i) => {
  const b = document.createElement('button');
  b.innerHTML = '<b>' + c.title + '</b><small>' + c.first + '，' + c.last + '</small>';
  if (productPage) {
    const thumb = document.createElement('img');
    thumb.src = '/media/showcase/covers/' + c.code + '.jpg';
    thumb.alt = '';
    thumb.loading = 'lazy';
    b.prepend(thumb);
    const duration = document.createElement('span');
    duration.className = 'clip-duration';
    duration.textContent = clock(c.duration);
    b.querySelector('b').append(duration);
  }
  b.onclick = () => {
    select(i, true);
    if (productPage) play();
  };
  $('.choices').append(b);
  return b;
});
let current;
function play(t = 0) {
  $('#intro').hidden = $('#watch').hidden = true;
  playerControls.setActive(true);
  v.currentTime = t;
  v.play().catch(() => {
    $('#watch').hidden = false;
    playerControls.setActive(false);
  });
}
function select(i, hash = false) {
  current = clips[i];
  const c = current;
  if (hash) history.replaceState(null, '', '#' + c.code.toLowerCase());
  labels.forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  v.pause();
  v.src = c.src;
  v.poster = productPage ? '/media/showcase/covers/' + c.code + '.jpg' : c.poster;
  playerControls.setActive(false);
  v.setAttribute('aria-label', c.title);
  $('#intro').hidden = $('#watch').hidden = false;
  if (productPage) {
    $('#intro').hidden = true;
    $('#watch').setAttribute('aria-label', '播放' + c.title);
  } else
    $('#intro').innerHTML =
      '<img class="shot" src="' +
      c.poster +
      '" alt=""><div class="copy">' +
      c.title +
      '　/　' +
      clock(c.duration) +
      '<strong>' +
      c.first +
      '<br><b>' +
      c.last +
      '</b></strong></div>';
  $('#desc').textContent = c.title + '　/　' + clock(c.duration);
  $('.cuts').replaceChildren();
  c.steps.forEach(([time, title]) => {
    let b = document.createElement('button');
    b.innerHTML = '<small>' + clock(time) + '</small>' + title;
    b.onclick = () => play(time);
    $('.cuts').append(b);
  });
  sync();
}
function sync() {
  let idx = 0;
  current.steps.forEach(([s], i) => {
    if (s <= v.currentTime) idx = i;
  });
  [...$('.cuts').children].forEach((b, i) => {
    b.classList.toggle('on', i === idx);
    if (!productPage) return;
    const start = current.steps[i][0];
    const end = current.steps[i + 1]?.[0] ?? (v.duration || current.duration);
    b.style.setProperty(
      '--played',
      String(Math.min(1, Math.max(0, (v.currentTime - start) / (end - start)))),
    );
    b.setAttribute('aria-current', String(i === idx));
  });
}
v.ontimeupdate = sync;
v.onended = () => select(clips.indexOf(current));
$('#watch').onclick = $('#intro').onclick = () => play();
$('#go').onclick = () => {
  select(0, true);
  $('#cases').scrollIntoView();
  play();
};
function jump() {
  const idx = clips.findIndex((c) => '#' + c.code.toLowerCase() === location.hash);
  if (idx !== -1) {
    select(idx);
    requestAnimationFrame(() => $('#cases').scrollIntoView({ behavior: 'instant' }));
  }
}
select(0);
jump();
window.addEventListener('hashchange', jump);
const all = (s) => [...root.querySelectorAll(s)];
const restart = (el, cls) => {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
};
if (moduleId === 'ai') {
  const relay = $('.relay'),
    btn = $('#handoff');
  relay.classList.add('passing');
  btn.onclick = () => {
    const known = relay.classList.toggle('taken');
    btn.textContent = known ? '请客户发标志设计稿，核实印刷费。↩' : '接手对话，查看建议 →';
  };
  $('#replayRelay').onclick = () => {
    if (relay.classList.contains('taken')) btn.click();
    restart(relay, 'passing');
  };
}
if (moduleId === 'customers') {
  const data = [
    [
      'WhatsApp',
      'Mark',
      '¿Me envías el catálogo nuevo?',
      '能发一下最新的产品目录吗？',
      '目录.pdf',
      '#0b8b65',
    ],
    [
      '阿里国际站',
      'Amy',
      'When can you ship samples?',
      '样品什么时候可以寄出？',
      '样品交期',
      '#d56721',
    ],
    ['Facebook', 'Lucas', 'Does it come in blue?', '有蓝色款吗？', '产品颜色', '#185fe3'],
    ['LinkedIn', 'Isabel', 'Can we meet on Friday?', '周五可以视频沟通吗？', '会议邀请', '#186493'],
  ];
  const read = new Set();
  data.forEach(([channel, name, text, translation, subject, color], i) => {
    const b = document.createElement('button');
    b.style.setProperty('--ch', color);
    b.innerHTML =
      '<i>' + channel[0] + '</i><span>' + channel + '<small>' + subject + '</small></span>';
    b.onclick = () => {
      read.add(i);
      b.classList.add('seen');
      $('#count').textContent = 4 - read.size + ' 条未读';
      all('#channels button').forEach((el) => el.setAttribute('aria-pressed', el === b));
      $('#thread').innerHTML =
        '<div class="between"><b>' +
        name +
        '</b><small>09:0' +
        i +
        '</small></div><div class="msg">' +
        text +
        '</div><small>中文译文</small><p>' +
        translation +
        '</p><span>来源　' +
        channel +
        '</span>';
    };
    $('#channels').append(b);
  });
  $('#channels button').click();
}
if (moduleId === 'marketing') {
  const answers = all('.answers button');
  answers.forEach(
    (b, i) =>
      (b.onclick = () => {
        answers.forEach((x) => x.setAttribute('aria-pressed', b === x));
        $('#advice').innerHTML = i
          ? '<b>✓ 先对齐条件，再谈价格（推荐话术）</b><p>Does the other offer include the same materials, packaging and delivery schedule?</p>'
          : '<b>⚠ 过早让价 · 直接少赚 $1,000</b><p>以 $10,000 订单为例，无条件打九折直接让掉 $1,000 净利。试试先对齐报价条件。</p>';
        restart($('#advice'), 'appear');
      }),
  );
  answers[1]?.click();
}
if (moduleId === 'quotation') {
  const qty = $('#qty'),
    sum = $('#sum');
  const update = () => {
    sum.textContent = qty.validity.valid
      ? (qty.value * 4.8).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
      : '请输入有效数量';
    all('#lots button').forEach((b) =>
      b.setAttribute('aria-pressed', qty.value === b.textContent.replace(',', '')),
    );
    restart(sum, 'roll');
  };
  all('#lots button').forEach(
    (b) =>
      (b.onclick = () => {
        qty.value = b.textContent.replace(',', '');
        update();
      }),
  );
  qty.oninput = update;
  update();
}
if (moduleId === 'delivery') {
  const dates = all('.dates button');
  dates.forEach(
    (b, i) =>
      (b.onclick = () => {
        dates.forEach((x) => x.setAttribute('aria-pressed', x === b));
        $('.runway').style.setProperty('--pos', i * 20 + 10 + '%');
        $('.manifest').style.setProperty('--risk', i < 2 ? '#017858' : '#b54214');
        $('#result').textContent =
          i > 2
            ? '晚了 ' + (i - 2) + ' 天，需提前验货或联系客户商量改证。'
            : i === 2
              ? '当天即截止，请核实能否赶上船期。'
              : '提前 ' + (2 - i) + ' 天验货，仍需确认订舱和截关时间。';
      }),
  );
  dates[4].click();
}
if (moduleId === 'insights') {
  const money = (n) => '$' + n.toLocaleString('en-US');
  [
    ['北岸家居', 48000, [32000, 16000]],
    ['客户 B', 20000, [20000]],
    ['客户 C', 12000, [7500, 4500]],
  ].forEach(([name, value, orders]) => {
    const b = document.createElement('button');
    b.innerHTML =
      '<span class="between">' +
      name +
      '<b>' +
      money(value) +
      '</b></span><i style="width:' +
      value / 480 +
      '%"></i>';
    b.onclick = () => {
      all('#bars button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      $('.ring').style.setProperty('--share', value / 800 + '%');
      $('#percent').textContent = value / 800 + '%';
      $('.ledger').innerHTML =
        '<small>应收明细</small><h3>' +
        name +
        '</h3>' +
        orders
          .map(
            (n, j) =>
              '<div class="between">订单 ' +
              String.fromCharCode(65 + j) +
              '<b>' +
              money(n) +
              '</b></div>',
          )
          .join('') +
        '<p>合计 ' +
        money(value) +
        '</p>';
      restart($('.ledger'), 'appear');
    };
    $('#bars').append(b);
  });
  $('#bars button').click();
}
if (moduleId === 'collaboration') {
  let updated = false;
  $('#swap').onclick = () => {
    updated = !updated;
    $('#edition').textContent = updated ? '02' : '01';
    $('#price').textContent = updated ? '$369' : '$399';
    $('#swap').textContent = updated ? '恢复第一版 ↺' : '替换为新版画册 ↻';
    $('.book').classList.toggle('new', updated);
    restart($('.book'), 'flip');
  };
}
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('entered');
        observer.unobserve(e.target);
      }
    }),
  { threshold: 0.1 },
);
all('.workflow article').forEach((el) => observer.observe(el));
