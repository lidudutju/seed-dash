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
 // Chestnut fur, cream cheek tufts and a sculpted dark eye mask.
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
const treadmill=mat(4.8,0,-1,-.35),treadmillSlat=batch(()=>block(0,0,0,1.4,.021,.034,'#73989c')),treadmillLed=batch(()=>block(0,0,0,.091,.186,.028,white));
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
let worldKey='',landscape,far,blockers=[],pal,wheelX,wheelZ;
function makeWorld(){
 for(const g of [landscape,far,sentinel,...limbs])if(g){gl.deleteBuffer(g.b);meshes.delete(g)}
 bakeSentinel();
 pal=palettes[S.world].slice();if(S.world)pal[0]=realm()[3];
 skyTint.splice(0,3,...(S.world?rgb(realm()[2]):[.82,.944,.985]));worldKey=S.world+':'+S.land;blockers=[];
 let seed=999+S.world;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 let end=D();wheelX=-6.5;wheelZ=-end-7.24;
 function tree(x,z,k,i){
  blockers.push([x,z,.96*k,3.95*k]);
  group(mat(x,0,z,random()*TAU,0,0,k),()=>{
   cyl(0,1,0,.286,2,.66,bark,0,0,0,7);
   if(S.world===1||S.world===5){
    cyl(0,1.47,0,.41,2.94,1,pal[3]);rock(0,2.95,0,.415,.38,.414,pal[3]);
    for(let j of [-1,1]){block(.48*j,1.41+j*.24,0,.85,.33,.32,pal[3]);cyl(.76*j,1.92+j*.24,0,.188,1.22,1,pal[3])}rock(0,3.36,0,.21,.27,.24,'#ff6951');return
   }
   if(S.world===2||i%4===1){
    for(let l=0;l<3;l++){cyl(0,1.99+l*.81,0,1.45-l*.227,1.8,.045,l%2?'#449755':pal[3],0,0,0,9);if(S.world===2)cyl(0,2.31+l*.81,0,1.29-l*.227,1.49,.02,white,0,0,0,9)}return
   }
   rock(0,2.462,0,1.734,1.526,1.65,pal[3],.22,.31,.15);
   for(let j=0;j<4;j++){let a=j*PI/2;rock(.743*cos(a),2.93+random()*.33,.743*sin(a),1.047,1.028,1.071,j%2?pal[4]:pal[2],.4,a,.2)}
   rock(0,3.77,0,1.22,.934,1.22,pal[4],.3,.1,.2);
   for(let j=0;j<6;j++){let a=j*TAU/6;rock(1.536*cos(a),2.53+random()*.55,1.536*sin(a),.162,.182,.162,j%3?'#ff5431':'#ffbd28')}
  })
 }
 function cottage(x,z,k,rot){
  blockers.push([x,z,3.33*k,5*k]);
  group(mat(x,0,z,rot,0,0,k),()=>{
   block(0,1.43,0,5.6,2.86,4.22,'#fce2a1');block(0,.28,0,5.82,.56,4.38,'#b9784b');
   for(let j of [-1,1]){
    block(j*1.44,3.65,0,3.725,.237,5.16,'#d94b31',0,0,-j*.57);
    block(j*1.44,3.65,2.6,3.77,.246,.104,cream,0,0,-j*.57);
    for(let i=0;i<4;i++)block(j*(.415+i*.8),4.4-i*.509,0,.13,.126,5.12,'#ee6740');
    block(j*1.72,1.72,2.14,1.124,1.124,.16,'#734435');block(j*1.72,1.73,2.235,.915,.9,.06,'#66bfd3');
    block(j*1.72,1.73,2.29,.06,.96,.04,cream);block(j*1.72,1.73,2.29,.96,.06,.04,cream);
    block(j*1.72,1.083,2.297,1.39,.221,.48,bark);
    for(let i=-2;i<=2;i++)rock(j*1.72+i*.235,1.29,2.33,.147,.162,.167,i%2?scarlet:gold);
    block(j*2.77,1.5,2.15,.21,3,.209,bark)
   }
   for(let i=0;i<13;i++)block(0,2.8+i*.151,0,Math.max(.2,5.6-i*.439),.16,4.17,'#f4bc67');
   block(0,1.16,2.19,1.462,2.32,.18,'#704334');block(0,1.1,2.3,1.227,2.19,.094,'#398c86');ball(.37,1.04,2.4,.08,.08,.08,gold);
   block(1.722,4.101,-1.16,.734,1.97,.712,bark);block(1.722,5.06,-1.16,.91,.22,.91,cream)
  })
 }
 far=batch(()=>{
  if(S.world){seaBed(end,random);return}
  block(0,-.258,-8,154,.41,154,pal[2]);
  for(let i=0;i<30;i++){let a=i*TAU/30,r=32+random()*15;
   rock(cos(a)*r,-1,sin(a)*r-8,10+random()*6,4+random()*9,10,i%2?'#75b693':'#57a58c',0,a,.08);
   if(i%2===0)for(let j=-1;j<=1;j++)rock(cos(a)*44+j*2.88,10+sin(i*3)*3+(j===0?1:0),sin(a)*44-10,4.5,1.75+random(),3.23,'#fffef5')
  }
 });
 landscape=batch(()=>{
  if(S.world){drawTrail(end,random);landmarks(end,random)}else{
  block(0,-.104,-end*.5,24,.208,end+14,pal[1]);
  for(let i=-6;i<end+6;i+=2)block(0,.001,-i,23.98,.004,1.01,rgb(pal[1]).map(v=>v*.965));
  block(0,.004,-end/2,4.55,.016,end+9,pal[5]);block(0,.005,0,22,.018,2.02,pal[5]);
  for(let j of [-1,1]){block(j*2.261,.013,-end/2,.094,.012,end+9,'#e3b974');for(let i=0;i<27;i++)rock(j*(2.29+random()*.3),.012,4-random()*(end+8),.18,.015,.16,pal[5])}
  for(let i=0;i<138;i++)rock((random()-.5)*4.42,.016,4-random()*(end+8),.04+random()*.094,.008,.067,i%2?'#eabf7d':'#fff0b2');
  }
  for(let i=0;i<S.land;i++){
   let a=plot(i),x=a.x,z=-a.z;
   soft(x,.111,z,2.297,.233,2.135,'#855036');block(x,.211,z,2.11,.092,1.93,'#9b5432');
   for(let j of [-1,1]){
    block(x+j*1.065,.254,z,.124,.235,2.128,'#c98342');block(x,.266,z+j,2.224,.224,.124,'#e6a758');
    for(let k of [-1,1])block(x+j*1.07,.267,z+k,.188,.361,.188,'#97522f')
   }
   for(let j=-1;j<=1;j++)soft(x,.251,z+.586*j,1.88,.189,.421,'#b66c3c')
  }
  for(let a of mud())group(mat(0,heightAt(a.z)+.021,-a.z,0,Math.atan(heightAt(a.z+.5)-heightAt(a.z-.5))),()=>{a={x:a.x,z:0};ball(a.x,.017,-a.z,1.495,.058,.886,'#944626');ball(a.x,.05,-a.z,1.25,.046,.676,'#b5612c');for(let j=0;j<5;j++)rock(a.x+sin(j*2)*.88,.09,-a.z+cos(j)*.38,.09,.038,.082,'#e0995d')})
  for(let i=-10;i<10;i++){block(i+.5,.036,-2.15,.994,.041,.295,'#13e4f2');block(i+.5,.062,-2.15,.681,.017,.071,'#c5ffff')}
  if(!S.world)for(let j of [-1,1]){
   for(let i=0;i<13;i++){let z=6.8-i*3.35;tree(j*(11.38+random()*1.63),z,.77+random()*.46,i)}
   for(let i=0;i<9;i++)tree(j*(16+random()*5),9-i*5,1.27+random()*.42,i);
   for(let i=0;i<6;i++)tree(j*(2.4+3*i),-end-12-random()*3,1+random()*.34,i);
   for(let i=0;i<5;i++)tree(j*(5+3.5*i),12+random()*4,1+random()*.35,i);
   for(let i=-4;i<=end+5;i+=2.25){
    let x=j*9.7;block(x,.536,-i,.188,1.072,.188,'#fff1c3');cyl(x,1.15,-i,.171,.175,.07,'#f9c074',0,PI/4,0,4);
    for(let h of [.34,.776])block(x,h,-i-1.125,.116,.162,2.25,'#fff0c5')
   }
   for(let i=0;i<7;i++){let x=j*(3.59+i*.935);block(x,.421,4.6,.134,.842,.134,cream);block(x,.43,4.6,.96,.133,.112,cream)}
   for(let i=0;i<62;i++){
    let x=j*(2.76+random()*6.74),z=-3-random()*(end+1.2);
    if(mud().some(a=>Math.hypot(a.x-x,a.z+z)<1.75))continue;
    for(let u of [-1,1])rock(x+.072*u,.124,z,.05,.156,.04,i%2?pal[3]:'#57ae41',0,0,-u*.43);
    if(i%3===0){rock(x,.27,z,.104,.101,.082,[cream,'#ffa62a','#ff7093'][i%7%3]);rock(x,.33,z,.054,.053,.043,gold)}
   }
   for(let i=0;i<7;i++)rock(j*(6.2+random()*2.22),.22,-5-i*2.8,.374,.35,.358,pal[3]);
   let x=j*5.68;
   cyl(x,1.96,-6.9,.084,3.92,1,bark);ball(x,3.99,-6.9,.147,.147,.147,gold);
   for(let i=0;i<10;i++){
    let px=x+j*i*.49,y=3.83-.49*sin(i*.35);
    block(px,y,-6.9,.53,.044,.041,cocoa,0,0,-j*.32*cos(i*.35));
    cyl(px,y-.24,-6.9,.015,.503,16,[scarlet,white,'#ffd033','#1bc9b0'][i%4],0,0,0,4)
   }
  }
  if(!S.world){cottage(0,13.4,1.1,PI);cottage(8.45,-end-6.71,.862,-.53);
  group(mat(wheelX,0,wheelZ),()=>{
   cyl(0,2.99,0,2.123,5.98,.64,'#fff4cd',0,0,0,16);cyl(0,6.95,0,1.91,2.32,.039,'#df4227',0,0,0,16);
   for(let h of [.32,3.65,5.73])cyl(0,h,0,2.21-h*.128,.186,1,'#bd6a33',0,0,0,16);
   soft(0,1,2.022,1.21,2.17,.33,'#663729');block(0,3.02,1.761,.7,.82,.116,'#49829c')
  });blockers.push([wheelX,wheelZ,2.15,7.45])}
  group(treadmill,()=>{
   soft(0,.161,0,1.923,.318,2.554,'#244958');block(0,.334,0,1.433,.092,2.348,'#445864');
   for(let j of [-1,1]){soft(j*.852,.345,0,.21,.252,2.53,'#fff3cb');block(j*.777,.918,-.86,.154,1.377,.156,'#276d7c',-.19);soft(j*.777,1.521,-.522,.179,.163,1.144,'#20465a')}
   soft(0,1.656,-.889,1.622,.564,.25,'#fff1c9',-.29);block(0,1.69,-.734,1.287,.37,.09,'#224550',-.29)
  })
  const obsMain=['#d69b49','#cf8d4c','#96e3ff','#4b8255','#b87a46','#54364a','#f29bb8','#6f5bb3','#6678ad','#6e4d82','#46b3bd','#e6d5b8','#5c2c3f'][S.world];
  const obsTrim=['#8a522c','#8f5327','#e6fbff','#2c5736','#784826','#ff6d29','#fff0c4','#9beeff','#42fff6','#ff942e','#ffe3b3','#fff7e0','#ff5c14'][S.world];
  for(const o of obstacles())group(mat(o.x,heightAt(o.z),-o.z,0,Math.atan(heightAt(o.z+.5)-heightAt(o.z-.5))),()=>{
   soft(0,o.h*.5,0,o.hw*2,o.h,o.hd*2,obsMain);
   for(let j of [-1,1])block(j*(o.hw*.52),o.h*.5,0,.11,o.h+.04,o.hd*2+.05,obsTrim);
   block(0,o.h-.05,0,o.hw*2+.06,.10,o.hd*2+.06,obsTrim)
  });
  group(mat(landSign.x,0,-landSign.z,.28),()=>{
   block(0,.62,0,.16,1.24,.16,bark);
   soft(0,1.36,0,1.56,.92,.14,'#8c5530');
   block(0,1.36,.055,1.38,.74,.06,'#f7dfad')
  });
  group(mat(portalSign.x,heightAt(portalSign.z),-portalSign.z,-.42),()=>{
   for(let j of [-1,1])block(j*1.02,1.12,0,.20,2.24,.20,bark);
   soft(0,1.68,0,2.56,1.36,.16,'#7d4b2d');
   block(0,1.68,.065,2.28,1.10,.07,S.world<12?palettes[S.world+1][5]:'#ffe184')
  })
 })
}
function bagTint(r){
 return r===5?[.58+.42*sin(clock*5),.58+.42*sin(clock*5+2.09),.58+.42*sin(clock*5+4.18)]:rgb(rarityBag[r]||rarityBag[0])
}
function compose(){
 submit(far,I,undefined,false);submit(landscape);if(!S.world)submit(millWheel,mat(wheelX,5.37,wheelZ+1.96,0,0,clock*.48));
 const training=mode==='shop',running=training&&mountT>=1;
 for(let i=0;i<12;i++){let z=-1.08+(i*.18+beltPos)%2.16;submit(treadmillSlat,child(treadmill,0,.388,z))}
 let lit=Math.floor(S.train*8+(training?.99:0));
 for(let j=0;j<8;j++){let col=levelFlash>0?[1,.88,.28]:j<lit?(running&&j===lit-1?[.75+.2*sin(clock*14),1,.35]:[.59,.94,.20]):[.23,.49,.52];submit(treadmillLed,child(treadmill,-.49+.135*j,1.706,-.676,0,-.29),col)}
 let run=running?sin(runPhase):P.moving?sin(P.step):0,dy=Math.abs(run)*(running?.09:.063)+sin(clock*3)*.014;
 let body;
 if(training&&mountT<1&&mountFrom){
  let u=mountT*mountT*(3-2*mountT),hop=sin(mountT*PI)*.55;
  let dYaw=Math.atan2(sin((PI-.35)-mountFrom.ry),cos((PI-.35)-mountFrom.ry));
  body=mat(mix(mountFrom.x,4.738,u),mix(heightAt(mountFrom.z)+.042,.432,u)+hop,mix(-mountFrom.z,-.831,u),mountFrom.ry+dYaw*u,.12*sin(mountT*PI),0);
 }else body=training?child(treadmill,0,.432+dy,.18,PI+run*.08,.15+Math.abs(run)*.025):mat(P.x,heightAt(P.z)+P.y+.042+dy,-P.z,heading,P.moving?.103:0,stun*8);
 submit(hero,body);submit(head,child(body,0,1.249,0,sin(clock*1.74)*.054,running?cos(runPhase*2)*.045:0,-run*(running?.065:.056)));
 submit(tail,child(body,0,.433,-.257,sin(running?runPhase*.5:clock*4)*(running?.32:.198)-.49,.24+.12*cos(running?runPhase*.5:clock*4)));
 for(let j of [-1,1]){
  submit(arm,child(body,j*.361,.817,0,0,carrying?-1.039:run*j*(running?.98:.78),j*.13));
  submit(foot,child(body,j*.154,.345,0,0,-run*j*(running?.94:.773)+((P.y>0||(training&&mountT<1))?j*.55:0)))
 }
 if(carrying)submit(bagMesh,child(body,.284,.583,.431,.26,0,-.25,.689),bagTint(carrying.r));
 for(const b of fieldBags()){
  if(b.taken)continue;
  let y0=heightAt(b.z),tCol=bagTint(b.r),hs=(.9+b.r*.11)*(1+.075*sin(clock*3.6+b.id));
  let sc=1.18+b.r*.05,spCol=b.r===5?tCol:rgb(hues[b.r]||hues[0]),dots=2+b.r*2;
  submit(halo,mat(b.x,y0+.079,-b.z,0,0,0,hs),tCol);
  submit(bagMesh,mat(b.x,y0+.233+.087*sin(clock*3.8+b.id),-b.z,.35*sin(clock*2.5+b.id),0,0,sc),tCol);
  for(let i=0;i<dots;i++){
   let a=clock*(1.5+b.r*.2)+i*TAU/dots;
   submit(dotMesh,mat(b.x+(.76+b.r*.05)*sin(a),y0+.834+.53*sin(i*1.8+clock*2),-b.z+(.76+b.r*.05)*cos(a),clock,0,clock,.84),spCol,false)
  }
 }
 if(S.world)drawSentinel();else{
 let stride=carrying?sin(clock*15):sin(clock*3)*.125;
 let dog=mat(G.x,.064+Math.abs(stride)*.083,-G.z,Math.atan2(P.x-G.x,G.z-P.z),carrying?.154:0,0,1.093+S.world*.022);
 submit(dogBody,dog,S.world%3===2?[.82,1.05,1.63]:[1,1,1]);for(let j of [-1,1])submit(paw,child(dog,.256*j,.426,0,0,j*stride*.72))}
 for(let i=0;i<S.land;i++){
  let a=plot(i),p=S.plots[i];if(!p)continue;
  let s=p.open?1:.31+.69*(1-p.left/(cfg.grow+p.w*.45)),m=mat(a.x,.329,-a.z,.161*sin(clock+i),0,.07*sin(clock*2+i),s);
  submit(stalk,m);
  let bCol=p.open?(p.mult===10||p.k===5?bagTint(5):p.mult===3?[1,.774,.112]:rgb(hues[p.k]||hues[0])):[.631,.873,.238];
  submit(bloom,child(m,0,.907,0),bCol);
  if(p.open&&p.k>=2)submit(petal,child(m,0,.91,0));
  if(p.open&&p.k>=4)submit(halo,mat(a.x,.34,-a.z,0,0,0,.92+.06*sin(clock*4+i)),bCol,false)
 }
 for(let f of fx)submit(dotMesh,mat(f.x,heightAt(f.z)+f.y,-f.z,clock*6,0,clock*5,Math.max(.1,f.life*2)),rgb(f.col),false)
}
