'use strict';
const banterArt=['CaradocReact','JanusHalf','JanusFold','JanusWait','JanusRoll','CaradocLook','CaradocGrin','CaradocReply','CaradocExit'];
const quips=[
 {speaker:'Янус Тики',parts:['Свободен,','не отлынивай от работы.']},
 {speaker:'Карадок Дирборн',parts:['Не нравится, что заставляю','работать тебя?']}
].map(q=>({...q,text:q.parts.join(' ')}));
const Film=(()=>{
 const cache=new Map(),canvas=document.getElementById('cinema'),skipButton=document.getElementById('skip');
 const pi=Math.PI,TAU=2*pi;
 let g=canvas.getContext('2d',{alpha:false});
 let stop=null,W,H;
 const clamp=x=>Math.min(1,Math.max(0,x));
 function fade(x,a=0,b=1){let u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
 const mix=(a,b,t)=>a+(b-a)*t;
 function picture(k){
  if(!cache.has(k)){const im=new Image();im.src=assets[k];cache.set(k,im)}
  return cache.get(k)
 }
 function prime(){
  ['hall','OfficerL','OfficerR','Doctor','DoctorCast','Coat','GloveL','GloveR','PalmL','PalmR','Walk',...maskArt].forEach(picture)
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
  Julia:[2500,134,1860,161,-.65,-.72],
  Victor:[3190,228,1290,232,-.37,1.26],
  Ellen:[2980,182,1910,205,-.92,.17],
  Dalia:[3300,262,1820,240,.79,.69],
  Lavinia:[2410,183,1270,177,.45,-.94],
  Georgie:[3690,180,1450,190,.33,-.25]
 };
 // Only the active portrait plays. The pass, mirror and cutscenes use the still.
 function facialLoop(id,face){
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const still=assets[id+'Pass']||assets[id],loop=assets[id+'Loop'];
  let active=true,broken=false;
  const refresh=()=>{
   if(!active)return;
   const source=media.matches||document.hidden||broken?still:loop;
   if(face.getAttribute('src')!==source)face.src=source;
  };
  function recover(){
   if(face.getAttribute('src')!==loop)return;
   broken=true;refresh()
  }
  media.addEventListener?.('change',refresh);
  document.addEventListener('visibilitychange',refresh);
  face.addEventListener('error',recover);
  refresh();
  return ()=>{
   active=false;
   media.removeEventListener?.('change',refresh);
   document.removeEventListener('visibilitychange',refresh);
   face.removeEventListener('error',recover);
   if(face.isConnected&&face.getAttribute('src')!==still)face.src=still;
  }
 }
 function rehearsal(id,face,preview=false){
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
  const shots=frames.map(picture);
  let timer=0,alive=true,cycle;
  function show(n){
   if(!alive||!face.isConnected)return;
   if(document.hidden||(!preview&&modal.open)||!shots[n].complete){timer=setTimeout(()=>show(n),220);return}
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
   }else timer=setTimeout(()=>show(1),preview?1700:delay+3200+rand(3100))
  }
  timer=setTimeout(()=>show(1),preview?540:delay+rand(550));
  return ()=>{alive=false;clearTimeout(timer);cycle?.cancel()}
 }
 let idle,posePreview;
 function rest(){idle?.();idle=null}
 function wait(id){rest();idle=rehearsal(id,$('face'))}
 function preview(id){
  posePreview?.();posePreview=null;
  if(id)posePreview=rehearsal(id,document.querySelector('.portrait'),true)
 }

 function previewHealer(screen,healer='Janus',personal=false){
  const c={id:personal&&HEALERS[healer].partner||'Caradoc',kind:'curse',mask:null,healer,omitCloseUp:!personal},k='heal';
  preview();
  let active=true,frameId=0,previous=0,last=0,clock=0;
  const pen=screen.getContext('2d',{alpha:false});
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration=healingTime(c);
  const portrait=hasBanter(c)?11.61:isRomanticCure(c,healer)?6.98:2.16;
  function paint(time){
   if(!active||!screen.isConnected)return;
   if(previous&&!document.hidden)clock+=Math.min(.1,(time-previous)/1000);
   previous=time;
   const end=still||clock>=duration;
   if(end||(!document.hidden&&time-last>30)){
    last=time;
    const saved=[g,W,H];
    try{
     g=pen;W=screen.width;H=screen.height;g.imageSmoothingQuality='high';
     drawScene(c,k,end?portrait:filmTime(c,k,clock),true);
    }finally{ [g,W,H]=saved }
   }
   if(!end)frameId=requestAnimationFrame(paint)
  }
  posePreview=()=>{active=false;cancelAnimationFrame(frameId)};
  Promise.all(scenePictures(c,k).map(id=>picture(id).decode()))
   .then(()=>{if(active)frameId=requestAnimationFrame(paint)})
   .catch(()=>{if(active)screen.replaceWith(document.createTextNode('Не удалось открыть сцену. Попробуйте ещё раз.'))})
 }
 function plate(k,x,y,h,opacity=1){
  if(opacity<=0)return;
  const im=picture(k),w=h*im.naturalWidth/im.naturalHeight;
  g.save();g.globalAlpha*=opacity;g.drawImage(im,x-w/2,y-h,w,h);g.restore()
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
 function arrest(c,t){
  hall(t);
  const x=W/2,h=Math.min(H*.94,W*.84),base=H+h*.03,approach=fade(t,.05,1.21);
  const d=mix(W*.55+h*.35,h*.49,approach);
  const guardH=h*(.82+.21*approach);
  for(let i of [-1,1]){
   const rise=(1-Math.abs(Math.cos(t*9.4+i*.52)))*.026*h*(1-fade(t,.85,1.21));
   plate(i<0?'OfficerL':'OfficerR',x+i*d,base+rise+Math.sin(4*t+i)*2,guardH)
  }
  unmask(c,x,base,h*(.961+.003*Math.sin(5*t)),t);
  if(W/H<1.1){let v=g.createLinearGradient(0,H-h*1.35,0,H-h*.35);v.addColorStop(0,'#0009');v.addColorStop(1,'#0000');g.fillStyle=v;g.fillRect(0,0,W,H)}
 }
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
  const h=Math.min(H*.945,W*.99);
  const spacing=Math.min(.371*h,W*.32);
  const scale=mix(h,Math.min(H*(archive ? .88 : .81),W*.924),zoom);
  const bottom=mix(H+.02*h,H*(archive ? .929 : narrow ? .798 : .855),zoom);
  const gap=mix(spacing,Math.min(W*.241,scale*.393),zoom);
  const away=t>=9.75,finalSize=Math.min(H*1.37,W*1.65),janus=mix(scale,finalSize,close);
  const base=mix(bottom,Math.max(H*.955,H*.062+finalSize),close);
  const dx=mix(W/2+gap,W*.499,close);
  // Painted cels, with the gaze held in place as the sleeves cross.
  let pose='Doctor';
  if(t>=3.42)pose=t<3.72?'JanusHalf':t<6.48?'JanusFold':t<11.06?'JanusWait':'JanusRoll';
  if(t>5.99&&t<6.48)pose='JanusWait';
  const adjust=pose==='Doctor'?0:1;
  const stillness=.0035*Math.sin(t*3.1);
  const jx=dx-.033*janus*adjust;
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
  // Extend the painted bust below the crop into a soft scrim, also on portrait phones.
  const edge=mix(Math.min(bottom-.014*scale,jy),jy,fade(t,10.63,11.19));
  if(edge<H+.13*scale){
   const y=edge-scale*.158;
   const veil=g.createLinearGradient(0,y,0,edge-.009*scale);
   veil.addColorStop(0,'#0b161300');veil.addColorStop(1,'#0b1613');
   g.save();g.globalAlpha=1-fade(t,10.86,11.18)*fade(jy,H,H+.12*scale);
   g.fillStyle=veil;g.fillRect(0,y,W,H);g.restore()
  }
 }
 // The curse has fully dissolved before the two painted close-ups.
 // Frame each illustration from the centre to keep both faces on narrow screens.
 function afterCure(c,t){
  const rose=c.healer==='Rose',light=rose?'#ffc597':c.healer==='Lucilla'?'#fff3c1':'#bffff3';
  const enter=fade(t,3.23,3.66),kiss=fade(t,4.94,5.07);
  const focus=fade(t,3.4,7.15);
  const frame=Math.min(W,H*1.81),left=(W-frame)/2;
  if(left>0){
   g.save();g.beginPath();g.rect(left,0,frame,H);g.clip()
  }
  function cel(id,a){
   if(a<=0)return;
   const im=picture(id),aspect=im.naturalWidth/im.naturalHeight;
   const height=Math.max(H,frame/aspect)*(1+.055*focus),width=height*aspect;
   g.save();g.globalAlpha=a;g.drawImage(im,(W-width)/2,(H-height)*.46,width,height);g.restore()
  }
  const lean=c.healer==='Gabriel'?0:fade(t,4.34,4.49);
  if(lean<1&&kiss<1)cel('Near'+c.healer,enter);
  if(lean&&kiss<1)cel('Lean'+c.healer,lean);
  cel('Kiss'+c.healer,kiss);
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
  if(left>0){
   g.restore();
   g.save();g.globalAlpha=enter;
   for(const x of [left,W-left]){
    const shade=g.createLinearGradient(x-H*.07,0,x+H*.07,0);
    shade.addColorStop(0,'#12090000');shade.addColorStop(.5,'#100a03bb');shade.addColorStop(1,'#12090000');
    g.fillStyle=shade;g.fillRect(x-H*.07,0,H*.14,H);
    g.fillStyle='#c89249';g.fillRect(x-1,0,2,H)
   }
   g.restore()
  }
 }
 function doctor(c,t){
  const pair=isRomanticCure(c,c.healer);
  if(pair&&t>=3.66){if(W>H*1.81)hall(t);afterCure(c,t);return}
  hall(t);const h=Math.min(H*.945,W*.99),base=H+.02*h;
  const k=fade(t,.04,1.05),a=fade(t,.89,1.28)*(1-fade(t,3,3.44)),f=fade(t,1.16,1.44)*(1-fade(t,2.54,3.08));
  const gap=Math.min(.371,W/h*.32),x=W/2-gap*h*k,dx=mix(W+h*.49,W/2+gap*h,k),dy=base+.024*h*Math.abs(Math.sin(t*9.5))*(1-k);
  plate(c.id,x,base,h*(.956+.004*Math.cos(t*5)));
  plate(healerArt(c.healer),dx,dy,h);
  // The sleeve is a separate painted layer pivoting at the elbow.
  // Compute the glow in that same frame of reference, including the wrist motion.
  const arm=1-a,tilt=.20*arm+.045*Math.sin(5.2*t)*f-.037*f;
  const px=dx-h*.253,py=dy+h*(.822*arm+.015+.007*Math.cos(t*4.8));
  const size=h*.79,wide=size*2/3;
  if(a>0){
   g.save();g.translate(px,py);g.rotate(tilt);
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
  const p=t/2.5,size=Math.min(H*1.14,W*1.13)/(1+1.6*p);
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
  const size=Math.min(H,W*.74)/(1+.64*t),phase=t*TAU*1.36;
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
  return k==='heal'?['hall',c.id,healerArt(c.healer),'DoctorCast',...(hasBanter(c)?banterArt:isRomanticCure(c,c.healer)?
    ['Near'+c.healer,...(c.healer==='Gabriel'?[]:['Lean'+c.healer]),'Kiss'+c.healer]:[])]:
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
  let raf,started=false,t=-.34,last=0;
  let alive=true;
  const resetClock=()=>{last=0};
  document.addEventListener('visibilitychange',resetClock);
  function end(){
   if(!alive)return;
   alive=false;cancelAnimationFrame(raf);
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
    t+=k==='heal'?elapsed:Math.min(.1,elapsed)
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
      stage.classList.toggle('treating',k==='heal');
      canvas.setAttribute('aria-label',k==='heal'?HEALERS[c.healer].name+' осматривает посетителя.':serpent?'Личина спадает. Авроры заключают змею в магические кольца и уносят её.':'Двое авроров надевают на посетителя наручники и уводят его.');
     }
    }
    const film=filmTime(c,k,t);
    if(k==='heal'&&film>3.23&&isRomanticCure(c,c.healer)&&!stage.classList.contains('after-cure')){
     stage.classList.add('after-cure');
     canvas.setAttribute('aria-label','Проклятие снято. '+HEALERS[c.healer].name+' и '+CAST[c.id].name+' целуются.')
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
  const ready=wanted.map(key=>picture(key).decode().catch(err=>{
   // An unavailable optional close-up must never skip the treatment.
   if(!/^(Near|Lean|Kiss)/.test(key)&&!banterArt.includes(key))throw err;
   if(key.startsWith('Lean')){cache.set(key,picture('Near'+c.healer));return}
   if(hasBanter(c))cues.splice(5);
   c={...c,omitCloseUp:true};duration=3.76
  }));
  Promise.all(ready).then(()=>{if(alive)raf=requestAnimationFrame(frame)}).catch(()=>end());
  if(!simple)setTimeout(()=>{if(alive)skipButton.hidden=false},1400)
 }
 return {wait,rest,prime,play,preview,previewHealer,skip(){if(stop)stop()}}
})();
