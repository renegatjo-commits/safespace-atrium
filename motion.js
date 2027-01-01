'use strict';
const banterArt=['CaradocReact','JanusHalf','JanusFold','JanusWait','JanusBlink','JanusRoll','CaradocLook','CaradocGrin','CaradocReply','CaradocExit'];
const quips=[
 {speaker:'Янус Тики',parts:['Свободен,','не отлынивай от работы.']},
 {speaker:'Карадок Дирборн',parts:['Не нравится, что заставляю','работать тебя?']}
].map(q=>({...q,text:q.parts.join(' ')}));
// The busts share a bottom anchor, but their painted shoulders and cuffs
// meet the edge of the sheet at different heights. Trace only the outside
// of the cloth, in thousandths of the artboard. Keep the same seam through
// all the drawings of a gesture, including animated WebP frames.
const Robe=(()=>{
 const hem=[57,606, 33,705,17,924,4,1000];
 const fitted=[89,588, 55,674,45,742,36,798, 28,842,9,922,3,1000];
 const wide=[102,572, 65,632,61,703,51,746, 36,814,14,867,4,1000];
 const drape=[94,560, 64,629,53,719,42,773, 30,833,12,914,3,1000];
 const pleat=[58,597, 39,651,33,706,30,733, 28,753,34,765,31,786, 27,810,9,912,4,1000];
 const velvet=[50,572, 30,633,24,707,23,736, 22,755,29,761,26,789, 22,834,8,913,3,1000];
 const fur=[47,490, 27,551,12,647,10,701, 8,756,27,791,41,823, 29,869,8,945,5,1000];
 const gold=[0,771, 0,800,10,820,33,833, 22,880,11,938,3,1000];
 const goldR=[0,761, 1,791,10,808,34,821, 23,853,13,920,4,1000];
 const mantle=[0,705, 2,746,21,778,46,804, 25,871,11,949,4,1000];
 const folds=[95,604, 64,655,50,706,46,767, 41,832,10,927,4,1000];
 const narrow=[30,680, 21,777,8,966,4,1000];
 const cap=[90,560, 54,641,42,712,38,747, 34,803,11,920,4,1000];
 const soft=[49,507, 43,581,40,659,36,706, 31,777,10,876,3,1000];
 const josef=[60,680, 36,724,24,778,19,819, 13,877,9,942,3,1000];
 const lapel=[82,681,43,725,28,795,22,848, 15,893,8,965,3,1000];
 const thorn=[70,646,37,684,29,741,24,798, 20,853,9,942,3,1000];
 const raven=[61,668, 37,700,25,751,21,798, 17,856,10,943,3,1000];
 // Neftida’s smoke rises beyond her shoulder. Limit the mask to the lower sleeves.
 const sleeve=[8,870, 8,886,6,908,5,928, 4,954,4,974,2,1000];
 const strap=[56,708, 34,728,25,757,22,784, 16,856,10,943,3,1000];
 const tweed=[51,704, 34,740,29,770,27,799, 25,841,11,931,4,1000];
 const cloak=[63,682, 37,712,23,746,20,791, 16,856,10,943,3,1000];
 const hide=[57,706, 35,726,29,737,26,755, 22,773,26,790,24,803, 16,856,8,933,4,1000];
 const frost=[63,688, 37,724,39,758,31,808, 21,868,11,931,3,1000];
 const pelt=[60,489,51,497,50,493,47,498,48,495,54,502,58,496,48,501,44,499,41,504,42,501,51,506,55,500,46,504,43,503,40,508,41,505,49,509,53,503,44,507,41,505,38,510,39,507,47,512,51,506,39,513,38,514,35,519,36,516,42,518,46,512,37,516,33,518,30,523,31,520,40,521,44,515,33,523,31,524,28,529,29,526,36,528,40,522,29,528,27,527,24,532,25,529,32,533,36,527,28,531,24,531,21,536,22,533,31,536,35,530,24,538,26,538,23,543,24,540,27,543,31,537,22,544,23,542,20,547,21,544,25,549,29,543,20,548,14,548,11,553,12,550,23,553,27,547,18,555,19,556,16,561,17,558,21,560,25,554,17,561,16,562,13,567,14,564,20,566,24,560,16,568,13,570,10,575,11,572,19,573,23,567,13,573,16,571,13,576,14,573,16,578,20,572,13,580,15,578,12,583,13,580,16,585,20,579,14,586,12,589,9,594,10,591,17,591,21,585,15,591,15,591,12,596,13,593,18,596,22,590,15,593,12,594,9,599,10,596,18,598,22,592,15,596,14,596,11,601,12,598,18,601,22,595,16,600,14,603,11,608,12,605,19,605,23,599,17,605,15,609,12,614,13,611,20,610,24,604,19,612,17,615,14,620,15,617,22,617,26,611,20,619,18,620,15,625,16,622,23,624,27,618,20,624,16,628,13,633,14,630,23,629,27,623,21,630,13,637,10,642,11,639,24,635,28,629,21,636,21,640,18,645,19,642,24,641,28,635,21,643,16,650,13,655,14,652,24,648,28,642,21,645,21,646,18,651,19,648,24,650,28,644,21,651,24,652,21,657,22,654,24,656,28,650,20,657,19,662,16,667,17,664,23,662,27,656,20,664,13,675,10,680,11,677,23,669,27,663,20,666,17,673,14,678,15,675,23,671,27,665,20,673,15,681,12,686,13,683,23,678,27,672,20,679,15,688,12,693,13,690,23,684,27,678,20,682,16,690,13,695,14,692,23,687,27,681,21,685,21,689,18,694,19,691,24,690,28,684,21,690,16,697,13,702,14,699,24,695,28,689,22,693,18,703,15,708,16,705,25,698,29,692,22,695,20,699,17,704,18,701,25,700,29,694,23,697,20,703,17,708,18,705,26,702,30,696,24,701,20,711,17,716,18,713,27,706,31,700,25,705,19,713,16,718,17,715,28,710,32,704,26,708,25,714,22,719,23,716,29,713,33,707,27,711,22,719,19,724,20,721,30,716,34,710,28,715,28,718,25,723,26,720,31,720,35,714,30,720,28,726,25,731,26,728,33,725,37,719,31,722,28,731,25,736,26,733,34,727,38,721,32,726,29,732,26,737,27,734,35,731,39,725,34,733,34,738,31,743,32,740,37,738,41,732,35,736,26,750,23,755,24,752,38,741,42,735,35,738,30,750,27,755,28,752,38,743,42,737,36,742,34,751,31,756,32,753,39,747,43,741,37,746,37,750,34,755,35,752,40,751,44,745,38,752,39,756,36,761,37,758,41,757,45,751,38,759,37,765,34,770,35,767,41,764,45,758,39,762,35,773,32,778,33,775,42,767,46,761,39,769,36,780,33,785,34,782,42,774,46,768,39,775,34,790,31,795,32,792,42,780,46,774,40,779,40,788,37,793,38,790,43,784,47,778,40,783,40,789,37,794,38,791,43,788,47,782,41,786,40,796,37,801,38,798,44,791,48,785,42,791,38,801,35,806,36,803,45,796,49,790,43,798,42,806,39,811,40,808,46,803,50,797,44,801,37,817,34,822,35,819,47,806,51,800,45,804,42,814,39,819,40,816,48,809,52,803,47,810,44,823,41,828,42,825,50,815,54,809,50,816,51,823,48,828,49,825,53,821,57,815,52,821,52,828,49,833,50,830,55,826,59,820,55,828,56,835,53,840,54,837,58,833,62,827,46,851,34,856,25,885,15,917,9,955,5,1000];
 const peltR=[59,489,53,494,55,493,52,498,53,495,56,499,60,493,50,498,51,497,48,502,49,499,53,503,57,497,47,501,45,501,42,506,43,503,50,506,54,500,44,505,41,506,38,511,39,508,47,510,51,504,40,510,36,508,33,513,34,510,43,515,47,509,37,514,31,515,28,520,29,517,40,519,44,513,31,521,29,522,26,527,27,524,34,526,38,520,28,526,29,523,26,528,27,525,31,531,35,525,25,532,25,533,22,538,23,535,28,537,32,531,22,538,14,539,11,544,12,541,25,543,29,537,19,544,16,547,13,552,14,549,22,549,26,543,17,551,13,552,10,557,11,554,20,556,24,550,17,553,13,556,10,561,11,558,20,558,24,552,16,557,15,557,12,562,13,559,19,562,23,556,15,564,10,568,7,573,8,570,18,569,22,563,15,567,12,570,9,575,10,572,18,572,22,566,15,572,9,576,6,581,7,578,18,577,22,571,16,579,13,580,10,585,11,582,19,584,23,578,18,585,19,585,16,590,17,587,21,590,25,584,19,590,12,596,9,601,10,598,22,595,26,589,19,593,15,598,12,603,13,600,22,598,26,592,20,596,13,602,10,607,11,604,23,601,27,595,21,601,16,604,13,609,14,606,24,606,28,600,22,606,18,612,15,617,16,614,25,611,29,605,23,610,20,616,17,621,18,618,26,615,30,609,23,615,21,619,18,624,19,621,26,620,30,614,23,621,22,626,19,631,20,628,26,626,30,620,23,626,21,630,18,635,19,632,26,631,30,625,23,632,23,633,20,638,21,635,26,637,30,631,22,638,14,646,11,651,12,648,25,643,29,637,22,640,23,643,20,648,21,645,25,645,29,639,22,646,15,653,12,658,13,655,25,651,29,645,22,653,21,657,18,662,19,659,25,658,29,652,22,660,19,669,16,674,17,671,25,665,29,659,23,665,19,674,16,679,17,676,26,670,30,664,24,670,22,676,19,681,20,678,27,675,31,669,26,677,28,681,25,686,26,683,29,682,33,676,28,683,24,690,21,695,22,692,31,688,35,682,28,685,24,693,21,698,22,695,31,690,35,684,30,690,29,695,26,700,27,697,33,695,37,689,33,697,33,703,30,708,31,705,36,702,40,696,34,701,31,710,28,715,29,712,37,706,41,700,36,706,27,722,24,727,25,724,39,711,43,705,37,708,38,713,35,718,36,715,40,713,44,707,37,710,31,724,28,729,29,726,40,715,44,709,38,712,32,723,29,728,30,725,41,717,45,711,39,719,33,730,30,735,31,732,42,724,46,718,39,722,37,730,34,735,35,732,42,727,46,721,40,729,34,740,31,745,32,742,43,734,47,728,40,731,42,733,39,738,40,735,43,736,47,730,41,733,38,742,35,747,36,744,44,738,48,732,41,738,40,744,37,749,38,746,44,743,48,737,41,741,35,754,32,759,33,756,44,746,48,740,42,748,37,763,34,768,35,765,45,753,49,747,42,752,41,758,38,763,39,760,45,757,49,751,43,755,41,764,38,769,39,766,46,760,50,754,44,759,42,770,39,775,40,772,47,764,51,758,45,765,42,774,39,779,40,776,48,770,52,764,47,770,43,785,40,790,41,787,50,775,54,769,50,777,44,792,41,797,42,794,53,782,57,776,54,784,49,797,46,802,47,799,57,789,61,783,56,788,51,803,48,808,49,805,59,793,63,787,49,813,38,828,32,858,23,896,10,954,5,1000];
 const royal=[64,618,48,634,37,652,33,677,29,700,34,729,40,749,43,760,43,770,39,782,29,816,23,852,22,870,21,882,23,891,22,900,20,925,7,960,5,1000];
 const royalR=[65,619,46,637,34,662,30,681,25,705,33,726,39,749,45,770,40,776,35,788,28,807,25,832,25,850,24,870,27,882,25,892,19,923,7,960,5,1000];
 // These sleeves need room to flare below the shoulder. The lead-in to
 // Orla's right sleeve stays outside the full arc of the dragon's tail.
 const brocade=[84,674, 56,700,44,728,38,757, 31,793,35,800,25,832, 13,870,12,945,5,1000];
 const brocadeR=[85,671, 57,700,46,723,39,754, 32,785,33,804,26,830, 14,874,13,931,5,1000];
 const stars=[52,770, 34,803,29,842,24,874, 19,903,10,943,5,1000];
 const lantern=[49,665, 33,695,29,704,27,734, 26,750,36,755,31,778, 23,831,18,937,4,1000];
 const song=[40,729, 27,754,32,781,26,805, 18,842,14,933,5,1000];
 const ink=[27,817, 13,865,17,896,4,1000];
 const sail=[26,838, 16,874,15,942,4,1000];
 const profiles={
  Esmer:[null,null],
  Orla:[brocade,brocadeR],
  EmmaSquiggle:[ink,ink],
  EmmaVanity:[null,null],
  Tristian:[null,null],
  Tilda:[null,null],
  Raymond:[null,null],
  Poppy:[null,null],
  Larunda:[sail,sail],
  Xenophilius:[stars,stars],
  Evelyn:[null,null],
  Seamus:[song,song],
  Fergus:[lantern,lantern],
  Fenrir:[pelt,peltR],
  Phoebus:[royal,royalR],
  Tikhon:[frost,frost],
  Tayala:[hide,hide],
  Elstan:[cloak,cloak],
  Petunia:[tweed,tweed],
  Obsidian:[strap,strap],
  Neftida:[sleeve,sleeve],
  Morvran:[raven,raven],
  Molly:[null,null], // Preserve the silhouette of the loose curls.
  Lucius:[null,null], // Both cels already follow the sleeve and cloak contours.
  Christopher:[thorn,thorn],
  Coriolan:[lapel,lapel],
  Josef:[josef,josef],
  Helbert:[gold,goldR],Gabriel:[gold,goldR],Damocles:[mantle,mantle],
  Hestia:[[68,602, 62,666,48,698,39,771, 30,833,13,907,4,1000],fitted],Gram:[folds,wide],Giselle:[velvet,velvet],
  Virsavia:[pleat,pleat],Gwendolyn:[pleat,fitted],Hippolytus:[cap,drape],
  Arman:[drape,drape],Aulus:[drape,drape],Valdes:[wide,wide],
  Vanessa:[pleat,fitted],Vivienne:[pleat,fitted],Josephine:[cap,fitted],
  Bellatrix:[fitted,drape],Arsenius:[fitted,fitted],Antonin:[cap,cap],
  Ethan:[drape,drape],Anthony:[fitted,drape],Arnold:[fitted,drape],
  Noah:[drape,wide],Emmett:[soft,soft],James:[drape,fitted],Evan:[fitted,drape],
  Millicent:[cap,cap],Whisper:[fitted,fitted],Aldo:[fitted,drape],
  Lavinia:[fur,fur],Kellay:[cap,cap],Sirius:[hem,fitted],
  Remus:[narrow,soft],Simona:[hem,[85,691, 56,825,45,957,35,1000]],
  Charity:[[107,797, 107,894,103,980,86,1000],hem],
  Caradoc:[fitted,hem],CaradocExit:[null,[144,708, 58,758,26,787,26,850, 26,916,12,961,5,1000]],
  Riddle:[fitted,fitted],Vampire:[cap,cap],Crone:[narrow,narrow],Elder:[narrow,narrow],
  OfficerL:[null,null],OfficerR:[null,null],Serpent:[null,null],Aurora:[null,null]
 };
 const cache=new Map();
 function outline(key){
  const id=key.replace(/(React|Turn|Loop|Pass|Gate|Mid|Watch|Grin|Look|Reply)$/,'');
  if(cache.has(id))return cache.get(id);
  const [left,right]=profiles[id]||[hem,hem];
  if(!left&&!right)return null;
  let d='M0 0';
  if(left){
   d+='V'+(left[1]-32)+'L'+left[0]+' '+left[1]+'C'+left.slice(2).join(' ');
  }else d+='V1000';
  if(right){
   const points=[];
   for(let i=right.length-2;i>=0;i-=2)points.push(1000-right[i],right[i+1]);
   d+='H'+points[0]+'C'+points.slice(2).join(' ')+'L1000 '+(right[1]-32);
  }else d+='H1000';
  // The crown on these drawings also meets the top of the sheet.
  if(id==='Ethan')d+='V0H642L615 20C589 9 587 7 568 9C545 2 523 0 505 4C476 -2 448 4 435 10Q402 4 380 18L348 0Z';
  else if(id==='Riddle')d+='V0H613L562 10Q527 -2 500 2Q463 1 437 13L401 0Z';
  else d+='V0Z';
  const shape={d};
  cache.set(id,shape);
  return shape
 }
 function fit(img,id){
  const shape=outline(id);
  if(!shape)return;
  if(!shape.mask){
   const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000"><path fill="white" d="'+shape.d+'"/></svg>';
   shape.mask='url("data:image/svg+xml,'+encodeURIComponent(svg)+'") 50% 100% / contain no-repeat';
  }
  img.style.webkitMask=shape.mask;
  img.style.mask=shape.mask
 }
 // Keep the camera transform intact when clipping a figure within a scene.
 function clip(g,id,x,y,w,h){
  const shape=outline(id);
  if(!shape)return;
  const current=g.getTransform();
  g.translate(x,y);g.scale(w/1000,h/1000);
  g.clip(shape.path||(shape.path=new Path2D(shape.d)));
  g.setTransform(current)
 }
 return {fit,clip}
})();
const Film=(()=>{
 const cache=new Map(),canvas=document.getElementById('cinema'),skipButton=document.getElementById('skip');
 const pi=Math.PI,TAU=2*pi;
 let g=canvas.getContext('2d',{alpha:false});
 let stop=null,W,H;
 const clamp=x=>Math.min(1,Math.max(0,x));
 function fade(x,a=0,b=1){let u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
 const mix=(a,b,t)=>a+(b-a)*t;
 function picture(k,priority='auto'){
  if(!cache.has(k)){
   const im=new Image();im.fetchPriority=priority;im.src=assets[k];cache.set(k,im)
  }
  return cache.get(k)
 }
 function prime(){
  ['hall','OfficerL','OfficerR','Doctor','DoctorCast','Coat','GloveL','GloveR','PalmL','PalmR','Walk',...maskArt].forEach(key=>picture(key,'low'))
 }
 // Each sheet has a standing, an anticipation, and an action drawing.
 // Delay, transition, hold, release (ms), torso angle and vertical shift.
 const acting={
  Ethan:[3270,96,1240,96,-.63,-.48],
  Damocles:[2870,117,1440,114,.61,.54],
  James:[2110,180,1180,147,-.73,.4],
  Noah:[2780,175,1890,229,.48,-.4],
  Anthony:[3680,133,845,110,-1,-1.2],
  Arnold:[2490,105,1430,149,.8,-.4],
  Kellay:[2890,220,1700,181,-1.6,.34],
  Max:[3310,113,1660,172,1.63,.32],
  John:[2450,234,2310,192,-.66,.47,'tick'],
  Marlene:[2620,184,1580,153,.82,.22],
  Charity:[3710,183,1230,298,.49,1.35],
  Lily:[2290,161,1930,184,.86,-.21],
  Regulus:[3500,134,1730,174,-.61,-.58],
  Sirius:[2340,92,510,91,.83,-.35],
  Dirk:[2990,208,2050,174,-.26,.51],
  Barty:[2460,127,980,110,-.86,.24],
  Caradoc:[1950,310,2410,350,-.9,.26],
  Rodolphus:[2930,195,1810,183,.2,.3],
  Remus:[3300,181,946,266,-.64,1.1],
  Peter:[2530,154,1440,178,-.37,.64],
  Gideon:[2960,154,1590,212,.9,-.85],
  Evan:[3180,206,1320,169,1.1,-.7],
  Arthur:[2610,224,2200,246,.86,.54,'tick'],
  Millicent:[2960,128,2080,204,-1.32,-.13],
  Simona:[3040,180,1900,164,-.15,.85,'tick'],
  Whisper:[2510,120,925,112,.97,-.66],
  Judith:[2590,175,1740,171,-1.01,.24],
  Aldo:[3240,201,1460,156,.21,.66],
  Emmett:[2790,216,1870,201,-.16,.83],
  Victor:[3190,228,1290,232,-.37,1.26],
  Ellen:[2980,182,1910,205,-.92,.17],
  Dalia:[3300,262,1820,240,.79,.69],
  Lavinia:[2410,183,1270,177,.45,-.94],
  Georgie:[3690,180,1450,190,.33,-.25]
 };
 // Only the active portrait plays. The pass, mirror and cutscenes use the still.
 function facialLoop(id,face){
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const still=face.getAttribute('src')||assets[id+'Pass']||assets[id],loop=assets[id+'Loop'];
  // Each arrival at the gate starts its own animation clock.
  const independent=(id==='Julia'||id==='Lucius'||id==='Molly'||id==='Morvran'||id==='Neftida'||id==='Obsidian'||id==='Petunia'||id==='Elstan'||id==='Tayala'||id==='Tikhon'||id==='Phoebus'||id==='Fenrir'||id==='Fergus'||id==='Seamus'||id==='Evelyn'||id==='Xenophilius'||id==='Larunda'||id==='Poppy'||id==='Raymond'||id==='Tilda'||id==='Tristian'||id==='EmmaVanity'||id==='EmmaSquiggle'||id==='Orla'||id==='Esmer')&&typeof fetch==='function'&&typeof URL.createObjectURL==='function'&&
   (location.protocol!=='file:'||loop.startsWith('data:'));
  const controller=independent&&typeof AbortController==='function'?new AbortController():null;
  let active=true,broken=false,pending=false,playback=independent?null:loop;
  const refresh=()=>{
   if(!active)return;
   const play=!media.matches&&!document.hidden&&!broken;
   if(play&&!playback&&!pending){
    pending=true;
    fetch(loop,{signal:controller?.signal}).then(r=>{
     if(!r.ok)throw Error('Loop unavailable');
     return r.blob()
    }).then(data=>{
     if(!active)return;
     playback=URL.createObjectURL(data);refresh()
    }).catch(()=>{playback=loop;refresh()});
   }
   const source=play&&playback?playback:still;
   if(face.getAttribute('src')!==source)face.src=source;
  };
  function recover(){
   if(face.getAttribute('src')!==playback)return;
   broken=true;refresh()
  }
  media.addEventListener?.('change',refresh);
  document.addEventListener('visibilitychange',refresh);
  face.addEventListener('error',recover);
  refresh();
  return ()=>{
   active=false;
   controller?.abort();
   media.removeEventListener?.('change',refresh);
   document.removeEventListener('visibilitychange',refresh);
   face.removeEventListener('error',recover);
   if(face.isConnected&&face.getAttribute('src')!==still)face.src=still;
   if(playback&&playback!==loop)URL.revokeObjectURL(playback);
  }
 }
 // Transparent animation over the loaded illustration. The two squares share
 // the same lower edge, including narrow windows where the image is letterboxed.
 function animatedLayer(id,face){
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const light=new Image();
  light.className='familiar';light.alt='';light.draggable=false;
  const refresh=()=>{
   if(media.matches||document.hidden){light.remove();return}
   if(!light.src)light.src=assets[id+'Loop'];
   face.parentElement.append(light)
  };
  media.addEventListener?.('change',refresh);
  document.addEventListener('visibilitychange',refresh);
  refresh();
  return ()=>{
   media.removeEventListener?.('change',refresh);
   document.removeEventListener('visibilitychange',refresh);
   light.remove()
  }
 }
 function rehearsal(id,face){
  if(id==='Coriolan'||id==='Christopher')return animatedLayer(id,face);
  if(assets[id+'Loop']){
   const stopFace=facialLoop(id,face);
   if(id!=='Aurora'&&id!=='Alexandrite')return stopFace;
   const gem=id==='Alexandrite';
   // Anchor each light effect to its jewel in the painted square.
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return stopFace;
   const host=face.parentElement,star=document.createElement('span');
   star.className=gem?'avery-gem':'brush-glint';star.setAttribute('aria-hidden','true');
   host.append(star);
   const pin=()=>{
    const size=Math.min(face.clientWidth,face.clientHeight);
    star.style.left=(face.offsetLeft+face.offsetWidth*.5+size*(gem ? .030 : .142))+'px';
    star.style.top=(face.offsetTop+face.offsetHeight-size*(gem ? .416 : .356))+'px';
    star.style.width=Math.max(9,size*(gem ? .044 : .055))+'px';
   };
   pin();
   const watcher=typeof ResizeObserver==='function'?new ResizeObserver(pin):null;
   watcher?.observe(face);
   face.addEventListener('load',pin);window.addEventListener('resize',pin);
   return ()=>{stopFace();watcher?.disconnect();face.removeEventListener('load',pin);window.removeEventListener('resize',pin);star.remove()}
  }
  if(!acting[id])return ()=>{};
  const [delay,inTime,hold,outTime,angle,lift,sound]=acting[id];
  const frames=id==='Simona'?[id,id+'Mid',id+'Watch']:[id,id+'Turn',id+'React'];
  // Keep the still that actually loaded, including a successful retry.
  const shots=frames.map((key,i)=>i?picture(key):{src:face.src,complete:true,naturalWidth:face.naturalWidth});
  let timer=0,alive=true,cycle;
  function show(n){
   if(!alive||!face.isConnected)return;
   if(document.hidden||modal.open||!shots[n].complete){timer=setTimeout(()=>show(n),220);return}
   if(!shots[n].naturalWidth){face.src=shots[0].src;return}
   face.src=shots[n].src;
   if(n===1){
    const paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!paused&&face.animate)cycle=face.animate([
     {translate:'0 0',rotate:'0deg'}, {translate:'0 '+(lift>1?-.82:lift*.6)+'%',rotate:angle*.59+'deg',offset:.19},
     {translate:'0 '+lift+'%',rotate:angle+'deg',offset:.74},{translate:'0 0',rotate:'0deg'}
    ],{duration:inTime+hold+outTime+190,easing:'ease-in-out'});
    timer=setTimeout(()=>show(2),inTime);
   }else if(n===2){
    if(sound)foley(sound);
    timer=setTimeout(()=>{
     if(!alive)return;
     face.src=shots[1].src;timer=setTimeout(()=>show(0),outTime)
    },hold)
   }else timer=setTimeout(()=>show(1),delay+3200+rand(3100))
  }
  timer=setTimeout(()=>show(1),delay+rand(550));
  return ()=>{
   alive=false;clearTimeout(timer);cycle?.cancel();
   if(face.isConnected&&face.src!==shots[0].src)face.src=shots[0].src
  }
 }
 let idle;
 function rest(){idle?.();idle=null}
 function wait(id){rest();idle=rehearsal(id,$('face'))}
 function plate(k,x,y,h,opacity=1){
  if(opacity<=0)return;
  const im=picture(k),w=h*im.naturalWidth/im.naturalHeight;
  g.save();g.globalAlpha*=opacity;
  Robe.clip(g,k,x-w/2,y-h,w,h);
  g.drawImage(im,x-w/2,y-h,w,h);g.restore()
 }
 function oval(x,y,rx,ry,color){
  g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill()
 }
 function ray(x,y,r,c,a=1){
  if(r<=0||a<=0)return;
  g.save();g.globalAlpha*=clamp(a);g.globalCompositeOperation='lighter';
  let q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(.28,c+'8d');q.addColorStop(1,c+'00');
  g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()
 }
 function twinkle(x,y,r,c,a){
  if(a<=0||r<.2)return;
  g.fillStyle=c;g.save();g.globalAlpha*=clamp(a);g.beginPath();g.moveTo(x,y-1.6*r);
  for(let i=1;i<8;i++){const f=i%2?.28:i%4?1:1.6;g.lineTo(x+r*f*Math.sin(i*pi/4),y-r*f*Math.cos(i*pi/4))}
  g.closePath();g.fill();g.restore()
 }
 function hall(t,wide=false){
  const im=picture('hall'),bw=Math.max(1.37*W,1.8*H),bh=bw*im.naturalHeight/im.naturalWidth;
  g.drawImage(im,W*.5-.376*bw,(H-bh)*(wide?.81:.39),bw,bh);
  g.fillStyle=wide?'#120f0a30':'#170c0545';g.fillRect(0,0,W,H);
  for(let j=1;j<=58;j++){
   let x=W*((j*.618+.02*Math.sin(t+j))%1),y=H*((1.5+j*.236-t*.045)%1);
   twinkle(x,y,H*.002*(j%3+.45),'#ffe197',.38+.35*Math.sin(j+t*2))
  }
 }
 function corners(){
  const q=g.createRadialGradient(.5*W,.42*H,H*.12,.5*W,.5*H,.57*Math.hypot(W,H));
  q.addColorStop(0,'#100c0900');q.addColorStop(.63,'#1508012e');q.addColorStop(1,'#0e0703c4');
  g.fillStyle=q;g.fillRect(0,0,W,H)
 }
 // Light follows the exact painted irises, silver ornament and fang tips.
 function highlights(mask,x,base,h,t){
  const pulse=fade(t,1.76,2.18)*(1-fade(t,2.37,2.61));
  if(pulse<=0)return;
  const left=x-h*.5,top=base-h;
  if(mask==='Riddle'){
   for(const [u,v] of [[.436,.284],[.559,.281]]){
    ray(left+h*u,top+h*v,.038*h,'#fc1d18',.36*pulse);
    ray(left+h*u,top+h*v,.012*h,'#f00d07',.58*pulse)
   }
  }else if(mask==='DeathEater'){
   const a=fade(t,1.9,2.53),u=.372+.26*a,v=.248-.082*Math.sin(pi*a);
   ray(left+h*u,top+h*v,.067*h,'#dbedff',.38*pulse);
   twinkle(left+h*u,top+h*v,.013*h,'#ebf5ff',pulse)
  }else if(mask==='Vampire'){
   twinkle(left+h*.532,top+h*.379,.007*h,'#fff0cc',pulse);
   ray(left+h*.518,top+h*.652,.09*h,'#bf1623',pulse*.32)
  }
 }
 function unmask(c,x,base,h,t){
  const p=fade(t,1.16,2.1),snake=c.mask==='Serpent';
  const sz=snake ? .82*serpentFit() : c.mask==='Goblin'?.78:c.mask==='Crone'?.97:1;
  const feet=base-(snake ? .075*h : 0);
  if(snake&&p>.7)ray(x,feet-h*.05,h*.27,'#30f2c0',.4*fade(p,.7,1));
  if(!c.mask||!p){plate(c.id,x,base,h);return}
  if(p===1){plate(c.mask,x,feet,h*sz);highlights(c.mask,x,feet,h*sz,t);return}
  const top=base-h,y=top+h*(1.22*p-.1);
  // A falling edge of light uncovers the true visitor from crown to feet.
  function edge(i){return y+h*(.029*Math.sin(.28*i+t*11)+.017*Math.cos(.53*i-t*9))}
  for(let i=0;i<2;i++){
   const limit=i?top:base;g.save();g.beginPath();g.moveTo(x-h*.55,limit);
   for(let j=0;j<=96;j++)g.lineTo(x+h*(j/96-.5)*1.1,edge(j));
   g.lineTo(x+h*.55,limit);g.closePath();g.clip();
   plate(i?c.mask:c.id,x,i?feet:base,i?h*sz:h);g.restore()
  }
  const f=Math.sin(pi*p);
  highlights(c.mask,x,feet,h*sz,t);
  ray(x,y,h*.44,'#bf7aff',.9*f);
  for(let j=0;j<=96;j++){
   let X=x+h*(j/96-.5)*.8,Y=edge(j*.73+13);
   if(j%3===0)ray(X,Y,h*.058,'#e6b1ff',f*.65);
   twinkle(X,Y-h*((t*.99+j*.349)%1)**2*.38,h*.008*(1+Math.cos(j*2+t*18)),j%3?'#ffc86a':'#fff4fc',f)
  }
 }
 // On narrow screens lift a group together, then shade the lower edge of
 // the painted portraits into the hall. A waistline must not float in mid-air.
 function groupBase(size){return Math.min(H,H*.47+size*.62)}
 function lowerEdge(edge,size){
  if(edge>=H-.5)return;
  const start=edge-.154*size;
  const shade=g.createLinearGradient(0,start,0,H);
  shade.addColorStop(0,'#0b161300');shade.addColorStop((edge-.004*size-start)/(H-start),'#0b1613');shade.addColorStop(1,'#0b161340');
  g.save();g.globalAlpha*=fade(H-edge,0,size*.08);g.fillStyle=shade;g.fillRect(0,start,W,Math.ceil(H-start));g.restore()
 }
 function arrest(c,t){
  hall(t);
  const x=W/2,h=Math.min(H*.931,W*.68),base=groupBase(h),approach=fade(t,.05,1.21);
  const d=mix(Math.min(.5*W-.31*h,.85*h),h*.49,approach);
  const guardH=h*(.82+.21*approach);
  for(let i of [-1,1]){
   const rise=(1-Math.abs(Math.cos(t*9.4+i*.52)))*.026*h*(1-fade(t,.85,1.21));
   plate(i<0?'OfficerL':'OfficerR',x+i*d,base+rise+Math.sin(4*t+i)*2,guardH,fade(approach,0,.56))
  }
  unmask(c,x,base,h*(.961+.003*Math.sin(5*t)),t);
  lowerEdge(base-2,h)
 }
 function treatmentSize(){return Math.min(H*.937,W*.564)}
 // Janus recognises Caradoc even on an unnecessary call, never his double.
 function hasBanter(c){
  return c.healer==='Janus'&&c.id==='Caradoc'&&!c.mask&&c.kind!=='double'&&!c.omitCloseUp
 }
 function healingTime(c){return hasBanter(c)?12.4:isRomanticCure(c,c.healer)?7.15:3.76}
 function lineAt(t){
  return t<3.94?-1:t<6.48?0:t<6.76?-1:t<9.55?1:-1
 }
 function exchangeCaption(t,archive){
  const i=lineAt(t);
  if(i<0)return;
  const a=i?6.76:3.94,b=i?9.55:6.48;
  const unit=Math.min(H,W*.71),x=W/2;
  const font=Math.min(unit*.068,W*.049),name=font*.62;
  const narrow=W/H<1.25,top=H-(archive ? .029 : .138)*H;
  const lines=narrow?quips[i].parts:[quips[i].text];
  const baseline=top-(lines.length-.5)*font*1.025;
  const titleY=baseline-font*1.05;
  const ink=i?'#ffe4bd':'#ffdc81';
  g.save();
  g.globalAlpha=fade(t,a,a+.14)*(1-fade(t,b-.15,b));
  const bar=g.createLinearGradient(0,titleY-font*1.6,0,H);
  bar.addColorStop(0,'#09151300');
  bar.addColorStop(.46,'#061512eb');
  bar.addColorStop(1,'#05100ffd');
  g.fillStyle=bar;g.fillRect(0,titleY-font*1.6,W,H);
  g.textAlign='center';g.textBaseline='middle';
  g.shadowColor='#040c0c';g.shadowBlur=font*.14;
  g.font=name+'px Ministry, Georgia, serif';
  g.fillStyle=ink;
  const speaker=quips[i].speaker.toUpperCase();
  g.fillText(speaker,x,titleY);
  const gap=g.measureText(speaker).width*.5+name*.94;
  g.shadowBlur=0;
  for(const dir of [-1,1]){
   g.save();g.translate(x+dir*gap,titleY);g.scale(dir,1);
   const rule=g.createLinearGradient(0,0,font*2.7,0);
   rule.addColorStop(0,ink);rule.addColorStop(1,'#ebbb6300');
   g.fillStyle=rule;g.fillRect(0,-font*.014,font*2.7,font*.028);
   g.rotate(pi/4);g.fillStyle=ink;g.fillRect(-font*.065,-font*.065,font*.13,font*.13);
   g.restore()
  }
  g.shadowBlur=font*.1;g.font=font+'px Imperial, Georgia, serif';
  g.fillStyle='#fff6dd';
  lines.forEach((line,n)=>g.fillText(line,x,baseline+n*font*1.025,W*.941));
  g.restore()
 }
 function exchange(t,archive){
  // The camera moves from the two-shot to Janus as the last footsteps fade.
  const zoom=fade(t,3.22,4.03),out=fade(t,9.75,10.88);
  const close=fade(t,9.93,11.3),narrow=W/H<1.12;
  const h=treatmentSize();
  const scale=mix(h,Math.min(H*(archive ? .87 : .789),W*.558),zoom);
  const bottom=mix(groupBase(h),Math.min(H*(archive ? .929 : narrow ? .798 : .855),groupBase(scale)),zoom);
  const gap=mix(.371*h,scale*.378,zoom);
  const away=t>=9.75,finalSize=Math.min(H*1.23,W*.984),janus=mix(scale,finalSize,close);
  const base=mix(bottom,Math.max(groupBase(finalSize),H*.052+finalSize),close);
  const dx=mix(W/2+gap,W*.499,close);
  // Hold the original portrait in place as the sleeves come up.
  let pose='Doctor';
  if(t>=3.42)pose=t<3.72?'JanusHalf':'JanusWait';
  if((t>=3.93&&t<4.54)||(t>=4.8&&t<5.32)||(t>=5.49&&t<6.08))pose='JanusFold';
  if((t>=7.52&&t<7.64)||(t>=10.92&&t<11.06))pose='JanusBlink';
  if(t>=11.06)pose='JanusRoll';
  const stillness=.0035*Math.sin(t*3.1);
  const jx=dx;
  const jy=base+janus*(stillness+.021*Math.sin(pi*fade(t,3.4,3.98)));
  hall(t);
  if(out<1){
   const stride=away?Math.sin(2*pi*2.13*(t-9.75)):0;
   const left=W/2-gap;
   const x=mix(left,-.61*scale,out);
   const rise=.013*stride*scale-.011*scale*Math.sin(pi*fade(t,6.44,6.96));
   const who=away?'CaradocExit':t>=9.53?'CaradocReact':
    t>=6.5?((t>=7.08&&t<7.41)||(t>=7.97&&t<8.58)||(t>=8.75&&t<9.07)?'CaradocReply':'CaradocGrin'):
    t>=3.46?'CaradocLook':'Caradoc';
   plate(who,x,bottom+rise,scale*(.962+.003*Math.cos(t*4)-out*.058))
  }
  plate(pose,jx,jy,janus);
  lowerEdge(mix(Math.min(bottom-.014*scale,jy),jy,fade(t,10.63,11.19)),scale)
 }
 // The original 3:2 illustrations stay intact. On tall and ultrawide
 // displays the unused space shows the same hall as the treatment.
 function afterCure(c,t){
  const art=coupleArt(c.healer);
  const rose=art==='Rose',light=rose?'#ffc597':art==='Lucilla'?'#fff3c1':'#bffff3';
  const enter=fade(t,3.23,3.66),kiss=fade(t,4.94,5.07);
  const focus=fade(t,3.4,7.15),im=picture('Kiss'+art);
  const ratio=im.naturalWidth/im.naturalHeight;
  const frame=Math.min(W,H*ratio)*(.953+.04*focus),height=frame/ratio;
  const left=(W-frame)/2,top=(H-height)*.47;
  g.save();g.globalAlpha=enter;g.fillStyle='#060f10ab';g.fillRect(0,0,W,H);g.restore();
  function cel(id,a){
   if(a<=0)return;
   g.save();g.globalAlpha=a;
   // The patient stays on the left even when the partners swap roles.
   if(art!==c.healer){g.translate(W,0);g.scale(-1,1)}
   g.drawImage(picture(id),left,top,frame,height);
   g.restore()
  }
  const lean=art==='Gabriel'||c.omitLean?0:fade(t,4.34,4.49);
  if(lean<1&&kiss<1)cel((c.omitNear?(art==='Gabriel'||c.omitLean?'Kiss':'Lean'):'Near')+art,enter);
  if(lean&&kiss<1)cel('Lean'+art,lean);
  cel('Kiss'+art,kiss);
  const bloom=Math.sin(pi*enter);
  ray(W*.5,H*.51,H*.87,light,.7*bloom);
  ray(W*.48,H*.63,H*.48,light,.39*Math.sin(pi*kiss));
  for(let i=1;i<=35;i++){
   const p=(i*.823+t*(.12+.018*(i%6)))%1;
   const side=i%2?1:-1;
   const x=W*.5+side*frame*(.14+(i*.037)%.36+.055*Math.sin(i+p*5));
   const y=H*(1.07-p*1.16);
   const a=enter*Math.sin(p*pi)*(.65+.33*Math.sin(t*5+i));
   const r=H*(.002+.0012*(i%5));
   ray(x,y,r*4.6,light,a*.45);
   twinkle(x,y,r,light,a*.9)
  }
  g.save();g.globalAlpha=enter;
  const line=Math.max(1,height*.0024);
  g.lineWidth=line;g.strokeStyle='#ddb674';
  g.strokeRect(left+line,top+line,frame-2*line,height-2*line);
  g.restore()
 }
 // The clock is the film's, so the healer never starts mid-blink on a replay.
 // Entries are [start time in seconds, drawing]. Zero exposes the still.
 // Only facial details are in these crops. The coat and the casting hand
 // stay in the examination scene even when a visitor's expression is reused.
 const examCels={
  Janus:   [[1.14,1],[1.24,2],[2.28,1],[2.38,0]],
  Lucilla: [[1.03,3],[1.09,4],[1.14,5],[2.59,4],[2.64,3],[2.70,0]],
  Rose:    [[1.42,6],[1.48,7],[1.53,8],[2.83,7],[2.88,6],[2.94,0]],
  Damocles:[[1.33,9],[1.44,0],[2.77,10],[3.57,0]],
  Gabriel: [[1.17,11],[1.28,12],[2.43,13],[2.56,14],[3.47,0]],
  Helbert: [[1.06,15],[1.16,16],[2.41,15],[2.51,0],[2.88,17],[3.22,0]],
  Emmeline:[[1.22,20],[1.26,18],[1.34,20],[1.40,0],[2.45,19],[3.57,0]]
 };
 const lessMotion=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null;
 function examine(c,t,x,y,h){
  const sheet=cache.get('WardFaces');
  if(lessMotion?.matches||!sheet?.naturalWidth||hasBanter(c)||isRomanticCure(c,c.healer))return;
  let cel=0;
  for(const [at,n] of examCels[c.healer]||[]){
   if(t<at)break;
   cel=n
  }
  if(!cel)return;
  const col=(cel-1)%4,row=Math.floor((cel-1)/4),s=h/1254;
  const w=sheet.naturalWidth/4,b=sheet.naturalHeight/5;
  // Only the two mouth-only drawings ease in. Eyelids cut on single frames.
  g.save();
  if(cel===19)g.globalAlpha*=fade(t,2.45,2.62)*(1-fade(t,3.38,3.57));
  if(cel===10)g.globalAlpha*=fade(t,2.77,2.93)*(1-fade(t,3.41,3.57));
  g.drawImage(sheet,col*w,row*b,w,b,x+(400-627)*s,y-h+150*s,432*s,400*s);
  g.restore()
 }
 function doctor(c,t){
  const pair=isRomanticCure(c,c.healer);
  if(pair&&t>=3.66){hall(t);afterCure(c,t);return}
  hall(t);const h=treatmentSize(),base=groupBase(h);
  const k=fade(t,.04,1.05),a=fade(t,.89,1.28)*(1-fade(t,3,3.44)),f=fade(t,1.16,1.44)*(1-fade(t,2.54,3.08));
  const gap=.371,x=W/2-gap*h*k,dx=mix(Math.min(W-.38*h,W/2+.715*h),W/2+gap*h,k),dy=base+.024*h*Math.abs(Math.sin(t*9.5))*(1-k);
  g.save();
  if(pair)g.globalAlpha=1-fade(t,3.23,3.66);
  plate(c.id,x,base,h*(.956+.004*Math.cos(t*5)));
  const doctorHeight=h*(.75+.25*k);
  plate(healerArt(c.healer),dx,dy,doctorHeight,fade(k,0,.58));
  examine(c,t,dx,dy,doctorHeight);
  // The sleeve is a separate painted layer pivoting at the elbow.
  // Compute the glow in that same frame of reference, including the wrist motion.
  const arm=1-a,tilt=.20*arm+.045*Math.sin(5.2*t)*f-.037*f;
  const px=dx-h*.253,py=dy+h*(.822*arm+.015+.007*Math.cos(t*4.8));
  const size=h*.79,wide=size*2/3;
  if(a>0){
   g.save();
   // On tall screens the portraits end above the bottom of the canvas.
   // Reveal the sleeve through their shaded hem as the wand rises and falls.
   if(base<H){
    g.beginPath();g.rect(0,0,W,Math.floor(base));g.clip()
   }
   g.translate(px,py);g.rotate(tilt);
   g.drawImage(picture('DoctorCast'),-wide*.53,-size,wide,size);
   g.restore()
  }
  if(f>0){
   const u=wide*(138/1024-.53),v=size*(17/1536-1);
   const tx=px+u*Math.cos(tilt)-v*Math.sin(tilt),
         ty=py+u*Math.sin(tilt)+v*Math.cos(tilt);
   ray(tx,ty,h*.125,'#82ffdc',.79*f);
   twinkle(tx,ty,h*.037,'#fffdeb',f);
   const p=fade(t,1.22,2.81);
   ray(x,base-.59*h,h*.4,'#67ffbe',.4*f);
   g.save();g.lineWidth=h*.002;g.globalCompositeOperation='lighter';
   for(let m=0;m<3;m++){
    const r=p*(2.5+m*.06)*TAU+m*.16;
    const beam=new Path2D();beam.moveTo(tx,ty);
    for(let i=0;i<105;i++){
     const a=r-(1-i/104)*TAU*1.8;
     if(a<0)continue;
     const X=x+h*.311*Math.sin(a),Y=base-h*(.795-.044*a+.09*Math.cos(a));
     beam.lineTo(X,Y);
     twinkle(X,Y+Math.sin(4*i+t*5)*.03*h,h*.004*(Math.cos(i*25+t*5)+1.2),'#ebffb3',f*.71)
    }
    g.strokeStyle='rgba(100,255,190,'+f*.42+')';g.stroke(beam)
   }
   for(let i=0;i<58;i++){
    const life=(i*.382+.7*t)%1;
    twinkle(x+h*.32*Math.sin(i*12.7+t*.85),base-h*(.05+.9*life),h*.008*(1+Math.sin(i+t*8)),'#fef4bd',Math.sin(pi*life)*f)
   }
   g.restore()
  }
  lowerEdge(base,h);g.restore();
  if(pair&&t>3.23)afterCure(c,t)
 }

 const steel=['#191d23','#667077','#f6f7ed','#91989a','#343c42','#f6e2bb','#84898a','#303339','#101317'];
 const brass=['#5f3415','#cf9850','#fff2c7','#c3863c','#825122','#4f2a0d'];
 function metal(x,y,X,Y,palette=steel){
  const q=g.createLinearGradient(x,y,X,Y);
  palette.forEach((v,i)=>q.addColorStop(i/(palette.length-1),v));
  return q
 }
 function rect(x,y,w,h,r,fill,line='#090a0d',weight=2){
  g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();g.lineWidth=weight;g.strokeStyle=line;g.stroke()
 }
 function links(d,t,p){
  // Pendulous, interleaved steel links between the two inside lugs.
  const span=Math.max(68,d-69),sag=30+12*Math.sin(t*14)*Math.exp(-2*Math.max(0,t-1.6));
  const n=10;
  for(let i=0;i<=n;i++){
   let k=i/n,u=k*2-1;
   g.save();g.translate(u*span,8+sag*(1-u*u)+(1-p)*u*24);
   g.rotate(Math.atan((-2*sag*u+(1-p)*24)/span));g.beginPath();g.ellipse(0,0,span/n+5,i%2?3.5:9,0,0,TAU);
   g.lineWidth=9;g.strokeStyle='#100f0f';g.stroke();g.lineWidth=6;
   g.strokeStyle=metal(0,-11,0,10);g.stroke();g.restore()
  }
 }
 function steelLock(side,shut){
  // Pivot around the outer hinge of each manacle, then lock over its stud.
  g.save();g.scale(-side,1);
  const gleam=metal(-90,-30,88,-2);
  rect(-82,-18,165,47,14,metal(0,-19,0,28));
  rect(62,0,27,19,6,metal(62,0,90,0));
  g.save();g.translate(-73,2);g.rotate(-1.77*(1-shut));
  rect(0,-26,153,49,10,gleam);
  rect(2,-23,147,5,2,metal(2,-23,139,-21,brass),'#1a1312',1);
  rect(2,14,147,5,2,metal(2,14,139,17,brass),'#1a1312',1);
  for(let j=25;j<140;j+=17){
   g.beginPath();g.moveTo(j-5,0);g.lineTo(j,-6);g.lineTo(j+5,0);g.lineTo(j,6);g.closePath();
   g.strokeStyle='#15171a9c';g.lineWidth=2;g.stroke()
  }
  g.restore();
  for(let j of [-71,66]){
   oval(j,0,15,16,'#101318');oval(j,0,13,14,metal(j-10,-9,j+10,10,brass));
   oval(j,0,6,6,'#332921');oval(j,0,5,5,metal(j,-5,j,6))
  }
  if(shut>.1){
   g.save();g.globalAlpha*=fade(shut,.18,.98);
   rect(-24,-29,48,59,12,metal(-25,0,25,0,brass),'#211303',3);
   oval(0,0,18,19,'#2d2318');oval(0,0,16,17,metal(-15,-10,11,15,brass));
   oval(0,-5,5,5,'#21160e');g.beginPath();g.moveTo(0,-5);g.lineTo(-5,9);g.lineTo(5,9);g.fill();g.restore()
  }
  g.restore()
 }
 function restrain(c,t){
  const im=picture('Coat'),scale=Math.min(H/571,W/724),cw=Math.max(W,H*1.78)*1.03;
  g.drawImage(im,(W-cw)/2,(H-cw*.5625)/2,cw,cw*.5625);
  g.save();g.translate(W/2,H*.49);g.scale(scale,scale);
  const brought=fade(t,-.04,.55),tight=fade(t,1.56,1.93);
  const d=148+((W/scale)*.51+148)*(1-brought)-tight*27;
  const bob=4*Math.sin(6*t)+Math.sin(22*t)*Math.sin(pi*tight)*5;
  g.translate(0,bob);
  for(const side of [-1,1]){
   g.save();g.translate(side*d,0);g.scale(1,-1);
   const img=picture(side<0?'PalmL':'PalmR');
   if(c.mask==='Goblin')g.filter='brightness(.74) sepia(.35) saturate(.95)';
   else if(c.mask==='Crone'||c.mask==='Elder')g.filter='saturate(.6) brightness(.78)';
   else if(c.mask==='Vampire')g.filter='saturate(.55) brightness(1.1)';
   else if(!c.mask&&c.id==='Aldo')g.filter='brightness(.5) saturate(1.3)';
   g.drawImage(img,-154,-258,308,570);
   g.drawImage(img,0,569,308,1,-154,311,308,Math.max(1,H/scale*.55-310));g.restore()
  }
  const link=fade(t,1.29,1.55);
  if(link>0){g.save();g.globalAlpha=link;links(d,t,link);g.restore()}
  for(const side of [-1,1]){
   const u=t-(side<0?.29:.91),reach=fade(u,.02,.37),withdraw=fade(u,.54,.89);
   if(u<=0)continue;
   const shut=fade(u,.325,.54),x=side*(d+(1-reach)*(W/scale*.52+92));
   g.save();g.translate(x,(1-reach)*58);
   steelLock(side,shut);g.restore();
   if(withdraw<1){
    const glove=picture(side<0?'GloveL':'GloveR'),fx=x+side*(45+withdraw*(W/scale*.55));
    const gy=-100+24*Math.sin(u*5)+withdraw*87;
    g.drawImage(glove,side<0?fx-383:fx,gy,383,223);
    const ext=Math.max(1,W*.55/scale-362);
    g.drawImage(glove,side<0?0:glove.width-12,0,12,glove.height,side<0?fx-382-ext:fx+382,gy,ext,223)
   }
   const flash=clamp(1-Math.abs(u-.54)*6);
   if(flash>0){ray(x,0,107,'#ffc255',flash*.7);twinkle(x,0,28,'#fffada',flash)}
  }
  g.restore()
 }
 function march(c,t){
  hall(t,true);
  const group=picture('Walk'+(c.mask||'')),tw=group.width/2,th=group.height/2;
  const phase=t*TAU*1.36,frame=Math.floor(t*5.44)%4;
  const p=t/2.5,size=Math.min(H*.94,W*.96)/(1+1.6*p);
  const x=W*.5+.013*size*Math.sin(phase),y=H*.72+.265*size-.011*size*Math.abs(Math.sin(phase));
  oval(x,y-size*.058,size*.416,.041*size,'#1b160d71');
  g.drawImage(group,tw*(frame%2),th*(frame>>1),tw,th,x-size*.5,y-size,size,size)
 }
 function serpentFit(){
  const im=picture('Serpent');
  return Math.min(1,im.naturalHeight/im.naturalWidth)
 }
 // The same levitation ward follows the captive from the close-up to the long shot.
 function ward(x,y,size,t){
  g.save();g.translate(x,y);g.scale(size,size);
  const power=fade(t,.12,.87),seal=fade(t,1.45,1.71);
  const hoops=[{y:.02,shut:fade(t,.18,.83)},{y:.21,shut:fade(t,.72,1.45)}];
  if(power){
   g.save();g.globalAlpha=power;
   const glass=g.createRadialGradient(0,0,.12,0,0,.5);
   glass.addColorStop(0,'#021f28b0');glass.addColorStop(.8,'#094c54b8');glass.addColorStop(.98,'#71efe995');glass.addColorStop(1,'#fffae3');
   oval(0,0,.5,.5,glass);g.restore()
  }
  const gold=metal(-.47,0,.47,0,brass);
  function half(back){
   for(const ring of hoops){
    const u=ring.shut;if(!u)continue;
    const r=Math.sqrt(.25-ring.y**2)+.09*(1-u),a=pi*.5*u;
    g.beginPath();
    for(let s of [-1,1]){
     const from=s<0?pi:0,turn=s*(back?-1:1);
     g.moveTo(s*r,ring.y);
     g.ellipse(0,ring.y,r,r*.154,0,from,from+turn*a,turn<0)
    }
    g.strokeStyle='#321a0f';g.lineWidth=.024;g.stroke();
    g.strokeStyle=gold;g.lineWidth=.019;g.stroke();
    g.strokeStyle='#fff3c8';g.lineWidth=.003;g.stroke();
    if(back)continue;
    for(const s of [-1,1]){
     for(let i=1;i<=7&&i/8<u;i++){
      const b=pi*i/16;
      oval(s*r*Math.cos(b),ring.y+.154*r*Math.sin(b),.005,.005,'#fff4c0')
     }
     if(u<1)ray(s*r*Math.cos(a),ring.y+.154*r*Math.sin(a),.105,'#ffe390',.92)
    }
   }
  }
  half(true);
  const h=.8*serpentFit();
  plate('Serpent',0,.4,h);
  half(false);
  if(seal){
   g.save();g.translate(0,.188);g.scale(seal,seal);
   rect(-.021,-.11,.042,.212,.013,gold,'#341606',.004);
   oval(0,0,.068,.068,'#391e0b');oval(0,0,.062,.062,metal(-.06,.04,.06,-.04,brass));
   oval(0,0,.047,.047,'#123336');oval(0,-.013,.014,.014,'#ffe8ac');
   g.beginPath();g.moveTo(0,-.017);g.lineTo(-.013,.025);g.lineTo(.013,.025);g.fill();g.restore();
   ray(0,.188,.23,'#ffda78',Math.sin(pi*seal))
  }
  g.restore();
  for(let i=0;i<24;i++){
   const a=t*.5+i*TAU/24;
   twinkle(x+size*.5*Math.cos(a),y+size*.5*Math.sin(a),size*(.006+.004*Math.sin(5*t+i)),i%3?'#acfff7':'#fff4ac',power)
  }
 }
 function bindSerpent(t){
  hall(t+2.66);
  g.fillStyle='#061d2588';g.fillRect(0,0,W,H);
  const size=Math.min(H*.94,W*.76),x=W/2,lift=fade(t,1.64,2.21);
  const y=H*.51-size*.034*lift;
  const reach=fade(t,0,.37)*(1-fade(t,1.55,2.18));
  const h=.64*size;
  for(const s of [-1,1]){
   const X=x+s*mix(.5*W+h,.54*size,reach),Y=y+.105*size+.02*size*Math.sin(5*t+s);
   const hand=picture(s<0?'GloveL':'GloveR');
   const sleeve=W/2-Math.abs(X-x)-h+1;
   if(sleeve>0)g.drawImage(hand,s<0?0:hand.width-14,0,14,hand.height,s<0?0:W-sleeve,Y-.14*h,sleeve,.582*h);
   g.drawImage(hand,s<0?X-h:X,Y-.14*h,h,.582*h);
   if(reach){
    g.save();g.globalAlpha=reach;g.strokeStyle='#bcffeb';g.lineWidth=.004*size;
    g.beginPath();g.moveTo(X,Y);g.lineTo(x+s*.487*size,y+.1*size);g.stroke();g.restore();
    ray(X,Y,.14*size,'#61ffd3',reach);twinkle(X,Y,.028*size,'#fffbea',reach)
   }
  }
  ward(x,y,size,t)
 }
 // Isolate the two marching officers, excluding the centre figure in every frame.
 function escortSerpent(t){
  hall(t+4.89,true);
  const sheet=picture('Walk'),frame=Math.floor(t*5.44)%4;
  const size=Math.min(H*.94,W*.66)/(1+.64*t),phase=t*TAU*1.36;
  const x=W*.5+.013*size*Math.sin(phase),y=H*.779+.205*size-.011*size*Math.abs(Math.sin(phase));
  const sy=y-size*(.615+.015*Math.sin(t*5.2));
  oval(x,y-size*.058,size*.57,.041*size,'#1b160d71');
  for(const s of [-1,1]){
   g.save();g.translate(x+size*(s*.236-.5),y-size);g.scale(size/460,size/460);
   g.beginPath();g.moveTo(s<0?0:460,0);
   const edge=s<0?[[200,0],[192,107],[186,140],[195,147],[194,161],[181,169],[188,220],[188,460]]:
    [[276,0],[281,115],[286,143],[277,151],[278,161],[296,173],[284,226],[284,320],[276,460]];
   for(const point of edge)g.lineTo(...point);
   g.lineTo(s<0?0:460,460);g.closePath();g.clip();
   g.drawImage(sheet,460*(frame%2),460*(frame>>1),460,460,0,0,460,460);g.restore();
   const X=x+s*.32*size,Y=y-size*.666;
   g.strokeStyle='#ffe49c';g.lineWidth=.004*size;g.beginPath();g.moveTo(X,Y);g.lineTo(x+s*.251*size,sy+.067*size);g.stroke();
   ray(X,Y,.063*size,'#7cffe2',.81)
  }
  ward(x,sy,.55*size,t+2.23)
 }
 function render(c,k,t){
  const ratio=Math.min(2,devicePixelRatio||1,1900/Math.max(canvas.clientWidth,1));
  W=Math.round(canvas.clientWidth*ratio);H=Math.round(canvas.clientHeight*ratio);
  if(!W||!H)return;
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
  g.imageSmoothingQuality='high';
  drawScene(c,k,t)
 }
 function drawScene(c,k,t,archive=false){
  const dialogue=k==='heal'&&hasBanter(c)&&t>=3.22;
  if(dialogue)exchange(t,archive);
  else if(k==='heal')doctor(c,t);
  else if(t<2.66)arrest(c,t);
  else if(c.mask==='Serpent'){
   if(t<4.89)bindSerpent(t-2.66);
   else escortSerpent(t-4.89)
  }
  else if(t<4.89)restrain(c,t-2.66);
  else march(c,t-4.89);
  corners();
  if(dialogue)exchangeCaption(t,archive);
  if(k==='aurors')for(let at of [2.66,4.89]){
    const a=clamp(1-Math.abs(t-at)*9.4);
    if(a){g.fillStyle='rgba(16,12,9,'+a+')';g.fillRect(0,0,W,H)}
  }
 }
 function scenePictures(c,k){
  const art=coupleArt(c.healer);
  return k==='heal'?['hall',c.id,healerArt(c.healer),'DoctorCast',...(hasBanter(c)?banterArt:isRomanticCure(c,c.healer)?
    ['Near'+art,...(art==='Gabriel'?[]:['Lean'+art]),'Kiss'+art]:lessMotion?.matches||!assets.WardFaces?[]:['WardFaces'])]:
   c.mask==='Serpent'?['hall',c.id,'OfficerL','OfficerR','GloveL','GloveR','Walk','Serpent']:
   ['hall',c.id,'OfficerL','OfficerR','PalmL','PalmR','GloveL','GloveR','Coat','Walk'+(c.mask||''),...(c.mask?[c.mask]:[])];
 }
 // Leave the unveiled face in view before cutting to the cuffs. Render and sound use one clock.
 function holdTime(c){return c.mask?1.18:0}
 function filmTime(c,k,time){
  if(k!=='aurors'||!c.mask||time<=2.1)return time;
  const hold=holdTime(c);
  return time>=2.56+hold?time-hold:2.1+(time-2.1)*.46/(.46+hold)
 }
 function play(c,k,done){
  const simple=k==='allow'||k==='renew';
  let duration=simple?(k==='renew'?1.64:1.09):k==='heal'?healingTime(c):7.39+holdTime(c);
  const serpent=c.mask==='Serpent';
  const wanted=simple?[]:scenePictures(c,k);
  const cues=k==='renew'?[[.18,'paper'],[.72,'step'],[1.1,'step']]:k==='allow'?[[.25,'step'],[.61,'step']]:k==='heal'?[[.18,'step'],[.59,'step'],[.93,'step'],[1.21,'wand'],[2.26,'antidote']]:
   [[.08,'step'],[.36,'step'],[.71,'step'],[1.03,'step'],[1.22,c.mask?'reveal':'paper'],[2.84,'chain'],[3.49,'cuff'],[4.11,'cuff'],[4.37,'chain'],[5.02,'step'],[5.39,'step'],[5.76,'step'],[6.13,'step'],[6.5,'step'],[6.87,'step']];
  if(k==='heal'&&hasBanter(c))cues.push([9.82,'step'],[10.2,'step'],[10.61,'step']);
  let lastCaption='';
  let raf,loadLimit,skipDelay,started=false,t=-.34,last=0;
  let alive=true;
  const resetClock=()=>{last=0};
  document.addEventListener('visibilitychange',resetClock);
  function end(){
   if(!alive)return;
   alive=false;cancelAnimationFrame(raf);
   clearTimeout(loadLimit);clearTimeout(skipDelay);
   document.removeEventListener('visibilitychange',resetClock);
   stop=null;
   // The old DOM portrait must stay hidden even when the film is skipped.
   stage.classList.add('vacant');
   canvas.hidden=true;skipButton.hidden=true;stage.classList.remove('cinematic','treating','after-cure');done()
  }
  stop=end;
  function frame(time){
   if(!alive)return;
   if(last&&!document.hidden){
    const elapsed=(time-last)/1000;
    t+=Math.min(k==='heal' ? .25 : .1,elapsed)
   }
   last=time;
   if(t>=duration){end();return}
   if(t>=0){
    if(!started){
     started=true;
     if(k==='renew'){$('actor').classList.add('redirect');$('pass').classList.add('sendBack')}
     else if(k==='allow')$('actor').classList.add('depart');
     else{
      canvas.hidden=false;skipButton.hidden=false;stage.classList.add('cinematic');
      if(window.self===window.top)canvas.scrollIntoView?.({block:'nearest',inline:'nearest',behavior:'instant'});
      stage.classList.toggle('treating',k==='heal');
      canvas.setAttribute('aria-label',k==='heal'?HEALERS[c.healer].name+' осматривает посетителя.':serpent?'Личина спадает. Авроры заключают змею в магические кольца и уносят её.':'Двое авроров надевают на посетителя наручники и уводят его.');
     }
    }
    const film=filmTime(c,k,t);
    if(k==='heal'&&film>3.23&&isRomanticCure(c,c.healer)&&!stage.classList.contains('after-cure')){
     stage.classList.add('after-cure');
     canvas.setAttribute('aria-label',(c.kind==='curse'?'Проклятие снято. ':'Осмотр завершён. ')+HEALERS[c.healer].name+' и '+CAST[c.id].name+' целуются.')
    }
    if(k==='heal'&&hasBanter(c)&&film>=3.22){
     stage.classList.add('after-cure');
     const line=quips[lineAt(film)];
     const label=line?line.speaker+'. '+line.text:film>=11.06?'Янус закатывает глаза.':
      film>=9.55?'Карадок уходит.':film>=6.48?'Карадок усмехается.':'Янус скрещивает руки на груди.';
     if(lastCaption!==label){canvas.setAttribute('aria-label',label);lastCaption=label}
    }
    while(cues.length&&cues[0][0]<=film)foley(cues.shift()[1]);
    if(!simple){
     canvas.style.opacity=String(Math.min(fade(t,0,.21),1-fade(t,duration-.29,duration)));
     try{render(c,k,film)}catch(err){console.error(err);end();return}
    }
   }
   raf=requestAnimationFrame(frame)
  }
  // Retry a failed image once. A missing lead-in must not suppress a loaded kiss.
  async function load(key){
   try{await picture(key).decode()}
   catch(err){
    if(!alive)return;
    cache.delete(key);
    try{await picture(key).decode()}catch(retry){cache.delete(key);throw retry}
   }
  }
  const ready=wanted.map(key=>load(key).catch(err=>{
   if(key==='WardFaces')return;
   // An unavailable optional close-up must never skip the treatment.
   if(!/^(Near|Lean|Kiss)/.test(key)&&!banterArt.includes(key))throw err;
   if(key.startsWith('Lean')){c={...c,omitLean:true};return}
   if(key.startsWith('Near')){c={...c,omitNear:true};return}
   if(hasBanter(c))cues.splice(5);
   c={...c,omitCloseUp:true};duration=3.76
  }));
  // A decision was already recorded. Slow artwork can delay only its movie.
  if(!simple){
   skipDelay=setTimeout(()=>{if(alive)skipButton.hidden=false},1400);
   loadLimit=setTimeout(end,8000)
  }
  Promise.all(ready).then(()=>{
   clearTimeout(loadLimit);
   if(alive)raf=requestAnimationFrame(frame)
  }).catch(()=>end())
 }
 return {wait,rest,prime,play,skip(){if(stop)stop()}}
})();
