<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>V005 · 画册换新，链接照旧</title>
<script src="assets/gsap.min.js"></script><script src="assets/motion-kit.js"></script><link rel="stylesheet" href="assets/motion-kit.css">
<style>
@font-face{font-family:N;src:url(assets/fonts/NotoSansSC-VF.ttf)}
@font-face{font-family:P;src:url(assets/fonts/PlayfairDisplay-Bold.ttf)}
@font-face{font-family:M;src:url(assets/fonts/Montserrat-ExtraBold.ttf)}
@font-face{font-family:R;src:url(assets/fonts/Montserrat-Medium.ttf)}
:root{--forest:#193f35;--cream:#f7f2e6;--orange:#b54620;--gold:#ffba70}
*{box-sizing:border-box}body{margin:0;background:var(--cream);color:var(--forest);font:590 36px N}
main,section,.spread,.shade,video{position:absolute;inset:0;width:1920px;height:1080px;overflow:hidden}
section{opacity:0;background:var(--cream)}
video{object-fit:cover}.shade{background:linear-gradient(90deg,#102b24e8,#0f261c8c 51%,#14251a0c)}
h1,h2,h3,p{margin:0}h1,h2,h3{font:900 104px/1.27 'Songti SC',N;letter-spacing:-3px}
h2{font-size:74px}h3{font-size:54px}em{font-style:normal;color:var(--orange)}
.brand,.row,.bar{display:flex;align-items:center;gap:20px}.bar{justify-content:space-between}.brand{font:44px M;gap:10px;letter-spacing:-2px}.brand img{width:57px}
small{font:520 28px N}b{font-family:M,N}strong{font:700 40px N}
.tag{font:29px R,N;letter-spacing:3px}
#start{isolation:isolate;opacity:1;background:linear-gradient(120deg,#ebe4d2,#fff9ec 62%,#dfd4bd)}
#light{position:absolute;inset:-80%;background:repeating-linear-gradient(122deg,#5d442b1c 0px,#6349211f 83px,transparent 83px,transparent 268px);filter:blur(33px)}
#lead{position:absolute;left:126px;top:124px}
#lead .tag{margin:111px 0 25px;color:#72563a}
#lead h1{font-size:95px}#lead .n{font:125px/1.08 P;color:var(--orange)}
#lead p{margin-top:83px;font-size:45px;font-weight:700}
#album{position:absolute;top:95px;left:960px;width:627px;height:818px;perspective:3100px;transform-origin:0 50%}
.page{position:absolute;inset:0;background:#fffdf7;box-shadow:1px 2px #eadfca,4px 6px #f9efd9,6px 8px #c8bdac,13px 30px 47px #4931195c;overflow:hidden}
#leaf{position:absolute;inset:0;transform-origin:left center;transform-style:preserve-3d}
#leaf .page{backface-visibility:hidden}
#front,#rear{color:#fffaf0;background:linear-gradient(0deg,#1a271793,transparent 48%,#18261682),url(assets/voltpeak_website_hero.jpg) 67% center/cover}
#front:after,#right:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#15160946,transparent 3%,#ffffff38 4%,#120e0828 5%,transparent 9%);pointer-events:none}
#front{padding:51px 42px}#front h2{font:95px/1.1 P;letter-spacing:-4px;margin-top:27px}#front p{position:absolute;bottom:41px;font:28px R;letter-spacing:4px}
#rear{transform:rotateY(180deg);background-position:85% center}#rear p{position:absolute;left:38px;bottom:54px;font:65px/1.05 P}
#right{padding:60px 53px}
#right h2{font:60px P;margin:20px 0 0;letter-spacing:-2px}
#right img{height:315px;display:block;margin:0 auto;mix-blend-mode:multiply}
#price{border-top:2px solid #adab9c;margin-top:9px;padding-top:19px}
#price b{font:65px M;display:inline-block}#old{position:relative}#slash{position:absolute;left:-5%;right:-5%;height:5px;top:52%;background:var(--orange);transform:rotate(-9deg);transform-origin:left}
#again{position:absolute;left:353px;top:390px;z-index:4;width:1214px;text-align:center;padding:45px 20px;color:white;background:#183f35f5;box-shadow:0 26px 54px #19281940}
#again h2{font-size:80px}
.live{color:white;background:#17382d}.live .story{position:absolute;left:128px;top:174px}
.live h1{margin:100px 0 62px}.live em{color:#ffca90}
.live .tag{border-top:2px solid #ffffff6b;padding-top:28px;display:inline-block}
#lib{background:#e3e5d9;padding:55px 116px}
#lib .top{position:relative;z-index:2}
#lib h2{margin:44px 0 34px}
.window{position:relative;background:#fffefa;border-radius:17px;box-shadow:0 25px 68px #2d362524;overflow:hidden;height:630px}
#nav{background:#193f35;color:white;padding:24px 48px;font-size:31px}
#table{margin:44px 50px}
#table .bar{border-bottom:2px solid #dcded3;padding:24px 30px}
#table small{color:#607468}
.thumb{width:89px;height:118px;background:linear-gradient(#0004,transparent),url(assets/voltpeak_website_hero.jpg) 66% center/cover;box-shadow:1px 5px 9px #2223;font:21px P;color:white;padding:11px 6px}
#doc{font-size:42px}#doc small{display:block;margin-top:10px}
.button{padding:19px 36px;background:#1a6149;border-radius:12px;color:white;font:670 32px N;display:inline-flex;align-items:center;gap:16px}
#replace{background:#f1eee5;color:#17382e}
#share{position:absolute;left:79px;right:79px;bottom:51px;padding:34px 42px;background:#edf3e9;border-left:8px solid #1a6149}
#share .url{font:43px R;letter-spacing:0;margin-top:13px}
#version{display:inline-block;font:650 32px N;color:#8e421d;background:#fbe8d1;padding:11px 24px;border-radius:9px}
#ring,#view{opacity:0}#covering{opacity:0;position:absolute;inset:0;background:#0e2e27a1}
#modal{position:absolute;left:338px;right:338px;top:40px;bottom:40px;background:#fffef9;border-radius:23px;padding:42px 54px}
#modal .bar{margin-top:32px}#choice{border:2px dashed #8ca596;padding:26px 31px;font-size:33px}
#proof{font-size:38px}#proof b{font-size:52px;color:#a34622}
#modal .button{padding:16px 38px}
#notice{position:absolute;right:145px;top:166px;font:700 41px N;color:#1a6149}
#same{color:#15614c;font:740 36px N}
#person{background:#163b32;color:#fff9ee}
#scene{position:absolute;inset:0;background:linear-gradient(90deg,#10271a25,#163b32 63%),url(assets/voltpeak_website_hero.jpg) center/cover;opacity:.69}
#phone{position:absolute;left:282px;top:42px;width:524px;height:910px;border:14px solid #131717;outline:4px solid #c0b9a5;border-radius:70px;background:#f7f5ed;color:var(--forest);box-shadow:22px 48px 98px #0a211ea6;overflow:hidden}
#phone:after{content:'';height:10px;width:162px;background:#131717;border-radius:30px;position:absolute;bottom:12px;left:166px}
#phone:before{content:'';position:absolute;top:15px;width:133px;height:31px;background:#131717;left:182px;border-radius:28px;z-index:4}
.screen{position:absolute;inset:0;padding:67px 24px 28px}
.contact{border-bottom:2px solid #cccabb;padding-bottom:18px;font:700 32px N}
#yesterday{text-align:center;margin:38px 0 23px;color:#5d6d62;font-size:25px}
.bubble{background:white;border-radius:19px 19px 19px 2px;padding:22px;font:28px/1.5 R;box-shadow:0 7px 18px #1231}
.bubble img{height:234px;width:100%;object-fit:cover;display:block;border-radius:10px;margin-top:19px}
.bubble .url{font:28px R;color:#156748;margin-top:20px;text-decoration:underline}
#view{background:#fffdf6;text-align:center;padding:65px 0 0}
#view .url{font:25px R;background:#eeede4;border-radius:40px;padding:14px;margin:0 20px}
#panorama{background:linear-gradient(0deg,#15170c65,transparent 50%),url(assets/voltpeak_website_hero.jpg) center/cover;height:265px;margin:23px 0;display:flex;align-items:end;padding:20px;font:49px P;color:white}
#view small{font:25px M;color:#536a59;letter-spacing:1px}
#view img{height:201px;display:block;margin:auto;mix-blend-mode:multiply}
#pp{font:61px M;color:var(--orange);display:inline-block}#view h3{font:36px R;letter-spacing:-1px}
#side{position:absolute;left:963px;top:166px;width:904px}#side .tag{color:#f5ca94}
#side h1{font-size:88px;margin:67px 0 58px}#side .url{font:48px R}
#side p{font-size:38px;margin-top:56px}
#side em{color:#ffc183}
#ring{position:absolute;width:96px;height:96px;border:6px solid #be632e;border-radius:100%;left:205px;top:583px}
#cursor{width:55px;position:absolute;left:0;top:0;opacity:0;z-index:50;filter:drop-shadow(0 5px 5px #10231940)}
#diff{padding:118px 150px 0;text-align:center}
#diff h2{font-size:85px;margin-bottom:63px}
.pair{display:grid;grid-template-columns:1fr 1fr;text-align:left;gap:44px}
.pair article{padding:50px 56px;height:545px;background:#dedcd2}
.pair article:last-child{color:white;background:#19483b}
.pair h3{margin:16px 0 23px}
.pair .thumb{width:175px;height:238px;font-size:43px;padding:17px 10px}
.pair b{font-size:69px}.pair p{font-size:30px;margin-top:12px}
.pair .row{margin-top:55px;gap:43px}
#end .story{top:152px}#end video{transform-origin:75% 57%}#end .shade{background:linear-gradient(90deg,#0d2e24f7,#1b352696 51%,#14251a09)}#end h1{font-size:118px;margin:75px 0}
#cta{font:40px M;gap:43px}#cta span{background:#f6efdb;color:#143c31;font:690 41px N;border-radius:11px;padding:20px 43px}
.sub{position:absolute;bottom:31px;width:100%;text-align:center;opacity:0;z-index:99}.sub span{display:inline-block;color:#fff;background:#132820ed;border-radius:10px;padding:10px 34px 14px;font:630 43px N}
</style></head>
<body><main id="film" data-composition-id="film" data-start="0" data-duration="@@END@@" data-width="1920" data-height="1080" data-fps="30">
<section id="start"><div id="light"></div>
<div id="lead"><div class="brand"></div><div class="tag">企业资料库　 /　 产品画册</div>
<h1>画册刚发给<br><span class="n">200</span> 位客户，<br>第二天就调价了。</h1><p>旧链接，还能用吗？</p></div>
<div id="album"><div id="right" class="page"><small>01　 /　 PORTABLE POWER</small><h2>Trail 600</h2><img src="assets/product_powerstation.jpg"><div id="price"><small>单台报价　/　USD</small><div class="bar"><b id="old">$399<i id="slash"></i></b><b><em id="new">$369</em></b></div></div></div>
<div id="leaf"><div id="front" class="page"><div class="tag">OUTDOOR　/　01</div><h2>Field Notes</h2><p>POWER COLLECTION</p></div><div class="page" id="rear"><p>Beyond<br>the city.</p></div></div></div>
<div id="again"><h2>还要再发 200 遍吗？</h2></div></section>
<section class="live" id="feature"><video id="camp" class="clip" data-track-index="1" data-start="12.1" data-duration="6.65" muted playsinline src="assets/s2-voltpeak-hero.mp4"></video><div class="shade"></div><div class="story"><div class="brand"></div><h1>换画册，<br><em>不用换链接。</em></h1><div class="tag">企业资料库　 /　 外链分享</div></div></section>
<section id="lib"><div class="top bar"><div class="brand"></div><small>企业资料库　 /　 操作示意</small></div>
<h2 id="libTitle">选中画册，生成分享链接</h2><div class="window">
<div class="bar" id="nav">企业资料库 <small>产品画册　 /　 户外系列</small></div>
<div id="table"><div class="bar"><small>文件名称</small><small>版本与操作</small></div>
<div class="bar" id="doc"><div class="row"><div class="thumb"></div><div>户外电源画册.pdf<small>产品画册　·　对外分享</small></div></div>
<div class="row"><span id="version">第 1 版</span><div id="replace" class="button">替换版本</div><div id="make" class="button">生成分享链接</div></div></div></div>
<div id="share" class="bar"><div><small>免登录分享　·　示例链接</small><div class="url"></div></div><div class="button" id="copy">复制链接</div><span id="same">✓　原链接保持不变</span></div>
<div id="covering"></div><div id="modal"><h3>替换版本</h3><div id="choice" class="bar"><span>户外电源画册_新版.pdf</span><small id="picked">已选中　✓</small></div>
<div class="bar" id="proof">新版预览　 /　 Trail 600 <b>US$369</b></div>
<div class="bar"><small>保留原分享链接</small><div class="button">确认替换</div></div></div>
</div><div id="notice">✓　已更新</div></section>
<section id="person"><div id="scene"></div>
<div id="phone"><div id="chat" class="screen"><div class="row contact">‹　 Leo　 /　 Sales</div><div id="yesterday">今天　09:16</div>
<div class="bubble">Hi Rachel,<br>here’s our power catalog.<img src="assets/voltpeak_website_hero.jpg"><div class="url"></div></div></div>
<div id="view" class="screen"><div class="url"></div><div id="panorama">Field Notes</div><small id="edition">VOL. 01</small><img src="assets/product_powerstation.jpg"><h3>Trail 600</h3><div id="pp">US$399</div></div>
<div id="ring"></div></div>
<div id="side"><div class="tag">买家视角　 /　 Rachel</div><h1 id="headline">发一条链接，<br>客户直接看。</h1><div class="url"></div><p id="desc">无需登录，即可在线查看画册</p></div></section>
<section id="diff"><h2>看最新价格，打开分享链接。</h2><div class="pair">
<article><small>01　/　保存在本地</small><h3>之前下载的文件</h3><div class="row"><div class="thumb"></div><div><b>$399</b><p>下载时的旧版</p></div></div></article>
<article><small>02　/　在线查看</small><h3>原来的分享链接</h3><div class="row"><div class="thumb"></div><div><b style="color:#ffca90">$369</b><p>资料库中的最新版</p></div></div></article></div></section>
<section id="end" class="live"><video class="clip" muted playsinline id="sunset" data-track-index="1" data-start="69.6" data-duration="7.4" src="assets/s2-voltpeak-hero.mp4"></video><div class="shade"></div><div class="story"><div class="brand"></div><h1>画册换新，<br><em>链接照旧。</em></h1><div class="row" id="cta"><span>预约演示　→</span>sailcrm.cn</div></div></section>
<svg id="cursor" viewBox="0 0 58 65"><path d="M5 4L50 35 31 37 42 56 32 61 21 41 6 55Z" fill="#153928" stroke="white" stroke-width="4" stroke-linejoin="round"/></svg>
@@AUDIO@@
@@SUB@@
</main>
<script>
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),tl=gsap.timeline({paused:true}),fx=SailMotionKit.transitions
all('.brand').forEach(e=>e.innerHTML='<img src="assets/sailcrm-128.png">SailAI')
all('.url').forEach(e=>e.textContent='example.com/c/trail')
all('.thumb').forEach(e=>e.innerHTML='Field<br>Notes')
all('.sub').forEach(e=>tl.set(e,{opacity:1},+e.dataset.a).set(e,{opacity:0},+e.dataset.b))
function up(s,a){tl.from(s,{opacity:0,y:36,duration:.65,stagger:.16,ease:'power3.out'},a)}
function vanish(s,a){tl.to(s,{opacity:0,y:-32,duration:.35,ease:'power2.in'},a)}
function textAt(s,str,t){tl.set(s,{textContent:str},t)}
function click(x,y,a){
tl.fromTo('#cursor',{x:x+130,y:y+85,opacity:0},{x,y,opacity:1,duration:.5,ease:'power2.out',immediateRender:false},a-.53)
.to('#cursor',{scale:.74,duration:.115,yoyo:true,repeat:1},a-.105)
.to('#cursor',{opacity:0,duration:.18},a+.19)}
function tap(a){
tl.fromTo('#ring',{opacity:1,scale:.25},{opacity:0,scale:1.5,duration:.62,ease:'power2.out',immediateRender:false},a)
tl.fromTo('#view',{x:506,opacity:1},{x:0,opacity:1,duration:.63,ease:'power3.inOut',immediateRender:false},a+.19)}
function pulse(s,a){tl.to(s,{scale:1.085,duration:.39,repeat:1,yoyo:true,ease:'sine.inOut'},a)}
tl.to('#light',{x:150,duration:12.9,ease:'none'},0)
tl.fromTo('#album',{x:435,y:45,rotation:13,opacity:0,scale:.75},{x:180,y:14,rotation:5,scale:.98,opacity:1,duration:1.22,ease:'power3.out'},0)
up('#lead .brand,#lead .tag,#lead h1',.13);up('#lead p',2.12)
tl.to('#album',{rotation:2,scale:1.01,duration:3.2,ease:'sine.inOut'},1.24)
vanish('#lead',4.67)
tl.to('#album',{x:0,y:0,rotation:0,scale:1,duration:1.07,ease:'power2.inOut'},4.72)
tl.to('#leaf',{rotationY:-180,duration:1.55,ease:'power2.inOut'},4.87)
tl.to('#album',{scale:1.08,duration:3.29,ease:'sine.inOut'},6.48)
tl.from('#slash',{scaleX:0,duration:.47},7.97)
tl.from('#new',{opacity:0,duration:.5},8.35)
tl.to('#album',{y:-30,scale:.84,rotation:-6,duration:.81,ease:'power2.inOut'},9.86)
tl.from('#again',{scale:.9,opacity:0,duration:.53,ease:'power2.out'},10.22)
vanish('#again',12.06);tl.set('#start',{opacity:0},13.27)
fx.wipeReveal(tl,$('#feature'),{at:12.16,duration:1.05,direction:'right',ease:'power3.inOut'})
up('#feature .brand,#feature h1,#feature .tag',12.74)
tl.to('#feature .story',{x:48,duration:4.7,ease:'sine.inOut'},13.24)
fx.wipeReveal(tl,$('#lib'),{at:17.64,duration:1.03,direction:'up',ease:'power3.inOut'})
up('#lib .top,#libTitle,.window',18.09);up('#doc',18.98)
click(680,588,20.04)
tl.to('#doc',{backgroundColor:'#f1ede1',duration:.28},20.06)
click(1610,587,21.4);pulse('#make',21.42)
up('#share',21.93);click(1560,775,22.95)
tl.set('#copy',{textContent:'已复制　✓'},23.03)
tl.set('#same',{opacity:0,position:'absolute',right:48},0)
tl.fromTo('#person',{x:1920,opacity:1},{x:0,duration:.91,ease:'power3.inOut',immediateRender:false},23.14)
tl.from('#phone',{rotation:7,y:135,duration:.94,ease:'power3.out'},23.47)
up('#side .tag,#headline,#side .url',23.69);up('.bubble',24.05)
tap(25.68);up('#desc',26.16);pulse('#pp',27.44)
tl.to('#phone',{scale:1.036,y:9,duration:2.3},26.87)
vanish('#headline,#desc,#side .url',29.36)
tl.set('#headline',{innerHTML:'每台调低<br><em>30 美元</em>',y:0},29.82)
tl.set('#desc',{textContent:'新版画册已准备好',y:0},29.82)
tl.to('#headline,#desc',{opacity:1,stagger:.46,duration:.4},29.86)
tl.to('#person',{y:-1080,duration:.94,ease:'power3.inOut'},31.96)
textAt('#libTitle','回到原画册，替换版本',32.02)
textAt('#make','查看链接',32.03);textAt('#copy','复制链接',32.03)
tl.set('#doc',{backgroundColor:'#fffefa'},32)
tl.to('#doc',{backgroundColor:'#ebe9d8',duration:.34},35.29)
click(613,584,35.32);click(1369,585,36.93)
tl.to('#covering',{opacity:1,duration:.34},37.02)
tl.from('#modal',{scale:.92,y:50,opacity:0,duration:.47,ease:'power3.out'},37.06)
click(933,519,38.42)
tl.to('#choice',{backgroundColor:'#dbeee2',duration:.32},38.45)
up('#picked',38.45);up('#proof',39.25);pulse('#proof b',40.49)
click(1305,734,42.25)
tl.to('#modal,#covering',{opacity:0,duration:.42},42.55)
tl.set('#version',{backgroundColor:'#c2e3c7',color:'#1d513e',textContent:'第 2 版'},42.92)
up('#notice',43.07);pulse('#version',44.18)
tl.to('#copy',{opacity:0,duration:.23},45.65)
tl.to('#same',{opacity:1,duration:.53},45.93)
tl.to('#share',{backgroundColor:'#caecd3',duration:.57},46.1)
tl.to('.window',{scale:1.04,y:-9,duration:2.23,ease:'sine.inOut'},45.95)
tl.set('#chat',{opacity:1},47.85)
tl.set('#view',{x:506,opacity:0},47.85)
tl.set('#phone',{scale:1,y:0},47.85)
textAt('#yesterday','昨天　09:16',47.85)
textAt('#edition','VOL. 02',47.85);textAt('#pp','US$369',47.85)
tl.set('#headline',{innerHTML:'昨天的消息，<br>昨天的链接。'},47.85)
tl.set('#desc',{opacity:0},47.85)
tl.set('#side .url',{y:0,opacity:1},47.85)
tl.to('#person',{y:0,duration:.93,ease:'power3.inOut'},48.37)
tl.fromTo('#chat',{y:138,opacity:0},{y:0,opacity:1,duration:.7,ease:'power3.out',immediateRender:false},49.58)
pulse('#yesterday',50.87)
tl.to('.bubble .url',{backgroundColor:'#f8dfa3',duration:.47},51.87)
pulse('#side .url',52.07)
tap(53.7)
vanish('#headline',54.33)
tl.set('#headline',{innerHTML:'原来的链接，<br><em>新版的价格。</em>',y:0},54.78)
tl.to('#headline',{opacity:1,duration:.5},54.8)
pulse('#pp',55.96)
tl.set('#desc',{textContent:'无需重发　·　无需登录',y:0},58.15)
tl.to('#desc',{opacity:1,duration:.58},58.24)
tl.to('#phone',{scale:1.03,y:12,duration:4.2},57)
fx.verticalSplitReveal(tl,$('#diff'),{at:61.65,duration:.85,ease:'power2.inOut'})
up('#diff h2',62.11);up('.pair article:first-child',63.02)
tl.from('.pair article:last-child',{rotationY:-68,transformPerspective:1450,transformOrigin:'left center',opacity:0,duration:.96,ease:'power3.out'},66.77)
fx.radialIris(tl,$('#end'),{at:69.65,duration:1.07,cx:73,cy:57})
tl.fromTo('#sunset',{scale:1.24},{scale:1.02,duration:7.35,ease:'power1.out'},69.62);up('#end .brand',70.26);up('#end h1',71.45);up('#cta',73.35)
tl.to('#end .story',{x:22,duration:5.9,ease:'sine.inOut'},70.9)
window.__timelines={film:tl}
</script></body></html>
