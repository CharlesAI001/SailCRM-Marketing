<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>V004 · 一划速算</title>
<script src="assets/gsap.min.js"></script><script src="assets/motion-kit.js"></script><script src="assets/cargo.js"></script><link rel="stylesheet" href="assets/motion-kit.css">
<style>
@font-face{font-family:N;src:url(assets/fonts/NotoSansSC-VF.ttf)}
@font-face{font-family:D;src:url(assets/fonts/DingTalk-JinBuTi.ttf)}
@font-face{font-family:M;src:url(assets/fonts/Montserrat-Black.ttf)}
@font-face{font-family:R;src:url(assets/fonts/Montserrat-Medium.ttf)}
@font-face{font-family:B;src:url(assets/fonts/Roboto_Condensed-Bold.ttf)}
@font-face{font-family:T;src:url(assets/fonts/Staatliches-Regular.ttf)}
:root{--acid:#ceff46;--purple:#aa91ff;--dark:#101014}
*{box-sizing:border-box}body{margin:0;background:var(--dark);color:#f5f6f2;font:640 37px N}
main,section,canvas,#sky{width:1920px;height:1080px;position:absolute;inset:0;overflow:hidden}
#sky{background:radial-gradient(ellipse at 76% 48%,#312750,transparent 60%),#101014}
#sky:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 95px,#ffffff07 95px 96px),repeating-linear-gradient(0deg,transparent 0 95px,#ffffff07 95px 96px)}
header,.brand,.row,.between{display:flex;align-items:center;gap:21px}
header,.between{justify-content:space-between}header{position:absolute;left:80px;right:80px;top:49px;z-index:11;font:540 27px N;letter-spacing:2px}
.brand{font:43px M;letter-spacing:-2px;gap:12px}.brand img{width:58px}
#status:before{content:'';display:inline-block;width:15px;height:15px;background:var(--acid);border-radius:50%;margin-right:18px}
section{padding:150px 103px 0}h1,h2,h3,p{margin:0}
h1,h2,h3{font:108px/1.17 D,N}h2{font-size:79px}h3{font-size:59px}
em{color:var(--acid);font-style:normal}b{font-family:M,N}small{font:540 30px N;color:#b9bbca}
.label{font:34px B,N;color:var(--purple);letter-spacing:2px}
#hero{padding-top:205px}
#big{font:295px/.98 T;color:var(--acid);margin:18px 0 10px;letter-spacing:-4px}
#big span{font:108px D,N;margin-left:21px}
#hero h1{font-size:101px}
#tag{position:absolute;right:91px;bottom:173px;font:28px B;letter-spacing:3px}
#intro{background:var(--acid);color:#121316;padding:205px 120px;opacity:0}
#intro h1{font-size:143px;margin:85px 0 50px}
#intro .label{color:#402682}
#intro .row{gap:48px;font:56px D,N}
#arrow{position:absolute;right:135px;top:260px;width:460px;transform:rotate(-12deg)}
#inbox{padding:179px 155px 0}
#who{font:35px B,N;letter-spacing:1.5px;display:flex;align-items:center;gap:25px}
#who i{display:grid;place-items:center;width:76px;height:76px;background:#ad98fb;color:#111019;border-radius:50%;font:42px M}
#message{font:55px/1.65 R;letter-spacing:-1.9px;margin:35px 0 46px}
.hi{display:inline-block;position:relative;z-index:1}
.hi u{position:relative;text-decoration:none}.hi i{position:absolute;inset:8px -5px;background:var(--acid);z-index:0;transform-origin:left center}
#pointer{position:absolute;top:0;left:0;width:67px;opacity:0;z-index:18;filter:drop-shadow(0 6px 7px #18132475)}
#tips{font-size:52px;display:flex;gap:78px;align-items:center;margin-top:83px}
#tips b{color:var(--acid);font-size:74px;display:block}
#tips div{border-left:5px solid var(--purple);padding:0 46px}
#tips p{font:68px D,N}
.result{position:absolute;left:156px;right:156px;top:654px;padding:31px 0;display:flex;justify-content:space-between;align-items:center}
.result p{font:39px D,N;margin-bottom:11px}.result b{font:90px B,N;line-height:1}
.result .operator{font:79px D,N;color:var(--purple)}
#case,#load{padding:203px 85px 0}
#case h2,#load h2{margin:34px 0}
#case .eq{font:51px B,N;margin-top:54px}
#case .eq b{display:block;font:112px B;color:var(--acid)}
#amount{font-size:47px;margin-top:18px}
#loaded{font:227px/.98 T;color:var(--acid);letter-spacing:1px}
#load .count{display:flex;align-items:baseline;gap:20px;margin:41px 0 22px}
#load .count small{font:62px B,N}
#formula{font:48px B,N;margin:10px 0 34px}
#limits{position:absolute;bottom:154px;left:86px;color:var(--acid);font:630 34px N}
#dimensions{position:absolute;right:122px;bottom:145px;font:29px B,N;color:#d7cbff}
#clockview{padding:157px 112px;background:#18151f;opacity:0}
#when{font:54px R;text-align:center;margin-bottom:33px}
#clocks{display:flex;justify-content:center;align-items:center;gap:108px}
.dial{width:515px;height:515px;position:relative;text-align:center}
.dial svg{width:100%;height:100%;display:block}
.dial p{font:46px D,N;margin-top:13px}
#gap{text-align:center;min-width:250px}
#gap b{font:148px/.95 T;color:var(--acid)}
#gap p{font-size:33px}
#summary{padding:181px 130px;background:#ab94ff;color:#15121e;opacity:0}
#summary h1{margin-bottom:56px}
#summary .between{border-top:3px solid #171425;padding:19px 0;font:45px D,N}
#summary b{font:65px B,N;letter-spacing:-1px}
#summary .between i{font:33px T;color:#312365;margin-right:46px}
#close{padding:226px 118px;background:#101014;opacity:0}
#close .brand{font-size:75px}#close .brand img{width:101px}
#close h1{font-size:115px;margin:49px 0}
#cta{font:38px M;gap:48px}
#cta strong{color:#12111b;background:var(--acid);padding:20px 43px;font:42px D,N;transform:skewX(-6deg)}
#glyph{position:absolute;top:80px;right:-250px;transform:skewX(-24deg);display:flex;gap:39px}
#glyph i{height:920px;width:181px;background:var(--acid)}#glyph i:nth-child(even){background:#9475ff}
.sub{position:absolute;bottom:34px;width:100%;text-align:center;opacity:0;z-index:99}
.sub span{display:inline-block;color:#fff;background:#0c0b10ef;border-radius:10px;padding:10px 36px 14px;font:650 43px N}
</style></head>
<body><main id="film" data-composition-id="film" data-start="0" data-duration="@@END@@" data-width="1920" data-height="1080" data-fps="30">
<div id="sky"></div>
<canvas id="cargo" width="1920" height="1080"></canvas>
<header><div class="brand"></div><div id="status">划词速算　 /　 示例询盘</div></header>
<section id="hero"><div class="label">DUBAI　 →　 上海外贸部</div><div id="big">300<span>箱</span></div><h1>一个二十尺柜<br>装得下吗？</h1><div id="tag">20GP</div></section>
<section id="inbox"><div id="who"><i>O</i>Omar　/　迪拜客户 <small>采购询价</small></div>
<div id="message">Can you do <span class="hi" id="usd"><i></i><u>US$8.50</u></span> per unit for <span class="hi" id="model"><i></i><u>AX-20</u></span>?<br>Can 300 cartons fit in one 20' container?<br>Carton size: <span class="hi" id="size"><i></i><u>50 × 40 × 30 cm</u></span>.<br>Call at 3 PM Dubai time?</div>
<div id="tips"><div><small>目标单价</small><b>$8.50</b></div><div><small>迪拜当地时间</small><b>15:00</b></div><p>先查哪一个？</p></div>
<div class="result" id="history"><div><p>AX-20　/　Omar</p><small>该客户上次报价</small></div><div><p>历史单价</p><b>$9.00</b></div><span class="operator">−</span><div><p>目标单价</p><b>$8.50</b></div><span class="operator">=</span><div><p>每件差额</p><b><em>$0.50</em></b></div></div>
<div class="result" id="rate"><div><p>美元单价</p><b>US$8.50</b></div><span class="operator">×</span><div><p>示例汇率</p><b>7.20</b></div><span class="operator">=</span><div><p>折合人民币 / 件</p><b><em>¥61.20</em></b></div></div>
<div class="result" id="calc"><h3>装柜估算　<em>20GP</em></h3><b>300 箱　→</b></div>
</section>
<section id="intro"><div class="label">SailAI　 /　 划词速算</div><h1>划一下，<br>结果就在原处。</h1><div class="row"><span>历史价</span> / <span>汇率</span> / <span>装柜</span> / <span>时差</span></div><svg id="arrow" viewBox="0 0 420 520"><path fill="#7c57f0" stroke="#181421" stroke-width="12" d="M68 75L376 335 264 347 326 468 248 505 179 379 90 450Z"/><path fill="#fff" stroke="#181421" stroke-width="12" d="M28 25L336 285 224 297 286 418 208 455 139 329 50 400Z"/></svg></section>
<section id="case"><div class="label">外箱体积　 /　 CBM</div><h2>一箱有多大？</h2><div class="eq">0.5 m × 0.4 m × 0.3 m<b>0.06 m³</b></div><div id="amount">× 300 箱　=　<em>18 m³</em></div></section>
<section id="load"><div class="label">20GP　 /　 固定朝向排布示例</div><h2>一层放几箱？</h2><div class="count"><span id="loaded">0</span><small>/ 300 箱</small></div>
<div id="formula">每排 10 箱</div><small>外箱　50 × 40 × 30 cm</small>
<div id="limits">出货前还需核实重量和堆码限制</div>
<div id="dimensions">示例柜内尺寸　5.90 × 2.35 × 2.39 m</div></section>
<section id="clockview"><div id="when">Call at <span class="hi" id="local"><i></i><u>3 PM Dubai time</u></span>?</div><div id="clocks"><div class="dial" id="dubai"><p>迪拜　15:00</p></div><div id="gap"><b>+4h</b><p>北京时间快四小时</p></div><div class="dial" id="china"><p>北京　19:00</p></div></div></section>
<section id="summary"><h1>一条询盘，四个答案。</h1>
<div class="between"><span><i>01</i>上次报价</span><b>US$9.00 / 件</b></div>
<div class="between"><span><i>02</i>客户目标价折合人民币</span><b>¥61.20 / 件</b></div>
<div class="between"><span><i>03</i>二十尺柜空间估算</span><b>50 箱 × 6 层 = 300 箱</b></div>
<div class="between"><span><i>04</i>通话时间</span><b>迪拜 15:00　→　北京 19:00</b></div></section>
<section id="close"><div id="glyph"><i></i><i></i><i></i><i></i></div><div class="brand"></div><h1><em>鼠标一划，</em><br>接着聊生意。</h1><div class="row" id="cta"><strong>预约演示　→</strong>sailcrm.cn</div></section>
<svg id="pointer" viewBox="0 0 58 65"><path d="M5 4L50 35 31 37 42 56 32 61 21 41 6 55Z" fill="#0d0e13" stroke="white" stroke-width="4" stroke-linejoin="round"/></svg>
@@AUDIO@@
@@SUB@@
</main>
<script>
const tl=gsap.timeline({paused:true}),$=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),fx=SailMotionKit.transitions
all('.brand').forEach(e=>e.innerHTML='<img src="assets/sailcrm-128.png">SailAI')
all('.sub').forEach(e=>tl.set(e,{opacity:1},+e.dataset.a).set(e,{opacity:0},+e.dataset.b))
function rise(s,t){tl.from(s,{opacity:0,y:48,duration:.55,stagger:.13,ease:'power3.out'},t)}
function punch(s,t){tl.from(s,{scale:.66,opacity:0,duration:.43,ease:'back.out(1.25)'},t)}
function off(s,t){tl.to(s,{opacity:0,y:-38,duration:.28},t)}
function change(s,text,t){tl.set(s,{textContent:text},t)}
function wipe(t){fx.geometricSpaceSplit(tl,$('#film'),{at:t-.43,duration:.82,ease:'power2.inOut',color:'#9976ff'})}
function select(id,x,y,w,t){
 tl.fromTo('#pointer',{x:x-60,y:y+60,opacity:0},{x,y,opacity:1,duration:.35,immediateRender:false},t-.35)
 .to('#pointer',{x:x+w,duration:.84,ease:'power2.inOut'},t).to('#pointer',{opacity:0,duration:.19},t+1.05)
 tl.fromTo(id+' i',{scaleX:0},{scaleX:1,duration:.84,ease:'power2.inOut'},t)
 tl.to(id,{color:'#111216',duration:.24},t+.27)
}
function stopSelect(id,t){tl.to(id+' i',{scaleX:0,duration:.25},t).to(id,{color:'#fff',duration:.21},t)}
function clock(id,col,angle,t){
 let ticks=''
 for(let i=0;i<60;i++)ticks+='<path d="M250 29V'+(i%5?40:57)+'" transform="rotate('+i*6+' 250 250)" stroke="'+(i%5?'#777287':col)+'" stroke-width="'+(i%5?2:6)+'"/>'
 $(id).insertAdjacentHTML('afterbegin','<svg viewBox="0 0 500 500"><circle cx="250" cy="250" r="242" fill="#0e0d14" stroke="'+col+'" stroke-width="4"/>'+ticks+'<path class="hour" d="M250 267V115" stroke="'+col+'" stroke-width="20" stroke-linecap="round"/><path class="minute" d="M250 276V83" stroke="white" stroke-width="10" stroke-linecap="round"/><circle cx="250" cy="250" r="15" fill="'+col+'"/></svg>')
 tl.fromTo(id+' .hour',{svgOrigin:'250 250',rotation:angle-80},{rotation:angle,duration:1.44,ease:'power3.out'},t)
 tl.fromTo(id+' .minute',{svgOrigin:'250 250',rotation:-960},{rotation:0,duration:1.44,ease:'power3.out'},t)
}
const render={v:0};tl.to(render,{v:78,duration:78,ease:'none',onUpdate:()=>drawCargo(render.v)},0)
tl.set('#pointer',{opacity:0},0)
rise('#hero .label',.07);punch('#big',.29);rise('#hero h1',1.72);rise('#tag',2.37)
off('#hero',4.5)
rise('#who',4.94);rise('#message',5.11);rise('#tips div:first-child',5.78);rise('#tips div:nth-child(2)',7.48);rise('#tips p',8.93)
fx.wipeReveal(tl,$('#intro'),{at:10.84,duration:.79,direction:'left',ease:'power3.inOut'})
tl.to('header',{color:'#111',duration:.27},11.2)
rise('#intro .label',11.43);rise('#intro h1',11.78);punch('#arrow',12.7)
tl.to('#arrow',{x:-144,y:-65,rotation:7,duration:1.4,ease:'power2.inOut'},13.25)
rise('#intro span',13.64);tl.set('#tips',{opacity:0},12.1)
tl.to('#intro',{x:1920,duration:.81,ease:'power3.inOut'},16.14).to('header',{color:'white',duration:.25},16.39)
select('#model',983,345,166,16.97)
rise('#history>div:first-child',18.09);rise('#history>div:nth-child(2)',18.57)
rise('#history>span,#history>div:nth-child(4)',20.73);punch('#history>div:last-child',21.94)
off('#history',24.11);stopSelect('#model',24.1)
select('#usd',464,345,216,24.78);rise('#rate>div:first-child',25.66);rise('#rate span,#rate>div:nth-child(3)',26.31);punch('#rate>div:last-child',28.07)
off('#rate',30.43);stopSelect('#usd',30.39)
select('#size',461,526,418,31.36);rise('#calc>*',32.08);off('#inbox',33.03);wipe(33.22)
rise('#case .label,#case h2',33.42);rise('#case .eq',36.53);punch('#case .eq b',37.56);rise('#amount',39.52);punch('#amount em',40.71)
off('#case',42.39)
rise('#load .label,#load h2',42.99);rise('#load .count',43.51);rise('#formula,#load>small',44.25)
rise('#dimensions',45.13)
change('#formula','10 箱 × 5 排 = 50 箱',46.44)
change('#load h2','六层，刚好装下',49.04);change('#formula','50 箱 × 6 层 = 300 箱',49.22)
change('#load h2','空间够用',52.31);change('#formula','占用 5.0 × 2.0 × 1.8 m',52.44)
rise('#limits',53.89);off('#load',57.17)
fx.radialIris(tl,$('#clockview'),{at:57.22,duration:.77,cx:50,cy:35})
select('#local',793,205,453,58.12)
clock('#dubai','#cfff4a',90,59.12);clock('#china','#b39aff',210,60.49)
punch('#dubai',59.04);punch('#china',60.43);rise('#gap',61.56)
fx.wipeReveal(tl,$('#summary'),{at:64.23,duration:.82,direction:'up',ease:'power3.inOut'})
tl.to('header',{color:'#111',duration:.26},64.76)
rise('#summary h1',64.76);all('#summary .between').forEach((e,i)=>rise(e,65.12+i*1.05))
fx.verticalSplitReveal(tl,$('#close'),{at:70.32,duration:.92,ease:'power2.inOut'})
tl.to('header',{opacity:0,duration:.2},70.36)
tl.from('#glyph i',{y:1050,stagger:.12,duration:.76,ease:'power3.out'},70.74)
rise('#close .brand',71.02);rise('#close h1',72.17);rise('#cta',73.97)
tl.to('#glyph',{x:-90,duration:5.4,ease:'power2.out'},72.2)
window.__timelines={film:tl}
</script></body></html>
