const flatNames=['Однокомнатная квартира','Двухкомнатная квартира','Трёхкомнатная квартира','Квартира от четырёх комнат','Частный дом']
const businessNames=['Кафе или ресторан','Магазин','Склад','Офис','Производство','Другое помещение']
const pricesByRoom=Array.from(document.querySelectorAll('#home-prices dd'),item=>item.textContent)
function setupForm(form,group){
 const sel=form.querySelector('select'),tel=form.querySelector('[type=tel]'),context=form.querySelector('.context'),status=form.querySelector('[role=status]'),note=status.textContent
 for(const [kind,items] of [['biz',businessNames],['home',flatNames]]){
  if(kind!==group)continue
  const opt=document.createElement('optgroup')
  opt.label=kind==='biz'?'Для бизнеса':'Для дома'
  for(const name of items)opt.append(new Option(name,name))
  sel.append(opt)
 }
 const areaField=(name,label)=>'<label>'+label+'<input type="number" name="'+name+'" inputmode="decimal" min="0.1" step="any" placeholder="м²"></label>'
 function update(){
  const value=sel.value,idx=flatNames.indexOf(value),cafe=value===businessNames[0]
  if(!value){context.innerHTML='';return}
  const hint=idx>=0?(idx===3?"Стоимость рассчитаем по площади и числу помещений.":"<b>"+pricesByRoom[idx]+"</b> Уточним объём работ и стоимость выезда."):(cafe?"Для кафе до 100 м² обслуживание от 3 300 ₽/мес. Уточним площадь кухни и график смен.":"Разово от 3 400 ₽ до 50 м². Обслуживание непищевых объектов до 100 м² от 2 500 ₽/мес.")
  context.innerHTML='<p aria-live="polite">'+hint+'</p>'+(idx>=0&&idx<3?'':'<div class="areas">'+areaField('total','Общая площадь')+(cafe?areaField('kitchen','Площадь кухни'):'')+'</div>')+(cafe?'<label>Перерыв между сменами<input name="hours" placeholder="Например, с 23:00 до 07:00"></label>':'')
  if(cafe){
   let check=()=>{let k=form.elements.kitchen,t=form.elements.total;k.setCustomValidity(k.value&&t.value&&Number(k.value)>Number(t.value)?'Площадь кухни не может быть больше общей площади':'')}
   context.oninput=check
  }else context.oninput=null
 }
 if(group)sel.addEventListener('change',update)
 form.addEventListener('input',()=>{tel.setCustomValidity('');status.textContent=note})
 form.onsubmit=e=>{
  e.preventDefault()
  if(!/^[78]\d{10}$/.test(tel.value.replace(/\D/g,''))||/[^\d+()\s-]/.test(tel.value)){tel.setCustomValidity('Введите номер из 11 цифр, начиная с 7 или 8');tel.reportValidity();return}
  const title=sel.value,idx=flatNames.indexOf(title),summary=title+(idx>=0&&idx!==3?' · '+pricesByRoom[idx]:'')+'. Это превью. Заявка не отправлена.'
  form.reset();if(group)update()
  if(group){box.innerHTML='<h2>Форма заполнена</h2><p role="status">'+summary+'</p><button class="submit" data-id="done">Вернуться на страницу</button>';box.querySelector('button').focus()}
  else status.textContent=summary
 }
}
setupForm(document.querySelector('#request'))
document.querySelectorAll('a[target="_blank"]').forEach(a=>a.rel='noopener noreferrer')
document.querySelectorAll('a[href="https://ecobarrier.ru/cockroaches"]').forEach(a=>{a.onclick=e=>{e.preventDefault();toggleMenu(false);scrollTo(0,0)}})
modal.setAttribute('aria-label','Информация и заявка')
document.querySelector('.logo').style.cursor='pointer'
document.querySelector('.logo').onclick=()=>{toggleMenu(false);scrollTo(0,0)}
const compact=matchMedia('(max-width:680px)')
function condense(){
 document.querySelectorAll('.extraObjects').forEach((list,i)=>{
   const details=list.closest('details')||list.nextElementSibling
   const summary=details.querySelector('summary')
   if(!summary.dataset.full)summary.dataset.full=summary.textContent
   if(compact.matches){
     summary.textContent=i?'Какие зоны нужно обработать?':'Что проверим и как часто?'
     if(list.parentElement!==details)summary.after(list)
   }else{
     summary.textContent=summary.dataset.full
     if(list.parentElement===details)details.before(list)
   }
 })
}
compact.onchange=condense;condense()
document.querySelectorAll('.page details').forEach(el=>el.addEventListener('toggle',()=>{if(el.open&&compact.matches){for(let sib of el.parentElement.children)if(sib!==el&&sib.tagName==='DETAILS'&&sib.open)sib.open=false}}))
const guide=document.getElementById('pest-guide'),strip=document.querySelector('.pest-strip')
const currentMonth=Number(new Intl.DateTimeFormat('en-US',{timeZone:'Europe/Moscow',month:'numeric'}).format(new Date()))
if(currentMonth>=4 && currentMonth<=9){
 const warm=['tarakan','klesch','komar','osa','klop','muravey','krot','koroed']
 strip.replaceChildren(...warm.map(id=>guide.querySelector('[data-pest="'+id+'"]').cloneNode(true)))
}
strip.addEventListener('keydown',event=>{
 const delta={ArrowLeft:-1,ArrowRight:1}[event.key]
 if(!delta)return
 event.preventDefault()
 const list=Array.from(strip.children)
 const index=list.indexOf(document.activeElement)
 list[Math.max(0,Math.min(list.length-1,index+delta))].focus()
})
