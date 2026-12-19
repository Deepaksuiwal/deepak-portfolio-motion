const menu=document.querySelector('header button'),nav=document.querySelector('nav')
function toggle(open){
 menu.setAttribute('aria-expanded',open)
 menu.textContent=open?'Close':'Menu'
 nav.classList.toggle('show',open)
}
menu.onclick=()=>toggle(!nav.classList.contains('show'))
nav.onclick=()=>toggle(false)
document.addEventListener('keydown',event=>{
 if(event.key==='Escape' && nav.classList.contains('show')){toggle(false);menu.focus()}
})
const dialog=document.querySelector('dialog')
if(dialog){
 const video=dialog.querySelector('video')
 document.querySelector('.play').onclick=()=>{
  dialog.showModal()
  video.play().catch(()=>{})
 }
 dialog.querySelector('.close').onclick=()=>{video.pause();dialog.close()}
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 dialog.onclose=()=>video.pause()
 const journey=document.querySelector('.journey'),line=document.querySelector('.line')
 function update(){
  const rect=journey.getBoundingClientRect()
  line.style.transform='scaleY('+Math.min(1,Math.max(0,(innerHeight-rect.top)/rect.height))+')'
 }
 addEventListener('scroll',update,{passive:true})
 new ResizeObserver(update).observe(journey)
 update()
}
