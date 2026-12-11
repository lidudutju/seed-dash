const assert=require('node:assert/strict');
let cb,t=1,draws=0,errors=0,writes=0,handlers={},db={},view={windowWidth:1068,windowHeight:600,pixelRatio:2,safeArea:{left:0}};
const orig=console.error;console.error=(...v)=>{errors++;orig(...v)};
const ctx=new Proxy({createLinearGradient(){return {addColorStop(){}}}},{get:(o,k)=>o[k]||(()=>{draws++})});
const gpu=new Proxy({bufferSubData(target,offset,data){assert(data.every(Number.isFinite),"invalid terrain buffer")},getShaderParameter:()=>true,getProgramParameter:()=>true,drawArrays(){draws++}},{
 get:(o,k)=>o[k]||(String(k).toUpperCase()===k?1:()=>({}))
});
global.wx={getSystemInfoSync:()=>view,getMenuButtonBoundingClientRect:()=>({bottom:40}),createCanvas:()=>({getContext:k=>k==='webgl'?gpu:ctx}),getStorageSync:k=>db[k],setStorageSync:(k,v)=>{writes++;db[k]=v},onTouchStart:f=>handlers.down=f,onTouchMove:f=>handlers.move=f,onTouchEnd:f=>handlers.up=f,onHide:f=>handlers.hide=f,onShow:f=>handlers.show=f};
global.requestAnimationFrame=f=>cb=f;
let game=require('./game.js'),state=()=>game.getState();
function wait(ms){for(let i=0;i<ms;i+=33){let f=cb;cb=null;t+=33;f(t);assert(cb,'render stopped');assert(game.runSelfTests().finite,'non-finite camera or player')}}
function touch(k,x,y,id=1){handlers[k]({changedTouches:[{identifier:id,clientX:x,clientY:y}]})}
function tap(x=964,y=496,ms=40){touch('down',x,y);wait(ms);touch('up',x,y);wait(70)}
wait(100);
assert.equal(state().speed,60);assert(Number.isInteger(state().speed));assert.equal(state().guardSpeed,40);
// Camera orbit, pitch, simultaneous joystick, pinch zoom, recenter
touch('down',740,290);touch('move',478,310);wait(60);
assert(Math.abs(state().camera.yaw-1.572)<.01);assert(state().camera.pitch>.42);
touch('down',122,448,2);wait(260);assert(state().players['player-1'].x>.6);
touch('up',122,448,2);touch('down',631,306,3);touch('move',740,312,3);wait(100);assert(state().camera.zoom<10);
touch('up',740,312,3);touch('up',478,310);tap(73,235);assert.equal(state().camera.yaw,0);
// Walk forward, steal seed bag, verify chase tension, escape past safe line, plant, harvest
wait(100);touch('down',122,481);touch('move',122,425);wait(200);touch('up',122,425);assert(state().players['player-1'].z>-1.2);
tap();wait(3600);assert.equal(state().action,'长按取袋');tap(964,496,740);assert(state().carrying);assert(state().chaseDanger>0,'chase danger active');
tap();wait(3800);assert.equal(state().bag,0);tap();wait(7000);tap();wait(1500);assert(state().income>0);assert(state().cash>0);
// Background pause & save/reload
handlers.hide();let prev=state().cash;wait(1000);assert.equal(state().cash,prev);handlers.show();wait(100);
delete require.cache[require.resolve('./game.js')];game=require('./game.js');wait(150);assert(state().income>0&&state().cash>=prev);
// Loss & retry
tap();wait(3600);tap(964,496,730);wait(5200);assert.equal(state().phase,'lost');tap(384,384);assert.equal(state().phase,'playing');
// Walk to treadmill & train
touch('down',122,489);touch('move',170,480);wait(750);touch('up',170,480);
tap(88,177);assert.equal(state().phase,'shop');wait(1200);assert(state().popups>0,'speed popups active');wait(6900);assert(state().level>=2);assert(state().speed>=150,'big speed grew past 150');tap(799,551);assert.equal(state().phase,'playing');
// Refresh & Map modals
assert.equal(state().fieldBags.length,5);assert(state().obstacles>=4,'obstacles spawned');assert.equal(state().guardSpeed,40,'guard speed exposed');
tap(984,239);assert.equal(state().phase,'refresh');tap(298,369);tap(869,105);assert.equal(state().phase,'playing');
tap(984,127);assert.equal(state().phase,'map');tap(447,237);wait(100);assert.equal(state().world,1);

