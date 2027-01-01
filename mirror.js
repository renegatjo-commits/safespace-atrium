'use strict';
// Preserve the rune keys in checkpoints made before the hand mirror.
const signs=['key','feather','moon','thorn'];
const shortSigns=['Золотые кольца','Лиловые нити','Голубые письмена','Алая печать'];
const guide=[
 {name:'Подчинение',clue:'Два золотых кольца с лучами вращаются.',colour:'#885417',
 art:'M16 17A7 7 0 1 1 2 17A7 7 0 1 1 16 17M34 17A7 7 0 1 1 20 17A7 7 0 1 1 34 17M9 6V3M9 28V31M27 6V3M27 28V31M2 9L.5 7M16 9L18 7M20 9L18 7M34 9L35.5 7M2 25L.5 27M16 25L18 27M20 25L18 27M34 25L35.5 27'},
 {name:'Спутанная речь',clue:'Лиловые нити переплетены крест-накрест.',colour:'#754063',
 art:'M2 11Q10 10 12 23T22 11T34 23M2 23Q10 24 12 11T22 23T34 11M5 8L10 25M27 10L32 27'},
 {name:'Забвение',clue:'Голубые письмена вспыхивают и тают.',colour:'#295878',
 art:'M5 8L10 13L5 18L1 13ZM9 11L13 6M5 8V24M18 29V6L25 13L18 20M14 13L23 22M30 13V28M26 17L30 21L34 17M26 6V9M29 8H24'},
 {name:'Кровавые руны',clue:'Алая печать мерцает в такт пульсу.',colour:'#852521',
 art:'M18 2L30 17L18 34L6 17ZM18 2V34M6 17H30M12 9L24 25M24 9L12 25M14 17L18 12L22 17L18 22ZM3 12V22M33 12V22'}
];
// Coordinates are fixed to the painted neutral portrait, not the viewport.
const mirrorPoints={
  Esmer:[[50.81,20.23],[50.25,31.54],[50.17,69.70],[73.35,77.06]],
  Orla:[[48.18,30.30],[48.52,42.66],[49.84,64.04],[75.36,78.06]],
  EmmaSquiggle:[[49.86,30.95],[51.52,45.30],[51.75,64.56],[71.54,73.75]],
  EmmaVanity:[[50.0,29.9],[50.4,44.1],[51.3,70.3],[72.6,82.2]],
  Tristian:[[50.5,25.1],[50.1,37.7],[24.4,71.4],[76.9,74.3]],
  Tilda:[[52.07,26.83],[52.71,39.23],[54.86,65.47],[76.79,82.93]],
  Raymond:[[50.84,40.04],[50.18,54.15],[49.52,73.68],[80.52,84.69]],
  Poppy:[[46.41,29.03],[48.88,43.06],[52.95,62.36],[75.04,72.89]],
  Larunda:[[50.91,30.36],[52.00,43.38],[51.75,67.70],[75.85,75.2]],
  Xenophilius:[[48.65,27.50],[49.92,42.26],[50.50,80.45],[72.57,77.07]],
  Evelyn:[[50.84,29.3],[53.72,42.14],[53.03,70.12],[75.76,71.21]],
  Seamus:[[51.44,29.3],[52.4,42.66],[52.87,79.48],[71.21,72.55]],
  Fergus:[[51.90,30.23],[52.17,42],[51.40,66.65],[64.83,82.40]],
  Fenrir:[[50.04,24.32],[50.24,39.56],[33.25,74.30],[54.14,73.21]],
  Phoebus:[[50.72,27.47],[52.39,40.90],[48.40,86.05],[78.07,80.30]],
  Tikhon:[[51.12,27.47],[51.20,41.47],[39.87,70.73],[75.76,84.53]],
  Tayala:[[49.52,28.99],[50.00,42.66],[50.64,84.53],[68.98,78.55]],
  Elstan:[[51.44,24.32],[51.99,36.73],[37.56,63.64],[70.73,69.46]],
  Petunia:[[46.81,28.95],[48.96,42.34],[66.51,75.44],[75.44,85.17]],
  Obsidian:[[50.30,28.10],[50.18,41.45],[29.02,75.12],[72.58,81.18]],
  Neftida:[[51.57,31.61],[52.15,45.30],[32.54,72.88],[70.09,74.56]],
  Morvran:[[52.43,26.36],[52.63,40.99],[25.92,73.05],[72.55,70.60]],
  Molly:[[53.50,26.40],[53.03,40.59],[36.44,62.91],[76.95,77.35]],
  Lucius:[[50.84,27.96],[51.40,41.80],[30.88,71.40],[71.12,71.64]],
  Christopher:[[51.18,27.67],[51.04,40.31],[33.04,72.04],[77.83,81.54]],
  Coriolan:[[50.14,31.66],[50.15,46.17],[29.24,74.9],[68.05,76.32]],
  "Josef":[[48.2,26.76],[47.45,38.75],[28.2,71.0],[78.7,80.47]],
  "Janus":[[43.76,21.36],[44.00,32.50],[55.42,50.92],[76.58,61.92]],
  "Lucilla":[[44.07,23.02],[44.00,34.33],[53.75,52.08],[76.58,63.08]],
  "Rose":[[50.00,23.80],[50.67,35.67],[54.00,52.50],[76.67,63.67]],
  "Ethan":[[50,23.25],[50.96,34.77],[51.04,60.77],[68.1,83.33]],
  "Damocles":[[51.63,20.97],[51.36,32.3],[53.19,55.74],[76.4,61.16]],
  "Hippolytus":[[50,26.48],[50.64,40.03],[35.65,70.18],[71.21,75.92]],
  "Josephine":[[49.04,28.31],[49.52,40.83],[33.97,19.70],[70.97,78.79]],
  "Giselle":[[49.04,29.19],[49.44,43.70],[50.40,78.63],[63.80,48.25]],
  "Gram":[[48.96,32.66],[49.92,46.57],[50.40,69.62],[83.41,73.21]],
  "Hestia":[[50.28,28.55],[50.55,42.50],[50.00,70.41],[69.04,81.18]],
  "Helbert":[[50.32,24.24],[50.63,36.08],[51.18,57.34],[77.00,67.28]],
  "Gwendolyn":[[49.88,27.27],[48.80,40.11],[49.98,58.22],[79.76,81.50]],
  "Gabriel":[[50.28,25.96],[50.40,38.04],[51.04,62.44],[76.40,67.06]],
  "Virsavia":[[49.92,27.99],[50.10,40.73],[52.70,63.40],[74.73,72.57]],
  "Vivienne":[[49.96,24.72],[48.48,38.12],[50.40,61.88],[75.36,74.40]],
  "Vanessa":[[49.96,29.03],[50.00,41.95],[50.85,65.23],[74.48,69.54]],
  "Valdes":[[50.44,28.46],[50.47,42.66],[50.68,65.35],[72.95,75.44]],
  "Bellatrix":[[49.98,27.15],[50.95,39.4],[51.3,69.9],[72.7,68.6]],
  "Aulus":[[49.84,24.56],[50,37.32],[51.20,56.06],[69.70,71.69]],
  "Arsenius":[[49,25.6],[48.9,38.7],[50.5,59.7],[70,72.4]],
  "Antonin":[[49.5,25.3],[49.5,37.7],[51.1,54.1],[69.1,73.6]],
  "Arman":[[50.6,26.4],[50.9,40],[50.9,60.7],[70.7,71.8]],
  "Aurora":[[55.6,25.0],[55.3,36.4],[52.4,53.0],[64.2,64.4]],
  "Alexandrite":[[50.2,25.8],[50.3,38.2],[53.0,58.4],[66.5,70.2]],
  "Simona":[[50.7,26],[51.3,37.7],[52.3,55],[68,81]],
  "Whisper":[[48.7,26],[50,38.3],[52.3,60.7],[67.3,80.3]],
  "Judith":[[52.3,24.7],[52.7,36.7],[56.3,61.3],[72.3,79.3]],
  "Aldo":[[50.3,23.7],[51,36.3],[55.3,56.7],[70,79]],
  "Emmett":[[52.3,24.7],[52.3,36.7],[52.3,57.7],[67,80]],
  "Julia":[[54,22.7],[56.6,34.2],[56.7,60.7],[67.7,80]],
  "Victor":[[53.3,22],[54.3,35],[55.7,55],[70.3,80.3]],
  "Ellen":[[52.7,26.3],[53,37.3],[55,60.7],[70,80.3]],
  "Dalia":[[50.3,25.7],[50.3,38],[53.3,63.3],[69.3,78.3]],
  "Lavinia":[[51,27.3],[50.3,40.3],[52.3,61],[66.7,80.7]],
  "Georgie":[[51,29.3],[51.7,42],[53.7,63.7],[70.7,81.3]],
  "Noah":[[50.3,22.7],[50.3,34.7],[51.3,59.3],[67.7,79.7]],
  "Anthony":[[49.3,26],[49.7,37.7],[49.3,57.7],[66.7,80.3]],
  "Arnold":[[51.7,25.3],[51.7,36.3],[52.7,56.7],[72,77.3]],
  "Kellay":[[50,25.3],[50,36.7],[50,64],[66.7,79.3]],
  "Max":[[51.3,29.7],[51.3,41.7],[52,62.3],[67.3,79.7]],
  "John":[[49.3,25],[50,37],[49.7,59.7],[62.7,77.7]],
  "Marlene":[[52.7,22.3],[53,34],[54,58],[66.7,79.7]],
  "Charity":[[49.7,23.3],[49.7,35.7],[51,54.7],[67.3,79.3]],
  "Lily":[[51.7,23.7],[53,35.3],[53.7,57],[68.3,80]],
  "Regulus":[[49.7,26.3],[50,38.3],[53,63],[67.7,80.3]],
  "Sirius":[[52.7,24.3],[52.3,36.3],[55,61.7],[70.3,80.7]],
  "Dirk":[[51,26.7],[51.7,39.3],[54,57.7],[70.3,80.3]],
  "Barty":[[50.3,24.7],[50.3,37.3],[52.3,58.3],[66.3,80]],
  "Caradoc":[[49.7,25.7],[50,38],[50.3,59],[67.7,78.3]],
  "Rodolphus":[[51.3,22.7],[51.3,35.7],[54.3,57.3],[70.7,79.3]],
  "Remus":[[50.7,24.7],[50.7,36.3],[52,59],[69,78.7]],
  "Peter":[[50,26.3],[50.3,38],[51.7,58],[68.3,79.7]],
  "James":[[50.3,27],[50.3,38.7],[51.3,58.3],[69.3,80]],
  "Gideon":[[51.3,24.3],[51,36.7],[51.3,62.7],[66.7,78]],
  "Evan":[[50.7,25.3],[50.7,38],[51,65.7],[70,78.7]],
  "Arthur":[[51.3,26],[51.3,38],[52,57.7],[68.7,79]],
  "Millicent":[[49.3,28.3],[49.7,40.7],[49.7,61.7],[66.3,80.3]]
};
const pupilPair={
  Esmer:[[44.51,19.83],[57.13,20.62]],
  Orla:[[42.02,31.02],[54.23,29.52]],
  EmmaSquiggle:[[43.44,31.45],[56.30,30.42]],
  EmmaVanity:[[43.46,30.46],[56.54,29.5]],
  Tristian:[[44.42,25.04],[56.54,25.28]],
  Tilda:[[45.85,26.95],[58.29,26.71]],
  Raymond:[[44.75,39.76],[56.93,40.33]],
  Poppy:[[39.95,29.90],[52.87,28.07]],
  Larunda:[[44.29,30.82],[57.53,29.91]],
  Xenophilius:[[42.19,27.95],[55.12,27.01]],
  Evelyn:[[44.65,29.98],[57.02,28.47]],
  Seamus:[[45.6,29.7],[57.28,28.83]],
  Fergus:[[46.46,29.8],[57.33,29.4]],
  Fenrir:[[43.94,24.56],[56.14,24.08]],
  Phoebus:[[45.13,28.27],[56.30,26.80]],
  Tikhon:[[45.14,27.75],[57.10,27.19]],
  Tayala:[[43.14,29.03],[55.90,28.95]],
  Elstan:[[45.77,24.64],[57.18,24.00]],
  Petunia:[[40.27,30.14],[53.35,27.75]],
  Obsidian:[[44.26,28.15],[56.26,27.99]],
  Neftida:[[45.14,31.66],[58.05,31.48]],
  Morvran:[[46.09,26.52],[58.77,26.16]],
  Molly:[[46.73,26.24],[60.37,26.56]],
  Lucius:[[44.90,27.83],[56.86,28.08]],
  Christopher:[[45.14,27.3],[57.38,28.0]],
  Coriolan:[[43.34,31.34],[56.94,31.98]],
  "Josef":[[42.26,26.16],[54.15,27.35]],
  "Janus":[[39.65,21.38],[47.87,21.34]],
  "Lucilla":[[39.10,23.44],[49.04,22.61]],
  "Rose":[[44.70,23.85],[55.30,23.75]],
  "Ethan":[[44.5,23.44],[55.5,23.05]],
  "Damocles":[[46.25,20.81],[57.02,21.13]],
  "Hippolytus":[[43.86,26.56],[56.14,26.32]],
  "Josephine":[[42.66,28.71],[55.34,27.91]],
  "Giselle":[[42.74,29.19],[55.34,29.19]],
  "Gram":[[42.50,33.01],[55.42,32.30]],
  "Hestia":[[43.94,28.55],[56.62,28.55]],
  "Helbert":[[44.97,24.48],[55.74,23.96]],
  "Gwendolyn":[[44.10,26.63],[55.58,27.90]],
  "Gabriel":[[44.48,26.16],[56.14,25.76]],
  "Virsavia":[[43.94,28.15],[55.90,27.83]],
  "Vivienne":[[43.38,23.76],[56.46,25.68]],
  "Vanessa":[[44.10,29.19],[55.82,28.87]],
  "Valdes":[[43.86,28.47],[57.02,28.45]],
  "Bellatrix":[[43.94,27.51],[56.01,26.8]],
  "Aulus":[[44.31,24.63],[55.37,24.45]],
  "Arsenius":[[43,25.6],[55,25.5]],
  "Antonin":[[43.6,25.3],[55.2,25.4]],
  "Arman":[[44.8,26.4],[56.4,26.2]],
  "Aurora":[[51.4,24.9],[62.1,25.0]],
  "Alexandrite":[[44.4,25.8],[56.1,25.8]],
  "Simona":[[45.3,25.8],[56.5,25.8]],
  "Whisper":[[43.2,25.8],[54.2,25.4]],
  "Judith":[[46.3,24.8],[58.2,24.5]],
  "Aldo":[[44.5,23.5],[56.3,23.2]],
  "Emmett":[[48.2,23.8],[57.7,24.5]],
  "Julia":[[48.5,23.5],[59.5,21.8]],
  "Victor":[[47.9,22.2],[58.7,21.7]],
  "Ellen":[[46.5,26.1],[58.7,25.6]],
  "Dalia":[[44.4,25.6],[56.3,25.1]],
  "Lavinia":[[44.5,26.7],[57.1,27.6]],
  "Georgie":[[44.5,29.3],[56.9,28.8]],
  "Noah":[[44.5,22.5],[56.5,22.6]],
  "Anthony":[[43.7,26],[54.7,26]],
  "Arnold":[[46.8,25.1],[58.2,24.8]],
  "Kellay":[[44.7,24.6],[55,24.6]],
  "Max":[[45.7,29.5],[56.8,29.5]],
  "John":[[44,24.3],[55,24.3]],
  "Marlene":[[47.7,22.5],[58.3,22.3]],
  "Charity":[[44.2,23.3],[54.7,23.1]],
  "Lily":[[46.8,23.6],[57,23.5]],
  "Regulus":[[44,25.8],[55.3,25.8]],
  "Sirius":[[46.8,24],[58,24.1]],
  "Dirk":[[44.5,26.8],[56.7,26.5]],
  "Barty":[[44.3,24.6],[56,24.5]],
  "Caradoc":[[44.2,25.5],[55.5,25.3]],
  "Rodolphus":[[45.5,22.6],[57.2,22.6]],
  "Remus":[[44.7,24],[56.2,24]],
  "Peter":[[44.3,25.6],[55.7,25.8]],
  "James":[[45,26.8],[55.7,26.8]],
  "Gideon":[[45.7,23.8],[56.3,23.8]],
  "Evan":[[44.8,25.1],[56.2,25.1]],
  "Arthur":[[45.5,25.5],[56.8,25.6]],
  "Millicent":[[43.2,28.1],[54.8,28.3]]
};
function traceOf(c){
 if(c.trace)return c.trace;
 // Reconstruct stable readings for a shift saved before the mirror was installed.
 if(!c.spell)return {mark:'',echo:''};
 const cursed=CURSES.indexOf(c.spell);
 const n=cursed>=0?cursed:c.serial%4;
 return {mark:signs[n],echo:signs[cursed>=0?n:(n+1+c.serial%3)%4]};
}
function prepareTraces(cases){
 // Three genuine pass holders wear harmless charms. A fourth charm may
 // also turn up on an out-of-date pass or on an impostor.
 const available=shuffled(cases.filter(c=>c.kind!=='curse'));
 const visitors=available.filter(c=>expected(c)==='allow').slice(0,3);
 visitors.push(available.find(c=>!visitors.includes(c)));
 const kinds=shuffled([0,1,2,3]);
 for(const c of cases)if(c.kind!=='curse')c.spell='';
 for(const c of visitors){
  const i=kinds.pop();
  c.spell=wards[i];c.trace={mark:signs[i],echo:signs[(i+1+rand(3))%4]};
 }
}
// Keep saved spell names stable. Only describe a charm that was actually seen.
const everyday=[
 {zone:3,label:'Защитные чары',sign:'Золотой щит',colour:'#86520e'},
 {zone:2,label:'Согревающие чары',sign:'Медные волны',colour:'#a14021'},
 {zone:2,label:'Чары от дождя',sign:'Бирюзовые капли',colour:'#086364'},
 {zone:3,label:'Чары от складок',sign:'Серебряная полоса',colour:'#405587'}
];
const household=c=>everyday[wards.indexOf(c.spell)];
function revealedCharm(c){
 const charm=household(c);
 return charm&&examined(c).includes(charm.zone)?charm:null
}
function examined(c){
 return c.exam??(c.casts?[0,1,2,3]:[])
}
function examineZone(c,i){
 if(!Number.isInteger(i)||i<0||i>3||examined(c).includes(i))return false;
 c.exam=[...examined(c),i];
 if(c.exam.length===4||c.spell===CURSES[i])c.casts=Math.max(1,c.casts||0);
 return true
}
function spellResult(c){
 const i=CURSES.indexOf(c.spell),danger=i>=0&&examined(c).includes(i);
 return {danger,label:danger?c.spell:'',finding:danger?guide[i].clue:''}
}
function readSpell(c){
 const n=examined(c).length,known=revealedCharm(c);
 if(!c.casts)return n?['Осмотр · '+n+'/4',known?known.label+'. Это безопасно. Продолжайте осмотр.':'Осмотр ещё не закончен.']:['Осмотреть чары',''];
 const r=spellResult(c);
 return r.danger?['Есть признак',r.finding]:['Проклятий нет',known?known.label+'. Целитель не нужен.':'Проклятий нет. Проверьте личность.']
}
function diagnosis(c){
 const i=CURSES.indexOf(c.spell),charm=household(c);
 if(i===-1)return charm?charm.label+'. '+charm.sign+' — признак безвредных чар.':'Проклятия нет.';
 return c.spell+'. '+guide[i].clue+' Нужен был целитель.'
}
function memoRow(f,i){
 return '<li style="--pigment:'+f.colour+'"><div class="etch"><svg aria-hidden="true" viewBox="0 0 36 36"><path d="'+f.art+'"/></svg></div>'+
  '<div class="legend-copy"><b>'+f.name+'</b><p>'+f.clue+'</p><em>'+shortSigns[i]+'</em></div></li>'
}
function everydayRow(w){
 return '<span style="--ink-colour:'+w.colour+'">'+w.sign+'</span>'
}
let releaseGlass=null;
function putAwayGlass(){releaseGlass?.();releaseGlass=null}
// A physical observation, independent of the four marks and the decision.
const usualReply='Ничего страшного, я приболел, но мне уже легче';
const warmReplies=new Map([
 ['Phoebus',usualReply],['Fenrir',usualReply],['Fergus',usualReply],
 ['Remus','Спасибо, я немного приболел. Мне уже гораздо лучше'],
 ['Petunia','Я приболела. Уже выпила зелье, мне легче']
]);
function hasWarmReflection(c){
 return !c.mask&&c.kind!=='double'&&warmReplies.has(c.id)
}
function renderMirror(c){
 const label=CAST[c.id].name;
 panel('mirror','<div class="scope-wrap">'+
  '<div class="scope-top">'+title('Зеркало Мунго')+'<span>'+label+'</span></div>'+
  '<aside class="guide"><div class="guide-title"><i>✦</i> Памятка целителя <i>✦</i></div>'+
  '<ol>'+guide.map(memoRow).join('')+'</ol><div class="guide-note"><b>Безвредные чары</b><div>'+everyday.map(everydayRow).join('')+'</div></div></aside>'+
  '<div id="scopeField" tabindex="0" role="group" aria-label="Осмотреть посетителя. Ведите зеркало по портрету или двигайте его стрелками." aria-describedby="scopeHint">'+
   '<div class="patient">'+img(c.id,'still')+'</div>'+
   (c.id==='Coriolan'&&c.mask!=='Serpent'?'<div id="pulseLine" role="status"></div>':'')+
   (hasWarmReflection(c)?'<div id="heatLine" role="status" aria-atomic="true"></div>':'')+
   '<div class="hand-mirror">'+img('lookingglass','gilt')+'<canvas aria-hidden="true"></canvas></div>'+
  '</div>'+
  '<div class="scope-bottom"><div id="scopeHint" role="status"><div id="scopeCount"></div><div id="scopeNote"></div></div>'+
  '<div class="scope-choices">'+btn('close','К арке','secondary')+btn('dossier','К досье','secondary')+btn('summon','Вызвать целителя','primary summon')+'</div></div>'+
  '</div>',true);
 modal.classList.add('scope');
 releaseGlass=holdMirror(c);
}

