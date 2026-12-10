// Heights, trail widths, landmarks and the moving cast share one coordinate system.
// Z is positive along the route. Local models face +Z in renderer space.
const realms=[
 ['牧羊犬','风车与苹果林','#d4f1ff','#7ccaed','#9ad661','#eaba76','#8fc857',0,0,0],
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
const realm=()=>realms[S.world];
function route(z){
 const [,,,,,,,rise,bend,width]=realm(),u=clamp((z-2.65)/(D()-5.3),0,1),t=u*u*(3-2*u),a=sin(t*PI);
 if(!S.world)return {x:0,y:0,w:9.6};
 const bridge=[4,5,8,11,12].includes(S.world);
 const x=bend*sin(PI*2*t)*.72+sx()*t*.42;
 const y=rise*t+([2,3,6,8,11].includes(S.world)?.48:.18)*a*a;
 const w=10.1-(10.1-width)*Math.min(1,a*(bridge?2.15:1.45))+(S.world===8?.81*cos(6*PI*t)*a:0);
 return {x,y,w}
}
const heightAt=z=>route(z).y;
function confine(x,z){
 if(!S.world)return clamp(x,-9.1,9.1);
 let r=route(z);return clamp(x,Math.max(-9.1,r.x-r.w+.38),Math.min(9.1,r.x+r.w-.38))
}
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
function floatingIsle(x,z,y,k,f,decor){
 place(x,z,k,()=>{cyl(0,-1.296,0,.38,2.6,6.74,'#594c88',0,0,0,7);cyl(0,0,0,2.62,.415,1,f,0,0,0,7);decor()},.22,y)
}
function seaBed(end,random){
 const i=S.world,sky=['','#e39759','#92cbe0','#238963','#21bad7','#ff5017','#ee83b7','#372569','#101632','#392c53','#338eb4','#eed9f3','#e53d18'][i];
 if(i!==8&&i!==11)block(0,-1.021,-10,166,.88,162,sky);
 if(i===4||i===5||i===12||i===10){
  for(let k=0;k<180;k++)block(random()*64-32,-.56,random()*56-40,.3+random()*3,.034,.06+random()*.26,i===4?'#8cfcf1':i===10?'#4fd2de':k%2?sunny:'#ffac1b',0,random()*.4)
 }
 for(let j=0;j<24;j++){
  let a=j*TAU/24,x=cos(a)*(29+random()*7),z=sin(a)*30+end*.5,k=.67+random()*.75;
  if(i===8||i===11){
   if(j%2===0)floatingIsle(x,z,random()*9-2,k,i===8?'#9eb4ee':'#91daab',()=>{if(i===8)crystal(0,.15,0,1.15,aqua);else{cyl(0,1.4,0,.36,2.8,1,cream);rock(0,3.1,0,1.8,1.31,1.67,'#ffc9be')}});
  }else if(i===4){rock(x,-.49,-z,6,2.25*k,6,'#ffdb98');place(x,z,k,palm,0,1.4*k)}
  else if(i===2){spike(x,-1,-z,9,15*k,'#76a2c6');spike(x,7*k-1,-z,4.92,8.13*k,white)}
  else if(i===1){rock(x,-2,-z,10,7*k,8,j%2?'#cf6536':'#f3a542',0,a,.099);cyl(x,3,-z,3,7*k,.58,'#c56636',0,0,0,6)}
  else if(i===7){crystal(x,-1,-z,6*k,j%2?'#5d47ae':'#456cba');spike(x,11,-z,2.44,7,'#473881',PI)}
  else if(i===6){ball(x,0,-z,7,8*k,8,[peach,'#c59bea','#94e6dc'][j%3]);ball(x,4.83*k,-z,6,4*k,6,'#ffe6ed')}
  else{let f=['','','','#247f56','','#512939','','','','#3c2656','#177792','','#481f35'][i];rock(x,-.69,-z,8,k*9,7,f,0,a);if([5,12,9].includes(i))spike(x,0,-z,3.14,14*k,f)}
  if([1,2,3,4,6,11].includes(i)&&j%2===0)for(let s=-1;s<=1;s++)rock(x+s*2.41,(i===11?1:7)+k*2+(s===0?1:0),-z,3.2,1.6,2.8,white)
 }
 if(i===8||i===9||i===7){
  for(let j=0;j<160;j++){let a=random()*TAU,r=24+random()*16;rock(r*cos(a),random()*29-3,r*sin(a)-7,.078,.094,.081,j%3?white:gold)}
  if(i===8){ball(-10,6,-end-10,4.9,4.9,4.9,'#f5ac71');group(mat(-10,6,-end-10,0,.21,.37),()=>{ring(0,0,0,7,.065,'#ffda8b');ring(0,.13,0,6.12,.042,'#f77495')})}
  if(i===9)ball(-8.7,6.4,-end-9,3.35,3.35,3.35,'#ffe69a')
 }
}
function drawTrail(end,random){
 const i=S.world,[,,fog,sky,groundCol,border,road]=realm(),bridge=[4,5,8,11,12].includes(i);
 // Connect cross-sections with a continuous walkable surface and solid banks.
 for(let z=-6;z<end+6;z+=.5){
  let a=route(z),b=route(z+.5),inside=z>=3&&z<end-2.5;
  const strip=(l,r,l2,r2,h,col)=>panel3([l,a.y+h,-z],[r,a.y+h,-z],[r2,b.y+h,-z-.5],[l2,b.y+h,-z-.5],col);
  let edge=bridge&&inside?border:groundCol,ra=inside?Math.min(a.w-.38,i===2?3.12:i===3?1.93:i===10?2.95:2.55):2.36;
  strip(a.x-a.w,a.x+a.w,b.x-b.w,b.x+b.w,0,edge);
  let f=road;
  if(i===4)f=Math.floor(z*2)%2?'#d48d48':'#f4bb76';
  if(i===6)f=['#fff6ce','#ffbad4','#ccfcf0'][Math.abs(Math.floor(z/1.5))%3];
  if(i===8)f=Math.floor(z)%2?'#536794':'#6377a4';
  if(i===11)f=Math.floor(z*2)%4?'#fff2da':'#f3cf99';
  if(i===12||i===5||i===7)f=Math.floor(z*2)%3?road:rgb(road).map(v=>v*.79);
  strip(a.x-ra,a.x+ra,b.x-ra,b.x+ra,.016,f);
  for(let j of [-1,1]){
   let x=a.x+j*a.w,xx=b.x+j*b.w;
   panel3([x,a.y,-z],[xx,b.y,-z-.5],[xx,b.y-1.5,-z-.5],[x,a.y-1.5,-z],border);
   strip(a.x+j*ra,a.x+j*(ra+.095),b.x+j*ra,b.x+j*(ra+.095),.024,i===8?aqua:i===11?gold:border);
   if(inside&&bridge){
    strip(x,x-j*.191,xx,xx-j*.191,.034,[5,12].includes(i)?lava:i===8?aqua:gold);
    if(z%2===1){cyl(x,a.y+.342,-z,.137,.708,.89,border);rock(x,a.y+.749,-z,.168,.166,.166,i===8?aqua:gold)}
   }
   if(inside&&i===8&&z%3===0)block(a.x+j*1.72,a.y+.05,-z,.83,.045,.132,aqua,0,j*.55);
   if(inside&&[1,3,9,10].includes(i))rock(a.x+j*random()*2.2,a.y+.017,-z,.099+random()*.133,.025,.12,i===9?'#ee9233':cream)
  }
 }
 block(0,.006,0,19.9,.028,2,road);
 if(i===8||i===11)for(let j of [-1,1]){floatingIsle(8*j,6.45,1.1,1.05,i===11?'#bce9a2':'#8994bb',()=>{if(i===8)crystal(0,.22,0,1.14,aqua);else pine()});floatingIsle(12*j,end-4,-.32,1.53,road,()=>{crystal(0,.2,0,1.15,i===8?'#b988ff':gold)})}
}