// Stitched continuous walking across zones + direct Farm & Treadmill signboard upgrades
{
 const rich=JSON.parse(db['seed.dash.v1']);
 Object.assign(rich,{world:0,plots:[],bags:[],bagCap:5,field:null,fields:{},cash:5000,speed:0,spd:0,trainer:0,land:3});
 db['seed.dash.v1']=JSON.stringify(rich);delete require.cache[require.resolve('./game.js')];game=require('./game.js');wait(120);
 // Walk forward continuously through Zone 0 archway into Zone 1 and Zone 2 without opening map!
 touch('down',122,489);touch('move',122,425);
 wait(5000);
 assert.equal(state().world,1,'seamlessly walked into zone 1');
 assert.equal(state().tooSlow,true,'too slow warning active in zone 1');
 wait(4000);
 assert.equal(state().world,2,'seamlessly walked into zone 2');
 touch('up',122,425);
 // Return Home via right-side Home button & test Farm + Treadmill signboard upgrades + Supreme bag
 tap(984,295);assert.equal(state().inHome,true,'returned home');
 // Walk to Farm signboard (x:-3.5, z:1.5)
 touch('down',122,489);touch('move',82,458);wait(600);touch('up',82,458);
 assert.equal(state().action,'扩建田地');tap();assert.equal(state().land,4,'direct farm sign upgrade');
 // Walk to Treadmill signboard (x:8.5, z:1.5)
 touch('down',122,489);touch('move',182,489);wait(1650);touch('up',182,489);
 assert.equal(state().action,'升级跑步机');tap();assert.equal(state().trainer,1,'direct treadmill sign upgrade');
 // Refresh supreme bag, steal & plant
 tap(984,239);assert.equal(state().phase,'refresh');tap(770,437);
 assert(state().fieldBags.some(b=>b.r===5),'supreme bag refreshed');
 tap(534,504);assert.equal(state().phase,'playing');
 wait(3600);assert.equal(state().action,'长按取袋');tap(964,496,740);assert(state().carrying);tap();wait(3800);
 assert.equal(state().bags.length,1);assert.equal(state().bags[0].r,5);
 tap(984,239);tap(534,504);wait(3600);assert.equal(state().action,'长按取袋');tap(964,496,740);assert(state().carrying);tap();wait(3800);
 assert.equal(state().bags.length,2);
 tap(492,517);assert.equal(state().phase,'bag');
 tap(267,475);assert(state().bags[0].r>=state().bags[1].r);
 tap(801,475);assert.equal(state().bagCap,6);
 tap(445,475);wait(2500);wait(7000);tap();wait(1500);assert(state().income>=900,'high rarity huge income');
}

// All 13 zones seeded steal, escape, plant, blossom, win, rebirth
const allCleared=Object.fromEntries(Array.from({length:13},(_,k)=>[k,true]));
for(let index=0;index<13;index++){
 const start=JSON.parse(db['seed.dash.v1']);
 Object.assign(start,{world:index,plots:[],bags:[],bagCap:5,field:null,fields:{},speed:62,spd:800000,train:0,cleared:allCleared,cash:0});
 db['seed.dash.v1']=JSON.stringify(start);delete require.cache[require.resolve('./game.js')];game=require('./game.js');wait(120);
 assert.equal(state().world,index,'loaded in zone '+index);
 tap();wait(3200);assert.equal(state().action,'长按取袋','approach '+index);tap(964,496,705);assert(state().carrying);tap();wait(3600);assert.equal(state().bag,index,'return '+index);
 tap(492,517);tap(445,475);wait(2800);wait(13000);tap();wait(700);assert(state().income>0,'income '+index);
 if(index===12){assert.equal(state().phase,'won');tap(684,384);assert.equal(state().world,0);assert.equal(JSON.parse(db['seed.dash.v1']).stars,1)}
}
assert(writes>4&&draws>1000);assert.equal(errors,0);console.log('PASS: stitched biomes, larger map/smaller hero, farm & treadmill signboards, chase tension, orbit/pitch/pinch, 13 seeded stage checks, win, rebirth');