// Signs are painted in portrait coordinates and clipped by the actual glass.
function drawTrace(ctx,i,id,t){
 const [x,y]=mirrorPoints[id][i],pi=Math.PI;
 const line=(colour,width)=>{ctx.lineWidth=width;ctx.strokeStyle=colour;ctx.stroke()};
 const bright=colour=>{ctx.shadowBlur=6;ctx.shadowColor=colour;ctx.strokeStyle=ctx.fillStyle=colour};
 const circle=(a,b,r)=>{ctx.beginPath();ctx.arc(a,b,r,0,2*pi)};
 const star=(x,y,r)=>{
  ctx.beginPath();ctx.moveTo(x-r,y);ctx.lineTo(x+r,y);ctx.moveTo(x,y-r);ctx.lineTo(x,y+r);ctx.stroke()
 };
 ctx.save();ctx.translate(x,y);
 ctx.lineCap=ctx.lineJoin='round';
 if(i===0){
  for(const [a,b] of pupilPair[id]){
   ctx.save();ctx.translate(a-x,b-y);
   bright('#ffb220');circle(0,0,1.18);line('#d37210',.64);line('#fff793',.23);
   ctx.rotate(t*.9);
   for(let j=0;j<12;j++){
    ctx.rotate(pi/6);ctx.beginPath();ctx.moveTo(1.48,0);ctx.lineTo(1.75+(j%3===0?.37:0),0);line('#ffcf42',.15)
   }
   star(1.13,0,.33);
   ctx.restore()
  }
 }else if(i===1){
  bright('#b53aff');
  for(let n=-2;n<=2;n++){
   const u=n*1.94,v=1.62-.13*Math.abs(n),w=.73+.07*Math.cos(t*2+n);
   ctx.beginPath();ctx.moveTo(u-w,-v);ctx.quadraticCurveTo(u-.29,.25,u+w,v);
   ctx.moveTo(u+w,-v);ctx.quadraticCurveTo(u+.29,.25,u-w,v);
   line('#5c1688',.52);line('#f8c6ff',.187);
   ctx.fillStyle='#edb3ff';circle(u+w,v,.17);ctx.fill();
   circle(u-w,-v,.17);ctx.fill()
  }
 }else if(i===2){
  bright('#2dbaff');
  const alphabet=['M0 -2V2M0 -2L1.23 -.6L0 .6M-1 -1L0 0','M0 -2V2M-1 -1.5L1 .3M-1 -.2L1 1.5','M0 2V-2M-1 -.3L0 -2L1 -.3','M0 -2L1.3 0L0 2L-1.3 0Z M0 2V-2','M0 2V-2M-1 -1L0 0L1 -1'];
  for(let n=-2;n<=2;n++){
   const a=(t*.35+(n+2)*.21)%1;
   ctx.save();ctx.globalAlpha*=.25+.75*Math.sin(a*pi);
   ctx.translate(3*n,1-n*n*.31-a*2.7);ctx.rotate(-.16*n);
   const p=new Path2D(alphabet[n+2]);ctx.lineWidth=.48;ctx.stroke(p);ctx.strokeStyle='#e2ffff';ctx.lineWidth=.17;ctx.stroke(p);
   ctx.restore()
  }
  ctx.lineWidth=.14;ctx.strokeStyle='#cdf6ff';
  for(let n=0;n<11;n++){const f=(n*.37+t*.43)%1;ctx.globalAlpha=1-f;star(Math.sin(n*2)*6,-2-f*6,.19)}
 }else{
  const beat=Math.pow((Math.cos(t*5.7)+1)/2,4);
  bright('#ff1934');ctx.scale(.88+.13*beat,.88+.13*beat);
  ctx.shadowBlur=9+7*beat;
  ctx.save();ctx.rotate(.2*t);ctx.setLineDash([.15,.85]);circle(0,0,6);line('#ffb6ac',.28);ctx.restore();
  ctx.scale(.35,.35);ctx.translate(-18,-17);
  const seal=new Path2D(guide[3].art);
  ctx.lineWidth=3.5;ctx.strokeStyle='#a60015';ctx.stroke(seal);
  ctx.lineWidth=1.47;ctx.strokeStyle='#ff3843';ctx.stroke(seal);
  ctx.lineWidth=.58;ctx.strokeStyle='#ffdbbb';ctx.stroke(seal);
 }
 ctx.restore()
}

