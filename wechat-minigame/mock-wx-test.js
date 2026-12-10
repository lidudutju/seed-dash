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
touch('down',740,290);touch('move',478,310);wait(60);
assert(Math.abs(state().camera.yaw-1.572)<.01);assert(state().camera.pitch>.32);
touch('down',122,448,2);wait(260);assert(state().players['player-1'].x>.6);
touch('up',122,448,2);touch('down',631,306,3);touch('move',740,312,3);wait(100);assert(state().camera.zoom<6);
touch('up',740,312,3);touch('up',478,310);tap(68,235);assert(state().camera.yaw===0);
wait(100);touch('down',122,481);touch('move',122,425);wait(200);touch('up',122,425);assert(state().players['player-1'].z>0);
tap();wait(2450);assert.equal(state().action,'长按取袋');tap(964,496,740);assert(state().carrying);tap();wait(2600);assert.equal(state().bag,0);tap();wait(7000);tap();wait(1500);assert(state().income>0);assert(state().cash>0);
handlers.hide();let prev=state().cash;wait(1000);assert.equal(state().cash,prev);handlers.show();wait(100);
delete require.cache[require.resolve('./game.js')];game=require('./game.js');wait(150);assert(state().income>0&&state().cash>=prev);
tap();wait(2600);tap(964,496,730);wait(3500);assert.equal(state().phase,'lost');tap(386,380);assert.equal(state().phase,'playing');
touch('down',122,489);touch('move',170,480);wait(520);touch('up',170,480);assert.equal(state().action,'跑步训练');
tap(964,496,40);assert.equal(state().phase,'shop');wait(1200);assert(state().popups>0,'speed popups active');wait(6900);assert(state().level>=2);tap(799,551);assert.equal(state().phase,'playing');
tap(75,175);assert.equal(state().phase,'shop');tap(799,551);assert.equal(state().phase,'playing');
assert.equal(state().fieldBags.length,5);assert(state().obstacles>=4,'obstacles spawned');assert(state().guardSpeed>4,'guard speed exposed');
tap(980,238);assert.equal(state().phase,'refresh');tap(298,369);tap(869,105);assert.equal(state().phase,'playing');
tap(980,126);assert.equal(state().phase,'map');tap(457,447-254);wait(100);assert.equal(state().world,1);

{
 const rich=JSON.parse(db['seed.dash.v1']);
 Object.assign(rich,{world:0,plots:[],bags:[],bagCap:5,field:null,cash:5000});
 db['seed.dash.v1']=JSON.stringify(rich);delete require.cache[require.resolve('./game.js')];game=require('./game.js');wait(120);
 tap(980,238);assert.equal(state().phase,'refresh');tap(770,437);
 assert(state().fieldBags.some(b=>b.r===5),'supreme bag refreshed');
 tap(534,504);assert.equal(state().phase,'playing');
 wait(2600);assert.equal(state().action,'长按取袋');tap(964,496,740);assert(state().carrying);tap();wait(2800);
 assert.equal(state().bags.length,1);assert.equal(state().bags[0].r,5);
 tap(980,238);tap(534,504);wait(2600);assert.equal(state().action,'长按取袋');tap(964,496,740);assert(state().carrying);tap();wait(2800);
 assert.equal(state().bags.length,2);
 tap(488,517);assert.equal(state().phase,'bag');
 tap(267,475);assert(state().bags[0].r>=state().bags[1].r);
 tap(800,475);assert.equal(state().bagCap,6);
 tap(445,475);wait(2000);wait(7000);tap();wait(1500);assert(state().income>=900,'high rarity huge income');
 touch('down',122,489);touch('move',138,533);wait(160);touch('up',138,533);
 assert.equal(state().action,'扩建田地');tap();assert.equal(state().land,4,'direct farm sign upgrade');
 touch('down',122,489);touch('move',165,460);wait(1150);touch('up',165,460);
 assert.equal(state().action,'前往下园');tap();assert.equal(state().world,1,'direct portal sign travel');
}

for(let index=0;index<13;index++){
 const start=JSON.parse(db['seed.dash.v1']);
 Object.assign(start,{world:index,plots:[],bags:[],bagCap:5,field:null,speed:62,train:0,cleared:{},cash:0});
 db['seed.dash.v1']=JSON.stringify(start);delete require.cache[require.resolve('./game.js')];game=require('./game.js');wait(120);
 tap();wait(2600);assert.equal(state().action,'长按取袋','approach '+index);tap(964,496,705);assert(state().carrying);tap();wait(3200);assert.equal(state().bag,index,'return '+index);
 tap();wait(13000);tap();wait(700);assert(state().income>0,'income '+index);
 if(index===12){assert.equal(state().phase,'won');tap(657,380);assert.equal(state().world,0);assert.equal(JSON.parse(db['seed.dash.v1']).stars,1)}
}
assert(writes>4&&draws>1000);assert.equal(errors,0);console.log('PASS: orbit, pitch, pinch, simultaneous joystick, recenter, touch, chase, harvest, save/reload, background, loss/retry, training, unlock; finite geometry and camera, 13 seeded stage checks, win, rebirth');
