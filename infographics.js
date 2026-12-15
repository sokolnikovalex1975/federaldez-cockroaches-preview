(()=>{
  const hoverMode=matchMedia('(any-hover:hover) and (min-width:901px)')
  for(const map of document.querySelectorAll('.fd-map')){
    const views=Array.from(map.querySelectorAll('.fd-views button'))
    for(const view of views){
      view.addEventListener('click',()=>{
        for(const btn of views){
          btn.setAttribute('aria-pressed',String(btn===view))
          document.getElementById(btn.getAttribute('aria-controls')).hidden=btn!==view
        }
      })
    }
    for(const scene of map.querySelectorAll('.fd-scene')){
      const pins=Array.from(scene.querySelectorAll('.fd-pin'))
      const labels=Array.from(scene.querySelectorAll('.fd-key button'))
      const quick=document.createElement('div')
      quick.className='fd-quick'
      quick.innerHTML='<button type="button" aria-label="Предыдущая зона">‹</button><span aria-live="polite"></span><button type="button" aria-label="Следующая зона">›</button>'
      scene.append(quick)
      let current=0,shown=-1
      const tip=document.createElement('span')
      tip.className='fd-tip'
      tip.setAttribute('aria-hidden','true')
      tip.hidden=true
      const canvas=scene.querySelector('.fd-canvas')
      canvas.append(tip)
      function paint(n,preview=false){
        const changed=n!==shown
        shown=n
        for(const group of [pins,labels])group.forEach((b,i)=>b.classList.toggle('fd-lit',i===n))
        quick.querySelector('span').textContent=pins[n].getAttribute('aria-label')
        tip.hidden=!preview
        if(!preview)return
        const pin=pins[n]
        tip.textContent=labels[n].lastChild.textContent
        const x=pin.offsetLeft, y=pin.offsetTop
        const left=Math.max(0,Math.min(canvas.clientWidth-tip.offsetWidth,x-tip.offsetWidth/2))
        const gap=pin.offsetHeight*.55+6
        const top=y>tip.offsetHeight+gap?y-gap-tip.offsetHeight:y+gap
        tip.style.left=left+'px'
        tip.style.top=top+'px'
        if(changed&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
          tip.getAnimations().forEach(a=>a.cancel())
          tip.animate([{opacity:0,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:145,easing:'ease-out'})
        }
      }
      function select(n){
        current=(n+pins.length)%pins.length
        pins.forEach((pin,i)=>{
          pin.setAttribute('aria-pressed',String(i===current))
          labels[i].setAttribute('aria-pressed',String(i===current))
        })
        paint(current)
      }
      quick.firstElementChild.onclick=()=>select(current-1)
      quick.lastElementChild.onclick=()=>select(current+1)
      for(const items of [pins,labels])items.forEach((btn,i)=>{
        btn.onpointerenter=e=>{
          if(hoverMode.matches&&e.pointerType==='mouse')paint(i,true)
        }
        btn.onpointerleave=e=>{if(e.pointerType==='mouse')paint(current)}
        btn.onfocus=()=>{if(btn.matches(':focus-visible')&&hoverMode.matches)paint(i,true)}
        btn.onblur=()=>paint(current)
        btn.onclick=e=>{
          select(i)
          if(hoverMode.matches&&(e.pointerType==='mouse'||e.detail===0))paint(i,true)
        }
        btn.onkeydown=e=>{
          if(e.key==='Escape'){paint(current);return}
          if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
          e.preventDefault()
          select(i+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1))
          items[current].focus({preventScroll:true})
        }
      })
      hoverMode.addEventListener('change',()=>paint(current))
      scene.addEventListener('mouseleave',()=>paint(current))
      select(0)
    }
  }
})()
