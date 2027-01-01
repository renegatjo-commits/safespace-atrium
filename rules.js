'use strict';
const verbs={renew:'Отправить актуализировать пропуск',heal:'Вызвать целителя',aurors:'Вызвать авроров',allow:'Пропустить'};
const stamp={renew:'В бюро пропусков',heal:'Вызван целитель',aurors:'Вызваны авроры',allow:'Допущено'};
const rand=n=>Math.floor(Math.random()*n);
function shuffled(list){
 const a=list.slice();
 for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}
 return a
}
const HEALERS={
 Janus:{name:'Янус Тики',partner:null,female:false,offDutyGuest:true},
 Gabriel:{name:'Габриэль Лавгуд',partner:'Ethan',partnerBoost:0.2,female:false,offDutyGuest:true},
 Helbert:{name:'Гелберт Сплин',partner:null,female:false,offDutyGuest:true},
 Lucilla:{name:'Луцилла Руквуд',partner:'Anthony',female:true,offDutyGuest:true},
 Rose:{name:'Роуз Харланд',partner:'Damocles',partnerBoost:0.2,female:true,offDutyGuest:true},
 Emmeline:{name:'Эммелина Вэнс',partner:null,female:true},
 Damocles:{name:'Дамокл Белби',partner:'Rose',coupleArt:'Rose',female:false,offDutyGuest:true}
};
const healerIds=Object.keys(HEALERS);
function coupleArt(id){return HEALERS[id]?.coupleArt||id}
function healerArt(id){return id==='Janus'||!id?'Doctor':id}
// Use the same eligibility rules for new shifts and unplayed slots in old saves.
const ids=Object.keys(CAST);
function canVisit(id,healer){
 if(id===healer||!Object.hasOwn(CAST,id))return false;
 return !HEALERS[id]||HEALERS[id].offDutyGuest===true
}
// Affection depends on identity. The verdict still depends on the curse.
function isRomanticCure(c,healerId){
 const partner=HEALERS[healerId]?.partner;
 return !!partner&&c?.id===partner&&!c.omitCloseUp&&c.kind!=='double'&&!c.mask
}
function nextHealer(last){
 // The duty rota is independent of the patients, their identities and their spells.
 const remaining=last?.healerQueue;
 let queue;
 if(remaining?.length)queue=remaining.slice();
 else{
  queue=shuffled(healerIds);
  if(queue[0]===last?.healer){
   const i=1+rand(queue.length-1);
   [queue[0],queue[i]]=[queue[i],queue[0]]
  }
 }
 return {healer:queue.shift(),healerQueue:queue}
}
// Family details can be checked in the file but aren't printed on new passes.
const dossierOnly=new Set(['Статус крови','Имя матери','Имя отца','Старший брат','Младший брат',
 'Младшая сестра','Супруг','Имя супруги','Девичья фамилия жены']);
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
 // Janus was always on duty in older saves, including completed scenes.
 if(!healerIds.includes(s.healer)){s.healer='Janus';changed=true}
 const q=s.healerQueue;
 if(!Array.isArray(q)||new Set(q).size!==q.length||q.some(id=>!healerIds.includes(id)||id===s.healer)){
  s.healerQueue=shuffled(healerIds.filter(id=>id!==s.healer));
  changed=true
 }
 if(s.previous?.includes('Susan')){
  s.previous=s.previous.filter(id=>id!=='Susan');
  changed=true
 }
 const recorded=s.log?.length??s.at??0;
 const retired=s.cases.filter((c,i)=>c.id==='Susan'||i>=recorded&&!canVisit(c.id,s.healer));
 if(retired.length){
  const pool=shuffled(ids.filter(id=>canVisit(id,s.healer)&&!s.cases.some(c=>c.id===id)&&!s.previous?.includes(id)));
  for(const c of retired){
   const guest=pool.findIndex(id=>!!CAST[id].office===!!CAST[c.id]?.office);
   const replacement=pool.splice(guest<0?0:guest,1)[0];
   if(replacement){c.id=replacement;changed=true}
  }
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
 const duty=nextHealer(last);
 // Prioritize anyone missing from the last three shifts before filling
 // the remaining slots with visitors absent from the last two.
 const previous=last?.cases?.map(c=>c.id)||[];
 const recent=last?.previous||[];
 const older=last?.older||[];
 const pool=shuffled(ids.filter(id=>canVisit(id,duty.healer)&&!previous.includes(id)));
 const eligible=pool.filter(id=>!recent.includes(id));
 const unseen=[...eligible.filter(id=>!older.includes(id)),...eligible.filter(id=>older.includes(id))];
 // Only offer a second chance to an eligible partner who missed the draw.
 // Keep the original priority for the other couples and the two-shift rest for all.
 const medic=HEALERS[duty.healer];
 const patient=unseen.indexOf(medic.partner);
 if(patient>=shiftSize&&Math.random()<(medic.partnerBoost??1))unseen.unshift(...unseen.splice(patient,1));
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
  const printable=indices.filter(k=>!dossierOnly.has(CAST[id].facts[k].label));
  const fields=(CAST[id].office?[0,...shuffled(printable.slice(1)).slice(0,2)]:shuffled(printable).slice(0,3)).sort((a,b)=>a-b);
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
 return {...duty,cases,previous,older:recent,previousMasks,maskEdition:3,at:0,phials:3,log:[],read:[]}
}
const printFact=(c,k)=>CAST[c.id].facts[k][c.mismatch===k?'fake':'truth'];
// Read only the entries the player can actually compare, including in older saves.
function passMismatch(c){
 return c.fields.find(k=>printFact(c,k)!==CAST[c.id].facts[k].truth)
}
const expected=c=>c.kind==='curse'?'heal':c.kind==='double'?'aurors':passMismatch(c)!==undefined?'renew':'allow';
const rightCount=s=>s.log.reduce((n,e,i)=>n+(expected(s.cases[i])===e.choice),0);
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
function rationale(c,highlight){
 const result=diagnosis(c);
 return c.kind==='curse'?result+passNote(c,highlight):identityNote(c,highlight)+' '+result
}
function passNote(c,highlight){
 const k=passMismatch(c);
 if(k===undefined)return '';
 const values=[printFact(c,k),CAST[c.id].facts[k].truth];
 const [printed,record]=highlight?highlight(...values):values;
 return ' В пропуске указано «'+printed+'», в досье — «'+record+'».'
}
function identityNote(c,highlight){
 const facts=CAST[c.id].facts,wrong=facts[passMismatch(c)],note=passNote(c,highlight);
 if(wrong&&c.kind!=='double')return 'Владелец настоящий. В бюро пропусков надо было исправить графу «'+wrong.label+'».'+note;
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
  renew:['Бюро пропусков','Подпись на обороте','Посетитель вывел на бланке «Том Реддл». Я попросила свериться с пропуском. Он поднял на меня красные глаза и спросил, какая из двух фамилий мне больше нравится. Под столом я успела нажать тревожную кнопку.']
 },
 DeathEater:{
  allow:['Дежурный аврор','Серебро под капюшоном','У каминов у вашего посетителя сполз капюшон. Под ним блеснула серебряная маска. Пожиратель смерти успел бросить в огонь летучий порох. Выясняем, с каким камином он связался.'],
  renew:['Бюро пропусков','Снимок на новый пропуск','На первом снимке у нас вполне обычный волшебник. На втором, сделанном секундой позже, уже Пожиратель смерти в маске. Оба снимка забрал Аврорат вместе с их обладателем.']
 },
 Vampire:{
  allow:['Дежурный аврор','Портрет у лестницы','Вахтёр на портрете заметил, как у посетителя за пару шагов отросли волосы до пояса. Когда тот улыбнулся, стали видны клыки. Вампир прошёл по чужому пропуску. Теперь вахтёр требует перевесить его повыше.'],
  renew:['Бюро пропусков','Год рождения','Я попросила уточнить год рождения. Посетитель переспросил, с какого века начинать. Тут зелье и выветрилось. Вампир с длинными каштановыми локонами ещё пытался убедить меня, что в досье опечатка. За ним уже пришли авроры.']
 }
};
// Only the healer in a patient's complaint changes. Other pronouns may
// refer to a teacher, the patient, a talking frog or even an amulet.
const medicalVariants={
 Xenophilius:[['осмотрел','осмотрела']],
 Hippolytus:[['насчитал','насчитала'],['побледнел','побледнела']],
 Josephine:[['спросил','спросила'],['она сказала','жабка сказала']],
 Giselle:[['осмотрел','осмотрела'],['к глазам его супруги','к её глазам']],
 Gram:[['выписал','выписала'],['с ним','с ней']],
 Hestia:[['спросил','спросила'],['Он записал','Она записала']],
 Gwendolyn:[['велел','велела']],
 Virsavia:[['сказал','сказала'],['спросил','спросила']],
 Vivienne:[['спросил','спросила'],['он отпустил','она отпустила'],['попросил','попросила']],
 Vanessa:[['подтвердил','подтвердила'],['купил','купила'],['обещал','обещала'],['защитит его','защитит её']],
 Valdes:[['осмотрел','осмотрела']],
 Bellatrix:[['спросил','спросила'],['ему ваше','ей ваше'],['Он тоже рассмеялся','Она тоже рассмеялась']],
 Aulus:[['Целитель сообщил','Целительница сообщила'],['ему, что его','ей, что её'],['он огорчился','она огорчилась']],
 Arsenius:[['нашёл','нашла']],
 Antonin:[['подтвердил','подтвердила'],['проверил','проверила'],['Поблагодарите его','Поблагодарите её']],
 Arman:[['снял','сняла'],['заказал','заказала']],
 Alexandrite:[['подтвердил','подтвердила'],['купил','купила'],['его примеру','её примеру']],
 Aurora:[['спрашивал','спрашивала']],
 Simona:[['ваш целитель','ваша целительница'],['убеждался','убеждалась']],
 Whisper:[['выяснял','выясняла']],
 Aldo:[['Целитель готов','Целительница готова']],
 Emmett:[['потратил','потратила']],
 Julia:[['сказал','сказала'],['посоветовал','посоветовала']],
 Ellen:[['Он сказал','Она сказала']],
 Lavinia:[['извинился','извинилась'],['отнял','отняла'],['он один счёл','она одна сочла']],
 Georgie:[['Он подтвердил','Она подтвердила']],
 Noah:[['подтвердил','подтвердила']],
 Marlene:[['Он сказал','Она сказала']],
 Charity:[['По его часам','По её часам']],
 Lily:[['отпустил','отпустила'],['увидел','увидела']],
 Sirius:[['выдал','выдала']],
 Dirk:[['выдал','выдала']],
 Barty:[['велел','велела']],
 Remus:[['подтвердил','подтвердила']],
 Peter:[['осмотрел','осмотрела']],
 James:[['Целитель дал','Целительница дала']],
 Gideon:[['признал','признала']],
 Millicent:[['подтвердил','подтвердила']]
};
function medicalComplaint(id,duty){
 let text=PERSONAL_MAIL[id].medical;
 if(id==='Giselle'&&!duty.female)text=text.replace('к глазам его супруги','к его глазам');
 if(!duty.female)return text;
 for(const [a,b] of medicalVariants[id]||[])text=text.replaceAll(a,b);
 return text.replace(/([Цц])елител([ьяю])(?![а-яё])/gu,(_,first,ending)=>
   first+'елительниц'+(ending==='я'?'ы':ending==='ю'?'е':'а'))
}
// A separate id keeps old per-visitor read marks and journal links valid.
function dutyLetter(s,post,from){
 let missed=false,extra=false,impostor=false,partner=false,visit=false;
 for(const [i,{choice}] of s.log.entries()){
  const c=s.cases[i];
  if(choice==='heal'){
   if(c.mask||c.kind==='double')impostor=true;
   else if(c.kind!=='curse'){
    if(isRomanticCure(c,s.healer))visit=true;else extra=true
   }
   else if(isRomanticCure(c,s.healer))partner=true;
  }else if(c.kind==='curse')missed=true
 }
 const result=impostor?'double':missed?'missed':extra?'extra':visit?'visit':'good';
 const body=post[result]+(partner&&post.partner&&result==='good'?' '+post.partner:'');
 return {i:s.cases.length,duty:true,from,subject:post.subject,body}
}
function letters(s){
 if(!s.cases.length||s.at!==s.cases.length||s.log.length!==s.cases.length)return [];
 const post=DUTY_POST[s.healer]||DUTY_POST.Janus;
 const duty=HEALERS[s.healer]||HEALERS.Janus;
 const signature=duty.name+', '+(duty.female?'целительница':'целитель')+' Святого Мунго';
 const messages=[dutyLetter(s,post,signature)];
 s.log.forEach(({choice},i)=>{
  const c=s.cases[i],person=CAST[c.id],want=expected(c);
  if(choice===want)return;
  let from=person.name,subject,body;
  if(choice==='heal'&&INFIRMARY_INCIDENT[c.mask]){
   from=signature;
   [subject,body]=INFIRMARY_INCIDENT[c.mask];
   body+=' '+post.signoff
  }else if(maskReports[c.mask]){
   [from,subject,body]=maskReports[c.mask][choice]
  }else if(c.mask==='Serpent'){
   const pass='Пропуск № '+c.serial;
   if(choice==='renew'){
    from='Бюро пропусков';subject='Кому возвращать мантию?';
    body=pass+' всё ещё у нас. Попросили посетителя расписаться, в ответ услышали шипение. Мантия осела на пол, а из рукава выползла огромная изумрудная змея. Авроры поймали её за шкафом с бланками. В следующий раз вызывайте их прямо к арке.'
   }else{
    from='Дежурный аврор';subject='Лифт до Отдела тайн';
    body=pass+' и сброшенную мантию нашли в лифте. Когда двери открылись, наружу выползла изумрудная змея. На девятом уровне перекрыты все выходы. Впредь, если в ответ на вопрос слышите шипение, сразу вызывайте патруль.'
   }
  }else if(choice==='renew'&&c.mask){
   from='Дежурный аврор';subject='Двойник в бюро пропусков';
   body='К окошку подошёл посетитель с пропуском № '+c.serial+'. Пока сверяли подпись, зелье перестало действовать. Перед нами '+(c.mask==='Crone'?'оказалась ':'оказался ')+identities[c.mask]+'. На будущее прошу вызывать патруль прямо к арке.'
  }else if(choice==='renew'&&c.kind!=='curse'){
   subject='Лишняя поездка в бюро';body=RETURN_MAIL[c.id]
  }else if(want==='renew'&&choice==='allow'){
   from='Бюро пропусков';subject='Пропуск требует обновления';
   body='По устаревшему пропуску № '+c.serial+' прошли через вашу арку. Владелец застрял у лифта, пока мы меняли запись в графе «'+person.facts[passMismatch(c)].label+'». В следующий раз направьте посетителя к нам сразу.'
  }else if(c.mask){
   from='Дежурный аврор';
   subject='Проникновение в Министерство';
   body='Личность владельца пропуска № '+c.serial+' установлена. Под чужим именем у арки '+(c.mask==='Crone'?'появилась ':'появился ')+identities[c.mask]+'. Самозванец прошёл в Министерство. Мы перекрыли камины и обыскиваем этажи. Прошу объяснить, почему вы не вызвали патруль.'
  }else{
   const type=choice==='aurors'?'arrest':choice==='heal'?'medical':'neglect';
   subject={arrest:'Незаконное задержание',medical:'Необоснованный осмотр',neglect:'Пропущенное проклятие'}[type];
   if(choice==='renew')body='Сотрудники бюро вызвали мне целителя. Врач подтвердил диагноз — '+c.spell.toLowerCase()+'. В следующий раз проверьте, пожалуйста, чары, прежде чем отправлять человека в очередь.';
   else if(type==='medical'&&isRomanticCure(c,s.healer))body=VISIT_NOTES[c.id];
   else body=type==='medical'?medicalComplaint(c.id,duty):PERSONAL_MAIL[c.id][type];
  }
  if(c.kind==='curse'&&choice==='aurors')body+=' Проклятие удалось снять только в Аврорате.';
  messages.push({i,from,subject,body})
 });
 return messages
}

