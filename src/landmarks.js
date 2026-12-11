// Flanking landmarks and biome scenery are baked per zone without blocking the stitched corridor.
const zoneBlockers=Array.from({length:13},()=>[]);
let wheelM=mat(24.5,0,-18,-.45);
function buildZoneLandmarks(w,random){
 const z0=zoneStart(w),z1=zoneEnd(w),midZ=(z0+z1)*.5,sides=[-1,1];
 const ocean='#247ea7',moss='#588349',sand='#e9913e',purple='#824eae';
 function at(x,z,k,fn,y=0,a=0,r=1.1){place(x,z,k,fn,a,y);zoneBlockers[w].push([x,-z,r*k,y+4.2*k])}
 function pillar(f,trim){
  cyl(0,2.3,0,.48,4.6,.84,f,0,0,0,9);
  for(let y of [.24,.62,4.22,4.59])cyl(0,y,0,.66,.25,1,trim)
 }
 function spire(f,roof){
  cyl(0,2.15,0,1.31,4.3,.94,f,0,0,0,9);
  for(let y of [.37,3.9,4.44])cyl(0,y,0,1.46,.31,1,roof);
  radial(6,()=>{block(0,2.57,1.23,.4,1.37,.17,w===12?lava:ocean);block(0,2.84,1.328,.39,.08,.08,gold)});
  if(w===10){ball(0,5.29,0,1.57,1.54,1.57,roof);spike(0,6.1,0,.97,1.48,gold);ball(0,7.6,0,.37,.37,.37,white)}
  else{spike(0,4.45,0,1.66,3.65,roof);ball(0,8.08,0,.237,.237,.237,gold);
   if(w===6)for(let y=0;y<3;y++)ring(0,5+y,0,1.39-.43*y,.12,cream);
   if(w===12)for(let j of sides)spike(j*1.27,4.12,0,.36,2.3,black,-j*.26)}
 }
 // Iconic landmark per biome placed on outer flanks (w < 12) or grand terminus (w === 12).
 const side=w%2?-1:1,lx=side*24.5,lz=midZ+2,rot=-side*.36;
 if(w===0){
  wheelM=mat(lx,0,-lz,rot);
  group(wheelM,()=>{
   cyl(0,2.99,0,2.123,5.98,.64,'#fff4cd',0,0,0,16);cyl(0,6.95,0,1.91,2.32,.039,'#df4227',0,0,0,16);
   for(let h of [.32,3.65,5.73])cyl(0,h,0,2.21-h*.128,.186,1,'#bd6a33',0,0,0,16);
   soft(0,1,2.022,1.21,2.17,.33,'#663729');block(0,3.02,1.761,.7,.82,.116,'#49829c')
  });
  zoneBlockers[w].push([lx,-lz,2.3,7.6]);
 }else if(w===1){
  for(let j of sides)at(j*25,lz+(j<0?-3:4),j<0?1.35:.95,()=>{
   for(let l=0;l<11;l++){let bw=11-l;block(0,l*.55,0,bw,.59,bw,l>8?sunny:l%2?sand:'#ffc462')}
   block(0,1.0,5.2,1.9,2.5,1.1,cocoa);block(0,2.3,5.4,2.8,.36,.6,gold)
  },0,-j*.3,4);
 }else if([2,6,10,12].includes(w)){
  let [f,roof,trim]=({2:[ice,'#4174d5',white],6:['#e99461',berry,'#fff9e8'],10:['#ffcfab','#e966a8',aqua],12:['#423047','#201831',lava]})[w];
  const cx=w===12?0:lx,cz=w===12?z1+12:lz,crot=w===12?0:rot;
  at(cx,cz,w===12?1.25:.85,()=>{
   block(0,1.81,0,12,4.45,3,f);block(0,4,0,12.7,.4,3.46,trim);
   for(let n=-5;n<=5;n++){block(n,4.47,0,.62,.76,3.15,f);if(w===6)ball(n,3.84,1.52,.64,.47+.33*cos(n*2),.37,cream)}
   block(0,1.23,1.59,3.34,2.5,.32,night);ball(0,2.38,1.6,1.68,1.56,.24,night);
   for(let j of sides){block(j*1.77,1.23,1.82,.25,2.5,.24,trim);
    for(let n=0;n<4;n++)block(j*(2.5+n*.84),2.06,1.58,.34,1.73,.21,w===12?lava:ocean)}
  },0,crot,2);
  for(let n=-1;n<=1;n++){
   const sx0=cx+Math.cos(crot)*n*3.6,sz0=cz-Math.sin(crot)*n*3.6;
   at(sx0,sz0,n?1.0:1.3,()=>spire(f,roof),0,crot,1.3);
  }
  if(w===12)for(let j of sides)at(j*5.5,z1+4,1,()=>{cyl(0,3,0,.091,6,1,gold);block(-.7*j,4.7,0,1.31,2.28,.13,scarlet);block(-.7*j,4.69,.083,.62,.62,.083,gold,0,0,PI/4)});
 }else if(w===3){
  at(lx,lz,.9,()=> {
   for(let l=0;l<7;l++){block(0,l*.64,0,15-l*1.4,.73,10-l*.91,l%2?moss:'#879453');block(0,l*.64+.28,0,15.22-l*1.4,.14,10.36-l*.91,lime)}
   for(let l=0;l<15;l++)block(0,l*.28,5-l*.244,3.3,.35,1,'#c79d63');
   block(0,5.83,0,5.86,3.51,4.22,'#52634f');block(0,7.7,0,7,.56,5,moss);
   for(let j of sides){block(j*1.36,6.31,2.13,1.36,.47,.26,aqua,0,0,j*.22);block(j*1.36,6.83,2.17,1.88,.39,.29,gold,0,0,j*.22)}
   block(0,4.83,2.12,2.34,1.64,.32,night);spike(0,7.94,0,1.45,2,gold)
  },0,rot,4);
 }else if(w===4){
  at(lx,lz,1.15,()=>{
   for(let n=0;n<6;n++)cyl(0,n*1.04+.52,0,1.74-.119*n,1.04,.918,n%2?scarlet:white);
   cyl(0,6.33,0,1.64,.38,1,night);cyl(0,7.21,0,1,1.43,1,sunny);radial(8,()=>block(0,7.22,1,.086,1.47,.086,night));spike(0,7.94,0,1.5,1.3,scarlet)
  },-.2,rot);
  at(-lx,lz+3,1.25,()=>{cyl(0,.56,0,1.86,1.27,1.55,bark,0,0,0,6);cyl(0,3.68,0,.097,6.2,1,cocoa);
   for(let n=0;n<14;n++)block(-.061*n,6.1-.27*n,0,.27+n*.22,.29,.18,n%4===1?peach:white);
   block(0,6.5,0,1.33,.59,.14,scarlet)},-.3,-rot);
 }else if(w===5){
  at(lx,lz,.95,()=>{
   cyl(0,3.8,0,7.8,8,.28,'#402538',0,0,0,11);cyl(0,7.5,0,2.7,1,.79,lava);
   radial(9,n=>{beam([0,7.7,2.2],[0,3.8,5.4],.23+n%3*.11,lava);beam([0,3.8,5.4],[.6,0,8.2],.24,sunny)});
   for(let n=0;n<9;n++)rock(sin(n*7)*1.5,8.5+.4*n,cos(n*4),.85+n*.1,1.2,1.4,n<4?'#f67539':'#70445b')
  },-.2,rot,5);
 }else if(w===7){
  for(let j of sides)at(j*22,lz+j*2,.95,()=>{
   arch(0,0,3.4,4.2,purple,.09);
   for(let n=0;n<10;n++){let a=n*PI/9;crystal(4.6*cos(a),3.4+4.6*sin(a),0,.85,n%2?ice:'#b579fa',a-PI/2)}
  },0,-j*.4,3);
 }else if(w===8){
  at(lx,lz,.95,()=>{
   cyl(0,3.84,0,1.44,6.5,.89,snow);spike(0,7.04,0,1.35,3.2,scarlet);cyl(0,1.65,0,1.48,.77,1,scarlet);
   ball(0,5.4,1.21,.66,.66,.25,night);ball(0,5.4,1.37,.49,.49,.21,aqua);
   for(let j of sides){cyl(j*1.52,1.81,0,.61,3.75,.81,ice);spike(j*1.52,3.63,0,.51,1.3,scarlet)}
  },0,rot,2);
  ball(lx-side*4,14,-(lz+6),4.2,4.2,4.2,'#f5ac71');
 }else if(w===9){
  for(let n=-1;n<=1;n++)at(lx+n*2.8,lz+n*1.5,.9,()=>{group(mat(0,0,0,0,0,n*.14-.065),()=>{
   let y=n?4.7:7;block(0,y/2,0,3.43,y,3.6,'#493258');spike(0,y-.1,0,3.31,4,night,0,4);block(0,y-.16,0,4,.34,4,berry);
   for(let k=0;k<2;k++)for(let j of sides){let b=y-1-k*2.34;block(j*.84,b,1.83,.8,1.38,.18,sunny);block(j*.84,b,1.97,.09,1.4,.11,cocoa)}
   if(!n)block(0,1,1.89,1.51,2.28,.35,black)})
  },0,rot,1.5);
 }else if(w===11){
  at(lx,lz,.85,()=>{for(let n=0;n<5;n++)block(0,n*.23,0,15-n*.5,.32,8.5-n*.5,cream);
   for(let n=-3;n<=3;n++)for(let j of sides)group(mat(n*2.0,1,j*2.5,0,0,0,1.15),()=>pillar(white,gold));
   block(0,6.6,0,14,.55,7.5,cream);for(let n=0;n<8;n++)block(0,7+n*.3,0,14.5-n*1.6,.34,7.6,n===0?gold:snow);
   ball(0,8,3.8,.9,.9,.2,gold)
  },0,rot,3.5);
 }
 // Flanking biome props outside the corridor (|X| in [18.5, 29]).
 for(let j of sides){
  for(let n=0;n<6;n++){
   let z=z0+2.5+n*(ZONE_LEN-5)/5+(j>0?.8:0),x=j*(18.5+random()*5.5),k=.85+random()*.55;
   if(w===0)at(x,z,k,()=>{cyl(0,1,0,.28,2,.66,bark,0,0,0,7);rock(0,2.45,0,1.7,1.5,1.65,'#3d9854',.2,.3,.15);rock(0,3.6,0,1.2,.9,1.2,'#6aba4b')},0,random()*TAU,.9);
   else if(w===1)at(x,z,k,n%2?()=>{pillar(sand,teal);spike(0,4.67,0,.8,1.24,gold)}:cactus);
   else if(w===2)at(x,z,k,n%3?pine:()=>crystal(0,0,0,1.4,ice,.2*j));
   else if(w===3||w===4)at(x,z,k,w===3&&n%3===1?()=>mushroom(scarlet):palm,0,j);
   else if(w===5||w===12)at(x,z,k,()=>{pillar(night,lava);rock(0,5.19,0,.63,.98,.63,lava);spike(0,5,0,.53,1.75,gold)});
   else if(w===6)at(x,z,k,()=>{let f=[peach,purple,'#38dacf'][n%3];cyl(0,1.46,0,.13,3,1,white);ball(0,3.02,0,1.07,1.07,.29,f);arch(0,0,3.02,.72,cream,.13);arch(0,0,3.02,.33,cream,.24)});
   else if(w===7)at(x,z,k,()=>{for(let l=-1;l<=1;l++)crystal(l*.42,0,0,l===0?2.3:1.48,l?'#8387ff':aqua,-.44*l)});
   else if(w===8)at(x,z,k,()=>{cyl(0,.6,0,1.2,.4,1,'#6b7eb2',0,0,0,6);crystal(0,.8,0,1.2,aqua)});
   else if(w===9)at(x,z,k,()=>{group(mat(0,0,0,0,0,.21*j),()=>{soft(0,.98,0,1.32,2,.54,'#96829e');block(0,1,.31,.14,1.07,.06,night);block(0,1.21,.31,.69,.12,.07,night)});pumpkin(.57,0,.62,1.2)});
   else if(w===10)at(x,z,k,()=>{coral(n%2?peach:berry);rock(.31,.24,0,.77,.38,.62,purple);ball(-.56,.52,.24,.37,.37,.37,cream)});
   else if(w===11)at(x,z,k,()=>pillar(cream,gold));
  }
 }
}
