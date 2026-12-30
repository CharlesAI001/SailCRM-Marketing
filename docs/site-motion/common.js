;(()=>{
 const menu=document.querySelector('.navmenu')
 document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.open=false})
 document.querySelectorAll('nav a').forEach(a=>{if(a.href===location.href.split('#')[0])a.setAttribute('aria-current','true')})
})()
