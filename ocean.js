(()=>{
const $=id=>document.getElementById(id), hero=$('top'),o=$('ocean'),s=$('stars'),a=s.getContext('2d'),b=o.getContext('2d');
let W,H,scale,sea,small,blades,stopped=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,clock=0,prev=0,raf=0,xx=0,yy=0;
const TAU=Math.PI*2,cos=Math.cos,sin=Math.sin;
let seed=7,moonX=0,hubX=0,hubY=0,rotorRadius=0,targetX=0,targetY=0,wind=0;
let glimmers=[];
const lights=$('lights'),l=lights.getContext('2d');
const palettes=[
 {names:['Aurora','极光'],sky:['#35fcdc','#29e8ff','#a684ff','#f285ff','#8466ff'],sea:['#846a97','#283460','#092345','#081631'],spray:['#9dffed','#28e2ff','#368fea','#ccafff','#8877ff','#6d6cdc'],gold:'#ffb587'},
 {names:['Afterglow','晚霞'],sky:['#ffd383','#ffa468','#ff91b6','#dc6ac6','#cf5ca0'],sea:['#eb967b','#754369','#291f49','#11142f'],spray:['#ffe0a1','#ff9b90','#c45181','#ffb9dc','#c47dff','#8654ce'],gold:'#ffab63'},
 {names:['Moonlit sea','月夜'],sky:['#48bddd','#5de2ff','#527dff','#74baff','#5a50be'],sea:['#4688a6','#134a6c','#092746','#051831'],spray:['#b7fcff','#52caff','#2b84ed','#94f5ff','#28bce5','#3561c5'],gold:'#8fdaff'}
];
let scene=0;
try{scene=Number(localStorage.haoHorizon);if(!palettes[scene])scene=0}catch{scene=0}
let palette=palettes[scene],lastLight=-1,curtains=[];
function sceneLabels(){
 const zh=document.documentElement.lang!=='en';
 $('scenes').setAttribute('aria-label',zh?'切换海景':'Seascape');
 hero.dataset.scene=scene;
 $('scenes').querySelectorAll('button').forEach((btn,i)=>{
  btn.title=palettes[i].names[+zh];btn.setAttribute('aria-label',btn.title);btn.setAttribute('aria-pressed',i===scene)
 });
 const ink=$('ink').children;
 ink[0].setAttribute('stop-color',palette.sky[0]);ink[1].setAttribute('stop-color',palette.sky[1]);ink[2].setAttribute('stop-color',palette.sky[3]);
}
$('scenes').addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn||+btn.dataset.scene===scene)return;
 scene=+btn.dataset.scene;palette=palettes[scene];
 try{localStorage.haoHorizon=String(scene)}catch{}
 sceneLabels();makeCurtains();backdrop();paint();
});
function sprayRamp(){
 const rgb=palette.spray.map(hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)));
 return Array.from({length:3},(_,i)=>Array.from({length:65},(_,k)=>{
  const v=.5+.5*cos(k*TAU/64);
  return 'rgb('+rgb[i].map((a,j)=>Math.round(a+(rgb[i+3][j]-a)*v)).join(',')+')'
 }))
}
let waveTints;
const clamp=z=>Math.min(1,Math.max(0,z));
function makeCurtains(){
 waveTints=sprayRamp();lights.width=Math.min(1400,W);lights.height=Math.ceil(lights.width*sea/W);
 lastLight=-1;
 // Layered luminous sheets, each with its own vertical falloff and fine filaments.
 curtains=[0,1,2].map(layer=>{
  const c=document.createElement('canvas');c.width=1550;c.height=280;
  const ctx=c.getContext('2d'),g=ctx.createLinearGradient(0,0,0,280);
  const hue=palette.sky[layer],rim=palette.sky[layer+1];
  g.addColorStop(0,palette.sky[layer+2]+'00');g.addColorStop(.33,palette.sky[layer+2]+'42');
  g.addColorStop(.63,rim+'80');g.addColorStop(.82,hue+'c7');
  g.addColorStop(.86,hue+'eb');g.addColorStop(.91,hue+'64');g.addColorStop(1,hue+'00');
  ctx.fillStyle=g;
  for(let x=0;x<c.width;x++){
   const v=x+123*layer,f=.6+.16*sin(v*.042)+.1*sin(v*.17)+.08*cos(v*.12)+.06*sin(v*.82)+.05*cos(v*2.44);
   ctx.globalAlpha=clamp(f);ctx.fillRect(x,0,1,280)
  }
  return c
 })
}
function aurora(t){
 if(lastLight>=0 && t-lastLight<.065)return;
 lastLight=t;
 const w=lights.width,h=lights.height;
 l.clearRect(0,0,w,h);
 l.globalCompositeOperation='lighter';
 for(let layer=2;layer>=0;layer--){
  const tex=curtains[layer],phase=.23*t+layer*2.6+xx*.41;
  for(let x=0;x<w;x+=2){
   const u=x/w,k=u+.012*sin(10*u+phase)+.016*cos(14*u-phase*.64);
   const base=small?.72-.32*k:.12+.38*sin(k*3.37-.05);
   const fold=.058*sin(k*10+phase*.45)+.027*cos(19*k+phase)+.011*sin(33*k-phase*.38);
   const edge=base+fold+.10*layer+yy*.04;
   const length=.28+.13*cos(k*7+phase)+.14*(.5+.5*sin(21*k+phase*.55));
   const near=small?.5+.5*u:clamp((u-.19)*3);
   const visible=.64+.22*sin(13*k-phase)+.13*cos(25*k+phase);
   const intensity=scene===0?[1,.42,.7][layer]:scene===1?[.20,.22,.27][layer]:[.09,.09,.15][layer];
   const alpha=intensity*near*visible*(small?1:1.10);
   const src=(u*1190+177+64*sin(phase*.61)+64*sin(4*u+phase*.23));
   l.globalAlpha=clamp(alpha);l.drawImage(tex,Math.floor(src),0,3,280,x,(edge-.86*length)*h,2,length*h)
  }
 }
 l.globalAlpha=1;
}
function celestialBody(x,y,r){
 a.save();a.translate(x,y);
 if(scene===1){
  a.globalCompositeOperation='source-over';halo(a,0,0,7*r,'#ffb85f60');halo(a,0,0,2.5*r,'#ffeaad9f');
  a.globalCompositeOperation='source-over';
  const sun=a.createLinearGradient(0,-r,0,r);sun.addColorStop(0,'#fffdda');sun.addColorStop(1,'#ffbf85');a.fillStyle=sun;
  a.beginPath();a.arc(0,0,r,0,TAU);a.fill();
 }else{
  a.rotate(-.51);a.fillStyle=scene===0?'#fff1d5':'#d3edff';a.shadowBlur=9;a.shadowColor=palette.gold;
  a.beginPath();a.arc(0,0,r,-Math.PI/2,Math.PI/2,scene===0);
  if(scene===0)a.bezierCurveTo(-r*.82,r*.52,-r*.82,-r*.52,0,-r);
  else a.arc(0,0,r,Math.PI/2,Math.PI*1.5);
  a.fill()
 }
 a.restore();
}
function coastline(){
 a.save();seed=821;
 const warm=scene!==2;
 // Wisps above the horizon and the lights on the shore.
 for(let i=0;i<140;i++){
  const u=random(),x=u*W,y=sea*(.815+.17*random()**.58),len=(.014+.16*random())*W;
  a.globalAlpha=(scene===1?.24:.115)*random();a.fillStyle=i%3?palette.gold:'#ffded0';
  a.beginPath();a.ellipse(x,y,len,.4+random()**2*2.8,.008,0,TAU);a.fill()
 }
 for(let j=0;j<3;j++){
  a.globalAlpha=.58+j*.15;
  a.fillStyle=(warm?['#614985','#39355f','#151d3c']:['#245682','#153561','#0a2040'])[j];
  a.beginPath();a.moveTo(0,sea);
  let delta=0;
  for(let x=0;x<=W+2;x+=2){
   const u=x/W,p=u+.28*j;
   const ridge=.56+.18*sin(p*24)+.11*sin(57*p)+.07*cos(99*p)+.05*sin(156*p);
   delta=.81*delta+random()-.5;
   const reach=(1-Math.exp(-((u-.63)**2)*13))*(small?.67:1);
   const v=H*reach*(.088-.024*j)*ridge+delta*1.3;
   a.lineTo(x,sea-Math.max(0,v))
  }
  a.lineTo(W,sea);a.fill()
 }
 a.globalAlpha=1;
 const x=W*(small?.39:.21),k=Math.min(W*.00114,H*.00121);
 a.translate(x,sea);a.scale(k,k);
 a.fillStyle='#0c1936';a.beginPath();a.moveTo(-110,0);a.lineTo(-27,-16);a.lineTo(13,-19);a.lineTo(76,0);a.fill();
 a.fillStyle='#122038';a.beginPath();a.moveTo(-7,-16);a.lineTo(-4,-48);a.lineTo(4,-48);a.lineTo(7,-16);a.fill();
 a.fillStyle='#d6b6bf';a.fillRect(1,-45,2,25);a.fillStyle='#081b39';a.fillRect(-7,-49,14,3);
 a.beginPath();a.moveTo(-6,-55);a.lineTo(0,-61);a.lineTo(6,-55);a.fill();
 a.fillStyle='#ffe7b7';a.fillRect(-3,-55,6,6);a.fillRect(-1,-30,2,4);a.restore();
}
function beacon(t){
 const k=Math.min(W*.00114,H*.00121),x=W*(small?.39:.21),y=sea-52*k;
 b.save();b.globalCompositeOperation='lighter';
 const angle=cos(t*.59),len=k*230*angle,spread=k*(5+10*Math.abs(angle));
 const g=b.createLinearGradient(x,y,x+len,y-12*k);
 g.addColorStop(0,'#ffd59477');g.addColorStop(1,'#ffe5c500');
 b.fillStyle=g;b.beginPath();b.moveTo(x,y);b.lineTo(x+len,y-12*k-spread);b.lineTo(x+len,y-12*k+spread);b.fill();
 halo(b,x,y,18*k,'#ff973d');halo(b,x,y,6*k,'#fff9b7');b.restore()
}
function seaColors(t){
 const colors=scene===0?['#6748dc','#21e8d3','#fd9b6c','#a86cff']:scene===1?['#ed5d92','#ff885a','#ffb347','#bd6acb']:['#388be3','#3bdcff','#a9d8ff','#5048cf'];
 b.save();b.globalCompositeOperation='lighter';
 for(let i=0;i<4;i++){
  const x=W*[.09,.51,.71,.95][i],width=W*[.39,.22,.23,.32][i];
  b.save();b.translate(x,sea);b.scale(width,(H-sea)*(.64+.12*sin(t*.51+i)));
  b.globalAlpha=(i===2?.35:.23);halo(b,0,0,1,colors[i]);b.restore()
 }
 b.restore()
}

