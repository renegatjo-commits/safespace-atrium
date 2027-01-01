'use strict';
const assets=Object.fromEntries([...ids.filter(id=>!HEALERS[id]),...healerIds.map(healerArt),...[...new Set(healerIds.filter(id=>HEALERS[id].partner).map(coupleArt))].flatMap(id=>['Near'+id,'Kiss'+id]),...banterArt.filter(k=>k!=='CaradocReact'),'LeanRose','LeanLucilla','RoseLoop','LucillaLoop','JanusLoop','ArseniusLoop','AulusLoop','BellatrixLoop','ValdesLoop','VanessaLoop','VivienneLoop','VirsaviaLoop','GabrielLoop','GwendolynLoop','HelbertLoop','HestiaLoop','GramLoop','GiselleLoop','JosephineLoop','HippolytusLoop','JosefLoop','CoriolanLoop','CoriolanGlass','ChristopherLoop','LuciusLoop','MollyLoop','MorvranLoop','NeftidaLoop','ObsidianLoop','PetuniaLoop','ElstanLoop','TayalaLoop','TikhonLoop','PhoebusLoop','FenrirLoop','FergusLoop','SeamusLoop','EvelynLoop','XenophiliusLoop','LarundaLoop','PoppyLoop','RaymondLoop','TildaLoop','TristianLoop','EmmaVanityLoop','EmmaSquiggleLoop','OrlaLoop','EsmerLoop','WardFaces','JuliaLoop','AntoninLoop','ArmanLoop','AlexandriteLoop','AuroraLoop','AuroraPass','AlexandritePass',...ids.filter(x=>!['Rose','Lucilla','Janus','Arsenius','Aulus','Bellatrix','Valdes','Vanessa','Vivienne','Virsavia','Gabriel','Gwendolyn','Helbert','Hestia','Gram','Giselle','Josephine','Hippolytus','Josef','Coriolan','Christopher','Lucius','Molly','Morvran','Neftida','Obsidian','Petunia','Elstan','Tayala','Tikhon','Phoebus','Fenrir','Fergus','Seamus','Evelyn','Xenophilius','Larunda','Poppy','Raymond','Tilda','Tristian','EmmaVanity','EmmaSquiggle','Orla','Esmer','Julia','Antonin','Arman','Simona','Aurora','Alexandrite'].includes(x)).flatMap(x=>[x+'React',x+'Turn']),'SimonaMid','SimonaWatch',...maskArt,'OfficerL','OfficerR','Doctor','DoctorCast','Coat','PalmL','PalmR','GloveL','GloveR','Walk','book','ink','lookingglass','antidote','crest','hall','seal'].map(k=>[k,'art/'+({Aurora:'AuroraGate',AuroraPass:'Aurora'}[k]||k)+'.webp'+(['JanusHalf','JanusFold','JanusWait','JanusRoll'].includes(k)?'?v=portraits26':['Julia','JuliaLoop'].includes(k)?'?v=frames35':k==='BellatrixLoop'?'?v=bella32':k==='HestiaLoop'?'?v=flight29':k==='AlexandriteLoop'?'?v=avery13':['KissLucilla','KissRose','HelbertLoop'].includes(k)?'?v=banter1':['NearLucilla','NearRose'].includes(k)?'?v=likeness1':k==='PetuniaLoop'?'?v=petunia53':k==='Lucilla'?'?v=healers2':'')]));
assets.Janus=assets.Doctor;
const glyphs={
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
 view=k;modal.className=wide?'wide':'';
 modal.innerHTML=(escapeAllowed()?closeBtn:'')+html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=keep?scroll:0;
 if(!keep){let heading=$('modalTitle');heading.tabIndex=-1;heading.focus({preventScroll:true})}
}
function close(){putAwayGlass();modal.close();view=''}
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
// The pass and controls are independent of portrait loading.
// Only the current visitor can replace a preview or start a gesture.
let upcoming=null,stopPortraits=null;
function visitorImage(c,id){
  const image=new Image();
  image.id=id;image.alt=id==='face'?CAST[c.id].name:'';image.draggable=false;
  const badge=assets[c.id+'Pass'];
  if((badge||assets[c.id+'Loop'])&&id==='face')image.className='painted-guest';
  if(id==='face'&&(c.id==='Christopher'||c.id==='Lucius'||c.id==='Molly'||c.id==='Morvran'||c.id==='Neftida'||c.id==='Obsidian'||c.id==='Petunia'||c.id==='Elstan'||c.id==='Tayala'||c.id==='Tikhon'||c.id==='Phoebus'||c.id==='Fenrir'||c.id==='Fergus'||c.id==='Seamus'||c.id==='Evelyn'||c.id==='Xenophilius'||c.id==='Larunda'||c.id==='Poppy'||c.id==='Raymond'||c.id==='Tilda'||c.id==='Tristian'||c.id==='EmmaVanity'||c.id==='EmmaSquiggle'||c.id==='Orla'||c.id==='Esmer'))image.className+=' letter-guest';
  if(id==='face'&&c.id==='Lucius')image.dataset.gesture='bow';
  if(id==='face'&&c.id==='Molly')image.dataset.gesture='clock';
  if(id==='face'&&c.id==='Morvran')image.dataset.gesture='raven';
  if(id==='face'&&c.id==='Neftida')image.dataset.gesture='smoke';
  if(id==='face'&&c.id==='Obsidian')image.dataset.gesture='strap';
  if(id==='face'&&c.id==='Petunia')image.dataset.gesture='note';
  if(id==='face'&&c.id==='Elstan')image.dataset.gesture='calla';
  if(id==='face'&&c.id==='Tayala')image.dataset.gesture='dragon';
  if(id==='face'&&c.id==='Tikhon')image.dataset.gesture='snowflake';
  if(id==='face'&&c.id==='Phoebus')image.dataset.gesture='ace';
  if(id==='face'&&c.id==='Fenrir')image.dataset.gesture='wolf';
  if(id==='face'&&c.id==='Fergus')image.dataset.gesture='lantern';
  if(id==='face'&&c.id==='Seamus')image.dataset.gesture='notes';
  if(id==='face'&&c.id==='Evelyn')image.dataset.gesture='wand';
  if(id==='face'&&c.id==='Xenophilius')image.dataset.gesture='butterfly';
  if(id==='face'&&c.id==='Tilda')image.dataset.gesture='goggles';
  if(id==='face'&&c.id==='Esmer')image.dataset.gesture='tarot';
  if(id==='face'&&c.id==='Orla')image.dataset.gesture='dragon';
  if(id==='face'&&c.id==='EmmaSquiggle')image.dataset.gesture='quill';
  if(id==='face'&&c.id==='EmmaVanity')image.dataset.gesture='snitch';
  if(id==='face'&&c.id==='Tristian')image.dataset.gesture='pegasus';
  if(id==='face'&&c.id==='Raymond')image.dataset.gesture='caramel';
  if(id==='face'&&c.id==='Poppy')image.dataset.gesture='owlet';
  if(id==='face'&&c.id==='Larunda')image.dataset.gesture='sailboat';
  if(id==='face')Robe.fit(image,c.id);
  return image
}
function prepareVisitor(c){
 const images=['face','passportPhoto'].map(id=>{
  const image=visitorImage(c,id);
  image.fetchPriority='high';
  image.src=assets[c.id+'Pass']||assets[c.id];
  return image
 });
 return {c,images}
}
function miniature(id){
 return typeof smallPortraits!=='undefined'&&smallPortraits[id]?'data:image/webp;base64,'+smallPortraits[id]:''
}
// The small portrait bundle is optional and may arrive after the visitor.
function mountPortraits(pair){
 const {c,images}=pair,pack=$('miniatures'),retry=$('retryPortrait');
 let live=true,timer;
 const pending=new Map();
 function preview(){
  const url=miniature(c.id);
  if(!live||!url)return;
  for(const image of pending.values()){
   image.onload=()=>{
    if(!live||!pending.has(image.id))return;
    image.hidden=false;
    if(image.id==='face')retry.hidden=true
   };
   image.onerror=()=>{
    if(live&&image.id==='face'&&pending.has('face'))retry.hidden=false
   };
   image.src=url
  }
 }
 function finish(image){
  if(!live||!image.naturalWidth)return;
  image.onload=image.onerror=null;
  const small=pending.get(image.id);
  if(small)small.onload=small.onerror=null;
  pending.delete(image.id);
  $(image.id).replaceWith(image);
  if(image.id==='face'){
   retry.hidden=true;
   if(!gameOver)Film.wait(c.id)
  }
 }
 for(const image of images){
  if(image.complete&&image.naturalWidth){finish(image);continue}
  const small=visitorImage(c,image.id);
  small.hidden=true;
  $(image.id).replaceWith(small);
  pending.set(image.id,small);
  image.onload=()=>finish(image);
  image.onerror=()=>{
   image.onerror=null;
   const src=assets[c.id+'Pass']||assets[c.id];
   if(live&&!src.startsWith('data:'))image.src=src+(src.includes('?')?'&':'?')+'retry=1'
  };
  if(image.complete)image.onerror()
 }
 if(pending.size){
  preview();
  pack?.addEventListener('load',preview);
  timer=setTimeout(()=>{
   if(live&&pending.get('face')?.hidden)retry.hidden=false
  },2200)
 }
 return ()=>{
  live=false;
  clearTimeout(timer);
  retry.hidden=true;
  pack?.removeEventListener?.('load',preview);
  for(const image of images){
   const small=pending.get(image.id);
   if(!small)continue;
   image.onload=image.onerror=small.onload=small.onerror=null;
   image.removeAttribute('src')
  }
 }
}
function stopVisit(){
 stopPortraits?.();stopPortraits=null;
 Film.rest()
}
function retryPortrait(){
 if(locked||gameOver||scene.log.length!==scene.at)return;
 stopVisit();
 stopPortraits=mountPortraits(prepareVisitor(now()))
}
async function showVisitor(i=scene.at){
 clearMagic();stopVisit();
 const c=scene.cases[i],who=CAST[c.id];
 const pair=upcoming?.c===c?upcoming:null;
 upcoming=null;
 $('actor').classList.remove('depart','redirect');
 $('serial').textContent='№ '+c.serial;
 if(who.registry)$('serial').innerHTML='№ '+c.serial+registrySeal(who.registry);
 $('name').textContent=who.name;
 $('office').textContent=who.office||'Министерство магии';
 $('passKind').textContent=who.office?'Разовый пропуск':'Служебный пропуск';
 $('pass').classList.toggle('guest',!!who.office);
 $('fields').innerHTML=c.fields.map(k=>{const val=printFact(c,k);return '<dt>'+who.facts[k].label+'</dt><dd class="'+(val.length>30?'longer':val.length>22?'long':'')+'">'+val+'</dd>'}).join('');
 $('pass').classList.remove('sendBack');$('stamp').textContent='';$('actor').classList.remove('reveal');
 if(c.tested)sayTest(c);
 else if(c.casts||examined(c).length)say(readSpell(c)[1],'detection');
 else if(c.mask==='Serpent'||c.serial%7===0)say('Молча протягивает пропуск.');
 else say('«'+who.hello+'»');
 paintScore();updateTools(c);
 animate($('actor'),'arrive');animate($('pass'),'deal');
 stage.classList.remove('vacant');
 setBusy(false);
 stopPortraits=mountPortraits(pair||prepareVisitor(c));
 if(!gameOver){
  if(scene.cases[i+1])upcoming=prepareVisitor(scene.cases[i+1]);
  if(window.self===window.top)$('actor').scrollIntoView?.({block:'nearest',inline:'nearest',behavior:'instant'})
 }
}
let magicTimer;
function clearMagic(){
 clearTimeout(magicTimer);
 const spell=$('spell');
 spell.classList.remove('cast');
 spell.textContent='';
 spell.style.removeProperty('--fx')
}
function magic(color){
 clearMagic();
 if(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const spell=$('spell');spell.style.setProperty('--fx',color);
 spell.innerHTML=Array.from({length:26},()=>{let a=Math.random()*2*Math.PI,r=50+rand(235);return '<b style="--x:'+Math.round(Math.cos(a)*r)+'px;--y:'+Math.round(Math.sin(a)*r)+'px;animation-delay:'+rand(150)+'ms">✦</b>'}).join('');
 animate(spell,'cast');
 // Sparks last 1150 ms with up to 150 ms of stagger. An animationend event
 // may never fire if the motion preference changes during the spell.
 magicTimer=setTimeout(clearMagic,1350);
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
 ["Дать заключение о клятве на крови",["Меня пригласили дать заключение о клятве на крови","Меня пригласили дать заключение о клятву на крови"]],
 ["Оспорить экспертизу родства",["Хочу оспорить экспертизу родства"]],
 ["Частный консультант",["Я даю частные консультации","Я даю частные консультаций"]],
 ["Судебный эксперт",["Я судебный эксперт"]],
 ["Магия крови",["Моя специальность — магия крови","Моя специальность — магией крови"]],
 ["Магия разума",["Я специализируюсь на магии разума"]],
 ["Заказать портключ в заповедник",["Хочу заказать портключ в заповедник","Хочу заказать портключ в заповеднике"]],
 ["Вернуть портключ из питомника",["Мне бы вернуть портключ из питомника","Мне бы вернуть портключ из питомнику"]],
 ["Семейный заповедник",["Работаю в нашем семейном заповеднике","Работаю в нашем семейному заповеднике"]],
 ["Частный питомник",["Работаю в частном питомнике","Работаю в частным питомнике"]],
 ["Девон",["В Девоне, в Дартмуре","В Девоне, в Дартмура"]],
 ["Дорсет",["В графстве Дорсет","В графства Дорсет"]],
 ["Уход за магическими существами",["Уход за магическими существами. Я всегда приходила на урок первой","Уход за магическим существами. Я всегда приходила на урок первой"]],
 ["Травология",["Больше всего я любила травологию","Больше всего я любила травологией"]],
 ["Получить допуск на брифинг",["Я за допуском на брифинг","Я за допуском на брифинге"]],
 ["Запросить интервью с министром",["Хочу взять интервью у министра"]],
 ["Репортёр",["Работаю репортёром в редакции","Работаю репортёром в редакцию"]],
 ["Завитушка",["В школьной газете я подписывалась «Завитушка»","В школьной газеты я подписывалась «Завитушка»"]],
 ["Клякса",["В школьной газете я подписывалась «Клякса»"]],
 ["Получить допуск к финалу",["Я за допуском к финалу","Я за допуском к финала"]],
 ["Уточнить дату отбора в сборную",["Хочу уточнить дату отбора в сборную"]],
 ["Валькирия",["В школе меня звали Валькирией","В школе меня звали Валькирию"]],
 ["Амазонка",["В школе меня звали Амазонкой"]],
 ["Согласовать перелёт табуна",["Пришёл согласовать перелёт табуна","Пришёл согласовать перелётом табуна"]],
 ["Оформить маршрут крылатой упряжки",["Хочу оформить маршрут крылатой упряжки"]],
 ["Крылатые кони",["Мы разводим крылатых коней","Мы разводим крылатым коням"]],
 ["Гиппогрифы",["Мы разводим гиппогрифов"]],
 ["Карта маршрута",["Я приложил карту маршрута","Я приложил карте маршрута"]],
 ["Список наездников",["Я приложил список наездников"]],
 ["Оспорить поимку снитча соперником",["Хочу оспорить поимку снитча соперником","Хочу оспорить поимку снитчу соперником"]],
 ["Подать жалобу на судью",["Хочу подать жалобу на судью"]],
 ["Груша, волос единорога",["Из груши, с волосом единорога","Из груши, с волосом единорогу"]],
 ["Яблоня, волос единорога",["Из яблони, с волосом единорога"]],
 ["Заказать портключ на аукцион",["Хочу заказать портключ на благотворительный аукцион","Хочу заказать портключ на благотворительный аукциону"]],
 ["Оформить поездку для сирот",["Оформляю поездку для сирот"]],
 ["Камбрия",["В Камбрии, в Озёрном крае","В Камбрие, в Озёрном крае"]],
 ["Суррей",["В графстве Суррей"]],
 ["Художники и музыканты",["Мы помогаем художникам и музыкантам","Мы помогаем художникам и музыкантов"]],
 ["Актёры и драматурги",["Мы помогаем актёрам и драматургам"]],
 ["Запросить сведения о нарглах",["Хочу запросить сведения о нарглах","Хочу запросить сведения о нарглам"]],
 ["Оформить пропуск для «Придиры»",["Хочу оформить пропуск для «Придиры»"]],
 ["Владелец и редактор",["Я владелец и редактор журнала","Я владелец и редактор журналу"]],
 ["Внештатный автор",["Я внештатный автор"]],
 ["Журнал «Придира»",["Я из редакции журнала «Придира»","Я из редакцие журнала «Придира»"]],
 ["Газета «Ежедневный пророк»",["Я из газеты «Ежедневный пророк»","Я из газете «Ежедневный пророк»"]],
 ["Английский и корнский",["На английском и корнском","На английском и корнским"]],
 ["Английский и валлийский",["На английском и валлийском"]],
 ["Подключить камин за кулисами",["Хочу подключить камин за кулисами","Хочу подключить камин за кулисах"]],
 ["Закрыть доступ в гримёрную",["Мне нужно закрыть доступ в гримёрную"]],
 ["Певица",["Я певица. Сама пишу песни","Я певица. Сама пишу песня"]],
 ["Пианистка",["Я пианистка"]],
 ["Гитара",["На гитаре. Всегда беру её с собой","На гитаре. Всегда беру её с себе"]],
 ["Флейта",["Играю на флейте"]],
 ["Бары и частные вечера",["В барах и на частных вечерах","В барах и на частным вечерах"]],
 ["Концертные залы",["Обычно в концертных залах"]],
 ["Оформить портключ для гастролей",["Хочу оформить портключ для гастролей","Хочу оформить портключ для гастролям"]],
 ["Сменить место прибытия группы",["Нужно сменить место прибытия нашей группы"]],
 ["Музыкант",["Я музыкант. Играю в пабах, пишу песни","Я музыкант. Играю в пабов, пишу песни"]],
 ["Звукорежиссёр",["Работаю звукорежиссёром"]],
 ["Скрипка",["Везу скрипку. Осторожнее с футляром","Везу скрипку. Осторожнее с футлярам"]],
 ["Виолончель",["Везу виолончель"]],
 ["Британия и Ирландия",["По Британии и Ирландии","По Британии и Ирландие"]],
 ["Британия и Франция",["По Британии и Франции"]],
 ["Узнать о работе в ночную смену",["Хотел узнать, есть ли работа в ночную смену","Хотел узнать, есть ли работа в ночную смене"]],
 ["Записаться в бригаду грузчиков",["Хочу записаться в бригаду грузчиков"]],
 ["Безработный",["Пока без работы","Пока без работу"]],
 ["Работает по найму",["Работаю по найму"]],
 ["Сторож",["Ищу место сторожа","Ищу место сторожу"]],
 ["Курьер",["Хочу работать курьером"]],
 ["Охрана заведений",["Охранял заведения. В основном по ночам","Охранял заведения. В основном по ночами"]],
 ["Доставка посылок",["Развозил посылки"]],
 ["Корк",["В Корке, в Ирландии","В Корке, в Ирландие"]],
 ["Дублин",["В Дублине"]],
 ["Лондон",["Теперь живу в Лондоне","Теперь живу в Лондони"]],
 ["Бристоль",["Сейчас живу в Бристоле"]],
 ["Сообщить о нападении на лагерь",["На наш лагерь напали. Хочу подать заявление","На наш лагерь напали. Хочу подать заявлением"]],
 ["Опознать напавшего на лагерь",["Меня вызвали опознать одного из нападавших"]],
 ["36 лет",["Мне тридцать шесть лет","Мне тридцать шесть года"]],
 ["37 лет",["Мне тридцать семь лет"]],
 ["Перед рассветом",["Перед самым рассветом","Перед самым рассвета"]],
 ["После заката",["Сразу после заката"]],
 ["У старой мельницы",["У старой мельницы. Там и ночевали","У старой мельницу. Там и ночевали"]],
 ["У каменного моста",["У каменного моста. Там и ночевали"]],
 ["Трое в масках",["Я видел троих. Все в масках","Я видел троим. Все в масках"]],
 ["Двое в масках",["Двоих видел. Оба в масках"]],
 ["Медная пряжка",["Медную пряжку. Вот она","Медную пряжку. Вот оно"]],
 ["Кожаная перчатка",["Кожаную перчатку. Вот она"]],
 ["В сторону реки",["Следы вели к реке","Следы вели к реки"]],
 ["В сторону тракта",["Следы вели к тракту"]],
 ["Сдать колоду с краплёными тузами",["Я принёс колоду с краплёными тузами","Я принёс колоду с краплёным тузами"]],
 ["Проверить монеты из выигрыша",["Хочу проверить монеты из выигрыша"]],
 ["Наёмник",["Я наёмник. Берусь за разную работу","Я наёмник. Берусь за разной работу"]],
 ["Частный сыщик",["Я частный сыщик"]],
 ["Пиковый туз",["В колоде два пиковых туза","В колоде два пиковых тузов"]],
 ["Червовый туз",["Червовый туз. В двух экземплярах"]],
 ["Красная с узором",["Красная, с мелким узором","Красная, с мелким узора"]],
 ["Синяя с узором",["Синяя, с мелким узором"]],
 ["Точка у края",["У самого края стоит точка","У самого краю стоит точка"]],
 ["Черта в углу",["В углу короткая черта"]],
 ["После партии",["Уже после партии. Поздновато","Уже после партию. Поздновато"]],
 ["Во время раздачи",["Ещё во время раздачи"]],
 ["Согласовать обмен зельеварами",["Хочу согласовать обмен зельеварами","Хочу согласовать обмен зельеварам"]],
 ["Согласовать лекции в Хогвартсе",["Мне нужно согласовать лекции в Хогвартсе"]],
 ["33 года",["Мне тридцать три года","Мне тридцать три лет"]],
 ["34 года",["Мне тридцать четыре года"]],
 ["Колдовстворец",["Я веду занятия в Колдовстворце","Я веду занятия в Колдовстворца"]],
 ["Преподаватель зельеварения",["Я преподаватель зельеварения","Я преподаватель зельеварению"]],
 ["Преподаватель чар",["Я преподаватель чар"]],
 ["Варка зелий на заказ",["Варю зелья на заказ. Рецепты свои","Варю зелья на заказ. Рецепты свой"]],
 ["Оценка артефактов",["Оцениваю артефакты"]],
 ["Один семестр",["На один семестр, до экзаменов","На один семестр, до экзаменам"]],
 ["Два семестра",["На два семестра"]],
 ["Охлаждающее зелье",["Охлаждающее. Не ставьте рядом с чаем","Охлаждающее. Не ставьте рядом с чая"]],
 ["Согревающее зелье",["Согревающее зелье"]],
 ["Согласовать вывоз чешуи дракона",["Нужно согласовать вывоз чешуи дракона","Нужно согласовать вывоз чешуи дракону"]],
 ["Получить пропуск в резервацию",["Мне нужен пропуск в резервацию"]],
 ["Драконолог",["Я драконолог. Перчатки показать?","Я драконолог. Перчаткам показать?"]],
 ["Орнитолог",["Я орнитолог"]],
 ["Артефактолог",["По второй специальности я артефактолог","По второй специальность я артефактолог"]],
 ["Алхимик",["По второй специальности я алхимик"]],
 ["Международная конфедерация магов",["Под эгидой Международной конфедерации магов","Под эгидой Международной конфедерации магам"]],
 ["Министерство магии Франции",["Под эгидой Министерства магии Франции"]],
 ["Шесть чешуек",["Шесть чешуек. Каждая под своим номером","Шесть чешуек. Каждая под свой номером"]],
 ["Восемь чешуек",["Восемь чешуек"]],
 ["Стальной футляр",["В стальной футляр. Он на двух защёлках","В стальной футляр. Он на двух защёлки"]],
 ["Деревянная шкатулка",["В деревянную шкатулку"]],
 ["Согласовать маршрут катафалка",["Мне нужно согласовать маршрут катафалка","Мне нужно согласовать маршрут катафалку"]],
 ["Зарегистрировать новый катафалк",["Хочу зарегистрировать новый катафалк"]],
 ["31 год",["Мне тридцать один год","Мне тридцать один лет"]],
 ["32 года",["Мне тридцать два года"]],
 ["Похоронное бюро",["В похоронном бюро","В похоронным бюро"]],
 ["Мастерская надгробий",["В мастерской надгробий"]],
 ["Управляющий бюро",["Я управляю бюро. За расписание отвечаю лично","Я управляю бюро. За расписанием отвечаю лично"]],
 ["Распорядитель церемоний",["Я распорядитель церемоний"]],
 ["Уэльс",["В Уэльсе. Адрес есть в заявке","В Уэльсе. Адрес есть в заявки"]],
 ["Шотландия",["В Шотландии"]],
 ["Схема проезда",["Схему проезда. В двух экземплярах","Схему проезда. В двух экземпляров"]],
 ["Копия лицензии",["Копию лицензии"]],
 ["Совой в бюро",["Пришлите сову в бюро. Желательно до полудня","Пришлите сову в бюро. Желательно до полудню"]],
 ["Лично в отделе",["Заберу лично в отделе"]],
 ["Заказать портключ для доставки лекарств",["Мне нужен портключ для доставки лекарств","Мне нужен портключ для доставке лекарств"]],
 ["Перенести отправку лекарств",["Хочу перенести отправку лекарств на завтра"]],
 ["21 год",["Мне двадцать один год","Мне двадцать один лет"]],
 ["США",["Я приехала из США. Всё есть в заявлении","Я приехала из США. Всё есть в заявление"]],
 ["Канада",["Я приехала из Канады"]],
 ["Сквиб",["Я сквиб. Чары на этой записке чужие","Я сквиб. Чары на этой записки чужие"]],
 ["Волшебница",["Я волшебница"]],
 ["Аптека Джиггера",["В аптеке Джиггера","В аптеки Джиггера"]],
 ["Администратор-продавец",["По договору я администратор-продавец","По договоре я администратор-продавец"]],
 ["Накладная",["Накладную. Она у меня в кармане","Накладную. Она у меня в карман"]],
 ["Опись груза",["Я приложила опись груза"]],
 ["Подать заявку на ЖАБА по рунам",["Хочу сдать ЖАБА по древним рунам. Принёс заявку","Хочу сдать ЖАБА по древним рунах. Принёс заявку"]],
 ["Запросить список тем по зельям",["Мне нужен список тем по зельям"]],
 ["Совой в Хогвартс",["Пусть пришлют с совой прямо в Хогвартс","Пусть пришлют с совой прямо в Хогвартсе"]],
 ["Лично в комиссии",["Заберу ответ в комиссии сам"]],
 ["Записаться на экзамен",["Хочу записаться на экзамен по трансгрессии","Хочу записаться на экзамен по трансгрессию"]],
 ["Перенести урок трансгрессии",["Мне нужно перенести урок трансгрессии"]],
 ["17 лет",["Мне семнадцать лет","Мне семнадцать года"]],
 ["18 лет",["Мне восемнадцать лет"]],
 ["1980 год",["В 1980 году","В 1980 года"]],
 ["1981 год",["В 1981 году"]],
 ["Похоронное бюро E.L.M.",["В похоронном бюро E.L.M.","В похоронным бюро E.L.M."]],
 ["Похоронное бюро E.M.L.",["В похоронном бюро E.M.L."]],
 ["Передать жалобу духа на эпитафию",["Передать жалобу духа на собственную эпитафию","Передать жалобу духа на собственную эпитафии"]],
 ["Найти родных призрака из склепа",["Разыскиваю родных призрака из склепа"]],
 ["Владелец похоронного бюро",["Я владею похоронным бюро","Я владею похоронного бюро"]],
 ["Управляющий кладбищем",["Я управляю кладбищем"]],
 ["E.L.M.",["В реестре оно значится как E.L.M.","В реестра оно значится как E.L.M."]],
 ["E.M.L.",["В реестре оно значится как E.M.L."]],
 ["Закрыть детям доступ к сети",["Хочу закрыть детям доступ к каминной сети","Хочу закрыть детям доступ к каминную сети"]],
 ["Проверить адрес «Норы» в сети",["Мне нужно проверить адрес «Норы» в каминной сети"]],
 ["28 лет",["Мне двадцать восемь лет","Мне двадцать восемь года"]],
 ["29 лет",["Мне двадцать девять лет"]],
 ["Домохозяйка",["Я написала, что веду домашнее хозяйство","Я написала, что веду домашнюю хозяйство"]],
 ["Портниха",["Я указала, что работаю портнихой"]],
 ["«Нора»",["Дом записан в реестре как «Нора»","Дом записан в реестра как «Нора»"]],
 ["«Ивовая роща»",["В реестре он записан как «Ивовая роща»"]],
 ["Совой на дом",["Пришлите мне ответ домой с совой","Пришлите мне ответ домой с сову"]],
 ["Лично в управлении",["Заберу его сама в управлении"]],
 ["Подключить к сети новое поместье",["Хочу подключить новое поместье к каминной сети","Хочу подключить новое поместье к каминному сети"]],
 ["Сменить владельца камина",["Хочу сменить владельца камина в реестре"]],
 ["25 лет",["Мне двадцать пять лет","Мне двадцать пять года"]],
 ["Недвижимость",["Я вкладываю средства в недвижимость","Я вкладываю средства в недвижимости"]],
 ["Издательское дело",["В издательское дело"]],
 ["Собственник",["Поместье принадлежит мне","Поместье принадлежат мне"]],
 ["Представитель владельца",["Я представляю интересы владельца"]],
 ["Большая гостиная",["В большой гостиной","В большом гостиной"]],
 ["Зимний сад",["В зимнем саду"]],
 ["Только для семьи",["Только членам моей семьи","Только членам моей семье"]],
 ["Для всех гостей",["Всем гостям без исключения"]],
 ["План дома",["К заявке я приложил план дома","К заявки я приложил план дома"]],
 ["План участка",["План участка"]],
 ["Заявить о шантаже письмами",["Я по поводу шантажа. Мне присылают письма с угрозами","Я по поводу шантаже. Мне присылают письма с угрозами"]],
 ["Опознать брошь покровительницы",["Меня попросили опознать брошь моей покровительницы"]],
 ["22 года",["Мне двадцать два года","Мне двадцать два лет"]],
 ["23 года",["Мне двадцать три года"]],
 ["14:30",["На половину третьего","На половине третьего"]],
 ["15:30",["На половину четвёртого"]],
 ["От своего имени",["От своего имени","От своего имя"]],
 ["По доверенности",["По доверенности, от имени подруги"]],
 ["Два письма",["В описи два письма","В описи два писем"]],
 ["Три письма",["Я указал три письма"]],
 ["Подлинники",["К заявлению прилагаю подлинники","К заявление прилагаю подлинники"]],
 ["Копии",["Только копии"]],
 ["Лично в Аврорате",["Я сам заберу ответ в Аврорате. Так надёжнее","Я сам заберу ответ в Аврората. Так надёжнее"]],
 ["Совиной почтой",["Пришлите мне ответ с совой"]],
 ["Оформить поставки из Парижа",["Оформляю поставки из Парижа","Оформляю поставки из Парижу"]],
 ["Согласовать открытие филиала",["Я здесь по поводу открытия филиала"]],
 ["Макнейр",["При рождении я носил фамилию Макнейр","При рождение я носил фамилию Макнейр"]],
 ["Макмиллан",["В свидетельстве записано «Макмиллан»"]],
 ["56 лет",["Мне пятьдесят шесть лет","Мне пятьдесят шесть года"]],
 ["54 года",["Пятьдесят четыре года"]],
 ["Владелец",["Я владелец фирмы","Я владелец фирмой"]],
 ["Управляющий",["Я управляю делами фирмы"]],
 ["Сеть магических магазинов",["У нас сеть магических магазинов","У нас сеть магическими магазинами"]],
 ["Торговый дом",["Я представляю торговый дом"]],
 ["Париж",["В Париже","В Парижу"]],
 ["Лион",["В Лионе"]],
 ["Опись товаров",["К заявке я приложил опись товаров","К заявки я приложил опись товаров"]],
 ["Копия договора",["Копию договора"]],
 ["Прочесть руны на улике",["Меня попросили прочесть руны на улике","Меня попросили прочесть руны на улики"]],
 ["Уточнить перевод завещания",["Нужно уточнить перевод завещания"]],
 ["Хогвартс",["Преподаю в Хогвартсе","Преподаю в Хогвартса"]],
 ["24 года",["Мне двадцать четыре года","Мне двадцать четыре лет"]],
 ["26 лет",["Мне двадцать шесть лет"]],
 ["Древние руны",["Читаю лекции по древним рунам","Читаю лекции по древним рунах"]],
 ["Нумерология",["Веду курс нумерологии"]],
 ["Приглашённый эксперт",["Меня пригласили в качестве эксперта","Меня пригласили в качестве эксперту"]],
 ["Свидетель",["Я выступаю свидетелем"]],
 ["Серебряный перстень",["В описи значится серебряный перстень","В описи значатся серебряный перстень"]],
 ["Бронзовый браслет",["В описи значится бронзовый браслет"]],
 ["11:30",["На половину двенадцатого","На половине двенадцатого"]],
 ["12:30",["На половину первого"]],
 ["Передать отчёт о рикошете чар",["Меня попросили передать отчёт о рикошете чар","Меня попросили передать отчёт о рикошета чар"]],
 ["Уточнить число пострадавших",["Мне нужно уточнить число пострадавших"]],
 ["Колдомедик-стажёр",["Я пока на должности колдомедика-стажёра","Я пока на должносте колдомедика-стажёра"]],
 ["Больница Святого Мунго",["В больнице Святого Мунго","В больницы Святого Мунго"]],
 ["Больничное крыло Хогвартса",["В больничном крыле Хогвартса"]],
 ["Недуги от заклятий",["В отделении недугов от заклятий","В отделение недугов от заклятий"]],
 ["Волшебные вирусы",["В отделении волшебных вирусов","В отделение волшебных вирусов"]],
 ["Передать заключение о побочном действии чар",["Я принёс заключение о побочном действии чар","Я принёс заключение о побочном действия чар"]],
 ["Подать заявку на испытание чар",["Подаю заявку на испытание чар"]],
 ["Ранения от живых существ",["В отделении ранений от живых существ","В отделение ранений от живых существ"]],
 ["Передать пробу яда из кубка",["Я принесла пробу яда из кубка","Я принесла пробу яда из кубке"]],
 ["Опознать отравленное вино",["Меня вызвали опознать отравленное вино"]],
 ["Отравления растениями и зельями",["В отделении отравлений растениями и зельями","В отделении отравлений растениями и зельям"]],
 ["Целитель",["Работаю целителем","Работаю целителя"]],
 ["Аврор, наставник стажёров",["Я аврор, обучаю стажёров","Я аврор, обучаю стажёрам"]],
 ["Шеффилд",["В Шеффилде","В Шеффилда"]],
 ["Ливерпуль",["В Ливерпуле"]],
 ["Владелец аптеки «Slug & Jigger's»",["Я владелец аптеки «Slug & Jigger's»","Я владелец аптеке «Slug & Jigger's»"]],
 ["Зельеварение",["Преподавал зельеварение"]],
 ["Опознать похищенный медальон",["Я пришёл на опознание похищенного медальона","Я пришёл на опознании похищенного медальона"]],
 ["Владелец магазина «Горбин & Бёрк»",["Мне принадлежит магазин «Горбин & Бёрк»","Мне принадлежат магазин «Горбин & Бёрк»"]],
 ["Ликвидатор заклинаний в Гринготтсе",["Я работаю ликвидатором заклинаний в Гринготтсе"]],
 ["Открыть камин для гостей бала",["Прошу открыть камин для гостей бала","Прошу открыть камин для гостей балу"]],
 ["Отключить камин в бальном зале",["Хочу отключить камин в бальном зале"]],
 ["Согласовать отлов мантикоры",["Я пришёл согласовать отлов мантикоры","Я пришёл согласовать отлов мантикоре"]],
 ["Подать план укрепления вольеров",["Хочу подать план укрепления вольеров"]],
 ["Проверить партию оберегов",["Я принесла на проверку партию оберегов","Я принесла на проверке партию оберегов"]],
 ["Заявить о подделке амулетов",["Я пришла заявить о подделке амулетов"]],
 ["Магический Лондон, подвал",["В магической части Лондона, в подвале","В магической части Лондона, в подвала"]],
 ["Магический Лондон, мансарда",["В магической части Лондона, в мансарде"]],
 ["Колдовстворец, факультет Дажбога",["В Колдовстворце, на факультете Дажбога","В Колдовстворце, на факультета Дажбога"]],
 ["Институт Дурмстранг",["В институте Дурмстранг","В института Дурмстранг"]],
 ["Магическое кольцо",["Я колдую с помощью кольца","Я колдую с помощью кольцом"]],
 ["Магический браслет",["Я колдую с помощью браслета"]],
 ["Сверить клеймо на табакерке",["Хочу сверить клеймо на табакерке","Хочу сверить клеймо на табакерки"]],
 ["Проверить подпись на гравюре",["Хочу проверить подпись на гравюре"]],
 ["Ученица оценщика антиквариата",["Я учусь у оценщика магического антиквариата","Я учусь у оценщика магического антиквариату"]],
 ["Ученица реставратора антиквариата",["Я учусь у реставратора магического антиквариата"]],
 ["Орешник, перо феникса",["Из орешника, с пером феникса","Из орешника, с пером фениксу"]],
 ["Ива, перо феникса",["Из ивы, с пером феникса"]],
 ["Сообщить о привороте в кафе",["Я пришла сообщить о привороте в кафе","Я пришла сообщить о привороту в кафе"]],
 ["Вызвать бригаду в чайную",["Мне нужно вызвать бригаду в чайную"]],
 ["Кафе мадам Паддифут",["Работаю в кафе у мадам Паддифут","Работаю в кафе к мадам Паддифут"]],
 ["Кондитерская «Сладкое королевство»",["Я работаю в кондитерской «Сладкое королевство»"]],
 ["Граб, волос единорога, 10 дюймов",["Граб и волос единорога. Десять дюймов","Граб и волос единорога. Десять дюйма"]],
 ["Граб, волос единорога, 12 дюймов",["Граб и волос единорога. Двенадцать дюймов"]],
 ["Определить вид чар по ожогу",["Меня попросили определить по ожогу, какие чары применили","Меня попросили определить по ожога, какие чары применили"]],
 ["Передать заключение о ране",["Мне нужно передать аврорам заключение о ране"]],
 ["Кизил, волос вейлы, 13 дюймов",["Кизил и волос вейлы. Тринадцать дюймов","Кизил и волос вейлы. Тринадцать дюйма"]],
 ["Кизил, волос вейлы, 11 дюймов",["Кизил и волос вейлы. Одиннадцать дюймов"]],
 ["«Кенмарские коршуны»",["Представляю «Кенмарских коршунов»"]],
 ["Заказать портключ для больного",["Хочу заказать портключ для больного","Хочу заказать портключ для больному"]],
 ["Вернуть аварийный портключ",["Мне нужно вернуть аварийный портключ"]],
 ["Сдать снитч на проверку",["Я принесла снитч на проверку","Я принесла снитч на проверке"]],
 ["Заявить о порче метлы",["Хочу заявить о порче метлы"]],
 ["Ловец",["На позиции ловца","На позиции ловцу"]],
 ["Охотник",["На позиции охотника","На позиции охотнике"]],
 ["Сообщить о нашествии мандрагор",["Я пришёл сообщить о нашествии мандрагор","Я пришёл сообщить о нашествие мандрагор"]],
 ["Вызвать помощь в оранжерею",["Хочу вызвать помощь в оранжерею"]],
 ["Грецкий орех, сердечная жила дракона",["Из грецкого ореха, с сердечной жилой дракона","Из грецкого ореха, с сердечной жилой дракону"]],
 ["Грецкий орех, перо феникса",["Из грецкого ореха, с пером феникса"]],
 ["Сапсан",["Мой патронус принимает форму сапсана","Мой патронус принимает форму сапсану"]],
 ["Пустельга",["Мой патронус принимает форму пустельги"]],
 ["Опознать поддельный антидот",["Меня пригласили на опознание поддельного антидота","Меня пригласили на опознании поддельного антидота"]],
 ["Проверить пломбы на флаконах",["Мне нужно проверить пломбы на флаконах"]],
 ["Ива, волос вейлы, 10 дюймов",["Ива с волосом вейлы. Десять дюймов","Ива с волосом вейле. Десять дюймов"]],
 ["Ива, волос единорога, 10 дюймов",["Ива с волосом единорога. Десять дюймов"]],
 ["Академия магии Шармбатон",["Я окончила академию магии Шармбатон","Я окончила академии магии Шармбатон"]],
 ["Уточнить дату ЖАБА по чарам",["Я хотела уточнить дату ЖАБА по чарам","Я хотела уточнить дату ЖАБА по чарах"]],
 ["Получить дубликат диплома СОВ",["Мне нужен дубликат диплома СОВ"]],
 ["Серебристо-белая волчица",["У меня серебристо-белая волчица","У меня серебристо-белый волчица"]],
 ["Серебристо-белая лисица",["У меня серебристо-белая лисица"]],
 ["Седьмой курс",["Уже на седьмом курсе","Уже на седьмом курса"]],
 ["Шестой курс",["На шестом курсе"]],
 ["Сообщить о взрыве котла на кухне",["Я пришёл сообщить о взрыве котла на кухне","Я пришёл сообщить о взрыве котла на кухни"]],
 ["Вызвать бригаду на кухню Мунго",["Мне нужно вызвать бригаду на кухню Мунго"]],
 ["Согласовать перевозку партии противоядия",["Мне нужно согласовать перевозку партии противоядия","Мне нужно согласовать перевозку партию противоядия"]],
 ["Отозвать разрешение на перевозку",["Я пришёл отозвать разрешение на перевозку"]],
 ["Грецкий орех, жила дракона, 9¼ дюйма",["Грецкий орех с сердечной жилой дракона. Девять с четвертью дюймов","Грецкий орех с сердечной жилой дракона. Девять с четвертью дюйма"]],
 ["Грецкий орех, жила дракона, 10¼ дюйма",["Грецкий орех с сердечной жилой дракона. Десять с четвертью дюймов"]],
 ["Защитить гиппогрифа на слушании",["Я пришёл защитить гиппогрифа на слушании","Я пришёл защитить гиппогрифа на слушанию"]],
 ["Подать отчёт об укусе химеры",["Мне нужно подать отчёт об укусе химеры"]],
 ["Граб, сердечная жила дракона, 14 дюймов",["Граб, внутри сердечная жила дракона. Четырнадцать дюймов","Граб, внутри сердечная жила дракона. Четырнадцать дюйма"]],
 ["Граб, сердечная жила дракона, 12 дюймов",["Граб, внутри сердечная жила дракона. Двенадцать дюймов"]],
 ["Академия Шармбатон",["В академии Шармбатон"]],
 ["Гоббледук",["Владею гоббледуком","Владею гоббледука"]],
 ["Русалочий",["Владею русалочьим"]],
 ["Помощница зельевара",["Я помогаю зельевару"]],
 ["Колдомедик",["Работаю колдомедиком","Работаю колдомедика"]],
 ["Заведующий отделением",["Заведую отделением","Заведую отделения"]],
 ["Старший целитель",["Я старший целитель"]],
 ["Официантка",["Работаю официанткой","Работаю официантку"]],
 ["Кондитер",["Я кондитер"]],
 ["Повар",["Работаю поваром","Работаю повару"]],
 ["Пекарь",["Я пекарь"]],
 ["Тренер",["Я тренер команды","Я тренер команде"]],
 ["Помощник тренера",["Помогаю тренеру"]],
 ["Капитан команды",["Я была капитаном команды","Я была капитаном команду"]],
 ["Заместитель капитана",["Я была заместителем капитана"]],
 ["«Холихедские гарпии»",["Представляю «Холихедских гарпий»","Представляю «Холихедским гарпиям»"]],
 ["«Уимбурнские осы»",["Играю за «Уимбурнских ос»","Играю за «Уимбурнскими осами»"]],
 ["Утвердить состав команды",["Нужно утвердить состав команды","Нужно утвердить состав команде"]],
 ["Перенести домашний матч",["Хочу перенести домашний матч"]],
 ["Защита от тёмных искусств",["Преподавал защиту от тёмных искусств","Преподавал защиту от тёмным искусствам"]],
 ["Заповедник магических зверей",["В заповеднике магических зверей","В заповедники магических зверей"]],
 ["Питомник почтовых сов",["В питомнике почтовых сов"]],
 ["Заповедник опасных животных",["В заповеднике опасных животных","В заповеднике опасных животным"]],
 ["Магазин «Горбин & Бёрк»",["В магазине «Горбин & Бёрк»","В магазина «Горбин & Бёрк»"]],
 ["Лавка Олливандера",["В лавке Олливандера"]],
 ["Шрам на левой щеке",["У меня шрам на левой щеке","У меня шрам на левую щеку"]],
 ["Шрам на правой щеке",["У меня шрам на правой щеке"]],
 ["Владелица лавки амулетов",["У меня своя лавка амулетов","У меня свой лавка амулетов"]],
 ["Продавщица в лавке амулетов",["Я продавщица в лавке амулетов"]],
 ["Не получала",["Нет, я ушла до окончания школы","Нет, я ушла до окончанию школы"]],
 ["Получила",["Да, диплом у меня есть"]],
 ["Изготовление и продажа зелий",["Я варю и продаю зелья","Я варю и продаю зельям"]],
 ["Торговля ингредиентами",["Я торгую ингредиентами"]],
 ["Международное сотрудничество",["Занимаюсь международным сотрудничеством","Занимаюсь международным сотрудничества"]],
 ["Внутреннее законодательство",["Занимаюсь внутренним законодательством"]],
 ["Надзор за изобретениями маглов",["Мы следим за использованием изобретений маглов","Мы следим за использованию изобретений маглов"]],
 ["Надзор за магическим транспортом",["Мы следим за магическим транспортом"]],
 ["Магловедение",["В анкете я указала магловедение","В анкеты я указала магловедение"]],
 ["История магии",["Я указала историю магии"]],
 ["С отличием",["Да, у меня аттестат с отличием","Да, у меня аттестат с отличия"]],
 ["Без отличия",["Нет, без отличия"]],
 ["Староста факультета",["Я был старостой факультета","Я был старостой факультету"]],
 ["Староста школы",["Я был старостой школы"]],
 ["В штате",["Я в штате","Я в штат"]],
 ["На стажировке",["Я ещё на стажировке"]],
 ["Базовый уровень",["На базовом уровне","На базовым уровне"]],
 ["Продвинутый уровень",["На продвинутом уровне"]],
 ["Герболог",["По профессии я герболог","По профессию я герболог"]],
 ["Зельевар",["По профессии я зельевар"]],
 ["Британский филиал Конфедерации магов",["В британском филиале","В британском филиалу"]],
 ["Ирландский филиал Конфедерации магов",["В ирландском филиале"]],
 ["Следователь по делам о незаконной магии",["Я следователь по делам о незаконной магии","Я следователь по делах о незаконной магии"]],
 ["Следователь по делам о контрабанде",["Я следователь по делам о контрабанде"]],
 ["Редкие ингредиенты для зелий",["Торгую редкими ингредиентами для зелий","Торгую редкими ингредиентами для зельям"]],
 ["Зачарованные артефакты",["Торгую зачарованными артефактами"]],
 ["Лютный переулок",["В Лютном переулке","В Лютном переулка"]],
 ["Косой переулок",["В Косом переулке"]],
 ["Кизил, перо феникса",["Из кизила, с пером феникса","Из кизила, с перо феникса"]],
 ["Помощник аптекаря в «Slug & Jigger's»",["Помогаю аптекарю в «Slug & Jigger's»"]],
 ["Бюро магического законодательства",["В бюро магического законодательства","В бюро магическому законодательства"]],
 ["Бюро международных перевозок",["В бюро международных перевозок","В бюро международным перевозок"]],
 ["Департамент магического правопорядка",["В департаменте магического правопорядка","В департаменту магического правопорядка"]],
 ["Департамент магического спорта",["В департаменте магического спорта","В департаменту магического спорта"]],
 ["Департамент международного сотрудничества",["В департаменте международного сотрудничества","В департаменту международного сотрудничества"]],
 ["Комиссия по изучению опасных существ",["В комиссии по изучению опасных существ","В комиссию по изучению опасных существ"]],
 ["Комиссия по обезвреживанию опасных существ",["В комиссии по обезвреживанию опасных существ","В комиссию по обезвреживанию опасных существ"]],
 ["Комитет по объяснениям для маглов",["В комитете по объяснениям для маглов","В комитету по объяснениям для маглов"]]
]);
const spokenMonths=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
// Hand-picked changes to case, number and agreement. Do not edit the registry,
// proper names or numeric facts. Only one ending changes in a given line.
const spokenEndings=[
 ['Отдела тайн','Отделу тайн'],['судьи','судье'],['Аврората','Аврорате'],['Старший аврор','Старшим аврор'],
 ['магического','магическому'],['по связям','по связях'],['стирателей памяти','стирателей память'],['Министр магии','Министр магию'],
 ['открытое заседание','открытое заседании'],['о краже','о кражи'],['помощь сиротам','помощь сиротами'],
 ['драки в баре','драки в бара'],['ввоз яиц','ввоза яиц'],['ввоз корней','ввоза корней'],
 ['жила дракона','жила дракону'],['волос вейлы','волос вейле'],['волос лунного','волос лунному'],
 ['единорога','единорогу'],['Ольха, волос','Ольха, волосом'],['благотворительного','благотворительном'],
 ['Простые заклинания','Простое заклинания'],['Невербальная','Невербальной']
];
function spokenFact(label,value,slip){
 const form=(normal,other)=>slip?other:normal;
 const lower=()=>value[0].toLowerCase()+value.slice(1);
 if(label==='Клуб'&&value==='«Кенмарские коршуны»')return form('Играю за „Кенмарских коршунов“','Играю за „Кенмарским коршунам“');
 if(label==='Клуб'&&value==='«Холихедские гарпии»')return form('Играю за „Холихедских гарпий“','Играю за „Холихедским гарпиям“');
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
  case 'Имя матери':case 'Младшая сестра':case 'Имя супруги':
   return form('Её','Ей')+' зовут '+value;
  case 'Имя отца':case 'Старший брат':case 'Младший брат':case 'Супруг':
   return form('Его','Ему')+' зовут '+value;
  case 'Девичья фамилия жены':
   return form('До свадьбы','До свадьбе')+' у жены была фамилия '+value;
  case 'Девичья фамилия':
   return form('До свадьбы','До свадьбе')+' — '+value;
  case 'Первое имя':case 'Второе имя':
   return form('В свидетельстве','В свидетельства')+' — '+value;
  case 'Патронус':return form('В моём случае','В моём случаи')+' — '+lower();
  case 'Длина палочки':return form('В длину','В длине')+' — '+value;
  case 'Статус крови':return form('По документам','По документах')+' — '+lower();
  case 'Заведение':return form('На вывеске','На вывески')+' — '+value.replace(/^Бар /,'');
  case 'Букмекерская контора':return form('В реестре','В реестра')+' — '+value;
 }
 if(['Художница','Скульптор'].includes(value))return form('По профессии','По профессие')+' — '+lower();
 if(['Судмедэксперт','Судмедэксперт ДОМП','Невыразимец'].includes(value))
  return form('По должности','По должносте')+' — '+lower();
 const change=slip&&spokenEndings.find(([word])=>value.includes(word));
 const reply=change?value.replace(...change):value;
 if(label==='Служба')return 'Я '+reply[0].toLowerCase()+reply.slice(1);
 if(label==='Цель визита')return 'Мне нужно '+reply[0].toLowerCase()+reply.slice(1);
 return reply
}
function answered(c,k){
 const fact=answer(c,k);
 if(fact===hiss)return '«'+hiss+'»';
 return '«'+spokenFact(CAST[c.id].facts[k].label,fact,speechSlip(c,k))+'»'
}
function checkedAnswer(c,k){
 const agrees=answer(c,k)===CAST[c.id].facts[k].truth;
 return '<i class="'+(agrees?'match':'mismatch')+'">'+answered(c,k)+' <small>'+(agrees?'Ответ верный':'Ошибка в ответе')+'</small></i>'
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
function registrySeal(r){
 return '<span class="registry-seal">'+r.stamp+'</span>'
}
function registryLine(v){
 const r=v.registry;
 if(!r)return '';
 return '<div class="registry-line">'+registrySeal(r)+'<span>'+r.office+' · '+r.species+' · '+r.status+'</span></div>'
}
function dossier(keep=false){
 if(!keep)foley('paper');
 const c=now(),v=visitor();
 const rows=fileOrder(v).map(k=>{const f=v.facts[k];return '<tr><th scope="row">'+f.label+'</th><td data-caption="Досье">'+f.truth+'</td><td data-caption="Пропуск">'+(c.fields.includes(k)?printFact(c,k):'<span class="empty">—</span>')+'</td><td data-caption="'+(c.asked.includes(k)?'Ответ · ':'')+'">'+askButton(c,k,false)+'</td></tr>'}).join('');
 const last=c.asked.at(-1),spoken=keep&&last!==undefined;
 panel('dossier','<div class="dialog-head">'+img('book','')+'<div>'+title(v.name,(v.office?'Разовый пропуск · '+v.office:'Личное дело')+' · № '+c.serial)+'</div></div>'+registryLine(v)+
 '<div class="notice'+(spoken?' said':'')+'" role="status">'+(spoken?v.facts[last].question+' '+answered(c,last):'Сверьте три записи пропуска с досье. Задать можно до трёх вопросов. Отметки рядом с ответами относятся только к словам посетителя.')+'</div>'+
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
 '<div class="rule">'+img('ink','')+'<p><b>Задайте до трёх вопросов.</b> Игра сверит ответы с досье. Три точных ответа подтверждают личность. Пропуск всё равно нужно проверить отдельно. Две ошибки выдают двойника. Если в ответ слышно только змеиное шипение, сразу зовите авроров.</p></div>'+
 '<div class="rule">'+img('antidote','')+'<p><b>Берегите три флакона.</b> Один неверный ответ из трёх может означать оговорку, подмену или проклятие. Антидот проверяет только личность. Лиловая капля выдаст Оборотное зелье. Даже верные ответы не исключают проклятие.</p></div>'+
 '<div class="policies"><div><b>Вызвать целителя</b> — в зеркале виден признак проклятия. Лечение важнее исправления пропуска. За смену отвечает один целитель. Некоторые его коллеги могут прийти к арке как посетители. Сегодня дежурит '+HEALERS[scene.healer].name+'.</div><div><b>Вызвать авроров</b> — посетитель выдаёт себя за другого.</div><div><b>Отправить актуализировать пропуск</b> — владелец настоящий, проклятий нет, но запись расходится с досье.</div><div><b>Пропустить</b> — личность подтверждена, пропуск в порядке, проклятий нет.</div></div></div>'+
 actions(btn('close','К проверке')))
}
function playChoice(c,choice,done){
 clearMagic();
 setBusy(true);stopVisit();
 $('actor').classList.remove('arrive');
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
// Reveal the difference only in the review, after all decisions are final.
function highlightChanges(printed,record){
 let start=0,end=0;
 const n=Math.min(printed.length,record.length);
 while(start<n&&printed[start]===record[start])start++;
 while(end<n-start&&printed.at(-1-end)===record.at(-1-end))end++;
 const mark=(text,style)=>{
  const last=text.length-end;
  if(start===last)return text;
  return text.slice(0,start)+'<mark'+style+'>'+text.slice(start,last)+'</mark>'+text.slice(last)
 };
 return [mark(printed,''),mark(record,' class="correct"')]
}
function journalRows(){
 return scene.log.length?'<div class="log">'+scene.log.map((e,i)=>{
  const c=scene.cases[i],name=CAST[c.id].name;
  if(!gameOver)return '<div class="record"><span>'+name+'</span><span>'+stamp[e.choice]+'</span></div>';
  const ok=expected(c)===e.choice;
  return '<details><summary><em class="'+(ok?'':'miss')+'">'+(ok?'Верно':'Ошибка')+'</em>'+name+'</summary>'+
   '<p>Выбрано «'+verbs[e.choice]+'».'+(ok?'':' Следовало выбрать «'+verbs[expected(c)]+'».')+' '+rationale(c,highlightChanges)+'</p>'+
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
 logBook()+actions(btn('replay','Начать новую смену')));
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
 actions(btn('close','К арке'))+actions(btn('restart','Новая смена','secondary')))
}

function replay(){
 scene=newShift(scene);gameOver=false;close();save();foley('next');showVisitor();
}
function dismiss(){
 if(!escapeAllowed())return;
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
 if(a==='restart')return panel('restart',title('Новая смена')+'<p>Дежурство примет другой целитель. У арки соберутся 12 других посетителей. Вы получите три флакона антидота. Записи текущей смены будут потеряны.</p>'+actions(btn('journal','Назад','secondary'),btn('replay','Начать новую смену')));
 if(a==='replay'&&['end','restart'].includes(view))return replay();
 if(gameOver||scene.log.length!==scene.at)return;
 if(a==='summon'&&view==='mirror'){
  close();return decide('heal')
 }
 if(a==='ask')return question(Number(b.dataset.key));
 const handler={journal,scan,dossier,questions:interview,antidote:potionPrompt,drink,help,retryPortrait}[a];
 if(handler)return handler();
 if(Object.hasOwn(verbs,a))decide(a);
});
init();
