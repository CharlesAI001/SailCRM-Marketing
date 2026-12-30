<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>SailAI V003 · 这封邮件，敢发吗？</title>
<script src="assets/gsap.min.js"></script><script src="assets/motion-kit.js"></script><link rel="stylesheet" href="assets/motion-kit.css">
<style>
@font-face{font-family:N;src:url(assets/fonts/NotoSansSC-VF.ttf)}
@font-face{font-family:D;src:url(assets/fonts/DouyinSansBold.otf)}
@font-face{font-family:M;src:url(assets/fonts/Montserrat-Black.ttf)}
@font-face{font-family:R;src:url(assets/fonts/Montserrat-Medium.ttf)}
@font-face{font-family:C;src:url(assets/fonts/Caveat-Bold.ttf)}
@font-face{font-family:P;src:url(assets/fonts/PlayfairDisplay-Bold.ttf)}
:root{--ink:#172e2c;--red:#e8432f;--yellow:#ffd64c;--green:#00775e}
*{box-sizing:border-box}body{margin:0;font:650 35px N;color:var(--ink)}
main,#back,.page,#finish{position:absolute;inset:0;width:1920px;height:1080px;overflow:hidden}
main,#back{background:#ffda55}#back:before{content:'';position:absolute;inset:-180px;background-image:radial-gradient(#192f2e35 1.65px,transparent 1.8px);background-size:23px 23px;transform:rotate(-6deg)}
#back:after{content:'';position:absolute;inset:0;background:linear-gradient(118deg,#ffffff37,transparent 59%,#a5572014)}
h1,h2,p{margin:0}h1,h2{font:114px/1.13 D,N;letter-spacing:-4px}h2{font-size:91px}
.brand{display:flex;align-items:center;font:43px M;gap:10px;letter-spacing:-2px}.brand img{width:57px}
header{position:absolute;top:22px;left:74px;right:74px;display:flex;justify-content:space-between;align-items:center;font-size:26px;z-index:10}
#opening{position:absolute;left:95px;top:228px}
#opening h1{margin:38px 0 18px;font-size:116px}
.ribbon{display:inline-block;color:#fffdf5;background:var(--ink);padding:12px 27px;transform:rotate(-4deg);font:34px D,N;letter-spacing:2px}
#question{display:inline-block;position:relative}#question svg{position:absolute;left:-8px;bottom:-23px;width:100%}
#count{position:absolute;left:94px;top:681px;width:510px;font:38px D,N}
#count span{position:absolute;left:0;top:-55px;font:166px M;color:var(--red)}#count p{padding-left:145px}
#rail{height:13px;margin:24px 0 0 144px;background:#192f2f26;border-radius:9px;overflow:hidden}#rail div{height:100%;background:var(--ink);transform-origin:left}
#post{position:absolute;left:734px;top:145px;width:1074px;height:750px;transform-origin:center;z-index:3}
#post:before,#post:after{content:'';position:absolute;inset:0;border:3px solid var(--ink);border-radius:21px;transform:rotate(-4deg);background:#ff986c}
#post:after{transform:rotate(-2.5deg);background:#a1dac2}
#mail{position:absolute;inset:0;border-radius:19px;background:#fffdf5;border:4px solid var(--ink);z-index:1;box-shadow:11px 14px 0 #122e2b;font:38px R,N}
#stripe{height:19px;background:repeating-linear-gradient(-54deg,#ee503b 0 40px,#fffdf5 40px 58px,#184e57 58px 98px,#fffdf5 98px 116px);border-radius:13px 13px 0 0}
#head{font:650 28px N;display:flex;align-items:center;justify-content:space-between;padding:25px 46px 17px}
#dots{display:flex;gap:9px}#dots i{width:15px;height:15px;background:#203e37;border-radius:50%}
.field{display:flex;align-items:center;margin:0 46px;border-bottom:2px solid #b7c0b6;height:72px;font-size:32px}
.field label{width:146px;color:#54635e;font:540 27px N}.field strong{font:700 36px N}.field small{font-size:26px;margin-left:17px;color:#68746f}
#body{padding:30px 46px 0;line-height:1.53;font-size:37px}
#body p{position:relative;white-space:nowrap}#body p:first-child{margin-bottom:12px}#sign{font:43px C;margin-top:13px}
#bottom{position:absolute;left:46px;right:46px;bottom:35px;border-top:2px solid #bac4b9;padding-top:27px;display:flex;align-items:center;justify-content:space-between}
#file{display:flex;align-items:center;gap:16px;font:620 30px N;color:#51665e}
#send{background:#00755e;color:white;font:700 33px N;padding:15px 44px;display:flex;align-items:center;gap:16px;border-radius:50px}
.edit{display:inline-block;position:relative}.after{display:inline-block;color:#006d50;background:#b1f2d4;font-weight:700;padding:0 4px;border-radius:6px}
.before{position:absolute;left:0;top:0;white-space:nowrap}
#file .after{font:28px R;padding:12px}
.mark{position:absolute;z-index:5;pointer-events:none;overflow:visible}
.mark path{stroke:var(--red);stroke-width:7;fill:none;stroke-linecap:round;stroke-linejoin:round}
#stop{position:absolute;left:123px;top:399px;background:#fff6e0ee;color:var(--red);border:12px double var(--red);font:101px D,N;padding:21px 39px;z-index:8;transform:rotate(-11deg);border-radius:21px}
#panel{position:absolute;left:95px;top:276px;width:585px}
#panel h2{margin:35px 0}#panel p,.step p{line-height:1.55;font-weight:680}
#flag{background:var(--red);color:white;display:inline-block;margin-top:40px;border:3px solid var(--ink);border-radius:14px;box-shadow:6px 6px var(--ink);padding:17px 25px;font:36px D,N}
.step{position:absolute;left:103px;top:170px;width:557px}
.right{left:1272px}.index{font:125px M;letter-spacing:-8px;line-height:1}.index small{font:34px R;letter-spacing:0;margin-left:17px}
.step h2{margin:17px 0 30px}.step p{font-size:37px}
.art{margin:48px 0 0;position:relative}.ticket{background:#fffdf5;border:4px solid var(--ink);border-radius:15px;padding:22px 28px;box-shadow:8px 9px var(--ink);transform:rotate(-5deg);width:458px}
#person{display:flex;align-items:center;gap:25px;font:52px P}#person small{font:600 27px N;display:block}
#avatar{width:105px;height:105px;display:grid;place-items:center;background:var(--yellow);border:3px solid var(--ink);border-radius:50%;font:60px M}
#brace{font:88px M;letter-spacing:-5px;color:#aa3025;white-space:nowrap}
#brace span{font:54px C;letter-spacing:0}
#pdf{display:flex;align-items:center;gap:26px;width:524px;transform:rotate(-6deg);font:29px R;padding:22px;background:#fffdf6}#pdf b{font:29px M;color:white;background:#dc4631;padding:28px 13px;border-radius:8px}
#pdf small{display:block;margin-top:9px;font:550 24px N}
#calendar{width:424px;text-align:center;padding:0;overflow:hidden;margin:25px 0 0 24px;transform:rotate(4deg)}
#calendar div{background:#cf3827;color:white;padding:9px 0;font:32px D,N}
#calendar b{font:77px M;line-height:1.43;letter-spacing:-3px}
.good{position:absolute;top:619px;left:10px;font:37px D,N;background:#00735e;color:#fff;padding:12px 28px;border-radius:100px;transform:rotate(-3deg)}
#review{position:absolute;top:213px;left:86px}#review h2{font-size:85px;margin-bottom:53px}
.check{font:43px D,N;border-bottom:3px solid #172e2c3b;padding:20px 12px;display:flex;align-items:center;gap:29px}
.check i{background:#00765c;width:53px;height:53px;border-radius:50%;font:700 35px N;color:white;text-align:center}
#cursor{position:absolute;left:0;top:0;width:65px;opacity:0;z-index:17;filter:drop-shadow(0 5px 6px #10242150)}
#finish{background:#103f39;color:#fff9e9;z-index:24;text-align:center;padding-top:166px}
#finish .brand{justify-content:center;font-size:73px}#finish .brand img{width:89px}
#finish h1{margin:58px 0;font-size:104px;line-height:1.3}#finish em{color:var(--yellow);font-style:normal}
#cta{display:inline-flex;align-items:center;gap:35px;font:38px M}#cta b{display:inline-block;background:var(--yellow);color:var(--ink);border-radius:60px;padding:18px 42px;font:39px D,N}
#plane{width:227px;position:absolute;left:0;top:0;z-index:30}
#route{position:absolute;inset:0}
.sub{position:absolute;bottom:32px;width:100%;text-align:center;opacity:0;z-index:99}
.sub span{display:inline-block;color:white;background:#132926f2;border-radius:14px;padding:11px 36px 15px;font:660 43px N}
.lens{position:absolute;z-index:9;background:#fffef7;border:5px solid var(--ink);box-shadow:11px 13px 0 var(--ink);border-radius:28px;padding:21px 42px 35px;font:60px R,N}
.lens b{color:#ca3928}.lens small{display:block;font:640 33px N;margin-bottom:14px}
.lens:before{content:"";position:absolute;bottom:53px;left:-25px;width:38px;height:38px;background:#fffef7;border-left:5px solid var(--ink);border-bottom:5px solid var(--ink);transform:rotate(45deg)}
#glass{left:378px;top:168px;transform-origin:0 68%}
#glass2{left:380px;top:512px;transform-origin:0 68%}
</style></head>
<body><main id="film" data-composition-id="film" data-start="0" data-duration="@@END@@" data-width="1920" data-height="1080" data-fps="30">
<div id="back"></div>
<header><div class="brand"></div><div>发信前检查　 /　 示例邮件</div></header>
<div id="opening"><div class="ribbon">外贸邮件找错挑战</div><h1>这封邮件<br><span id="question">敢发吗？<svg viewBox="0 0 500 34"><path d="M6 26 Q198 -1 486 11 Q244 17 128 29" stroke="#e8432f" stroke-width="10" stroke-linecap="round" fill="none"/></svg></span></h1></div>
<div id="count"><b id="timer" style="position:absolute;left:7px;top:-7px;font:74px M;color:#b63321">3s</b><span>3</span><span>2</span><span>1</span><p>找出 4 处疏忽</p><div id="rail"><div></div></div></div>
<div id="panel"><div class="ribbon">SailAI　/　邮件</div><h2>写信照常，<br>发送前检查。</h2><p>点击发送，发现问题时<br>再提醒你。</p><div id="flag">发现 4 处问题　暂停发送</div></div>
<div id="post"><div id="mail"><div id="stripe"></div>
<div id="head">新邮件<div id="dots"><i></i><i></i><i></i></div></div>
<div class="field"><label>收件人</label><strong>Amy Chen</strong><small>&lt;amy@example.com&gt;</small></div>
<div class="field"><label>主题</label>Quotation for 2,000 units</div>
<div id="body"><p>Dear <span id="name" class="edit"><span class="before">Daniel,</span><span class="after">Amy,</span></span></p>
<p>Please find attached our quote for</p>
<p>2,000 <span id="product" class="edit"><span class="before">{{ProductName}}.</span><span class="after">insulated tumblers.</span></span></p>
<p>We can ship on <span id="date" class="edit"><span class="before">October 1.</span><span class="after">September 29.</span></span></p>
<div id="sign">Best, Leo</div></div>
<div id="bottom"><div id="file"><svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M36 21 20 37C7 49-4 33 7 22L24 5C34-5 47 8 37 18L20 35C14 41 6 33 13 26L29 10"/></svg><span class="edit"><span class="before">添加附件　(0)</span><span class="after">Quotation_2000.pdf</span></span></div>
<div id="send">发送 <svg viewBox="0 0 32 32" width="38" height="38"><path fill="white" d="M1 3 31 16 1 29 5 18 20 16 5 14Z"/></svg></div></div>
<svg class="mark" id="to" style="top:107px;left:168px;width:250px;height:78px"><path d="M230 16C125 -12 6 7 10 46S237 85 240 37Q244 13 185 8"/></svg>
<svg class="mark" id="wrong" style="left:142px;top:265px;width:185px;height:76px"><path d="M154 7C72 -7 -5 10 4 46S176 78 176 30Q173 4 106 4"/></svg>
<svg class="mark" id="slot" style="left:154px;top:449px;width:390px;height:30px"><path d="M6 8Q160 1 391 9L113 17"/></svg>
<svg class="mark" id="attach" style="left:260px;top:393px;width:195px;height:20px"><path d="M3 7Q100 1 181 8"/></svg>
<svg class="mark" id="empty" style="left:21px;top:623px;width:360px;height:90px"><path d="M300 10C180 -6 6 2 4 42S348 109 342 44Q338 16 247 9"/></svg>
<svg class="mark" id="day" style="left:328px;top:449px;width:244px;height:79px"><path d="M214 6C116 -3 5 7 5 41S228 88 232 40Q220 9 165 9"/></svg>
</div><div id="glass" class="lens"><small>收件人　Amy Chen</small><div>Dear <b>Daniel,</b></div></div>
<div id="glass2" class="lens"><small>邮件附件</small><div>已添加　<b>0 个文件</b></div></div>
<div id="stop">等一下！</div></div>
<div id="one" class="step"><div class="index">01<small>/ 04</small></div><h2>叫错人了</h2><p>收件人是 Amy，<br>开头却写着 Daniel。</p><div id="person" class="art ticket"><div id="avatar">A</div><div>Amy Chen<small>本次收件人</small></div></div><div class="good">✓　称呼已改为 Amy</div></div>
<div id="two" class="step right"><div class="index">02<small>/ 04</small></div><h2>模板没填完</h2><p>花括号里的占位符，<br>要换成实际产品名。</p><div class="art" id="brace">{ <span>ProductName</span> }</div><div class="good">✓　已填入产品名</div></div>
<div id="three" class="step"><div class="index">03<small>/ 04</small></div><h2>附件去哪了</h2><p>正文写了“请查收附件”，<br>实际附件数量却是 0。</p><div class="art ticket" id="pdf"><b>PDF</b><div>Quotation_2000.pdf<small>报价单　 /　 2,000 只</small></div></div><div class="good">✓　已添加报价单</div></div>
<div id="four" class="step right"><div class="index">04<small>/ 04</small></div><h2>交期撞假期</h2><p>先和工厂核对排期，<br>再向客户确认发货日。</p><div class="art ticket" id="calendar"><div>国庆假期</div><b>10 / 01</b></div><div class="good">✓　双方已确认新日期</div></div>
<div id="review"><h2>发信前复核</h2><div class="check"><i>✓</i>客户称呼正确</div><div class="check"><i>✓</i>产品名称已填写</div><div class="check"><i>✓</i>报价单已附上</div><div class="check"><i>✓</i>交期已确认</div></div>
<svg id="cursor" viewBox="0 0 58 65"><path d="M5 4L50 35 31 37 42 56 32 61 21 41 6 55Z" fill="#132e28" stroke="white" stroke-width="4" stroke-linejoin="round"/></svg>
<div id="finish"><svg id="route" width="1920" height="1080"><path d="M-20 720Q260 455 309 777C358 1087 9 948 218 726M1400 166Q1778 -13 1729 265T1930 135" stroke="#a0dfbd" fill="none" stroke-width="5" stroke-dasharray="18 18"/></svg>
<div class="brand"></div><h1>发信前检查<br><em>把疏忽留在草稿里。</em></h1><div id="cta"><b>预约演示　→</b>sailcrm.cn</div></div>
<svg id="plane" viewBox="0 0 230 180"><path d="M6 82L219 8 159 171 92 118 58 149 63 104Z" fill="#fff9e9" stroke="#122e29" stroke-width="6" stroke-linejoin="round"/><path d="M63 104L219 8 92 118 58 149Z" fill="#ffdb55" stroke="#122e29" stroke-width="5" stroke-linejoin="round"/></svg>
@@AUDIO@@
@@SUB@@
</main>
<script>
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),tl=gsap.timeline({paused:true}),fx=SailMotionKit.transitions
all('.brand').forEach(e=>e.innerHTML='<img src="assets/sailcrm-128.png">SailAI')
all('.sub').forEach(e=>tl.set(e,{opacity:1},+e.dataset.a).set(e,{opacity:0},+e.dataset.b))
function up(s,a){tl.from(s,{opacity:0,y:60,stagger:.14,duration:.52,ease:'power3.out'},a)}
function pop(s,a){tl.from(s,{opacity:0,scale:.66,rotation:-12,duration:.47,ease:'back.out(1.65)'},a)}
function hide(s,a){tl.to(s,{opacity:0,y:-39,duration:.27},a)}
function ink(s,a){tl.fromTo(s+' path',{strokeDasharray:1100,strokeDashoffset:1100},{strokeDashoffset:0,duration:.77,ease:'power1.inOut'},a)}
function click(x,y,a){tl.fromTo('#cursor',{x:x+115,y:y+110,opacity:0},{x,y,opacity:1,duration:.52,ease:'power2.out',immediateRender:false},a-.55).to('#cursor',{scale:.73,repeat:1,yoyo:true,duration:.1},a-.1).to('#cursor',{opacity:0,duration:.16},a+.16)}
function move(x,y,rotation,scale,color,a){
 tl.to('#post',{x,y,rotation,scale,duration:.88,ease:'power3.inOut'},a)
 tl.to('#back',{backgroundColor:color,duration:.73,ease:'sine.inOut'},a)
}
function step(s,a,b,c){up(s+' .index',a);up(s+' h2',a+.16);up(s+' p',a+.47);pop(s+' .art',b);pop(s+' .good',c)}
function fix(s,marks,a){tl.to(marks,{opacity:0,duration:.19},a).to(s+' .before',{opacity:0,y:-20,duration:.23},a+.05)
tl.fromTo(s+' .after',{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:.52,ease:'steps(10)'},a+.21)}
tl.set('#cursor',{opacity:0},0)
tl.fromTo('#post',{rotation:13,x:1250,y:290},{x:0,y:0,rotation:3,duration:1.1,ease:'power4.out'},.08)
pop('#opening .ribbon',.12);up('#opening h1',.37);ink('#question svg',1.27)
up('#count p,#rail',2.51)
all('#count span').forEach((el,i)=>{
 const a=5.54+i
 tl.fromTo(el,{opacity:0,scale:1.9,rotation:-20},{opacity:1,scale:1,rotation:0,duration:.23,ease:'back.out(1.5)'},a)
 tl.to(el,{opacity:0,scale:.76,duration:.14},a+.85)
})
up('#timer',2.53);hide('#timer',5.3)
tl.to('#rail div',{scaleX:0,duration:3,ease:'none'},5.54)
tl.to('#post',{rotation:0,scale:1.045,duration:3.3},5.23)
hide('#count',8.56);tl.from('#stop',{scale:2.8,opacity:0,duration:.28,ease:'power4.in'},8.48)
tl.to('#post',{x:12,repeat:5,yoyo:true,duration:.051},8.76)
tl.to('#stop',{opacity:0,duration:.26},10.23)
ink('#empty',10.4)
hide('#opening',12.45);move(0,0,0,1,'#a9dfcf',12.5)
tl.to('#empty',{opacity:0,duration:.25},12.5)
up('#panel .ribbon,#panel h2,#panel p',12.96);click(1595,800,16.17)
tl.to('#send',{scale:.91,repeat:1,yoyo:true,duration:.13},16.06)
pop('#flag',16.55)
tl.to('#send',{backgroundColor:'#63726c',duration:.2},16.45)
hide('#panel',18.66);move(-13,24,1.3,1.075,'#fed499',18.65)
step('#one',19.22,20.7,27.48)
ink('#to',20.94);ink('#wrong',22.9)
tl.to('#wrong',{scale:1.09,yoyo:true,repeat:1,duration:.45},24.74)
fix('#name','#wrong,#to',26.69)
hide('#one',28.05);move(-615,0,-1.6,1.045,'#f7c4be',28.05)
step('#two',28.84,30.22,36.98);ink('#slot',29.32)
tl.to('#brace',{rotation:-6,scale:1.04,repeat:1,yoyo:true,duration:.76},32.95)
fix('#product','#slot',35.84)
hide('#two',37.52);move(0,7,1.4,1.04,'#aee3d4',37.5)
step('#three',38.14,43.53,46.11)
ink('#attach',38.86)
tl.fromTo('#empty',{opacity:0},{opacity:1,duration:.12,immediateRender:false},40.67)
tl.fromTo('#empty path',{strokeDashoffset:1100},{strokeDashoffset:0,duration:.75,immediateRender:false},40.68)
click(358,699,44.75)
tl.to('#pdf',{x:585,y:134,scale:.54,rotation:4,duration:.77,ease:'power2.inOut'},44.83).to('#pdf',{opacity:0,duration:.18},45.36)
fix('#file','#attach,#empty',45.41)
hide('#three',47.04);move(-615,0,-1.4,1.045,'#ffcf8e',47.05)
step('#four',47.81,49.69,59.73);ink('#day',49.42)
tl.to('#calendar',{rotation:-5,repeat:3,yoyo:true,duration:.15},51.79)
tl.to('#calendar',{rotationX:90,duration:.28},58.14)
tl.set('#calendar div',{textContent:'双方已确认',backgroundColor:'#00765c'},58.42).set('#calendar b',{textContent:'09 / 29'},58.42)
tl.to('#calendar',{rotationX:0,duration:.33},58.43)
fix('#date','#day',58.63)
hide('#four',60.55);move(0,0,0,1,'#ffe27a',60.55)
up('#review h2',61.04)
all('.check').forEach((el,i)=>{const a=[61.5,62.67,63.9,65.13][i];up(el,a);tl.fromTo(['#name','#product','#file','#date'][i],{scale:1},{scale:1.08,duration:.28,repeat:1,yoyo:true},a)})
tl.to('#send',{backgroundColor:'#00755e',duration:.36},65.52)
click(1605,800,66.74);tl.to('#send',{scale:.9,repeat:1,yoyo:true,duration:.12},66.62)
tl.to('#post',{scale:.11,x:310,y:260,rotation:-16,opacity:0,duration:.63,ease:'power3.in'},66.82)
tl.to('#review,header',{opacity:0,duration:.35},67)
fx.radialIris(tl,$('#finish'),{at:67.33,duration:1.15,cx:81,cy:71,ease:'power2.inOut'})
tl.fromTo('#plane',{x:1430,y:698,scale:.21,opacity:0},{x:1490,y:645,scale:1,opacity:1,duration:.35},67.28)
.to('#plane',{x:1930,y:40,rotation:-23,duration:.83,ease:'power2.in'},67.63)
.fromTo('#plane',{x:-240,y:817,rotation:-9,scale:.69},{x:151,y:401,rotation:-25,scale:1.1,duration:1.52,ease:'power2.out',immediateRender:false},68.63)
.to('#plane',{y:366,rotation:-17,duration:1.62,repeat:1,yoyo:true},70.2)
up('#finish .brand',68.21);up('#finish h1',68.82);pop('#cta',70.57)
for(const [s,a,b] of [['#glass',23.52,26.46],['#glass2',41.08,43.59]]){
 tl.from(s,{scale:.12,opacity:0,duration:.39,ease:'back.out(1.35)'},a)
 tl.to(s,{scale:.2,opacity:0,duration:.25,ease:'power2.in'},b-.25)
}
fx.dofFocusPull(tl,$('#film'),{at:12.49,duration:.72,mistColor:'#fffce0',peakMist:.48})
window.__timelines={film:tl}
</script></body></html>
