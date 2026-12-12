import * as THREE from 'three';
const $=id=>document.getElementById(id);
export const HEROES=[
 {id:'ayo',name:'Ayo Swift',desc:'Fast feet, quick dash',skin:0x8a5a34,shirt:0x1f8a70,pants:0x22304a,speed:1.25},
 {id:'zara',name:'Zara Power',desc:'Strong, steady, brave',skin:0x6e4525,shirt:0xd9a441,pants:0x5a2333,speed:1},
 {id:'kofi',name:'Kofi Shield',desc:'Calm protector',skin:0x7a4e2d,shirt:0x315fa8,pants:0x2c2c34,speed:.92}];
export const MISSIONS=['Talk to Mama Nkechi at the market stall',
 'Collect the 3 market parcels (follow the gold markers)',
 'Deliver the parcels to Tunde at the garage','Mission complete — explore Lagos!'];
let hero=HEROES[0];
HEROES.forEach((h,i)=>{const b=document.createElement('button');
 b.className='hero'+(i?'':' sel');b.innerHTML=h.name+'<small>'+h.desc+'</small>';
 b.onclick=()=>{hero=h;document.querySelectorAll('.hero').forEach(x=>x.classList.remove('sel'));
  b.classList.add('sel')};$('heroes').appendChild(b)});
const saveKey='wq-open-world-v1';
if(localStorage.getItem(saveKey))$('continue').style.display='inline-block';
const S={started:false,paused:false,coins:50,xp:0,level:1,mission:0,parcels:0,
 inCar:false,time:.35};
function save(){localStorage.setItem(saveKey,JSON.stringify({...S,hero:hero.id,
 px:player.position.x,pz:player.position.z}));flash('Game saved ✓')}
function load(){try{const d=JSON.parse(localStorage.getItem(saveKey));if(!d)return;
 Object.assign(S,d);hero=HEROES.find(h=>h.id===d.hero)||hero;buildPlayer();
 player.position.set(d.px||0,0,d.pz||24);syncMission()}catch(e){}}
let flashT;function flash(t){$('mission').textContent=t;clearTimeout(flashT);
 flashT=setTimeout(updateHUD,2400)}
function updateHUD(){$('mission').textContent='◆ '+MISSIONS[S.mission]+
 (S.mission===1?` (${S.parcels}/3)`:'');
 $('stats').textContent=`${hero.name} · Lv ${S.level} · XP ${S.xp} · ₦${S.coins} in-game`}
function reward(xp,coins){S.xp+=xp;S.coins+=coins;
 while(S.xp>=S.level*100){S.xp-=S.level*100;S.level++;flash('Level up! Level '+S.level)}
 updateHUD()}

// ---------- renderer / scene ----------
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
$('game').appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9fcbe8);
scene.fog=new THREE.Fog(0xbfd9e8,75,200);
const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,420);
const sun=new THREE.DirectionalLight(0xfff2d8,2.6);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-75,right:75,top:75,bottom:-75});
scene.add(sun,sun.target,new THREE.HemisphereLight(0xbfe3ff,0x3a5a3a,1.05));
const M=(c,r=.85)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
const colliders=[];
function box(w,h,d,c,x=0,y=0,z=0,p=scene){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));
 m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
function cyl(rt,rb,h,c,x=0,y=0,z=0,p=scene){const m=new THREE.Mesh(
 new THREE.CylinderGeometry(rt,rb,h,10),M(c));m.position.set(x,y,z);m.castShadow=true;p.add(m);return m}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};

// ---------- district ----------
const ground=new THREE.Mesh(new THREE.PlaneGeometry(230,230),M(0x5d7a4a,1));
ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
const ROADS=[-60,-20,20,60];
for(const p of ROADS){box(230,.06,11,0x33363b,0,.03,p);box(11,.06,230,0x33363b,p,.03,0);
 for(let i=-104;i<110;i+=8){box(3,.09,.35,0xf3eee4,i,.07,p);box(.35,.09,3,0xf3eee4,p,.07,i)}}
