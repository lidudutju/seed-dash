// Articulated models. All dimensions are in metres, local forward is +Z.
const cocoa='#54352f',black='#282435',cream='#fff2cf',fur='#bd7950',scarlet='#f04a36',teal='#157e93',lime='#9adc35',bark='#945236';
function bud(x,y,z,size=1){
 group(mat(x,y,z,0,0,0,size),()=>{
 cyl(0,.12,0,.026,.24,.8,'#519139');ball(-.09,.21,0,.145,.062,.075,'#68be28',0,.3,-.62);ball(.081,.25,0,.14,.06,.082,'#a4e437',0,-.2,.75)
 })
}
const hero=batch(()=>{
 ball(0,.66,0,.347,.375,.292,'#ffbb24');soft(0,.52,0,.65,.4,.55,teal);
 for(let j of [-1,1]){
  soft(j*.18,.72,0,.106,.46,.56,teal,0,0,-j*.07);
  ball(j*.18,.736,.277,.046,.048,.028,gold);
 }
 soft(0,.63,-.287,.442,.394,.18,'#693928');soft(0,.66,-.34,.409,.317,.167,'#b86931');
 soft(0,.744,-.407,.425,.141,.08,'#ec9c43');soft(0,.67,-.45,.09,.12,.036,gold);
 ball(0,.905,0,.407,.132,.325,'#c02d29');
 ball(0,.957,0,.429,.117,.34,scarlet);
 soft(.36,.86,-.26,.18,.35,.083,scarlet,-.31,-.2,.72);
 soft(.46,.905,-.24,.15,.325,.073,'#fa6839',-.39,-.3,.94);
});
const head=batch(()=>{
 ball(0,.05,0,.546,.445,.466,fur);
 for(let j of [-1,1]){
  ball(j*.385,.33,0,.186,.202,.131,cocoa,0,0,-j*.41);
  ball(j*.396,.343,.078,.121,.134,.07,'#f6ae83');
  ball(j*.422,-.09,.098,.148,.123,.205,cream,0,0,j*.18);
  ball(j*.211,-.08,.244,.303,.19,.214,cream,0,0,j*.12);
  ball(j*.215,.046,.353,.238,.148,.113,'#463238',0,j*.38,-j*.24);
  ball(j*.189,.058,.446,.065,.09,.039,black);ball(j*.177,.097,.484,.024,.027,.011,white);
  ball(j*.342,-.061,.399,.066,.028,.022,'#ff9480',0,j*.58);
 }
 ball(0,-.067,.425,.157,.121,.1,cream);ball(0,-.028,.52,.082,.054,.045,black);
 ball(-.019,-.013,.561,.021,.01,.006,white);ball(0,-.144,.497,.048,.022,.017,cocoa);
 group(mat(-.025,.354,-.047,.08,-.085,.055),()=>{
  lathe([[0,-.05],[.61,-.05],[.674,-.02],[.696,.016],[.684,.045],[.58,.067],[.448,.076],[.441,.19],[.394,.28],[.305,.32],[0,.333]],'#ffc039');
  cyl(0,.13,0,.465,.104,.982,scarlet,0,0,0,30);
  ring(0,.01,0,.687,.023,'#ffe586');ring(0,.058,0,.61,.014,'#e89e2f');
  bud(.07,.30,0,.96)
 })
});
const tail=batch(()=>{
 for(let i=0;i<6;i++){let r=[.11,.143,.16,.17,.157,.123][i];ball(.048*i,i*i*.014,-i*.112,r,r,r,i===5?cream:i%2?'#c68d5e':'#4d3436')}
});
const arm=batch(()=>{ball(0,-.075,0,.131,.15,.142,'#ffb325');ball(0,-.225,0,.102,.155,.11,fur);ball(0,-.319,.022,.116,.123,.12,cocoa)});
const foot=batch(()=>{soft(0,-.083,0,.223,.256,.226,teal);soft(0,-.223,.038,.238,.19,.317,cocoa);soft(0,-.304,.042,.245,.046,.32,'#3c3034')});
const treadmill=mat(treadmillPos.x,0,-treadmillPos.z,-.35,0,0,.85);
const treadmillSlat=batch(()=>block(0,0,0,1.4,.021,.034,'#73989c')),treadmillLed=batch(()=>block(0,0,0,.091,.186,.028,white));
const bagMesh=batch(()=>{
 lathe([[0,.025],[.32,.025],[.457,.106],[.526,.33],[.481,.597],[.29,.88],[.209,.963],[.31,1.119],[.337,1.218],[.183,1.185],[0,1.146]],white);
 ring(0,.949,0,.222,.22,'#e8e8e8');ring(0,1.014,0,.237,.12,white);
 for(let i=0;i<2;i++)group(mat(0,0,0,i*PI),()=>{
  ball(0,.49,.483,.249,.25,.047,white);bud(0,.367,.543,.88);
  for(let j of [-1,1])ball(j*.24,1.15,0,.09,.123,.139,white,0,0,-j*.33)
 })
});
const dogBody=batch(()=>{
 soft(0,.85,0,1.12,1.19,.91,'#bb6835');ball(0,.81,.344,.399,.479,.181,'#ffdaa0');
 for(let j of [-1,1]){
  ball(j*.571,.845,.054,.189,.373,.22,'#c07538',0,0,j*.14);
  ball(j*.62,.612,.168,.179,.155,.217,'#76432b');
 }
 cyl(0,1.247,0,.653,.177,1,'#e6352b');ball(0,1.158,.641,.153,.17,.045,'#ffce35');
 soft(0,1.824,.04,1.47,1.138,1.136,'#d6853f');
 for(let j of [-1,1]){
  ball(j*.733,2.022,.017,.246,.438,.299,'#6e3b2c',0,0,j*.4);
  ball(j*.316,1.856,.6,.137,.16,.069,cream);ball(j*.282,1.843,.658,.075,.101,.036,black);
  soft(j*.292,2.047,.64,.426,.109,.112,cocoa,0,0,j*.32);
  ball(j*.205,1.572,.563,.323,.213,.185,cream);
 }
 ball(0,1.706,.727,.208,.128,.113,black);
 cyl(0,2.401,.034,.564,.217,.84,'#346274');ball(0,2.336,.451,.616,.058,.331,'#234554');
 ball(0,2.46,.548,.11,.102,.045,gold);
});
const paw=batch(()=>{soft(0,-.145,0,.37,.396,.35,'#8c492d');soft(0,-.305,.062,.421,.224,.502,'#694132')});
const dotMesh=batch(()=>rock(0,0,0,.065,.085,.065,white));
const halo=batch(()=>{ring(0,0,0,1,.044,white);ring(0,.005,0,.904,.018,white)});
const millWheel=batch(()=>{
 for(let i=0;i<4;i++)group(mat(0,0,0,0,0,i*PI/2),()=>{
  block(0,1.68,0,.124,3.42,.144,'#884a2e');block(.295,2.14,0,.524,2.37,.07,'#fff1c5');
  for(let j=0;j<6;j++)block(.27,1.03+j*.446,.044,.555,.043,.05,'#d29451')
 });
 cyl(0,0,.05,.352,.42,1,'#c13d25',PI/2);ball(0,0,.27,.192,.18,.092,gold)
});
const stalk=batch(()=>{cyl(0,.385,0,.042,.77,.82,'#397e3e');for(let j of [-1,1])ball(.198*j,.34,.02,.273,.084,.124,j>0?lime:'#58b834',0,0,.54*j)});
const bloom=batch(()=>{ball(0,0,0,.33,.339,.312,white);bud(0,.27,0,.98)});
const petal=batch(()=>{for(let i=0;i<9;i++)rock(.313*cos(i*TAU/9),.313*sin(i*TAU/9),0,.15,.154,.105,'#ffb723')});
const zoneMeshes=new Array(13);
let homeKey='',homeMesh=null,farMesh=null,homeBlockers=[],blockers=[];
function makeHome(){
 homeKey=String(S.land);
 if(homeMesh){gl.deleteBuffer(homeMesh.b);meshes.delete(homeMesh)}
 homeBlockers=[];
 let seed=777;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function tree(x,z,k){
  homeBlockers.push([x,z,.96*k,3.95*k]);
  group(mat(x,0,z,random()*TAU,0,0,k),()=>{
   cyl(0,1,0,.286,2,.66,bark,0,0,0,7);
   rock(0,2.462,0,1.734,1.526,1.65,'#3d9854',.22,.31,.15);
   for(let j=0;j<4;j++){let a=j*PI/2;rock(.743*cos(a),2.93+random()*.33,.743*sin(a),1.047,1.028,1.071,j%2?'#b2e667':'#6aba4b',.4,a,.2)}
   rock(0,3.77,0,1.22,.934,1.22,'#b2e667',.3,.1,.2);
   for(let j=0;j<6;j++){let a=j*TAU/6;rock(1.536*cos(a),2.53+random()*.55,1.536*sin(a),.162,.182,.162,j%3?'#ff5431':'#ffbd28')}
  })
 }
 function cottage(x,z,k,rot){
  homeBlockers.push([x,z,3.33*k,5*k]);
  group(mat(x,0,z,rot,0,0,k),()=>{
   block(0,1.43,0,5.6,2.86,4.22,'#fce2a1');block(0,.28,0,5.82,.56,4.38,'#b9784b');
   for(let j of [-1,1]){
    block(j*1.44,3.65,0,3.725,.237,5.16,'#d94b31',0,0,-j*.57);
    block(j*1.44,3.65,2.6,3.77,.246,.104,cream,0,0,-j*.57);
    for(let i=0;i<4;i++)block(j*(.415+i*.8),4.4-i*.509,0,.13,.126,5.12,'#ee6740');
    block(j*1.72,1.72,2.14,1.124,1.124,.16,'#734435');block(j*1.72,1.73,2.235,.915,.9,.06,'#66bfd3');
    block(j*1.72,1.083,2.297,1.39,.221,.48,bark);
    block(j*2.77,1.5,2.15,.21,3,.209,bark)
   }
   for(let i=0;i<13;i++)block(0,2.8+i*.151,0,Math.max(.2,5.6-i*.439),.16,4.17,'#f4bc67');
   block(0,1.16,2.19,1.462,2.32,.18,'#704334');block(0,1.1,2.3,1.227,2.19,.094,'#398c86');ball(.37,1.04,2.4,.08,.08,.08,gold);
   block(1.722,4.101,-1.16,.734,1.97,.712,bark);block(1.722,5.06,-1.16,.91,.22,.91,cream)
  })
 }
 function signStand(x,z,ry,trimCol){
  group(mat(x,0,-z,ry),()=>{
   for(let j of [-1,1]){
    block(j*1.05,1.2,0,.22,2.4,.22,'#7a4626');
    block(j*1.05,2.46,0,.3,.14,.3,trimCol);
   }
   soft(0,1.78,0,2.75,1.58,.22,'#6b3e1f');
   block(0,1.78,0,2.48,1.32,.25,'#f7dfad');
   block(0,2.62,0,2.92,.18,.32,trimCol);
  });
 }
 homeMesh=batch(()=>{
  // Wide Home meadow covering Z in [-14, 4.0] (mesh z in [-4.0, 14.0]).
  block(0,-.12,5.0,32.8,.24,18.0,'#8ed35b');
  for(let z=-13;z<4;z+=2)block(0,.002,-z,32.76,.005,1.02,'#88cb56');
  block(0,.008,4.0,7.2,.018,16.0,'#ffe09c');
  block(-6.5,.006,-.4,13.5,.016,6.8,'#ffe09c');
  block(5.5,.006,-.5,10.5,.016,5.2,'#ffe09c');
  for(let j of [-1,1])block(j*16.45,-.55,5.0,.4,1.1,18.0,'#6aba4b');
  // Glowing Cyan Safe Line at Z = SAFE_Z (mesh z = -SAFE_Z).
  for(let i=-15;i<15;i++){
   block(i+.5,.03,-SAFE_Z,1.0,.038,.36,'#13e4f2');
   block(i+.5,.052,-SAFE_Z,.72,.016,.10,'#c5ffff');
  }
  // Perimeter wooden fences on sides and back of Home.
  for(let j of [-1,1]){
   const fx=j*FENCE_X;
   for(let z=-11.5;z<SAFE_Z;z+=2.6){
    fencePost(fx,-z,'#8c512f','#fff1c3');
    fenceRail(fx,-z,fx,-Math.min(SAFE_Z,z+2.6),'#a8663a');
   }
  }
  for(let x=-FENCE_X;x<FENCE_X;x+=2.7){
   fencePost(x,11.5,'#8c512f','#fff1c3');
   fenceRail(x,11.5,Math.min(FENCE_X,x+2.7),11.5,'#a8663a');
  }
  // Spacious raised Farm Plots.
  for(let i=0;i<S.land;i++){
   let a=plot(i),x=a.x,z=-a.z;
   soft(x,.111,z,2.38,.233,2.24,'#855036');block(x,.211,z,2.18,.092,2.02,'#9b5432');
   for(let j of [-1,1]){
    block(x+j*1.11,.254,z,.124,.235,2.22,'#c98342');block(x,.266,z+j*1.05,2.32,.224,.124,'#e6a758');
    for(let k of [-1,1])block(x+j*1.11,.267,z+k*1.05,.188,.361,.188,'#97522f')
   }
   for(let j=-1;j<=1;j++)soft(x,.251,z+.6*j,1.94,.189,.44,'#b66c3c')
  }
  // 3D Treadmill.
  group(treadmill,()=>{
   soft(0,.161,0,1.923,.318,2.554,'#244958');block(0,.334,0,1.433,.092,2.348,'#445864');
   for(let j of [-1,1]){soft(j*.852,.345,0,.21,.252,2.53,'#fff3cb');block(j*.777,.918,-.86,.154,1.377,.156,'#276d7c',-.19);soft(j*.777,1.521,-.522,.179,.163,1.144,'#20465a')}
   soft(0,1.656,-.889,1.622,.564,.25,'#fff1c9',-.29);block(0,1.69,-.734,1.287,.37,.09,'#224550',-.29)
  });
  // Standing 3D Upgrade Signboards for Farm and Treadmill.
  signStand(landSign.x,landSign.z,.32,'#62c954');
  signStand(treadmillSign.x,treadmillSign.z,-.38,'#ff694a');
  // Outer cottages & apple trees framing Home without blocking the stitched forward path.
  cottage(-10,16.5,1.05,PI);cottage(11.5,16.2,.96,-.35);
  for(let j of [-1,1]){
   for(let i=0;i<5;i++)tree(j*(19.5+random()*3.5),10-i*4.2,.95+random()*.4);
   for(let i=0;i<4;i++)tree(j*(4+i*3.8),18+random()*3,1.05+random()*.3);
  }
 });
}
function drawRBox(cx,x,y,w,h,r,fill,stroke,lw=4){
 cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath();
 if(fill){cx.fillStyle=fill;cx.fill()}
 if(stroke){cx.lineWidth=lw;cx.strokeStyle=stroke;cx.stroke()}
}
function drawBoardText(cx,t,x,y,sz,col,border=null,lw=7){
 cx.font='bold '+sz+'px "PingFang SC","Microsoft YaHei",sans-serif';cx.textAlign='center';cx.textBaseline='middle';
 if(border){cx.strokeStyle=border;cx.lineWidth=lw;cx.lineJoin='round';cx.strokeText(t,x,y)}
 cx.fillStyle=col;cx.fillText(t,x,y);
}
function paintUpgradeBoard(cx,w,h,title,sub,btnText,canBuy,maxed){
 cx.clearRect(0,0,w,h);
 drawRBox(cx,6,6,w-12,h-12,24,'#f8e4b6','#734424',8);
 drawBoardText(cx,title,w/2,58,40,'#4a2812');
 drawBoardText(cx,sub,w/2,114,28,'#784826');
 const pillCol=maxed?'#7ecb6e':canBuy?'#44cf44':'#dec898';
 drawRBox(cx,48,148,w-96,76,22,pillCol,'#253d36',5);
 if(!maxed&&canBuy){
  cx.beginPath();cx.arc(106,186,20,0,TAU);cx.fillStyle='#ffdc47';cx.fill();cx.lineWidth=3.5;cx.strokeStyle='#713f23';cx.stroke();
  drawBoardText(cx,'¥',106,187,22,'#8c4d12');
 }
 drawBoardText(cx,btnText,(!maxed&&canBuy)?w/2+18:w/2,187,34,maxed||canBuy?'#fffdf1':'#5a3319',maxed||canBuy?'#1f5e24':null,6);
}
const farmBoard=makeSignBoard(512,256,(cx,w,h,land,price,canBuy)=>{
 paintUpgradeBoard(cx,w,h,'农田  Lv.'+(land-2)+'  ('+land+'/6)',land<6?'升级至 Lv.'+(land-1)+' (+1 块田)':'已达最高等级',land>=6?'已满级':num(price)+' 金币',canBuy,land>=6);
});
const treadmillBoard=makeSignBoard(512,256,(cx,w,h,lv,curR,nxtR,cost,canBuy)=>{
 paintUpgradeBoard(cx,w,h,'跑步机  Lv.'+lv,'+'+fmtSpd(curR)+'/秒 → +'+fmtSpd(nxtR)+'/秒',num(cost)+' 金币',canBuy,false);
});
const zoneBoards=Array.from({length:13},(_,idx)=>idx===0?null:makeSignBoard(512,256,(cx,w,h,ok,rec,gs)=>{
 cx.clearRect(0,0,w,h);
 const bg=idx===12?'#3d1d2d':idx===8?'#1b274a':idx===7?'#2e2257':idx===9?'#2b1e38':'#d99f5b';
 const bd=idx===12?'#ff5c14':idx===8?'#42fff6':idx===7?'#b579fa':idx===9?'#ff8c19':'#6b3e1f';
 const dark=idx===7||idx===8||idx===9||idx===12;
 drawRBox(cx,6,6,w-12,h-12,24,bg,bd,10);
 drawBoardText(cx,worlds[idx],w/2,58,48,'#ffe46b','#3d1d0c',9);
 drawRBox(cx,40,104,w-80,68,20,ok?'#1f6127':'#781915','#23120a',5);
 drawBoardText(cx,'推荐速度 '+rec,w/2,139,34,ok?'#88ff70':'#ff6b5e','#1a0d08',6);
 drawBoardText(cx,realms[idx][0]+' · 速度 '+gs,w/2,208,26,dark?'#fff2cf':'#4a2812',dark?'#201228':null,5);
}));
function submitDoubleSign(board,x,y,z,ry,w,h){
 const m=mat(x,y,-z,ry);
 submitSign(board,child(m,0,0,.155),w,h);
 submitSign(board,child(m,0,0,-.155,PI),w,h);
}
function ensureWorldMeshes(){
 if(!farMesh)farMesh=batch(()=>block(0,-.45,0,220,.2,240,white));
 if(homeKey!==String(S.land))makeHome();
 const cur=zoneAt(P.z),visMin=Math.max(0,cur-1),visMax=Math.min(12,cur+2);
 for(let w=visMin;w<=visMax;w++){
  if(!zoneMeshes[w])zoneMeshes[w]=buildZone(w);
  ensureGuardMesh(w);
 }
 if(carrying)ensureGuardMesh(carrying.w);
}
function bagTint(r){
 return r===5?[.58+.42*sin(clock*5),.58+.42*sin(clock*5+2.09),.58+.42*sin(clock*5+4.18)]:rgb(rarityBag[r]||rarityBag[0])
}
function compose(){
 const cur=zoneAt(P.z),visMin=Math.max(0,cur-1),visMax=Math.min(12,cur+2);
 blockers=P.z<55?homeBlockers.slice():[];
 for(let w=visMin;w<=visMax;w++)blockers=blockers.concat(zoneBlockers[w]);
 const farBase=cur?rgb(realm(cur)[4]):rgb(palettes[0][1]);
 submit(farMesh,mat(0,0,-P.z),farBase.map(v=>v*.88),false,false);
 if(P.z<75)submit(homeMesh,I,[1,1,1],true,true);
 for(let w=visMin;w<=visMax;w++)submit(zoneMeshes[w],I,[1,1,1],true,true);
 if(visMin===0)submit(millWheel,child(wheelM,0,5.37,1.96,0,0,clock*.48));
 const training=mode==='shop',running=training&&mountT>=1;
 if(P.z<55){
  for(let i=0;i<12;i++){let z=-1.08+(i*.18+beltPos)%2.16;submit(treadmillSlat,child(treadmill,0,.388,z))}
  let lit=Math.floor(S.train*8+(training?.99:0));
  for(let j=0;j<8;j++){let col=levelFlash>0?[1,.88,.28]:j<lit?(running&&j===lit-1?[.75+.2*sin(clock*14),1,.35]:[.59,.94,.20]):[.23,.49,.52];submit(treadmillLed,child(treadmill,-.49+.135*j,1.706,-.676,0,-.29),col)}
  const lp=landPrice(),lOk=S.land<6&&S.cash>=lp;
  farmBoard.update(S.land+':'+num(lp)+':'+(lOk?1:0),S.land,lp,lOk);
  submitDoubleSign(farmBoard,landSign.x,1.78,landSign.z,.32,2.46,1.30);
  const tc=trainerPrice(),tOk=S.cash>=tc,cr=trainerRate(S.trainer),nr=trainerRate(S.trainer+1);
  treadmillBoard.update((S.trainer+1)+':'+cr+':'+num(tc)+':'+(tOk?1:0),S.trainer+1,cr,nr,tc,tOk);
  submitDoubleSign(treadmillBoard,treadmillSign.x,1.78,treadmillSign.z,-.38,2.46,1.30);
 }
 for(let w=Math.max(1,visMin);w<=visMax;w++){
  const ok=speedStat()>=recStat(w),zb=zoneBoards[w];
  zb.update(ok?1:0,ok,fmtSpd(recStat(w)),fmtSpd(guardStat(w)));
  for(const mnt of zoneSignMounts[w])submitDoubleSign(zb,mnt.x,mnt.y,mnt.z,mnt.ry,mnt.w,mnt.h);
 }
 let run=running?sin(runPhase):P.moving?sin(P.step):0,dy=Math.abs(run)*(running?.09:.063)+sin(clock*3)*.014;
 let body;
 if(training&&mountT<1&&mountFrom){
  let u=mountT*mountT*(3-2*mountT),hop=sin(mountT*PI)*.55;
  let endV=new V(0,.432,.18).applyMatrix4(treadmill);
  let dYaw=Math.atan2(sin((PI-.35)-mountFrom.ry),cos((PI-.35)-mountFrom.ry));
  body=mat(mix(mountFrom.x,endV.x,u),mix(.042,endV.y,u)+hop,mix(-mountFrom.z,endV.z,u),mountFrom.ry+dYaw*u,.12*sin(mountT*PI),0,PLAYER_SCALE);
 }else if(training){
  body=child(treadmill,0,.432+dy,.18,PI+run*.08,.15+Math.abs(run)*.025,0,PLAYER_SCALE/.85);
 }else{
  body=mat(P.x,P.y+.042+dy,-P.z,heading,P.moving?.103:0,stun*8,PLAYER_SCALE);
 }
 submit(hero,body);submit(head,child(body,0,1.249,0,sin(clock*1.74)*.054,running?cos(runPhase*2)*.045:0,-run*(running?.065:.056)));
 submit(tail,child(body,0,.433,-.257,sin(running?runPhase*.5:clock*4)*(running?.32:.198)-.49,.24+.12*cos(running?runPhase*.5:clock*4)));
 for(let j of [-1,1]){
  submit(arm,child(body,j*.361,.817,0,0,carrying?-1.039:run*j*(running?.98:.78),j*.13));
  submit(foot,child(body,j*.154,.345,0,0,-run*j*(running?.94:.773)+((P.y>0||(training&&mountT<1))?j*.55:0)))
 }
 if(carrying)submit(bagMesh,child(body,.284,.583,.431,.26,0,-.25,.689),bagTint(carrying.r));
 for(let w=visMin;w<=visMax;w++){
  const bs=fieldBags(w);
  for(const b of bs){
   if(b.taken)continue;
   let tCol=bagTint(b.r),hs=(.9+b.r*.11)*(1+.075*sin(clock*3.6+b.id));
   let sc=1.18+b.r*.05,spCol=b.r===5?tCol:rgb(hues[b.r]||hues[0]),dots=2+b.r*2;
   submit(halo,mat(b.x,.079,-b.z,0,0,0,hs),tCol);
   submit(bagMesh,mat(b.x,.233+.087*sin(clock*3.8+b.id),-b.z,.35*sin(clock*2.5+b.id),0,0,sc),tCol);
   if(w<=cur+1)for(let i=0;i<dots;i++){
    let a=clock*(1.5+b.r*.2)+i*TAU/dots;
    submit(dotMesh,mat(b.x+(.76+b.r*.05)*sin(a),.834+.53*sin(i*1.8+clock*2),-b.z+(.76+b.r*.05)*cos(a),clock,0,clock,.84),spCol,false)
   }
  }
  drawGuard(guards[w]);
 }
 if(carrying&&(carrying.w<visMin||carrying.w>visMax))drawGuard(guards[carrying.w]);
 if(P.z<55)for(let i=0;i<S.land;i++){
  let a=plot(i),p=S.plots[i];if(!p)continue;
  let s=p.open?1:.31+.69*(1-p.left/(cfg.grow+p.w*.45)),m=mat(a.x,.329,-a.z,.161*sin(clock+i),0,.07*sin(clock*2+i),s);
  submit(stalk,m);
  let bCol=p.open?(p.mult===10||p.k===5?bagTint(5):p.mult===3?[1,.774,.112]:rgb(hues[p.k]||hues[0])):[.631,.873,.238];
  submit(bloom,child(m,0,.907,0),bCol);
  if(p.open&&p.k>=2)submit(petal,child(m,0,.91,0));
  if(p.open&&p.k>=4)submit(halo,mat(a.x,.34,-a.z,0,0,0,.92+.06*sin(clock*4+i)),bCol,false)
 }
 for(let f of fx)submit(dotMesh,mat(f.x,f.y,-f.z,clock*6,0,clock*5,Math.max(.1,f.life*2)),rgb(f.col),false)
}
