'use strict';
const assets=Object.fromEntries([...ids.filter(id=>!HEALERS[id]),...healerIds.map(healerArt),...[...new Set(healerIds.filter(id=>HEALERS[id].partner).map(coupleArt))].flatMap(id=>['Near'+id,'Kiss'+id]),...banterArt.filter(k=>k!=='CaradocReact'),'LeanRose','LeanLucilla','RoseLoop','LucillaLoop','JanusLoop','ArseniusLoop','AulusLoop','BellatrixLoop','ValdesLoop','VanessaLoop','VivienneLoop','VirsaviaLoop','GabrielLoop','GwendolynLoop','HelbertLoop','HestiaLoop','GramLoop','GiselleLoop','JosephineLoop','HippolytusLoop','AntoninLoop','ArmanLoop','AlexandriteLoop','AuroraLoop','AuroraPass','AlexandritePass',...ids.filter(x=>!['Rose','Lucilla','Janus','Arsenius','Aulus','Bellatrix','Valdes','Vanessa','Vivienne','Virsavia','Gabriel','Gwendolyn','Helbert','Hestia','Gram','Giselle','Josephine','Hippolytus','Antonin','Arman','Simona','Aurora','Alexandrite'].includes(x)).flatMap(x=>[x+'React',x+'Turn']),'SimonaMid','SimonaWatch',...maskArt,'OfficerL','OfficerR','Doctor','DoctorCast','Coat','PalmL','PalmR','GloveL','GloveR','Walk','book','ink','lookingglass','antidote','crest','hall','seal'].map(k=>[k,'art/'+({Aurora:'AuroraGate',AuroraPass:'Aurora'}[k]||k)+'.webp'+(['JanusHalf','JanusFold','JanusWait','JanusRoll'].includes(k)?'?v=portraits26':k==='AlexandriteLoop'?'?v=avery13':['KissLucilla','KissRose','HelbertLoop'].includes(k)?'?v=banter1':['NearLucilla','NearRose'].includes(k)?'?v=likeness1':k==='Lucilla'?'?v=healers2':'')]));
assets.Janus=assets.Doctor;
const glyphs={
 people:'M4 20a8 7 0 0116 0zM12 3a4 4 0 100 8 4 4 0 000-8zM3 3v18h18V3Z',
 renew:'M16 3H4Q2 3 2 5V19Q2 21 4 21H18Q20 21 20 19V12M6 8H11M6 12H8M10 17L11 13L20 4L23 7L14 16Z',
 heal:'M9 2h6v7h7v6h-7v7H9v-7H2V9h7z',
 book:'M12 6C8 3 4 3 1.8 4v15c3-1 6-1 10.2 1.6C16 18 19 18 22.2 19V4C19 3 16 3 12 6v14.6M5 8l3 1M5 12l3 1M19 8l-3 1m3 3-3 1',
 ledger:'M5 18V4a2 2 0 012-2h13v16H7a2 2 0 100 4h13M19 18v4M9 2v16m4-11h4m-4 4h3',
 sound:'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8M19 5q7 7 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5',
 cancel:'M5 5l14 14m0-14L5 19',
 check:'M3.3 12.6l5.5 5.2L20.9 5.9',
 shield:'M12 1.6c-3.1 2-6 2.5-9 3.2v6.5c0 5 4 8.5 9 11.1 5-2.6 9-6.1 9-11.1V4.8c-3-.7-5.9-1.2-9-3.2zM12 6l1.37 3.6L17 11l-3.63 1.4L12 16l-1.37-3.6L7 11l3.63-1.4z'
};
const $=s=>document.getElementById(s);
const svg=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+glyphs[k]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(x=>x.innerHTML=svg(x.dataset.icon));
const modal=$('modal'),stage=$('stage');
let scene,view='',quiet=false,locked=false,gameOver=false;
const now=()=>scene.cases[scene.at];
const visitor=()=>CAST[now().id];
const say=(t,cls='')=>{ $('message').textContent=t;$('message').className='quote '+cls };
const img=(k,cl='top-icon')=>'<img alt="" class="'+cl+'" src="'+assets[k]+'">';
const btn=(a,t,cl='primary')=>'<button class="'+cl+'" data-action="'+a+'">'+t+'</button>';
const actions=(...a)=>'<div class="dialog-buttons">'+a.join('')+'</div>';
const title=(t,eyebrow='')=>(eyebrow?'<div class="eyebrow">'+eyebrow+'</div>':'')+'<h2 id="modalTitle">'+t+'</h2>';
const closeBtn='<button class="close" aria-label="Закрыть" data-action="close">'+svg('cancel')+'</button>';
const escapeAllowed=()=>view!=='end';
function panel(k,html,wide=false,keep=false){
 putAwayGlass();
 const scroll=modal.scrollTop;
 if(view==='portrait'||view==='healer')Film.preview();
 view=k;modal.className=wide?'wide':'';
 modal.innerHTML=(escapeAllowed()?closeBtn:'')+html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=keep?scroll:0;
 if(!keep){let heading=$('modalTitle');heading.tabIndex=-1;heading.focus({preventScroll:true})}
}
function close(){putAwayGlass();modal.close();view='';if(location.hash.startsWith('#portraits')){try{history.replaceState(null,'',location.pathname+location.search)}catch(_){}}}
function save(){
 try{localStorage.setItem(settingsKey,JSON.stringify({scene,quiet}))}catch(_){}
}
async function init(){
 try{
  const current=localStorage.getItem(settingsKey);
  const saved=JSON.parse(current||localStorage.getItem('atrium.checkpoint.v2'));
  const rosterChanged=migrateRoster(saved?.scene);
  if(saved&&saved.scene.cases.length===shiftSize&&new Set(saved.scene.cases.map(c=>c.id)).size===shiftSize&&saved.scene.cases.every(c=>CAST[c.id]&&c.asked)&&saved.scene.at<=saved.scene.cases.length){
   quiet=!!saved.quiet;
   const old=saved.scene;
   const inProgress=old.at<shiftSize&&(old.log.length||old.cases[0].asked.length||mirrorUsed(old.cases[0])||old.cases[0].tested);
   scene=current||inProgress?old:newShift(old.at===shiftSize?old:null);
   if(!current||rosterChanged)save()
  }
 }catch(_){}
 if(!scene){scene=newShift();save()}
 if(upgradeMasks(scene))save();
 if(quiet)foley('off');
 paintAudio();
 $('dust').innerHTML=Array.from({length:39},()=>{const r=1+rand(3);return '<b style="left:'+rand(100)+'%;top:'+rand(121)+'%;width:'+r+'px;height:'+r+'px;animation-duration:'+(5+rand(10))+'s;animation-delay:-'+rand(15)+'s"></b>'}).join('');
 // A stamp commits exactly once, including if the tab was closed mid-scene.
 if(scene.log.length===scene.at+1){advance(scene);save()}
 if(scene.at===scene.cases.length){gameOver=true;paintScore();report()}
 else await showVisitor();
 Film.prime()
}
function paintAudio(){
 $('audio').innerHTML=svg(quiet?'mute':'sound');
 $('audio').title=quiet?'Включить звук':'Выключить звук';
 $('audio').setAttribute('aria-label',$('audio').title);
}
function animate(el,name){el.classList.remove(name);void el.offsetWidth;el.classList.add(name)}
function paintScore(){
 const medic=HEALERS[scene.healer].name;
 $('onDuty').textContent=medic;
 $('callMedic').title='Дежурит '+medic;
 $('callMedic').setAttribute('aria-label','Вызвать целителя. Дежурит '+medic);
 $('index').textContent=Math.min(scene.at+1,scene.cases.length);
 $('total').textContent=scene.cases.length;
 $('steps').innerHTML=scene.cases.map((c,i)=>'<i class="'+(scene.log[i]?'recorded':scene.at===i?'current':'')+'"></i>').join('');
}
// Only use clues the player has already seen. A magic scan never gives away a disguise.
function evidence(c,stock,charges=mirrorLimit){
 const n=c.asked.length,wrong=c.asked.filter(i=>answer(c,i)!==CAST[c.id].facts[i].truth).length;
 const snake=c.asked.some(i=>answer(c,i)===hiss);
 const advice=(key,text)=>({key,text,wrong});
 if(c.casts&&spellResult(c).danger)return advice('heal',spellResult(c).finding+' Сверьтесь с памяткой целителя в зеркале.');
 if(c.tested&&c.mask)return advice('caught','Лиловая капля подтвердила подмену. Вызывайте авроров.');
 if(snake)return advice('caught','Вместо ответа слышно шипение. Вызывайте авроров. Антидот можно сберечь.');
 if(wrong>=2)return advice('caught','С досье расходятся как минимум два ответа. Можно вызывать авроров без антидота.');
 if(!c.casts){
  if(mirrorUsed(c))return advice('scan','Осмотр не закончен. Вернуться к зеркалу можно без нового заряда.');
  const cost=charges?'На осмотр уйдёт один заряд. Осталось '+charges+' из '+mirrorLimit+'.':'Зеркало погасло до конца смены.';
  if(c.tested)return advice('unknown','Облик подлинный. Антидот не выявляет проклятий. '+cost);
  if(n<3)return advice('ask',(wrong?'Один ответ расходится с досье. ':'')+(n?'Можно задать ещё '+(n===1?'два вопроса. ':'один вопрос. '):'Сначала можно задать три вопроса. ')+cost);
  if(!wrong)return advice('unknown','Ответы совпали. Это подтверждает личность, но не исключает проклятие. '+cost);
  if(charges)return advice('scan','Одна ошибка бывает при оговорке, подмене или проклятии. '+cost);
  return stock?advice('test','Одно расхождение. Зеркало погасло. Антидот поможет проверить только личность.'):
   advice('empty','Одно расхождение. Заряды и антидот закончились. Решайте по ответам и пропуску.')
 }
 if(c.tested)return advice('clear','Оборотного зелья нет. Сверьте данные пропуска с досье.');
 if(n<3)return advice('ask',wrong?'Одно расхождение. '+(n===2?'Задайте последний вопрос.':'Задайте ещё два вопроса.')+' Пока поберегите антидот.':n?'Пока ответы совпадают. '+(n===2?'Остался один вопрос.':'Осталось два вопроса.'):'Задайте три вопроса. Антидот понадобится, если только один ответ разойдётся с досье.');
 if(wrong===0)return advice('clear','Все три ответа верны. Антидот не нужен. Осталось сверить пропуск.');
 return stock?advice('test','Одно расхождение из трёх. Это может быть оговорка или подмена. Проверьте облик антидотом.'):advice('empty','Одно расхождение из трёх. Антидот закончился. Сопоставьте ответы и пропуск, прежде чем решать.');
}
const clues=c=>evidence(c,scene.phials,mirrorLeft(scene));
const mirrorButton=(c,style='primary')=>canScan(scene)?btn('scan',mirrorUsed(c)?'К зеркалу':'Зеркало · '+mirrorLeft(scene)+'/'+mirrorLimit,style):'';
function adviceLine(c){
 const {key,text}=clues(c);
 return '<div class="clue '+key+'" role="status">'+text+'</div>'
}
function nextTool(c){
 const {key}=clues(c);
 return key==='scan'||key==='heal'?mirrorButton(c):key==='test'?btn('antidote','Проверить облик'):null
}
function updateTools(c){
 const spent=mirrorUsed(c),available=canScan(scene),left=mirrorLeft(scene);
 $('mirrorAction').textContent=!available?'Нет зарядов':spent?(c.casts?readSpell(c)[0]:'К зеркалу'):'Взять зеркало';
 $('reading').textContent=spent?'Без затрат · '+left+'/'+mirrorLimit:left+' из '+mirrorLimit+' на смену';
 $('mirrorTool').disabled=!available;
 $('mirrorTool').title=!available?'Заряды восстановятся в следующую смену':spent?'Продолжить осмотр без затрат':'Начать осмотр за один заряд';
 $('mirrorTool').toggleAttribute('data-used',spent);
 const hint=clues(c);
 $('mirrorTool').toggleAttribute('data-alert',!!c.casts&&spellResult(c).danger);
 $('potion').toggleAttribute('data-suggest',hint.key==='test');
 $('phials').textContent=c.tested?c.mask?'Есть следы зелья':'Облик подлинный':hint.key==='test'?'Проверить · '+scene.phials:scene.phials+' из 3 на смену';
 $('potion').toggleAttribute('data-ready',c.tested&&!c.mask);
 $('potion').toggleAttribute('data-alert',c.tested&&!!c.mask);
 $('potion').disabled=c.tested||!scene.phials;
 $('remaining').textContent=c.asked.length===3?'Читать ответы':'Осталось '+(3-c.asked.length)+' из 3';
}
function setBusy(on){
 locked=on;
 for(const el of document.querySelectorAll('header button:not(#audio), footer,.pass'))el.inert=on;
}
// Changing src on an existing <img> keeps the last decoded image on screen.
// Prepare a fresh pair offstage, and hold only the next pair in advance.
let upcoming=null;
function prepareVisitor(c){
 const images=['face','passportPhoto'].map(id=>{
  const image=new Image();
  image.id=id;image.alt=id==='face'?CAST[c.id].name:'';image.draggable=false;
  const badge=assets[c.id+'Pass'];
  if((badge||assets[c.id+'Loop'])&&id==='face')image.className='painted-guest';
  image.src=badge||assets[c.id];
  return image
 });
 const ready=Promise.all(images.map(async image=>{
  try{if(image.decode)await image.decode()}catch(_){}
  if(!image.complete)await new Promise(resolve=>{image.onload=image.onerror=resolve});
  image.onload=image.onerror=null;
  if(!image.naturalWidth)image.removeAttribute('src');
 }));
 return {c,images,ready}
}
async function showVisitor(i=scene.at){
 const c=scene.cases[i],who=CAST[c.id];
 Film.rest();setBusy(true);stage.classList.add('vacant');
 const pair=upcoming?.c===c?upcoming:prepareVisitor(c);
 upcoming=null;
 await pair.ready;
 const [face,photo]=pair.images;
 $('face').replaceWith(face);$('passportPhoto').replaceWith(photo);
 $('actor').classList.remove('depart','redirect');
 $('serial').textContent='№ '+c.serial;
 $('name').textContent=who.name;
 $('office').textContent=who.office||'Министерство магии';
 $('passKind').textContent=who.office?'Разовый пропуск':'Служебный пропуск';
 $('pass').classList.toggle('guest',!!who.office);
 $('fields').innerHTML=c.fields.map(k=>{const val=printFact(c,k);return '<dt>'+who.facts[k].label+'</dt><dd class="'+(val.length>30?'longer':val.length>22?'long':'')+'">'+val+'</dd>'}).join('');
 $('pass').classList.remove('sendBack');$('stamp').textContent='';$('actor').classList.remove('reveal');$('spell').classList.remove('cast');
 if(c.tested)sayTest(c);
 else if(c.casts||examined(c).length)say(readSpell(c)[1],'detection');
 else if(c.mask==='Serpent'||c.serial%7===0)say('Молча протягивает пропуск.');
 else say('«'+who.hello+'»');
 paintScore();updateTools(c);
 animate($('actor'),'arrive');animate($('pass'),'deal');
 stage.classList.remove('vacant');
 if(!gameOver){
  $('actor').scrollIntoView?.({block:'nearest',inline:'nearest',behavior:'instant'});
  Film.wait(c.id);
  if(scene.cases[i+1])upcoming=prepareVisitor(scene.cases[i+1]);
 }
 setBusy(false)
}
function magic(color){
 const spell=$('spell');spell.style.setProperty('--fx',color);
 spell.innerHTML=Array.from({length:26},()=>{let a=Math.random()*2*Math.PI,r=50+rand(235);return '<b style="--x:'+Math.round(Math.cos(a)*r)+'px;--y:'+Math.round(Math.sin(a)*r)+'px;animation-delay:'+rand(150)+'ms">✦</b>'}).join('');
 animate(spell,'cast');
}
function scan(){
 if(!takeMirror(scene))return;
 save();updateTools(now());
 foley('wand');
 renderMirror(now())
}
function potionPrompt(){
 const c=now();
 if(c.tested||!scene.phials)return;
 foley('paper');
 const key=clues(c).key;
 const back=key==='scan'||key==='heal'?mirrorButton(c,'secondary'):key==='ask'?btn('questions','К вопросам','secondary'):btn('close','Отложить','secondary');
 panel('potion',img('antidote')+title('Применить антидот?','Оборотное зелье')+adviceLine(c)+
 '<p>Лиловая капля выдаст чужой облик. Прозрачная означает, что следов зелья нет. Снять личину могут авроры.</p><p><b>Осталось флаконов за смену — '+scene.phials+' из 3.</b></p>'+actions(back,btn('drink','Дать антидот')))
}
function drink(){
 if(view!=='potion'||!detect(scene))return;
 const c=now();close();save();
 foley('antidote');magic(c.mask?'#da91ff':'#85f4ff');sayTest(c);updateTools(c)
}
function sayTest(c){
 say(c.mask?'Капля стала лиловой. Обнаружены следы Оборотного зелья.':'Капля осталась прозрачной. Следов Оборотного зелья нет.',c.mask?'detection bad':'detection good')
}
// Pick a stable pattern for this visit. Count only truthful replies, in the
// order heard. One ordinary factual mistake may occupy any of the three slots.
// The first two truthful answers together always contain at least one clue.
const speechPatterns=[[0],[1],[0],[1],[0],[1],[0,1],[0,2],[1,2],[0,1,2]];
function speechSlip(c,k){
 if(c.kind!=='curse'||c.mask)return false;
 const rank=c.asked.slice(0,3).filter(i=>answer(c,i)===CAST[c.id].facts[i].truth).indexOf(k);
 if(rank<0)return false;
 const serial=Number(c.serial)||0;
 return speechPatterns[(serial+Math.floor(serial/13)+c.id.length)%speechPatterns.length].includes(rank)
}
// Inflect the known spoken forms without guessing unknown or future answers.
const spokenForms=new Map([
 ["Передать отчёт о рикошете чар",["Меня попросили передать отчёт о рикошете чар","Меня попросили передать отчёт о рикошета чар"]],
 ["Уточнить число пострадавших",["Мне нужно уточнить число пострадавших"]],
 ["Колдомедик-стажёр в Мунго",["Я работаю колдомедиком-стажёром в Мунго","Я работаю колдомедиком-стажёра в Мунго"]],
 ["Помощница зельевара в Мунго",["Я помогаю зельевару в Мунго"]],
 ["Бумажная роза",["Розу. Он складывал её из бумаги","Розу. Он складывал её из бумаге"]],
 ["Бумажная лилия",["Лилию из бумаги"]],
 ["Заячья долина",["Папа говорил, что это заячья долина","Папа говорил, что это заячий долина"]],
 ["Лисья долина",["Папа говорил, что это лисья долина"]],
 ["Передать пробу яда из кубка",["Я принесла пробу яда из кубка","Я принесла пробу яда из кубке"]],
 ["Опознать отравленное вино",["Меня вызвали опознать отравленное вино"]],
 ["Мунго, отравления растениями и зельями",["В отделении отравлений растениями и зельями","В отделении отравлений растениями и зельям"]],
 ["Передать заключение о побочном действии чар",["Я принёс заключение о побочном действии чар","Я принёс заключение о побочном действия чар"]],
 ["Подать заявку на испытание чар",["Подаю заявку на испытание чар"]],
 ["Магическая простуда",["Я подхватил магическую простуду","Я подхватил магической простуду"]],
 ["Драконья оспа",["Я заболел драконьей оспой"]],
 ["Две недели",["Ровно две недели","Ровно две неделя"]],
 ["Три недели",["Ровно три недели"]],
 ["Школьная целительница",["Я решил стать колдомедиком благодаря школьной целительнице","Я решил стать колдомедиком благодаря школьной целительницы"]],
 ["Преподаватель зелий",["Мой преподаватель зелий"]],
 ["Сообщить о взрыве котла на кухне",["Я пришёл сообщить о взрыве котла на кухне","Я пришёл сообщить о взрыве котла на кухни"]],
 ["Вызвать бригаду на кухню Мунго",["Мне нужно вызвать бригаду на кухню Мунго"]],
 ["Повар в больнице Святого Мунго",["Работаю поваром в больнице Святого Мунго","Работаю поваром в больницы Святого Мунго"]],
 ["Повар в «Дырявом котле»",["Я повар в «Дырявом котле»"]],
 ["22 года",["Мне двадцать два года","Мне двадцать два лет"]],
 ["24 года",["Мне двадцать четыре года"]],
 ["Кухня Святого Мунго",["На кухне больницы Святого Мунго","На кухни больницы Святого Мунго"]],
 ["Кухня «Дырявого котла»",["На кухне «Дырявого котла»"]],
 ["Готовил крем",["Я как раз взбивал крем для десерта","Я как раз взбивал крем для десерту"]],
 ["Варил суп",["Я варил суп к обеду"]],
 ["Шесть порций",["Как раз на шесть порций","Как раз на шесть порции"]],
 ["Десять порций",["На десять порций"]],
 ["Две скрещённые ложки",["Застёжка в виде двух скрещённых ложек","Застёжка в виде двух скрещённых ложки"]],
 ["Две скрещённые вилки",["Две скрещённые вилки"]],
 ["Согласовать перевозку партии противоядия",["Мне нужно согласовать перевозку партии противоядия","Мне нужно согласовать перевозку партию противоядия"]],
 ["Отозвать разрешение на перевозку",["Я пришёл отозвать разрешение на перевозку"]],
 ["Грецкий орех, жила дракона, 9¼ дюйма",["Грецкий орех с сердечной жилой дракона. Девять с четвертью дюймов","Грецкий орех с сердечной жилой дракона. Девять с четвертью дюйма"]],
 ["Грецкий орех, жила дракона, 10¼ дюйма",["Грецкий орех с сердечной жилой дракона. Десять с четвертью дюймов"]],
 ["Волшебные вирусы",["Я заведую отделением волшебных вирусов","Я заведую отделением волшебных вируса"]],
 ["Отравления растениями и зельями",["Я заведую отделением отравлений растениями и зельями"]],
 ["Смесь трав из шкафа с ингредиентами",["Смесью трав из моего шкафа с ингредиентами","Смесью трав из моего шкафу с ингредиентами"]],
 ["Смесь пряностей из кухонного шкафа",["Смесью пряностей из кухонного шкафа"]],
 ["«Паддлмир Юнайтед»",["С детства болею за «Паддлмир Юнайтед»","С детство болею за «Паддлмир Юнайтед»"]],
 ["«Кенмарские Коршуны»",["Я за «Кенмарских Коршунов»"]],
 ["Толчёный безоар",["У меня всегда с собой щепотка толчёного безоара","У меня всегда с собой щепотка толчёный безоара"]],
 ["Порошок из рога единорога",["Порошок из рога единорога"]],
 ["Защитить гиппогрифа на слушании",["Я пришёл защитить гиппогрифа на слушании","Я пришёл защитить гиппогрифа на слушанию"]],
 ["Подать отчёт об укусе химеры",["Мне нужно подать отчёт об укусе химеры"]],
 ["Граб, сердечная жила дракона, 14 дюймов",["Граб, внутри сердечная жила дракона. Четырнадцать дюймов","Граб, внутри сердечная жила дракона. Четырнадцать дюйма"]],
 ["Граб, сердечная жила дракона, 12 дюймов",["Граб, внутри сердечная жила дракона. Двенадцать дюймов"]],
 ["Миниатюрная лиса",["Миниатюрная лиса. Потише, она спит","Миниатюрный лиса. Потише, она спит"]],
 ["Миниатюрная выдра",["Миниатюрная выдра. Потише, она спит"]],
 ["Два нюхлера",["Два нюхлера. По одному с каждой стороны","Два нюхлера. По одному с каждой сторона"]],
 ["Два лукотруса",["Два лукотруса. По одному с каждой стороны"]],
 ["Без запаха",["Для меня у этого зелья нет запаха","Для меня у этого зелье нет запаха"]],
 ["Сено и яблоки",["Сеном и яблоками"]],
 ["Уточнить дату ЖАБА по чарам",["Я хотела уточнить дату ЖАБА по чарам","Я хотела уточнить дату ЖАБА по чарах"]],
 ["Получить дубликат диплома СОВ",["Мне нужен дубликат диплома СОВ"]],
 ["Ясень, волос вейлы, 11 дюймов",["Ясень, внутри волос вейлы. Одиннадцать дюймов","Ясень, внутри волос вейлы. Одиннадцать дюйма"]],
 ["Ясень, волос единорога, 11 дюймов",["Ясень, внутри волос единорога. Одиннадцать дюймов"]],
 ["Серебристо-белая волчица",["У меня серебристо-белая волчица","У меня серебристо-белый волчица"]],
 ["Серебристо-белая лисица",["У меня серебристо-белая лисица"]],
 ["Нефтида Эйвери",["Нефтида Эйвери. Я зову её Нефти, когда мы одни","Нефтида Эйвери. Я зову ей Нефти, когда мы одни"]],
 ["Луцилла Руквуд",["Луцилла Руквуд"]],
 ["Седьмой курс",["Уже на седьмом курсе","Уже на седьмом курса"]],
 ["Шестой курс",["На шестом курсе"]],
 ['Опознать поддельный антидот',['Меня пригласили на опознание поддельного антидота','Меня пригласили на опознании поддельного антидота']],
 ['Проверить пломбы на флаконах',['Мне нужно проверить пломбы на флаконах']],
 ['Ива, волос вейлы, 10 дюймов',['Ива с волосом вейлы. Десять дюймов','Ива с волосом вейле. Десять дюймов']],
 ['Ива, волос единорога, 10 дюймов',['Ива с волосом единорога. Десять дюймов']],
 ['Академия магии Шармбатон',['Я окончила академию магии Шармбатон','Я окончила академии магии Шармбатон']],
 ['Собственная смерть',['Боггарт показывает мне мою собственную смерть','Боггарт показывает мне мою собственной смерть']],
 ['Смерть мужа',['Я вижу смерть мужа']],
 ['Ветивер, кашмеран, пион, мускатный орех, ревень и дождь',['Сначала пионом и дождём. Потом различаю ветивер, кашмеран, мускатный орех и ревень','Сначала пионом и дождя. Потом различаю ветивер, кашмеран, мускатный орех и ревень']],
 ['Ветивер, кашмеран, роза, мускатный орех, ревень и дождь',['Сначала розой и дождём. Потом различаю ветивер, кашмеран, мускатный орех и ревень']],
 ['Зельеварение',['Я обожала уроки зельеварения','Я обожала уроки зельеварению']],
 ['Заклинания',['Больше всего любила заклинания']],
 ['Сообщить о нашествии мандрагор',['Я пришёл сообщить о нашествии мандрагор','Я пришёл сообщить о нашествие мандрагор']],
 ['Вызвать помощь в оранжерею',['Хочу вызвать помощь в оранжерею']],
 ['Грецкий орех, сердечная жила дракона',['Из грецкого ореха, с сердечной жилой дракона','Из грецкого ореха, с сердечной жилой дракону']],
 ['Грецкий орех, перо феникса',['Из грецкого ореха, с пером феникса']],
 ['Сапсан',['Мой патронус принимает форму сапсана','Мой патронус принимает форму сапсану']],
 ['Пустельга',['Мой патронус принимает форму пустельги']],
 ['Хвоя и море',['Хвоей и морем. Как на побережье','Хвоей и морем. Как на побережья']],
 ['Хвоя и дождь',['Пахнет хвоей и дождём']],
 ['Живопись',['Увлекаюсь живописью. Это у меня от бабушки','Увлекаюсь живописью. Это у меня от бабушке']],
 ['Скульптура',['Увлекаюсь скульптурой. Это у меня от бабушки']],
 ['Сдать снитч на проверку',['Я принесла снитч на проверку','Я принесла снитч на проверке']],
 ['Заявить о порче метлы',['Хочу заявить о порче метлы']],
 ['Ловец «Уимбурнских Ос»',['За «Уимбурнских Ос», на позиции ловца','За «Уимбурнских Ос», на позиции ловце']],
 ['Охотник «Уимбурнских Ос»',['За «Уимбурнских Ос», на позиции охотника']],
 ['«Чистомёт»',['На новеньком «Чистомёте»','На новеньким «Чистомёте»']],
 ['«Комета»',['На старенькой «Комете»']],
 ['Уснула в полёте',['Уснула прямо в полёте. Да, на метле','Уснула прямо в полёта. Да, на метле']],
 ['Сломала метлу',['Сломала метлу. Пополам']],
 ['Заказать портключ для больного',['Хочу заказать портключ для больного','Хочу заказать портключ для больному']],
 ['Вернуть аварийный портключ',['Мне нужно вернуть аварийный портключ']],
 ['Ранения от живых существ',['В отделении ранений от живых существ','В отделение ранений от живых существ']],
 ['Недуги от заклятий',['В отделении недугов от заклятий']],
 ['Тыквенный мармелад',['Всегда угощаю их тыквенным мармеладом','Всегда угощаю их тыквенный мармеладом']],
 ['Яблочный мармелад',['Всегда угощаю их яблочным мармеладом']],
 ['Монетка у нюхлера',['Монетку у нюхлера. Зря он за ней полез','Монетку у нюхлера. Зря он за ней полезла']],
 ['Перо у гиппогрифа',['Перо у гиппогрифа. Зря он за ним полез']],
 ['Сыпь при драконьей оспе',['Сыпь при драконьей оспе. Один в один','Сыпь при драконьей оспы. Один в один']],
 ['Следы укусов докси',['Следы укусов докси. Один в один']],
 ['Утвердить состав «Гарпий»',['Я пришла утвердить состав «Гарпий» на сезон','Я пришла утвердить состав «Гарпий» на сезона']],
 ['Перенести домашний матч «Гарпий»',['Хочу перенести домашний матч «Гарпий»']],
 ['Тренер «Холихедских гарпий»',['Я работаю тренером «Холихедских гарпий»','Я работаю тренеру «Холихедских гарпий»']],
 ['Капитан «Холихедских гарпий»',['Я капитан «Холихедских гарпий»']],
 ['«Гейдельбергские гончие»',['С «Гейдельбергскими гончими». Семь дней на мётлах','С «Гейдельбергскими гончими». Семь дня на мётлах']],
 ['«Кенмарские коршуны»',['С «Кенмарскими коршунами». Семь дней на мётлах']],
 ['Рудольф Бранд',['Рудольф Бранд. Прямо на поле','Рудольф Бранд. Прямо на поля']],
 ['Генрих Бранд',['Генрих Бранд. Прямо на поле']],
 ['«Чистомёт-5»',['Моим верным «Чистомётом-5»','Моим верный «Чистомётом-5»']],
 ['«Чистомёт-4»',['Моим верным «Чистомётом-4»']],
 ['Определить вид чар по ожогу',['Меня попросили определить по ожогу, какие чары применили','Меня попросили определить по ожога, какие чары применили']],
 ['Передать заключение о ране',['Мне нужно передать аврорам заключение о ране']],
 ['Св. Мунго, отделение недугов от заклятий',['В Мунго, в отделении недугов от заклятий','В Мунго, в отделение недугов от заклятий']],
 ['Св. Мунго, отделение отравлений',['В Мунго, в отделении отравлений']],
 ['Кизил, волос вейлы, 13 дюймов',['Кизил и волос вейлы. Тринадцать дюймов','Кизил и волос вейлы. Тринадцать дюйма']],
 ['Кизил, волос вейлы, 11 дюймов',['Кизил и волос вейлы. Одиннадцать дюймов']],
 ['Медленно наступающая темнота',['В темноту. Она медленно надвигается на меня','В темноту. Она медленно надвигаются на меня']],
 ['Внезапная вспышка света',['Во внезапную вспышку света']],
 ['Флейта',['Я играю на флейте','Я играю на флейту']],
 ['Скрипка',['На скрипке']],
 ['Сообщить о привороте в кафе',['Я пришла сообщить о привороте в кафе','Я пришла сообщить о привороту в кафе']],
 ['Вызвать бригаду в чайную',['Мне нужно вызвать бригаду в чайную']],
 ['Кафе мадам Паддифут',['Я работаю официанткой в кафе мадам Паддифут','Я работаю официантку в кафе мадам Паддифут']],
 ['Кондитерская «Сладкое королевство»',['Я работаю в кондитерской «Сладкое королевство»']],
 ['Граб, волос единорога, 10 дюймов',['Граб и волос единорога. Десять дюймов','Граб и волос единорога. Десять дюйма']],
 ['Граб, волос единорога, 12 дюймов',['Граб и волос единорога. Двенадцать дюймов']],
 ['Подруги, смеющиеся надо мной',['В моих подруг. Они смеются надо мной','В моих подруг. Они смеётся надо мной']],
 ['Подруги, которые меня не узнают',['В моих подруг. Они меня не узнают']],
 ['Кожа, смазка для мётел, чай «Эрл Грей», пряное печенье',['Кожей, смазкой для мётел, чаем «Эрл Грей» и пряным печеньем','Кожей, смазкой для мётел, чаем «Эрл Грей» и пряном печеньем']],
 ['Кожа, смазка для мётел, чай «Эрл Грей», яблочный пирог',['Кожей, смазкой для мётел, чаем «Эрл Грей» и яблочным пирогом']],
 ['Сверить клеймо на табакерке',['Хочу сверить клеймо на табакерке','Хочу сверить клеймо на табакерки']],
 ['Проверить подпись на гравюре',['Хочу проверить подпись на гравюре']],
 ['Ученица оценщика антиквариата',['Я учусь у оценщика магического антиквариата','Я учусь у оценщика магического антиквариату']],
 ['Ученица реставратора антиквариата',['Я учусь у реставратора магического антиквариата']],
 ['Орешник, перо феникса',['Из орешника, с пером феникса','Из орешника, с пером фениксу']],
 ['Ива, перо феникса',['Из ивы, с пером феникса']],
 ['Отражение, которое движется само',['В моё отражение. Я замираю, а оно продолжает двигаться','В моё отражение. Я замираю, а оно продолжают двигаться']],
 ['Зеркало, в котором меня нет',['В зеркало, в котором я себя не вижу']],
 ['Старый пергамент, бергамот, пчелиный воск, горький миндаль',['Старым пергаментом, бергамотом, пчелиным воском и горьким миндалём','Старым пергаментом, бергамотом, пчелиным воском и горьком миндалём']],
 ['Старый пергамент, бергамот, пчелиный воск, корица',['Старым пергаментом, бергамотом, пчелиным воском и корицей']],
 ['Проверить партию оберегов',['Я принесла на проверку партию оберегов','Я принесла на проверке партию оберегов']],
 ['Заявить о подделке амулетов',['Я пришла заявить о подделке амулетов']],
 ['Магический Лондон, подвал',['В магической части Лондона, в подвале','В магической части Лондона, в подвала']],
 ['Магический Лондон, мансарда',['В магической части Лондона, в мансарде']],
 ['Колдовстворец, факультет Дажбога',['В Колдовстворце, на факультете Дажбога','В Колдовстворце, на факультета Дажбога']],
 ['Магическое кольцо',['Я колдую с помощью кольца','Я колдую с помощью кольцом']],
 ['Магический браслет',['Я колдую с помощью браслета']],
 ['Легилименция',['Бабушка обучила меня легилименции','Бабушка обучила меня легилименцию']],
 ['Прорицания',['Бабушка обучила меня прорицаниям']],
 ['Амулеты',['Защиту мыслей я доверяю своим амулетам','Защиту мыслей я доверяю своим амулетами']],
 ['Окклюменция',['Пользуюсь окклюменцией']],
 ['Родниковая вода, горькая рябина, полевые цветы',['Пахнет родниковой водой, горькой рябиной и полевыми цветами','Пахнет родниковой водой, горькой рябиной и полевым цветами']],
 ['Родниковая вода, горькая полынь, полевые цветы',['Пахнет родниковой водой, горькой полынью и полевыми цветами']],
 ['Согласовать отлов мантикоры',['Я пришёл согласовать отлов мантикоры','Я пришёл согласовать отлов мантикоре']],
 ['Подать план укрепления вольеров',['Хочу подать план укрепления вольеров']],
 ['Бриджит',['Кошку зовут Бриджит. Для домашних она Бри','Кошку зовут Бриджит. Для домашним она Бри']],
 ['Беатрис',['Мою кошку зовут Беатрис']],
 ['Грифон',['Мне тогда было пятнадцать. Шрам остался от грифона','Мне тогда было пятнадцать. Шрам остался от грифоне']],
 ['Гиппогриф',['Мне тогда было пятнадцать. Шрам остался от гиппогрифа']],
 ['Открыть камин для гостей бала',['Прошу открыть камин для гостей бала','Прошу открыть камин для гостей балу']],
 ['Отключить камин в бальном зале',['Хочу отключить камин в бальном зале']],
 ['Владелец магазина «Горбин & Бёрк»',['Мне принадлежит магазин «Горбин & Бёрк»','Мне принадлежат магазин «Горбин & Бёрк»']],
 ['Ликвидатор заклинаний в Гринготтсе',['Я работаю ликвидатором заклинаний в Гринготтсе']],
 ['Опознать похищенный медальон',['Я пришёл на опознание похищенного медальона','Я пришёл на опознании похищенного медальона']],
 ["Владелец аптеки «Slug & Jigger's»",["Я владелец аптеки «Slug & Jigger's»","Я владелец аптеке «Slug & Jigger's»"]],
 ['Охотник',['На позиции охотника','На позиции охотнике']],['Ловец',['На позиции ловца']],
 ['Полицейский',['Отец стал полицейским','Отец стал полицейский']],['Почтальон',['Отец стал почтальоном']],
 ['Шеффилд',['В Шеффилде','В Шеффилда']],['Ливерпуль',['В Ливерпуле']],
 ['Оранжерея',['В оранжерее','В оранжереи']],['Библиотека',['В библиотеке']],
 ['Гоббледук',['Владею гоббледуком','Владею гоббледука']],['Русалочий',['Владею русалочьим']],
 ['Вёсельная',['На вёсельной','На вёсельную']],['Моторная',['На моторной']],
 ['Аврор, наставник стажёров',['Я аврор, обучаю стажёров','Я аврор, обучаю стажёрам']],
 ['Дементоры',['Это были дементоры','Это был дементоры']],
 ['Металл и озон',['Пахнет металлом и озоном','Пахнут металлом и озоном']],
 ['Институт Дурмстранг',['В институте Дурмстранг','В института Дурмстранг']],
 ['Академия Шармбатон',['В академии Шармбатон']]
]);
const spokenMonths=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
// Hand-picked changes to case, number and agreement. Do not edit the registry,
// proper names or numeric facts. Only one ending changes in a given line.
const spokenEndings=[
 ['Международное сотрудничество','Международное сотрудничестве'],['Отдела тайн','Отделу тайн'],['судьи','судье'],
 ['Аврората','Аврорате'],['Старший аврор','Старшим аврор'],
 ['по объяснениям','по объяснениях'],['магического','магическому'],['за изобретениями','за изобретениям'],
 ['Конфедерация магов','Конфедерация магам'],['по связям','по связях'],['стирателей памяти','стирателей память'],
 ['по злоупотреблениям','по злоупотреблениях'],['по опасным','по опасных'],['Министр магии','Министр магию'],
 ['открытое заседание','открытое заседании'],['о краже','о кражи'],['помощь сиротам','помощь сиротами'],
 ['драки в баре','драки в бара'],['ввоз яиц','ввоза яиц'],['ввоз корней','ввоза корней'],
 ['жила дракона','жила дракону'],['волос вейлы','волос вейле'],['волос лунного','волос лунному'],
 ['сердце дракона','сердце дракону'],['единорога','единорогу'],['Ольха, волос','Ольха, волосом'],
 ['Окровавленный','Окровавленным'],['на грани','на гране'],['в зеркале','в зеркала'],
 ['по моей вине','по моей вины'],['в военной','в военном'],['Разъярённый','Разъярённым'],
 ['мучительная','мучительной'],['с фамилией','с фамилию'],['ставшие','ставший'],
 ['мою дружбу','моей дружбу'],['нужен друзьям','нужен друзей'],['Сдвигающиеся','Сдвигающийся'],
 ['нагретая','нагретой'],['Утренний','Утренним'],['Старая бумага','Старой бумага'],
 ['древесный дым','древесным дым'],['с молоком','с молока'],['после дождя','после дождю'],
 ['новорождённого','новорождённому'],['Свежесрубленное','Свежесрубленный'],['Цедра апельсина','Цедра апельсину'],
 ['Медовые','Медовый'],['Осенний лес','Осенним лес'],['мокрая трава','мокрой трава'],
 ['с корицей','с корицы'],['мясное жаркое','мясной жаркое'],['от камина','от камине'],
 ['новая метла','новой метла'],['сухое сено','сухого сено'],['машинное масло','машинный масло'],
 ['50 пунктов','50 пункта'],['дюймов','дюйма'],['благотворительного','благотворительном'],
 ['Лютный переулок','Лютном переулок'],['Редкие ингредиенты','Редкий ингредиенты'],
 ['Чёрная змея','Чёрной змея'],['Простые заклинания','Простое заклинания'],['с семечками','с семечкам'],
 ['Невербальная','Невербальной']
];
function spokenFact(label,value,slip){
 const form=(normal,other)=>slip?other:normal;
 const lower=()=>value[0].toLowerCase()+value.slice(1);
 const phrase=spokenForms.get(value);
 if(phrase)return slip&&phrase[1]?phrase[1]:phrase[0];
 switch(label){
  case 'Дата рождения':case 'День избрания':{
   const [day,month,year]=value.split('.');
   if(!day||!spokenMonths[Number(month)-1]||!year)return value;
   return Number(day)+' '+spokenMonths[Number(month)-1]+' '+year+form(' года',' году')
  }
  case 'Год выпуска':return 'В '+value+form(' году',' года');
  case 'Образование':
   if(value.startsWith('Хогвартс, '))return 'В Хогвартсе, на '+form('факультете ','факультета ')+value.split(', ')[1];
   break;
  case 'Имя матери':case 'Младшая сестра':case 'Старшая сестра':case 'Имя супруги':
   return form('Её','Ей')+' зовут '+value;
  case 'Имя отца':case 'Старший брат':case 'Младший брат':case 'Супруг':
   return form('Его','Ему')+' зовут '+value;
  case 'Девичья фамилия жены':
   return form('До свадьбы','До свадьбе')+' Молли носила фамилию '+value;
  case 'Супруга':case 'Девичья фамилия':
   return form('До свадьбы','До свадьбе')+' — '+value;
  case 'Первое имя':case 'Второе имя':
   return form('В свидетельстве','В свидетельства')+' — '+value;
  case 'Патронус':return form('В моём случае','В моём случаи')+' — '+lower();
  case 'Работа матери':return form('По профессии','По профессие')+' — '+lower();
  case 'Статус крови':return form('По документам','По документах')+' — '+lower();
  case 'Заведение':return form('На вывеске','На вывески')+' — '+value.replace(/^Бар /,'');
  case 'Семейное дело':return form('В реестре','В реестра')+' — '+value;
  case 'Часы':return form('На запястье','На запястьи')+' — '+lower();
  case 'Событие 30.09':return value.replace(/^Свадьба /,form('На свадьбе ','На свадьбы '));
  case 'Спутница в лодке':return 'Со мной '+form('была','были')+' '+value;
  case 'Девиз рода':return form('На латыни','На латыне')+' — '+value;
 }
 if(label==='Герб семьи'&&!value.includes(' '))return 'На '+form('гербе','герба')+' — '+lower();
 if(['Художница','Скульптор'].includes(value))return form('По профессии','По профессие')+' — '+lower();
 if(['Судмедэксперт','Судмедэксперт ДОМП','Невыразимец'].includes(value))
  return form('По должности','По должносте')+' — '+lower();
 if(!slip)return value;
 const change=spokenEndings.find(([word])=>value.includes(word));
 return change?value.replace(...change):value
}
function answered(c,k){
 const fact=answer(c,k);
 if(fact===hiss)return '«'+hiss+'»';
 return '«'+spokenFact(CAST[c.id].facts[k].label,fact,speechSlip(c,k))+'»'
}
function checkedAnswer(c,k){
 const agrees=answer(c,k)===CAST[c.id].facts[k].truth;
 return '<i class="'+(agrees?'match':'mismatch')+'">'+answered(c,k)+' <small>'+(agrees?'Совпадает':'Расхождение')+'</small></i>'
}
function askButton(c,k,detail){
 const seen=c.asked.includes(k);
 if(!detail&&seen)return checkedAnswer(c,k);
 const q=visitor().facts[k].question;
 return '<button class="'+(detail?'question':'ask')+(seen?' answered':'')+'" data-action="ask" data-key="'+k+'" aria-label="'+q+'" '+(seen||c.asked.length>=3?'disabled':'')+' title="'+q+'">'+(detail?q:'Спросить')+(seen?checkedAnswer(c,k):'')+'</button>'
}
function fileOrder(v){
 const rank=f=>f.label==='Образование'?1:f.label==='Дата рождения'?2:3;
 return v.facts.map((_,i)=>i).sort((a,b)=>(a?rank(v.facts[a]):0)-(b?rank(v.facts[b]):0));
}
function interview(keep=false){
 const c=now(),v=visitor();
 if(!keep)foley('paper');
 const list=fileOrder(v).map(i=>askButton(c,i,true)).join('');
 panel('questions',title(v.name,(v.office?v.office+' · ':'')+'Вопросы · '+c.asked.length+' из 3')+
 adviceLine(c)+'<div class="choice-list">'+list+'</div>'+
 actions(btn('close','К арке','secondary'),btn('dossier','К досье',nextTool(c)?'secondary':'primary'),nextTool(c)||''),false,keep)
}
function dossier(keep=false){
 if(!keep)foley('paper');
 const c=now(),v=visitor();
 const rows=fileOrder(v).map(k=>{const f=v.facts[k];return '<tr><th scope="row">'+f.label+'</th><td data-caption="Досье">'+f.truth+'</td><td data-caption="Пропуск">'+(c.fields.includes(k)?printFact(c,k):'<span class="empty">—</span>')+'</td><td data-caption="'+(c.asked.includes(k)?'Ответ · ':'')+'">'+askButton(c,k,false)+'</td></tr>'}).join('');
 const last=c.asked.at(-1),spoken=keep&&last!==undefined;
 panel('dossier','<div class="dialog-head">'+img('book','')+'<div>'+title(v.name,(v.office?'Разовый пропуск · '+v.office:'Личное дело')+' · № '+c.serial)+'</div></div>'+
 '<div class="notice'+(spoken?' said':'')+'" role="status">'+(spoken?v.facts[last].question+' '+answered(c,last):'Сверьте три записи на пропуске. Можно задать до трёх вопросов по любым из семи строк.')+'</div>'+
 '<table class="dossier-table"><thead><tr><th>Сведения</th><th>Досье</th><th>Пропуск</th><th>Вопросы · '+c.asked.length+'/3</th></tr></thead><tbody>'+rows+'</tbody></table>'+
 adviceLine(c)+
 actions(btn('questions','К вопросам','secondary'),mirrorButton(c,'secondary'),clues(c).key==='test'?btn('antidote','Проверить облик'):'',btn('close','К арке',clues(c).key==='test'?'secondary':'primary')),true,keep)
}
function question(k){
 const c=now();
 if(!ask(c,k))return;
 foley(answer(c,k)===hiss?'hiss':'ask');save();say(answered(c,k));updateTools(c);
 if(view==='questions')interview(true);else dossier(true);
}
function help(){
 foley('paper');
 panel('help',title('Инструкция дежурного','Атриум Министерства')+
 '<div class="rules"><p>За смену к арке подойдут 12 разных посетителей. В следующую смену придут другие. Спешить не нужно. Разбор решений и совиная почта появятся в конце смены.</p>'+
 '<div class="rule">'+img('lookingglass','mini-mirror')+'<p><b>Восемь зарядов на 12 посетителей.</b> Первый вызов зеркала для каждого человека стоит один заряд. Пока человек у арки, возвращайтесь к осмотру бесплатно. Ведите зеркало мышью, пальцем или стрелками. Сверяйте признаки с памяткой. При проклятии зовите дежурного целителя. Бытовые чары безопасны.</p></div>'+
 '<div class="rule">'+img('book','')+'<p><b>Откройте досье.</b> В каждом досье семь записей. У сотрудников служебный пропуск. У гостей на разовом пропуске указаны отдел и цель визита. Сверьте с досье все три записи на пропуске, включая цель визита у гостей. Из-за устаревшей записи человека придётся направить в бюро, но сначала убедитесь, что перед вами владелец.</p></div>'+
 '<div class="rule">'+img('ink','')+'<p><b>Задайте до трёх вопросов.</b> Игра отметит расхождения с досье. Три точных ответа подтверждают личность. Две ошибки выдают двойника. Если в ответ слышно только змеиное шипение, сразу зовите авроров.</p></div>'+
 '<div class="rule">'+img('antidote','')+'<p><b>Берегите три флакона.</b> Один неверный ответ из трёх может означать оговорку, подмену или проклятие. Антидот проверяет только личность. Лиловая капля выдаст Оборотное зелье. Даже верные ответы не исключают проклятие.</p></div>'+
 '<div class="policies"><div><b>Вызвать целителя</b> — в зеркале виден признак проклятия. Лечение важнее исправления пропуска. За смену отвечает один целитель. Некоторые его коллеги могут прийти к арке как посетители. Сегодня дежурит '+HEALERS[scene.healer].name+'.</div><div><b>Вызвать авроров</b> — посетитель выдаёт себя за другого.</div><div><b>Отправить актуализировать пропуск</b> — владелец настоящий, проклятий нет, но запись расходится с досье.</div><div><b>Пропустить</b> — личность подтверждена, пропуск в порядке, проклятий нет.</div></div></div>'+
 actions(btn('gallery','Портреты','secondary'),btn('close','К проверке')))
}
function playChoice(c,choice,done){
 setBusy(true);Film.rest();
 $('face').src=assets[c.id];$('actor').classList.remove('arrive');
 $('stamp').dataset.verdict=choice;$('stamp').textContent=stamp[choice];
 stage.classList.add('attending');foley('approve');
 Film.play({...c,healer:scene.healer},choice,()=>{
  stage.classList.remove('attending');
  setBusy(false);done()
 })
}
function decide(choice){
 if(locked||!judge(scene,choice))return;
 save();playChoice(now(),choice,next)
}
function next(){
 if(!advance(scene))return;
 save();paintScore();
 if(scene.at===scene.cases.length){gameOver=true;foley('end');report(true);return}
 foley('next');showVisitor()
}
async function revisit(i){
 if(!gameOver||!scene.log[i])return;
 close();await showVisitor(i);playChoice(scene.cases[i],scene.log[i].choice,()=>report())
}
function journalRows(){
 return scene.log.length?'<div class="log">'+scene.log.map((e,i)=>{
  const c=scene.cases[i],name=CAST[c.id].name;
  if(!gameOver)return '<div class="record"><span>'+name+'</span><span>'+stamp[e.choice]+'</span></div>';
  const ok=expected(c)===e.choice;
  return '<details><summary><em class="'+(ok?'':'miss')+'">'+(ok?'Верно':'Ошибка')+'</em>'+name+'</summary>'+
   '<p>Выбрано «'+verbs[e.choice]+'».'+(ok?'':' Следовало выбрать «'+verbs[expected(c)]+'».')+' '+rationale(c)+'</p>'+
   '<div class="revisit">'+btn('scene-'+i,'Повторить сцену','ask')+(ok?'':btn('letter-'+i,'Открыть письмо','ask'))+'</div></details>'
 }).join('')+'</div>':'<p>Пока записей нет.</p>'
}
function logBook(){
 return '<div class="duty">В Мунго дежурит <b>'+HEALERS[scene.healer].name+'</b></div><div class="stats"><div><b>'+scene.log.length+'/'+scene.cases.length+'</b>Проверено</div>'+(gameOver?'<div><b>'+rightCount(scene)+'</b>Верно</div>':'')+'<div><b>'+mirrorLeft(scene)+'/'+mirrorLimit+'</b>Заряды зеркала</div><div><b>'+scene.phials+'/3</b>Антидот</div></div>'+journalRows()
}
function envelope(){
 return '<span class="envelope" aria-hidden="true">'+img('seal','')+'</span>'
}
function report(arrival=false){
 const n=rightCount(scene),mail=letters(scene),unread=mail.filter(l=>!scene.read.includes(l.i)).length;
 panel('end',img('crest')+title(n===scene.cases.length?'Безупречная смена':n>=scene.cases.length*.75?'Успешная смена':'Смена окончена','Журнал дежурного')+
 '<p>'+(n===scene.cases.length?'Все решения верны. Жалоб нет, а из Мунго уже прилетела сова.':'Откройте запись в журнале, чтобы узнать, что случилось с посетителем.')+'</p>'+
 (mail.length?btn('mail',envelope()+'<span>Совиная почта<small>'+(unread?'Непрочитанных писем — '+unread:'Все письма прочитаны')+'</small></span><b>›</b>','post'+(arrival?' delivery':'')):'')+
 logBook()+actions(btn('gallery','Портреты','secondary'),btn('replay','Начать новую смену')));
 if(arrival&&mail.length)setTimeout(()=>{if(view==='end')foley('mail')},420)
}
function mailbox(){
 const mail=letters(scene);foley('paper');
 panel('mail',title('Совиная почта','Корреспонденция за смену')+
 '<div class="letters">'+mail.map(({i,subject,from,duty},j)=>'<button data-action="letter-'+i+'" style="animation-delay:'+j*.055+'s" class="post delivery '+(scene.read.includes(i)?'seen':'')+'">'+envelope()+'<span>'+from+'<small>'+subject+(duty?' · За смену':' · № '+scene.cases[i].serial)+'</small></span><b>›</b></button>').join('')+'</div>'+
 actions(btn('summary','К итогам')))
}
function readLetter(i){
 const mail=letters(scene),j=mail.findIndex(l=>l.i===i);
 if(j<0)return;
 const l=mail[j],c=scene.cases[i];
 const heading=l.duty?'Дежурному у арки<br>Больница Святого Мунго':'Дежурному у арки · Пропуск № '+c.serial+'<br>'+CAST[c.id].name;
 if(!scene.read.includes(i)){scene.read.push(i);save()}
 foley('mail');
 panel('letter',title(l.subject,'Письмо '+(j+1)+' из '+mail.length)+'<div class="sheet"><div>'+heading+'</div>'+
 '<p>'+l.body+'</p><div class="signature">'+img('seal','')+l.from+'</div></div>'+
 actions(btn('mail','Вся почта','secondary'),j+1<mail.length?btn('letter-'+mail[j+1].i,'Следующее письмо'):btn('summary','К итогам')))
}
function journal(){
 foley('paper');panel('journal',title('Журнал смены','Министерство магии')+'<p>Разбор решений и письма появятся после последней проверки.</p>'+logBook()+
 actions(btn('gallery','Портреты','secondary'),btn('close','К арке'))+actions(btn('restart','Новая смена','secondary')))
}

