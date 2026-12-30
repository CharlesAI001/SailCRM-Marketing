<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>V006 · 最迟装船日，差了两天</title>
<script src="assets/gsap.min.js"></script><script src="assets/motion-kit.js"></script><link rel="stylesheet" href="assets/motion-kit.css">
<style>
@font-face{font-family:N;src:url(assets/fonts/NotoSansSC-VF.ttf)}
@font-face{font-family:D;src:url(assets/fonts/DouyinSansBold.otf)}
@font-face{font-family:M;src:url(assets/fonts/Montserrat-ExtraBold.ttf)}
@font-face{font-family:B;src:url(assets/fonts/Roboto_Condensed-Bold.ttf)}
@font-face{font-family:T;src:url(assets/fonts/Staatliches-Regular.ttf)}
:root{--ink:#202326;--red:#e53221;--paper:#f4f4f0;--gold:#ffba21;--jade:#00805e}
*{box-sizing:border-box}body{margin:0;background:var(--ink);color:var(--ink);font:640 36px N}
main,section,video,.veil{position:absolute;inset:0;width:1920px;height:1080px;overflow:hidden}
section{padding:62px 90px 0;background:var(--paper);opacity:0}
h1,h2,h3,p{margin:0}h1,h2,h3{font:103px/1.23 D,N;letter-spacing:-2px}h2{font-size:77px}h3{font-size:51px}
em{font-style:normal;color:var(--red)}b{font-family:M,N}small{font:550 28px N}
.row,.bar,.brand{display:flex;align-items:center;gap:21px}.bar{justify-content:space-between}
.brand{font:43px M;letter-spacing:-2px;gap:12px}.brand img{width:59px}.top{font:29px B,N;letter-spacing:2px}
#terminal{opacity:1;background:radial-gradient(ellipse at top,#333941,#131619);color:#f9f8ef}
#terminal .top{border-bottom:2px solid #ffffff45;padding-bottom:32px}
#terminal .top span{color:var(--gold)}
#amount{position:absolute;left:90px;right:90px;top:230px}
#amount h2{margin-bottom:48px;font-size:55px;letter-spacing:1px}
.flap{display:flex;gap:12px;perspective:2400px}
.tile{position:relative;width:var(--w,192px);height:var(--h,286px);font:var(--f,240px)/var(--h,286px) T;text-align:center;color:#f7f6ed;perspective:920px;box-shadow:0 6px 0 #0a0d11}
.half{position:absolute;left:0;right:0;height:50%;overflow:hidden;background:linear-gradient(#32383d,#262c30);border:2px solid #0d1014;border-radius:9px 9px 3px 3px;transform-origin:bottom}
.half.lo{top:50%;background:linear-gradient(#202629,#343a3e);transform-origin:top;border-radius:3px 3px 9px 9px}
.half span{position:absolute;inset:0;display:block;text-align:center}
.half.lo span{top:calc(-.5 * var(--h,286px))}
.tile:after,.tile:before{content:'';position:absolute;width:8px;height:27px;top:calc(50% - 13px);background:#090b0c;z-index:5}
.tile:after{right:0}.tile:before{left:0}
#currency{font:135px T;color:var(--gold);margin-right:17px}
#money .tile{--w:216px}
#hook{font-size:84px;margin-top:78px}
#dates{position:absolute;inset:190px 90px 0}
#dates h2{font-size:70px;margin-bottom:36px}
.dateRow{padding:32px 0;border-top:2px solid #ffffff35;display:grid;grid-template-columns:500px 1fr 330px;align-items:center}
.dateRow small{display:block;margin-bottom:9px;color:#bac2c5;letter-spacing:3px}
.dateRow b{font:48px D,N}
.dateRow .flap{--w:137px;--h:199px;--f:165px}
.dateRow strong{font:61px B,N;color:var(--gold);text-align:right}
#port{padding:0;background:#f5efe5}
#port .top{position:absolute;top:62px;left:90px;right:90px}
#port h1{position:absolute;left:100px;top:201px;font-size:122px}
#port p{position:absolute;left:107px;top:561px;font-size:40px}
#harbor{position:absolute;bottom:0;left:0;width:100%}
#order h2{margin-top:51px}
#drop{margin-top:42px;border:3px dashed #929899;height:239px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:16px;background:#e9ebe7}
#drop b{font:42px B,N}#drop small{color:#586064}
#files{display:flex;position:absolute;left:94px;right:94px;top:583px;gap:27px}
.file{flex:1;position:relative;background:white;padding:23px 24px;height:303px;box-shadow:0 12px 22px #1618161f;border:1px solid #d3d7d5;border-top:7px solid var(--ink)}
.file b{font:76px T}.file p{font:670 31px N}.file small{color:#777e7c;font:24px B}
.lines{background:repeating-linear-gradient(180deg,#d6dad9 0 4px,transparent 4px 17px);height:61px;margin-top:20px}
#cursor{position:absolute;top:0;left:0;width:62px;opacity:0;z-index:20;filter:drop-shadow(0 4px 5px #16191a40)}
#scan{position:absolute;left:70px;width:1780px;top:214px;height:6px;background:#eb301d;box-shadow:0 0 17px #ff4a23}
#results{position:absolute;top:590px;left:104px;right:104px}
.found{display:flex;gap:33px;align-items:center;border-bottom:2px solid #bbc2bd;padding:21px 0;font-size:35px}
.found b{font:38px B,N;margin-left:auto}
.dot{width:31px;height:31px;border-radius:50%;display:inline-block;background:var(--tone)}
#signal{background:#eeefec}
#stack{position:absolute;left:114px;top:182px;padding:29px;background:#232629;border-radius:102px;display:grid;gap:32px;box-shadow:inset 0 3px 6px #fff4,0 15px 30px #13131342}
.lamp{width:171px;height:171px;position:relative;border:10px solid #141617;border-radius:50%;background:#383b3e;box-shadow:inset 0 14px 24px #090909}
.lamp i{display:block;position:absolute;inset:0;background:radial-gradient(ellipse at 36% 22%,#ffffff96,transparent 38%),radial-gradient(#ffffff44 0 1.5px,transparent 2px) 0 0/8px 8px,var(--tone);border-radius:50%;box-shadow:0 0 40px var(--tone),inset 0 -13px 19px #0003;opacity:0}
#stack:after{content:'';position:absolute;top:100%;left:83px;width:63px;height:330px;background:#272a2c}
.readout{position:absolute;left:487px;top:206px;width:1328px}
.eyebrow{font:36px B,N;letter-spacing:3px;border-bottom:4px solid currentColor;padding-bottom:21px}
.readout h2{font-size:88px;margin:43px 0 54px}
.fact{border-top:2px solid #bac0bb;padding:30px 0}
.fact b{font:63px B,N}
#green .eyebrow{color:#007e56}#green .fact b{color:#00674c}
#amber .eyebrow{color:#935402}#amber h2{margin-bottom:42px}
#diff{margin-top:18px;display:inline-block;padding:13px 28px;background:var(--gold);font-size:36px}
#source{position:absolute;left:438px;top:469px;display:flex;gap:37px}
.sheet{width:678px;height:447px;background:white;border:2px solid #d5d7d3;padding:45px;box-shadow:0 23px 49px #13161718}
.sheet h3{font:49px B}
.sheet .bar{font-size:30px;padding:24px 0}
.sheet b{font:45px B}.mark{background:linear-gradient(90deg,#ffda77,#ffda77) left center/0% 100% no-repeat}
#red .eyebrow{color:#bf2c25}
#red .flap{--w:172px;--h:229px;--f:192px}
#red small{display:block;font-size:35px;margin-top:46px}
#route{background:#d93425;color:#fff9ec}
#route h2{margin-top:60px}
#scale{position:absolute;left:105px;top:427px;width:1710px;display:flex;justify-content:space-between}
.tick{text-align:center;width:210px;padding-top:58px;border-top:4px solid #ffffff75;font:75px B;position:relative}
.tick:before{content:'';width:5px;height:37px;background:#fff;position:absolute;left:50%;top:-18px}
.tick small{display:block;color:#ffdfce;margin-top:15px;font-size:30px}
#span{position:absolute;top:418px;left:710px;width:500px;height:22px;background:#ffdb63;transform-origin:left}
#span:before,#span:after{content:'';position:absolute;background:#ffdb63;top:-23px;height:68px;width:16px}
#span:before{left:0}#span:after{right:0}
#delay{position:absolute;left:0;right:0;top:725px;text-align:center;font:75px D,N;color:#ffed9f}
#route .focus{font-weight:900;color:#273037;background:#fff6e4;border-color:#fff6e4;height:249px}
#route .focus small{color:#34343a}
#next h2{margin:64px 0 52px}#next .action{display:flex;align-items:center;gap:67px;padding:43px 0;border-top:3px solid #212426}
.action b{font:145px/1 T;color:#d73425}
.action p{margin-top:18px;font-size:38px;font-weight:520}
#end{background:#151616;padding:0;color:white}
video{object-fit:cover}.veil{background:linear-gradient(90deg,#0c1012eb,#17171994 56%,#12151715)}
#out{position:absolute;left:117px;top:149px}#out .brand{font-size:75px}#out .brand img{width:95px}
#out h1{margin:88px 0 58px;font-size:106px}#out em{color:#ffc243}
#cta{font:36px M;gap:42px}#cta b{padding:20px 48px;background:var(--red);font:39px D,N}
.sub{position:absolute;bottom:35px;width:100%;text-align:center;opacity:0;z-index:99}.sub span{display:inline-block;color:#fff;background:#101314f2;padding:10px 35px 14px;font:640 43px N;border-radius:7px}
</style></head>
<body><main id="film" data-composition-id="film" data-start="0" data-duration="@@END@@" data-width="1920" data-height="1080" data-fps="30">
<section id="terminal"><div class="bar top"><div class="brand"></div><span>上海港　 /　 装船计划　 ·　 示例订单 SO-8829</span></div>
<div id="amount"><h2>订单金额</h2><div class="row"><div id="currency">USD</div><div class="flap" id="money"></div></div>
<h1 id="hook">金额没错，<span style="color:#ffc344">赶得上船吗？</span></h1></div>
<div id="dates"><h2>同一笔订单，两个关键日期。</h2>
<div class="dateRow"><div><small>信用证　 /　 44C</small><b>最迟装船日</b></div><div class="flap" id="first"></div><strong>截止</strong></div>
<div class="dateRow"><div><small>工厂排期</small><b>计划完检日</b></div><div class="flap" id="second"></div><strong>计划</strong></div></div></section>
<section id="port"><div class="bar top"><div class="brand"></div>单证交叉核验　 /　 LC-8829</div>
<h1>验货排期，<br><em>晚了两天。</em></h1><p>六份单证，跟订单一起核对。</p>
<svg id="harbor" viewBox="0 0 1920 880">
<defs><g id="crane" fill="none" stroke="currentColor" stroke-width="15" stroke-linejoin="round">
<path d="M62 716 172 257H300L396 716M23 716H435M122 475H345M155 357H325M175 255 220 32 282 254M-194 261H560V222H-194Z"/>
<path d="M-194 222 220 35 560 222M-55 222 220 35 433 222M171 267 324 356M300 267 151 356" stroke-width="6"/>
<path fill="currentColor" d="M161 191H284V259H161ZM-188 244H-106V286H-188Z"/></g></defs>
<circle cx="1400" cy="355" r="311" fill="#ffbe35"/>
<g color="#b6b1a5" transform="translate(1480 220) scale(.72)"><use href="#crane"/></g>
<g color="#202326" transform="translate(1190 7)"><use href="#crane"/></g>
<g transform="translate(1100 268)"><path id="ropes" d="M0 0V248M62 0V248" stroke="#232629" stroke-width="6"/><g id="hoist"><path d="M-90 302 0 248H62L154 302" stroke="#222528" stroke-width="7" fill="none"/><rect x="-98" y="302" width="260" height="104" fill="#df3727"/><path id="ribs" stroke="#b32720" stroke-width="7"/></g></g>
<path d="M900 722H1920V880H900Z" fill="#373d40"/>
<g id="ship"><path d="M-230 718H980L875 833H-196Z" fill="#202326"/><path d="M-170 803H902L873 836H-170Z" fill="#d73323"/>
<path d="M44 710V560H95V498H109V560H204V710H44" fill="#373d40"/><path d="M68 587H187" stroke="white" stroke-width="11"/><g id="boxes"></g></g>
<path d="M0 836H1920V880H0Z" fill="#202326"/></svg></section>
<section id="order"><div class="bar top"><div class="brand"></div>销售订单　 /　 SO-8829　 ·　 操作演示</div>
<h2>单证交叉核验</h2>
<div id="drop"><b>＋　拖入相关单证</b><small>PDF 或扫描件　 /　 一次最多 6 份</small></div>
<div id="files"></div><div id="scan"></div>
<div id="results"><div class="found" style="--tone:#00805e"><i class="dot"></i>买方、金额<b>一致</b></div>
<div class="found" style="--tone:#ffb415"><i class="dot"></i>毛重<b>相差 0.20 kg</b></div>
<div class="found" style="--tone:#dc3423"><i class="dot"></i>装船期<b>完检排期晚了 2 天</b></div></div></section>
<section id="signal"><div class="bar top"><div class="brand"></div>核验结果　 /　 示例订单 SO-8829</div>
<div id="stack"><div class="lamp" style="--tone:#fd3123"><i></i></div><div class="lamp" style="--tone:#ffc520"><i></i></div><div class="lamp" style="--tone:#0ede86"><i></i></div></div>
<div id="green" class="readout"><div class="eyebrow">01　 /　 核对一致</div><h2>买方和金额都对得上。</h2>
<div class="fact bar">买方名称<b>Northbay Trading Ltd.</b></div><div class="fact bar">订单与信用证金额<b>USD 48,500.00</b></div></div>
<div id="amber" class="readout"><div class="eyebrow">02　 /　 毛重待复核</div><h2>两份单证，两个重量。</h2>
<div id="weights"><div class="fact bar">装箱单　 /　 PL<b>1,200.00 kg</b></div><div class="fact bar">提单草稿　 /　 B/L<b>1,200.20 kg</b></div><div id="diff">相差 0.20 kg</div></div></div>
<div id="source"><article class="sheet"><h3>PACKING LIST</h3><div class="lines"></div><div class="bar mark">毛重<b>1,200.00 kg</b></div><div class="lines"></div></article>
<article class="sheet"><h3>B/L DRAFT</h3><div class="lines"></div><div class="bar mark">毛重<b>1,200.20 kg</b></div><div class="lines"></div></article></div>
<div id="red" class="readout"><div class="eyebrow">03　 /　 装船期预警</div><h2>信用证规定的最迟装船日</h2>
<div class="flap" id="limit"></div><small>信用证 LC-8829　 /　 44C　最迟装运日期</small></div></section>
<section id="route"><div class="bar top"><div class="brand"></div>装船期预警　 /　 5 月</div>
<h2>5 月 20 日验完货，赶得上吗？</h2><div id="scale"></div><div id="span"></div><div id="delay">晚了 2 天</div></section>
<section id="next"><div class="bar top"><div class="brand"></div>订单跟进　 /　 示例情景</div><h2>发现排期冲突，<em>先确认这两件事。</em></h2>
<div class="action"><b>01</b><div><h3>工厂能否提前验货？</h3><p>核对完检和出运安排，确认能否赶上 5 月 18 日的期限。</p></div></div>
<div class="action"><b>02</b><div><h3>如果赶不上，及时和客户沟通。</h3><p>说明实际排期，商量修改信用证的最迟装船日。</p></div></div></section>
<section id="end"><video id="portvideo" class="clip" data-start="74.97" data-duration="7.03" data-track-index="1" muted playsinline src="assets/harbor.mp4"></video><div class="veil"></div>
<div id="out"><div class="brand"></div><h1>单证交叉核验<br><em>发货前，看清排期冲突。</em></h1><div id="cta" class="row"><b>预约演示　→</b>sailcrm.cn</div></div></section>
<svg id="cursor" viewBox="0 0 58 65"><path d="M5 4L50 35 31 37 42 56 32 61 21 41 6 55Z" fill="#181a1c" stroke="white" stroke-width="4" stroke-linejoin="round"/></svg>
@@AUDIO@@
@@SUB@@
</main>
<script>
const tl=gsap.timeline({paused:true}),$=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),fx=SailMotionKit.transitions
all('.brand').forEach(e=>e.innerHTML='<img src="assets/sailcrm-128.png">SailAI')
all('.sub').forEach(e=>tl.set(e,{opacity:1},+e.dataset.a).set(e,{opacity:0},+e.dataset.b))
function rise(s,t){tl.from(s,{opacity:0,y:35,duration:.54,ease:'power3.out',stagger:.14},t)}
function pop(s,t){tl.from(s,{scale:.79,opacity:0,duration:.46,ease:'back.out(1.28)'},t)}
function off(s,t){tl.to(s,{opacity:0,y:-33,duration:.28},t)}
function pulse(s,t){tl.to(s,{scale:1.06,duration:.35,repeat:1,yoyo:true},t)}
function flip(id,chars,t){
 const half=(x,cl)=>'<div class="half '+cl+'"><span>'+x+'</span></div>'
 for(const [i,c] of [...chars].entries()){
  const e=document.createElement('div');e.className='tile'
  const seed=/\d/.test(c)?(Number(c)+7)%10:'–'
  e.innerHTML=half(c,'hi')+half(seed,'lo')+half(seed,'hi turn')+half(c,'lo land')
  $(id).append(e)
  const a=t+i*.101
  tl.from(e,{opacity:0,y:12,duration:.18},a-.15)
  tl.to(e.querySelector('.turn'),{rotationX:-90,duration:.18,ease:'power1.in'},a)
  tl.fromTo(e.querySelector('.land'),{rotationX:90},{rotationX:0,duration:.24,ease:'bounce.out'},a+.177)
 }
}
function light(n,t){if(n!==3)tl.to('.lamp:nth-child('+(n+1)+') i',{opacity:0,duration:.24},t-.2)
tl.to('.lamp:nth-child('+n+') i',{opacity:1,duration:.23},t)}
function reveal(id,t,direction){fx.wipeReveal(tl,$(id),{at:t-.46,duration:.94,direction,ease:'power3.inOut'})}
$('#ribs').setAttribute('d',Array.from({length:14},(_,i)=>'M'+(-82+17*i)+' 312v84').join(' '))
$('#boxes').innerHTML=Array.from({length:10},(_,i)=>'<rect x="'+(216+135*(i%5))+'" y="'+(656-63*Math.floor(i/5))+'" width="131" height="59" fill="'+['#d82c20','#374446','#db9321','#242729'][i%4]+'"/>').join('')
const list=[['LC','信用证','LC-8829'],['SC','销售合同','SC-8829'],['PI','形式发票','PI-8829'],['CI','商业发票','CI-8829'],['PL','装箱单','PL-8829'],['B/L','提单草稿','DRAFT']]
$('#files').innerHTML=list.map(([code,title,number])=>'<div class="file"><b>'+code+'</b><p>'+title+'</p><div class="lines"></div><small>'+number+'</small></div>').join('')
$('#scale').innerHTML=Array.from({length:7},(_,i)=>'<div class="tick">'+(16+i)+'<small>'+(['','','最迟装船','','工厂完检','',''][i])+'</small></div>').join('')
rise('#amount h2',.05);rise('#currency',.24);flip('#money','48,500',.39);rise('#hook',2.81)
off('#amount',6.14);rise('#dates h2',6.63)
rise('.dateRow:nth-child(2)',7.06);flip('#first','05/18',7.64)
rise('.dateRow:nth-child(3)',10.01);flip('#second','05/20',10.72)
fx.verticalSplitReveal(tl,$('#port'),{at:12.86,duration:.78,ease:'power3.inOut'})
rise('#port h1',13.29);rise('#port p',15.23)
tl.fromTo('#ship',{x:-417},{x:-35,duration:6.32,ease:'sine.out'},12.71)
tl.fromTo('#hoist',{y:-172},{y:-9,duration:4.9,ease:'sine.inOut'},13.18)
tl.fromTo('#ropes',{scaleY:76/248,transformOrigin:'50% 0%'},{scaleY:239/248,duration:4.9,ease:'sine.inOut'},13.18)
reveal('#order',19.14,'up')
rise('#order .top,#order h2',19.19);rise('#drop',19.56)
all('.file').forEach((e,i)=>tl.from(e,{opacity:0,rotation:6,y:130,duration:.57,ease:'power3.out'},[20.41,21.26,22.16,23.12,24.25,25.05][i]))
tl.fromTo('#cursor',{opacity:0,x:1790,y:860},{x:1560,y:768,opacity:1,duration:.5,immediateRender:false},25.74)
tl.to('#cursor',{scale:.8,yoyo:true,repeat:1,duration:.11},26.19)
tl.to('.file',{borderTopColor:'#d63221',duration:.21,stagger:.036},26.24)
tl.to('#files',{y:-298,scale:.85,duration:.94,ease:'power2.inOut'},26.62)
tl.to('#cursor',{y:429,x:1434,duration:.94,ease:'power2.inOut'},26.62)
off('#cursor',27.6);off('#drop',26.54)
tl.fromTo('#scan',{opacity:0,y:60},{opacity:1,y:88,duration:.14},27.81)
tl.to('#scan',{y:361,yoyo:true,repeat:1,duration:1.36,ease:'sine.inOut'},27.95)
tl.to('#scan',{opacity:0,duration:.19},30.71)
rise('.found',31.15)
reveal('#signal',34.18,'right')
tl.from('#stack',{y:920,duration:.76,ease:'power3.out'},34.16)
light(3,34.67);rise('#green .eyebrow,#green h2',34.51)
rise('#green .fact:nth-child(3)',35.79);rise('#green .fact:nth-child(4)',37.28)
off('#green',39.68);light(2,40.11)
rise('#amber .eyebrow,#amber h2',40.05);rise('#weights .fact:first-child',41.42);rise('#weights .fact:nth-child(2)',44.25)
pop('#diff',45.95);pulse('#diff',47.68)
off('#weights',49.86);rise('.sheet',50.18)
tl.to('.mark',{backgroundSize:'100% 100%',duration:.77,stagger:.28},50.98)
off('#amber,#source',53.22);light(1,53.74)
rise('#red .eyebrow,#red h2',53.9);flip('#limit','05/18',56.04);rise('#red small',57.18)
fx.radialIris(tl,$('#route'),{at:59.28,duration:.91,cx:12,cy:27,ease:'power2.inOut'})
tl.set('#route',{clipPath:'none'},60.21);rise('#route h2',59.89);rise('.tick',60.12)
tl.set('.tick:nth-child(3)',{attr:{class:'tick focus'}},61.22)
tl.set('.tick:nth-child(5)',{attr:{class:'tick focus'}},61.75)
tl.from('#span',{scaleX:0,duration:1.07,transformOrigin:'left center',ease:'power2.inOut'},62.73)
pop('#delay',63.88);pulse('#delay',65.47)
reveal('#next',67.1,'up')
rise('#next h2',67.35);rise('.action:nth-child(3)',67.89);rise('.action:nth-child(4)',71.54)
tl.to('#end',{opacity:1,duration:.66},75)
fx.dofFocusPull(tl,$('#film'),{at:74.82,duration:1,peakMist:.53,mistColor:'#202326'})
rise('#out .brand',75.29);rise('#out h1',76.51);rise('#cta',78.88)
window.__timelines={film:tl}
</script></body></html>
