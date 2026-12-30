'use strict';
const verbs={renew:'Отправить актуализировать пропуск',heal:'Вызвать целителя',aurors:'Вызвать авроров',allow:'Пропустить'};
const stamp={renew:'В бюро пропусков',heal:'Вызван целитель',aurors:'Вызваны авроры',allow:'Допущено'};
const rand=n=>Math.floor(Math.random()*n);
function shuffled(list){
 const a=list.slice();
 for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}
 return a
}
const ids=Object.keys(CAST);
const factIndices=id=>CAST[id].facts.map((_,index)=>index);
const CURSES=['Проклятие подчинения','Проклятие спутанной речи','Проклятие забвения','Проклятие кровавых рун'];
const wards=['Защитные чары на подкладке','Согревающие чары','Чары от дождя','Бытовые чары против складок'];
const identities={
 DeathEater:'Пожиратель смерти',Riddle:'Том Реддл',Vampire:'вампир',
 Elder:'старик',Crone:'карга',Goblin:'гоблин',Serpent:'изумрудная змея'
};
const newMasks=['DeathEater','Riddle','Vampire'];
const maskKeys=Object.keys(identities);
const maskArt=maskKeys.flatMap(id=>id==='Serpent'?[id]:[id,'Walk'+id]);
function drawMasks(last){
 // Past saves keep all their existing roles. Start the new rotation only on a fresh shift.
 const recent=last?.cases.filter(c=>c.mask).map(c=>c.mask)||[];
 const older=last?.previousMasks||[];
 const pool=shuffled(maskKeys.filter(id=>!recent.includes(id)));
 const first=pool.filter(id=>!older.includes(id));
 const rest=pool.filter(id=>older.includes(id));
 const picks=[...first,...rest].slice(0,3);
 if(!last?.maskEdition&&!picks.includes('Serpent'))picks[0]='Serpent';
 if(last?.maskEdition!==3&&!picks.some(id=>newMasks.includes(id))){
  const i=picks.findIndex(id=>id!=='Serpent');
  picks[i]=shuffled(newMasks.filter(id=>!recent.includes(id)))[0]||newMasks[0]
 }
 return shuffled(picks)
}
const hiss='Ссссссссссс';
const settingsKey='atrium.checkpoint.v3';
const shiftSize=12;
const mirrorLimit=8;
// Older saves contain completed scans or individual marks instead of a usage flag.
const mirrorUsed=c=>!!(c.mirrorUsed||c.casts||c.exam?.length);
const mirrorLeft=s=>Math.max(0,mirrorLimit-s.cases.filter(mirrorUsed).length);
function canScan(s){
 const current=s.cases[s.at];
 return !!current&&s.log.length===s.at&&(mirrorUsed(current)||mirrorLeft(s)>0)
}
function takeMirror(s){
 if(!canScan(s))return false;
 s.cases[s.at].mirrorUsed=true;
 return true
}
function upgradeMasks(s){
 // Never change a visitor already shown or the cast of a new-format shift.
 if(s.maskEdition||s.cases.some(c=>c.mask==='Serpent'))return false;
 const next=s.cases.find((c,i)=>i>s.at&&i>=s.log.length&&c.kind==='double');
 if(!next)return false;
 next.mask='Serpent';next.lies=factIndices(next.id);
 return true
}
// Retire a visitor in existing saves without changing a single decision or resource.
function migrateRoster(s){
 if(!Array.isArray(s?.cases))return false;
 let changed=false;
 if(s.previous?.includes('Susan')){
  s.previous=s.previous.filter(id=>id!=='Susan');
  changed=true
 }
 const retired=s.cases.find(c=>c.id==='Susan');
 if(retired){
  const replacement=ids.find(id=>!s.cases.some(c=>c.id===id)&&!s.previous?.includes(id));
  if(replacement){retired.id=replacement;changed=true}
 }
 // Keep old mismatch and question indices. Swap only a previously correct slot.
 for(const c of s.cases){
  // In five-fact saves doubles knew at most two answers. Preserve the
  // first five answers and let the two new questions expose the disguise.
  if(c.kind==='double'&&CAST[c.id]&&Array.isArray(c.lies)){
   const indices=factIndices(c.id);
   if(c.mask==='Serpent'&&c.lies.length<indices.length){
    c.lies=indices;changed=true
   }else if(c.lies.length<indices.length-2){
    const added=indices.slice(5).filter(i=>!c.lies.includes(i));
    if(added.length){c.lies.push(...added);changed=true}
   }
  }
  if(CAST[c.id]?.office&&Array.isArray(c.fields)&&!c.fields.includes(0)){
   const k=c.fields.findIndex(v=>v!==c.mismatch);
   if(k!==-1){c.fields[k]=0;c.fields.sort((a,b)=>a-b);changed=true}
  }
 }
 return changed
}
function newShift(last){
 // Prioritize anyone missing from the last three shifts before filling
 // the remaining slots with visitors absent from the last two.
 const previous=last?.cases?.map(c=>c.id)||[];
 const recent=last?.previous||[];
 const older=last?.older||[];
 const pool=shuffled(ids.filter(id=>!previous.includes(id)));
 const eligible=pool.filter(id=>!recent.includes(id));
 const unseen=[...eligible.filter(id=>!older.includes(id)),...eligible.filter(id=>older.includes(id))];
 const rotation=pool.filter(id=>recent.includes(id));
 const queue=shuffled([...unseen,...rotation].slice(0,shiftSize));
 const kinds=shuffled(['slip','double','double','double','curse','curse','curse','stale','stale','clear','clear','clear']);
 const intruders=drawMasks(last);
 const hexes=shuffled(CURSES);
 // With seven facts these yield five, five and six lies. A serpent
 // always hisses, regardless of which quota it draws.
 const truthsLeft=shuffled([2,2,1]);
 const paper=shuffled([true,false,true]);
 const cases=queue.map((id,i)=>{
  const kind=kinds[i];
  const indices=factIndices(id);
  const fields=(CAST[id].office?[0,...shuffled(indices.slice(1)).slice(0,2)]:shuffled(indices).slice(0,3)).sort((a,b)=>a-b);
  const mismatch=(kind==='stale'||kind==='double'&&paper.pop()||kind==='curse'&&rand(2))?fields[rand(3)]:-1;
  // With any three distinct questions only two doubles and one nervous
  // visitor can have exactly one wrong answer. Three phials always suffice.
  const mask=kind==='double'?intruders.pop():null;
  const wrongCount=kind==='double'?indices.length-truthsLeft.pop():kind==='slip'||kind==='curse'?1:0;
  const lies=mask==='Serpent'?indices:shuffled(indices).slice(0,wrongCount);
  if(!hexes.length)hexes.push(...shuffled(CURSES));
  const spell=kind==='curse'?hexes.pop():'';
  return {id,kind,fields,mismatch,lies,spell,serial:22000+i*500+rand(500),probes:[],
   mask,casts:0,asked:[],tested:false}
 });
 prepareTraces(cases);
 const previousMasks=last?.cases.filter(c=>c.mask).map(c=>c.mask)||[];
 return {cases,previous,older:recent,previousMasks,maskEdition:3,at:0,phials:3,log:[],read:[]}
}
const expected=c=>c.kind==='curse'?'heal':c.kind==='double'?'aurors':c.kind==='stale'?'renew':'allow';
const rightCount=s=>s.log.reduce((n,e,i)=>n+(expected(s.cases[i])===e.choice),0);
const printFact=(c,k)=>CAST[c.id].facts[k][c.mismatch===k?'fake':'truth'];
const answer=(c,k)=>c.mask==='Serpent'?hiss:CAST[c.id].facts[k][c.lies.includes(k)?'fake':'truth'];
function ask(c,k){
 if(!Number.isInteger(k)||c.asked.length>=3||c.asked.includes(k)||!CAST[c.id].facts[k])return false;
 c.asked.push(k);return true
}
function detect(s){
 const c=s.cases[s.at];
 if(!c||s.phials<1||c.tested||s.log.length!==s.at)return false;
 c.tested=true;s.phials--;return true
}
function rationale(c){
 const result=diagnosis(c);
 return c.kind==='curse'?result+passNote(c):identityNote(c)+' '+result
}
function passNote(c){
 const facts=CAST[c.id].facts,wrong=facts[c.mismatch];
 return wrong?' В пропуске указано «'+wrong.fake+'», в досье — «'+wrong.truth+'».':'';
}
function identityNote(c){
 const facts=CAST[c.id].facts,wrong=facts[c.mismatch],note=passNote(c);
 if(c.kind==='stale')return 'Владелец настоящий. В бюро пропусков надо было исправить графу «'+wrong.label+'».'+note;
 if(c.kind==='double'){
  if(c.mask==='Serpent'){
   const clue=c.asked.length?'В ответ вы услышали только «'+hiss+'».':'Стоило задать любой вопрос, и змея выдала бы себя шипением.';
   return 'Под действием Оборотного зелья изумрудная змея приняла чужой облик. '+clue+(c.tested?' Капля антидота стала лиловой.':'')+note
  }
  const i=c.asked.find(k=>c.lies.includes(k));
  return 'Под чужой личиной — '+identities[c.mask]+'. '+(c.tested?'Антидот вступил в реакцию с Оборотным зельем.':i!==undefined?'В ответе прозвучало «'+facts[i].fake+'» вместо «'+facts[i].truth+'».':'Следы Оборотного зелья можно было обнаружить антидотом.')+note
 }
 if(c.kind==='slip'&&c.asked.includes(c.lies[0]))return 'Из-за волнения в одном ответе была оговорка. Пропуск верный, следов Оборотного зелья и опасных чар нет.';
 return 'Пропуск совпадает с досье. Следов Оборотного зелья нет.'
}
function judge(s,choice){
 const c=s.cases[s.at];
 if(!c||s.log.length!==s.at||!Object.hasOwn(verbs,choice))return;
 const rec={choice};
 s.log.push(rec);return rec
}
function advance(s){
 if(s.at<s.cases.length&&s.log.length===s.at+1){s.at++;return true}
 return false
}
const maskReports={
 Riddle:{
  allow:['Дежурный аврор','Красные глаза в лифте','В зеркале лифта я увидел красные глаза. Оборачиваюсь, а за спиной уже Том Реддл в чёрной мантии. Он пожелал мне хорошей смены и вышел на девятом уровне. Мы перекрыли все выходы.'],
  renew:['Бюро пропусков','Подпись на обороте','Посетитель вывел на бланке «Том Реддл». Я попросила свериться с пропуском. Он поднял на меня красные глаза и спросил, какая из двух фамилий мне больше нравится. Под столом я успела нажать тревожную кнопку.'],
  heal:['Янус Тики, целитель Святого Мунго','Чистая история болезни','Пока я мыл руки, на кушетке вместо вашего посетителя оказался Том Реддл. Он взял мою карту, аккуратно зачеркнул своё имя и вернул перо. В следующий раз сразу зовите авроров.']
 },
 DeathEater:{
  allow:['Дежурный аврор','Серебро под капюшоном','У каминов у вашего посетителя сполз капюшон. Под ним блеснула серебряная маска. Пожиратель смерти успел бросить в огонь летучий порох. Выясняем, с каким камином он связался.'],
  renew:['Бюро пропусков','Снимок на новый пропуск','На первом снимке у нас вполне обычный волшебник. На втором, сделанном секундой позже, уже Пожиратель смерти в маске. Оба снимка забрал Аврорат вместе с их обладателем.'],
  heal:['Янус Тики, целитель Святого Мунго','Маска в приёмной','Я попросил пациента открыть рот. Как раз тогда зелье выдохлось, и передо мной оказался Пожиратель смерти в глухой серебряной маске. Пришлось запереть палату до приезда патруля.']
 },
 Vampire:{
  allow:['Дежурный аврор','Портрет у лестницы','Вахтёр на портрете заметил, как у посетителя за пару шагов отросли волосы до пояса. Когда тот улыбнулся, стали видны клыки. Вампир прошёл по чужому пропуску. Теперь вахтёр требует перевесить его повыше.'],
  renew:['Бюро пропусков','Год рождения','Я попросила уточнить год рождения. Посетитель переспросил, с какого века начинать. Тут зелье и выветрилось. Вампир с длинными каштановыми локонами ещё пытался убедить меня, что в досье опечатка. За ним уже пришли авроры.'],
  heal:['Янус Тики, целитель Святого Мунго','Пульса нет','Пациент любезно предупредил, что искать пульс бесполезно. Через минуту на кушетке сидел длинноволосый вампир и застёгивал кружевные манжеты. Лечить его было не от чего. За чужой пропуск он теперь отвечает перед аврорами.']
 }
};
function letters(s){
 if(s.at!==s.cases.length)return [];
 const messages=[];
 s.log.forEach(({choice},i)=>{
  const c=s.cases[i],person=CAST[c.id],want=expected(c);
  if(choice===want)return;
  let from=person.name,subject,body;
  if(maskReports[c.mask]){
   [from,subject,body]=maskReports[c.mask][choice]
  }else if(c.mask==='Serpent'){
   const pass='Пропуск № '+c.serial;
   if(choice==='renew'){
    from='Бюро пропусков';subject='Кому возвращать мантию?';
    body=pass+' всё ещё у нас. Попросили посетителя расписаться, в ответ услышали шипение. Мантия осела на пол, а из рукава выползла огромная изумрудная змея. Авроры поймали её за шкафом с бланками. В следующий раз вызывайте их прямо к арке.'
   }else if(choice==='heal'){
    from='Янус Тики, целитель Святого Мунго';subject='Сбежала с кушетки';
    body=pass+' нашли в кармане пустой мантии. Едва я отвернулся за палочкой, как действие Оборотного зелья закончилось. Изумрудная змея скользнула с кушетки в вентиляционную решётку. Теперь у нас в приёмной шестеро авроров и ни одного пациента.'
   }else{
    from='Дежурный аврор';subject='Лифт до Отдела тайн';
    body=pass+' и сброшенную мантию нашли в лифте. Когда двери открылись, наружу выползла изумрудная змея. На девятом уровне перекрыты все выходы. Впредь, если в ответ на вопрос слышите шипение, сразу вызывайте патруль.'
   }
  }else if(choice==='renew'&&c.mask){
   from='Дежурный аврор';subject='Двойник в бюро пропусков';
   body='К окошку подошёл посетитель с пропуском № '+c.serial+'. Пока сверяли подпись, зелье перестало действовать. Перед нами '+(c.mask==='Crone'?'оказалась ':'оказался ')+identities[c.mask]+'. На будущее прошу вызывать патруль прямо к арке.'
  }else if(choice==='renew'&&c.kind!=='curse'){
   subject='Лишняя поездка в бюро';body=RETURN_MAIL[c.id]
  }else if(c.kind==='stale'&&choice==='allow'){
   from='Бюро пропусков';subject='Пропуск требует обновления';
   body='По устаревшему пропуску № '+c.serial+' прошли через вашу арку. Владелец застрял у лифта, пока мы меняли запись в графе «'+person.facts[c.mismatch].label+'». В следующий раз направьте посетителя к нам сразу.'
  }else if(c.mask){
   from='Дежурный аврор';
   subject=choice==='heal'?'Побег из приёмной':'Проникновение в Министерство';
   body='Личность владельца пропуска № '+c.serial+' установлена. Под чужим именем у арки '+(c.mask==='Crone'?'появилась ':'появился ')+identities[c.mask]+'. '+(choice==='heal'?'После осмотра двойник исчез из приёмной.':'Самозванец прошёл в Министерство. Мы перекрыли камины и обыскиваем этажи.')+' Прошу объяснить, почему вы не вызвали патруль.'
  }else{
   const type=choice==='aurors'?'arrest':choice==='heal'?'medical':'neglect';
   subject={arrest:'Незаконное задержание',medical:'Необоснованный осмотр',neglect:'Пропущенное проклятие'}[type];
   body=choice==='renew'?'Сотрудники бюро вызвали мне целителя. Врач подтвердил диагноз — '+c.spell.toLowerCase()+'. В следующий раз проверьте, пожалуйста, чары, прежде чем отправлять человека в очередь.':PERSONAL_MAIL[c.id][type];
  }
  if(c.kind==='curse'&&choice==='aurors')body+=' Проклятие удалось снять только в Аврорате.';
  messages.push({i,from,subject,body})
 });
 return messages
}

