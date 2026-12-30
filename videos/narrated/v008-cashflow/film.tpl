:root{--bg:#071826;--ink:#effaff;--accent:#62efcb}
 .line{display:flex;align-items:center;justify-content:space-between;padding:26px 0;border-bottom:2px solid #8794a64a}
 .pos{position:absolute}.mid{position:absolute;top:47%;left:50%;translate:-50% -50%;text-align:center;width:100%}
 #end .brand{font-size:76px;justify-content:center}#end img{width:95px}#end h1{margin:50px 0 48px}
 .tag{font:32px M,N;letter-spacing:2px}.cta{display:inline-block;padding:20px 42px;border-radius:60px;background:var(--ink);color:var(--bg);font:32px M,N}
 
section{background:radial-gradient(ellipse at 70% 28%,#133c50,transparent 64%),#071826}
.red{color:#ff886e}.cash{font:205px M;letter-spacing:-9px}.cash span{font:72px D}
#start h2{margin:60px 0}.ledger{width:630px;right:125px;top:305px}.ledger .line{padding:35px 0}
#chart h2{margin:70px 0 25px}#range{right:115px;top:205px}#range b{padding:16px 33px;font:34px N;border:2px solid #638497;border-radius:50px}
#range b:first-child{background:#62efcb;color:#071826}
svg text{font:32px M,N;fill:#acc8dc}.value{font:51px M;fill:#62efcb}
#foot{font-size:43px;border-left:7px solid var(--accent);padding-left:26px}
#gap{background:#ff896c;color:#161e26}#gap b{font:270px M}#gap h2{margin-top:25px}

 #end .cta{background:transparent;color:var(--ink);font:38px M,N}
 #end .cta b{padding:22px 38px;background:var(--accent);color:var(--bg);border-radius:18px;font:42px D,N}
 .paperCard{background:white;color:#132c4e;box-shadow:0 16px 52px #12375418;border-radius:28px;padding:36px 45px}
 
#start{background:radial-gradient(ellipse at 82% 40%,#234f75,#081b36 80%)}
#start .ledger{background:white;color:#162e4e;padding:16px 42px 32px;border-radius:28px;top:262px;width:710px;box-shadow:0 24px 85px #0003}
#start .ledger em{color:#008665}#start .ledger .red{color:#c44630}
#comment{left:825px;top:732px;font:36px N;background:#1264dc;padding:24px 46px;border-radius:18px}
#chart{background:linear-gradient(115deg,#e0edff,#f3f9ff);color:#102948}
#chart svg{background:white;border-radius:28px;box-shadow:0 14px 44px #18396516}
#chart svg text{fill:#52698a}
#chart #range b{font:600 32px N;border:none;background:white}
#chart #range b:first-child{background:#1164e9;color:white}
#foot{display:inline-block;border:0;padding:15px 24px;border-radius:14px;color:#164485;background:#d3e5ff;margin-top:23px}
#bill{right:170px;top:381px;width:725px;color:white;background:#112f51;font-size:34px}
#bill .line:last-child{border:0;color:#7af8da}
#gap{background:#ffdfd2;color:#8c2f14}
#plan h2{margin:84px 0 60px}
#plan .paperCard{width:810px;height:372px;font-size:40px;padding:52px}
#plan strong{display:block;font:140px M,N;color:#0860cf;margin-top:26px}
#plan p{margin-top:54px;color:#62efcb}
%%%
<section data-layout-allow-occlusion id="start"><div class="bar top"><div class="brand"></div><span>现金流预测　 /　 演示示例　　 V008</span></div><div class="pos" style="top:275px"><div class="tag">04 / 30　　可用资金</div><div class="cash"><em>42</em><span> 万元</span></div><h2>够付工厂货款吗？</h2></div>
<div class="ledger pos"><div class="line">05.10　客户尾款<em>＋18 万</em></div><div class="line">05.20　工厂 A<span class="red">−40 万</span></div><div class="line">05.20　工厂 B<span class="red">−28 万</span></div></div><div class="pos" id="comment">业务员　 /　 客户答应付的 30 万呢？</div></section>
<section data-layout-allow-occlusion id="chart"><div class="bar top"><div class="brand"></div><span>经营驾驶舱　 /　 现金流预测示例　　 V008</span></div><h2>预计资金余额　<small>单位 / 万元</small></h2><div class="pos row" id="range"><b>30 天</b><b>60 天</b><b>90 天</b></div>
<svg width="1710" height="500" viewBox="0 0 1710 500">
<path stroke="#b0c3de" stroke-width="3" stroke-dasharray="7 10" d="M0 96H1700M0 216H1700M0 336H1700"/>
<text x="0" y="325">0</text>
<g fill="none" stroke="#1265e3" stroke-width="10" stroke-linejoin="round">
<path id="p1" d="M90 168H410V96"/><path id="p2" stroke="#de432d" d="M410 96H735V368"/><path id="p3" d="M735 368H1050V248"/><path id="p4" d="M1050 248H1335V148H1580V288H1680"/></g>
<g id="v0"><circle cx="90" cy="168" r="14" fill="#1265e3"/><text x="90" y="137" text-anchor="middle" class="value" style="fill:#1265e3">42</text><text x="90" y="454" text-anchor="middle">04.30</text></g><g id="v1"><circle cx="410" cy="96" r="14" fill="#1265e3"/><text x="410" y="65" text-anchor="middle" class="value" style="fill:#1265e3">60</text><text x="410" y="454" text-anchor="middle">05.10</text></g><g id="v2"><circle cx="735" cy="368" r="14" fill="#de432d"/><text x="811" y="337" text-anchor="middle" class="value" style="fill:#de432d">−8</text><text x="735" y="454" text-anchor="middle">05.20</text></g><g id="v3"><circle cx="1050" cy="248" r="14" fill="#1265e3"/><text x="1050" y="217" text-anchor="middle" class="value" style="fill:#1265e3">22</text><text x="1050" y="454" text-anchor="middle">06.05</text></g><g id="v4"><circle cx="1335" cy="148" r="14" fill="#1265e3"/><text x="1335" y="117" text-anchor="middle" class="value" style="fill:#1265e3">47</text><text x="1335" y="454" text-anchor="middle">07.04</text></g><g id="v5"><circle cx="1580" cy="288" r="14" fill="#1265e3"/><text x="1641" y="257" text-anchor="middle" class="value" style="fill:#1265e3">12</text><text x="1580" y="454" text-anchor="middle">07.24</text></g>
</svg><div id="foot">期初资金　42 万元</div><div class="pos paperCard" id="bill"><small>采购应付　 /　 5 月 20 日</small><div class="line">采购单　PO-051<b>40 万</b></div><div class="line">采购单　PO-062<b>28 万</b></div><div class="line">当日合计<b>68 万</b></div></div></section>
<section data-layout-allow-occlusion id="gap"><div class="mid"><h2>5 月 20 日　资金缺口</h2><b>80,000</b><h2>下一笔 30 万，什么时候到？</h2></div></section>
<section data-layout-allow-occlusion id="plan"><div class="bar top"><div class="brand"></div><span>现金流预测　 /　 演示示例　　 V008</span></div><h2>这笔货款，<em>能分两次付吗？</em></h2><div class="bar"><div class="paperCard">05.20　 /　 首笔付款<strong>60 万</strong></div><div class="paperCard">06.06　 /　 结清余款<strong>8 万</strong></div></div><p>协商方案　·　需先确认客户回款日与工厂付款条件</p></section><section data-layout-allow-occlusion id="end"><div class="mid"><div class="brand"></div><h1>哪天缺钱，<em>提前看清。</em></h1><div class="cta"><b>预约演示　→</b>　 sailcrm.cn</div></div></section>%%%
up('#start .tag',.15);pop('#start .cash',.42);up('#start h2',3.6);up('#start .ledger',1.4)
all('.ledger .line').forEach((e,i)=>up(e,[1.95,4.24,5.14][i]))
txt('#start h2','还差 8 万元。',7.7);pulse('#start h2',7.85);pop('#comment',9.05);txt('#comment','30 万尾款，哪天能到账？',13.62)
reveal('#chart',15.14,'up');up('#chart h2,#range',15.5);click(1390,243,18.5);up('#foot',17.25);pop('#v0',16.4)
;[23.2,37.52,51.45,62.37].forEach((a,i)=>{let e=$('#p'+(i+1)),l=e.getTotalLength();tl.fromTo(e,{strokeDasharray:l,strokeDashoffset:l},{strokeDashoffset:0,duration:i===3?3.2:2,ease:'power1.inOut'},a);pop('#v'+(i+1),a+(i===3?1.3:1.88))})
pop('#v5',65.5)
;[[22.35,'05.10　 /　 应收尾款　＋18 万元'],[26.05,'42 ＋ 18 ＝ 60 万元'],[29.1,'05.20　 /　 两笔采购款到期'],[36.3,'60 − 68 ＝ −8 万元'],[48.94,'06.05　 /　 客户预计支付 30 万元'],[53.8,'−8 ＋ 30 ＝ 22 万元'],[56.9,'5 月 20 日至 6 月 5 日　资金缺口持续 16 天'],[62.1,'07.04　＋25 万元　　 07.24　−35 万元'],[66.1,'22 ＋ 25 − 35 ＝ 12 万元']].forEach(([a,v])=>{txt('#foot',v,a);tl.fromTo('#foot',{x:38},{x:0,duration:.36,immediateRender:false},a)})
up('#bill',29.45);all('#bill .line').forEach((e,i)=>up(e,[31.65,33.55,35.95][i]));off('#bill',37.55)
reveal('#gap',41.83,'split');pop('#gap b',42.1);up('#gap h2:last-child',44);tl.to('#gap',{yPercent:-101,duration:.65,ease:'power3.inOut'},46.75)
;[48.75,61.83].forEach((a,i)=>{let bs=all('#range b');click(1550+i*166,244,a);tl.to(bs[i],{backgroundColor:'white',color:'#112f51',duration:.22},a).to(bs[i+1],{backgroundColor:'#1164e9',color:'white',duration:.22},a)})
reveal('#plan',68.77,'up');up('#plan h2',69);up(all('#plan .paperCard')[0],70.59);up(all('#plan .paperCard')[1],72.67);up('#plan p',74.23)

reveal('#end',t[11],'iris');up('#end .brand,#end h1',t[11]+.24);pop('.cta',t[11]+2.65);tl.to('#end .mid',{scale:1.035,duration:4},t[11]+.4)
