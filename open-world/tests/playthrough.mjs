import puppeteer from 'puppeteer-core';
import http from 'http';import fs from 'fs';import path from 'path';
const root=process.env.HOME+'/workspace/your_files/world-quest-open-world';
const srv=http.createServer((req,res)=>{const f=path.join(root,req.url==='/'?'index.html':req.url);
 fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);res.end()}else{
 res.writeHead(200,{'Content-Type':f.endsWith('.js')?'text/javascript':'text/html'});res.end(d)}})});
await new Promise(r=>srv.listen(8931,r));
const browser=await puppeteer.launch({executablePath:'/tmp/chrome-headless-shell/linux-159.0.8154.59/chrome-headless-shell-linux64/chrome-headless-shell',
 args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage();await page.setViewport({width:1280,height:720});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
await page.goto('http://localhost:8931/',{waitUntil:'load',timeout:60000});
await new Promise(r=>setTimeout(r,2500));
await page.screenshot({path:root+'/screenshot-menu.png'});
await page.click('#start');await new Promise(r=>setTimeout(r,1500));
const t1=await page.evaluate(()=>({pos:window.__wq.player().position.toArray(),fps:window.__wq.fps,
 mission:window.__wq.S.mission}));
await page.keyboard.down('KeyW');await new Promise(r=>setTimeout(r,2000));await page.keyboard.up('KeyW');
const t2=await page.evaluate(()=>window.__wq.player().position.toArray());
// teleport to Mama, interact through dialogue
await page.evaluate(()=>{window.__wq.player().position.set(-11,0,19.5);window.__wq.interact()});
await new Promise(r=>setTimeout(r,400));
for(let i=0;i<3;i++){await page.evaluate(()=>document.getElementById('dnext').click());await new Promise(r=>setTimeout(r,250))}
const t3=await page.evaluate(()=>window.__wq.S.mission);
// collect parcels
for(const[x,z]of[[-26,26],[34,34],[-34,-26]]){
 await page.evaluate(([x,z])=>{window.__wq.player().position.set(x,0,z);window.__wq.interact()},[x,z]);
 await new Promise(r=>setTimeout(r,300))}
const t4=await page.evaluate(()=>({mission:window.__wq.S.mission,parcels:window.__wq.S.parcels,
 coins:window.__wq.S.coins}));
await page.evaluate(()=>{window.__wq.player().position.set(26,0,-6.5);window.__wq.interact()});
await new Promise(r=>setTimeout(r,400));
for(let i=0;i<2;i++){await page.evaluate(()=>document.getElementById('dnext').click());await new Promise(r=>setTimeout(r,250))}
const t5=await page.evaluate(()=>({mission:window.__wq.S.mission,xp:window.__wq.S.xp,
 level:window.__wq.S.level,coins:window.__wq.S.coins}));
// danfo drive
await page.evaluate(()=>{window.__wq.player().position.set(17,0,13);window.__wq.toggleCar()});
await page.keyboard.down('KeyW');await new Promise(r=>setTimeout(r,2500));await page.keyboard.up('KeyW');
const t6=await page.evaluate(()=>({inCar:window.__wq.S.inCar,
 danfo:window.__wq.danfo.position.toArray()}));
await page.screenshot({path:root+'/screenshot-gameplay.png'});
await page.setViewport({width:390,height:844,isMobile:true,hasTouch:true});
await new Promise(r=>setTimeout(r,1200));
await page.screenshot({path:root+'/screenshot-mobile.png'});
console.log(JSON.stringify({t1,t2,moved:Math.hypot(t2[0]-t1.pos[0],t2[2]-t1.pos[2]),
 afterTalk:t3,afterParcels:t4,afterDeliver:t5,drive:t6,errors},null,1));
await browser.close();srv.close();
