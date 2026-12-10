// The distant silhouette and the trail-side scenery are baked once per visit.
function landmarks(end,random){
 const i=S.world,h=heightAt(end),back=end+8,sides=[-1,1],ocean='#247ea7',moss='#588349',sand='#e9913e',purple='#824eae';
 function at(x,z,k,fn,y=h,a=0,r=1.1){place(x,z,k,fn,a,y);blockers.push([x,-z,r*k,y+4.2*k])}
 function pillar(f,trim){
  cyl(0,2.3,0,.48,4.6,.84,f,0,0,0,9);
  for(let y of [.24,.62,4.22,4.59])cyl(0,y,0,.66,.25,1,trim)
 }
 function spire(f,roof){
  cyl(0,2.15,0,1.31,4.3,.94,f,0,0,0,9);
  for(let y of [.37,3.9,4.44])cyl(0,y,0,1.46,.31,1,roof);
  radial(6,()=>{block(0,2.57,1.23,.4,1.37,.17,i===12?lava:ocean);block(0,2.84,1.328,.39,.08,.08,gold)});
  if(i===10){ball(0,5.29,0,1.57,1.54,1.57,roof);spike(0,6.1,0,.97,1.48,gold);ball(0,7.6,0,.37,.37,.37,white)}
  else{spike(0,4.45,0,1.66,3.65,roof);ball(0,8.08,0,.237,.237,.237,gold);
   if(i===6)for(let y=0;y<3;y++)ring(0,5+y,0,1.39-.43*y,.12,cream);
   if(i===12)for(let j of sides)spike(j*1.27,4.12,0,.36,2.3,black,-j*.26)}
 }
 if([2,6,10,12].includes(i)){
  let [f,roof,trim]=({2:[ice,'#4174d5',white],6:['#e99461',berry,'#fff9e8'],10:['#ffcfab','#e966a8',aqua],12:['#423047','#201831',lava]})[i];
  at(0,back,1,()=>{
   block(0,1.81,0,12,4.45,3,f);block(0,4,0,12.7,.4,3.46,trim);
   for(let n=-5;n<=5;n++){block(n,4.47,0,.62,.76,3.15,f);if(i===6)ball(n,3.84,1.52,.64,.47+.33*cos(n*2),.37,cream)}
   block(0,1.23,1.59,3.34,2.5,.32,night);ball(0,2.38,1.6,1.68,1.56,.24,night);
   for(let j of sides){block(j*1.77,1.23,1.82,.25,2.5,.24,trim);
    for(let n=0;n<4;n++)block(j*(2.5+n*.84),2.06,1.58,.34,1.73,.21,i===12?lava:ocean)}
  },h,0,2);
  arch(0,back-1.79,h+2.43,1.71,trim,.092);
  for(let n=-2;n<=2;n++)at(n*3.5,back+1.2-Math.abs(n)*1.24,Math.abs(n)===1?.82:n?1.14:1.48,()=>spire(f,roof),h,0,1.4);
  if(i===12)for(let j of sides)at(j*4.74,end+3.8,1,()=>{cyl(0,3,0,.091,6,1,gold);block(-.7*j,4.7,0,1.31,2.28,.13,scarlet);block(-.7*j,4.69,.083,.62,.62,.083,gold,0,0,PI/4)});
 }
 if(i===1){
  for(let n=-1;n<=1;n++)at(n*10,back+4,n?.83:1.48,()=>{
   for(let l=0;l<12;l++){let w=12-l;block(0,l*.55,0,w,.59,w,l>9?sunny:l%2?sand:'#ffc462')}
   block(0,1.1,5.62,2,2.88,1.16,cocoa);block(0,2.54,5.9,2.98,.39,.66,gold)
  },h,.16,5);
  ball(-8,6,-back-6,3,3,3,'#fff097')
 }
 if(i===3)at(0,back,1,()=>{
  for(let l=0;l<7;l++){block(0,l*.64,0,15-l*1.4,.73,10-l*.91,l%2?moss:'#879453');block(0,l*.64+.28,0,15.22-l*1.4,.14,10.36-l*.91,lime)}
  for(let l=0;l<15;l++)block(0,l*.28,5-l*.244,3.3,.35,1,'#c79d63');
  block(0,5.83,0,5.86,3.51,4.22,'#52634f');block(0,7.7,0,7,.56,5,moss);
  for(let j of sides){block(j*1.36,6.31,2.13,1.36,.47,.26,aqua,0,0,j*.22);block(j*1.36,6.83,2.17,1.88,.39,.29,gold,0,0,j*.22);
   block(j*5.54,2.25,3.58,1.68,5.6,.33,'#4cd7e0',-.34);for(let n=0;n<6;n++)ball(j*5.54+random()*1.52-.76,.38,4.68,.53,.42,.44,snow)}
  block(0,4.83,2.12,2.34,1.64,.32,night);spike(0,7.94,0,1.45,2,gold)
 },h,0,5);
 if(i===4){
  at(-5.8,back,1.19,()=>{
   for(let n=0;n<6;n++)cyl(0,n*1.04+.52,0,1.74-.119*n,1.04,.918,n%2?scarlet:white);
   cyl(0,6.33,0,1.64,.38,1,night);cyl(0,7.21,0,1,1.43,1,sunny);radial(8,()=>block(0,7.22,1,.086,1.47,.086,night));spike(0,7.94,0,1.5,1.3,scarlet)
  },-.5);
  at(8,back+2,1.48,()=>{cyl(0,.56,0,1.86,1.27,1.55,bark,0,0,0,6);cyl(0,3.68,0,.097,6.2,1,cocoa);
   for(let n=0;n<16;n++)block(-.061*n,6.35-.27*n,0,.27+n*.228,.29,.18,n%4===1?peach:white);
   block(0,6.82,0,1.33,.592,.14,scarlet)},-.53,-.46)
 }
 if(i===5)at(-7.8,back+5,1.08,()=>{
  cyl(0,4,0,8.5,8.6,.28,'#402538',0,0,0,11);cyl(0,7.88,0,2.88,1,.79,lava);
  radial(9,n=>{beam([0,8.12,2.35],[0,4,5.72],.23+n%3*.11,lava);beam([0,4,5.72],[.66,0,8.7],.245,sunny)});
  for(let n=0;n<11;n++)rock(sin(n*7)*1.64,9+.41*n,cos(n*4),.85+n*.1,1.2,1.4,n<4?'#f67539':'#70445b')
 },-.48,0,6);
 if(i===7){
  for(let n=0;n<3;n++)arch(0,back+n,h+3.49,4.6-n*.6,[purple,aqua,'#ce8eff'][n],.079);
  for(let n=0;n<16;n++){let a=n*PI/15;crystal(5.12*cos(a),h+3.49+5.12*sin(a),-back,.85,n%2?ice:'#b579fa',a-PI/2)}
  for(let n=-7;n<=7;n++)spike(n*2.7,8+random()*4,-end-2,1.15,5,night,PI);
 }
 if(i===8){
  at(5.75,back,.98,()=>{
   cyl(0,3.84,0,1.44,6.5,.89,snow);spike(0,7.04,0,1.35,3.2,scarlet);cyl(0,1.65,0,1.48,.77,1,scarlet);
   ball(0,5.4,1.21,.66,.66,.25,night);ball(0,5.4,1.37,.49,.49,.21,aqua);
   for(let j of sides){cyl(j*1.52,1.81,0,.61,3.75,.81,ice);spike(j*1.52,3.63,0,.51,1.3,scarlet)}
  });
  for(let j of sides)at(5.75+j*3.5,back,1,()=>{for(let y=0;y<9;y++){block(0,y,0,2.3,.18,1.88,night);beam([y%2?1:-1,y,0],[y%2?-1:1,y+1,0],.105,aqua)}
   for(let a of sides)block(a,4.12,0,.27,8.45,.29,'#566aae');block(0,8.78,0,2.36,.26,2,lava)})
 }
 if(i===9){
  for(let n=-1;n<=1;n++)at(n*3.1,back,1,()=>{group(mat(0,0,0,0,0,n*.14-.065),()=>{
   let y=n?4.7:7;block(0,y/2,0,3.43,y,3.6,'#493258');spike(0,y-.1,0,3.31,4,night,0,4);block(0,y-.16,0,4,.34,4,berry);
   for(let k=0;k<2;k++)for(let j of sides){let b=y-1-k*2.34;block(j*.84,b,1.83,.8,1.38,.18,sunny);block(j*.84,b,1.97,.09,1.4,.11,cocoa);block(j*.84,b,1.97,.81,.09,.11,cocoa)}
   if(!n)block(0,1,1.89,1.51,2.28,.35,black)})
  },h,.08,1.55);
  for(let j of sides)for(let n=0;n<12;n++){let x=j*(3+n*.62);block(x,h+.76,-end-4,.14,1.84,.17,night,0,0,.13*sin(n));spike(x,h+1.64,-end-4,.23,.49,night);block(x,h+.79,-end-4,.72,.121,.22,night)}
 }
 if(i===11){
  at(0,back,1,()=>{for(let n=0;n<5;n++)block(0,n*.23,0,16-n*.51,.32,9-n*.58,cream);
   for(let n=-3;n<=3;n++)for(let j of sides)group(mat(n*2.1,1,j*2.65,0,0,0,1.23),()=>pillar(white,gold));
   block(0,7,0,15,.58,7.9,cream);for(let n=0;n<9;n++)block(0,7.44+n*.31,0,15.5-n*1.66,.34,8,n===0?gold:snow);
   ball(0,8.41,4,.94,.94,.21,gold)
  },h,0,4)
 }
 for(let j of sides){
  for(let n=0;n<7;n++){
   let z=5+n*(end-2)/6+(j>0?.66:0),q=route(z),x=q.x+j*(Math.min(q.w,5.5)+.62+random()*1.18),k=.72+random()*.59;
   if([4,5,8,11,12].includes(i)&&n>0&&n<6)continue;
   if(i===1)at(x,z,k,n%2?()=>{pillar(sand,teal);spike(0,4.67,0,.8,1.24,gold)}:cactus,q.y);
   if(i===2)at(x,z,k,n%3?pine:()=>crystal(0,0,0,1.4,ice,.2*j),q.y);
   if(i===3||i===4)at(x,z,k,i===3&&n%3===1?()=>mushroom(scarlet):palm,q.y,j);
   if(i===6)at(x,z,k,()=>{let f=[peach,purple,'#38dacf'][n%3];cyl(0,1.46,0,.13,3,1,white);ball(0,3.02,0,1.07,1.07,.29,f);arch(0,0,3.02,.72,cream,.13);arch(0,0,3.02,.33,cream,.24)},q.y);
   if(i===7)at(x,z,k,()=>{for(let l=-1;l<=1;l++)crystal(l*.42,0,0,l===0?2.3:1.48,l?'#8387ff':aqua,-.44*l)},q.y);
   if(i===9)at(x,z,k,()=>{group(mat(0,0,0,0,0,.21*j),()=>{soft(0,.98,0,1.32,2,.54,'#96829e');block(0,1,.31,.14,1.07,.06,night);block(0,1.21,.31,.69,.12,.07,night)});pumpkin(.57,0,.62,1.2)},q.y);
   if(i===10)at(x,z,k,()=>{coral(n%2?peach:berry);rock(.31,.24,0,.77,.38,.62,purple);ball(-.56,.52,.24,.37,.37,.37,cream)},q.y);
   if(i===5||i===12)at(x,z,k,()=>{pillar(night,lava);rock(0,5.19,0,.63,.98,.63,lava);spike(0,5,0,.53,1.75,gold)},q.y);
   if(i===11)at(x,z,k,()=>pillar(cream,gold),q.y);
  }
  for(let n=0;n<6;n++){
   let z=3+n*3.7,x=j*(11+random()*3);
   if(i===5||i===12)spike(x,-1,-z,2.44,4+random()*5,night,.27*j);
   if(i===3||i===4)at(x,z,1.56,palm,-.5,j*n);
   if(i===10){place(x,z,2.64,()=>coral(n%2?peach:'#ffa944'),j,-.55);let y=3+random()*2;ball(x*.77,y,-z,.71,.34,.27,sunny);rock(x*.77+.72,y,-z,.32,.36,.1,peach)}
   if(i===11)for(let l=-1;l<=1;l++)rock(x+2*l,-.31,-z,2.8,1.66,2.12,snow)
  }
 }
}
