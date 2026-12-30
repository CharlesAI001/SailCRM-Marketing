const w=$('#widget'),img=(n,cl='face')=>'<img class="'+cl+'" alt="" src="../../public/images/product/'+n+'.jpg">',money=n=>'$'+n.toLocaleString('en-US'),row=(a,b)=>'<div class="between line"><span>'+a+'</span><b>'+b+'</b></div>',buyer=img('avatar-buyer')
let stage=0
function paint(){
 const action=(s,fn)=>{const b=document.createElement('button');b.className='act';b.textContent=s;b.onclick=fn||(()=>{stage=1-stage;paint()});w.append(b)}
 if(moduleId==='ai'){
 w.innerHTML='<div class="row">'+buyer+'<b>Mark Wilson</b><small>02:04 AM</small></div>'+(stage?'<h3>夜间交接简报</h3>'+row('规格与数量','500 mL × 2,000')+row('定制','印公司标志')+row('目的港','美国长滩港')+'<p>下一步　索取标志设计稿，确认印刷费用。</p>':'<div class="bubble">How much for this tumbler?</div><div class="bubble me">Hi Mark, do you mean the 500 mL one?</div><div class="bubble">Yes. 2,000 pcs with our logo.</div>')
 action(stage?'← 回看客户消息':'查看次日交接简报 →')
 }else if(moduleId==='customers'){
 const channels=['WhatsApp','阿里国际站','Facebook','LinkedIn'],texts=[['¿Me envías el catálogo nuevo?','能发一下最新的产品目录吗？'],['When can you ship samples?','样品什么时候可以寄出？'],['Does it come in blue?','有蓝色款吗？'],['Can we meet on Friday?','周五可以视频沟通吗？']]
 w.innerHTML='<div class="between"><h3>统一收件箱</h3><small>09:00</small></div><div class="sources"></div><div class="row">'+buyer+channels[stage]+'</div><div class="bubble">'+texts[stage][0]+'</div><p>译文　'+texts[stage][1]+'</p>'
 channels.forEach((s,i)=>{let b=document.createElement('button');b.setAttribute('aria-pressed',stage===i);b.textContent=s;b.onclick=()=>{stage=i;paint()};$('.sources').append(b)})
 }else if(moduleId==='marketing'){
 w.innerHTML='<div class="row">'+buyer+'<b>采购商 · Mark</b></div><div class="bubble">别家便宜 10%，你能跟这个价吗？</div>'+(stage?'<small>建议回复 · 发送前请核对</small><div class="bubble me">Does the other offer include the same materials, packaging and delivery schedule?</div>':'<small>内部建议 · 仅自己可见</small><h3>先核对规格，再谈价格</h3><p>请客户确认材质、包装和交期是否相同。条件一致后，再讨论阶梯报价。</p>')
 action(stage?'← 返回谈判建议':'查看英文回复 →')
 }else if(moduleId==='quotation'){
 w.innerHTML='<div class="between"><h3>QUOTATION</h3><small>QT-026</small></div><div class="row goods">'+img('tumbler','productpic')+'<div><b>BT-01 · 500 mL</b><p>激光刻标　$4.80 / 件</p></div></div><label class="between">数量<input type="number" value="2000" min="1" max="999999" step="1" id="qty"></label>'+row('货值合计','<output id="sum">$9,600.00</output>')
 $('#qty').oninput=e=>{$('#sum').textContent=e.target.value&&e.target.validity.valid?(+e.target.value*4.8).toLocaleString('en-US',{style:'currency',currency:'USD'}):'请输入有效数量'}
 }else if(moduleId==='delivery'){
 w.innerHTML='<div class="between"><h3>装船时间核对</h3><small>SO-026</small></div>'+row('信用证最迟装船','5 月 18 日')+'<label class="between line">工厂验货日<select id="date"><option>5 月 20 日</option><option>5 月 16 日</option><option>5 月 18 日</option></select></label><div class="bubble" id="result" role="status"></div>'
 const recalc=()=>{$('#result').textContent=['晚了 2 天，请联系工厂调整排期或与客户商量改证。','提前 2 天验货，仍需确认订舱、运输与截关时间。','验货当天就是截止日，请尽快核实能否装船。'][$('#date').selectedIndex]}
 $('#date').onchange=recalc;recalc()
 }else if(moduleId==='insights'){
 w.innerHTML='<div class="between"><h3>'+(stage?'北岸家居 · 两笔未收款':'逾期货款')+'</h3><b>'+money(stage?48000:80000)+'</b></div>'+(stage?row('订单 A　已收 $18,000','$32,000')+row('订单 B　未收余额','$16,000')+'<p>两笔余额占逾期总额的 60%。</p>':[['北岸家居',48000],['客户 B',20000],['客户 C',12000]].map(([k,n])=>row(k,money(n))+'<div class="barline" style="width:'+n/480+'%"></div>').join(''))
 action(stage?'← 返回逾期排名':'查看北岸家居订单 →')
 }else{
 w.innerHTML='<div class="between"><h3>户外电源画册</h3><small>第 '+(stage+1)+' 版</small></div><div class="row goods">'+img('powerstation','productpic')+'<div>户外电源<br><output>'+money(stage?369:399)+'</output></div></div>'+row('分享地址','/catalog/power')+'<p>客户重新打开同一链接即可查看当前版本。</p>'
 action(stage?'重新演示 ↻':'替换为新版画册 →')
 }
}
paint()
