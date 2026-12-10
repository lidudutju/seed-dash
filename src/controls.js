function label(t,x,y,col=green){let w=t.length*15+26;box(x-w/2,y-15,w,30,14,col,white,2);text(t,x,y,15,white)}
function button(x,y,w,h,t,fn,col=white,size=20,fg=ink){
 box(x,y+4,w,h,Math.min(20,h*.38),'#275345a8',ink,2.5);box(x,y,w,h,Math.min(20,h*.38),col,ink,2.6);
 if(t)text(t,x+w/2,y+h/2+1,size,fg);buttons.push({x,y,w,h,fn})
}
function hit(x,y,w,h,fn){buttons.push({x,y,w,h,fn})}
function icon(x,y,kind){at(x,y,1,()=>{
 if(kind==='sound'){poly([-13,-5,-7,-5,1,-12,1,12,-7,5,-13,5],ink);if(S.sound){c.beginPath();c.arc(1,0,11,-1,1);path(null,ink,3)}else line([6,-5,14,5,10,0,6,5,14,-5],ink,2)}
 if(kind==='pause'){for(let j of [-1,1])box(j*6-3,-11,6,22,2,ink)}
 if(kind==='map'){poly([-15,-10,-5,-14,6,-10,15,-14,15,10,5,14,-5,10,-15,14],'#91d96c',ink,2);line([-5,-13,-5,9,5,13,5,-10],ink,2);dot(5,-5,5,'#ff7044',ink,2)}
 if(kind==='shoe'||kind==='shoeRed'){poly([-13,3,-5,-10,3,-6,7,0,15,3,15,9,-14,9],kind==='shoeRed'?'#ff4646':'#ff9854',ink,2);line([-12,5,13,5],white,3);line([-14,-5,-9,-5],white,2)}
 if(kind==='refresh'){c.beginPath();c.arc(0,0,10,.35,TAU-.55);path(null,'#14768a',3.2);poly([11,-4,6,-11,14,-10],'#14768a');star(-6,-7,4.5,gold)}
 if(kind==='bag'){box(-11,-7,22,19,6,'#ed9e39',ink,2);box(-6,-13,12,7,3,'#ffd673',ink,2);box(-8,0,16,8,3,'#ffd673',ink,1.5)}
})}
function task(){
 if(mode==='shop')return S.cleared[S.world]&&S.world<12&&S.speed>=need(S.world+1)?'下一座花园已解锁，结束训练打开地图':'跑步机自动训练中，速度持续提升';
 if(mode==='bag')return '选择背包种袋排序、播种或出售';
 if(mode==='refresh')return '按稀有度刷新农田种袋，再去采集';
 if(carrying)return '躲开'+realm()[0]+'，跑回蓝线内！';
 let ctx=context();
 if(ctx[1]==='steal')return '长按取袋，放入背包！';
 if(ctx[1]==='train')return '点击跑步训练，角色自动上机跑步';
 if(ctx[1]==='bagfull')return '背包已满 ('+S.bags.length+'/'+S.bagCap+')，去播种或扩建';
 if(S.bags.length)return free()===undefined?'田地已满，卖出或扩建 ('+S.bags.length+'/'+S.bagCap+' 袋)':'背包有 '+S.bags.length+' 袋，去左侧播种';
 if(ripe()>=0)return '花苞成熟，去开花领金币';
 if(S.cleared[S.world]&&S.world<12)return S.speed>=need(S.world+1)?'下一座花园已解锁，打开地图':'去跑步训练，解锁下一座花园';
 return '前往农田采集种袋，可按稀有度刷新'
}
function drawPopups(){
 for(const u of popups){
  let q=project(u.wx,u.wz,u.wy);if(!q.visible)continue;
  let t=1-u.life/u.maxLife;
  let sc=t<.16?.55+t/.16*.6:t<.28?1.15-(t-.16)/.12*.15:1;
  let alpha=t<.65?1:clamp((1-t)/.35,0,1);
  c.save();c.globalAlpha=alpha;
  at(q.x+u.ox+u.vx*t,q.y+u.oy-74*t,sc,()=>{
   if(u.kind==='speed'){at(-44,0,.95,()=>icon(0,0,'shoeRed'));text(u.text,-22,1,24,'#e8f8ff','#14323d','left')}
   else if(u.kind==='level')text(u.text,0,0,26,'#ffe14d','#5c2c0e');
   else text(u.text,0,0,22,'#ffdf46','#4b2e12');
  });
  c.restore()
 }
}
function hud(){
 const t=top,l=safe;
 box(l,t,173,48,22,'#203f36eb','#fff3c5',2.5);coin(l+24,t+24,.95);text(num(S.cash),l+48,t+25,22,white,null,'left');text('+'+num(income())+'/秒',l+160,t+25,15,'#baf399',null,'right');
 box(l,t+56,137,40,18,speedPillPulse>0?'#28594cef':'#203f36df',speedPillPulse>0?'#96ef32':'#fff3c5',speedPillPulse>0?2.6:2);icon(l+24,t+76,'shoe');text((mode==='shop'?speed().toFixed(2):speed().toFixed(1))+' m/s',l+83,t+77,mode==='shop'?16:18,speedPillPulse>0?'#baf399':white);
 let m=W/2;
 box(m-169,t,338,67,24,'#173c36e8','#fffbdd',2.6);text((S.world+1)+' / 13   '+worlds[S.world],m,t+18,17,'#ffdb73');text(task(),m,t+44,20,white);
 let x=W-l;
 button(x-50,t,49,46,'',()=>panel('pause'));icon(x-25,t+23,'pause');
 button(x-108,t,49,46,'',()=>{S.sound=!S.sound;unlock();sound(650);save()});icon(x-84,t+23,'sound');
 if(mode==='shop')return;
 if(!carrying){
 button(x-126,t+61,125,45,'',()=>panel('map'),'#ffe395');icon(x-100,t+84,'map');text('地图',x-49,t+85,20);
 button(x-126,t+117,125,45,'',()=>{shopPage=S.world;panel('atlas')});sprout(x-101,t+148,.78);text('图鉴',x-49,t+141,20);
 button(x-126,t+173,125,45,'',()=>panel('refresh'),'#d4f5ff');icon(x-100,t+196,'refresh');text('刷新',x-49,t+197,20);
 button(l,t+111,137,45,'训练扩建',()=>panel('shop'),'#fff2bb',19);
 }
 button(l,t+170,106,42,'镜头回正',recenter,'#fffce8',17);
 let jx=l+102,jy=H-111;
 dot(jx,jy,78,'#143f3850','#fffde4bd',3);dot(jx,jy,65,'#2b60433d','#253c393a',2);
 for(let i=0;i<4;i++)at(jx,jy,1,()=>poly([-7,-55,0,-64,7,-55],'#fffbe5bd'),i*PI/2);
 dot(jx+(joy?joy.dx*46:0),jy-(joy?joy.dz*46:0),32,'#fffbe4e6','#2b5948',3);
 let a=context(),ax=x-84,ay=H-104;
 dot(ax,ay+6,71,'#99552c',ink,3);dot(ax,ay,71,held?'#ffc239':gold,ink,3.5);dot(ax,ay,64,null,'#fff091',3);
 if(a[1]==='seek'||a[1]==='steal'){let bi=a[2]>=0?fieldBags()[a[2]]:null;sack(ax,ay+3,.73,bi?rarityBag[bi.r]:'#ed9e39',bi?hues[bi.r]:'#ffd673')}else if(a[1]==='home'){poly([ax-20,ay-18,ax,ay-35,ax+20,ay-18,ax+14,ay-18,ax+14,ay,ax-14,ay,ax-14,ay-18],green)}else if(a[1]==='train'){at(ax,ay-6,1.35,()=>icon(0,0,'shoe'))}else if(a[1]==='bagfull'){at(ax,ay-8,1.25,()=>icon(0,0,'bag'))}else sprout(ax,ay-4,1.1);
 text(a[0],ax,ay+24,22,'#4b361d');if(progress>0){c.beginPath();c.arc(ax,ay,76,-PI/2,TAU*progress-PI/2);path(null,white,8)}
 hit(ax-77,ay-77,154,154,'act');
 let bx=x-224,by=H-80;dot(bx,by+5,48,'#386385',ink,3);dot(bx,by,48,'#c9f4ff',ink,3);line([bx-12,by-10,bx,by-22,bx+12,by-10],'#2d6c86',5);text('跳跃',bx,by+13,20);hit(bx-51,by-51,102,102,jump);
 if(!mode){
  let left=safe+194,right=W-safe-278,cx=(left+right)/2;
  let sz=Math.min(52,Math.floor((right-left-(S.bagCap-1)*6)/S.bagCap)),tw=S.bagCap*sz+(S.bagCap-1)*6,hx=cx-tw/2,hy=H-sz-14;
  button(cx-58,hy-29,116,24,'',()=>panel('bag'),'#203f36eb',13,white);
  text('背包 '+S.bags.length+'/'+S.bagCap,cx,hy-17,13,'#ffdb73');
  for(let i=0;i<S.bagCap;i++){
   let sx0=hx+i*(sz+6),item=S.bags[i],sel=i===selectedBag&&item;
   box(sx0,hy,sz,sz,11,item?'#193d35de':'#14332d9c',sel?gold:item?rarityBag[item.r]:'#fffde466',sel?3:2);
   if(item){sack(sx0+sz/2,hy+sz-15,.44,rarityBag[item.r],hues[item.r]);text(rarity[item.r],sx0+sz/2,hy+sz-9,11,white,ink)}
   else text(i+1,sx0+sz/2,hy+sz/2,14,'#fffde455');
   hit(sx0,hy,sz,sz,()=>{if(S.bags[i]){if(selectedBag===i)panel('bag');else selectedBag=i}else panel('bag')});
  }
  if(msgT>0&&!carrying){let w=Math.min(W-440,message.length*20+48);box(m-w/2,hy-78,w,40,18,'#18382eee');text(message,m,hy-58,Math.min(19,(w-18)/message.length),white)}
 }
}
function access(i){return i===0||(S.cleared[i-1]&&S.speed>=need(i))}
function overlay(){
 const bagCosts=[120,420,1200],bagPrice=S.bagCap>=8?0:bagCosts[S.bagCap-5];
 if(mode==='shop'){
  let cost=25*(S.trainer+1)**2,price=(S.land-2)**2*35;
  let dw=Math.min(W-40,740),dh=132,dx=(W-dw)/2,dy=H-dh-14,bw=(dw-80)/4;
  box(dx,dy+5,dw,dh,24,'#27534588',ink,3);box(dx,dy,dw,dh,24,'#fffae5f2',ink,3);
  text('跑步训练中  ·  Lv.'+S.speed+' ('+speed().toFixed(2)+' m/s, +'+spdRate().toFixed(2)+'/s)',dx+22,dy+24,16,green,null,'left');
  text('跑步机 Lv.'+(S.trainer+1)+' (×'+(1+S.trainer*.75).toFixed(2)+')  ·  田地 '+S.land+'/6',dx+dw-22,dy+24,15,ink,null,'right');
  box(dx+22,dy+44,dw-44,20,10,'#dbdbc3');
  if(S.train>0)box(dx+22,dy+44,Math.max(14,(dw-44)*S.train),20,10,levelFlash>0?'#ffd84d':'#68bc63');
  text(Math.floor(S.train*100)+'%',dx+dw/2,dy+55,14,ink);
  button(dx+22,dy+74,bw,46,'升级跑步机 '+num(cost),()=>{
   if(S.cash>=cost){S.cash-=cost;S.trainer++;burst(4.8,1,'#96ef32',20);sound(720);tell('跑步机升级至 Lv.'+(S.trainer+1)+'！');save()}
   else tell('金币不足，还差 '+Math.ceil(cost-S.cash)+' 金币')
  },'#b6e7a3',16);
  button(dx+34+bw,dy+74,bw,46,S.land>=6?'田地已满 6 块':'扩建田地 '+price,upgradeLand,'#ffd997',16);
  button(dx+46+bw*2,dy+74,bw,46,S.bagCap>=8?'背包已满 8 格':'扩建背包 '+num(bagPrice),()=>{
   if(S.bagCap>=8)return;
   if(S.cash>=bagPrice){S.cash-=bagPrice;S.bagCap++;sound(720);tell('背包扩建至 '+S.bagCap+' 格！');save()}
   else tell('还差 '+Math.ceil(bagPrice-S.cash)+' 金币')
  },'#d4ecff',16);
  button(dx+58+bw*3,dy+74,bw,46,'结束训练',()=>panel(''),'#ffda5b',18);
  if(msgT>0){
   let mw=Math.min(W-80,message.length*20+48);
   box(W/2-mw/2,dy-54,mw,40,18,'#18382eee');text(message,W/2,dy-34,Math.min(19,(mw-18)/message.length),white)
  }else if(!WX&&W>970&&H<850&&!('ontouchstart' in root))text('拖动可 360° 观看动画    滚轮缩放    按 E 或移动键结束训练',W/2,dy-20,15,white,'#33594e');
  return;
 }
 buttons=[];let x=W/2,y=H/2+Math.max(0,(top-32)*.42),w=mode==='refresh'||mode==='bag'||mode==='atlas'?756:736,h=mode==='refresh'?474:mode==='map'?462:mode==='atlas'?446:mode==='bag'?436:300;
 c.fillStyle='rgba(14,38,42,.53)';c.fillRect(0,0,W,H);
 box(x-w/2,y-h/2+7,w,h,32,'#876339',ink,4);box(x-w/2,y-h/2,w,h,32,'#fffae5',ink,4);
 let t=y-h/2;let titles={map:'花园地图',atlas:'我的植物图鉴',refresh:'农田种袋刷新',bag:'我的背包  ('+S.bags.length+'/'+S.bagCap+')',pause:'休息一下',lost:'种袋掉啦！',win:'龙息秘境通关！'};
 text(titles[mode],x,t+40,30,green);
 if(!['lost','win'].includes(mode))button(x+w/2-66,t+16,46,43,'×',()=>panel(''),'#ffe6b2',30);
 if(mode==='map'){
 text('上一园开花并达到所需训练等级即可解锁   ·   当前 Lv.'+S.speed,x,t+82,18);
 worlds.forEach((n,i)=>{let a=x-337+(i%4)*171,b=t+112+Math.floor(i/4)*80,ok=access(i);
 button(a,b,159,65,'',()=>{if(i===S.world){panel('');return}if(ok&&!carrying){S.world=i;S.field=null;shopPage=i;reset();tell('抵达'+n)}else{panel('');tell(ok?'请先把手中种袋带回家':'先在上一园开花，并练到 Lv.'+need(i))}},S.world===i?'#ffe283':ok?'#c1ec9a':'#e1e2d5');
 text((i+1)+'  '+n,a+79,b+21,17);text(realms[i][0]+' '+guardSpeed(i).toFixed(1)+'m/s · '+(S.world===i?'当前':S.cleared[i]?'已开花':ok?'出发':'Lv.'+need(i)),a+79,b+47,12.5,ok?green:'#67756e')})
 }else if(mode==='refresh'){
 text('当前农田 5 处种袋   ·   点击卡片直接前往采集',x,t+76,17,ink);
 const bs=fieldBags();
 for(let i=0;i<bs.length;i++){
  let b=bs[i],bx=x-350+i*142,by=t+96;
  button(bx,by,132,136,'',()=>{if(!b.taken){panel('');seekBag(i)}},b.taken?'#e2dfd0':'#fffdf0',14);
  if(!b.taken)box(bx+2,by+2,128,132,18,null,rarityBag[b.r],3);
  sack(bx+66,by+62,.68,b.taken?'#9ea39d':rarityBag[b.r],b.taken?'#c2c7c0':hues[b.r]);
  text(rarity[b.r]+' · '+crops[b.r],bx+66,by+84,15,b.taken?'#7b827d':rarityBg[b.r]);
  text('×'+rarityMult[b.r]+' (+'+num(bagValue(b.w,b.r))+'/秒)',bx+66,by+105,13,ink);
  text(b.taken?'已采集':'去采集',bx+66,by+124,13,b.taken?'#7b827d':green);
 }
 text('按保底稀有度刷新农田种袋   ·   当前金币 '+num(S.cash),x,t+252,18,green);
 const tierLabels=['普通刷新','稀有+ 刷新 (×3+)','史诗+ 刷新 (×10+)','传说+ 刷新 (×35+)','神话+ 刷新 (×120+)','至尊刷新 (×450!)'];
 for(let tier=0;tier<6;tier++){
  let gx=x-348+(tier%3)*236,gy=t+272+Math.floor(tier/3)*68,rc=refreshCost(tier);
  button(gx,gy,224,58,'',()=>{
   if(S.cash>=rc){S.cash-=rc;spawnField(tier);sound(760);tell('已刷新'+rarity[tier]+'级农田种袋！')}
   else tell('金币不足，还差 '+Math.ceil(rc-S.cash)+' 金币')
  },tier===0?'#e4f2d8':S.cash>=rc?rarityBag[tier]:'#e4e2d6');
  text(tierLabels[tier],gx+112,gy+20,16,ink);
  text(rc===0?'免费刷新':num(rc)+' 金币',gx+112,gy+42,14,tier>=3&&S.cash>=rc?'#43200a':'#2d4a40');
 }
 button(x-160,t+414,320,44,'前往采集最高稀有度',()=>{panel('');seekBag(bestBag())},'#ffda5b',19);
 }else if(mode==='bag'){
 text('点击选择种袋（播种时优先使用选中项）   ·   金币 '+num(S.cash),x,t+78,17,ink);
 for(let i=0;i<S.bagCap;i++){
  let bx=x-350+(i%4)*178,by=t+102+Math.floor(i/4)*126,item=S.bags[i],sel=i===selectedBag&&item;
  if(item){
   button(bx,by,166,114,'',()=>{selectedBag=i},sel?'#fff1b8':'#f9f8eb');
   box(bx+2,by+2,162,110,18,null,sel?gold:rarityBag[item.r],sel?3.5:2.5);
   sack(bx+42,by+74,.68,rarityBag[item.r],hues[item.r]);
   text(rarity[item.r]+'·'+crops[item.r],bx+112,by+34,15,rarityBg[item.r]);
   text(worlds[item.w],bx+112,by+58,13,ink);
   text('+'+num(bagValue(item.w,item.r))+'/秒',bx+112,by+82,15,green);
  }else{
   box(bx,by,166,114,18,'#edead8','#d4d0be',2);
   text('空位 '+(i+1),bx+83,by+57,17,'#9a9984');
  }
 }
 button(x-350,t+362,166,52,'按稀有度排序',()=>{S.bags.sort((a,b)=>b.r-a.r||b.w-a.w);selectedBag=0;save();tell('已按稀有度排序')},'#d4f5ff',17);
 button(x-172,t+362,166,52,'立刻播种选中',()=>{
  if(!S.bags.length){tell('背包是空的，先去采种袋吧');return}
  let fi=free();if(fi===undefined){tell('田地已满，先卖出或扩建田地');return}
  let q=plot(fi);panel('');go(q.x+1.03,q.z-.26,'plant:'+fi);
 },'#b6e7a3',17);
 button(x+6,t+362,166,52,'出售选中',()=>{
  if(!S.bags.length){tell('没有可出售的种袋');return}
  selectedBag=clamp(selectedBag,0,S.bags.length-1);
  let item=S.bags.splice(selectedBag,1)[0],price=bagValue(item.w,item.r)*6;
  selectedBag=clamp(selectedBag,0,Math.max(0,S.bags.length-1));
  S.cash+=price;sound(740);save();tell('出售得 +'+num(price)+' 金币');
 },'#ffd997',17);
 button(x+184,t+362,166,52,S.bagCap>=8?'背包已满级':'扩建背包 '+num(bagPrice),()=>{
  if(S.bagCap>=8)return;
  if(S.cash>=bagPrice){S.cash-=bagPrice;S.bagCap++;sound(720);save();tell('背包扩建至 '+S.bagCap+' 格！')}
  else tell('还差 '+Math.ceil(bagPrice-S.cash)+' 金币')
 },'#e6dcff',17);
 }else if(mode==='atlas'){
 text(worlds[shopPage]+'    '+(shopPage+1)+'/13',x,t+88,21);
 for(let i=0;i<6;i++){let a=x+(i-2.5)*114,p=S.seen[shopPage+'-'+i];box(a-52,t+126,104,158,18,p?'#e1f2bf':'#edead8',p?hues[i]:null,p?2.5:0);if(p)at(a,t+195,.98,()=>plant({open:true,k:i,mult:1}));else text('?',a,t+170,40,'#b0af98');text(p?crops[i]:'未发现',a,t+225,16);text(rarity[i]+' ×'+rarityMult[i],a,t+252,13,p?rarityBg[i]:'#7b827d')}
 button(x-325,t+61,94,44,'上一园',()=>shopPage=(shopPage+12)%13);button(x+231,t+61,94,44,'下一园',()=>shopPage=(shopPage+1)%13);
 text('发现 '+Object.keys(S.seen).length+'/78   ·   永久产金 +'+(Object.keys(S.seen).length*3)+'%',x,t+328,21);
 text('金色 ×3   彩虹 ×10     ·     靠近已开花植物，长按卖出',x,t+382,18);
 }else{
 let lost=mode==='lost',win=mode==='win';
 text(lost?'守卫追上了你，已种下的植物都还在。':win?'转生保留图鉴，永久提升 25% 产金和 15% 训练效率。':'找到种袋，长按取走，再跑回蓝线内存入背包。',x,t+104,21);
 text(lost?'试试早点往回跑，跳过泥坑。':'带回 '+S.delivered+' 袋   ·   发现 '+Object.keys(S.seen).length+' 种植物   ·   转生 '+S.stars+' 次',x,t+148,18,green);
 button(x-282,t+198,264,62,lost?'再试一次':'继续游戏',()=>lost?reset():panel(''),'#ffda5b',23);
 button(x+18,t+198,264,62,win?'转生并重新出发':lost?'先去训练':'回家（放弃追逐）',()=>{if(win)Object.assign(S,{cash:0,speed:0,trainer:0,land:3,bagCap:5,world:0,bags:[],plots:[],field:null,cleared:{},train:0,stars:S.stars+1});reset();if(lost)panel('shop')},'#c0e8aa',20)
 }
 if(msgT>0){let mw=Math.min(W-80,message.length*20+48);box(x-mw/2,t+h+10,mw,38,17,'#18382eee');text(message,x,t+h+29,Math.min(18,(mw-18)/message.length),white)}
}
function recenter(){camGoal=null;if(mode==='shop'){yaw=2.28;pitch=.25;zoom=4.85}else{yaw=0;pitch=S.world?.242:.374;zoom=S.world?8.3:7.55}pan=pinch=null}
let worldHits=[];
function markers(){worldHits=[];if(mode==='shop')return;
 function marker(t,x,z,height,col,fn){
  let q=project(x,z,height);
  for(let k=0;k<4&&worldHits.some(u=>Math.abs(q.x-u.x)<96&&Math.abs(q.y-u.y)<32);k++)q.y-=34;
  if(!q.visible||q.y<top+87||q.y>H-80||q.x<90||q.x>W-90)return false;
  if(q.x<safe+165&&q.y<top+225||q.x>W-safe-147&&q.y<top+226)return false;
  label(t,q.x,q.y,col);poly([q.x-7,q.y+16,q.x+7,q.y+16,q.x,q.y+24],white);
  if(fn)worldHits.push({x:q.x,y:q.y,fn});return true
 }
 const bs=fieldBags();
 if(carrying){
  let d=Math.ceil(dist(0,2.15)),visible=marker('安全区  '+d+'m',0,2.15,1.08,'#057e86',()=>go(0,.15,'home'));
  if(!visible&&d>1){
   const a=Math.atan2(-P.x,2.15-P.z)-yaw,bx=W/2,by=H-135;
   box(bx-86,by-20,172,40,20,'#153932dd',white,2);
   at(bx-61,by,1,()=>poly([0,-13,10,10,0,6,-10,10],gold),a);
   text('安全区 '+d+'m',bx+13,by,18,white)
  }
 }else{
  let anyVis=false;
  for(let i=0;i<bs.length;i++){
   const b=bs[i];if(b.taken)continue;
   let hh=2.05+.055*sin(clock*4+b.id);
   if(marker(rarity[b.r]+' ×'+rarityMult[b.r],b.x,b.z,hh,rarityBg[b.r],()=>seekBag(i)))anyVis=true;
  }
  let bi=bestBag();
  if(!anyVis&&bi>=0){
   let b=bs[bi],d=Math.ceil(dist(b.x,b.z));
   if(d>1){
    const a=Math.atan2(b.x-P.x,b.z-P.z)-yaw,bx=W/2,by=H-135;
    box(bx-94,by-20,188,40,20,'#153932dd',white,2);
    at(bx-69,by,1,()=>poly([0,-13,10,10,0,6,-10,10],rarityBag[b.r]),a);
    text(rarity[b.r]+'种袋 '+d+'m',bx+13,by,17,white)
   }
  }
 }
 function signCard(x,y,w,h,fn){
  box(x-w/2,y-h/2+3,w,h,12,'#5d351a','#3a2110',2.2);
  box(x-w/2,y-h/2,w,h,12,'#f7dfad','#734424',2.6);
  if(fn)worldHits.push({x,y,hw:w/2+4,hh:h/2+4,fn});
 }
 if(!carrying&&P.z<7.5){
  let sq=project(landSign.x,landSign.z,1.48);
  if(sq.visible&&sq.y>top+82&&sq.y<H-84&&sq.x>safe+150&&sq.x<W-safe-90){
   let price=landPrice(),canBuy=S.land<6&&S.cash>=price;
   signCard(sq.x,sq.y,138,64,upgradeLand);
   text('扩建田地 '+S.land+'/6',sq.x,sq.y-15,14,'#5a3319');
   box(sq.x-59,sq.y-1,118,26,9,S.land>=6?'#8ed37c':canBuy?'#6ee05e':'#ead8ad',ink,1.8);
   text(S.land>=6?'已满 6 块':canBuy?'升级 · '+num(price)+' 金币':'需 '+num(price)+' 金币',sq.x,sq.y+12,12.5,S.land>=6||canBuy?white:'#5a3319',S.land>=6||canBuy?'#1f5e24':null);
  }
 }
 if(!carrying&&P.z<9.5){
  let pq=project(portalSign.x,portalSign.z,1.82);
  if(pq.visible&&pq.y>top+82&&pq.y<H-84&&pq.x>safe+150&&(pq.x<W-safe-135||pq.y>top+245)){
   signCard(pq.x,pq.y,166,78,enterNextWorld);
   if(S.world<12){
    let nw=S.world+1,ok=access(nw);
    text('下一站 · '+worlds[nw],pq.x,pq.y-23,14,'#ffe15a','#4d2710');
    text(realms[nw][0]+' 速度 '+guardSpeed(nw).toFixed(1)+' m/s',pq.x,pq.y-3,12,'#3c2818');
    box(pq.x-71,pq.y+9,142,24,8,ok?'#62d65b':'#e25d4c',ink,1.8);
    text(ok?'点击直接前往 →':'需 '+needSpeed(nw).toFixed(1)+' m/s (Lv.'+need(nw)+')',pq.x,pq.y+21,11.5,white);
   }else{
    text('终极花园 · 龙息秘境',pq.x,pq.y-20,13.5,'#ffe15a','#4d2710');
    text('赤焰巨龙 '+guardSpeed(12).toFixed(1)+' m/s',pq.x,pq.y,12,'#3c2818');
    box(pq.x-64,pq.y+11,128,22,8,'#ffd97a',ink,1.8);
    text('打开地图切换',pq.x,pq.y+22,12,ink);
   }
  }
 }
 if(!carrying&&P.z<7){
  marker('我的田园',-5.4,1.45,1.98,green,()=>{if(S.bags.length||ripe()>=0)action();else panel('bag')});
  marker('跑步训练',4.8,1,2.3,'#215c77',()=>{if(dist(4.8,1)<2.35)panel('shop');else go(3.55,.35,'train')});
  for(let i=0;i<S.land;i++){let p=S.plots[i];if(!p)continue;let a=plot(i),q=project(a.x,a.z,1.82);
   if(q.visible&&q.y>top+90&&q.y<H-115)text(p.open?'+'+num(p.value)+'/秒':p.left>0?Math.ceil(p.left)+'s':'开花！',q.x,q.y,17,white,ink)}
 }
 let gq=project(G.x,G.z,2.85+S.world*.05);
 for(let k=0;k<3&&worldHits.some(u=>Math.abs(gq.x-u.x)<104&&Math.abs(gq.y-u.y)<32);k++){if(gq.y-34>top+86)gq.y-=34;else gq.y+=34}
 if(gq.visible&&gq.y>top+80&&gq.y<H-80){
  if(carrying)label('! 追击 '+guardSpeed().toFixed(1)+' m/s',gq.x,gq.y,'#e63422');
  else label(realm()[0]+' '+guardSpeed().toFixed(1)+' m/s',gq.x,gq.y,speed()<guardSpeed()+.35?'#b83227':'#4e3d36');
 }
 if(flash>0){c.fillStyle='rgba(255,65,42,'+flash*.37+')';c.fillRect(0,0,W,H)}
}
function render(dt){
 worldFrame(dt);c.setTransform(scale*ratio,0,0,scale*ratio,0,0);c.clearRect(0,0,W+2,H+2);
 c.lineJoin='round';c.lineCap='round';buttons=[];markers();hud();drawPopups();if(mode)overlay();screen(layer)
}
function groundTap(x,y){
 for(let b of worldHits)if(Math.abs(x-b.x)<(b.hw||68)&&Math.abs(y-b.y)<(b.hh||19)){b.fn();return}
 const q=ground(x,y);if(!q)return;
 const near=(a,z,h,r)=>{let p=project(a,z,h);return p.visible&&Math.hypot(p.x-x,p.y-y)<r};
 if(!carrying){
  const bs=fieldBags();
  for(let i=0;i<bs.length;i++)if(!bs[i].taken&&near(bs[i].x,bs[i].z,.98,48)){seekBag(i);return}
 }
 if(!carrying&&near(landSign.x,landSign.z,1.1,48)){upgradeLand();return}
 if(!carrying&&near(portalSign.x,portalSign.z,1.5,62)){enterNextWorld();return}
 if(!carrying&&(near(4.8,1,.6,68)||near(4.8,1,1.5,58))){if(dist(4.8,1)<2.35)panel('shop');else go(3.55,.35,'train');return}
 if(!carrying)for(let i=0;i<S.land;i++){
  let a=plot(i),p=S.plots[i];
  if(Math.abs(q.x-a.x)<1.1&&Math.abs(-q.z-a.z)<1.12||p&&near(a.x,a.z,1,33)){
   go(a.x+.99,a.z-.26,p?(p.open?'':'open:'+i):'plant:'+i);
   if(p&&p.open)tell('靠近后长按卖出，可得 '+p.value*12+' 金币');return
  }
 }
 go(clamp(q.x,-9,9),clamp(-q.z,-3.5,D()+4.5))
}
function down(id,px,py){
 unlock();let x=px/scale,y=py/scale;
 for(let i=buttons.length-1;i>=0;i--){let b=buttons[i];if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){
  if(b.fn==='act'){actId=id;action()}else{sound(540,.075,.028);b.fn()}return}}
 if(mode&&mode!=='shop')return;
 if(mode==='shop'&&y>H-148&&Math.abs(x-W/2)<Math.min(W-40,740)/2)return;
 if(!mode&&x<safe+230&&y>H-232&&!joy){joy={id,dx:0,dz:0};move(id,px,py);return}
 if(!pan)pan={id,x,y,x0:x,y0:y,drag:false};
 else if(!pinch){pan.drag=true;camGoal=null;pinch={id,x,y,base:Math.max(1,Math.hypot(x-pan.x,y-pan.y)),zoom}}
}
function move(id,px,py){
 const x=px/scale,y=py/scale;
 if(joy&&joy.id===id){let dx=x-safe-102,dz=H-111-y,n=Math.max(47,Math.hypot(dx,dz));joy.dx=dx/n;joy.dz=dz/n;return}
 if(!pan)return;
 if(pinch){
  let p=id===pinch.id?pinch:id===pan.id?pan:null;if(!p)return;p.x=x;p.y=y;camGoal=null;
  zoom=clamp(pinch.zoom*pinch.base/Math.max(1,Math.hypot(pinch.x-pan.x,pinch.y-pan.y)),3.15,11);return
 }
 if(pan.id!==id)return;
 if(!pan.drag&&Math.hypot(x-pan.x0,y-pan.y0)<5)return;
 pan.drag=true;camGoal=null;yaw-=(x-pan.x)*.006;pitch=clamp(pitch+(y-pan.y)*.004,.075,1.27);
 pan.x=x;pan.y=y
}
function up(id,cancel=false){
 if(joy&&joy.id===id)joy=null;if(actId===id){actId=null;held=false;progress=0}
 if(pinch&&pinch.id===id){pinch=null;return}
 if(pan&&pan.id===id){if(!cancel&&!pan.drag&&!mode)groundTap(pan.x,pan.y);pan=pinch=null}
}
function keyboard(k,on){
 k=k.toLowerCase();if(!on){delete keys[k];if(k==='e'){held=false;progress=0}return}
 if(keys[k])return;keys[k]=1;unlock();
 if(k==='p'||k==='escape'){if(mode==='lost'||mode==='win')reset();else panel(mode?'':'pause');return}
 if(mode==='shop'){
  if(k==='c')camGoal={yaw:2.28,pitch:.25,zoom:4.85};
  else if(['enter','e','w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k))panel('');
  return
 }
 if(mode){if(k==='enter')mode==='lost'?reset():panel('');return}
 if(k==='c')recenter();if(k==='e')action();if(k===' ')jump();if(k==='m'&&!carrying)panel('map');if(k==='b'&&!carrying)panel('bag');if(k==='f'&&!carrying)panel('refresh');if(k>='1'&&k<='8'&&S.bags[+k-1])selectedBag=+k-1
}
function state(){return {camera:{yaw,pitch,zoom,eye:[eye.x,eye.y,eye.z]},selfId:'player-1',players:{'player-1':{connected:true,x:P.x,y:P.y,z:P.z}},phase:contextLost?'loading':mode==='lost'?'lost':mode==='win'?'won':mode||'playing',result:mode||null,carrying:!!carrying,carriedBag:carrying,bag:S.bags.length?S.bags[clamp(selectedBag,0,S.bags.length-1)].w:null,bags:S.bags.slice(),bagCap:S.bagCap,selectedBag,fieldBags:fieldBags().map(b=>({...b})),popups:popups.length,world:S.world,guardian:realm()[0],guardSpeed:guardSpeed(),obstacles:obstacles().length,land:S.land,landCost:landPrice(),landmark:realm()[1],elevation:heightAt(P.z),cash:S.cash,plots:S.plots,level:S.speed,delivered:S.delivered,action:context()[0],income:income(),sound:S.sound,train:S.train,training:mode==='shop',speed:speed()}}
const api={getState:state,getStats:()=>({fps:Math.round(1/dtAvg),drawCalls:draws,triangles:tris,entities:50+fx.length,tick}),sendAction:a=>{if(a.type==='restart')reset();if(a.type==='act')action();if(a.type==='release')held=false;if(a.type==='jump')jump();return state()},runSelfTests:()=>({finite:[P.x,P.z,S.cash,heightAt(P.z),eye.x,eye.y,eye.z].every(Number.isFinite),bounded:Math.abs(P.x)<=9.2,validLand:S.land>=3&&S.land<=6,validBag:S.bags.length<=S.bagCap,validField:fieldBags().length===5,noDoubleBag:!carrying||S.bags.length<S.bagCap}),tuning:{get:()=>({...cfg}),set:v=>{for(let k in cfg)if(Number.isFinite(v[k])&&v[k]>0)cfg[k]=v[k]}}};
function hide(){pan=pinch=null;active=false;save();held=false;keys={};joy=null;if(ac&&ac.suspend)ac.suspend()}
function show(){active=true;last=0;resize();if(ac&&ac.resume)ac.resume()}
if(WX){
 wx.onTouchStart(e=>{for(let p of e.changedTouches)down(p.identifier,p.clientX,p.clientY)});
 wx.onTouchMove(e=>{for(let p of e.changedTouches)move(p.identifier,p.clientX,p.clientY)});
 wx.onTouchEnd(e=>{for(let p of e.changedTouches)up(p.identifier)});
 if(wx.onTouchCancel)wx.onTouchCancel(e=>{for(let p of e.changedTouches)up(p.identifier,true)});
 if(wx.onHide)wx.onHide(hide);if(wx.onShow)wx.onShow(show);if(wx.onWindowResize)wx.onWindowResize(resize);
 if(typeof module!=='undefined')module.exports=api
}else{
 root.__omGame=api;
 if(location.protocol!=='file:')fetch('./tuning.json').then(r=>r.ok?r.json():{}).then(o=>api.tuning.set(o)).catch(()=>{});
 canvas.onpointerdown=e=>{try{canvas.setPointerCapture(e.pointerId)}catch(_){}down(e.pointerId,e.clientX,e.clientY)};
 canvas.oncontextmenu=e=>e.preventDefault();
 canvas.onwheel=e=>{e.preventDefault();if(!mode||mode==='shop'){camGoal=null;zoom=clamp(zoom*Math.exp(clamp(e.deltaY,-100,100)*.0018),3.15,11)}};
 canvas.onpointermove=e=>move(e.pointerId,e.clientX,e.clientY);canvas.onpointerup=e=>up(e.pointerId);canvas.onpointercancel=e=>up(e.pointerId,true);
 document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
 root.addEventListener('touchend',unlock,{passive:true});
 if(root.visualViewport)root.visualViewport.addEventListener('resize',resize);
 root.addEventListener('orientationchange',()=>setTimeout(resize,120));
 root.onkeydown=e=>{if(!e.repeat)keyboard(e.key,true);if([' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))e.preventDefault()};root.onkeyup=e=>keyboard(e.key,false);
 root.onresize=resize;root.onpagehide=save;root.onblur=()=>{pan=pinch=null;keys={};held=false;joy=null;save()};document.addEventListener('visibilitychange',()=>document.hidden?hide():show());
}
let last=0;
function frame(ms){try{if(!Number.isFinite(ms))ms=Date.now();if(active&&!contextLost){let dt=last?clamp((ms-last)/1000,.001,.075):1/60;last=ms;dtAvg=mix(dtAvg,dt,.08);update(dt);render(dt)}requestAnimationFrame(frame)}
catch(e){console.error(e);c.setTransform(1,0,0,1,0,0);c.fillStyle=green;c.fillRect(0,0,canvas.width,canvas.height);text('哎呀，出错了，请重启试试吧~',canvas.width/2,canvas.height/2,24,white);screen(layer)}}
save();requestAnimationFrame(frame);
})();
