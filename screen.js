const glyph={pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',down:'M5 9l7 7 7-7',arrow:'M3 12h18m-7-7 7 7-7 7',menu:'M3 5h18M3 12h18M3 19h18',home:'M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9',biz:'M2 21h20M4 21V3h11v18M15 10h5v11M8 7h.5M11 7h.5M8 11h.5M11 11h.5M8 15h.5M11 15h.5',calendar:'M6 4h12q3 0 3 3v11q0 3-3 3H6q-3 0-3-3V7q0-3 3-3M8 2v5M16 2v5M3 9h18|M8 15l3 3 5-6',shield:'M12 2l9 4v5q0 7-9 11-9-4-9-11V6z|M8 12l3 3 5-6',check:'M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 5 5|M7 11l3 3 5-6'}
document.querySelectorAll('i').forEach(i=>i.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24">'+glyph[i.dataset.i].split('|').map(d=>'<path d="'+d+'"/>').join('')+'</svg>')
const modal=document.querySelector('dialog'),box=document.querySelector('#body')
const row=(k,t)=>'<button class="line" data-id="'+k+'">'+t+' <span>→</span></button>'
const contact='<a class="line" href="tel:+74951048718">+7 (495) 104-87-18</a><a class="line" href="mailto:info@ecobarrier.ru">info@ecobarrier.ru</a>'+document.querySelector('.social').innerHTML.replaceAll('<img','<img width="34" style="margin:18px 14px 0 0"')
const screens={
frolov:['Валентин Семёнович Фролов','<p>Старший мастер-дезинфектор. Покажет, как подготовить квартиру и где искать пути проникновения тараканов.</p><small>Иллюстративный образ для макета, не карточка сотрудника.</small>'+row('home','Обсудить обработку дома')],
sergeev:['Анатолий Сергеев','<p>Мастер-дезинфектор. Поможет спланировать обработку с учётом поставок и графика смен.</p><small>Иллюстративный образ для макета, не карточка сотрудника.</small>'+row('biz','Обсудить выезд на предприятие')],
region:['Москва и область','<p>Цены указаны для Москвы. Для выезда в область сообщите населённый пункт, чтобы уточнить стоимость и время в пути.</p>'+row('contact','Уточнить условия выезда')],

about:['Служба ФЕДЕРАЛДЕЗ','<p>Работаем с 1998 года. Помогаем частным клиентам и организациям в Москве и Московской области.</p><p>Для квартир и домов проводим разовую обработку. Для бизнеса также предлагаем регулярные осмотры и контроль вредителей.</p>'+row('services','Выбрать услугу')+row('contact','Контакты')],
quality:['Контроль качества','<p>Перед обработкой специалист проверяет места скопления тараканов и возможные пути их проникновения. После работ объясняет, когда можно вернуться и как оценить результат.</p>'+row('warranty','Условия гарантии')],
contact:['Контакты','<p>Москва и Московская область<br>Принимаем заявки круглосуточно.</p>'+contact+'<small>Телефон, почта и мессенджеры открывают реальные контакты службы.</small>']}
function show(k){
if(['prices','warranty','contact'].includes(k)){if(modal.open)modal.close();toggleMenu(false);document.getElementById(k==='contact'?'contacts':k).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return}
if(k==='services'&&modal.open)modal.close()
if(k==='services'||k==='menu'){toggleMenu(panel.hidden);return}
toggleMenu(false)
 if(k==='home'||k==='biz'){
 const biz=k==='biz'
 box.innerHTML='<h2 id="modal-title">'+(biz?'Расчёт для бизнеса':'Обработка для дома')+'</h2><form><label>Тип помещения<select required><option value="">Выберите объект</option></select></label><div class="context"></div><label>Номер телефона<input type="tel" required autocomplete="off" placeholder="+7 (___) ___-__-__"></label><small role="status">Демонстрация. Используйте тестовый номер. Данные не отправляются.</small><button class="submit">Заказать звонок</button></form>'
 setupForm(box.querySelector('form'),k)
 }else if(k==='done'){modal.close();return}else box.innerHTML='<h2>'+screens[k][0]+'</h2>'+screens[k][1]
 if(!modal.open)modal.showModal();modal.scrollTop=0;modal.querySelector('.close').focus()
}
document.addEventListener('click',e=>{const el=e.target.closest('[data-id]');if(el)show(el.dataset.id);if(e.target.closest('dialog:not(#pest-guide) .close')||e.target===modal)modal.close()})
const panel=document.querySelector('aside'),find=document.querySelector('#find'),matches=document.querySelector('#matches'),burger=document.querySelector('.burger')
function displayMenu(on){
 panel.hidden=!on;document.body.classList.toggle('opened',on)
 document.querySelectorAll('[data-id=menu],[data-id=services]').forEach(el=>el.setAttribute('aria-expanded',on))
 burger.setAttribute('aria-label',on?'Закрыть меню':'Меню')
 if(!on){find.value='';filter()}
}
const link=(label,p)=>'<a href="https://ecobarrier.ru/'+p+'" target="_blank" rel="noopener">'+label+'</a>'
const menuA=[['Пест-контроль','pest-control'],['Дезинсекция','dezinsektsiya'],['Дератизация','deratizatsiya'],['Дезинфекция помещений','dezinfektsiya'],['Дезинфекция вентиляции','dezinfekziya-ventilyacii'],['Документы для СЭС','jurcenter']]
const menuB=[['Тараканы','cockroaches'],['Клопы','dezinsektsiya/unichtozhenie-klopov'],['Мыши','unichtozhenie-myshej'],['Крысы','borba-s-krysami'],['Клещи на участке','kleschi'],['Плесень и грибок','mould'],['Удаление запахов','dezodoratsiya']]
document.querySelector('#business').innerHTML=menuA.map(a=>link(...a)).join('')
document.querySelector('#house').innerHTML=menuB.slice(0,2).map(a=>link(...a)).join('')+'<div>'+link(...menuB[2])+' · '+link(...menuB[3])+'</div>'+menuB.slice(4).map(a=>link(...a)).join('')
const norm=s=>s.toLowerCase().replaceAll('ё','е').trim()
const words=s=>norm(s).split(/[^а-я0-9a-z]+/).filter(t=>t.length>1).map(w=>w.length>4?w.replace(/(ами|ями|ов|ам|ах|ям|ей|ые|ая|ий|ом|ы|и|у|а|е|я)$/,''):w)
function filter(){
 const q=norm(find.value),result=new Map()
 document.querySelector('.baseMenu').hidden=!!q
 if(!q){matches.innerHTML='';return}
 function add(url,label,scene=''){if(!result.has(url))result.set(url,{label,scene})}
 const pest=/таракан|прусак|таракань|таракаш/.test(q)
 const price=/(^|[^а-я])цен|стоим|стоит|прайс|расч[её]т|сколько/.test(q)
 const general=/травл|травк|потрав|травить|вытрав|морить|вывест|уничтож/.test(q)
 const dir=[...menuA,...menuB,...Object.entries(paths).map(([k,p])=>[k,p.slice(1)])]
 const terms=words(q).filter(x=>!/^(уничтож|цен|стои|потрав|травл|травк|обработ|избав|вывест|как|скольк|служб|москв|для|от|на|из|по)/.test(x))
 const hits=dir.map(([k,p])=>[k,p,terms.filter(w=>words(k).some(v=>v.startsWith(w)||w.startsWith(v))).length]).filter(a=>a[2]>0).sort((a,b)=>b[2]-a[2])
 const food=/пищев|производств|фабрик|завод|цех|хассп|haccp|пекарн/.test(q)
 const chef=/кафе|рестора|кухн[яиьюе]|общепит|столов|доставк|dark kitchen|дарк/.test(q)
 const stock=/склад|магазин|супермаркет|хранен/.test(q)
 const home=/квартир|частн|(^|[^а-я])дом[аеу]?($|[^а-я])|коттедж|стояк|сосед/.test(q)
 const biz=food||stock||/бизнес|компани|организац|юрлиц|офис|предприяти|кафе|рестора|общепит|столов|доставк|dark kitchen|дарк/.test(q)
 if(price&&(pest||!hits.length||home||biz))add(biz?'#business-prices':home?'#home-prices':'#prices','Цены на уничтожение тараканов')
 if(/лиценз|документ|сертифик|реквизит|акт\b/.test(q))add('#documents','Лицензия и документы')
 if(/гарант|повтор/.test(q))add('#warranty','Гарантия и повторный выезд')
 if(/барьер/.test(q))add('#barrier','Барьерная защита и стоимость')
 if(/профилакт|сосед/.test(q))add('#prevention','Профилактика и защита от соседей')
 if(/телефон|контакт|почт/.test(q))add('#contacts','Контакты службы')
 if(/подготов|уборк|проветр|вернут/.test(q))add('#process','Подготовка, обработка и уборка')
 if(biz||chef&&!home){
  if(chef)add('#for-business','Рестораны, столовые и кухни доставки','chef')
  else if(stock)add('#for-business','Магазины и склады','storage')
  else if(food)add('#for-business','Пищевое производство','plant')
  else add('#for-business','Обработка для бизнеса')
 }
 if(home||chef&&!biz)add('#for-home','Обработка квартиры и дома',/стояк|сосед/.test(q)?'risers':/квартир|кухн/.test(q)?'home-kitchen':'country')
 if(/дача|участ/.test(q))add('https://ecobarrier.ru/dlya-kottedzhei','Для дома и участка')
 if(pest||general&&!hits.length){
  add('#top','Уничтожение тараканов в Москве и области')
  if(!price)add('#prices','Цены на обработку от тараканов')
  add('https://ecobarrier.ru/cockroaches/tuman','Обработка тараканов туманом')
 }
 if(!pest)for(const [label,path] of hits)add('https://ecobarrier.ru/'+path,label)
 matches.innerHTML=[...result].map(([url,{label,scene}])=>'<a href="'+url+'"'+(scene?' data-scene="'+scene+'"':'')+(url.startsWith('#')?'':' target="_blank" rel="noopener"')+'>'+label+'</a>').join('')||'<p>Ничего не нашли. Введите название услуги, вредителя или помещения.</p>'
}
find.oninput=filter

document.addEventListener('click',e=>{if(!mobileMenu.matches&&!e.target.closest('aside,header,.pest-nav'))toggleMenu(false)})
document.querySelectorAll('.social a').forEach(a=>{let copy=a.cloneNode(true);copy.append(a.querySelector('img').alt);document.querySelector('.dock').append(copy)})