const visitors=ids.filter(id=>!HEALERS[id]).concat(healerIds.filter(id=>HEALERS[id].offDutyGuest));
function gallery(){
 foley('paper');panel('gallery',title('Посетители','Архив Министерства · '+visitors.length+' досье')+
 '<p>Выберите портрет, чтобы узнать цель визита.</p>'+actions(btn('healers','Целители Мунго · '+healerIds.length,'secondary'))+
 '<div class="gallery">'+visitors.map(id=>btn('portrait-'+id,img(id,'')+CAST[id].name,'')).join('')+'</div>'+actions(btn('close',gameOver?'К итогам':'К арке')),true)
}
function staff(){
 foley('paper');
 const roster=[scene.healer,...healerIds.filter(k=>k!==scene.healer)];
 panel('staff',title('Целители Мунго','Больница Святого Мунго')+
 '<p class="schedule">На каждую смену назначают одного целителя. В свободные дни некоторые из них сами приходят к арке.</p>'+
 '<div class="gallery ward">'+roster.map(id=>
   btn('healer-'+id,img(healerArt(id),'')+'<span>'+HEALERS[id].name+'</span>'+(id===scene.healer?'<em>Дежурит</em>':''),'')
 ).join('')+'</div>'+actions(btn('gallery','Посетители','secondary'),btn('close',gameOver?'К итогам':'К арке')),true)
}
function healerPortrait(id){
 const medic=HEALERS[id];
 foley('paper');
 panel('healer',title(medic.name,'Больница Святого Мунго'+(id===scene.healer?' · На дежурстве':''))+
  img(healerArt(id),'portrait')+
  actions(btn('healers','Все целители','secondary'),
   CAST[id]?btn('portrait-'+id,'Досье посетителя','secondary'):'',
   btn('healer-'+healerIds[(healerIds.indexOf(id)+1)%healerIds.length],'Дальше')))
}
function portrait(id){
 const v=CAST[id];foley('paper');
 const special=id==='Damocles',guest=HEALERS[id]?.offDutyGuest;
 const footer=special?actions(btn('healers','Все целители','secondary'),btn('healer-'+id,'К портрету')):
  actions(btn('gallery','Все портреты','secondary'),guest?btn('healer-'+id,'В Мунго','secondary'):'',
   btn('portrait-'+visitors[(visitors.indexOf(id)+1)%visitors.length],'Дальше'));
 panel('portrait',title(v.name,v.office?'Разовый пропуск · '+v.office:'Архив Министерства')+img(v.id,'portrait')+
  '<p>'+v.facts[0].truth+'</p>'+(guest?'<p>Приходит по разовому пропуску в свободные от дежурства дни.</p>':'')+footer)
 if(!HEALERS[id])Film.preview(id)
}
function replay(){
 scene=newShift(scene);gameOver=false;close();save();foley('next');showVisitor();
}
function dismiss(){
 if(!escapeAllowed())return;
 if(view==='healer'||(view==='portrait'&&modal.querySelector('[data-action="healers"]'))){staff();return}
 if(view==='portrait'){gallery();return}
 if(view==='letter'){mailbox();return}
 if(gameOver){report();return}
 close()
}
modal.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
modal.addEventListener('click',e=>{
 if(e.target!==modal)return;
 const r=modal.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-action]');if(!b||b.disabled)return;
 const a=b.dataset.action;
 if(a==='skip'&&locked)return Film.skip();
 if(locked&&a!=='audio')return;
 if(a==='close')return dismiss();
 if(a==='audio'){quiet=!quiet;foley(quiet?'off':'on');paintAudio();save();if(!quiet)foley('paper');return}
 if(gameOver){
  if(a==='mail')return mailbox();
  if(a==='summary')return report();
  if(a.startsWith('letter-'))return readLetter(+a.slice(7));
  if(a.startsWith('scene-'))return revisit(+a.slice(6));
 }
 if(a==='gallery')return gallery();
 if(a==='healers')return staff();
 if(a.startsWith('healer-'))return healerPortrait(a.slice(7));
 if(a.startsWith('portrait-'))return portrait(a.slice(9));
 if(a==='restart')return panel('restart',title('Новая смена')+'<p>Дежурство примет другой целитель. У арки соберутся 12 других посетителей. Вы получите три флакона антидота. Записи текущей смены будут потеряны.</p>'+actions(btn('journal','Назад','secondary'),btn('replay','Начать новую смену')));
 if(a==='replay'&&['end','restart'].includes(view))return replay();
 if(gameOver||scene.log.length!==scene.at)return;
 if(a==='summon'&&view==='mirror'){
  close();return decide('heal')
 }
 if(a==='ask')return question(Number(b.dataset.key));
 const handler={journal,scan,dossier,questions:interview,antidote:potionPrompt,drink,help}[a];
 if(handler)return handler();
 if(Object.hasOwn(verbs,a))decide(a);
});
function showArchive(){
 if(locked)return;
 if(location.hash==='#portraits')gallery();
 else if(location.hash.startsWith('#portraits/')){
  const id=location.hash.slice('#portraits/'.length);
  if(id==='healers')staff();
  else if(id.startsWith('guest/')&&ids.includes(id.slice(6)))portrait(id.slice(6));
  else if(healerIds.includes(id))healerPortrait(id);
  else if(visitors.includes(id))portrait(id);
  else gallery()
 }
}
window.addEventListener('hashchange',showArchive);init().then(showArchive);