const palette=[0xe8d8b8,0xd9a441,0xb85c38,0x7fa8a0,0xe3e0d5,0xc97b4a,0x8a9bb5,0xf0c987];
const signs=['MAMA PUT','BARBER','PHARMACY','FASHION','ELECTRONICS','BUKA','SALON','PROVISIONS','TAILOR','CAFE'];
const winMat=new THREE.MeshStandardMaterial({color:0x223344,emissive:0xffca7a,emissiveIntensity:0});
for(let bx=-80;bx<=80;bx+=40)for(let bz=-80;bz<=80;bz+=40)for(let k=0;k<4;k++){
 const x=bx+(k%2?11:-11)+(rnd()*4-2),z=bz+(k<2?-11:11)+(rnd()*4-2);
 if(Math.abs(x)<16&&Math.abs(z-12)<16)continue; // market clearing
 const w=13+rnd()*6,d=13+rnd()*6,h=9+rnd()*22;
 box(w,h,d,palette[(rnd()*palette.length)|0],x,h/2,z);box(w+.6,.7,d+.6,0x4a3a2c,x,h+.3,z);
 colliders.push({x,z,r:Math.max(w,d)/1.5});
 for(let wy=3;wy<h-1;wy+=3.2)for(let wx=-w/2+2;wx<w/2-1;wx+=3){
  const win=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.9),winMat);
  win.position.set(x+wx,wy,z+d/2+.03);scene.add(win)}
 if(h<16){const aw=box(w*.8,.18,3,palette[(rnd()*palette.length)|0],x,3.1,z+d/2+1.4);
  aw.rotation.x=.35;const cv=document.createElement('canvas');cv.width=512;cv.height=80;
  const g=cv.getContext('2d');g.fillStyle='#06110c';g.fillRect(0,0,512,80);
  g.fillStyle='#d9a441';g.font='bold 44px sans-serif';g.textAlign='center';
  g.fillText(signs[(rnd()*signs.length)|0],256,56);
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(7,1.1),
   new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv)}));
  sign.position.set(x,4.15,z+d/2+.06);scene.add(sign)}}
for(let i=0;i<70;i++){const x=rnd()*190-95,z=rnd()*190-95;
 if(ROADS.some(p=>Math.abs(x-p)<8||Math.abs(z-p)<8))continue;
 cyl(.22,.3,2.6,0x5a4030,x,1.3,z);
 const s=new THREE.Mesh(new THREE.SphereGeometry(1.7+rnd(),8,7),M(0x2e7a3e));
 s.position.set(x,3.8,z);s.castShadow=true;scene.add(s);colliders.push({x,z,r:.6})}
const lampMat=new THREE.MeshStandardMaterial({color:0x333333,emissive:0xffd9a0,emissiveIntensity:0});
for(const p of ROADS)for(let i=-80;i<=80;i+=40){cyl(.09,.09,5.4,0x2c2c2c,p+6,2.7,i);
 const b=new THREE.Mesh(new THREE.SphereGeometry(.32,8,8),lampMat);
 b.position.set(p+6,5.5,i);scene.add(b)}
function stall(x,z,c){box(4.4,1.1,2.2,0x8a6238,x,.55,z);
 const roof=box(5,.15,3,c,x,2.7,z);roof.rotation.z=.06;
 for(const dx of[-2,2])cyl(.07,.07,2.7,0x5a4030,x+dx,1.35,z+1.2);
 for(let i=0;i<6;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(.34,7,6),
  M([0xe8452c,0xf2a03d,0x7ac74f,0xf3d34a][i%4]));f.position.set(x-1.7+i*.68,1.35,z);scene.add(f)}
 colliders.push({x,z,r:2.6})}
stall(-14,14,0xd9a441);stall(-8,14,0x1f8a70);stall(-14,8,0xb85c38);stall(26,-14,0x315fa8);
// lagoon + bridge silhouette east
const water=new THREE.Mesh(new THREE.PlaneGeometry(100,280),
 new THREE.MeshStandardMaterial({color:0x1d5a73,roughness:.25}));
water.rotation.x=-Math.PI/2;water.position.set(152,-.15,0);scene.add(water);
box(8,1.2,250,0x9aa3ab,114,7,0);
for(let z=-115;z<=115;z+=23)box(2,14,2,0x7d868f,114,0,z);