function halo(ctx,x,y,r,tint){
 const gradient=ctx.createRadialGradient(x,y,0,x,y,r);
 gradient.addColorStop(0,tint);gradient.addColorStop(1,tint.length===4?tint+'0':tint.slice(0,7)+'00');
 ctx.fillStyle=gradient;ctx.fillRect(x-r,y-r,2*r,2*r)
}
function starlight(){
 const x=moonX=W*(small?.16:scene===1?.478:.507),y=sea*(scene===1?.87:small?.765:.645),r=Math.min(W*.026,H*.016)*(scene===0?1:1.45);
 a.save();
 a.globalCompositeOperation='lighter';
 // A diffuse band of starlight, rendered once per layout.
 const center=u=>sea*(small?1.08-.72*u+.05*cos(6*u):1.04-.96*u+.07*cos(8*u));
 const nebula=document.createElement('canvas');
 nebula.width=Math.ceil(W/3);nebula.height=Math.ceil(sea/3);
 const n=nebula.getContext('2d'),cloud=n.createImageData(nebula.width,nebula.height);
 for(let col=0;col<nebula.width;col++){
  const u=col/nebula.width;
  for(let row=0;row<nebula.height;row++){
   const idx=(row*nebula.width+col)*4,y=row*3/H;
   const v=y-center(u)/H;
   const w=v+.02*sin(27*u+8*y)+.009*cos(68*u+35*y)+.005*sin(104*u+63*y);
   const glow=(.73+.14*cos(26*u+37*y)+.07*sin(65*u-47*y)+.08*random())*(.56*Math.exp(-w*w*49)+.44*Math.exp(-300*(w+.018)**2));
   cloud.data[idx]=36+19*cos(12*u);cloud.data[idx+1]=113+16*sin(16*u);cloud.data[idx+2]=188;cloud.data[idx+3]=glow*60
  }
 }
 n.putImageData(cloud,0,0);a.drawImage(nebula,0,0,W,sea);
 for(let i=0;i<W*3;i++){
  const u=random(),dx=W*u,dy=center(u)+H*.112*(random()+random()+random()-1.5);
  const sz=.3+random()**6*1.3;
  a.fillStyle=i%8?'#a1deff':'#ffe4c0';a.globalAlpha=random()**2*.6;
  a.fillRect(dx,dy,sz,sz)
 }
 if(scene!==1){a.globalAlpha=.25;halo(a,x,y,9*r,palette.gold);a.globalAlpha=.65;halo(a,x,y,2.75*r,palette.gold)}
 a.restore();
 celestialBody(x,y,r);
 glimmers=Array.from({length:small?12:39},()=>[random()*W,sea*random(),random()*8])
}
function weather(t){
 b.save();b.globalCompositeOperation='lighter';
 for(const [x,y,p] of glimmers){
  let f=(.5+.5*sin(p*7+t*(.7+p*.1)))**4;
  b.globalAlpha=f*.85;halo(b,x,y,6,'#61caff');b.fillStyle='white';b.fillRect(x-.8,y-.8,1.6,1.6)
 }
 const v=(t+1.1)%13/2.25;
 if(v<1){
  const x=W*((small?.97:.72)-v*.32),y=sea*(small?.46+.21*v:.078+.29*v),dx=W*.088,dy=sea*.079;
  b.globalAlpha=.76*sin(v*Math.PI)**2;
  const tail=b.createLinearGradient(x,y,x+dx,y-dy);
  tail.addColorStop(0,'#d8faff');tail.addColorStop(.18,'#92d4ff96');tail.addColorStop(1,'#82c0ff00');
  b.strokeStyle=tail;b.lineWidth=1.3;b.beginPath();b.moveTo(x,y);b.lineTo(x+dx,y-dy);b.stroke();halo(b,x,y,4,'#fff')
 }
 // Tracers stream through the rotor disk and spread into the wake.
 const r=rotorRadius;
 b.lineWidth=.85;
 for(let i=0;i<(small?29:55);i++){
  const val=sin(i*31.73),speed=.075+.021*cos(i*123),q=(i*.618+t*speed+xx*.032)%1;
  const path=u=>[hubX+(u-.57)*r*3.9,hubY+r*(.82*val+.058*sin(u*7+i*3+t*.45)+.11*yy+val*Math.max(u-.57,0)*.49)];
  const [x,y]=path(q),[x0,y0]=path(q-.094);
  const g=b.createLinearGradient(x0,y0,x,y);
  g.addColorStop(0,'#87eaff00');g.addColorStop(1,'#a1faff');
  b.globalAlpha=(.13+wind*.32)*Math.max(0,sin(q*Math.PI));
  b.strokeStyle=g;b.beginPath();
  for(let j=6;j>=0;j--)b.lineTo(...path(q-j*.0157));
  b.stroke();b.fillStyle='#e0ffff';b.globalAlpha*=2.45;b.fillRect(x,y,1.8,1.3)
 }
 b.globalAlpha=.24+.74*Math.pow(.5+.5*sin(3.7*t),9);
 halo(b,hubX+r*.09,hubY-r*.068,9,'#ff7642');
 b.restore()
}
function reflection(t){
 b.save();b.globalCompositeOperation='lighter';
 for(let i=0;i<(small?360:850);i++){
  const p=random()**1.9,c=i%4,anchor=c===0?moonX:c===1?hubX:c===2?W*(small?.39:.21):moonX;
  const spread=H*(.014+.061*p),x=anchor+(random()+random()-1)*spread+sin(p*71+1.7*t)*4;
  const width=(1+random()**3*17)*(1+p);
  b.fillStyle=c===0?palette.gold:c===1?'#a8eaff':'#ff9160';
  b.globalAlpha=(1-p)**2*(.05+.31*(.5+.5*cos(3*t+63*p+i))**2);
  b.fillRect(x-width/2,sea+H*p*(c===0?.31:.17),width,.5+random())
 }
 b.restore()
}
const random=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
function turbines(){
const copy=hero.querySelector('.hero');
const clearance=sea-copy.offsetTop-copy.offsetHeight-8;
const size=small?Math.min(H*.00098,W*.0019,Math.max(.28,clearance/410)):Math.min(H*.00128,W*.00126);

$('farm').innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none">
<defs>
<linearGradient id="tower"><stop stop-color="#e4faff"/><stop offset=".25" stop-color="#9ddef0"/><stop offset=".65" stop-color="#4585ad"/><stop offset="1" stop-color="#0f385c"/></linearGradient>
<linearGradient id="blade" x1="0" x2=".9" y1="0" y2=".3"><stop stop-color="#466e9d"/><stop offset=".5" stop-color="#addcf6"/><stop offset="1" stop-color="#fff"/></linearGradient>
<radialGradient id="shine"><stop stop-color="#abfaff" stop-opacity=".6"/><stop offset="1" stop-color="#67defd" stop-opacity="0"/></radialGradient>
<g id="fin"><path d="M-2 0 L-3 -15 Q-8 -34 -5 -61 Q-2 -127 5 -176 Q6 -178 6 -166 L4 -32 Q2 -12 2 0Z" fill="url(#blade)" stroke="#c5f7ff" stroke-width=".45"/><path d="M-3 -17L3 -38L3 -110L-2 -48Z" fill="#538ab2" opacity=".35"/><path d="M5 -172 L5 -146" stroke="white" stroke-width="1.5"/></g>
<g id="base"><path d="M-5 5L-9 213H10L5 5" fill="url(#tower)"/><path d="M-10 208L-58 231H56L10 208M-56 207L-5 231H8L56 207M-56 208H56" stroke="#83c4de" stroke-width="3"/><path d="M-9 205H10V235H-9Z M-65 205H-49V235H-65ZM48 205H64V235H48Z" fill="url(#tower)"/><path d="M-65 206H-49M48 206H64M-9 206H10" stroke="#ffbf71" stroke-width="5"/><path d="M-70 203H68M-69 197H68M-68 197V202M-52 197V202M-29 197V202M-11 197V202M12 197V202M30 197V202M49 197V202M66 197V202" stroke="#acd7ed" stroke-width="1"/><rect x="-4" y="-6" width="26" height="13" rx="3" fill="url(#tower)"/><path d="M0 -6H20L22 -4" stroke="white"/><path d="M16 -6V-12" stroke="#99cef0"/><circle cx="16" cy="-12" r="1.5" fill="#ffab79"/><circle cx="0" r="28" fill="url(#shine)"/></g>
</defs>
${(small?[[.09,.15],[.26,.24],[.94,.18],[.64,1]]:[[.025,.13],[.13,.08],[.45,.09],[.51,.145],[.585,.235],[.96,.135],[.877,.29],[.737,1]]).map(([x,f],i)=>{
const k=size*f,y=sea-232*k+(f===1?H*(small?.013:.019):0),r=x*W;
if(f===1){hubX=r;hubY=y;rotorRadius=177*k}
return `<g transform="translate(${r} ${y}) scale(${k})" opacity="${Math.min(1,.31+f*1.5)}">${f>=.5?`<circle r="177" stroke="#89deff" stroke-width=".55" stroke-dasharray="2 5" opacity=".48"/><circle r="183" stroke="#71dcff" stroke-width=".5" opacity=".16"/>`:''}<use href="#base"/><g transform="scale(.94 1)"><g class="rotor" data-base="${i*39.7+66}" data-speed="${7+i*.16}"><use href="#fin"/><use href="#fin" transform="rotate(120)"/><use href="#fin" transform="rotate(240)"/></g></g><circle r="6.5" fill="url(#tower)" stroke="#daffff" stroke-width="1.3"/><circle cx="-2" cy="-1" r="2" fill="white"/></g>`
}).join('')}</svg>`;blades=document.querySelectorAll('.rotor')
}
function backdrop(){
seed=712;
a.clearRect(0,0,W,H);starlight()
for(let i=0;i<W*H/900;i++){
const x=W*random(),y=random()*sea,sz=.18+random()**5*1.25;
a.fillStyle=i%15?'#c6efff':'#ffc981';a.globalAlpha=(random()*.72+.12)*(scene===1?clamp(1.1-y/sea):1);
a.beginPath();a.arc(x,y,sz,0,TAU);a.fill()
if(i%57===0){a.fillRect(x-3,y,6,.65);a.fillRect(x,y-3,.65,6)}
}
a.globalAlpha=1;coastline();
for(let i=0;i<160;i++){
let x=W*random(),r=1+random()*2;
a.fillStyle=i%4?'#96d3f459':'#ffd898ac';a.fillRect(x,sea-r,r,r)
}
}
function layout(){
W=hero.clientWidth;H=hero.clientHeight;small=W<760;sea=H*(small?.758:.663);scale=Math.min(devicePixelRatio,1.6)
for(let c of [o,s]){c.width=W*scale;c.height=H*scale;c.getContext('2d').scale(scale,scale)}
turbines();makeCurtains();backdrop();paint()
}
let splashes=[],turns=0,boost=0
hero.addEventListener('click',e=>{
if(stopped||e.target.closest('a,button'))return
const r=hero.getBoundingClientRect()
if(Math.hypot(e.clientX-r.x-hubX,e.clientY-r.y-hubY)<rotorRadius)boost=1;
if(splashes.length>5)splashes.shift();splashes.push({x:e.clientX-r.x,y:e.clientY-r.y,time:clock})
})
function paint(dt=0){
xx+=(targetX-xx)*.075;yy+=(targetY-yy)*.075;wind+=(Math.max(boost,Math.max(0,1-Math.hypot((xx+.5)*W-hubX,(yy+.5)*H-hubY)/rotorRadius))-wind)*.045;boost*=.983;turns+=dt*wind*.022;
const t=clock*.001
blades.forEach(g=>g.setAttribute('transform','rotate('+(+g.dataset.base+t*g.dataset.speed+turns)+')'))
b.clearRect(0,0,W,H);aurora(t);weather(t);beacon(t);seed=20;
const bg=b.createLinearGradient(0,sea,0,H)
bg.addColorStop(0,palette.sea[0]);bg.addColorStop(.052,palette.sea[1]);bg.addColorStop(.28,palette.sea[2]);bg.addColorStop(.75,palette.sea[3]);bg.addColorStop(1,'#050e20')
b.fillStyle=bg;b.fillRect(0,sea,W,H-sea);seaColors(t)
for(let i=0;i<(small?650:1200);i++){
const p=random()**2,hot=i%3===0,x=hot?W*(small?.64:.737)+(random()-.5)*(.04+.2*p)*W:random()*W
b.fillStyle=hot?'#ffcc97':'#91edff';b.globalAlpha=(1-p)*(.18+.17*cos(x+4*t+i*.1))+.04;b.fillRect(x,sea+p*H*.24,1+random()*14*(1+p),.65+random()*.6)
}
b.globalAlpha=1;reflection(t);
const steps=small?108:Math.min(238,Math.ceil(W/5.4)),rows=small?46:59;
for(let z=0;z<rows;z++){
const depth=z/(rows-1),v=depth**1.48,mid=sea-1+(H-sea)*v*1.43,amp=H*(small?.042:.068)*(1-Math.exp(-depth*7)),pts=[];
for(let i=-2;i<=steps+2;i++){
const u=i/steps,x=W*u+(sin(5*depth+u*13+t)*9+xx*12)*depth,theta=9.7*u-7*depth-.46*t+xx*.48;
const wave=sin(theta)*.63+sin(14*u+depth*11+.48*t)*.31+cos(4*u+depth*6+.24*t)*.64+sin(24*u+depth*9+t*.59)*.11;
const y=mid+amp*(wave-.19+yy*.16);
pts.push([x,y,wave])
}
b.beginPath();pts.forEach(([x,y])=>b.lineTo(x,y));b.strokeStyle=palette.spray[depth>.6?4:1];b.globalAlpha=.06+.12*depth;b.lineWidth=.65;b.stroke();
for(const [x,y,w] of pts){
const val=Math.min(1,Math.max(0, .51-w*.49+sin(x*.008+t+depth*10)*.21)),sz=(.35+depth*1.6)*(.78+val*.55)
const hue=(x/W+.21*depth+.038*sin(.31*t))%1;
b.fillStyle=waveTints[val>.83?0:val>.54?1:2][Math.round(Math.abs(hue)*64)]
b.globalAlpha=(.25+.75*val)*(.72+.28*sin(x*3+depth+t));
b.fillRect(x,y,sz,sz)
if(val>.64){b.globalAlpha=.24+random()*.45;b.fillRect(x+random()*5,y-random()**4*27,sz*.64,sz*.64)}
}
b.globalAlpha=1
}
const fade=b.createLinearGradient(0,H*.83,0,H);fade.addColorStop(0,'#060f2000');fade.addColorStop(1,'#060f20');b.fillStyle=fade;b.fillRect(0,H*.83,W,H*.17)
splashes=splashes.filter(pt=>clock-pt.time<970)
for(const pt of splashes){
let d=(clock-pt.time)/970
b.globalAlpha=(1-d)**1.7
if(pt.y>=sea){
 b.strokeStyle='#89eaff';b.lineWidth=1.6;
 for(let ring=0;ring<3;ring++){
 const size=130*Math.sqrt(d)-ring*15;if(size<=0)continue;
 b.beginPath();b.ellipse(pt.x,pt.y,size,size*.19,0,0,TAU);b.stroke()
 }
}
for(let i=0;i<40;i++){
let radius=(25+random()*80)*Math.sqrt(d),x=pt.x+radius*Math.cos(i*3.02),y=pt.y+radius*Math.sin(i*3.02)+d*d*46
b.fillStyle=i%5?'#75eeff':'#ffdc9a';b.fillRect(x,y,2.7,2.7)
}
}
b.globalAlpha=1
}
function frame(now){if(stopped||!visible)return;raf=requestAnimationFrame(frame);if(now-prev<32)return;const dt=Math.min(55,now-prev);clock+=dt;prev=now;paint(dt)}
function start(){cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
const pause=$('pause')
function label(){
sceneLabels();
let zh=document.documentElement.lang!=='en';hero.classList.toggle('paused',stopped);pause.title=stopped?(zh?'播放动画':'Play animation'):(zh?'暂停动画':'Pause animation');pause.setAttribute('aria-label',pause.title);pause.innerHTML='<svg viewBox="0 0 20 20" fill="currentColor">'+(stopped?'<path d="M6 3L17 10L6 17Z"/>':'<path d="M5 4H8V16H5ZM12 4H15V16H12Z"/>')+'</svg>'}
pause.onclick=()=>{stopped=!stopped;label();start()}
hero.addEventListener('pointermove',e=>{const box=hero.getBoundingClientRect();targetX=(e.clientX-box.left)/W-.5;targetY=(e.clientY-box.top)/H-.5})
hero.addEventListener('pointerup',e=>{if(e.pointerType==='touch')targetX=targetY=0})
hero.addEventListener('pointerleave',()=>{targetX=targetY=0})
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start()}).observe(hero)
const resizer=new ResizeObserver(layout);resizer.observe(hero);resizer.observe(hero.querySelector('.hero'))
document.addEventListener('langchange',label);label();layout();start()
})()
