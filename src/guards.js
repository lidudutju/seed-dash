// Each guardian has one baked body, two animated appendages, and an oversized signature weapon.
const guardMeshes=new Array(13);
const guardScale=w=>1.38+w*.04;
function bakeWeapon(w){
 const steel='#d8e4f0',darkSteel='#3c4658';
 return batch(()=>{
  if(w===0){
   // Giant Golden Pitchfork
   cyl(0,1.65,0,.085,3.5,1,bark);
   block(0,3.2,.02,1.18,.18,.16,gold);
   for(let j=-1;j<=1;j++){cyl(j*.48,3.85,.02,.07,1.25,.85,steel);spike(j*.48,4.45,.02,.10,.52,gold)}
  }else if(w===1){
   // Giant Pharaoh Golden Halberd
   cyl(0,1.8,0,.085,3.8,1,'#7d4324');
   block(0,3.4,.08,.18,1.5,.45,gold);
   for(let j=0;j<5;j++)block(0,3.2+j*.25,.42+sin(j*.55)*.45,.12,.38,.56,gold,.35*j);
   spike(0,4.25,0,.18,.75,gold);ball(0,3.45,.16,.24,.24,.18,scarlet);
  }else if(w===2){
   // Colossal Frost Spiked Mace
   cyl(0,1.6,0,.095,3.4,1,'#4d6b8a');
   cyl(0,3.45,0,.62,1.3,1.25,'#75bfff',0,0,0,8);
   ball(0,4.15,0,.64,.35,.64,snow);
   for(let k=0;k<6;k++){let a=k*TAU/6;spike(cos(a)*.58,3.45,sin(a)*.58,.16,.68,ice,PI/2)}
  }else if(w===3){
   // Giant Jungle Totem Spear
   cyl(0,1.9,0,.08,4.0,1,cocoa);
   cyl(0,3.2,0,.22,.26,1.1,gold);
   block(0,3.85,0,.78,.95,.14,'#2ae07a');
   spike(0,4.35,0,.24,1.1,aqua);
   for(let j of [-1,1])spike(j*.34,3.6,0,.13,.55,gold,-j*.65);
  }else if(w===4){
   // Giant Ship Anchor Cleaver
   cyl(0,1.7,0,.10,3.6,1,darkSteel);
   ring(0,3.55,0,.28,.08,gold);
   block(0,3.15,0,1.5,.24,.22,darkSteel);
   for(let j of [-1,1]){block(j*.56,2.55,0,.32,1.1,.22,steel,0,0,-j*.42);spike(j*.88,2.9,0,.24,.62,scarlet,-j*.45)}
  }else if(w===5){
   // Colossal Magma Greatsword
   cyl(0,.55,0,.10,1.2,1,night);
   block(0,1.15,0,1.35,.26,.34,gold);
   block(0,2.75,0,.64,3.1,.2,night);
   block(0,2.85,0,.44,2.8,.25,lava);
   spike(0,4.3,0,.34,.9,sunny);
  }else if(w===6){
   // Giant Candy War-Mallet
   cyl(0,1.65,0,.09,3.5,1,white);
   cyl(0,3.45,0,.68,1.6,1,peach,0,0,PI/2,12);
   for(let j of [-1,1])cyl(j*.78,3.45,0,.72,.22,1,gold,0,0,PI/2,12);
   ring(0,3.45,0,.71,.12,cream);
  }else if(w===7){
   // Giant Amethyst Reaper Scythe
   cyl(0,1.9,0,.085,3.9,1,night);
   group(mat(0,3.65,0,0,0,-.3),()=>{
    block(.65,0,0,1.4,.28,.14,'#875eff');
    block(1.35,-.28,0,.95,.24,.12,aqua,0,0,-.55);
    spike(1.85,-.55,0,.18,.68,ice,PI-.45);
   });
  }else if(w===8){
   // Giant Plasma Energy Glaive
   cyl(0,1.8,0,.09,3.8,1,'#475b88');
   ring(0,3.1,0,.34,.09,aqua);
   block(0,3.95,0,.52,1.75,.16,aqua);
   block(0,4.05,0,.22,1.5,.22,scarlet);
   spike(0,4.85,0,.22,.72,white);
  }else if(w===9){
   // Giant Haunted Lantern Scythe
   cyl(0,1.9,0,.085,3.9,1,'#3a2442');
   block(.6,3.7,0,1.35,.26,.14,'#b78eff',0,0,-.22);
   spike(1.35,3.45,0,.22,.8,cream,PI-.4);
   ball(1.25,2.95,0,.22,.28,.22,'#ff8c19');
  }else if(w===10){
   // Giant Poseidon Trident
   cyl(0,1.8,0,.085,3.8,1,gold);
   block(0,3.45,0,1.28,.22,.2,gold);
   for(let j=-1;j<=1;j++){
    cyl(j*.54,4.05,0,.09,1.2,.85,aqua);
    spike(j*.54,4.65,0,.15,j===0?.85:.62,gold);
   }
  }else if(w===11){
   // Giant Radiant Jousting Lance
   cyl(0,.65,0,.1,1.3,1,gold);
   cyl(0,1.35,0,.44,.65,.22,white);
   spike(0,1.7,0,.4,3.1,gold);
   for(let k=0;k<4;k++)ring(0,1.8+k*.55,0,.36-k*.07,.06,aqua);
  }else{
   // Colossal Dragonfire Battleaxe
   cyl(0,1.9,0,.11,4.0,1,night);
   block(0,3.55,0,1.95,1.25,.22,night);
   for(let j of [-1,1]){
    block(j*.88,3.55,0,.42,1.45,.26,lava,0,0,j*.18);
    spike(j*1.05,4.25,0,.22,.55,gold,-j*.4);
   }
   spike(0,4.15,0,.26,.85,gold);
  }
 });
}
function ensureGuardMesh(w){
 if(guardMeshes[w])return guardMeshes[w];
 if(w===0){
  guardMeshes[0]={body:dogBody,limbs:[paw,paw],weapon:bakeWeapon(0),y:.43,x:.36,wing:false};
  return guardMeshes[0];
 }
 const sides=[-1,1],f=['',gold,snow,'#60d254',scarlet,'#56465d',cream,'#6553ae','#d3edff',snow,'#ff89c7',white,'#c93538'][w];
 const eyes=(x,y,z,r=.125)=>{for(let j of sides){ball(x*j,y,z,r,r*1.3,r*.76,black);ball(x*j-.025,y+.045,z+r*.65,r*.35,r*.35,r*.29,white)}};
 const crown=(y)=>{cyl(0,y,0,.39,.26,1.23,gold);radial(6,()=>spike(0,y+.1,.4,.126,.32,gold));ball(0,y,.45,.105,.106,.088,berry)};
 const body=batch(()=>{
  if(w===1||w===4){
   ball(0,.69,0,.88,.57,.73,f);ball(0,.56,.31,.68,.34,.5,cream);
   for(let j of sides){for(let n=-1;n<=1;n++){let p=[j*1.03,.53,n*.48];beam([0,.49,0],p,.123,f);beam(p,[j*1.28,.06,n*.64],.099,f)}
    ball(j*.34,1.24,.37,.225,.26,.22,white)}
   eyes(.34,1.29,.557);
   if(w===1){for(let n=0;n<8;n++)rock(0,.76+n*.246,-.48-.85*sin(n*.47),.27,.28,.28,n%2?gold:'#cb6324');rock(0,2.39,.18,.28,.32,.42,berry)}
  }else if(w===2||w===5){
   for(let j of sides){soft(j*.39,.42,0,.64,.86,.74,f);soft(j*.39,.22,.16,.76,.43,.93,w===2?ice:night)}
   soft(0,1.23,0,1.71,1.49,1.15,f);soft(0,2.13,0,1.44,1.11,1.07,f);soft(0,2.11,.5,1.22,.62,.22,w===2?'#69acd4':night);
   if(w===2){eyes(.267,2.21,.619);for(let j of sides){spike(j*.69,2.4,0,.204,.67,ice,-j*.51);spike(j*.21,1.83,.673,.086,.23,white)}}
   else{for(let j of sides){block(j*.27,2.2,.621,.37,.134,.085,sunny,0,0,j*.25);crystal(j*.74,1.83,0,.45,lava,-.4*j)}rock(0,1.28,.59,.45,.49,.17,lava);rock(0,1.28,.71,.23,.26,.13,gold)}
  }else if(w===3){
   ball(0,.73,0,.82,.78,.69,f);ball(0,.77,.33,.66,.66,.47,cream);ball(0,1.46,0,1.04,.65,.79,f);
   for(let j of sides){ball(j*.53,1.94,.18,.38,.38,.38,f);ball(j*.53,1.99,.36,.308,.308,.308,white);ball(j*.74,.35,0,.49,.37,.59,f)}
   eyes(.53,2,.603,.178);soft(0,1.37,.78,1.02,.086,.06,green);crown(2.19)
  }else if(w===6){
   ball(0,.81,0,.64,.77,.57,f);ball(0,1.74,0,.83,.77,.7,f);
   for(let j of sides){ball(j*.393,2.75,0,.275,.827,.237,f,0,0,-j*.22);ball(j*.393,2.76,.117,.17,.67,.146,peach,0,0,-j*.22);ball(j*.33,.244,.18,.345,.22,.436,peach)}
   eyes(.291,1.8,.643);ball(0,1.6,.692,.14,.098,.091,berry);ring(0,1.14,0,.54,.19,berry)
  }else if(w===7||w===9||w===10){
   if(w===7){ball(0,.86,0,.78,.79,.59,f);for(let j of sides){spike(j*.52,1.25,0,.33,.73,night,-j*.28);spike(j*.17,.47,.589,.072,.22,white,PI)}eyes(.26,.96,.544);rock(0,.31,.42,.24,.25,.15,aqua)}
   if(w===9){ball(0,.99,0,.82,.94,.72,snow);radial(8,()=>ball(0,.38,.52,.31,.364,.32,snow));eyes(.27,1.11,.667);ball(0,.77,.703,.11,.16,.08,night);pumpkin(0,1.77,0,.93)}
   if(w===10){ball(0,1.34,0,1.17,.91,1.12,f);ring(0,1.14,0,1.11,.134,cream);eyes(.32,1.54,1.041);crown(2.23);
    radial(9,n=>{let a=[0,1,.72],b=[0,.47,.88];beam(a,b,.086,peach);beam(b,[.22,.05+sin(n)*.192,.84],.069,cream)})}
  }else if(w===8){
   soft(0,1.33,0,1.93,1.64,1.42,f);soft(0,1.47,.69,1.56,.88,.27,night);
   for(let j of sides){soft(j*.33,1.46,.839,.19,.47,.08,aqua);ball(j*.96,1.41,0,.19,.49,.46,scarlet)}
   cyl(0,2.35,0,.044,.56,1,night);ball(0,2.66,0,.19,.19,.19,gold);ring(0,.37,0,.59,.17,aqua);cyl(0,.24,0,.28,.47,1.48,teal)
  }else{
   const dragon=w===12;
   ball(0,1.02,-.12,.688,.756,1.04,f);ball(0,1.32,.35,.58,.89,.58,f);
   for(let j of sides)for(let z of [-.58,.51]){cyl(.38*j,.49,z,.19,.91,1.26,f);soft(.38*j,.146,z+.084,.43,.29,.59,dragon?night:gold)}
   ball(0,2,.61,.77,.73,.72,f);ball(0,1.79,1.14,.632,.426,.621,dragon?'#ff7853':'#ffd4bd');
   for(let j of sides){spike(j*.48,2.41,.34,.221,.84,dragon?gold:cream,-j*.33);ball(j*.23,1.96,1.66,.089,.068,.082,cocoa);
    if(dragon){spike(j*.397,1.41,1.491,.094,.34,white,PI);rock(j*.33,2.37,1.14,.33,.115,.15,berry,0,0,j*.33)}}
   eyes(.367,2.18,1.191,.141);
   for(let n=0;n<7;n++){let z=-.88-.256*n;rock(.116*n,.99+.174*sin(n),z,.38-.036*n,.33-.03*n,.39,dragon?f:'#ffa9a5');if(dragon)spike(.116*n,1.19+.174*sin(n),z,.157,.35,gold)}
   if(!dragon){for(let n=0;n<5;n++)ball(0,2.49-.15*n,.56-.26*n,.286,.38,.33,'#ffa7a6');spike(0,2.53,.97,.149,.78,gold)}
  }
 });
 const limbs=sides.map(j=>batch(()=>{
  if([7,11,12].includes(w)){
   let k=w===7?.72:w===11?.9:1.22;
   group(mat(0,0,0,0,0,0,k),()=>{
    if(w===11){for(let n=0;n<6;n++)ball(j*(.69+.127*n),.22+.08*n,.44-.173*n,1.02,.22,.205,n%2?ice:white,0,0,j*(.62-.071*n))}
    else{let mid=[1.11*j,1.04,0];beam([0,0,0],mid,.133,f);beam(mid,[2.13*j,.64,0],.1,f);
     for(let n=0;n<10;n++){let x=.1+.196*n,t=x<=1.11?x*.91:1.04-(x-1.11)*.41,len=.68+.69*sin(x*1.43)+.149*cos(n*2.1);
      block(j*x,t-len*.5,0,.23,len,.087,w===7?'#ae76ff':'#ff8539');if(n%3===1)beam(mid,[j*x,t-len,0],.043,f)}}
   })
  }else if(w===1||w===4){beam([0,0,0],[j*.63,.22,.34],.139,f);ball(j*.751,.31,.48,.425,.442,.343,f);for(let n of sides)rock(j*.789+n*.205,.71,.49,.219,.359,.236,f,0,0,-n*.33)}
  else if(w===2||w===5){soft(j*.22,-.271,0,.69,1.03,.87,f);soft(j*.26,-.84,.166,.719,.62,.87,w===2?ice:night);if(w===5)block(j*.26,-.72,.611,.62,.11,.069,lava)}
  else ball(.26*j,-.31,.13,.224,.488,.245,f,0,0,j*.48)
 }));
 const ys=[.43,.63,1.68,1,.68,1.7,1,.97,1.2,1,1.12,1.39,1.42];
 const xs=[.36,.66,.89,.63,.69,.9,.5,.48,.86,.63,.86,.45,.46];
 guardMeshes[w]={body,limbs,weapon:bakeWeapon(w),y:ys[w],x:xs[w],wing:[7,11,12].includes(w)};
 return guardMeshes[w];
}
function drawGuard(g){
 const w=g.w,gm=ensureGuardMesh(w);
 const chasing=g.state==='chase',alerted=g.state==='alert',active=chasing||alerted;
 const fly=[7,8,9,10].includes(w),wing=gm.wing;
 const cycle=clock*(chasing?13+chaseDanger*4:3.2+w*.05);
 const bob=fly?.46+.16*sin(cycle):.04+Math.abs(sin(cycle))*(chasing?.22:.055);
 const aim=(chasing||alerted)?Math.atan2(P.x-g.x,g.z-P.z):Math.atan2(P.x-g.x,g.z-P.z)*.35;
 const lean=chasing?.24:alerted?-.18:.05*sin(cycle);
 const sc=guardScale(w);
 const m=mat(g.x,bob,-g.z,aim,lean,chasing?sin(cycle)*.07:0,sc);
 submit(gm.body,m);
 for(let n=0;n<2;n++){
  let j=n*2-1;
  submit(gm.limbs[n],child(m,j*gm.x,gm.y,wing?-.21:.16,0,wing?0:j*sin(cycle)*.55,j*(wing?.47*sin(cycle)-.06:.18*sin(cycle))));
 }
 // Mount oversized intimidating weapon to right shoulder/hand and swing fiercely during chase.
 const wx=gm.x+.32,wy=gm.y+.18,wz=.36;
 const wRx=alerted?-.95:chasing?-.35+sin(cycle)*.95:.15+sin(clock*2.2+w)*.12;
 const wRz=chasing?-.25+cos(cycle)*.35:-.22;
 submit(gm.weapon,child(m,wx,wy,wz,0,wRx,wRz));
 if(active){
  submit(halo,mat(g.x,.07,-g.z,0,0,0,sc*(1.65+.28*sin(clock*12))),[1,.18,.12],false);
 }
}
