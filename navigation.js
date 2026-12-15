const mobileMenu=matchMedia('(max-width:900px)')
const overlay=document.getElementById('menu-outside')
const allPests=document.getElementById('all-pests')
const menuContent=panel.querySelector('.menu-contents')
const barBack=guide.querySelector('.back-guide')
const menuBackground=[...document.querySelectorAll('body>header,main>section,main>.photo,main>.offers,main>.actions,body>footer,.page')]
let variant='full',levels=0,oldY=0
document.body.dataset.nav=variant
function rememberLayer(level){
 try{
  history.pushState({...history.state,fdMenu:level},'')
  levels=level
 }catch(_){levels=0}
}
function forgetLayers(n){
 const delta=Math.min(n,levels)
 if(!delta)return
 levels-=delta
 try{history.go(-delta)}catch(_){levels=0}
}
function openPanel(fromHistory=false){
 if(!panel.hidden)return
 oldY=scrollY
 displayMenu(true)
 menuContent.scrollTop=0;panel.scrollTop=0;strip.scrollLeft=0
 if(!mobileMenu.matches)return
 panel.setAttribute('role','dialog')
 overlay.hidden=false
 menuBackground.forEach(el=>el.inert=true)
 if(!fromHistory)rememberLayer(1)
 panel.querySelector(variant==='full'?'.exit-top':'.back-page').focus({preventScroll:true})
}
function unmountGuide(returnFocus){
 if(!guide.open)return
 guide.close()
 panel.inert=false
 if(returnFocus&&!panel.hidden)allPests.focus({preventScroll:true})
}
function closePanel(fromHistory=false){
 if(panel.hidden&&!guide.open)return
 const wasMobile=panel.hasAttribute('role')
 unmountGuide(false)
 displayMenu(false)
 overlay.hidden=true
 panel.removeAttribute('role')
 menuBackground.forEach(el=>el.inert=false)
 if(!fromHistory)forgetLayers(2)
 if(wasMobile){
  if(mobileMenu.matches)burger.focus({preventScroll:true})
  if(Math.abs(scrollY-oldY)>1)scrollTo({top:oldY,behavior:'instant'})
 }
}
function toggleMenu(on){if(on)openPanel();else closePanel()}
function showGuide(fromHistory=false){
 if(guide.open)return
 if(!mobileMenu.matches){
  displayMenu(false)
  guide.showModal()
  guide.querySelector('.close').focus()
 }else{
  if(panel.hidden)openPanel(fromHistory)
  panel.inert=true
  guide.show()
  if(!fromHistory)rememberLayer(2)
  barBack.focus({preventScroll:true})
 }
 guide.scrollTop=0
}
function backOne(){
 if(guide.open){
  unmountGuide(true)
  forgetLayers(1)
 }else closePanel()
}
window.addEventListener('popstate',e=>{
 if(!mobileMenu.matches)return
 const depth=e.state?.fdMenu||0
 levels=depth
 if(!depth)closePanel(true)
 else if(depth===1){unmountGuide(true);openPanel(true)}
 else if(depth===2)showGuide(true)
})
if('scrollRestoration' in history)history.scrollRestoration='manual'
document.querySelectorAll('[data-exit],.guide-end,#menu-outside').forEach(btn=>btn.addEventListener('click',()=>closePanel()))
allPests.onclick=()=>showGuide()
barBack.onclick=backOne
guide.querySelector('.close').onclick=backOne
guide.addEventListener('click',e=>{if(e.target===guide&&!mobileMenu.matches)backOne()})
function menuLink(e){
 const a=e.target.closest('a')
 if(!a)return
 const local=a.getAttribute('href')
 if(local.startsWith('#')||local==='https://ecobarrier.ru/cockroaches'){
  e.preventDefault()
  const dest=document.querySelector(local.startsWith('#')?local:'#top')
  closePanel()
  if(!dest)return
  if(dest.tagName==='DETAILS')dest.open=true
  dest.scrollIntoView({block:'start'})
 }else closePanel()
}
panel.addEventListener('click',menuLink)
guide.addEventListener('click',menuLink)
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&(guide.open||!panel.hidden)){
  e.preventDefault();backOne()
 }
})
function enableSwipe(container){
 let start
 container.addEventListener('touchstart',e=>{
  if(e.touches.length!==1||e.target.closest('.pest-strip,input,select')){start=null;return}
  const t=e.touches[0]
  start=[t.clientX,t.clientY]
 },{passive:true})
 container.addEventListener('touchcancel',()=>start=null,{passive:true})
 container.addEventListener('touchmove',e=>{
  if(!start||!e.cancelable||e.touches.length!==1)return
  const dx=e.touches[0].clientX-start[0],dy=e.touches[0].clientY-start[1]
  if(dx>8&&dx>Math.abs(dy)*1.6)e.preventDefault()
 },{passive:false})
 container.addEventListener('touchend',e=>{
  if(!start||!mobileMenu.matches||e.touches.length)return
  const t=e.changedTouches[0],dx=t.clientX-start[0],dy=t.clientY-start[1]
  start=null
  if(dx>Math.max(54,innerWidth*.16)&&dx>Math.abs(dy)*1.6)backOne()
 },{passive:true})
}
enableSwipe(panel);enableSwipe(guide)
mobileMenu.addEventListener('change',()=>{
 if(!panel.hidden&&mobileMenu.matches===panel.hasAttribute('role'))return
 closePanel()
})
window.addEventListener('message',event=>{
 if(event.source!==parent||event.data?.type!=='menu-demo')return
 const {mode,resize}=event.data
 if(modal.open)modal.close()
 if(mode==='desktop'||resize){closePanel();variant='full';document.body.dataset.nav=variant;return}
 if(!['full','side'].includes(mode))return
 variant=mode;document.body.dataset.nav=variant
 requestAnimationFrame(()=>{
  if(!mobileMenu.matches)return
  if(guide.open)backOne()
  if(panel.hidden)openPanel()
  else{
   panel.querySelector(variant==='full'?'.exit-top':'.back-page').focus({preventScroll:true})
   menuContent.scrollTop=0
  }
 })
})
