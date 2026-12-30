const all=s=>[...document.querySelectorAll(s)]
const restart=(el,cls)=>{el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
if(moduleId==='ai'){
 const relay=$('.relay'), btn=$('#handoff')
 relay.classList.add('passing')
 btn.onclick=()=>{const known=relay.classList.toggle('taken');btn.textContent=known?'请客户发标志设计稿，核实印刷费。↩':'接手对话，查看建议 →'}
 $('#replayRelay').onclick=()=>{if(relay.classList.contains('taken'))btn.click();restart(relay,'passing')}
}
if(moduleId==='customers'){
 const data=[['WhatsApp','Mark','¿Me envías el catálogo nuevo?','能发一下最新的产品目录吗？','目录.pdf','#0b8b65'],['阿里国际站','Amy','When can you ship samples?','样品什么时候可以寄出？','样品交期','#d56721'],['Facebook','Lucas','Does it come in blue?','有蓝色款吗？','产品颜色','#185fe3'],['LinkedIn','Isabel','Can we meet on Friday?','周五可以视频沟通吗？','会议邀请','#186493']]
 const read=new Set()
 data.forEach(([channel,name,text,translation,subject,color],i)=>{
 const b=document.createElement('button')
 b.style.setProperty('--ch',color)
 b.innerHTML='<i>'+channel[0]+'</i><span>'+channel+'<small>'+subject+'</small></span>'
 b.onclick=()=>{
 read.add(i);b.classList.add('seen');$('#count').textContent=(4-read.size)+' 条未读'
 all('#channels button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 $('#thread').innerHTML='<div class="between"><b>'+name+'</b><small>09:0'+i+'</small></div><div class="msg">'+text+'</div><small>中文译文</small><p>'+translation+'</p><span>来源　'+channel+'</span>'
 }
 $('#channels').append(b)
 });$('#channels button').click()
}
if(moduleId==='marketing'){
 const answers=all('.answers button')
 answers.forEach((b,i)=>b.onclick=()=>{
 answers.forEach(x=>x.setAttribute('aria-pressed',b===x))
 $('#advice').innerHTML=i?'<b>先对齐条件，再谈价格</b><p>Does the other offer include the same materials, packaging and delivery schedule?</p>':'<b>过早让价 · 少收 $1,000</b><p>以一万美元的订单为例，直接打九折就少收一千美元。试试先问清对方的报价条件。</p>'
 restart($('#advice'),'appear')
 })
}
if(moduleId==='quotation'){
 const qty=$('#qty'),sum=$('#sum')
 const update=()=>{
 sum.textContent=qty.validity.valid?(qty.value*4.8).toLocaleString('en-US',{style:'currency',currency:'USD'}):'请输入有效数量'
 all('#lots button').forEach(b=>b.setAttribute('aria-pressed',qty.value===b.textContent.replace(',','')))
 restart(sum,'roll')
 }
 all('#lots button').forEach(b=>b.onclick=()=>{qty.value=b.textContent.replace(',','');update()})
 qty.oninput=update;update()
}
if(moduleId==='delivery'){
 const dates=all('.dates button')
 dates.forEach((b,i)=>b.onclick=()=>{
 dates.forEach(x=>x.setAttribute('aria-pressed',x===b))
 $('.runway').style.setProperty('--pos',i*20+10+'%')
 $('.manifest').style.setProperty('--risk',i<2?'#017858':'#b54214')
 $('#result').textContent=i>2?'晚了 '+(i-2)+' 天，需提前验货或联系客户商量改证。':i===2?'当天即截止，请核实能否赶上船期。':'提前 '+(2-i)+' 天验货，仍需确认订舱和截关时间。'
 });dates[4].click()
}
if(moduleId==='insights'){
 const money=n=>'$'+n.toLocaleString('en-US')
 ;[['北岸家居',48000,[32000,16000]],['客户 B',20000,[20000]],['客户 C',12000,[7500,4500]]].forEach(([name,value,orders],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<span class="between">'+name+'<b>'+money(value)+'</b></span><i style="width:'+value/480+'%"></i>'
 b.onclick=()=>{
 all('#bars button').forEach(x=>x.setAttribute('aria-pressed',x===b))
 $('.ring').style.setProperty('--share',value/800+'%')
 $('#percent').textContent=value/800+'%'
 $('.ledger').innerHTML='<small>应收明细</small><h3>'+name+'</h3>'+orders.map((n,j)=>'<div class="between">订单 '+String.fromCharCode(65+j)+'<b>'+money(n)+'</b></div>').join('')+'<p>合计 '+money(value)+'</p>'
 restart($('.ledger'),'appear')
 }
 $('#bars').append(b)
 });$('#bars button').click()
}
if(moduleId==='collaboration'){
 let updated=false
 $('#swap').onclick=()=>{updated=!updated;$('#edition').textContent=updated?'02':'01';$('#price').textContent=updated?'$369':'$399';$('#swap').textContent=updated?'恢复第一版 ↺':'替换为新版画册 ↻';$('.book').classList.toggle('new',updated);restart($('.book'),'flip')}
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('entered');observer.unobserve(e.target)}}),{threshold:.1})
all('.workflow article').forEach(el=>observer.observe(el))
