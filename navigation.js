const mobileMenu=matchMedia('(max-width:900px)')
const overlay=document.getElementById('menu-outside')
const allPests=document.getElementById('all-pests')
const menuContent=panel.querySelector('.menu-contents')
const barBack=guide.querySelector('.back-guide')
const mxBack=panel.querySelector('.mx-back')
const closeMenuButton=panel.querySelector('.exit-top')
const choices=[...panel.querySelectorAll('.mx-choice')]
const clearSearch=panel.querySelector('.mx-clear')
const menuBackground=[...document.querySelectorAll('body>header,main>section,main>.photo,main>.offers,main>.actions,body>footer,.page')]
let levels=0,oldY=0,branch=null,rootY=0,returnTo=burger
function rememberLayer(level,view=''){
 try{
  history.pushState({...history.state,fdMenu:level,fdView:view},'')
  levels=level
 }catch(_){levels=0}
}
function forgetLayers(n){
 const delta=Math.min(n,levels)
 if(!delta)return
 levels-=delta
 try{history.go(-delta)}catch(_){levels=0}
}
function resetBranch(focus=false){
 if(!branch)return
 const trigger=choices.find(el=>el.getAttribute('aria-controls')===branch.id)
 branch.hidden=true
 branch=null
 trigger.setAttribute('aria-expanded','false')
 panel.querySelector('.menu-name').hidden=false
 mxBack.hidden=true
 menuContent.hidden=false
 menuContent.scrollTop=rootY
 if(focus)trigger.focus({preventScroll:true})
}
function openPanel(fromHistory=false,trigger=burger){
 if(!panel.hidden)return
 returnTo=trigger
 oldY=scrollY
 displayMenu(true)
 menuContent.scrollTop=0;panel.scrollTop=0;strip.scrollLeft=0
 if(!mobileMenu.matches)return
 panel.setAttribute('role','dialog')
 overlay.hidden=false
 menuBackground.forEach(el=>el.inert=true)
 if(!fromHistory)rememberLayer(1)
 closeMenuButton.focus({preventScroll:true})
}
function selectBranch(id,fromHistory=false){
 if(!mobileMenu.matches)return
 const trigger=choices.find(el=>el.getAttribute('aria-controls')===id)
 if(!trigger)return
 if(panel.hidden)openPanel(fromHistory)
 resetBranch()
 rootY=menuContent.scrollTop
 menuContent.hidden=true
 branch=document.getElementById(id)
 trigger.setAttribute('aria-expanded','true')
 panel.querySelector('.menu-name').hidden=true
 mxBack.hidden=false
 branch.hidden=false
 branch.scrollTop=0
 if(!fromHistory)rememberLayer(2,id)
 mxBack.focus({preventScroll:true})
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
 resetBranch()
 displayMenu(false)
 clearSearch.hidden=true
 overlay.hidden=true
 panel.removeAttribute('role')
 menuBackground.forEach(el=>el.inert=false)
 if(!fromHistory)forgetLayers(2)
 if(wasMobile){
  if(mobileMenu.matches)returnTo.focus({preventScroll:true})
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
  if(!fromHistory)rememberLayer(2,'pests')
  barBack.focus({preventScroll:true})
 }
 guide.scrollTop=0
}
function backOne(){
 if(guide.open){
  unmountGuide(true)
  forgetLayers(1)
 }else if(branch){
  resetBranch(true)
  forgetLayers(1)
 }else closePanel()
}
window.addEventListener('popstate',e=>{
 if(!mobileMenu.matches)return
 const depth=e.state?.fdMenu||0
 levels=depth
 if(!depth)closePanel(true)
 else if(depth===1){unmountGuide(true);resetBranch(true);openPanel(true)}
 else if(depth===2){
  if(e.state.fdView==='pests')showGuide(true)
  else selectBranch(e.state.fdView,true)
 }
})
if('scrollRestoration' in history)history.scrollRestoration='manual'
document.querySelectorAll('[data-exit],#menu-outside').forEach(btn=>btn.addEventListener('click',()=>closePanel()))
choices.forEach(el=>el.onclick=()=>selectBranch(el.getAttribute('aria-controls')))
allPests.onclick=()=>showGuide()
mxBack.onclick=barBack.onclick=backOne
guide.querySelector('.close').onclick=backOne
guide.addEventListener('click',e=>{if(e.target===guide&&!mobileMenu.matches)backOne()})
function menuLink(e){
 const a=e.target.closest('a')
 if(!a)return
 const local=a.getAttribute('href')
 if(local.startsWith('#')||local==='https://ecobarrier.ru/cockroaches'){
  e.preventDefault()
  const dest=document.querySelector(local.startsWith('#')?local:'#top')
  if(a.dataset.scene)dest?.querySelector('[aria-controls="fd-'+a.dataset.scene+'"]')?.click()
  closePanel()
  if(!dest)return
  if(dest.tagName==='DETAILS')dest.open=true
  dest.scrollIntoView({block:'start'})
 }else closePanel()
}
panel.addEventListener('click',menuLink)
guide.addEventListener('click',menuLink)
clearSearch.onclick=()=>{find.value='';filter();clearSearch.hidden=true;find.focus()}
find.addEventListener('input',()=>{
 clearSearch.hidden=!find.value
 if(mobileMenu.matches)menuContent.scrollTop=0
})
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&(guide.open||!panel.hidden)){
  e.preventDefault()
  if(e.target===find&&find.value){clearSearch.click();return}
  backOne()
 }
})
function enableSwipe(container){
 let start
 container.addEventListener('touchstart',e=>{
  if(e.touches.length!==1||e.target.closest('input,select')){start=null;return}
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
enableSwipe(panel);enableSwipe(guide);enableSwipe(overlay)
function menuSize(){
 if(!panel.hidden||guide.open)closePanel()
 find.placeholder=mobileMenu.matches?'Поиск услуг и вредителей':'Услуги, цены и документы'
 strip.tabIndex=mobileMenu.matches?-1:0
}
mobileMenu.addEventListener('change',menuSize)
menuSize()
// The footer is a second entry point to the same drawer and pest directory.
const footLinks=[...document.querySelectorAll('#contacts [data-open-menu]')]
const footToggles=[...document.querySelectorAll('#contacts .foot-toggle')]
function syncFoot(){
 for(const btn of footToggles){
  btn.setAttribute('aria-expanded','false')
  document.getElementById(btn.getAttribute('aria-controls')).hidden=mobileMenu.matches
 }
 for(const a of footLinks){
  if(mobileMenu.matches||a.dataset.openMenu==='pests')a.setAttribute('aria-haspopup','dialog')
  else a.removeAttribute('aria-haspopup')
 }
}
syncFoot()
mobileMenu.addEventListener('change',syncFoot)
for(const a of footLinks)a.addEventListener('click',event=>{
 if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
 const id=a.dataset.openMenu
 if(!mobileMenu.matches&&id!=='pests')return
 event.preventDefault()
 event.stopPropagation()
 if(mobileMenu.matches)openPanel(false,a)
 if(id==='pests')showGuide()
 else selectBranch(id)
})
for(const btn of footToggles)btn.addEventListener('click',()=>{
 const expand=btn.getAttribute('aria-expanded')!=='true'
 for(const item of footToggles){
  const open=expand&&item===btn
  document.getElementById(item.getAttribute('aria-controls')).hidden=!open
  item.setAttribute('aria-expanded',String(open))
 }
 if(expand)btn.scrollIntoView({block:'start'})
})
// Never hide contacts in response to a scroll direction. Reserve the same
// bottom space even when editing, so closing the keyboard cannot move content.
function refreshDock(){
 const active=document.activeElement
 const editing=mobileMenu.matches&&!!active?.matches('input:not([type=hidden]),textarea,select,[contenteditable=true]')
 document.body.classList.toggle('text-entry',editing)
}
document.addEventListener('focusin',refreshDock)
document.addEventListener('focusout',()=>requestAnimationFrame(refreshDock))
mobileMenu.addEventListener('change',refreshDock)
window.addEventListener('message',event=>{
 if(event.source!==parent||event.data?.type!=='menu-demo')return
 if(modal.open)modal.close()
 if(event.data.mode!=='side'){closePanel();return}
 requestAnimationFrame(()=>{
  if(!mobileMenu.matches)return
  if(guide.open||branch)backOne()
  if(panel.hidden)openPanel()
  else{
   clearSearch.hidden=true;find.value='';filter()
   closeMenuButton.focus({preventScroll:true})
   menuContent.scrollTop=0
  }
 })
})
