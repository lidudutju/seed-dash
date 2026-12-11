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
 if(kind==='home'){poly([-12,0,0,-12,12,0,9,0,9,11,-9,11,-9,0],'#2e8b57',ink,2)}
})}
function task(){
 if(mode==='shop')return S.cleared[S.world]&&S.world<12&&S.speed>=need(S.world+1)?'下一座花园已解锁，结束训练可前往':'跑步机自动训练中，速度持续提升';
 if(mode==='bag')return '选择背包种袋排序、播种或出售';
 if(mode==='refresh')return '按稀有度刷新农田种袋，再去采集';
 if(carrying)return '躲开'+realms[carrying.w][0]+'，冲回安全线！';
 let ctx=context();
 if(ctx[1]==='steal')return '长按取袋，放入背包！';
 if(ctx[1]==='train')return '点击跑步训练，角色自动上机跑步';
 if(ctx[1]==='upTrainer')return '点击牌子或行动键，升级跑步机';
 if(ctx[1]==='bagfull')return '背包已满 ('+S.bags.length+'/'+S.bagCap+')，去播种或扩建';
 if(S.bags.length&&inHome())return free()===undefined?'田地已满，卖出或扩建 ('+S.bags.length+'/'+S.bagCap+' 袋)':'背包有 '+S.bags.length+' 袋，去左侧播种';
 if(ripe()>=0&&inHome())return '花苞成熟，去开花领金币';
 return inHome()?'向前穿梭各色花园，采集种袋':'躲避泥坑与守卫，亦可继续向前穿梭'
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
function chaseTension(){
 if(!carrying||mode)return;
 const cw=carrying.w,g=guards[cw],distG=Math.hypot(P.x-g.x,P.z-g.z);
 const pulse=.72+.28*sin(clock*(6+chaseDanger*14));
 const alpha=(.14+chaseDanger*.34)*pulse;
 // Pulsing crimson edge vignette
 const edge=72+chaseDanger*48;
 let gTop=grad(0,edge,'rgba(235,24,20,'+alpha+')','rgba(235,24,20,0)');c.fillStyle=gTop;c.fillRect(0,0,W,edge);
 let gBot=grad(H-edge,edge,'rgba(235,24,20,0)','rgba(235,24,20,'+alpha+')');c.fillStyle=gBot;c.fillRect(0,H-edge,W,edge);
 let gL=c.createLinearGradient(0,0,edge,0);gL.addColorStop(0,'rgba(235,24,20,'+alpha+')');gL.addColorStop(1,'rgba(235,24,20,0)');c.fillStyle=gL;c.fillRect(0,0,edge,H);
 let gR=c.createLinearGradient(W-edge,0,W,0);gR.addColorStop(0,'rgba(235,24,20,0)');gR.addColorStop(1,'rgba(235,24,20,'+alpha+')');c.fillStyle=gR;c.fillRect(W-edge,0,edge,H);
 // Radial tension speed lines from outer corners when guard gets close
 if(chaseDanger>.25){
  c.save();c.strokeStyle='rgba(255,235,225,'+(chaseDanger*.38*pulse)+')';c.lineWidth=2.4;
  for(let i=0;i<16;i++){
   const ang=i*TAU/16+sin(clock*8+i)*.03,r0=Math.hypot(W,H)*.52,r1=r0-(55+chaseDanger*75)*(i%2?.85:1.1);
   c.beginPath();c.moveTo(W/2+cos(ang)*r0,H/2+sin(ang)*r0);c.lineTo(W/2+cos(ang)*r1,H/2+sin(ang)*r1);c.stroke();
  }
  c.restore();
 }
 // Top live Chase Radar Bar
 const bw=Math.min(360,W-280),bx=W/2-bw/2,by=top+76;
 box(bx,by,bw,38,16,'#2b1214eb','#ff5544',2.5);
 const barX=bx+16,barW=bw-32,z0=zoneStart(cw),span=25;
 box(barX,by+9,barW,8,4,'#4d2224');
 box(barX,by+8,6,10,3,'#13e4f2');
 const pFrac=clamp((P.z-z0)/span,0,1),gFrac=clamp((g.z-z0)/span,0,1);
 dot(barX+pFrac*barW,by+13,6,'#ffe15a',ink,1.8);
 dot(barX+gFrac*barW,by+13,7.5,'#ff3b2f',white,1.8);
 const msg=distG<5.5?'⚠ 守卫贴近！快跳跃冲刺！':'快逃向安全线！还剩 '+Math.max(1,Math.ceil(P.z-z0))+'m';
 text(msg,W/2,by+29,13,distG<5.5?'#ffda5b':white);
}
function hud(){
 const t=top,l=safe;
 box(l,t,173,48,22,'#203f36eb','#fff3c5',2.5);coin(l+24,t+24,.95);text(num(S.cash),l+48,t+25,22,white,null,'left');text('+'+num(income())+'/秒',l+160,t+25,15,'#baf399',null,'right');
 box(l,t+56,137,40,18,speedPillPulse>0?'#28594cef':'#203f36df',speedPillPulse>0?'#96ef32':'#fff3c5',speedPillPulse>0?2.6:2);icon(l+24,t+76,'shoe');text((mode==='shop'?speed().toFixed(2):speed().toFixed(1))+' m/s',l+83,t+77,mode==='shop'?16:18,speedPillPulse>0?'#baf399':white);
 let m=W/2;
 box(m-169,t,338,67,24,carrying?'#4a171ae8':'#173c36e8',carrying?'#ff7862':'#fffbdd',2.6);text((inHome()?'安全家园':(S.world+1)+' / 13   '+worlds[S.world]),m,t+18,17,'#ffdb73');text(task(),m,t+44,19,white);
 if(!mode&&!carrying&&!inHome()&&S.world>=1&&speed()<recSpeed(S.world)){
  const bw=Math.min(410,W-280),bx=m-bw/2,by=t+76;
  box(bx,by+2,bw,36,18,'#9a5508',ink,2);box(bx,by,bw,36,18,'#ffcf42',ink,2.4);
  dot(bx+20,by+18,12,white,ink,2);text('!',bx+20,by+19,17,'#d92b21');
  box(bx+38,by+6,136,24,11,'#e63b32',ink,1.8);
  text(speed().toFixed(1)+' / '+recSpeed(S.world).toFixed(1)+' m/s',bx+106,by+19,13,white);
  text('进入【'+worlds[S.world]+'】速度不足！',bx+184,by+19,14.5,ink,null,'left');
 }
 let x=W-l;
 button(x-50,t,49,46,'',()=>panel('pause'));icon(x-25,t+23,'pause');
 button(x-108,t,49,46,'',()=>{S.sound=!S.sound;unlock();sound(650);save()});icon(x-84,t+23,'sound');
 if(mode==='shop')return;
 if(!carrying){
  button(x-126,t+61,125,45,'',()=>panel('map'),'#ffe395');icon(x-100,t+84,'map');text('地图',x-49,t+85,20);
  button(x-126,t+117,125,45,'',()=>{shopPage=S.world;panel('atlas')});sprout(x-101,t+148,.78);text('图鉴',x-49,t+141,20);
  button(x-126,t+173,125,45,'',()=>panel('refresh'),'#d4f5ff');icon(x-100,t+196,'refresh');text('刷新',x-49,t+197,20);
  if(!inHome()){button(x-126,t+229,125,44,'',teleportHome,'#c8f5c4');icon(x-100,t+251,'home');text('回城',x-49,t+252,19)}
  button(l,t+111,137,45,'训练扩建',()=>panel('shop'),'#fff2bb',19);
 }
 button(l,t+170,106,42,'镜头回正',recenter,'#fffce8',17);
 let jx=l+102,jy=H-111;
 dot(jx,jy,78,'#143f3850','#fffde4bd',3);dot(jx,jy,65,'#2b60433d','#253c393a',2);
 for(let i=0;i<4;i++)at(jx,jy,1,()=>poly([-7,-55,0,-64,7,-55],'#fffbe5bd'),i*PI/2);
 dot(jx+(joy?joy.dx*46:0),jy-(joy?joy.dz*46:0),32,'#fffbe4e6','#2b5948',3);
 let a=context(),ax=x-84,ay=H-104;
 dot(ax,ay+6,71,'#99552c',ink,3);dot(ax,ay,71,held?'#ffc239':gold,ink,3.5);dot(ax,ay,64,null,'#fff091',3);
 if(a[1]==='seek'||a[1]==='steal'){let bi=a[2]>=0?fieldBags()[a[2]]:null;sack(ax,ay+3,.73,bi?rarityBag[bi.r]:'#ed9e39',bi?hues[bi.r]:'#ffd673')}else if(a[1]==='home'){poly([ax-20,ay-18,ax,ay-35,ax+20,ay-18,ax+14,ay-18,ax+14,ay,ax-14,ay,ax-14,ay-18],green)}else if(a[1]==='train'||a[1]==='upTrainer'){at(ax,ay-6,1.35,()=>icon(0,0,'shoe'))}else if(a[1]==='bagfull'){at(ax,ay-8,1.25,()=>icon(0,0,'bag'))}else sprout(ax,ay-4,1.1);
 text(a[0],ax,ay+24,20,'#4b361d');if(progress>0){c.beginPath();c.arc(ax,ay,76,-PI/2,TAU*progress-PI/2);path(null,white,8)}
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
  let cost=trainerPrice(),price=landPrice();
  let dw=Math.min(W-40,740),dh=132,dx=(W-dw)/2,dy=H-dh-14,bw=(dw-80)/4;
  box(dx,dy+5,dw,dh,24,'#27534588',ink,3);box(dx,dy,dw,dh,24,'#fffae5f2',ink,3);
  text('跑步训练中  ·  Lv.'+S.speed+' ('+speed().toFixed(2)+' m/s, +'+spdRate().toFixed(2)+'/s)',dx+22,dy+24,16,green,null,'left');
  text('跑步机 Lv.'+(S.trainer+1)+' (×'+(1+S.trainer*.75).toFixed(2)+')  ·  田地 '+S.land+'/6',dx+dw-22,dy+24,15,ink,null,'right');
  box(dx+22,dy+44,dw-44,20,10,'#dbdbc3');
  if(S.train>0)box(dx+22,dy+44,Math.max(14,(dw-44)*S.train),20,10,levelFlash>0?'#ffd84d':'#68bc63');
  text(Math.floor(S.train*100)+'%',dx+dw/2,dy+55,14,ink);
  button(dx+22,dy+74,bw,46,'升级跑步机 '+num(cost),upgradeTrainer,'#b6e7a3',16);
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
 buttons=[];let x=W/2,y=H/2+Math.max(0,(top-32)*.42),w=mode==='refresh'||mode==='bag'||mode==='atlas'?756:736,h=mode==='refresh'?474:mode==='map'?488:mode==='atlas'?446:mode==='bag'?436:300;
 c.fillStyle='rgba(14,38,42,.53)';c.fillRect(0,0,W,H);
 box(x-w/2,y-h/2+7,w,h,32,'#876339',ink,4);box(x-w/2,y-h/2,w,h,32,'#fffae5',ink,4);
 let t=y-h/2;let titles={map:'花园地图',atlas:'我的植物图鉴',refresh:'农田种袋刷新',bag:'我的背包  ('+S.bags.length+'/'+S.bagCap+')',pause:'休息一下',lost:'种袋掉啦！',win:'龙息秘境通关！'};
 text(titles[mode],x,t+40,30,green);
 if(!['lost','win'].includes(mode))button(x+w/2-66,t+16,46,43,'×',()=>panel(''),'#ffe6b2',30);
 if(mode==='map'){
  text('也可直接向前奔跑穿梭各区  ·  已解锁区域可一键传送 (当前 Lv.'+S.speed+')',x,t+80,16.5);
  button(x-337,t+98,210,36,'返回安全家园',teleportHome,'#c8f5c4',15);
  worlds.forEach((n,i)=>{let a=x-337+(i%4)*171,b=t+144+Math.floor(i/4)*78,ok=access(i);
  button(a,b,159,65,'',()=>{if(ok&&!carrying)teleportZone(i);else{panel('');tell(ok?'请先把手中种袋带回安全线':'先在上一园开花，并练到 Lv.'+need(i))}},S.world===i?'#ffe283':ok?'#c1ec9a':'#e1e2d5');
  text((i+1)+'  '+n,a+79,b+21,17);text(realms[i][0]+' '+guardSpeed(i).toFixed(1)+'m/s · '+(S.world===i?'当前':S.cleared[i]?'已开花':ok?'传送':'Lv.'+need(i)),a+79,b+47,12.5,ok?green:'#67756e')})
 }else if(mode==='refresh'){
  text('当前 '+worlds[S.world]+' 5 处种袋   ·   点击卡片直接前往采集',x,t+76,17,ink);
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
  text('按保底稀有度刷新当前区域种袋   ·   当前金币 '+num(S.cash),x,t+252,18,green);
  const tierLabels=['普通刷新','稀有+ 刷新 (×3+)','史诗+ 刷新 (×10+)','传说+ 刷新 (×35+)','神话+ 刷新 (×120+)','至尊刷新 (×450!)'];
  for(let tier=0;tier<6;tier++){
   let gx=x-348+(tier%3)*236,gy=t+272+Math.floor(tier/3)*68,rc=refreshCost(tier);
   button(gx,gy,224,58,'',()=>{
    if(S.cash>=rc){S.cash-=rc;spawnField(tier,S.world);sound(760);tell('已刷新'+rarity[tier]+'级农田种袋！')}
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
   let q=plot(fi);teleportHome();go(q.x+1.25,q.z-.26,'plant:'+fi);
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
  text(lost?'守卫追上了你，已种下的植物都还在。':win?'转生保留图鉴，永久提升 25% 产金和 15% 训练效率。':'找到种袋，长按取走，再冲回安全线内存入背包。',x,t+104,21);
  text(lost?'试试早点往回跑，或先升级跑步机提升速度！':'带回 '+S.delivered+' 袋   ·   发现 '+Object.keys(S.seen).length+' 种植物   ·   转生 '+S.stars+' 次',x,t+148,18,green);
  button(x-282,t+198,264,62,lost?'再试一次':'继续游戏',()=>lost?reset(true):panel(''),'#ffda5b',23);
  button(x+18,t+198,264,62,win?'转生并重新出发':lost?'回家去训练':'回到家园',()=>{if(win)Object.assign(S,{cash:0,speed:0,trainer:0,land:3,bagCap:5,world:0,bags:[],plots:[],field:null,fields:{},cleared:{},train:0,stars:S.stars+1});reset(false);if(lost)panel('shop')},'#c0e8aa',20)
 }
 if(msgT>0){let mw=Math.min(W-80,message.length*20+48);box(x-mw/2,t+h+10,mw,38,17,'#18382eee');text(message,x,t+h+29,Math.min(18,(mw-18)/message.length),white)}
}
function recenter(){camGoal=null;if(mode==='shop'){yaw=2.25;pitch=.28;zoom=6.2}else{yaw=0;pitch=.42;zoom=11.5}pan=pinch=null}
let worldHits=[];
function markers(){worldHits=[];if(mode==='shop')return;
 function marker(t,x,z,height,col,fn){
  let q=project(x,z,height);
  for(let k=0;k<4&&worldHits.some(u=>Math.abs(q.x-u.x)<96&&Math.abs(q.y-u.y)<32);k++)q.y-=34;
  if(!q.visible||q.y<top+87||q.y>H-80||q.x<90||q.x>W-90)return false;
  if(q.x<safe+165&&q.y<top+225||q.x>W-safe-147&&q.y<top+265)return false;
  label(t,q.x,q.y,col);poly([q.x-7,q.y+16,q.x+7,q.y+16,q.x,q.y+24],white);
  if(fn)worldHits.push({x:q.x,y:q.y,fn});return true
 }
 const bs=fieldBags();
 if(carrying){
  const safeZ=zoneStart(carrying.w);
  let d=Math.max(1,Math.ceil(P.z-safeZ)),visible=marker('安全线  '+d+'m',0,safeZ,1.08,'#057e86',()=>go(0,safeZ-1.8,'home'));
  if(!visible&&d>1){
   const a=Math.atan2(-P.x,safeZ-P.z)-yaw,bx=W/2,by=H-135;
   box(bx-86,by-20,172,40,20,'#153932dd',white,2);
   at(bx-61,by,1,()=>poly([0,-13,10,10,0,6,-10,10],gold),a);
   text('安全线 '+d+'m',bx+13,by,18,white)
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
 function signCard(x,y,w,h,sc,fn){
  at(x,y,sc,()=>{
   box(-w/2,-h/2+3,w,h,12,'#5d351a','#3a2110',2.2);
   box(-w/2,-h/2,w,h,12,'#f7dfad','#734424',2.6);
  });
  if(fn)worldHits.push({x,y,hw:w*sc/2+4,hh:h*sc/2+4,fn});
 }
 // Farm Standing Upgrade Signboard
 if(!carrying&&P.z<18){
  let sq=project(landSign.x,landSign.z,1.78);
  if(sq.visible&&sq.d<36&&sq.y>top+82&&sq.y<H-84&&sq.x>safe+145&&sq.x<W-safe-135){
   const sc=clamp(11.5/sq.d,.72,1.15),price=landPrice(),canBuy=S.land<6&&S.cash>=price;
   signCard(sq.x,sq.y,154,78,sc,upgradeLand);
   at(sq.x,sq.y,sc,()=>{
    text('农田 Lv.'+(S.land-2)+' ('+S.land+'/6)',0,-22,14,'#5a3319');
    text(S.land<6?'升级至 Lv.'+(S.land-1)+' (+1 块田)':'已达最高等级',0,-5,11.5,'#784826');
    box(-64,6,128,26,9,S.land>=6?'#8ed37c':canBuy?'#4bd44b':'#ead8ad',ink,1.8);
    if(S.land<6&&canBuy)coin(-44,19,.52);
    text(S.land>=6?'已满级':num(price)+' 金币',S.land<6&&canBuy?8:0,19,12.5,S.land>=6||canBuy?white:'#5a3319',S.land>=6||canBuy?'#1f5e24':null);
   });
  }
  // Treadmill Standing Upgrade Signboard
  let tq=project(treadmillSign.x,treadmillSign.z,1.78);
  if(tq.visible&&tq.d<36&&tq.y>top+82&&tq.y<H-84&&tq.x>safe+145&&tq.x<W-safe-135){
   const sc=clamp(11.5/tq.d,.72,1.15),cost=trainerPrice(),canBuy=S.cash>=cost;
   signCard(tq.x,tq.y,154,78,sc,upgradeTrainer);
   at(tq.x,tq.y,sc,()=>{
    text('跑步机 Lv.'+(S.trainer+1),0,-22,14,'#5a3319');
    text('下级 Lv.'+(S.trainer+2)+' · ×'+(1+(S.trainer+1)*.75).toFixed(2),0,-5,11.5,'#784826');
    box(-64,6,128,26,9,canBuy?'#4bd44b':'#ead8ad',ink,1.8);
    if(canBuy)coin(-44,19,.52);
    text(num(cost)+' 金币',canBuy?8:0,19,12.5,canBuy?white:'#5a3319',canBuy?'#1f5e24':null);
   });
  }
 }
 // Stitched Biome Gate Archway Signboards
 for(let w=Math.max(1,S.world);w<=Math.min(12,S.world+2);w++){
  let gq=project(0,zoneStart(w),3.65);
  if(gq.visible&&gq.d<78&&gq.y>top+68&&gq.y<H-84&&gq.x>safe+100&&gq.x<W-safe-100){
   const sc=clamp(16/gq.d,.48,1.05),ok=speed()>=recSpeed(w);
   at(gq.x,gq.y,sc,()=>{
    box(-90,-36+3,180,72,12,'#5d351a','#3a2110',2.2);
    box(-90,-36,180,72,12,'#c98c4b','#6b3e1f',2.6);
    text(worlds[w],0,-18,17,'#ffe15a','#4d2710');
    text('推荐速度 '+recSpeed(w).toFixed(1)+' m/s',0,4,13.5,ok?'#74ff6b':'#ff4a3d','#2b140d');
    if(gq.d<42)text(realms[w][0]+' · '+guardSpeed(w).toFixed(1)+' m/s',0,23,11.5,'#fff5d6','#4d2710');
   });
   worldHits.push({x:gq.x,y:gq.y,hw:90*sc,hh:36*sc,fn:()=>go(0,zoneStart(w)+3.5,'')});
  }
 }
 if(!carrying&&P.z<12){
  marker('我的田园',-8.8,1.45,1.98,green,()=>{if(S.bags.length||ripe()>=0)action();else panel('bag')});
  marker('跑步训练',treadmillPos.x,treadmillPos.z,2.3,'#215c77',()=>{if(dist(treadmillPos.x,treadmillPos.z)<2.5)panel('shop');else go(treadmillPos.x-1.45,treadmillPos.z-.7,'train')});
  for(let i=0;i<S.land;i++){let p=S.plots[i];if(!p)continue;let a=plot(i),q=project(a.x,a.z,1.82);
   if(q.visible&&q.y>top+90&&q.y<H-115)text(p.open?'+'+num(p.value)+'/秒':p.left>0?Math.ceil(p.left)+'s':'开花！',q.x,q.y,17,white,ink)}
 }
 // Guard alert/patrol label
 const gObj=carrying?guards[carrying.w]:guards[S.world];
 const gLabelH=3.5+gObj.w*.14;
 let gq=project(gObj.x,gObj.z,gLabelH);
 for(let k=0;k<3&&worldHits.some(u=>Math.abs(gq.x-u.x)<104&&Math.abs(gq.y-u.y)<32);k++){if(gq.y-34>top+86)gq.y-=34;else gq.y+=34}
 if(gq.visible&&gq.y>top+80&&gq.y<H-80){
  if(carrying){
   const distG=Math.hypot(P.x-gObj.x,P.z-gObj.z);
   const jx=distG<6?sin(clock*35)*3:0;
   label('! 追击中 '+distG.toFixed(1)+'m',gq.x+jx,gq.y,'#e62218');
   text('!',gq.x+jx,gq.y-28,28,'#ff3528',white);
  }else{
   label(realms[gObj.w][0]+' '+guardSpeed(gObj.w).toFixed(1)+' m/s',gq.x,gq.y,speed()<guardSpeed(gObj.w)+.35?'#b83227':'#4e3d36');
  }
 }
 chaseTension();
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
 if(!carrying&&near(landSign.x,landSign.z,1.45,52)){upgradeLand();return}
 if(!carrying&&near(treadmillSign.x,treadmillSign.z,1.45,52)){upgradeTrainer();return}
 if(!carrying&&(near(treadmillPos.x,treadmillPos.z,.6,68)||near(treadmillPos.x,treadmillPos.z,1.5,58))){if(dist(treadmillPos.x,treadmillPos.z)<2.5)panel('shop');else go(treadmillPos.x-1.45,treadmillPos.z-.7,'train');return}
 if(!carrying)for(let i=0;i<S.land;i++){
  let a=plot(i),p=S.plots[i];
  if(Math.abs(q.x-a.x)<1.2&&Math.abs(-q.z-a.z)<1.2||p&&near(a.x,a.z,1,33)){
   go(a.x+1.25,a.z-.26,p?(p.open?'':'open:'+i):'plant:'+i);
   if(p&&p.open)tell('靠近后长按卖出，可得 '+p.value*12+' 金币');return
  }
 }
 go(clamp(q.x,-WORLD_HALF_W,WORLD_HALF_W),clamp(-q.z,-10.2,zoneEnd(12)-1.5))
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
  zoom=clamp(pinch.zoom*pinch.base/Math.max(1,Math.hypot(pinch.x-pan.x,pinch.y-pan.y)),4.5,18);return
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
 if(k==='p'||k==='escape'){if(mode==='lost'||mode==='win')reset(mode==='lost');else panel(mode?'':'pause');return}
 if(mode==='shop'){
  if(k==='c')camGoal={yaw:2.25,pitch:.28,zoom:6.2};
  else if(['enter','e','w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k))panel('');
  return
 }
 if(mode){if(k==='enter')mode==='lost'?reset(true):panel('');return}
 if(k==='c')recenter();if(k==='e')action();if(k===' ')jump();if(k==='m'&&!carrying)panel('map');if(k==='b'&&!carrying)panel('bag');if(k==='f'&&!carrying)panel('refresh');if(k>='1'&&k<='8'&&S.bags[+k-1])selectedBag=+k-1
}
function state(){return {camera:{yaw,pitch,zoom,eye:[eye.x,eye.y,eye.z]},selfId:'player-1',players:{'player-1':{connected:true,x:P.x,y:P.y,z:P.z}},phase:contextLost?'loading':mode==='lost'?'lost':mode==='win'?'won':mode||'playing',result:mode||null,carrying:!!carrying,carriedBag:carrying,bag:S.bags.length?S.bags[clamp(selectedBag,0,S.bags.length-1)].w:null,bags:S.bags.slice(),bagCap:S.bagCap,selectedBag,fieldBags:fieldBags().map(b=>({...b})),popups:popups.length,world:S.world,guardian:realms[S.world][0],guardSpeed:guardSpeed(),obstacles:obstacles().length,land:S.land,landCost:landPrice(),trainer:S.trainer,trainerCost:trainerPrice(),tooSlow:!inHome()&&S.world>=1&&speed()<recSpeed(S.world),chaseDanger,zoneStart:zoneStart(S.world),inHome:inHome(),landmark:realms[S.world][1],elevation:0,cash:S.cash,plots:S.plots,level:S.speed,delivered:S.delivered,action:context()[0],income:income(),sound:S.sound,train:S.train,training:mode==='shop',speed:speed()}}
const api={getState:state,getStats:()=>({fps:Math.round(1/dtAvg),drawCalls:draws,triangles:tris,entities:50+fx.length,tick}),sendAction:a=>{if(a.type==='restart')reset();if(a.type==='act')action();if(a.type==='release')held=false;if(a.type==='jump')jump();return state()},runSelfTests:()=>({finite:[P.x,P.z,S.cash,heightAt(P.z),eye.x,eye.y,eye.z].every(Number.isFinite),bounded:Math.abs(P.x)<=WORLD_HALF_W+.5,validLand:S.land>=3&&S.land<=6,validBag:S.bags.length<=S.bagCap,validField:fieldBags().length===5,noDoubleBag:!carrying||S.bags.length<S.bagCap}),tuning:{get:()=>({...cfg}),set:v=>{for(let k in cfg)if(Number.isFinite(v[k])&&v[k]>0)cfg[k]=v[k]}}};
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
 canvas.onwheel=e=>{e.preventDefault();if(!mode||mode==='shop'){camGoal=null;zoom=clamp(zoom*Math.exp(clamp(e.deltaY,-100,100)*.0018),4.5,18)}};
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