// ---------- characters ----------
function makePerson(h){const g=new THREE.Group();
 const legL=box(.34,.85,.34,h.pants,-.22,.45,0,g),legR=box(.34,.85,.34,h.pants,.22,.45,0,g);
 legL.geometry.translate(0,-.4,0);legR.geometry.translate(0,-.4,0);
 legL.position.y=legR.position.y=.88;
 box(.95,1.05,.5,h.shirt,0,1.42,0,g);
 const armL=box(.28,.85,.28,h.skin,-.65,1.45,0,g),armR=box(.28,.85,.28,h.skin,.65,1.45,0,g);
 armL.geometry.translate(0,-.35,0);armR.geometry.translate(0,-.35,0);
 armL.position.y=armR.position.y=1.82;
 const head=new THREE.Mesh(new THREE.SphereGeometry(.42,14,12),M(h.skin));
 head.position.y=2.32;head.castShadow=true;g.add(head);
 const cap=new THREE.Mesh(new THREE.SphereGeometry(.45,14,8,0,Math.PI*2,0,1.2),M(h.shirt));
 cap.position.y=2.42;g.add(cap);box(.55,.08,.5,h.shirt,0,2.48,.48,g);
 g.userData={legL,legR,armL,armR,head};scene.add(g);return g}
let player=makePerson(hero);player.position.set(0,0,24);
function buildPlayer(){const p=player.position.clone(),r=player.rotation.y;
 scene.remove(player);player=makePerson(hero);player.position.copy(p);player.rotation.y=r}
function animatePerson(g,phase,amp=1){const u=g.userData,s=Math.sin(phase)*.75*amp;
 u.legL.rotation.x=s;u.legR.rotation.x=-s;u.armL.rotation.x=-s*.8;u.armR.rotation.x=s*.8}

// NPCs (3 interactive + ambient pedestrians)
const NPCS=[
 {name:'Mama Nkechi',x:-11,z:17.5,h:{skin:0x6e4525,shirt:0xb85c38,pants:0x7a2e4a},
  lines:["Ah, "+'my pikin'+", you don come! Welcome to Ojuelegba.",
   "Abeg help me carry three parcels from the market to Tunde garage. Traffic don hold everywhere.",
   "Follow the gold markers. When you finish, I go settle you well."]},
 {name:'Tunde the Mechanic',x:26,z:-9,h:{skin:0x8a5a34,shirt:0x2c2c34,pants:0x315fa8},
  lines:["Na me be Tunde. This garage na my kingdom.","Bring Mama Nkechi parcels come, make we finish work."]},
 {name:'Adaeze',x:14,z:26,h:{skin:0x7a4e2d,shirt:0x1f8a70,pants:0xe8d8b8},
  lines:["Lagos no dey carry last!","If you wan explore, the danfo dey near the junction. Press F to enter.",
   "For night, the whole district dey shine. Stay small, you go see am."]}];
for(const n of NPCS){n.obj=makePerson({...n.h,speed:1});n.obj.position.set(n.x,0,n.z);
 n.obj.rotation.y=rnd()*6.28;n.phase=rnd()*9}
const peds=[];
for(let i=0;i<16;i++){const h={skin:[0x6e4525,0x8a5a34,0x7a4e2d][i%3],
 shirt:palette[i%palette.length],pants:0x333344,speed:1};
 const o=makePerson(h);const road=ROADS[i%4],along=rnd()*160-80;
 o.position.set(road+(i%2?7.5:-7.5),0,along);
 peds.push({o,road,dir:i%2?1:-1,speed:1.1+rnd(),phase:rnd()*9})}

// ---------- vehicles ----------
function makeVehicle(color,label){const g=new THREE.Group();
 box(2.1,.75,4.6,color,0,.75,0,g);box(1.95,.85,2.6,0x223344,0,1.5,-.2,g);
 box(2.14,.28,4.64,0xf3eee4,0,.42,0,g);
 if(label){const cv=document.createElement('canvas');cv.width=512;cv.height=96;
  const c=cv.getContext('2d');c.fillStyle='#f2c230';c.fillRect(0,0,512,96);
  c.fillStyle='#06110c';c.font='bold 52px sans-serif';c.textAlign='center';
  c.fillText(label,256,64);
  const s=new THREE.Mesh(new THREE.PlaneGeometry(3.4,.64),
   new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv)}));
  s.position.set(1.08,1.05,0);s.rotation.y=Math.PI/2;g.add(s);
  const s2=s.clone();s2.position.x=-1.08;s2.rotation.y=-Math.PI/2;g.add(s2)}
 const wheels=[];
 for(const[x,z]of[[-.95,1.55],[.95,1.55],[-.95,-1.55],[.95,-1.55]]){
  const w=cyl(.42,.42,.3,0x181818,x,.42,z,g);w.rotation.z=Math.PI/2;wheels.push(w)}
 g.userData.wheels=wheels;scene.add(g);return g}
