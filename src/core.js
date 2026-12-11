'use strict';
(function(){
const root=WX?null:window;
const canvas=WX?wx.createCanvas():document.getElementById('game'), ui=WX?wx.createCanvas():document.createElement('canvas'), c=ui.getContext('2d');
const PI=Math.PI, TAU=2*PI, sin=Math.sin,cos=Math.cos,clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),mix=(a,b,t)=>a+(b-a)*t;
const ink='#253d36',white='#fffdf1',gold='#ffcf42',green='#24624b',key='seed.dash.v1';
let W,H,scale,top,safe,ratio,buttons=[],joy=null,actId=null,held=false,keys={},dest=null,mode='',clock=0,tick=0,saveT=0,fx=[],message='',msgT=0,flash=0,ac,beat=0,note=0,dtAvg=.017,active=true;
const worlds=['风车牧场','落日沙原','糖霜雪岭','翡翠雨林','椰风海湾','火山花圃','棉花糖谷','月晶洞穴','星环基地','南瓜夜园','珊瑚王国','云端花城','龙息秘境'];
const palettes=[['#83d8ff','#8ed35b','#6aba4b','#3d9854','#b2e667','#ffe09c'],['#ffbc77','#efba6e','#d69859','#619256','#b8ca6c','#ffe1a1'],['#8abdea','#e6f7ff','#b7deef','#439997','#bcf6e9','#fffce3'],['#59cfc4','#71c264','#47a068','#17766b','#bde75d','#eaca8e'],['#77dfff','#b6e078','#86cc74','#39987c','#c3ee7c','#ffe5a3'],['#f99161','#ba6954','#925054','#753b59','#ffb655','#f5a254'],['#ecaeed','#ffbbca','#ea90b5','#a25093','#fff5ae','#ffe7bb'],['#848ae0','#ac9bdf','#8473bf','#5d56a0','#77f0e6','#dcc7fa'],['#40568c','#8597c2','#687cab','#475581','#a0ecfd','#d4d8f5'],['#685c99','#9b86aa','#74648f','#584173','#ffae48','#e0adb3'],['#4cafce','#65cdbb','#46a9ac','#168d99','#ffaba2','#fce6c0'],['#9bc9ff','#b9e3b4','#91cbac','#5aa5a1','#fff3a6','#fff4c8'],['#fa9471','#d49488','#af6882','#804875','#ffcc50','#ffdb99']];
const crops=['小番茄','蓝莓铃','阳光葵','星星果','皇冠莓','星穹莲'];
const rarity=['普通','稀有','史诗','传说','神话','至尊'];
const rarityMult=[1,3,10,35,120,450];
const hues=['#7bd455','#3fa9ff','#b86bff','#ffb71b','#ff4d8d','#3cf5e0'];
const rarityBg=['#3f7a38','#1f65a8','#6a34a6','#b36a00','#a81d55','#0d8a8a'];
const rarityBag=['#f0b35e','#4ab3ff','#c278ff','#ffd038','#ff4f93','#5ef5eb'];
const rarityWeights=[46,26,15,8,3.8,1.2];
const cfg={speed:7.4,guard:5.4,hold:.62,grow:6,jump:1.25,carry:.92};
const SAFE_Z=4.0, ZONE_LEN=28, WORLD_HALF_W=15.5, FENCE_X=16.2, GATE_HALF_W=7.2, PLAYER_SCALE=.65;
const gateHalfW=w=>[1,4,10].includes(w)?10.2:7.2;
const zoneStart=w=>SAFE_Z+w*ZONE_LEN;
const zoneEnd=w=>zoneStart(w)+ZONE_LEN;
const zoneAt=z=>z<SAFE_Z?0:clamp(Math.floor((z-SAFE_Z)/ZONE_LEN),0,12);
const inHome=()=>P.z<SAFE_Z;
const BASE_SPD=60;
const guardStats=[40,120,320,800,2000,4200,8500,16000,32000,65000,125000,250000,500000];
const recStats=[60,150,400,1000,2500,5000,10000,20000,40000,80000,150000,300000,600000];
const fmtSpd=n=>{
 n=Math.floor(n);
 if(n>=1e6)return Math.floor(n/1e6)+'M';
 if(n>=1e5)return Math.floor(n/1e3)+'K';
 return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');
};
let nextBagId=1;
let S={cash:0,speed:0,spd:0,trainer:0,land:3,bagCap:5,world:0,bags:[],plots:[],field:null,fields:{},seen:{},cleared:{},stars:0,sound:true,delivered:0,train:0};
try{
 const old=WX?wx.getStorageSync(key):localStorage.getItem(key);
 if(old){
  const d=JSON.parse(old);
  Object.assign(S,d);
  if(d.spd===undefined&&d.speed>0)S.spd=d.speed>=50?800000:Math.round(BASE_SPD*(1.25**d.speed)-BASE_SPD);
  if(!Array.isArray(d.bags)){S.bags=d.bag!==null&&d.bag!==undefined?[{w:d.bag,r:0}]:[]}
  delete S.bag;
  S.bagCap=clamp(S.bagCap||5,5,8);
  S.world=clamp(S.world||0,0,12);
  if(!S.fields||typeof S.fields!=='object')S.fields={};
  if(S.field&&typeof S.field.w==='number'&&Array.isArray(S.field.bags)&&!S.fields[S.field.w])S.fields[S.field.w]=S.field;
  for(const k in S.fields){
   const f=S.fields[k];
   if(f&&Array.isArray(f.bags))for(const b of f.bags)nextBagId=Math.max(nextBagId,(b.id||0)+1);
  }
 }
}catch(e){}
function save(){S.field=S.fields[S.world]||null;try{const v=JSON.stringify(S);if(WX)wx.setStorageSync(key,v);else localStorage.setItem(key,v)}catch(e){}}
function resize(){
 const info=WX?(wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync()):{windowWidth:innerWidth,windowHeight:innerHeight,pixelRatio:devicePixelRatio};
 const w=Math.max(1,info.windowWidth),h=Math.max(1,info.windowHeight);ratio=Math.min(2,info.pixelRatio||1,1920/w,1200/h);scale=Math.min(h/600,w/940);W=w/scale;H=h/scale;
 canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);ui.width=canvas.width;ui.height=canvas.height;
 let cap=WX&&wx.getMenuButtonBoundingClientRect?wx.getMenuButtonBoundingClientRect():null;
 let insetTop=0,insetSide=0;
 if(!WX&&typeof getComputedStyle==='function'){
  const cs=getComputedStyle(document.documentElement);
  insetTop=parseFloat(cs.getPropertyValue('--sat'))||0;
  insetSide=Math.max(parseFloat(cs.getPropertyValue('--sal'))||0,parseFloat(cs.getPropertyValue('--sar'))||0);
 }
 top=cap?Math.max(14,(cap.bottom+4)/scale):Math.min(Math.max(16,insetTop/scale+8),H*.18);
 safe=Math.min(Math.max(20,(((info.safeArea&&info.safeArea.left)||0)+insetSide)/scale+8),Math.max(20,(W-740)/2));
}
resize();
const P={x:0,z:S.world>0?zoneStart(S.world)+2.2:-1.2,y:0,vy:0,face:1,step:0,moving:false};
const guards=Array.from({length:13},(_,w)=>({w,x:[.5,-2.5,2.5,0,3,-3][w%6]+2.5,z:zoneStart(w)+23.8,state:'patrol',swing:0,stepT:0,alertT:0}));
const G={get x(){return guards[carrying?carrying.w:S.world].x},set x(v){guards[carrying?carrying.w:S.world].x=v},get z(){return guards[carrying?carrying.w:S.world].z},set z(v){guards[carrying?carrying.w:S.world].z=v}};
let carrying=null,progress=0,stun=0,auto='',guardDelay=0,holdTarget='',walkT=0,shopPage=0;
let beltPos=0,runPhase=0,mountT=1,mountFrom=null,camGoal=null,savedCam=null,trainFxT=0,levelFlash=0;
let selectedBag=0,popups=[],speedPopT=0,speedPillPulse=0,chaseDanger=0,camShake=0,heartbeatT=0;
const D=()=>zoneEnd(S.world);
const sx=(w=S.world)=>[.5,-2.5,2.5,0,3,-3][w%6];
const trainerRate=(lv=S.trainer)=>{
 const t=[12,25,55,120,250,500,1000,2200];
 const base=lv<t.length?t[lv]:Math.round(2200*1.85**(lv-7));
 return Math.round(base*(1+S.stars*.25));
};
const speedStat=()=>Math.floor(BASE_SPD+S.spd+S.stars*40);
const guardStat=(w=S.world)=>guardStats[w];
const recStat=(w=S.world)=>recStats[w];
const moveSpeed=s=>s<=BASE_SPD?cfg.speed*(.38+.62*(s/BASE_SPD)):Math.min(34,cfg.speed+Math.log2(s/BASE_SPD)*1.65);
const speed=()=>moveSpeed(speedStat());
const bagValue=(w,r,mult=1)=>Math.round((2+w*3)*rarityMult[r]*mult);
const refreshCost=minR=>minR===0?0:[0,20,80,300,1000,3500][minR]*(1+S.world);
const landSign={x:-3.5,z:1.5},treadmillPos={x:5.6,z:.4},treadmillSign={x:8.5,z:1.5};
const guardSpeed=(w=S.world)=>Math.min(28,moveSpeed(guardStat(w))*.85);
const recSpeed=recStat;
const trainerPrice=()=>25*(S.trainer+1)**2;
const landPrice=()=>S.land>=6?0:(S.land-2)**2*35;
const need=i=>i*2;
const plot=i=>({x:-6-(i%3)*2.85,z:1.6-Math.floor(i/3)*2.95});
const dist=(x,z)=>Math.hypot(P.x-x,P.z-z);
const income=()=>S.plots.reduce((a,p)=>a+(p&&p.open?p.value:0),0)*(1+Object.keys(S.seen).length*.03+S.stars*.25);
const free=()=>Array.from({length:S.land},(_,i)=>i).find(i=>!S.plots[i]);
const ripe=()=>S.plots.findIndex(p=>p&&!p.open&&p.left<=0);
const num=n=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1000?(n/1000).toFixed(1)+'k':Math.floor(n)+'';
function pickTier(from=0){
 let ws=rarityWeights.slice(from),tot=ws.reduce((a,b)=>a+b,0),r=Math.random()*tot;
 for(let i=0;i<ws.length;i++){r-=ws[i];if(r<=0)return from+i}
 return 5
}
function spawnField(minR=0,w=S.world){
 const z0=zoneStart(w);
 const pts=[
  {x:-4.6,z:z0+14.2},
  {x:4.6,z:z0+14.8},
  {x:0,z:z0+17.5},
  {x:-4.2,z:z0+20.5},
  {x:4.2,z:z0+20.8}
 ];
 let rolls=[];
 for(let i=0;i<5;i++){
  if(minR===0)rolls.push(pickTier(0));
  else if(i===4||(minR<=2&&i===3))rolls.push(pickTier(minR));
  else rolls.push(pickTier(minR>=4?2:Math.max(0,minR-2)));
 }
 rolls.sort((a,b)=>a-b);
 S.fields[w]={w,bags:pts.map((pt,idx)=>({id:nextBagId++,x:pt.x,z:pt.z,w,r:rolls[idx],taken:false}))};
 S.field=S.fields[S.world]||null;
 save();
}
function ensureField(w=S.world){
 const f=S.fields[w];
 if(!f||f.w!==w||!Array.isArray(f.bags)||!f.bags.length||f.bags.every(b=>b.taken))spawnField(0,w);
 return S.fields[w]
}
function fieldBags(w=S.world){return ensureField(w).bags}
function nearBag(){
 const bs=fieldBags(S.world);let best=-1,bd=1.65;
 for(let i=0;i<bs.length;i++){if(bs[i].taken)continue;let d=dist(bs[i].x,bs[i].z);if(d<bd){bd=d;best=i}}
 return best
}
function bestBag(w=S.world){
 const bs=fieldBags(w);let best=-1;
 for(let i=0;i<bs.length;i++){
  if(bs[i].taken)continue;
  if(best<0||bs[i].r>bs[best].r||(bs[i].r===bs[best].r&&dist(bs[i].x,bs[i].z)<dist(bs[best].x,bs[best].z)))best=i;
 }
 return best
}
function seekBag(idx,w=S.world){
 const b=fieldBags(w)[idx];if(!b||b.taken)return;
 let dx=P.x-b.x,dz=P.z-b.z,d=Math.hypot(dx,dz)||1;
 go(b.x+dx/d*.95,Math.min(b.z-.35,b.z+dz/d*.95),'seek:'+idx);
}
function addPopup(text,kind='speed',ox=0,oy=0,vx=0,wx=treadmillPos.x,wz=treadmillPos.z,wy=1.5){
 popups.push({text,kind,ox,oy,vx,wx,wz,wy,life:kind==='level'?1.45:1.05,maxLife:kind==='level'?1.45:1.05});
 if(popups.length>24)popups.shift();
}
function sound(f,t=.10,v=.05,type='sine',end=f*1.08){
 if(!S.sound||!ac||!ac.createOscillator)return;
 try{let o=ac.createOscillator(),a=ac.createGain(),n=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(end,n+t);a.gain.setValueAtTime(.001,n);a.gain.linearRampToValueAtTime(v,n+.013);a.gain.exponentialRampToValueAtTime(.0001,n+t);o.connect(a);a.connect(ac.destination);o.start(n);o.stop(n+t+.02)}catch(e){}
}
function unlock(){try{if(!ac&&S.sound)ac=WX?(wx.createWebAudioContext&&wx.createWebAudioContext()):new(root.AudioContext||root.webkitAudioContext)();if(ac&&ac.state==='suspended')ac.resume()}catch(e){}}
function tell(m,t=2){message=m;msgT=t}
function burst(x,z,col,n=16){for(let i=0;i<n;i++)fx.push({x,z,y:.55,vx:Math.random()*6-3,vz:Math.random()*4-2,vy:Math.random()*5+2,life:.7,col:i%3?col:white})}
function reset(keepZone=false){
 const w=keepZone?S.world:0;
 const spawnZ=w>0?zoneStart(w)-2.2:-1.2;
 Object.assign(P,{x:0,z:spawnZ,y:0,vy:0,moving:false});
 S.world=zoneAt(spawnZ);
 for(const g of guards){g.x=sx(g.w)+2.5;g.z=zoneStart(g.w)+23.8;g.state='patrol';g.alertT=0;g.stepT=0}
 first=true;heading=PI;recenter();carrying=null;auto='';dest=null;stun=progress=0;held=false;joy=actId=null;keys={};mode='';msgT=0;savedCam=camGoal=mountFrom=null;mountT=1;levelFlash=0;popups=[];speedPopT=0;speedPillPulse=0;chaseDanger=0;camShake=0;heartbeatT=0;save()
}
function teleportHome(){
 if(carrying){tell('请先把手中种袋带回安全线');return}
 S.world=0;Object.assign(P,{x:0,z:-1.2,y:0,vy:0,moving:false});
 heading=PI;dest=null;auto='';mode='';recenter();sound(640,.16,.04,'sine',920);tell('已回到安全家园');save()
}
function teleportZone(w){
 if(carrying){tell('请先把手中种袋带回安全线');return}
 w=clamp(w,0,12);S.world=w;ensureField(w);
 Object.assign(P,{x:0,z:w===0?-1.2:zoneStart(w)+2.2,y:0,vy:0,moving:false});
 heading=PI;dest=null;auto='';mode='';recenter();sound(760,.24,.06,'triangle',1180);
 tell('抵达'+worlds[w]+'！守卫速度 '+fmtSpd(guardStat(w)),2.6);save()
}
function go(x,z,a=''){z=clamp(z,-10.2,zoneEnd(12)-1.5);dest={x:confine(x,z),z};auto=a}
function panel(m){
 if(m==='shop'){
  if(carrying||stun>0||mode==='shop')return;
  if(dist(treadmillPos.x,treadmillPos.z)<3.4)mountFrom={x:P.x,z:P.z,ry:heading,keep:dist(treadmillPos.x,treadmillPos.z)>=1.6};
  else{mountFrom={x:treadmillPos.x-1.45,z:treadmillPos.z-.7,ry:Math.atan2(1.45,.7),keep:false};P.x=mountFrom.x;P.z=mountFrom.z}
  mountT=0;trainFxT=0;
  if(!savedCam)savedCam={yaw,pitch,zoom};
  camGoal={yaw:2.25,pitch:.28,zoom:6.2};
  sound(580,.14,.045,'sine',820);
 }else if(mode==='shop'){
  if(mountFrom&&mountFrom.keep){P.x=mountFrom.x;P.z=mountFrom.z}
  else{P.x=treadmillPos.x-1.45;P.z=treadmillPos.z-.7}
  P.y=.05;P.vy=4.2;heading=-.8;mountT=1;
  if(savedCam)camGoal=savedCam;savedCam=null;
 }
 pan=pinch=null;mode=m;dest=null;auto='';held=false;joy=actId=null;keys={};progress=0;msgT=0;save()
}
function jump(){if(mode||stun||P.y>0||P.vy>0)return;P.vy=Math.sqrt(cfg.jump*42);P.y=.01;sound(330,.16,.045,'sine',690)}
function nearPlot(){for(let i=0;i<S.land;i++){let q=plot(i);if(dist(q.x,q.z)<1.55)return i}return -1}
function context(){
 if(carrying)return ['冲回安全线','home'];
 let i=nearPlot(),p=S.plots[i];
 if(S.bags.length&&free()!==undefined&&p&&p.open)return ['去播种','plant',free()];
 if(i>=0&&p&&p.open)return ['长按卖出','sell',i];
 if(i>=0&&p&&!p.open&&p.left<=0)return ['开花','open',i];
 if(i>=0&&!p&&S.bags.length)return ['播种','plant',i];
 if(dist(treadmillSign.x,treadmillSign.z)<2.2)return ['升级跑步机','upTrainer'];
 if(dist(treadmillPos.x,treadmillPos.z)<2.5)return ['跑步训练','train'];
 let bi=nearBag();
 if(bi>=0)return S.bags.length>=S.bagCap?['背包已满','bagfull']:['长按取袋','steal',bi];
 if(S.land<6&&nearPlot()<0&&dist(landSign.x,landSign.z)<2.2)return ['扩建田地','expand'];
 if(P.z<=SAFE_Z+.8&&S.bags.length&&free()!==undefined)return ['去播种','plant',free()];
 if(P.z<=SAFE_Z+1.8&&ripe()>=0)return ['去开花','open',ripe()];
 if(S.bags.length>=S.bagCap&&free()===undefined)return ['去扩建','store'];
 if(S.bags.length&&free()!==undefined)return ['去播种','plant',free()];
 if(ripe()>=0)return ['去开花','open',ripe()];
 if(S.bags.length>=S.bagCap)return ['打开背包','bagfull'];
 return ['找种袋','seek',bestBag()]
}
function planted(i){
 if(!S.bags.length||S.plots[i])return;
 selectedBag=clamp(selectedBag,0,S.bags.length-1);
 const item=S.bags.splice(selectedBag,1)[0];
 selectedBag=clamp(selectedBag,0,Math.max(0,S.bags.length-1));
 S.plots[i]={w:item.w,r:item.r,left:cfg.grow+item.w*.45,open:false};
 burst(plot(i).x,plot(i).z,hues[item.r]);
 tell('种下【'+rarity[item.r]+'·'+crops[item.r]+'】！等花苞成熟');
 sound(520,.22,.07,'sine',870);save()
}
function blossom(i){
 let p=S.plots[i];if(!p||p.open||p.left>0)return;
 let m=Math.random();p.k=p.r!==undefined?p.r:0;p.mult=m<.015?10:m<.10?3:1;
 p.open=true;p.value=bagValue(p.w,p.k,p.mult);S.seen[p.w+'-'+p.k]=true;S.cleared[p.w]=true;
 const q=plot(i);
 burst(q.x,q.z,hues[p.k],36);sound(490,.44,.07,'triangle',1320);
 addPopup('+'+num(p.value)+'/秒','coin',0,-10,0,q.x,q.z,1.5);
 tell((p.mult===10?'彩虹 ':p.mult===3?'金色 ':'')+rarity[p.k]+' · '+crops[p.k]+'   +'+num(p.value)+' 金币/秒',3.2);
 if(p.w===12)panel('win');save()
}
function upgradeLand(){
 if(S.land>=6){tell('田地已扩建至 6 块！');return false}
 let price=landPrice();
 if(S.cash>=price){
  S.cash-=price;S.land++;
  let q=plot(S.land-1);
  burst(q.x,q.z,'#96ef32',28);
  addPopup('田地 +1!','level',0,-20,0,q.x,q.z,1.3);
  sound(720,.2,.06,'sine',1100);
  tell('扩建成功！田地增至 '+S.land+'/6 块');
  save();return true
 }
 tell('金币不足，扩建还差 '+num(Math.ceil(price-S.cash))+' 金币');return false
}
function upgradeTrainer(){
 let cost=trainerPrice();
 if(S.cash>=cost){
  S.cash-=cost;S.trainer++;
  burst(treadmillPos.x,treadmillPos.z,'#96ef32',24);
  addPopup('跑步机 Lv.'+(S.trainer+1)+'!','level',0,-24,0,treadmillSign.x,treadmillSign.z,1.6);
  sound(720,.2,.06,'sine',1120);
  tell('跑步机升级至 Lv.'+(S.trainer+1)+'！(+'+fmtSpd(trainerRate())+' 速度/秒)');
  save();return true
 }
 tell('金币不足，升级还差 '+num(Math.ceil(cost-S.cash))+' 金币');return false
}
function action(){
 if(mode||stun>0)return;let [label,a,i]=context();
 if(a==='home')go(0,zoneStart(carrying?carrying.w:0)-1.8,'home');
 if(a==='seek'){seekBag(i>=0?i:bestBag());if(Math.cos(yaw)<.35)recenter()}
 if(a==='store'||a==='train')panel('shop');
 if(a==='expand')upgradeLand();
 if(a==='upTrainer')upgradeTrainer();
 if(a==='bagfull'){panel('bag');tell('背包已满，先播种、出售或扩建背包')}
 if(a==='plant'||a==='open'){let q=plot(i);if(nearPlot()===i)(a==='plant'?planted:blossom)(i);else go(q.x+1.25,q.z-.26,a+':'+i)}
 if(a==='steal'||a==='sell'){held=true;holdTarget=a+':'+i;progress=0}
}
function take(idx){
 const w=S.world,b=fieldBags(w)[idx];if(!b||b.taken)return;
 b.taken=true;carrying={w,r:b.r,id:b.id};held=false;progress=0;dest=null;auto='';guardDelay=.52;chaseDanger=.35;
 const g=guards[w];g.state='alert';g.alertT=.52;g.stepT=0;
 burst(P.x,P.z,rarityBag[b.r]);burst(g.x,g.z,'#ff3b2f',24);
 tell('警报！'+realms[w][0]+'挥舞武器追来了！快跑过安全线！',2.2);
 sound(540,.14,.07,'sawtooth',880);sound(260,.28,.07,'square',160);save()
}
function train(dt){
 S.spd+=trainerRate()*dt;
 S.train+=dt*(1+S.trainer*.75)*(1+S.stars*.15)/(3.8+S.speed*.24);
 if(S.train>=1){S.train-=1;S.speed++;levelFlash=1;burst(treadmillPos.x,treadmillPos.z,gold,24);addPopup('★ 速度 '+fmtSpd(speedStat())+'!','level',0,-48,0,treadmillPos.x,treadmillPos.z,1.9);tell('速度突破！当前速度 '+fmtSpd(speedStat()),2.2);sound(650,.22,.05,'sine',1100);save()}
}
function mud(w=S.world){
 const z0=zoneStart(w),arr=[],cnt=Math.min(4,2+Math.floor(w/4));
 for(let i=0;i<cnt;i++){
  let z=z0+5.0+i*2.15,x=sin(w*3.1+i*2.4)*9.2;
  if(Math.abs(x)<2.2&&z<z0+6.0)x=x<0?-3.5:3.5;
  arr.push({x:clamp(x,-11.5,11.5),z});
 }
 return arr
}
function obstacles(w=S.world){
 const z0=zoneStart(w),cnt=Math.min(8,6+Math.floor(w/4)),arr=[],muds=mud(w);
 const offsets=[-9.5,8.2,-4.4,4.8,-10.8,9.8,-6.2,6.5];
 for(let i=0;i<cnt;i++){
  let z=z0+4.2+i*1.15;
  if(i>=cnt-2)z=z0+14.5+(i-(cnt-2))*4.2;
  let raw=offsets[(i+w)%offsets.length];
  let x=clamp(raw,-13.2,13.2);
  if(i>=cnt-2)x=(i%2?1:-1)*(8.8+((w+i)%3)*1.3);
  const bad=(cx,cz)=>(Math.abs(cx)<3.2&&cz<z0+5.5)||muds.some(m=>Math.hypot(cx-m.x,cz-m.z)<2.7)||arr.some(o=>Math.hypot(cx-o.x,cz-o.z)<2.6);
  if(bad(x,z))x=-x;
  if(bad(x,z))continue;
  arr.push({x,z,hw:1.05,hd:.68,h:.85});
 }
 return arr
}
function activeObstacles(z){
 const w=zoneAt(z);let arr=obstacles(w);
 if(w>0&&z-zoneStart(w)<3)arr=arr.concat(obstacles(w-1));
 if(w<12&&zoneEnd(w)-z<3)arr=arr.concat(obstacles(w+1));
 return arr
}
function update(dt){
 tick++;clock+=dt;if(!mode||mode==='shop'){if(keys.q||keys.r){yaw+=((keys.r?1:0)-(keys.q?1:0))*dt*2.2;camGoal=null}}msgT-=dt;flash=Math.max(0,flash-dt*3);levelFlash=Math.max(0,levelFlash-dt*1.8);speedPillPulse=Math.max(0,speedPillPulse-dt*4);
 if(mode&&!['shop','atlas','map','bag','refresh'].includes(mode))return;
 S.cash+=income()*dt;
 for(const p of S.plots)if(p&&!p.open)p.left=Math.max(0,p.left-dt);
 saveT+=dt;if(saveT>2){saveT=0;save()}
 if(!mode&&S.sound&&ac){
  if(carrying){
   beat-=dt;
   if(beat<=0){
    beat=Math.max(.095,.145-chaseDanger*.045);
    let n=[0,3,7,10,12,10,7,3][note%8];
    sound(220*2**(n/12),.14,.022,'sawtooth',215*2**(n/12));
    if(note%2===0)sound(110,.18,.032,'triangle',98);
    note++;
   }
   heartbeatT-=dt;
   if(heartbeatT<=0){
    heartbeatT=Math.max(.26,.54-chaseDanger*.26);
    sound(78,.09,.055+chaseDanger*.03,'sine',40);
   }
  }else{
   beat-=dt;
   if(beat<=0){beat=.255;let n=[0,4,7,12,9,7,4,7,2,5,9,12,11,7,4,2][note%16];sound(261.63*2**(n/12),.32,.016,'sine',261.63*2**(n/12));if(note%4===0)sound(note%16<8?130.8:98,.55,.025,'triangle',note%16<8?130.8:98);note++}
  }
 }
 if(mode==='shop'){
  mountT=Math.min(1,mountT+dt/.3);train(dt);
  beltPos=(beltPos+dt*(2.3+S.trainer*.35+S.speed*.05))%2.16;
  runPhase+=dt*(15.5+Math.min(8,S.speed*.25+S.trainer*.7));
  trainFxT-=dt;
  if(mountT>=.85&&trainFxT<=0){
   trainFxT=.11;
   fx.push({x:treadmillPos.x-.15+(Math.random()-.5)*.45,z:treadmillPos.z-.35+(Math.random()-.5)*.2,y:.38,vx:-.85+(Math.random()-.5)*.6,vz:-2.2+(Math.random()-.5)*.6,vy:1.1+Math.random()*.9,life:.36,col:'#fff0b3'})
  }
  speedPopT-=dt;
  if(mountT>=.85&&speedPopT<=0){
   speedPopT=.36;speedPillPulse=1;
   addPopup('+'+fmtSpd(trainerRate())+'/秒','speed',(Math.random()-.5)*150,(Math.random()-.5)*65-20,(Math.random()-.5)*26);
  }
  for(let f of fx){f.x+=dt*f.vx;f.z+=dt*f.vz;f.y+=dt*f.vy;f.vy-=14*dt;f.life-=dt}fx=fx.filter(f=>f.life>0&&f.y>0);
  for(let u of popups)u.life-=dt;popups=popups.filter(u=>u.life>0);
  return
 }
 if(mode)return;
 if(stun>0){stun=Math.max(0,stun-dt);P.z-=dt*5;if(!stun)panel('lost');return}
 let x=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+(joy?joy.dx:0);
 let z=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)+(joy?joy.dz:0);
 let right=x;x=right*cos(yaw)+z*sin(yaw);z=z*cos(yaw)-right*sin(yaw);
 if(Math.hypot(x,z)>.08){dest=null;auto=''}
 else if(dest){
  x=dest.x-P.x;z=dest.z-P.z;let n=Math.hypot(x,z);
  if(n<.22){let a=auto.split(':');dest=null;auto='';x=z=0;if(a[0]==='plant')planted(+a[1]);if(a[0]==='open')blossom(+a[1]);if(a[0]==='train')panel('shop')}
  else{
   x/=n;z/=n;const ux=x,uz=z;
   // Guide auto-pathfinding cleanly through the central archway when crossing a zone border fence.
   for(let w=1;w<13;w++){
    const zb=zoneStart(w),gw=gateHalfW(w);
    if((P.z-zb)*(dest.z-zb)<0&&Math.abs(P.x)>gw-.9){
     const pull=(P.x>0?-1:1)*1.45;x+=pull;break
    }
   }
   for(const o of activeObstacles(P.z)){
    let dx=o.x-P.x,dz=o.z-P.z,proj=dx*ux+dz*uz;
    if(proj>0&&proj<2.5){
     let perp=dx*-uz+dz*ux,clr=Math.max(o.hw,o.hd)+.68;
     if(Math.abs(perp)<clr){let side=perp>=0?-1:1,push=(clr-Math.abs(perp))/clr*1.5;x+=-uz*side*push;z+=ux*side*push}
    }
   }
   let sn=Math.hypot(x,z)||1;x/=sn;z/=sn;
  }
 }
 const obs=activeObstacles(P.z),muds=mud(S.world);
 let n=Math.hypot(x,z),k=speed()*(carrying?cfg.carry:1)*dt/Math.max(1,n);
 let muddy=!inHome()&&muds.some(o=>Math.hypot((P.x-o.x)/1.65,(P.z-o.z)/.95)<1)&&P.y<.08;
 if(muddy)k*=.38;if(dest)k=Math.min(k,dist(dest.x,dest.z));
 const prevZ=P.z;
 P.z=clamp(P.z+z*k,-10.5,zoneEnd(12)-1.5);P.x=confine(P.x+x*k,P.z);P.moving=n>.05;
 // Divider fences between adjacent zones have a biome-specific central gate (|X| <= gateHalfW(w)).
 if(P.y<.9){
  for(let w=1;w<13;w++){
   const zb=zoneStart(w),gw=gateHalfW(w);
   if(Math.abs(P.z-zb)<.52&&Math.abs(P.x)>gw-.32){
    P.z=prevZ<=zb?zb-.52:zb+.52;
   }
  }
 }
 const pr=.32;
 for(const o of obs){
  if(P.y>=o.h-.1)continue;
  let dx=P.x-o.x,dz=P.z-o.z,ox=o.hw+pr-Math.abs(dx),oz=o.hd+pr-Math.abs(dz);
  if(ox>0&&oz>0){
   if(ox<oz)P.x=confine(o.x+(dx>=0?1:-1)*(o.hw+pr),P.z);
   else{P.z=clamp(o.z+(dz>=0?1:-1)*(o.hd+pr),-10.5,zoneEnd(12)-1.5);if(dest)P.x=confine(P.x+(dx>=0?1:-1)*Math.min(.28,k*1.3),P.z)}
  }
 }
 const nz=zoneAt(P.z);
 if(nz!==S.world){
  S.world=nz;ensureField(nz);
  if(!carrying&&!inHome()){
   if(speedStat()<recStat(nz))tell('进入【'+worlds[nz]+'】！速度偏慢 ('+fmtSpd(speedStat())+'/'+fmtSpd(recStat(nz))+')',2.2);
   else tell('进入【'+worlds[nz]+'】！',1.8);
  }
 }
 if(P.moving){const target=Math.atan2(x,-z);heading+=Math.atan2(sin(target-heading),cos(target-heading))*(1-Math.exp(-dt*17));P.step+=dt*(13+S.speed*.22);if(Math.abs(x)>.04)P.face=x<0?-1:1;walkT-=dt;if(walkT<=0&&P.y===0){walkT=.14;burst(P.x,P.z,'#ffefb7',1)}}
 P.vy-=21*dt;P.y=Math.max(0,P.y+P.vy*dt);if(!P.y)P.vy=0;
 if(held){let [,a,i]=context();if(holdTarget===a+':'+i){progress+=dt/(a==='sell'?1.15:cfg.hold);if(progress>=1){
  if(a==='steal')take(+i);else if(a==='sell'){let price=S.plots[i].value*12;S.cash+=price;S.plots[i]=null;tell('已卖出  +'+num(price)+' 金币');held=false;progress=0;sound(740);save()}
 }}else{held=false;progress=0}}
 if(!held)progress=0;
 // Update patrolling/returning guards in nearby zones.
 const gMin=Math.max(0,S.world-1),gMax=Math.min(12,S.world+2);
 for(let w=gMin;w<=gMax;w++){
  if(carrying&&carrying.w===w)continue;
  const g=guards[w],px=sx(w)+sin(clock*.85+w*1.7)*5.2,pz=zoneStart(w)+23.5+cos(clock*.7+w)*1.1;
  if(g.state==='return'){
   let dx=px-g.x,dz=pz-g.z,d=Math.hypot(dx,dz);
   if(d<.4){g.x=px;g.z=pz;g.state='patrol'}
   else{let v=guardSpeed(w)*.8*dt;g.x+=dx/d*Math.min(v,d);g.z+=dz/d*Math.min(v,d)}
  }else{g.state='patrol';g.x=px;g.z=pz}
 }
 if(carrying){
  const cw=carrying.w,g=guards[cw],safeLine=zoneStart(cw);
  guardDelay-=dt;
  if(P.z<=safeLine){
   let got=carrying;carrying=null;g.state='return';chaseDanger=0;camShake=0;
   S.bags.push({w:got.w,r:got.r});selectedBag=S.bags.length-1;S.delivered++;dest=null;auto='';
   burst(P.x,P.z,hues[got.r],36);sound(392,.32,.09,'triangle',1047);
   tell('惊险脱逃！收入背包：【'+rarity[got.r]+'·'+crops[got.r]+'】('+S.bags.length+'/'+S.bagCap+')');
   if(fieldBags(cw).every(b=>b.taken))spawnField(0,cw);
   save()
  }else{
   let dx=P.x-g.x,dz=P.z-g.z,distG=Math.hypot(dx,dz)||.001;
   if(guardDelay>0){
    g.state='alert';g.alertT=guardDelay;chaseDanger=.35;camShake=.04;
   }else{
    g.state='chase';
    let ux=dx/distG,uz=dz/distG,vx=ux,vz=uz,v=guardSpeed(cw)*dt;
    for(const o of activeObstacles(g.z)){
     let ox=o.x-g.x,oz=o.z-g.z,proj=ox*ux+oz*uz;
     if(proj>0&&proj<2.4){
      let perp=ox*-uz+oz*ux,clr=Math.max(o.hw,o.hd)+.78;
      if(Math.abs(perp)<clr){let side=perp>=0?-1:1,push=(clr-Math.abs(perp))/clr*1.2;vx+=-uz*side*push;vz+=ux*side*push}
     }
    }
    let vn=Math.hypot(vx,vz)||1;
    g.z+=vz*v/vn;g.x=confine(g.x+vx*v/vn,g.z);
    distG=Math.hypot(P.x-g.x,P.z-g.z);
    chaseDanger=clamp(1-(distG-1.2)/16,.18,1);
    camShake=chaseDanger>.28?(chaseDanger-.28)*.24:0;
    g.stepT-=dt;
    if(g.stepT<=0){
     g.stepT=Math.max(.12,.23-chaseDanger*.09);
     burst(g.x,g.z,chaseDanger>.6?'#ff5e3a':'#d99c62',3);
    }
    if(distG<1.25&&P.y<.85){
     let lostBag=carrying;carrying=null;g.state='return';chaseDanger=0;camShake=0;
     let fb=fieldBags(lostBag.w).find(x=>x.id===lostBag.id);if(fb)fb.taken=false;
     stun=.46;flash=1;burst(P.x,P.z,'#ff5138',32);sound(220,.44,.09,'triangle',52);held=false;dest=null;
    }
   }
  }
 }else{chaseDanger=0;camShake=0}
 for(let f of fx){f.x+=dt*f.vx;f.z+=dt*f.vz;f.y+=dt*f.vy;f.vy-=14*dt;f.life-=dt}fx=fx.filter(f=>f.life>0&&f.y>0);
 for(let u of popups)u.life-=dt;popups=popups.filter(u=>u.life>0);
}
function path(fill,stroke,lw){if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=lw||2;c.strokeStyle=stroke;c.stroke()}}
function poly(a,f,s,l){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();path(f,s,l)}
function line(a,s,l=3){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);path(null,s,l)}
function box(x,y,w,h,r,f,s,l){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();path(f,s,l)}
function oval(x,y,w,h,f,s,l){c.beginPath();c.save();c.translate(x,y);c.scale(Math.abs(w),Math.abs(h));c.arc(0,0,1,0,TAU);c.restore();path(f,s,l)}
function dot(x,y,r,f,s,l){oval(x,y,r,r,f,s,l)}
function at(x,y,k,fn,rot=0){c.save();c.translate(x,y);c.scale(k,k);if(rot)c.rotate(rot);fn();c.restore()}
function text(t,x,y,size=20,color=ink,border=null,align='center'){c.font='bold '+size+'px "PingFang SC","Microsoft YaHei",sans-serif';c.textAlign=align;c.textBaseline='middle';if(border){c.strokeStyle=border;c.lineWidth=size*.21;c.strokeText(String(t),x,y)}c.fillStyle=color;c.fillText(String(t),x,y)}
function grad(y,h,a,b){let g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function star(x,y,r,col,n=5){let a=[];for(let i=0;i<2*n;i++){let t=PI*i/n-PI/2,l=i%2?r*.5:r;a.push(x+cos(t)*l,y+sin(t)*l)}poly(a,col)}
function leaf(x,y,k,a,col='#70bd39'){at(x,y,k,()=>{c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-22,-9,-8,-29);c.quadraticCurveTo(10,-22,0,0);path(col,'#267347',2);line([0,0,-6,-18],'#c6e974',1.8)},a)}
function coin(x,y,k=1){at(x,y,k,()=>{dot(0,2,16,'#ca7528','#713f23',2);dot(0,-1,15,'#ffdc47','#fff5ab',2);dot(0,-1,10,'#f3a223');star(0,-1,9,'#fff693')})}
function sprout(x,y,k=1){at(x,y,k,()=>{leaf(0,0,.93,-.63);leaf(0,0,1.02,1.15,'#95d539');line([0,0,0,6],'#27733b',3)})}
function plant(p){
 let col=p.mult===10||p.k===5?hues[Math.floor(clock*3)%6]:p.mult===3?'#ffc533':(hues[p.k]||hues[0]);
 if(p.k>=4)dot(0,-30,22,'#fff3a844');
 line([0,12,0,-18],'#397e3e',5);
 leaf(-1,2,.7,-.75,'#58b834');leaf(1,0,.7,.85,'#9adc35');
 if(p.k>=2)for(let i=0;i<8;i++){let a=i*PI/4;dot(cos(a)*12,-28+sin(a)*12,7,col,'#253d36',1.5)}
 dot(0,-28,12,col,'#253d36',2);dot(-3,-31,3.5,white);
}
function sack(x,y,k,col='#ed9e39',hi='#ffd673'){at(x,y,k,()=>{
 poly([-8,-37,-17,-53,-7,-51,0,-57,10,-51,18,-54,10,-37],hi,'#713d2d',3);
 c.beginPath();c.moveTo(-9,-38);c.bezierCurveTo(-43,0,-22,2,0,1);c.bezierCurveTo(30,2,34,-10,10,-38);c.closePath();path(col,'#713d2d',3);
 oval(-3,-18,19,15,hi);box(-13,-41,26,7,3,'#ec5433','#873d26',2);sprout(0,-12,.59);
})}