function holdMirror(c){
 const field=$('scopeField'),patient=field.querySelector('.patient'),face=patient.querySelector('img'),
  glass=field.querySelector('.hand-mirror'),canvas=glass.querySelector('canvas'),g=canvas.getContext('2d');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 Robe.fit(face,c.id);
 // The mirror sees the borrowed appearance too. Neither the reflection nor
 // a spoken aside tests for Polyjuice or records a curse.
 const reflection=assets[c.id+'Glass']?new Image():null;
 const aside=c.id==='Coriolan'&&c.mask!=='Serpent'?$('pulseLine'):null;
 const heat=hasWarmReflection(c)?$('heatLine'):null;
 if(reflection){
  reflection.addEventListener('load',queue);
  reflection.src=assets[c.id+'Glass'];
 }
 const positions=mirrorPoints[c.id],curse=CURSES.indexOf(c.spell),clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const ward=household(c),wardIndex=wards.indexOf(c.spell);
 const columns=positions.map(([x])=>x/100);
 const left=Math.min(...columns),right=Math.max(...columns);
 let width,height,side,ox,oy,dx,dy,mw,zoom,minLensX,maxLensX,first=true,
  active=-1,hold=0,raf=0,live=true,grab=null,stamp=0;
 const tracked=(i)=>examined(c).includes(i);
 function sync(){
  const n=examined(c).length,found=spellResult(c).danger,charm=revealedCharm(c);
  const title=$('scopeCount'),desc=$('scopeNote');
  title.textContent=(found?'След проклятия':n===4?'Осмотр завершён':'Осмотр · '+n+'/4')+' · Заряды '+mirrorLeft(scene)+'/'+mirrorLimit;
  if(found)desc.textContent=guide[curse].clue;
  else if(charm)desc.textContent=charm.label+' безвредны. '+(n===4?'Проклятий нет.':'Продолжайте осмотр.');
  else if(n===4)desc.textContent='Следов проклятия нет. Проверьте личность и пропуск.';
  else desc.textContent='Ведите зеркало по портрету мышью, пальцем или стрелками.';
  field.classList.toggle('revealed',found&&active===curse);
 }
 function record(){
  if(!live||active<0||!examineZone(c,active))return;
  sync();if(active===curse)foley('danger');else if(active===ward?.zone)foley('tick');updateTools(c);
  say(readSpell(c)[1],'detection');save()
 }
 function paint(ts){
  if(!live)return;
  raf=0;
  const effect=active>=0&&(active===curse||active===ward?.zone);
  const t=reduce?1:ts/1000;
  const pixels=canvas.width,scale=pixels/(mw*.718),q=scale*zoom;
  g.setTransform(1,0,0,1,0,0);
  g.clearRect(0,0,pixels,pixels);
  g.setTransform(q,0,0,q,pixels*.5+(ox-dx)*q,pixels*.5+(oy-dy)*q);
  const source=reflection?.complete&&reflection.naturalWidth?reflection:face;
  if(source.complete&&source.naturalWidth){
   g.save();Robe.clip(g,c.id,0,0,side,side);
   g.drawImage(source,0,0,side,side);g.restore()
  }
  g.scale(side/100,side/100);
  if(effect){
   if(active===curse)drawTrace(g,active,c.id,t);
   else drawHousehold(g,wardIndex,...positions[ward.zone],t);
   if(!reduce)raf=requestAnimationFrame(loop)
  }
  stamp=ts
 }
 function loop(ts){
  if(!live)return;
  if(ts-stamp<32){raf=requestAnimationFrame(loop);return}
  paint(ts)
 }
 function queue(){if(!raf&&live)raf=requestAnimationFrame(paint)}
 function position(x,y,inspect=true,instant=false){
  dx=clamp(x,minLensX,maxLensX);dy=clamp(y,.386*mw,height-.371*mw);
  glass.style.transform='translate3d('+(dx-.5*mw)+'px,'+(dy-.522*mw)+'px,0)';
  const px=(dx-ox)*100/side,py=(dy-oy)*100/side;
  let next=-1,dist=1;
  if(inspect)positions.forEach(([a,b],i)=>{
   // No landmarks, snapping or proximity cues. The magic itself must
   // intersect the lens. Plain fabric and skin tolerate a broader sweep.
   const marked=i===curse||i===ward?.zone;
   const rx=marked?(i===0?13:10.3):[16,15,20,24][i];
   const ry=marked?9.8:[10,10,14,16][i];
   const d=((a-px)/rx)**2+((b-py)/ry)**2;
   if(d<=dist){dist=d;next=i}
  });
  if(aside){
   const text=next===0||next===1?'«У вас участился пульс. А осматривают, кажется, меня».':'';
   if(aside.textContent!==text)aside.textContent=text;
  }
  if(heat&&next!==active){
   const warm=next===0||next===1;
   field.classList.toggle('warmReading',warm);
   if(warm&&!heat.innerHTML)heat.innerHTML='<b>38,6 °C</b> <span>Хм… У вас температура?</span><br>«'+warmReplies.get(c.id)+'».';
   else if(!warm)heat.innerHTML='';
  }
  if(next!==active){
   clearTimeout(hold);active=next;sync();
   if(active!==-1&&!tracked(active))hold=setTimeout(record,85)
  }
  if(active>=0&&(instant||dist<.36)&&!tracked(active))record();
  queue()
 }
 function layout(){
  if(!live||!field.isConnected)return;
  const oldX=(dx-ox)/side,oldY=(dy-oy)/side;
  width=field.clientWidth;height=field.clientHeight;
  if(!width||!height)return;
  // One scale for all portraits. The widest pair of marks spans 52.5%
  // of the painting. Keep another 8% on either side for the visible sigils.
  side=Math.min(height*.988,width*1.46);
  oy=height-side;ox=(width-side)/2;
  if(side>width){
   // Centre the eyes unless that would hide a shoulder or a sleeve.
   ox=clamp(width/2-columns[0]*side,(.08-left)*side,width-(right+.08)*side);
  }
  field.classList.toggle('spaceAbove',oy>116);
  patient.style.cssText='left:'+ox+'px;top:'+oy+'px;width:'+side+'px;height:'+side+'px';
  mw=clamp(side*.48,Math.min(126,width*.57,height*.51),Math.min(268,width*.61));
  // Let the rim cross the frame only as far as needed to inspect edge marks.
  minLensX=Math.min(.372*mw,ox+left*side);
  maxLensX=Math.max(width-.372*mw,ox+right*side);
  glass.style.width=mw+'px';
  zoom=clamp(mw*.718/(side*.245),1.25,1.66);
  canvas.width=canvas.height=Math.round(mw*.718*Math.min(2,window.devicePixelRatio||1.5));
  if(first){
   first=false;
   position(Math.max(.43*mw,ox+side*.18),oy+side*.545,false)
  }else position(ox+side*oldX,oy+side*oldY,active!==-1);
 }
 function local(e){
  const r=field.getBoundingClientRect();
  return [(e.clientX-r.left)*width/r.width,(e.clientY-r.top)*height/r.height]
 }
 function down(e){
  if(!e.isPrimary||e.button!==0)return;
  const [x,y]=local(e),handle=Math.abs(x-dx)<.17*mw&&y>dy+.39*mw&&y<dy+mw;
  grab={id:e.pointerId,x:handle?x-dx:0,y:handle?y-dy:0};
  field.setPointerCapture(e.pointerId);
  if(!handle)position(x,y,true,true)
 }
 function move(e){
  if(!e.isPrimary)return;
  if(grab?.id!==e.pointerId&&e.pointerType!=='mouse')return;
  const [x,y]=local(e);
  position(x-(grab?.x||0),y-(grab?.y||0))
 }
 function lift(e){
  if(grab?.id!==e.pointerId)return;
  if(e.type==='pointerup')record();
  grab=null
 }
 function keys(e){
  if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();
  const step=side*(e.shiftKey ? .025 : .063);
  const [nx,ny]={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  position(dx+step*nx,dy+step*ny,true,true)
 }
 field.addEventListener('pointerdown',down);
 field.addEventListener('pointermove',move);
 field.addEventListener('pointerup',lift);
 field.addEventListener('pointercancel',lift);
 field.addEventListener('lostpointercapture',lift);
 field.addEventListener('contextmenu',e=>e.preventDefault());
 modal.addEventListener('keydown',keys);
 const observer=new ResizeObserver(layout);
 observer.observe(field);
 // Use the same small still if the player opens the mirror before the
 // full portrait has arrived. A fresh visit to the mirror retries the original.
 const pack=$('miniatures');
 function backup(){
  if(!live||face.naturalWidth)return;
  const url=miniature(c.id);
  if(url&&face.getAttribute('src')!==url)face.src=url
 }
 face.addEventListener('load',queue);
 face.addEventListener('error',backup);
 pack?.addEventListener('load',backup);
 if(!$('passportPhoto').naturalWidth||$('passportPhoto').getAttribute('src')?.startsWith('data:')||face.complete)backup();
 const stillTimer=setTimeout(backup,1200);
 layout();sync();
 return ()=>{
  live=false;clearTimeout(stillTimer);
  pack?.removeEventListener('load',backup);
  face.removeEventListener('error',backup);
  reflection?.removeEventListener('load',queue);observer.disconnect();
  cancelAnimationFrame(raf);clearTimeout(hold);modal.removeEventListener('keydown',keys)
 }
}

function drawHousehold(g,kind,x,y,t){
 const {sin,cos,PI}=Math,base=g.globalAlpha;
 const ink=['#663508','#6b1b10','#034657','#2a3158'][kind];
 const hue=['#ffbe31','#ff762b','#38ede0','#bcdcff'][kind];
 const light=['#fff5b0','#ffe395','#d9ffff','#ffffff'][kind];
 const fill=c=>{g.fillStyle=c;g.fill()};
 const line=(c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke()};
 const shine=w=>{line(ink+'aa',w+.42);line(hue,w+.16);line(light,w)};
 const dot=(a,b,r,c)=>{g.beginPath();g.arc(a,b,r,0,2*PI);fill(c)};
 const spark=(a,b,r)=>{
  g.beginPath();g.moveTo(a,b-r);
  for(const s of [1,-1]){
   g.quadraticCurveTo(a+s*r*.09,b-s*r*.1,a+s*r*.77,b);
   g.quadraticCurveTo(a+s*r*.09,b+s*r*.1,a,b+s*r)
  }
  fill(light)
 };
 g.save();g.translate(x,y);g.lineCap=g.lineJoin='round';
 const halo=g.createRadialGradient(0,0,1,0,0,10.5);
 halo.addColorStop(0,ink+'cb');halo.addColorStop(.58,ink+'86');halo.addColorStop(1,ink+'00');
 g.fillStyle=halo;g.fillRect(-10.5,-10.5,21,21);
 if(kind===0){
  // Golden scales set into a double-edged escutcheon.
  const shield=new Path2D('M0 -7.6Q3 -5.7 6.7 -5.4C6.5 1 5.7 5.2 0 8.1C-5.7 5.2 -6.5 1 -6.7 -5.4Q-3 -5.7 0 -7.6Z');
  g.save();g.clip(shield);g.fillStyle='#65330888';g.fill(shield);
  for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
   const a=3.46*i+(j%2)*1.73,b=3*j;
   const f=(.5+.5*cos(.7*a+.47*b-3.1*t))**4;
   g.beginPath();g.moveTo(a,b-2);g.lineTo(a+1.73,b-1);g.lineTo(a+1.73,b+.7);
   g.quadraticCurveTo(a+1.6,b+1.45,a,b+2);
   g.quadraticCurveTo(a-1.6,b+1.45,a-1.73,b+.7);g.lineTo(a-1.73,b-1);
   g.globalAlpha=base*(.09+.51*f);fill(hue);
   g.globalAlpha=base*(.42+.58*f);line(light,.15+.11*f)
  }
  g.restore();g.strokeStyle=ink;g.lineWidth=.85;g.stroke(shield);
  g.strokeStyle=light;g.lineWidth=.33;g.stroke(shield);
  g.save();g.scale(.89,.88);g.strokeStyle=hue;g.lineWidth=.17;g.stroke(shield);g.restore();
  g.shadowColor=hue;g.shadowBlur=5;
  for(let i=0;i<24;i++){
   const p=(.24*t+i*.38197)%1,a=7.8*sin(i*8.4+p*.39),b=5*cos(i*2.7)+2-5*p;
   g.globalAlpha=base*sin(PI*p);
   if(i%5===0)spark(a,b,1.15);else dot(a,b,.12+.07*(i%3),light)
  }
 }else if(kind===1){
  // Heating currents twist up from a bed of embers.
  const heat=g.createLinearGradient(0,6,0,-8);
  heat.addColorStop(0,'#ff421000');heat.addColorStop(.35,'#ffc251');
  heat.addColorStop(.7,'#ff7b32');heat.addColorStop(1,'#fb593100');
  g.shadowColor='#ff5a14';g.shadowBlur=6;
  for(let i=-1;i<=1;i++){
   const a=i*4,b=Math.abs(i)*2,u=sin(t*3+i*1.6),v=cos(t*3+i*1.6);
   g.beginPath();g.moveTo(a-1,6);
   g.bezierCurveTo(a+5+u,1,a-5+v,-1,a+1+u,b-8);
   g.bezierCurveTo(a-2+v,-1,a+6+u,1,a-1,6);
   fill(heat);line(heat,.22);
   g.beginPath();g.moveTo(a-.25,4.6);g.bezierCurveTo(a+3.4+u,1,a-3.1+v,-1,a+.1+u,b-5.8);
   line(light,.22)
  }
  for(let i=0;i<24;i++){
   const p=(t*.37+.618*i)%1,angle=7*p+i*3.7;
   const a=sin(angle)*(7.8-3*p),b=6.6-14*p+1.25*cos(angle);
   g.globalAlpha=base*sin(p*PI);
   g.beginPath();g.ellipse(a,b,.12+.07*(i%3),.25+.32*(i%2),cos(angle),0,2*PI);
   fill(i%3?light:hue)
  }
 }else if(kind===2){
  // The drop trajectory and splash both use the same parabolic surface.
  const roof=a=>.073*a*a-1;
  const veil=g.createLinearGradient(0,-1,0,6);
  veil.addColorStop(0,'#40fff8a0');veil.addColorStop(1,'#19d8ea00');
  g.beginPath();g.moveTo(-8.5,roof(8.5));g.quadraticCurveTo(0,-2-roof(8.5),8.5,roof(8.5));
  shine(.29);g.lineTo(8.5,6);g.lineTo(-8.5,6);fill(veil);
  g.beginPath();g.moveTo(-7,roof(7)+.75);g.quadraticCurveTo(0,-1.25-roof(7),7,roof(7)+.75);line('#bffff899',.14);
  g.shadowColor=hue;g.shadowBlur=4;
  for(let i=0;i<7;i++){
   const p=(.72*t+3*i/7)%1,a=(i-3)*2.12,s=i<3?-1:1;
   const f=(p-.57)/.43,b=roof(a)-.45;
   const u=a+(f<0?-.95*f:s*f*2.9),v=b+(f<0?(2*f+f*f)*(8.3-a*a*.057):f*(15*f-13));
   g.globalAlpha=base*Math.min(1,p*8,(1-p)*6);
   g.save();g.translate(u,v);g.rotate(f<0?.12:s*(.32+2.6*f));g.scale(1,f<0?1:.75);
   g.beginPath();g.moveTo(0,-1.36);g.bezierCurveTo(-.17,-.87,-.57,-.41,-.57,0);
   g.arc(0,0,.57,PI,0,true);g.quadraticCurveTo(.56,-.44,0,-1.36);
   fill('#099eb4');line(light,.15);dot(-.17,-.12,.18,light);g.restore();
   if(f>=0&&f<.62){
    g.globalAlpha=base*(1-f/.62);g.beginPath();
    g.ellipse(a,b+.45,.41+2*f,.13+.5*f,Math.atan(.146*a),0,2*PI);line(light,.17);
    spark(a,b+.18,1.18);dot(a-s*2*f,b-5*f+6*f*f,.17,light)
   }
  }
 }else{
  // Passing light erases the satin creases, then fades as the cloth gathers again.
  const p=(t*.36+.09)%1,h=-7.45+14.9*p;
  g.rotate(-.23);
  const silk=g.createLinearGradient(-7,0,7,0);
  ['#58649800','#465789a8','#c4d2ecaa','#4e6796b0','#93a6cba8','#7380bc00'].forEach((c,i)=>silk.addColorStop(i/5,c));
  g.beginPath();g.moveTo(-7,-6);g.quadraticCurveTo(0,-8,7,-6);g.lineTo(7,6);g.quadraticCurveTo(0,8,-7,6);fill(silk);
  for(let i=-2;i<=2;i++){
   const b=i*2.45,a=5.9-.33*Math.abs(i),k=1.5*sin(5*i+2);
   g.globalAlpha=base*Math.min(1,Math.max(0,(b-h+1)*.52)+Math.max(0,(p-.82)*5.56));
   g.beginPath();g.moveTo(-a,b+.5);g.bezierCurveTo(-1,b-k,2,b+k,a,b-.5);
   g.quadraticCurveTo(0,b+2.25,-a,b+.5);fill('#202642c9');
   g.beginPath();g.moveTo(-a,b+.5);g.bezierCurveTo(-1,b-k,2,b+k,a,b-.5);line('#d4edff',.23)
  }
  g.globalAlpha=base*Math.min(1,p*7,(1-p)*7);
  g.shadowBlur=6;g.shadowColor=hue;
  g.beginPath();g.moveTo(-7,h);g.quadraticCurveTo(0,h-1,7,h);shine(.34);
  for(let i=0;i<13;i++){
   const f=(t*1.6+.382*i)%1,a=6.7*sin(i*4.3);
   spark(a,h-.4-Math.min(2,h+7.5)*f,.15+sin(f*PI)*(i%3?.38:1.04))
  }
 }
 g.restore()
}