const danfo=makeVehicle(0xf2c230,'OJUELEGBA · LAGOS');
danfo.position.set(22.8,0,10);danfo.rotation.y=0;
const traffic=[];
for(let i=0;i<9;i++){const v=makeVehicle(palette[i%palette.length]);
 const road=ROADS[i%4],vertical=i%2===0;
 traffic.push({o:v,road,vertical,dir:i%3?1:-1,pos:rnd()*180-90,speed:7+rnd()*5})}
// parcels + markers
const parcels=[];
for(const[x,z]of[[-26,26],[34,34],[-34,-26]]){
 const p=box(.9,.9,.9,0xc98a4a,x,.8,z);box(.95,.2,.95,0xd9a441,x,1.28,z);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(1.3,.09,8,24),
  new THREE.MeshBasicMaterial({color:0xd9a441}));
 ring.rotation.x=Math.PI/2;ring.position.set(x,.25,z);scene.add(ring);
 parcels.push({o:p,ring,x,z,taken:false})}
function syncMission(){parcels.forEach(p=>{const vis=S.mission===1&&!p.taken;
 p.o.visible=p.ring.visible=vis})}

// ---------- input ----------
const keys={},touch={x:0,y:0,run:false};
addEventListener('keydown',e=>{keys[e.code]=true;
 if(e.code==='KeyP'&&S.started)togglePause();
 if(e.code==='KeyE')interact();if(e.code==='KeyF')toggleCar();
 if(e.code==='KeyV')save()});
addEventListener('keyup',e=>keys[e.code]=false);
let camYaw=.6,camPitch=.38,dragging=false,lx=0,ly=0;
renderer.domElement.addEventListener('pointerdown',e=>{dragging=true;lx=e.clientX;ly=e.clientY});
addEventListener('pointerup',()=>dragging=false);
addEventListener('pointermove',e=>{if(!dragging)return;
 camYaw-=(e.clientX-lx)*.005;camPitch=Math.min(1.1,Math.max(.08,camPitch+(e.clientY-ly)*.004));
 lx=e.clientX;ly=e.clientY});
const joy=$('joy'),stick=$('stick');let joyId=null;
joy.addEventListener('pointerdown',e=>{joyId=e.pointerId;joy.setPointerCapture(joyId)});
joy.addEventListener('pointermove',e=>{if(e.pointerId!==joyId)return;
 const r=joy.getBoundingClientRect(),dx=e.clientX-r.left-59,dy=e.clientY-r.top-59;
 const m=Math.min(38,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);
 touch.x=Math.cos(a)*m/38;touch.y=Math.sin(a)*m/38;
 stick.style.left=34+Math.cos(a)*m+'px';stick.style.top=34+Math.sin(a)*m+'px'});
const joyEnd=()=>{joyId=null;touch.x=touch.y=0;stick.style.left='34px';stick.style.top='34px'};
joy.addEventListener('pointerup',joyEnd);joy.addEventListener('pointercancel',joyEnd);
document.querySelectorAll('.tbtns button').forEach(b=>{
 b.addEventListener('pointerdown',()=>{const k=b.dataset.k;
  if(k==='jump')keys.Space=true;if(k==='run')touch.run=true;
  if(k==='act')interact();if(k==='car')toggleCar()});
 b.addEventListener('pointerup',()=>{keys.Space=false;touch.run=false})});

// ---------- dialogue / mission ----------
let dlg=null,dlgIdx=0;
function talk(n){dlg=n;dlgIdx=0;$('dialogue').style.display='block';
 $('dname').textContent=n.name;$('dtext').textContent=n.lines[0]}
$('dnext').onclick=()=>{if(!dlg)return;dlgIdx++;
 if(dlgIdx<dlg.lines.length){$('dtext').textContent=dlg.lines[dlgIdx];return}
 $('dialogue').style.display='none';const n=dlg;dlg=null;
 if(n.name==='Mama Nkechi'&&S.mission===0){S.mission=1;syncMission();updateHUD();
  flash('Mission started: collect 3 parcels')}
 if(n.name==='Tunde the Mechanic'&&S.mission===2){S.mission=3;reward(120,300);
  flash('Mission complete! +120 XP, +₦300 in-game');save()}};
const near=(o,d)=>player.position.distanceTo(o.position||o)<d;
function interact(){if(dlg||S.inCar)return;
 for(const n of NPCS)if(Math.hypot(player.position.x-n.x,player.position.z-n.z)<3.4){
  player.lookAt(n.x,0,n.z);talk(n);return}
 if(S.mission===1)for(const p of parcels)if(!p.taken&&
  Math.hypot(player.position.x-p.x,player.position.z-p.z)<2.6){
  p.taken=true;S.parcels++;syncMission();reward(25,40);
  flash(`Parcel collected (${S.parcels}/3)`);
  if(S.parcels>=3){S.mission=2;updateHUD();flash('All parcels! Deliver to Tunde at the garage')}
  return}}
