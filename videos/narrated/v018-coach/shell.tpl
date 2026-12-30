<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>SailAI · @@NUM@@</title>
<script src="assets/gsap.min.js"></script><script src="assets/motion-kit.js"></script><link rel="stylesheet" href="assets/motion-kit.css">
<style>
@font-face{font-family:N;src:url(assets/fonts/NotoSansSC-VF.ttf)}
@font-face{font-family:D;src:url(assets/fonts/DouyinSansBold.otf)}
@font-face{font-family:M;src:url(assets/fonts/Montserrat-ExtraBold.ttf)}
@font-face{font-family:B;src:url(assets/fonts/Roboto_Condensed-Bold.ttf)}
@font-face{font-family:T;src:url(assets/fonts/Staatliches-Regular.ttf)}
@font-face{font-family:P;src:url(assets/fonts/PlayfairDisplay-Bold.ttf)}
@font-face{font-family:R;src:url(assets/fonts/Montserrat-Medium.ttf)}
*{box-sizing:border-box}body{margin:0;font:640 38px N;background:var(--bg);color:var(--ink)}
main,section,.full{position:absolute;inset:0;width:1920px;height:1080px;overflow:hidden}
section{opacity:0;background:var(--bg);padding:68px 105px 0}#start{opacity:1}
h1,h2,h3,p{margin:0}h1,h2,h3{font:110px/1.23 D,N;letter-spacing:-2px}h2{font-size:75px}h3{font-size:50px}
em{font-style:normal;color:var(--accent)}b{font-family:M,N}small{font:560 29px N}
.row,.bar,.brand{display:flex;align-items:center;gap:22px}.bar{justify-content:space-between}.brand{font:44px M;letter-spacing:-2px;gap:12px}.brand img{width:59px}
.top{font:600 29px N;letter-spacing:1px}
#cursor{width:60px;position:absolute;left:0;top:0;opacity:0;z-index:50;filter:drop-shadow(0 4px 7px #15142155)}
.sub{position:absolute;bottom:32px;width:100%;text-align:center;opacity:0;z-index:99}
.sub span{display:inline-block;color:white;background:#101319ed;border-radius:12px;padding:10px 34px 14px;font:630 43px N}
#cta{font:36px M;gap:39px}#cta b{background:var(--accent);color:white;font:42px D,N;padding:21px 46px;border-radius:17px}
@@STYLE@@
</style></head><body><main id="film" data-composition-id="film" data-start="0" data-duration="@@END@@" data-width="1920" data-height="1080" data-fps="30">
@@BODY@@
<svg id="cursor" viewBox="0 0 58 65"><path d="M5 4L50 35 31 37 42 56 32 61 21 41 6 55Z" fill="#151820" stroke="white" stroke-width="4" stroke-linejoin="round"/></svg>
@@AUDIO@@
@@SUB@@
</main>
<script>
const tl=gsap.timeline({paused:true}),$=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),fx=SailMotionKit.transitions,t=@@TIMES@@
all('.brand').forEach(e=>e.innerHTML='<img src="assets/sailcrm-128.png">SailAI')
all('.sub').forEach(e=>tl.set(e,{opacity:1},+e.dataset.a).set(e,{opacity:0},+e.dataset.b))
function up(s,a,d=.53){tl.from(s,{opacity:0,y:44,duration:d,ease:'power3.out',stagger:.14},a)}
function pop(s,a){tl.from(s,{scale:.75,opacity:0,duration:.44,ease:'back.out(1.35)'},a)}
function off(s,a){tl.to(s,{opacity:0,y:-29,duration:.27},a)}
function pulse(s,a){tl.to(s,{scale:1.065,yoyo:true,repeat:1,duration:.29},a)}
function txt(s,str,a){tl.set(s,{textContent:str},a)}
function reveal(s,a,dir='left'){const opts={at:a-.44,duration:.91,direction:dir,ease:'power3.inOut'}
 if(dir==='iris')fx.radialIris(tl,$(s),{...opts,cx:54,cy:47})
 else if(dir==='split')fx.verticalSplitReveal(tl,$(s),opts)
 else if(dir==='fade')tl.to(s,{opacity:1,duration:.64},a-.32)
 else fx.wipeReveal(tl,$(s),opts)}
function click(x,y,a){
tl.fromTo('#cursor',{x:x+99,y:y+87,opacity:0},{x,y,opacity:1,duration:.47,ease:'power2.out',immediateRender:false},a-.49)
.to('#cursor',{scale:.74,duration:.105,yoyo:true,repeat:1},a-.1)
.to('#cursor',{opacity:0,duration:.21},a+.15)}
@@JS@@
window.__timelines={film:tl}
</script></body></html>
