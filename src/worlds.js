// Heights, trail widths, landmarks and the moving cast share one coordinate system.
// Z is positive along the route. Local models face +Z in renderer space.
const realms=[
 ['牧羊犬','风车与苹果林','#d4f1ff','#7ccaed','#8ed35b','#eaba76','#8fc857',0,0,0],
 ['金甲蝎','日落金字塔','#ffe3a8','#f5844d','#efab59','#ba6539','#ffdd85',.72,-1.7,8.8],
 ['雪怪','极光冰堡','#d2efff','#679de2','#edfbff','#5ab8d6','#b6eefb',1.22,1.25,6.5],
 ['雨林蛙王','藤蔓神庙','#bbefb7','#47bdbc','#85c950','#356f46','#bfa05f',.38,-1.55,5.9],
 ['红钳蟹','灯塔栈桥','#cffffa','#29bbec','#ffe09c','#965b39','#edb15c',.12,1.15,3.65],
 ['熔岩巨像','熔岩石桥','#fb9453','#793455','#633347','#2b2238','#675065',1.16,-1.0,3.55],
 ['奶油兔','糖霜城堡','#ffe4f2','#f49bd7','#ffa8c8','#ff6c9d','#ffe7b6',.63,2.05,7.3],
 ['月晶蝠','水晶拱门','#6051a0','#211644','#7c70bd','#432870','#aa92dd',.5,-1.45,5.4],
 ['巡星机器人','轨道发射站','#23224e','#090b27','#6972a0','#25325e','#97abc9',.86,1.3,3.55],
 ['南瓜幽灵','歪屋墓园','#583b78','#151637','#775387','#463051','#c68664',.44,-1.88,6.3],
 ['水母女王','珍珠珊瑚宫','#259fc0','#0e548a','#5ad8c3','#1d8d9f','#ffe3b3',.31,1.7,7.25],
 ['天马','云上神殿','#ffe8d4','#7dacf7','#b4e3c5','#dfa75c','#fff2d5',1.44,-1.1,4.1],
 ['赤焰巨龙','黑曜龙堡','#ffae69','#63284d','#792d40','#2b1b34','#96505c',1.38,1.6,4.7]
];
const realm=(w=S.world)=>realms[w];
function route(z){return {x:0,y:0,w:WORLD_HALF_W}}
const heightAt=()=>0;
function confine(x){return clamp(x,-WORLD_HALF_W,WORLD_HALF_W)}
function facet(a,b,c,f){
 let ab=new V(...b).sub(new V(...a)),ac=new V(...c).sub(new V(...a)),n=ab.cross(ac).normalize();
 if(n.y<0)n.negate();
 for(let p of [a,b,c])batchData.push(...p,n.x,n.y,n.z,...rgb(f))
}
function panel3(a,b,c,d,f){facet(a,b,c,f);facet(a,c,d,f)}
function beam(a,b,r,f,n=7){
 let d=new V(...b).sub(new V(...a)),mid=new V(...a).lerp(new V(...b),.5);
 let m=new M().compose(mid,new Q().setFromUnitVectors(upAxis,d.clone().normalize()),new V(1,1,1));
 group(m,()=>cyl(0,0,0,r,d.length(),1,f,0,0,0,n))
}
function place(x,z,k,model,angle=0,y=0){group(mat(x,y,-z,angle,0,0,k),model)}
function radial(n,fn){for(let i=0;i<n;i++)group(mat(0,0,0,TAU*i/n),()=>fn(i))}
const ice='#9eeaff',aqua='#42fff6',lava='#ff5c14',sunny='#ffde53',night='#302448',snow='#fffaff',peach='#ff8382',berry='#d5396a';
function spike(x,y,z,r,h,col,lean=0,n=6){cyl(x,y+h*.5,z,r,h,.015,col,0,0,lean,n)}
function crystal(x,y,z,k,f=ice,slant=0){
 group(mat(x,y,z,0,0,slant,k),()=>{cyl(0,.88,0,.409,1.76,.84,f,0,0,0,5);spike(0,1.76,0,.345,.67,snow,0,5);block(.06,.976,.323,.052,1.37,.05,white)})
}
function palm(){
 for(let i=0;i<6;i++)cyl(.5*sin(i*.32),.33+i*.59,0,.269-.016*i,.675,.84,i%2?'#aa5836':'#d48645',0,0,-.24*cos(i*.32),7);
 group(mat(.5,3.74,0),()=>{radial(8,i=>{let f=i%2?'#1b9e64':'#69c839';
  rock(0,.19,1.02,.488,.15,1.26,f,-.13);rock(0,.02,1.957,.36,.113,.737,f,.63)});
  for(let j=-1;j<=1;j++)rock(.253*j,-.19,.25,.23,.292,.26,cocoa)})
}
function pine(){cyl(0,.85,0,.211,1.7,.8,bark);for(let i=0;i<3;i++){
 const r=1.56-i*.294;spike(0,.66+i*.96,0,r,2.55,'#267782',0,9);spike(0,1.03+i*.96,0,r*.91,2.25,'#edfcff',0,9)
}}
function cactus(){cyl(0,1.4,0,.34,2.8,1,'#419765');rock(0,2.8,0,.35,.37,.35,'#58ad69');
 for(let j of [-1,1]){beam([0,1.18+j*.26,0],[.78*j,1.39+j*.26,0],.191,'#3d995c');cyl(j*.74,1.82+j*.26,0,.21,1,.95,'#68b960');rock(j*.74,2.36+j*.26,0,.18,.108,.176,berry)}
 for(let j=0;j<4;j++)rock(sin(j*PI/2)*.124,3.14,cos(j*PI/2)*.124,.147,.142,.125,scarlet)
}
function coral(f){
 for(let j=-2;j<=2;j++){
  let a=[j*.36,.56+.11*(j%2),0],b=[j*.55,1.37+.28*cos(j*4),.16*sin(j*3)];
  beam([0,0,0],a,.134,f);beam(a,b,.108,f);rock(...b,.146,.165,.142,cream);
  if(j%2===0)beam(a,[j*.54+.23,1,-.42],.089,f)
 }
}
function mushroom(f){
 cyl(0,.75,0,.36,1.5,.69,cream);ball(0,1.56,0,1.04,.667,1.04,f);
 radial(7,()=>rock(0,1.98,.756,.142,.116,.14,white))
}
function pumpkin(x,y,z,k){
 group(mat(x,y,z,0,0,0,k),()=>{radial(8,i=>ball(0,.48,.292,.32,.48,.314,i%2?'#ff8c19':'#ec6213'));cyl(0,1,0,.111,.313,.665,'#49722d',0,0,.34);
 for(let j of [-1,1])ball(j*.224,.584,.533,.098,.113,.047,night,0,j*.52,j*.32);
 soft(0,.321,.574,.254,.085,.039,night)})
}
function arch(x,z,y,r,f,t=.132){
 group(mat(x,y,-z),()=>{mesh(geom('arch'+t,()=>new MeshKit.TorusGeometry(1,t,6,32)),0,0,0,r,r,r,f)})
}
function fencePost(x,z,postCol='#915633',capCol='#fff1c5'){
 block(x,.54,z,.22,1.08,.22,postCol);
 block(x,1.12,z,.28,.12,.28,capCol);
}
function fenceRail(x1,z1,x2,z2,col='#a8663a'){
 const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz);
 if(len<.05)return;
 const ry=Math.atan2(dx,dz);
 group(mat((x1+x2)*.5,0,(z1+z2)*.5,ry),()=>{
  block(0,.36,0,.11,.15,len,col);
  block(0,.78,0,.11,.15,len,col);
 });
}
function buildZone(w){
 zoneBlockers[w]=[];
 return batch(()=>{
  let seed=999+w;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const z0=zoneStart(w),z1=zoneEnd(w),midZ=(z0+z1)*.5;
  const [,,,,groundCol,border,road]=realm(w);
  const gAlt=rgb(groundCol).map(v=>v*.955);
  // Continuous wide zone floor and central roadway.
  block(0,-.12,-midZ,32.8,.24,ZONE_LEN,groundCol);
  for(let k=0;k<8;k+=2)block(0,.002,-(z0+(k+.5)*(ZONE_LEN/8)),32.76,.006,ZONE_LEN/8,gAlt);
  block(0,.008,-midZ,7.2,.016,ZONE_LEN,road);
  for(let j of [-1,1]){
   block(j*3.68,.012,-midZ,.16,.018,ZONE_LEN,w===8?aqua:w===11?gold:border);
   block(j*16.45,-.55,-midZ,.4,1.1,ZONE_LEN,border);
  }
  // Wooden perimeter fences along X = +-FENCE_X.
  const step=2.8;
  for(let j of [-1,1]){
   const fx=j*FENCE_X;
   for(let z=z0;z<z1-.1;z+=step){
    fencePost(fx,-z,'#8c512f',w===2?ice:'#fff0c4');
    fenceRail(fx,-z,fx,-Math.min(z1,z+step),'#a8663a');
   }
  }
  // Divider fence and grand wooden gate archway between stitched biomes (w >= 1).
  if(w>=1){
   for(let i=-5;i<6;i++)block(i+.5,.028,-z0,1,.034,.32,'#13e4f2'),block(i+.5,.046,-z0,.7,.014,.09,'#c5ffff');
   for(let j of [-1,1]){
    for(let k=0;k<=6;k++){
     const px=j*(GATE_HALF_W+k*(FENCE_X-GATE_HALF_W)/6);
     fencePost(px,-z0,'#7c4627','#fff0c4');
    }
    fenceRail(j*GATE_HALF_W,-z0,j*FENCE_X,-z0,'#9e5d34');
    // Archway pillars framing the central gate.
    block(j*5.95,2.3,-z0,.56,4.6,.56,'#7c4627');
    block(j*5.95,4.72,-z0,.76,.28,.76,w===8?aqua:w===5||w===12?lava:gold);
   }
   // Suspended wooden gate signboard above the open central archway.
   block(0,3.65,-z0,7.5,1.6,.24,'#6b3e1f');
   block(0,3.65,-z0,7.1,1.28,.28,'#c98c4b');
   block(0,4.52,-z0,12.4,.22,.36,'#8d522c');
  }
  // Seed patch garden bed inside z0 + [13.0, 22.2].
  const pz0=z0+13.0,pz1=z0+22.2,pmid=(pz0+pz1)*.5;
  block(0,.035,-pmid,13.6,.07,9.2,'#6f3e22');
  block(0,.072,-pmid,12.6,.03,8.2,'#854b29');
  for(let j of [-1,1]){
   block(j*6.65,.14,-pmid,.34,.28,9.2,'#9b5b34');
   for(let k=0;k<7;k++){
    const bz=pz0+k*1.52;
    rock(j*6.65,.34,-bz,.38,.34,.38,k%2?'#44a348':'#72c949');
   }
  }
  for(let k=-5;k<=5;k++){
   if(Math.abs(k)>=2)rock(k*1.12,.32,-pz0,.38,.32,.38,k%2?'#44a348':'#72c949');
   rock(k*1.18,.32,-pz1,.38,.32,.38,k%2?'#44a348':'#72c949');
  }
  // Mud puddles in approach lane.
  for(const m of mud(w)){
   ball(m.x,.018,-m.z,1.68,.06,.98,'#7c391d');
   ball(m.x,.052,-m.z,1.38,.045,.76,'#a35526');
   for(let j=0;j<5;j++)rock(m.x+sin(j*2)*.95,.09,-m.z+cos(j)*.42,.1,.04,.09,'#d48a52');
  }
  // Biome obstacles (hay bales / crates / themed blocks).
  const obsMain=['#d69b49','#cf8d4c','#96e3ff','#4b8255','#b87a46','#54364a','#f29bb8','#6f5bb3','#6678ad','#6e4d82','#46b3bd','#e6d5b8','#5c2c3f'][w];
  const obsTrim=['#8a522c','#8f5327','#e6fbff','#2c5736','#784826','#ff6d29','#fff0c4','#9beeff','#42fff6','#ff942e','#ffe3b3','#fff7e0','#ff5c14'][w];
  for(const o of obstacles(w)){
   group(mat(o.x,0,-o.z),()=>{
    soft(0,o.h*.5,0,o.hw*2,o.h,o.hd*2,obsMain);
    for(let j of [-1,1])block(j*(o.hw*.52),o.h*.5,0,.13,o.h+.05,o.hd*2+.06,obsTrim);
    block(0,o.h-.06,0,o.hw*2+.08,.11,o.hd*2+.08,obsTrim);
   });
  }
  // Biome-specific ground scatter on left/right lawns.
  for(let k=0;k<36;k++){
   const side=k%2?1:-1,gx=side*(4.6+random()*10.5),gz=z0+1.8+random()*(ZONE_LEN-3.6);
   if(Math.abs(gx)<7.5&&gz>pz0-1&&gz<pz1+1)continue;
   if(w===1||w===4)rock(gx,.08,-gz,.26+random()*.2,.14,.22,w===1?'#d98b44':'#f3c978');
   else if(w===2||w===7||w===8)crystal(gx,0,-gz,.28+random()*.15,w===8?aqua:w===7?'#a078ff':ice,(random()-.5)*.25);
   else if(w===9)pumpkin(gx,0,-gz,.45);
   else{
    for(let u of [-1,1])rock(gx+.08*u,.12,-gz,.06,.16,.05,k%2?groundCol:'#4fa83c',0,0,-u*.4);
    if(k%3===0)rock(gx,.26,-gz,.11,.1,.09,[cream,'#ff9b38','#ff7093'][k%3]);
   }
  }
  buildZoneLandmarks(w,random);
 });
}