let carSpeed=0;
function toggleCar(){if(dlg)return;
 if(S.inCar){S.inCar=false;player.visible=true;
  player.position.set(danfo.position.x+2.4,0,danfo.position.z);flash('You step out of the danfo')}
 else if(near(danfo,4.2)){S.inCar=true;player.visible=false;flash('Driving danfo — WASD, F to exit')}
 else flash('Find the yellow danfo near the junction')}
function togglePause(){S.paused=!S.paused;
 $('overlay').style.display=S.paused?'flex':'none';
 if(S.paused)$('start').textContent='Resume';else $('start').textContent='Enter Lagos'}
$('start').onclick=()=>{S.started=true;S.paused=false;$('overlay').style.display='none';
 buildPlayer();syncMission();updateHUD()};
$('continue').onclick=()=>{load();S.started=true;$('overlay').style.display='none';updateHUD()};

// ---------- physics helpers ----------
function collide(pos,r){for(const c of colliders){const dx=pos.x-c.x,dz=pos.z-c.z;
  const d=Math.hypot(dx,dz),min=c.r+r;
  if(d>0&&d<min){pos.x=c.x+dx/d*min;pos.z=c.z+dz/d*min}}
 pos.x=Math.max(-98,Math.min(98,pos.x));pos.z=Math.max(-98,Math.min(98,pos.z))}
let vy=0,grounded=true,walkPhase=0;
const clock=new THREE.Clock();let frames=0,fpsT=0,fps=60;
window.__wq={S,player:()=>player,danfo,parcels,NPCS,interact,toggleCar,
 get fps(){return fps},renderer,scene};

function step(){
 requestAnimationFrame(step);
 const dt=Math.min(clock.getDelta(),.05);frames++;fpsT+=dt;
 if(fpsT>=1){fps=frames;frames=0;fpsT=0}
 if(S.started&&!S.paused&&!dlg){
  // day cycle (full cycle ~4 min)
  S.time=(S.time+dt/240)%1;const ang=S.time*Math.PI*2-Math.PI/2;
  const day=Math.max(0,Math.sin(ang));
  sun.position.set(Math.cos(ang)*120,Math.max(8,Math.sin(ang)*110),50);
  sun.intensity=.25+day*2.4;
  scene.background.setHSL(.58,.55,.12+day*.55);scene.fog.color.copy(scene.background);
  winMat.emissiveIntensity=day<.35?1.4:0;lampMat.emissiveIntensity=day<.35?2:0;
  // movement input (camera-relative)
  let ix=(keys.KeyD?1:0)-(keys.KeyA?1:0)+touch.x;
  let iz=(keys.KeyS?1:0)-(keys.KeyW?1:0)+touch.y;
  const mag=Math.min(1,Math.hypot(ix,iz));
  if(S.inCar){
   const accel=(keys.KeyW||touch.y<-.3)?14:(keys.KeyS||touch.y>.3)?-10:0;
   carSpeed+=accel*dt;carSpeed*=Math.pow(.35,dt);
   carSpeed=Math.max(-9,Math.min(24,carSpeed));
   const steer=((keys.KeyA?1:0)-(keys.KeyD?1:0)-touch.x)*Math.min(1,Math.abs(carSpeed)/8);
   danfo.rotation.y+=steer*dt*1.5*Math.sign(carSpeed||1);
   danfo.position.x+=Math.sin(danfo.rotation.y)*carSpeed*dt;
   danfo.position.z+=Math.cos(danfo.rotation.y)*carSpeed*dt;
   collide(danfo.position,2.2);
   danfo.userData.wheels.forEach(w=>w.rotation.x+=carSpeed*dt*2.2);
   player.position.copy(danfo.position);
  }else if(mag>.08){
   const run=keys.ShiftLeft||keys.ShiftRight||touch.run;
   const sp=(run?9.5:5.2)*hero.speed*mag;
   const a=Math.atan2(ix,iz)+camYaw+Math.PI;
   player.position.x+=Math.sin(a)*sp*dt;player.position.z+=Math.cos(a)*sp*dt;
   player.rotation.y=a;walkPhase+=dt*(run?13:9);
   animatePerson(player,walkPhase,run?1.15:.85);collide(player.position,.7);
  }else animatePerson(player,walkPhase,0);
  if(!S.inCar){if((keys.Space)&&grounded){vy=7.2;grounded=false}
   vy-=19*dt;player.position.y+=vy*dt;
   if(player.position.y<=0){player.position.y=0;vy=0;grounded=true}}
  // traffic
  for(const t of traffic){t.pos+=t.dir*t.speed*dt;
   if(t.pos>105)t.pos=-105;if(t.pos<-105)t.pos=105;
   const lane=t.dir*2.8;
   if(t.vertical){t.o.position.set(t.road+lane,0,t.pos);
    t.o.rotation.y=t.dir>0?0:Math.PI}
   else{t.o.position.set(t.pos,0,t.road-lane);
    t.o.rotation.y=t.dir>0?Math.PI/2:-Math.PI/2}
   t.o.userData.wheels.forEach(w=>w.rotation.x+=t.speed*dt*2)}
  // pedestrians + npc idle
  for(const p of peds){p.o.position.z+=p.dir*p.speed*dt;
   if(p.o.position.z>100)p.dir=-1;if(p.o.position.z<-100)p.dir=1;
   p.o.rotation.y=p.dir>0?0:Math.PI;p.phase+=dt*8;animatePerson(p.o,p.phase,.7)}
  for(const n of NPCS){n.phase+=dt*2;animatePerson(n.obj,n.phase,.12);
   if(Math.hypot(player.position.x-n.x,player.position.z-n.z)<7)
    n.obj.lookAt(player.position.x,0,player.position.z)}
  parcels.forEach((p,i)=>{p.ring.rotation.z+=dt*2;p.o.position.y=.8+Math.sin(S.time*40+i)*.12});
  // prompt
  let prompt='';
  if(!S.inCar){for(const n of NPCS)
    if(Math.hypot(player.position.x-n.x,player.position.z-n.z)<3.4)prompt='E — Talk to '+n.name;
   if(near(danfo,4.2))prompt='F — Enter danfo';
   if(S.mission===1)for(const p of parcels)if(!p.taken&&
    Math.hypot(player.position.x-p.x,player.position.z-p.z)<2.6)prompt='E — Collect parcel'}
  else prompt='F — Exit danfo';
  $('prompt').style.display=prompt?'block':'none';$('prompt').textContent=prompt;
 }
 // camera follow
 const target=S.inCar?danfo.position:player.position;
 const dist=S.inCar?13:9.5;
 const cx=target.x-Math.sin(camYaw)*Math.cos(camPitch)*dist;
 const cz=target.z-Math.cos(camYaw)*Math.cos(camPitch)*dist;
 const cy=target.y+2+Math.sin(camPitch)*dist;
 camera.position.lerp(new THREE.Vector3(cx,cy,cz),.08);
 camera.lookAt(target.x,target.y+2.1,target.z);
 sun.target.position.copy(target);
 drawMap();renderer.render(scene,camera);
}
function drawMap(){const c=$('map').getContext('2d'),W=264,sc=W/220;
 c.clearRect(0,0,W,W);c.fillStyle='#123524';c.fillRect(0,0,W,W);
 c.strokeStyle='#8a8f96';c.lineWidth=7;
 for(const p of ROADS){c.beginPath();c.moveTo((p+110)*sc,0);c.lineTo((p+110)*sc,W);c.stroke();
  c.beginPath();c.moveTo(0,(p+110)*sc);c.lineTo(W,(p+110)*sc);c.stroke()}
 const dot=(x,z,col,r=5)=>{c.fillStyle=col;c.beginPath();
  c.arc((x+110)*sc,(z+110)*sc,r,0,7);c.fill()};
 NPCS.forEach(n=>dot(n.x,n.z,'#7fe3b1',4));dot(danfo.position.x,danfo.position.z,'#f2c230',5);
 if(S.mission===1)parcels.forEach(p=>{if(!p.taken)dot(p.x,p.z,'#ffffff',5)});
 dot(player.position.x,player.position.z,'#d9a441',7);
 c.strokeStyle='#f3eee4';c.lineWidth=2;c.beginPath();
 c.moveTo((player.position.x+110)*sc,(player.position.z+110)*sc);
 c.lineTo((player.position.x+Math.sin(player.rotation.y)*9+110)*sc,
          (player.position.z+Math.cos(player.rotation.y)*9+110)*sc);c.stroke()}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;
 camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
syncMission();updateHUD();step();
