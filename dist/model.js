"use strict";
const $=id=>document.getElementById(id), canvas=$("model"),ctx=canvas.getContext("2d"),view=$("view");
let group="all",selected="overview",yaw=-.19,elev=.95,zoom=1,panX=0,panY=0,W=0,H=0,faces=[],markers=[],showRoutes=false;
const terrain="#a1ad7e",brick="#bc875b",stone="#d5b88a",roof="#965b3e",water="#72aca9",path="#d5c5a4",grass="#819b61",hedge="#4c7048";
function shade(hex,m){let a=hex.slice(1);let n=parseInt(a,16);return '#'+[n>>16,(n>>8)&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*m))).toString(16).padStart(2,'0')).join('')}
function face(v,c,id=null,line=false){faces.push({v,c,id,line,layer:3})}
function box(x,z,w,d,y,h,c,id=null,outline=false){let a=[x,y,z],b=[x+w,y,z],f=[x+w,y,z+d],g=[x,y,z+d],A=[x,y+h,z],B=[x+w,y+h,z],F=[x+w,y+h,z+d],G=[x,y+h,z+d];face([a,b,B,A],shade(c,.87),id,outline);face([b,f,F,B],shade(c,.78),id,outline);face([f,g,G,F],shade(c,.96),id,outline);face([g,a,A,G],shade(c,.83),id,outline);face([A,B,F,G],shade(c,1.09),id,outline)}
function floor(x,z,w,d,c,id=null,y=.13){face([[x,y,z],[x+w,y,z],[x+w,y,z+d],[x,y,z+d]],c,id);faces[faces.length-1].layer=y<=.25?1:3}
function pitched(x,z,w,d,y,h,c,id){box(x,z,w,d,y,h,stone,id,true);let A=[x,y+h,z],B=[x+w,y+h,z],C=[x+w,y+h,z+d],D=[x,y+h,z+d],E=[x+w/2,y+h+Math.min(w,d)*.24,z],F=[x+w/2,y+h+Math.min(w,d)*.24,z+d];face([A,B,E],shade(c,.9),id,true);face([D,F,C],c,id,true);face([A,E,F,D],shade(c,1.05),id,true);face([E,B,C,F],shade(c,.82),id,true)}
function cylinder(cx,cz,r,y,h,c,id,n=12){let top=[];for(let i=0;i<n;i++){let a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;let v=[cx+r*Math.cos(a),y,cz+r*Math.sin(a)],q=[cx+r*Math.cos(b),y,cz+r*Math.sin(b)];let V=[v[0],y+h,v[2]],Q=[q[0],y+h,q[2]];top.push(V);face([v,q,Q,V],shade(c,.83+.18*Math.cos(a+.7)),id)}face(top,shade(c,1.08),id)}
function cone(cx,cz,r,y,h,c){let tip=[cx,y+h,cz];for(let i=0;i<8;i++){let a=i*Math.PI/4,b=(i+1)*Math.PI/4;face([[cx+r*Math.cos(a),y,cz+r*Math.sin(a)],[cx+r*Math.cos(b),y,cz+r*Math.sin(b)],tip],shade(c,.83+.17*Math.cos(a))) }}
function tree(x,z,h=5,r=1.7,y=0){box(x-.23,z-.23,.46,.46,y,h*.32,"#705e43");cone(x,z,r,y+h*.18,h*.82,"#456a43");cone(x,z,r*.83,y+h*.42,h*.58,"#547e4a")}
// A roof terrace is not a solid cap or a row of unsupported merlons.
function fortTerrace(x,z,w,d,y,h,id,merlons=false){
 const Y=y+h,t=.42,P=merlons?.43:.65;
 box(x,z,w,d,y,h,brick,id,true);
 floor(x+t,z+t,w-2*t,d-2*t,"#c8a37c",id,Y+.035);
 for(const [a,b,c,e] of [[x,z,w,t],[x,z+d-t,w,t],[x,z+t,t,d-2*t],[x+w-t,z+t,t,d-2*t]]){
  box(a,b,c,e,Y,P,brick,id,true);
  if(!merlons)box(a,b,c,e,Y+P,.12,"#cba986",id);
 }
 if(merlons){
  const m=.88,nx=Math.max(2,Math.round(w/2.25)),nz=Math.max(2,Math.round(d/2.25));
  for(let i=0;i<nx;i++){const a=x+i*(w-m)/(nx-1);for(const b of [z,z+d-m])box(a,b,m,m,Y+P,.95,brick,id,true)}
  for(let i=1;i<nz-1;i++){const b=z+i*(d-m)/(nz-1);for(const a of [x,x+w-m])box(a,b,m,m,Y+P,.95,brick,id,true)}
 }
}
function roundTerrace(cx,cz,r,y,h,id){
 const Y=y+h,n=24,t=.37;
 cylinder(cx,cz,r,y,h,brick,id,n);
 cylinder(cx,cz,r-t,Y,.035,"#c8a37c",id,n);
 for(let i=0;i<n;i++){
  const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;
  const v=(ang,R,Y)=>[cx+R*Math.cos(ang),Y,cz+R*Math.sin(ang)];
  face([v(a,r,Y),v(b,r,Y),v(b,r,Y+.65),v(a,r,Y+.65)],shade(brick,.86+.12*Math.cos(a)),id);
  face([v(a,r-t,Y),v(a,r-t,Y+.65),v(b,r-t,Y+.65),v(b,r-t,Y)],brick,id);
  face([v(a,r,Y+.65),v(b,r,Y+.65),v(b,r-t,Y+.65),v(a,r-t,Y+.65)],"#cba986",id);
 }
}
// Masonry arch through an entire gate block, with closed spandrels and continuous top.
function masonryGate(x,z,w,d,y,h,id,c=brick,opening=w*.43,spring=h*.43){
 const C=x+w/2,R=opening/2,L=C-R,U=C+R,n=16,top=y+h;
 box(x,z,L-x,d,y,h,c,id,true);box(U,z,x+w-U,d,y,h,c,id,true);
 for(let i=0;i<n;i++){
  const a=Math.PI-i*Math.PI/n,b=Math.PI-(i+1)*Math.PI/n;
  const X=C+R*Math.cos(a),Q=C+R*Math.cos(b),Y=y+spring+R*Math.sin(a),Z=y+spring+R*Math.sin(b);
  face([[X,Y,z],[Q,Z,z],[Q,top,z],[X,top,z]],shade(c,.87),id);
  face([[X,Y,z+d],[X,top,z+d],[Q,top,z+d],[Q,Z,z+d]],shade(c,.96),id);
  face([[X,Y,z],[X,Y,z+d],[Q,Z,z+d],[Q,Z,z]],shade(c,.74),id);
 }
 floor(x,z,w,d,shade(c,1.09),id,top+.006);
}
// Partal's tower-palaces have distinct, historically visible roof silhouettes.
function pyramidRoof(x,z,w,d,y,h,c,id){
 const corners=[[x,y,z],[x+w,y,z],[x+w,y,z+d],[x,y,z+d]],tip=[x+w/2,y+h,z+d/2];
 for(let i=0;i<4;i++)face([corners[i],corners[(i+1)%4],tip],shade(c,[.93,.79,1.07,.88][i]),id,true);
}
function hipRoof(x,z,w,d,y,h,c,id){
 const a=[x,y,z],b=[x+w,y,z],q=[x+w,y,z+d],r=[x,y,z+d];
 const inset=Math.min(w,d)*.37;
 const l=w>=d?[x+inset,y+h,z+d/2]:[x+w/2,y+h,z+inset],u=w>=d?[x+w-inset,y+h,z+d/2]:[x+w/2,y+h,z+d-inset];
 const polys=w>=d?[[a,b,u,l],[b,q,u],[q,r,l,u],[r,a,l]]:[[a,b,l],[b,q,u,l],[q,r,u],[r,a,l,u]];
 for(let i=0;i<4;i++)face(polys[i],shade(c,[.88,.78,1.05,.9][i]),id,true);
}
function partalTower(x,z,w,d,h,id,peakedMerlons=false){
 box(x,z,w,d,0,h,brick,id,true);
 const t=.34,parapet=peakedMerlons?.34:.53;
 floor(x+t,z+t,w-2*t,d-2*t,"#d6b88d",id,h+.025);
 for(const [a,b,c,e] of [[x,z,w,t],[x,z+d-t,w,t],[x,z+t,t,d-2*t],[x+w-t,z+t,t,d-2*t]]){
  box(a,b,c,e,h,parapet,brick,id,true);
  if(!peakedMerlons)box(a,b,c,e,h+parapet,.1,"#c59b75",id);
 }
 if(peakedMerlons){
  const m=.52,n=4;
  function merlon(a,b){box(a,b,m,m,h+parapet,.56,brick,id,true);pyramidRoof(a,b,m,m,h+parapet+.56,.33,stone,id)}
  for(let i=0;i<n;i++){const a=x+i*(w-m)/(n-1);merlon(a,z);merlon(a,z+d-m)}
  for(let i=1;i<n-1;i++){const b=z+i*(d-m)/(n-1);merlon(x,b);merlon(x+w-m,b)}
 }
}
function wall(x,z,xx,zz,h=5,id=null){let dist=Math.hypot(xx-x,zz-z);let n=Math.ceil(dist/3.0),dx=(xx-x)/n,dz=(zz-z)/n;for(let i=0;i<n;i++){let X=x+i*dx,Z=z+i*dz;let w=Math.max(1.25,Math.abs(dx)+.5),d=Math.max(1.25,Math.abs(dz)+.5);box(Math.min(X,X+dx)-.5,Math.min(Z,Z+dz)-.5,w,d,0,h,brick,id);box(X-.4,Z-.4,1.1,1.1,h,1.1,stone,id)}}
function portico(x,z,w,d,h,id){floor(x,z,w,d,stone,id);for(let i=0;i<=Math.floor(w/2.5);i++)box(x+i*2.5,z,.35,.35,0,h,stone,id);box(x,z,w,d,h,.65,roof,id,true)}
function courtyard(x,z,w,d,id,opt={}){floor(x,z,w,d,"#e5d4b7",id,.25);let h=opt.h??4;box(x-.9,z-.9,w+1.8,.9,0,h,stone,id,true);box(x-.9,z+d,w+1.8,.9,0,h,stone,id,true);box(x-.9,z,.9,d,0,h,stone,id,true);box(x+w,z,.9,d,0,h,stone,id,true);if(opt.columns){for(let i=1;i<w;i+=2){box(x+i,z+1,.35,.35,0,2.5,stone,id);box(x+i,z+d-1.4,.35,.35,0,2.5,stone,id)}box(x,z+.7,w,1.4,2.5,.3,roof,id);box(x,z+d-2,w,1.4,2.5,.3,roof,id)}}
function pool(x,z,w,d,id){box(x-.35,z-.35,w+.7,d+.7,.22,.22,"#b2ac8f",id);floor(x,z,w,d,water,id,.48);face([[x+.5,.5,z+.2],[x+w-.5,.5,z+.2],[x+w-.5,.5,z+.45],[x+.5,.5,z+.45]],"#b2d5c9",id)}
function terrace(x,z,w,d,y,c){box(x,z,w,d,0,y,brick);floor(x+.4,z+.4,w-.8,d-.8,c,null,y+.08)}
function make(){faces=[];let poly=[[-127,4],[-116,-22],[-91,-34],[-60,-36],[-27,-38],[-23,-44.5],[4,-44.5],[20,-37],[36,-40],[46,-32],[58,-24],[64,-3],[60,20],[38,42],[-15,51],[-66,43],[-109,31]];
let top=poly.map(p=>[p[0],0,p[1]]),bot=poly.map(p=>[p[0]*1.09,-13,p[1]*1.18]);for(let i=0;i<top.length;i++){let j=(i+1)%top.length;face([top[i],top[j],bot[j],bot[i]],shade(terrain,.77+(i%3)*.035),null,true)}face(bot,"#788a68");face(top,terrain);
let GP=[[61,-35],[79,-55],[109,-58],[129,-43],[134,-20],[117,4],[89,14],[65,-2]];let gt=GP.map(p=>[p[0],2,p[1]]),gb=GP.map(p=>[p[0]*1.015,-11,p[1]*1.1]);for(let i=0;i<gt.length;i++)face([gt[i],gt[(i+1)%gt.length],gb[(i+1)%gt.length],gb[i]],shade(terrain,.75+(i%3)*.04),null,true);face(gt,"#98a679");faces.forEach(f=>f.layer=0);
// A lighter landscape frames the walled hill, without competing with the palace.
const riverLine=[[-190,-25],[-169,-36],[-149,-48],[-124,-56],[-96,-61],[-68,-66],[-42,-70],[-10,-73],[19,-76],[48,-80]];
function riverZ(x){for(let i=1;i<riverLine.length;i++){let [a,b]=riverLine[i-1],[c,e]=riverLine[i];if(x<=c)return b+(e-b)*(x-a)/(c-a)}return -80}
function groundY(x,z){
 if(x<58&&z<-35){let dist=Math.abs(z-riverZ(x));return -16+Math.min(14,dist*.48)+Math.max(0,riverZ(x)-z-27)*.11}
 if(x>65&&z<-60)return -1.5+Math.min(13,(-z-60)*.31+(x-65)*.025);
 return -1.5-Math.max(0,z-107)*.14-Math.max(0,Math.abs(x)-161)*.12;
}
const landShape=[[-192,-23],[-180,-61],[-146,-92],[-101,-103],[-39,-112],[38,-111],[95,-101],[163,-108],[186,-77],[196,-31],[195,17],[172,65],[131,108],[64,126],[-16,128],[-91,118],[-154,101],[-189,61]];
function inLand(x,z){let inside=false;for(let i=0,j=landShape.length-1;i<landShape.length;j=i++){let a=landShape[i],b=landShape[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])inside=!inside}return inside}
function landFace(v,c,layer){face(v,c);faces[faces.length-1].layer=layer;faces[faces.length-1].context=true}
landFace(landShape.map(v=>[v[0],-19,v[1]]),"#d4dbcb",-4);
for(let i=0;i<landShape.length;i++){let a=landShape[i],b=landShape[(i+1)%landShape.length];landFace([[a[0],groundY(...a),a[1]],[b[0],groundY(...b),b[1]],[b[0],-19,b[1]],[a[0],-19,a[1]]],"#d1d8c5",-3)}
const grid=9;
for(let x=-193;x<195;x+=grid)for(let z=-112;z<128;z+=grid){
 let corners=[[x,z],[x+grid,z],[x+grid,z+grid],[x,z+grid]];
 if(!inLand(x+grid/2,z+grid/2))continue;
 let v=corners.map(a=>[a[0],groundY(...a),a[1]]),n=groundY(x,z),c=n<-10?"#c7d6c3":z<-70?"#dbe2ce":z>58?"#e0e4d4":"#d7dec9";
 landFace([v[0],v[1],v[2]],shade(c,.99+.012*Math.sin(x*.13+z*.16)),-2);
 landFace([v[0],v[2],v[3]],shade(c,.99+.012*Math.sin(x*.17-z*.09)),-2);
}
function ribbon(points,w,c,layer=-1,offset=.22){
 for(let j=1;j<points.length;j++){let [x,z]=points[j-1],[a,b]=points[j],n=Math.hypot(a-x,b-z),u=-(b-z)*w/n/2,v=(a-x)*w/n/2,coords=[[x+u,z+v],[a+u,b+v],[a-u,b-v],[x-u,z-v]];landFace(coords.map(q=>[q[0],groundY(...q)+offset,q[1]]),c,layer)}
}
ribbon(riverLine,5.4,"#aac7c7",-1,.5);
ribbon(riverLine.map(p=>[p[0],p[1]-6]),4.0,"#eee9d9",-1,.35);
ribbon(riverLine.map(p=>[p[0],p[1]+6]),2.6,"#f0ebdc",-1,.35);
function trail(points,w=2.6){ribbon(points,w,"#f5f0df",-.5,.35)}
trail([[-151,50],[-135,49],[-113,53],[-87,47],[-64,40],[-34,48],[3,47],[47,48],[92,35],[139,15],[156,6]],5);
trail([[-139,50],[-129,63],[-117,76],[-100,88],[-72,93],[-24,87],[12,76],[33,83],[62,89]],3.5);
trail([[-102,62],[-83,67],[-49,67],[-5,58],[12,70]],3.2);
for(let i=0;i<42;i++){let x=-145+i*7.05,z=48+Math.sin(i*1.7)*10;if(x>-60&&x<63)z+=18;if(i%4!==0)tree(x,z,3.5+(i%3),1.3,-1.2)}
for(let i=0;i<19;i++){let x=-142+i*12,z=99+Math.sin(i*1.5)*3;tree(x,z,3.7,1.45,-1.2)}

floor(-114,-21,44,39,path,"alcazaba");wall(-119,-22,-78,-21,6,"alcazaba");wall(-120,19,-78,19,6,"alcazaba");wall(-120,-20,-120,19,6,"alcazaba");wall(-78,-20,-78,19,6,"alcazaba");fortTerrace(-119,-12,13,13,0,17,"alcazaba");fortTerrace(-83,-24,12,10,0,13,"homenaje",true);fortTerrace(-82,13,10,10,0,9,"alcazaba",true);fortTerrace(-106,-24,9,7,0,9,"alcazaba",true);
// Torre de la Vela: present-day uncrenellated terrace, bell gable and small access housing.
box(-113,-8.8,2.1,2.8,17,1.15,brick,"alcazaba",true);
masonryGate(-116.4,-.25,3.8,.58,17.75,2.5,"alcazaba",brick,1.45,1.05);
hipRoof(-116.55,-.4,4.1,.88,20.25,.46,roof,"alcazaba");
cylinder(-114.5,.04,.29,18.65,.65,"#6e6850","alcazaba",10);
cylinder(-114.5,.04,.43,18.55,.13,"#6e6850","alcazaba",10);

for(let i=0;i<3;i++)for(let j=0;j<4;j++){let x=-102+j*6,z=-14+i*9;box(x,z,4.6,.6,0,1.2,stone,"barrio");box(x,z,.6,6,0,1.2,stone,"barrio");box(x+4.6,z,.6,6,0,1.2,stone,"barrio")}
roundTerrace(-76,-5,4.1,0,8,"cubo");fortTerrace(-114,-29,9,6,0,8,"armas");
floor(-112,21,31,6,grass,"adarves");floor(-111,23,29,1.5,path,"adarves");for(let x=-109;x<-82;x+=4){tree(x,25,3,1);box(x,21.5,2.5,.7,0,.5,hedge,"adarves")}
floor(-72,-22,13,45,path,"aljibes");for(let z=-18;z<20;z+=6)tree(-66,z,4,1.5);
// Nasrid palaces use a single fine-grained ground plan for every map tier.
// Only the explicitly selected Hall of the Ambassadors can reveal its interior.
// Ground-plan relations based on the Patronato archive P-000797 and Uhde (1892).
function slabWall(axis,a,b,l0,l1,y,h,t,c,id){
 if(l1-l0<.015||h<.015)return;
 if(axis==="x")box(l0,a-t/2,l1-l0,t,y,h,c,id,true);
 else box(a-t/2,l0,t,l1-l0,y,h,c,id,true);
}
function threshold(axis,a,center,w,id){
 if(axis==="x")floor(center-w/2,a-.9,w,1.8,"#b69b73",id,.27);
 else floor(a-.9,center-w/2,1.8,w,"#b69b73",id,.27);
}
// A true arch opening: jambs on both sides, open space beneath a curved lintel.
function doorWall(axis,a,l0,l1,id,open=[],opt={}){
 const h=opt.h||3.35,t=opt.t||.65,c=opt.c||stone,y=opt.y||0;
 let last=l0;
 const list=open.slice().sort((p,q)=>p[0]-q[0]);
 for(const [center,w] of list){
  const left=center-w/2,right=center+w/2;
  if(left<last||right>l1)continue;
  slabWall(axis,a,0,last,left,y,h,t,c,id);
  // A narrow jamb highlight, and a real curved hole rather than a painted black door.
  const r=w/2,spring=Math.min(h-r-.27,1.65),n=12,band=.18,depth=t*.54;
  const vertex=(along,height,side)=>axis==="x"?[along,y+height,a+side*depth/2]:[a+side*depth/2,y+height,along];
  // The masonry above the arch is cut away so even a bird's-eye view reveals
  // exactly which sections of wall are passable openings.
  for(let i=0;i<n;i++){
   const a0=Math.PI-i*Math.PI/n,a1=Math.PI-(i+1)*Math.PI/n;
   const v=(q,rad,side)=>vertex(center+Math.cos(q)*rad,spring+Math.sin(q)*rad,side);
   let A=v(a0,r,-1),B=v(a1,r,-1),C=v(a1,r+band,-1),D=v(a0,r+band,-1),E=v(a0,r,1),F=v(a1,r,1),G=v(a1,r+band,1),H=v(a0,r+band,1);
   face([A,B,C,D],"#c6a57c",id);face([E,H,G,F],"#d8be95",id);face([A,E,F,B],"#ab8b62",id);face([D,C,G,H],"#e8d2ac",id);
  }
  // Light stone accents around both jambs.
  const jamb=.11;
  if(axis==="x"){box(left-jamb,a-t*.58,jamb,t*1.16,y,spring,"#e7d1ad",id);box(right,a-t*.58,jamb,t*1.16,y,spring,"#e7d1ad",id)}
  else {box(a-t*.58,left-jamb,t*1.16,jamb,y,spring,"#e7d1ad",id);box(a-t*.58,right,t*1.16,jamb,y,spring,"#e7d1ad",id)}
  if(y===0)threshold(axis,a,center,w,id);
  last=right;
 }
 slabWall(axis,a,0,last,l1,y,h,t,c,id);
}
function detailedFloor(x,z,w,d,id,c="#e9d9b9"){
 // A segmented paving surface with a quiet perimeter band.
 const nx=Math.ceil(w/2.2),nz=Math.ceil(d/2.2);
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){floor(x+i*w/nx,z+j*d/nz,w/nx,d/nz,c,id,.18);faces[faces.length-1].seam=true}
}
function marbleColumn(x,z,h,id){
 cylinder(x,z,.29,0,.18,"#c8b591",id,8);cylinder(x,z,.16,.18,h-.43,"#eee1c6",id,8);cylinder(x,z,.26,h-.25,.25,"#d9c29b",id,8);
}
// A gallery roof sits directly on the column capitals; narrow eaves never cover the courtyard.
function galleryRoof(x,z,w,d,h,id,axis="z",rise=0){
 const e=.32,c="#b18360",nx=Math.ceil(w/.8),nz=Math.ceil(d/.8);
 const height=(X,Z)=>h+e+rise*(axis==="z"?(Z-z)/d:(X-x)/w);
 const v=(X,Z)=>[X,height(X,Z),Z];
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
  const X=x+w*i/nx,Z=z+d*j/nz,U=x+w*(i+1)/nx,V=z+d*(j+1)/nz;
  const p=[v(X,Z),v(U,Z),v(U,V),v(X,V)],b=p.map(v=>[v[0],v[1]-e,v[2]]);
  for(const k of [j===0?0:-1,i===nx-1?1:-1,j===nz-1?2:-1,i===0?3:-1])if(k>=0)face([b[k],b[(k+1)%4],p[(k+1)%4],p[k]],"#d4ba91",id);
  face(p,c,id);faces[faces.length-1].seam=true;
 }
}
// Front-facing arcade spandrels fill the gap from the curved arch to the roof.
// Each arch is supported by the column capitals rather than floating in the court.
function arcade(axis,a,points,y,top,id,depth=.24){
 for(let j=1;j<points.length;j++){
  const L=points[j-1],R=points[j],C=(L+R)/2,r=(R-L)/2-.07;
  const v=(x,h,side)=>axis==="x"?[x,h,a+side*depth/2]:[a+side*depth/2,h,x];
  for(let i=0;i<12;i++){
   const t0=Math.PI-i*Math.PI/12,t1=Math.PI-(i+1)*Math.PI/12;
   const x0=C+r*Math.cos(t0),x1=C+r*Math.cos(t1);
   const h0=y+Math.min(.97,r*.81,top-y-.11)*Math.sin(t0),h1=y+Math.min(.97,r*.81,top-y-.11)*Math.sin(t1);
   const A=v(x0,h0,-1),B=v(x1,h1,-1),C1=v(x1,top,-1),D=v(x0,top,-1);
   const E=v(x0,h0,1),F=v(x1,h1,1),G=v(x1,top,1),H=v(x0,top,1);
   face([A,B,C1,D],"#d9bd96",id);face([E,H,G,F],"#ead3ad",id);
   face([A,E,F,B],"#b99b76",id);
   // Tiny edge band accentuates the curve without outlining every polygon.
   const band=.085;
   face([E,F,v(x1,h1+band,1),v(x0,h0+band,1)],"#f1dfbf",id);
  }
  slabWall(axis,a,0,L,L+.08,y,top-y,depth,"#d6ba90",id);
  slabWall(axis,a,0,R-.08,R,y,top-y,depth,"#d6ba90",id);
 }
}
function tileCanopy(x,z,w,d,h,id,rise=.55){
 box(x-.09,z-.09,w+.18,d+.18,h,.19,"#846044",id,true);
 hipRoof(x-.14,z-.14,w+.28,d+.28,h+.19,rise,roof,id);
}
function archPanel(axis,a,c,y,w,h,id,fill="#80634b"){
 const r=w/2,S=y+h-r;
 const v=(p,q)=>axis==="x"?[p,q,a]:[a,q,p];
 const pts=[v(c-r,y),v(c+r,y),v(c+r,S)];
 for(let i=1;i<=12;i++){const t=i*Math.PI/12;pts.push(v(c+r*Math.cos(t),S+r*Math.sin(t)))}
 face(pts,fill,id,true);
}
function detailedPool(x,z,w,d,id){
 floor(x-.2,z-.2,w+.4,d+.4,"#d7c5a0",id,.23);
 floor(x,z,w,d,water,id,.32);
 for(const q of [[x-.2,z-.2,w+.4,.2],[x-.2,z+d,w+.4,.2],[x-.2,z,.2,d],[x+w,z,.2,d]])box(q[0],q[1],q[2],q[3],.22,.14,"#c3b99d",id);
}
// 1. Mexuar, the administrative hall and its adjoining Golden Room courtyard.
detailedFloor(-62,-17,11,12,"mexuar");
doorWall("x",-17,-62,-51,"mexuar",[],{h:3.3});
doorWall("x",-5,-62,-51,"mexuar",[[ -57,2.1 ]],{h:3.3});
doorWall("z",-62,-17,-5,"mexuar",[[-10.5,2.2]],{h:3.3});
doorWall("z",-51,-17,-5,"mexuar",[[-12,2.3]],{h:3.3});
for(let x of [-59.2,-54.2])for(let z of [-14,-8])marbleColumn(x,z,2.6,"mexuar");
detailedFloor(-50.65,-17,8.6,12,"gold","#e8d8bc");
detailedFloor(-50.65,-23,8.6,6,"gold","#ddc7a4");
doorWall("x",-23,-51,-42,"gold",[],{h:3.2});
doorWall("z",-51,-23,-17,"gold",[],{h:3.2});
doorWall("z",-42,-23,-17,"gold",[],{h:3.2});
doorWall("x",-17,-51,-42,"gold",[[-46.5,2.05]],{h:3.1});
doorWall("x",-5,-51,-42,"gold",[[-47,1.6]],{h:3.1});
doorWall("z",-42,-17,-5,"gold",[[-14,1.65],[-8.2,1.65]],{h:3.6,c:"#d9b991"});
cylinder(-46.5,-11,1.05,.2,.18,"#b4a686","gold",16);cylinder(-46.5,-11,.78,.37,.045,water,"gold",16);
// Golden courtyard: shaded north portico and the decorative Comares facade.
const goldCols=[-50.7,-48.7,-46.5,-44.3,-42.3];
for(const x of goldCols.slice(1,-1))marbleColumn(x,-17.0,1.9,"gold");
arcade("x",-17,goldCols,1.9,3.05,"gold");
tileCanopy(-50.7,-22.95,8.5,5.95,3.23,"gold",1.13);
for(const z of [-14,-8.2]){
 archPanel("z",-41.64,z,2.05,1.12,1.53,"gold","#b49a76");
}
// 2. Comares: long pool, colonnaded ends, Hall of the Boat and throne hall.
detailedFloor(-41.3,-19,12.3,25,"myrtles");
doorWall("z",-41.3,-19,6,"myrtles",[[-13.9,1.65]],{h:3.6});
doorWall("z",-29,-19,6,"myrtles",[[1.5,1.55]],{h:3.5});
doorWall("x",6,-41.3,-29,"myrtles",[[-35.15,2.1]],{h:3.4});
doorWall("x",-19,-41.3,-29,"myrtles",[[-35.15,2.5]],{h:3.45});
detailedPool(-38.55,-15.6,6.8,18.15,"myrtles");
// Myrtle hedges are two continuous trimmed borders, framing the long reflective pool.
for(const x of [-40.55,-30.35]){
 box(x,-15.4,.63,17.75,.18,.44,hedge,"myrtles");
 for(let z=-15.3;z<2;z+=1.2)box(x+.035,z,.56,Math.min(1.2,2.3-z),.62,.065,"#587b50","myrtles");
}
// Seven bays and a wider central arch on each of the two pavilion fronts.
const myrtleCols=[-41.1,-39.55,-38.05,-36.5,-33.8,-32.25,-30.75,-29.2];
for(const x of myrtleCols.slice(1,-1))for(const z of [-17.9,4.1])marbleColumn(x,z,1.9,"myrtles");
for(const z of [-17.9,4.1])arcade("x",z,myrtleCols,1.9,3.08,"myrtles");
tileCanopy(-41.3,-19.15,12.3,1.85,3.08,"myrtles",.55);
tileCanopy(-41.3,3.55,12.3,2.55,3.08,"myrtles",.62);
// Hall of the Boat is part of the Comares approach, not an additional pin.
detailedFloor(-42.3,-23.7,14.3,4.7,"ambassadors","#deca9f");
doorWall("z",-42.3,-23.7,-19,"ambassadors",[],{h:3.2});
doorWall("z",-28,-23.7,-19,"ambassadors",[],{h:3.2});
doorWall("x",-23.7,-43,-27,"ambassadors",[[-35.15,2.8]],{h:4.8,c:brick});
detailedFloor(-43,-35,16,11.3,"ambassadors","#d9c2a0");
doorWall("x",-35,-43,-27,"ambassadors",[],{h:5.2,t:1.1,c:brick});
doorWall("z",-43,-35,-23.7,"ambassadors",[],{h:5.2,t:1.1,c:brick});
doorWall("z",-27,-35,-23.7,"ambassadors",[],{h:5.2,t:1.1,c:brick});
// Three inset niches per outer side; dark inset panels are decorative, not exits.
// The lower shell is exactly the same in both modes. The upper mass and terrace
// are hidden only when the user actually selects the Ambassadors' Hall.
for(const z of [-32.8,-29.4,-26]){
 archPanel("z",-42.38,z,.45,1.65,2.9,"ambassadors","#a88f70");
 archPanel("z",-27.62,z,.45,1.65,2.9,"ambassadors","#a88f70");
}
for(const x of [-40.3,-35,-29.7])archPanel("x",-34.38,x,.45,1.7,2.95,"ambassadors","#a88f70");
const towerCap=faces.length;
// Same footprint as the room below; full exterior silhouette with continuous crenellated terrace.
box(-43.55,-35.55,17.1,12.4,5.2,6.8,brick,"ambassadors",true);
fortTerrace(-43.55,-35.55,17.1,12.4,11.8,.2,"ambassadors",true);
// Recessed upper windows and smaller slit windows to break the previously blank walls.
for(const z of [-35.57,-23.13]){
 for(const x of [-40.3,-35,-29.7]){
  archPanel("x",z,x,7.3,.98,1.72,"ambassadors","#8b6549");
  archPanel("x",z,x,10.2,.42,.7,"ambassadors","#9c7555");
 }
}
for(const x of [-43.57,-26.43])for(const z of [-32.4,-29.4,-26.4]){
 archPanel("z",x,z,7.3,.87,1.62,"ambassadors","#8b6549");
 archPanel("z",x,z,10.2,.37,.68,"ambassadors","#9c7555");
}
for(let i=towerCap;i<faces.length;i++)faces[i].comaresCover=true;
// Tile-roofed Hall of the Boat along the tower's courtyard-facing side.
tileCanopy(-42.3,-23.05,14.3,3.9,3.3,"ambassadors",.75);
// 3. Lions Palace, elongated east–west court with true colonnaded access points.
detailedFloor(-24.5,-14,22.5,15.6,"lions","#eee0c4");
doorWall("z",-24.5,-14,1.6,"lions",[[-6.5,1.65]],{h:3.1});
doorWall("x",-14,-24.5,-2,"lions",[[-14.2,2.3]],{h:3.4});
doorWall("x",1.6,-24.5,-2,"lions",[[-14.2,2.3]],{h:3.4});
doorWall("z",-2,-14,1.6,"kings",[[-10.8,2.65],[-6.2,2.65],[-1.6,2.65]],{h:3.45});
// Arcaded cloister, continuous canopy and two larger end pavilions.
const lionX=Array.from({length:14},(_,i)=>-22.8+i*19.2/13);
const lionZ=Array.from({length:9},(_,i)=>-12.1+i*11.85/8);
for(const x of lionX)for(const z of [-12.1,-.25])marbleColumn(x,z,1.95,"lions");
for(const z of lionZ.slice(1,-1))for(const x of [-22.8,-3.6])marbleColumn(x,z,1.95,"lions");
for(const z of [-12.1,-.25])arcade("x",z,lionX,1.95,2.85,"lions");
for(const x of [-22.8,-3.6])arcade("z",x,lionZ,1.95,2.85,"lions");
for(const x of [-19.3,-7]){
 for(const z of [-9.35,-6.6,-3.85])marbleColumn(x,z,1.95,"lions");
 arcade("z",x,[-9.35,-6.6,-3.85],1.95,2.85,"lions");
}
tileCanopy(-24.5,-14,22.5,2.45,2.85,"lions",.55);
tileCanopy(-24.5,-.7,22.5,2.3,2.85,"lions",.52);
tileCanopy(-24.5,-11.55,2.15,10.85,2.85,"lions",.48);
tileCanopy(-4.05,-11.55,2.05,10.85,2.85,"lions",.46);
// Each end pavilion has its distinct canopy, leaving the four paths legible.
for(const [x,z] of [[-23,-9.7],[-7.1,-9.7]]){box(x,z,4.2,6.2,2.85,.22,"#d9c5a3","lions");let m=x+2.1;face([[x,3.07,z],[x+4.2,3.07,z],[m,4.15,z+3.1]],roof,"lions",true);face([[x+4.2,3.07,z],[x+4.2,3.07,z+6.2],[m,4.15,z+3.1]],shade(roof,.9),"lions",true);face([[x+4.2,3.07,z+6.2],[x,3.07,z+6.2],[m,4.15,z+3.1]],shade(roof,1.08),"lions",true);face([[x,3.07,z+6.2],[x,3.07,z],[m,4.15,z+3.1]],shade(roof,.83),"lions",true)}
for(let x=-22.4;x<-4.01;x+=.6)floor(x,-6.55,Math.min(.6,-4-x),.58,water,"lions",.29);for(let z=-12;z<-.31;z+=.6)floor(-14.49,z,.58,Math.min(.6,-.3-z),water,"lions",.29);
// Twelve small, faceted lion supports arranged radially below the fountain basin.
function lionBlock(a,r,w,d,y,h,c){
 const X=-14.2+r*Math.cos(a),Z=-6.26+r*Math.sin(a),u=[Math.cos(a),Math.sin(a)],v=[-u[1],u[0]];
 const at=(m,n,Y)=>[X+m*u[0]+n*v[0],Y,Z+m*u[1]+n*v[1]];
 const p=[at(-d/2,-w/2,y),at(d/2,-w/2,y),at(d/2,w/2,y),at(-d/2,w/2,y)],q=p.map(k=>[k[0],k[1]+h,k[2]]);
 for(let i=0;i<4;i++)face([p[i],p[(i+1)%4],q[(i+1)%4],q[i]],shade(c,.86+i*.045),"lions");
 face(q,shade(c,1.05),"lions");
}
for(let i=0;i<12;i++){
 const a=i*Math.PI/6,c="#e5d3b5";
 lionBlock(a,1.14,.36,.67,.25,.33,c);
 lionBlock(a,1.5,.39,.34,.43,.34,c);
 lionBlock(a,1.61,.27,.22,.42,.17,"#d4c0a0");
 lionBlock(a,1.39,.34,.17,.18,.13,c);
}
cylinder(-14.2,-6.26,1.05,.25,.65,stone,"lions",16);cylinder(-14.2,-6.26,.86,.91,.04,water,"lions",16);
// A west entrance vestibule separates the court from Comares.
detailedFloor(-28.7,-12.0,4.2,13.5,"lions","#dfcbaa");
doorWall("x",-12,-28.7,-24.5,"lions",[],{h:3.1});
doorWall("x",1.5,-28.7,-24.5,"lions",[[-26.6,1.5]],{h:3.1});
// South and north chambers have one principal doorway towards the courtyard.
detailedFloor(-21.25,1.94,14.1,9.25,"abenc","#e3d2b2");
doorWall("z",-21.25,1.6,11.2,"abenc",[],{h:3.6});doorWall("z",-7.15,1.6,11.2,"abenc",[],{h:3.6});doorWall("x",11.2,-21.25,-7.15,"abenc",[],{h:3.6});
detailedPool(-15.1,5.3,1.8,1.8,"abenc");
detailedFloor(-21.2,-25.5,14.2,11.25,"sisters","#e3d2b2");
doorWall("z",-21.2,-25.5,-14,"sisters",[],{h:3.7});doorWall("z",-7,-25.5,-14,"sisters",[],{h:3.7});doorWall("x",-25.5,-21.2,-7,"sisters",[[-14.2,2.5]],{h:3.7});
detailedPool(-15.1,-20.6,1.8,1.8,"sisters");
// East: three chambers connected to the courtyard by the three arched openings.
detailedFloor(-1.65,-14,7.0,15.6,"kings","#ddc7a6");
doorWall("z",5.35,-14,1.6,"kings",[],{h:3.6});
doorWall("x",-14,-2,5.35,"kings",[],{h:3.6});doorWall("x",1.6,-2,5.35,"kings",[],{h:3.6});
for(let z of [-8.3,-3.7])doorWall("x",z,-1.65,5.35,"kings",[[1.6,1.7]],{h:2.8});
// 4. Two Sisters -> Ajimeces hall -> Mirador, which overlooks the lower garden.
detailedFloor(-21.2,-29.4,14.2,3.9,"mirador","#ddc7a2");
doorWall("z",-21.2,-29.4,-25.5,"mirador",[],{h:3.2});doorWall("z",-7,-29.4,-25.5,"mirador",[],{h:3.2});doorWall("x",-29.4,-21.2,-7,"mirador",[[-14.2,2.3]],{h:3.2});
detailedFloor(-17.8,-33.2,7.2,3.8,"mirador","#e1cdab");
doorWall("z",-17.8,-33.2,-29.4,"mirador",[],{h:3.1});doorWall("z",-10.6,-33.2,-29.4,"mirador",[],{h:3.1});
// View window: solid sill, two openings above, not a walk-through door.
box(-17.8,-33.6,7.2,.65,0,.85,stone,"mirador");doorWall("x",-33.28,-17.8,-10.6,"mirador",[[-15.8,1.85],[-12.6,1.85]],{h:2.5,y:.85});
detailedFloor(-20.7,-43.2,15,9.6,"lindaraja","#d2d4ad");
doorWall("x",-43.2,-20.7,-5.7,"lindaraja",[],{h:2.8});
doorWall("z",-20.7,-43.2,-33.6,"lindaraja",[],{h:2.8});doorWall("z",-5.7,-43.2,-33.6,"lindaraja",[[-38.4,1.6]],{h:2.8});
detailedPool(-15.1,-39.5,3.6,3.4,"lindaraja");
for(let x of [-19.2,-7.1])for(let z of [-41.5,-35.4])tree(x,z,3.6,1.1,.18);
for(let x=-19.3;x<-6.2;x+=2.1)marbleColumn(x,-42.1,2.5,"lindaraja");
galleryRoof(-20.7,-43.2,15,1.65,2.5,"lindaraja");
// Baths between the two palaces; room divisions are architectural, not a public shortcut.
detailedFloor(-26.55,-24,4.75,10,"bath","#d7c4a5");
doorWall("z",-26.55,-24,-14,"bath",[],{h:2.7});doorWall("z",-21.8,-24,-14,"bath",[],{h:2.7});
doorWall("x",-24,-26.55,-21.8,"bath",[],{h:2.7});doorWall("x",-19.2,-26.55,-21.8,"bath",[[-24.1,1.3]],{h:2.7});doorWall("x",-14,-26.55,-21.8,"bath",[],{h:2.7});

// Queen's Robing Room: the same roofed Renaissance loggia in both levels.
box(-4.1,-41,6.5,6,0,8.8,brick,"queen",true);
box(-4.37,-41.27,7.04,6.54,8.8,.23,stone,"queen",true);
for(let x of [-3.95,-.95,2.05])for(let z of [-40.85,-35.5])box(x,z,.37,.37,9.03,2.65,stone,"queen");
for(let z of [-38.2])for(let x of [-3.95,2.05])box(x,z,.37,.37,9.03,2.65,stone,"queen");
box(-4.55,-41.45,7.4,6.9,11.68,.23,"#72523e","queen",true);
hipRoof(-4.65,-41.55,7.6,7.1,11.91,1.48,roof,"queen");

// Charles V circular open court built with a square outer perimeter.
let cx=-25,cz=23,R=12,r=8.1;floor(cx-13,cz-13,26,26,"#b6a388","carlos");let N=40;for(let i=0;i<N;i++){let a=i*2*Math.PI/N,b=(i+1)*2*Math.PI/N;let outerA=R/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))),outerB=R/Math.max(Math.abs(Math.cos(b)),Math.abs(Math.sin(b)));let pa=[cx+outerA*Math.cos(a),0,cz+outerA*Math.sin(a)],pb=[cx+outerB*Math.cos(b),0,cz+outerB*Math.sin(b)],qa=[cx+r*Math.cos(a),0,cz+r*Math.sin(a)],qb=[cx+r*Math.cos(b),0,cz+r*Math.sin(b)];const hi=v=>[v[0],9,v[2]];face([pa,pb,hi(pb),hi(pa)],shade(stone,.82+.15*Math.cos(a)),"carlos");face([qa,hi(qa),hi(qb),qb],shade("#bca88c",.9+.12*Math.cos(a)),"carlos");face([hi(pa),hi(pb),hi(qb),hi(qa)],"#c3aa85","carlos",true);if(i%2===0)cylinder(cx+(r-.5)*Math.cos(a),cz+(r-.5)*Math.sin(a),.35,0,8.6,"#e2cbae","carlos",6)}
// Gates, fountains and the central square.
// Wine Gate is a roofed gateway; Justice is a massive flat-topped gate tower.
masonryGate(-62,0,7,5,0,7,"wine",brick,2.8,2.25);
box(-62.3,-.3,7.6,5.6,7,.24,"#73513d","wine",true);
hipRoof(-62.43,-.43,7.86,5.86,7.24,1.15,roof,"wine");
for(const x of [-59.6,-58.2])box(x,5.02,.68,.045,4.9,1.25,"#6e4d3b","wine");
masonryGate(-63,31,10,7,0,9,"justice",brick,4.2,4.0);
for(const [x,z,w,d] of [[-63,31,10,.42],[-63,37.58,10,.42],[-63,31.42,.42,6.16],[-53.42,31.42,.42,6.16]])box(x,z,w,d,9,.42,brick,"justice",true);
wall(-66,36,-64,42,5);box(-67,39,8,1.3,0,3,stone,"pilar",true);pool(-66,40.5,6,1.3,"pilar");
// Renaissance triple arch (Granadas) and plain masonry Bib gate, not tiled towers.
masonryGate(-141,47,1.8,3,-1.5,5.2,"granadas",stone,.88,1.2);masonryGate(-139.2,47,3.4,3,-1.5,5.2,"granadas",stone,2.35,1.65);masonryGate(-135.8,47,1.8,3,-1.5,5.2,"granadas",stone,.88,1.2);
face([[-141,3.7,46.95],[-134,3.7,46.95],[-137.5,4.65,46.95]],stone,"granadas",true);
face([[-141,3.7,50.05],[-137.5,4.65,50.05],[-134,3.7,50.05]],shade(stone,.9),"granadas",true);
face([[-141,3.7,46.95],[-137.5,4.65,46.95],[-137.5,4.65,50.05],[-141,3.7,50.05]],shade(stone,1.05),"granadas");
face([[-137.5,4.65,46.95],[-134,3.7,46.95],[-134,3.7,50.05],[-137.5,4.65,50.05]],shade(stone,.9),"granadas");
masonryGate(-122,42,6,3,-1.5,5,"bib",brick,2.5,1.8);
cylinder(-99,62,1.5,-1,1.2,stone,"ganivet");box(-99.4,61.6,.8,.8,.2,2.4,brick,"ganivet");cylinder(-82,52,1.2,-1,1.2,stone,"irving");box(-82.4,51.6,.8,.8,.2,2.5,"#82795d","irving");
fortTerrace(-123,72,7,8,-1.5,10.5,"bermejas");fortTerrace(-114,74,7,8,-1.5,12.5,"bermejas");fortTerrace(-106,76,6,7,-1.5,8.5,"bermejas");box(-116,74,15,4,-1,4,brick,"bermejas");
floor(-100,78,15,13,path,"acosta");box(-99,79,13,7,-1,4,"#ded6bf","acosta");box(-95,78,6,5,3,4,"#e5dfcb","acosta");pool(-97,88,8,2,"acosta");
pitched(-115,88,9,7,-1,4,roof,"porcel");
floor(19,74,29,19,grass,"martires");pitched(33,75,12,8,-1,5,roof,"martires");pool(25,83,9,5,"martires");for(let x of [20,44])for(let z of [76,90])tree(x,z,5,1.5,-1);pitched(8,67,8,7,-1,4,roof,"falla");
masonryGate(-10,37,7,3,0,4.2,"carros",brick,3.15,1.65);
// Santa Maria: Latin-cross massing, prominent belfry, and a separate low bath complex.
pitched(-4.8,16.8,7.0,12.4,0,5.9,roof,"church");
pitched(-6.3,19.1,1.5,4.2,0,4.8,roof,"church");
pitched(2.2,19.1,2.2,4.2,0,4.8,roof,"church");
box(-4.8,26.4,2.7,2.8,0,8.8,"#b79370","church",true);
box(-4.99,26.2,3.08,3.18,8.8,.25,stone,"church",true);
for(const q of [[-4.35,26.19,1.5,.08],[-4.35,29.4,1.5,.08],[-5.0,26.8,.08,1.75],[-1.88,26.8,.08,1.75]])box(...q,7.15,1.35,"#77634f","church");
cylinder(-3.45,27.8,1.27,9.05,.95,"#ceb28b","church",8);
cone(-3.45,27.8,1.30,10,1.85,"#808780");faces.slice(-8).forEach(f=>f.id="church");
box(-3.52,27.72,.14,.16,11.85,.74,"#675a49","church");box(-3.78,27.72,.66,.16,12.25,.13,"#675a49","church");
box(-.85,29.2,1.5,.12,0,2.6,"#846b53","church",true);
// Bath: low rectangular envelope with simplified barrel-vaulted massing.
box(.15,9.5,5.2,4.5,0,1.75,"#bf9d78","mosquebath",true);
for(let j=0;j<2;j++){
 const x=.15+j*2.6,cz=11.75,R=1.27;
 for(let i=0;i<8;i++){let a=i*Math.PI/8,b=(i+1)*Math.PI/8;
 const A=[x+1.3+R*Math.cos(a),1.75+R*.65*Math.sin(a),9.5],B=[x+1.3+R*Math.cos(b),1.75+R*.65*Math.sin(b),9.5],C=[B[0],B[1],14],D=[A[0],A[1],14];
 face([A,B,C,D],shade("#b58b65",.92+.13*Math.sin((a+b)/2)),"mosquebath",true);
 face([[A[0],1.75,9.5],A,B,[B[0],1.75,9.5]],"#bd9b77","mosquebath");
 face([[A[0],1.75,14],D,C,[B[0],1.75,14]],"#b49270","mosquebath");
 }
}
box(2.05,14,1.2,.07,0,1.34,"#77614b","mosquebath");
// Seven Floors Gate: two square, flat-topped flanking masses and a recessed arch.
const sevenStart=faces.length;
for(const x of [33.8,41.0]){
 box(x,29.3,3.35,8.6,0,8.5,brick,"seven",true);
 box(x,29.3,3.35,8.6,8.5,.18,"#ba9b80","seven",true);
}
doorWall("x",36.55,37.15,41,"seven",[[39.075,2.05]],{h:6.9,t:.65,c:brick});
box(37.15,29.3,3.85,7.25,6.9,.25,brick,"seven",true);
doorWall("x",29.55,37.15,41,"seven",[[39.075,2]],{h:6.9,t:.55,c:brick});
// Low curved outer bastion, schematic footprint, open central approach.
for(const [cx,start,end] of [[35.65,0.15,Math.PI],[42.5,0,Math.PI-.15]]){
 const R=2.15,inner=1.58,n=12;
 for(let i=0;i<n;i++){
  const a=start+(end-start)*i/n,b=start+(end-start)*(i+1)/n;
  const v=(ang,r,y)=>[cx+r*Math.cos(ang),y,37.6+r*Math.sin(ang)];
  face([v(a,R,0),v(b,R,0),v(b,R,1.2),v(a,R,1.2)],shade(brick,.85),"seven",true);
  face([v(a,inner,0),v(a,inner,1.2),v(b,inner,1.2),v(b,inner,0)],brick,"seven");
  face([v(a,R,1.2),v(b,R,1.2),v(b,inner,1.2),v(a,inner,1.2)],stone,"seven",true);
 }
}
// Set the gate footprint back onto the hillside platform, rather than over its edge.
for(let i=sevenStart;i<faces.length;i++)faces[i].v=faces[i].v.map(([x,y,z])=>[x-2.2,y,z-2.5]);
floor(21,31,11,7,path,"abruins");for(let x=22;x<32;x+=3)box(x,32,.6,5,0,1.2,stone,"abruins");pitched(7,11,8,7,0,4,roof,"parador");
floor(9,18,13,12,grass,"sanfran");pool(13.7,22.6,2.8,2.8,"sanfran");for(let x of [10,19])for(let z of [19,27])tree(x,z,4,1);
// Partal and tower walks.
floor(14,-29,25,24,grass,"partal");
// Same silhouette in both map levels: the Ladies' Tower is a roofed palace, not a fortification.
detailedFloor(14,-31,15,9.1,"partal","#e4d3b2");
doorWall("x",-22,14,29,"partal",[[15.65,1.95],[18.55,1.95],[21.5,2.5],[24.45,1.95],[27.35,1.95]],{h:3.55,t:.52,c:"#dfc49b"});
doorWall("z",14,-31,-22,"partal",[],{h:3.55});
doorWall("z",29,-31,-22,"partal",[[-27,1.5]],{h:3.55});
doorWall("x",-26,14,29,"partal",[[21.5,2.35]],{h:3.1});
doorWall("x",-31,14,29,"partal",[],{h:3.55});
box(13.75,-31.25,15.5,9.65,3.55,.25,"#745140","partal",true);
hipRoof(13.65,-31.35,15.7,9.85,3.8,1.45,roof,"partal");
box(15.65,-35,5.9,5.6,0,7.9,brick,"partal",true);
// Three upper arched windows, modeled as dark recessed-looking wall openings.
function ladiesWindow(x,z,y,w,h,axis){
 const r=w/2, spring=y+h-r;
 const V=(a,b)=>axis==="x"?[a,b,z]:[x,b,a],mid=axis==="x"?x:z;
 const pts=[V(mid-r,y),V(mid+r,y),V(mid+r,spring)];
 for(let i=1;i<=10;i++){const a=i*Math.PI/10;pts.push(V(mid+r*Math.cos(a),spring+r*Math.sin(a)))}
 face(pts,"#664c3b","partal",true);
}
for(let x of [17.05,18.6,20.15]){ladiesWindow(x,-29.36,5.65,.9,1.65,"x");ladiesWindow(x,-35.04,5.65,.9,1.65,"x")}
for(let z of [-33.6,-32.1,-30.65]){ladiesWindow(21.59,z,5.65,.85,1.6,"z");ladiesWindow(15.61,z,5.65,.85,1.6,"z")}
box(15.35,-35.3,6.5,6.2,7.9,.22,"#71513e","partal",true);
hipRoof(15.25,-35.4,6.7,6.4,8.12,1.55,roof,"partal");
pool(15,-20,14,11,"partal");for(let x=13;x<42;x+=5){tree(x,-3,5,1.6);if(x<14||x>29)tree(x,-28,3,1)}

floor(4,6,45,10,path);for(let i of [3,4]){let x=2+i*8;pitched(x,18,6,8,0,4,roof,null);tree(x+2,31,5,1.9)}wall(35,-28,55,-14,5);
pitched(27,-35,5,5,0,5,roof,"oratory");partalTower(33,-37,5,5,9,"picos",true);floor(20,1,15,10,path,"yusuf");pool(24,3,7,4,"yusuf");for(let x of [20,34])box(x,1,.6,10,0,1.4,stone,"yusuf");box(20,1,15,.6,0,1.4,stone,"yusuf");
// Partal terraces and ascending garden steps, with the two eastern tower-palaces.
// Connect the stair run to a real, landscaped terrace with a second descent.
// All treads have full support and a shared edge, and both termini join footpaths.
const psZ=-13, psD=4.7, psH=3.4, psX=30.5, psT=.8, psN=10, psEnd=psX+psN*psT, psEast=46;
for(let i=0;i<psN;i++){
 const x=psX+i*psT,h=psH*(i+1)/psN;
 box(x,psZ,psT,psD,0,h,stone,"partalsteps",true);
}
// Contiguous terrace, open walking strip in the middle, planted sides.
let psBase=faces.length;box(psEnd,psZ-2.5,psEast-psEnd,psD+5,0,psH,"#a99574","partalsteps",true);faces.splice(psBase+4,1);
for(const [x,z,w,d,c] of [[psEnd,psZ,psEast-psEnd,psD,path],[psEnd,psZ-2.5,psEast-psEnd,2.5,grass],[psEnd,psZ+psD,psEast-psEnd,2.5,grass]]){
 for(let i=0;i<Math.ceil(w/1.5);i++){const n=Math.ceil(w/1.5);floor(x+i*w/n,z,w/n,d,c,"partalsteps",psH+.018)}
}
for(const z of [psZ-1.45,psZ+psD+1.45]){
 for(const x of [psEnd+1.3,psEast-1.3])tree(x,z,3.1,.85,psH);
 box(psEnd+.25,z-.22,psEast-psEnd-.5,.44,psH,.32,hedge,"partalsteps");
}
for(let i=0;i<psN;i++){
 const x=psEast+i*.72,h=psH*(psN-i-1)/psN;
 if(h>0)box(x,psZ,.72,psD,0,h,stone,"partalsteps",true);
 else floor(x,psZ,.72,psD,path,"partalsteps",.16);
}
// Connect low west and east approaches to the existing garden paths.
floor(29.36,psZ,1.14,psD,path,"partalsteps",.16);
floor(29.36,-8.3,1.14,3.4,path,"partalsteps",.16);
floor(psEast+psN*.72,psZ,1.5,psD,path,"partalsteps",.16);
floor(53.2,-8.3,1.5,3.5,path,"partalsteps",.16);
tree(31,-15.2,4.6,1.05);tree(35.9,-7.2,4.8,.85);
partalTower(36.6,-28,7.7,7.1,9,"captive");box(38,-28.12,1.45,.18,4.5,2.0,"#705546","captive");box(40,-28.12,1.45,.18,4.5,2.0,"#705546","captive");
partalTower(48,-21,8,7,10,"princess");box(50.65,-18.75,2.7,2.5,10,.95,brick,"princess",true);pyramidRoof(50.48,-18.92,3.04,2.84,10.95,.92,roof,"princess");box(49.4,-21.12,1.6,.18,5.2,2.1,"#705546","princess");box(51.7,-21.12,1.6,.18,5.2,2.1,"#705546","princess");
// Continuous outer curtain wall, distinct from the garden stairs.
function curtainWall(ax,az,bx,bz,h){
 const len=Math.hypot(bx-ax,bz-az),ux=(bx-ax)/len,uz=(bz-az)/len,nx=-uz*.6,nz=ux*.6;
 const at=(t,side,y)=>[ax+ux*t+side*nx,y,az+uz*t+side*nz];
 const quad=(l,r,y0,y1,c)=>{
  face([at(l,-1,y0),at(r,-1,y0),at(r,-1,y1),at(l,-1,y1)],shade(c,.86),null,true);
  face([at(l,1,y0),at(l,1,y1),at(r,1,y1),at(r,1,y0)],c,null,true);
  face([at(l,-1,y0),at(l,-1,y1),at(l,1,y1),at(l,1,y0)],shade(c,.82),null,true);
  face([at(r,-1,y0),at(r,1,y0),at(r,1,y1),at(r,-1,y1)],shade(c,.94),null,true);
  face([at(l,-1,y1),at(r,-1,y1),at(r,1,y1),at(l,1,y1)],shade(c,1.1),null,true);
 };
 for(let t=0;t<len;t+=1.6)quad(t,Math.min(t+1.6,len),-.15,h,brick);
 for(let t=.25;t<len-.2;t+=2.1)quad(t,Math.min(t+1,len),h,h+.9,stone);
}
curtainWall(57,-14,61,8,4);wall(42.1,32.5,49,28,4);for(let x=-65;x<50;x+=7){tree(x,38-Math.max(0,x-15)*.18,4.5,1.7)}
// Ravine crossing and Generalife garden terraces.
floor(49,-1,19,4,path,null,1);trail([[61,-16],[54,-24],[51,-36],[42,-46],[35,-50]],3);
floor(62,-34,13,9,path,"auditorium",2.3);for(let j=0;j<5;j++)box(63+j*.5,-33+j*1.05,11-j,1,2.2,.25+j*.18,stone,"auditorium");
for(let j=0;j<8;j++)box(94+j*2,-54+j*.4,2.1,.6,2,.3,water,"royalcanal");
pitched(124.7,-19,7,5,2,3,roof,"amigos");
floor(135,7,13,10,path,"access");pitched(137,9,8,5,-1,4,roof,"access");floor(148,0,10,10,path,"plaza");
pitched(141,-15,7,6,-1,3,roof,"archive");pitched(151,-18,7,6,-1,3,roof,"reserve");floor(66,-10,12,7,path,null,2.1);
// Each Generalife garden has its own layout, with a shared local ground elevation.
 // Split coplanar raised surfaces into small tiles, reducing painter-sort occlusion
 // at oblique camera angles without introducing a fixed screen-space layer.
const gardenLayouts=[];
function gardenTile(x,z,w,d,y,c,id){
 floor(x,z,w,d,c,id,y);faces[faces.length-1].seam=true;
}
function gardenSurface(x,z,w,d,y,c,id){
 const deck=gardenLayouts.find(g=>g.id===id&&x>=g.x-1e-6&&z>=g.z-1e-6&&x+w<=g.x+g.w+1e-6&&z+d<=g.z+g.d+1e-6);
 if(deck){deck.surfaces.push({x,z,w,d,y,c});return;}
 const nx=Math.max(1,Math.ceil(w/1.7)),nz=Math.max(1,Math.ceil(d/1.7));
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)gardenTile(x+i*w/nx,z+j*d/nz,w/nx,d/nz,y,c,id);
}
function gardenDeck(x,z,w,d,y,id,c="#dfd0b3"){
 // Build only the terrace side faces. A partitioned surface is emitted below.
 let start=faces.length;box(x,z,w,d,0,y,brick,id);faces.splice(start+4,1);
 gardenLayouts.push({x,z,w,d,y,id,c,surfaces:[]});
}
function finishGardenDecks(){
 function axis(values){const v=[...new Set(values.map(n=>Math.round(n*1e5)/1e5))].sort((a,b)=>a-b),out=[v[0]];for(let i=1;i<v.length;i++){const n=Math.ceil((v[i]-v[i-1])/1.8);for(let j=1;j<=n;j++)out.push(v[i-1]+(v[i]-v[i-1])*j/n)}return out;}
 for(const g of gardenLayouts){
  const xs=axis([g.x,g.x+g.w,...g.surfaces.flatMap(r=>[r.x,r.x+r.w])]),zs=axis([g.z,g.z+g.d,...g.surfaces.flatMap(r=>[r.z,r.z+r.d])]);
  for(let i=1;i<xs.length;i++)for(let j=1;j<zs.length;j++){
   const x=(xs[i-1]+xs[i])/2,z=(zs[j-1]+zs[j])/2;
   // Exactly one ground or water surface in each cell: no overlapping planes.
   const r=g.surfaces.filter(r=>x>=r.x&&x<=r.x+r.w&&z>=r.z&&z<=r.z+r.d).sort((a,b)=>b.y-a.y)[0]||g;
   gardenTile(xs[i-1],zs[j-1],xs[i]-xs[i-1],zs[j]-zs[j-1],r.y,r.c,g.id);
  }
 }
}
function gardenHedge(x,z,w,d,y,id,h=.38){
 gardenSurface(x,z,w,d,y+.002,hedge,id);
 const nx=Math.max(1,Math.ceil(w/1.6)),nz=Math.max(1,Math.ceil(d/1.6));
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)box(x+i*w/nx,z+j*d/nz,w/nx,d/nz,y,h,hedge,id);
}
function gardenBed(x,z,w,d,y,id){
 gardenSurface(x,z,w,d,y+.018,"#8ea66f",id);
}
function gardenPool(x,z,w,d,y,id){
 // Stone rim surrounds the actual water opening, with its surface at terrace height.
 gardenSurface(x,z,w,d,y+.045,"#c0b79b",id);
 gardenSurface(x+.22,z+.22,w-.44,d-.44,y+.075,water,id);
 for(const q of [[x,z,w,.22],[x,z+d-.22,w,.22],[x,z+.22,.22,d-.44],[x+w-.22,z+.22,.22,d-.44]])box(q[0],q[1],q[2],q[3],y+.04,.16,"#beae8e",id);
}
// Lower gardens: clear pedestrian axis, long beds, independent raised pools.
gardenDeck(64,-18,12,24,3.1,"lower");
for(const [x,z,w,d] of [[64.7,-17,3,9],[64.7,-5,3,9],[72.7,-17,2.6,9],[72.7,-5,2.6,9]]){
 gardenBed(x,z,w,d,3.1,"lower");gardenHedge(x,z,w,.35,3.12,"lower");gardenHedge(x,z+d-.35,w,.35,3.12,"lower");gardenHedge(x,z+.35,.35,d-.7,3.12,"lower");gardenHedge(x+w-.35,z+.35,.35,d-.7,3.12,"lower");
}
gardenPool(68.65,-15.5,3.1,7.1,3.1,"lower");
gardenPool(68.65,-4.5,3.1,7.1,3.1,"lower");
for(let x of [65.5,74.4])for(let z of [-16.2,3.2])tree(x,z,3.1,.9,3.1);
// Narrow medieval approach and the adjacent raised dismounting courtyard.
gardenSurface(76.2,-18.5,2.4,8,3.2,path,"medieval");
gardenDeck(78.8,-17,3.8,5.8,3.2,"descab");
for(const q of [[78.8,-17,3.8,.38],[78.8,-11.58,1.25,.38],[81.3,-11.58,1.3,.38],[82.22,-16.6,.38,5]])box(q[0],q[1],q[2],q[3],3.2,1.55,stone,"descab");
// Court of the Main Canal: water along the long central axis, with side beds.
// No generic hedge crosses its water or pedestrian margins.
gardenDeck(83,-35,15,24,4.1,"acequia");
gardenPool(89.15,-33.4,2.7,20.8,4.1,"acequia");
for(const [x,z,w,d] of [[84.25,-32.8,3.35,8.5],[84.25,-23.3,3.35,8.9],[93.4,-32.8,3.35,8.5],[93.4,-23.3,3.35,8.9]]){
 gardenBed(x,z,w,d,4.1,"acequia");gardenHedge(x,z,w,.34,4.12,"acequia",.28);gardenHedge(x,z+d-.34,w,.34,4.12,"acequia",.28);gardenHedge(x,z+.34,.34,d-.68,4.12,"acequia",.28);gardenHedge(x+w-.34,z+.34,.34,d-.68,4.12,"acequia",.28);
 for(let zz=z+1;zz<z+d-.6;zz+=2.1)cone(x+w/2,zz,.48,4.14,.52,"#779c63");
}
box(83,-35,.42,24,4.1,.9,stone,"acequia",true);
box(97.58,-35,.42,24,4.1,.9,stone,"acequia",true);
let gfBase=faces.length;box(83,-41.2,15,6.2,0,4.1,brick,"acequia");faces.splice(gfBase+4,1);
let gfOverview=faces.length;
box(83,-41.2,15,6.2,4.1,3.15,stone,"acequia",true);
hipRoof(82.75,-41.45,15.5,6.7,7.25,1.12,roof,"acequia");
box(83.15,-40.95,3.1,3.2,7.25,1.75,stone,"acequia",true);
for(const x of [83.65,84.9])box(x,-37.72,.6,.05,7.65,.9,"#725b47","acequia");
hipRoof(82.98,-41.12,3.44,3.54,9, .64,roof,"acequia");
for(let x=84;x<98;x+=2.5)box(x,-35.35,.28,.28,4.1,2.5,stone,"acequia");
for(let k=gfOverview;k<faces.length;k++)faces[k].generalifeOverview=true;
let gfDetail=faces.length;gardenSurface(83,-41.2,15,6.2,4.1,"#e7d6b5","acequia");
doorWall("x",-35,83,98,"acequia",[[85.2,1.7],[88.0,1.7],[90.5,2.1],[93.0,1.7],[95.8,1.7]],{h:3.1,y:4.1,t:.5});
doorWall("z",83,-41.2,-35,"acequia",[],{h:3.1,y:4.1});doorWall("z",98,-41.2,-35,"acequia",[],{h:3.1,y:4.1});doorWall("x",-41.2,83,98,"acequia",[],{h:3.1,y:4.1});
for(let k=gfDetail;k<faces.length;k++)faces[k].generalifeDetail=true;
for(let x of [83.1,96])box(x,-11,1.8,1.4,4.1,1.15,stone,"acequia");
// Sultana courtyard: U-shaped basin with a dry central peninsula and a small fountain.
gardenDeck(98.3,-48,13,16,5.1,"sultana");
const sy0=5.1;
for(const q of [[100,-45.2,9.6,2.3],[100,-42.9,2.3,7.4],[107.3,-42.9,2.3,7.4]])gardenSurface(q[0],q[1],q[2],q[3],sy0+.07,water,"sultana");
for(const q of [[99.78,-45.42,10.04,.22],[99.78,-45.2,.22,9.92],[109.6,-45.2,.22,9.92],[100,-35.5,2.3,.22],[107.3,-35.5,2.3,.22],[102.3,-42.9,.22,7.62],[107.08,-42.9,.22,7.62],[102.3,-42.9,5,.22]])box(q[0],q[1],q[2],q[3],sy0+.02,.15,"#c4b496","sultana");
gardenBed(102.65,-42.35,4.3,2.2,sy0,"sultana");
gardenBed(102.65,-37.9,4.3,2.2,sy0,"sultana");
gardenPool(103.72,-40.05,2.1,2.1,sy0,"sultana");
cylinder(104.77,-39, .32,sy0+.1,.55,stone,"sultana",10);
cylinder(104.77,-39,.58,sy0+.58,.16,stone,"sultana",12);
tree(109.9,-46.65,4.5,.85,sy0);tree(99.5,-33.2,4,.8,sy0);
box(98.6,-51,12.4,3,2,sy0-2,"#b99873","sultana");pitched(98.6,-51,12.4,3,sy0,3.3,roof,"sultana");
// Water stair treads and parapets share a consistent step pitch and height.
for(let i=0;i<11;i++){
 const x=112+i*.7,y=5.1+i*.38;box(x,-46,.7,3.75,2,y-2,path,"water");box(x,-46,.7,.32,y,.65,stone,"water");box(x,-42.57,.7,.32,y,.65,stone,"water");
}
// Raised hillside is continuous with the top landing of the Water Stairway.
const mirTop=[[119.7,-51],[129,-51],[129,-41.5],[119.7,-41.5]],mirBase=[[119.7,-53],[132,-54],[134,-39],[119.7,-39]];
for(let i=0;i<4;i++){let j=(i+1)%4, a=mirTop[i],b=mirTop[j],c=mirBase[j],d=mirBase[i];face([[a[0],8.9,a[1]],[b[0],8.9,b[1]],[c[0],-1.5,c[1]],[d[0],-1.5,d[1]]],shade("#9daa7f",.82+i*.035),"romantic",true);faces[faces.length-1].layer=2}
box(119.7,-51,9.3,9.5,8.9,.2,"#d5c4a2","romantic",true);
// Romantic belvedere: enclosed lower storey and upper arcaded gallery below a low tile roof.
box(121,-50,6,6,9.1,2.7,"#dfc9a5","romantic",true);
for(const x of [121.7,123.55,125.4])box(x,-43.98,.85,.05,10.3,.9,"#756451","romantic");
box(121,-50,6,6,11.8,.48,stone,"romantic",true);
for(const z of [-49.72,-44.28])doorWall("x",z,121,127,"romantic",[[122.1,1.25],[124,1.25],[125.9,1.25]],{h:1.95,y:12.28,t:.47,c:"#e0cba9"});
for(const x of [121.25,126.75])doorWall("z",x,-49.5,-44.5,"romantic",[[-48.1,1.35],[-45.9,1.35]],{h:1.95,y:12.28,t:.47,c:"#e0cba9"});
box(120.7,-50.3,6.6,6.6,14.23,.21,"#74543e","romantic",true);
hipRoof(120.58,-50.42,6.84,6.84,14.44,.85,roof,"romantic");
// Upper gardens: central path, separate clipped beds.
gardenDeck(111.6,-31,12.4,13,5.1,"upper");
for(const [x,z,w,d] of [[112.35,-30,4.3,4.7],[112.35,-24.3,4.3,5.3],[119.2,-30,3.9,4.7],[119.2,-24.3,3.9,5.3]]){
 gardenBed(x,z,w,d,5.1,"upper");gardenHedge(x,z,w,.35,5.12,"upper");gardenHedge(x,z+d-.35,w,.35,5.12,"upper");gardenHedge(x,z+.35,.35,d-.7,5.12,"upper");gardenHedge(x+w-.35,z+.35,.35,d-.7,5.12,"upper");
}
finishGardenDecks();
for(let i=0;i<6;i++)tree(113+i*2,-38,4,1.1,2);
for(let x=70;x<124;x+=6){if(x<82||x>112)tree(x,-53,4,1.3,2);if(x>85)tree(x,-4+(x-70)*.12,4,1.4,2)}
// Generalife countryside: cultivated terraces, reservoir complex and upper hill remains.
let contextStart=faces.length;
for(let j=0;j<3;j++){
 let x=66+j*4,z=8+j*7,w=38-j*4,h=3-j*1.05;
 box(x,z,w,6.2,-1.5,h+1.5,"#c9b99a","huertas");floor(x+.5,z+.4,w-1,5.4,j%2?"#b9c49b":"#c4cbaa","huertas",h+.04);
 for(let k=1;k<6;k++){box(x+2,z+k*.8,w-4,.25,h,.12,"#9eae86","huertas");if(k%2===0)for(let i=0;i<4;i++)cone(x+5+i*(w-8)/4,z+k*.8,.65,h,1.25,"#889b75")}
}
box(137,-52,21,16,-1.5,2.4,"#c3b59a","albercones");
for(let q of [[139,-50,8,5],[148,-44,7,6],[140,-42,6,4]]){box(q[0],q[1],q[2],q[3],.9,.45,"#b6b59e","albercones");floor(q[0]+.5,q[1]+.5,q[2]-1,q[3]-1,"#8fb9b6","albercones",1.38)}
box(150,-51,5,4,.9,3.2,"#d3c3a7","albercones");
let sy=groundY(119,-78),dy=groundY(161,-86);
box(112,-82,15,11,sy-.9,.9,"#d2c2a4","silla",true);
box(115,-80,8,7,sy,4.8,"#c3a789","silla",true);
box(112,-82,2,11,sy,2.3,"#c6b194","silla");box(123,-82,3,11,sy,2.6,"#c6b194","silla");
box(114,-72,10,1.2,sy,1.7,"#c6b194","silla");
for(let i=0;i<4;i++)box(120,-71+i*.9,2,1,sy-.5,Math.max(.15,1.5-i*.3),"#c9b99d","silla");
floor(153,-91,18,13,"#d6c9b0","dararusa",dy+.06);
for(let item of [[153,-91,18,1],[153,-78,18,1],[153,-91,1,13],[170,-91,1,13],[158,-91,1,5],[163,-91,1,5],[153,-85,5,1],[164,-84,7,1],[159,-80,1,3]])box(item[0],item[1],item[2],item[3],dy,.9,"#bcaa8c","dararusa",true);
floor(160,-85,4,2,"#b1bab0","dararusa",dy+.13);
trail([[125,-55],[123,-66],[117,-74],[120,-83],[138,-87],[151,-87]],2.0);
for(let i=contextStart;i<faces.length;i++)faces[i].context=true;
// Schematic Albaicín roofscape beyond the Darro: contemporary background, not individually mapped buildings.
function softTree(x,z,h,r,y){let start=faces.length;box(x-.15,z-.15,.3,.3,y,h*.35,"#988b77");cone(x,z,r,y+h*.18,h*.82,"#91a681");for(let n=start;n<faces.length;n++)faces[n].context=true}
function softHouse(x,z,w,h){let st=faces.length,y=groundY(x,z);pitched(x,z,w,3.2,y,h,"#c7a98e",null);for(let n=st;n<faces.length;n++)faces[n].context=true}
for(let i=0;i<36;i++){let x=-164+(i%12)*13.2,z=riverZ(x)-14-Math.floor(i/12)*8-1.6*Math.sin(i*2.3);if(inLand(x,z))softHouse(x,z,4.4+(i%3)*.7,2.5+(i%4)*.55)}
for(let i=0;i<12;i++){let x=-179+i*5.3,z=22+Math.sin(i*1.9)*7;if(inLand(x,z))softHouse(x,z,3.8,2.2+(i%3)*.4)}
for(let i=0;i<11;i++){let x=53+i*10.7,z=104+Math.sin(i*1.4)*5;if(inLand(x,z))softHouse(x,z,4.5,2.8+(i%3)*.45)}
for(let i=0;i<65;i++){let x=-166+(i%22)*15.1,z=(i<22?riverZ(x)+14:(i<44?59+Math.sin(i*2.1)*10:99+Math.sin(i*1.7)*10));if(inLand(x,z)&&(x<-128||x>64||z>55||z<-42))softTree(x,z,3.3+(i%4)*.65,1.2+(i%3)*.2,groundY(x,z))}
for(let i=0;i<24;i++){let x=71+(i%8)*12,z=-64-Math.floor(i/8)*12+Math.sin(i*2)*3;if(inLand(x,z)&&Math.hypot(x-119,z+78)>10&&Math.hypot(x-161,z+86)>11)softTree(x,z,4.2+(i%3),1.6,groundY(x,z))}

// Hillside cypress landscaping.
for(let p of [[-115,27],[-110,28],[-102,31],[-95,31],[-85,32],[-115,-25],[-99,-30],[-74,-31],[-72,-18],[38,-17],[41,-6],[46,-7],[51,17],[24,39],[31,35],[48,25],[65,-24],[79,-48],[127,-32]])tree(p[0],p[1],5,1.7, p[0]>63?2:0);
}
make();

// Recommended circulation, adapted to schematic model coordinates (x, height, z).
// Sources: official 2020 visitor diagram (direction arrows), November 2026 visitor
// map (three route groups), official Gate of Justice description and Galatino itinerary.
// Entrances are distinct; the brown trail has no verified one-way direction.
const entryPoints={
 access:[143,.3,12], justice:[-58,.6,35], check:[-63,.7,-6], partalExit:[11,.6,-14]
};
const E=entryPoints;
const visitorRoutes=[
 {id:"palaces",color:"#414a43",segments:[
  // From the east entrance along the central path towards the Medina and Charles V.
  {areas:["entrance","generalife","medina","partal"],direction:false,p:[E.access,[133,.2,14],[121,.3,12],[109,.4,11],[95,.6,10],[81,.8,7],[69,1,4],[62,.8,4]]},
  {areas:["medina"],direction:true,p:[[62,.8,4],[57,.7,9],[48,.5,12],[42,.5,24],[35,.5,30]]},
  {areas:["medina","carlos"],direction:true,p:[[35,.5,30],[25,.5,39],[16,.5,39],[5,.5,35],[-7,.5,34],[-10,.5,27],[-10,.5,13],[-12,.5,7],[-24,.5,7],[-39,.5,7],[-51,.5,8],[-58,.5,8]]},
  // Alternative pedestrian approach: Gate of Justice -> Wine Gate -> Cisterns Square.
  {areas:["forest","carlos"],direction:true,p:[E.justice,[-58,.6,30],[-55,.6,24],[-54,.6,16],[-58,.5,8]]},
  // Optional connection via Gate of the Carts; the branch is not a compulsory loop.
  {areas:["carlos","medina"],direction:false,p:[[12,.2,45],[4,.3,43],[-3,.5,41],[-6,.6,38],[-7,.6,34]]},
  // Plaza de los Aljibes and the independent Alcazaba admission branch.
  {areas:["carlos","alcazaba","nasrid"],direction:true,p:[[-58,.5,8],[-64,.5,8],[-69,.5,5],[-70,.5,-1],[-69,.5,-6],E.check]},
  {areas:["carlos","alcazaba"],direction:false,p:[[-69,.5,5],[-72,.5,6],[-75,.5,6]]},
  // The public route resumes at the Partal side. Indoor passage is intentionally
  // not drawn through roofs or pools: the timed palace entrance is a separate control.
  {areas:["nasrid","partal"],direction:true,p:[E.partalExit,[13,.6,-8],[18,.6,-7],[28,.6,-6],[34,.6,-5],[41,.6,-4.6],[48,.6,-5],[55,.6,-7],[60,.6,-1],[62,.8,4]]},
 ]},
 {id:"generalife",color:"#3887ab",segments:[
  // From the pavilion to the lower gardens, then on to the summer palace.
  {areas:["entrance","generalife"],direction:true,p:[E.access,[137,.2,17],[128,.2,15],[118,.5,10],[108,.8,7],[97,1.3,6],[86,2.4,5],[80,3.6,4],[77,3.6,-1],[77,3.8,-8],[75,3.8,-12],[78,4,-16],[81,4.2,-20],[82,4.8,-27],[85,4.8,-35]]},
  // Palace -> Sultana courtyard -> water stair -> upper gardens -> exit.
  {areas:["entrance","generalife"],direction:true,p:[[85,4.8,-35],[87,4.8,-38],[96,5.1,-40],[99.1,5.5,-40],[99.1,5.5,-47],[110.5,5.5,-47],[110.5,5.5,-44],[112,5.5,-44],[114,6.75,-44],[116,7.8,-44],[118,8.65,-44],[119.7,9.45,-44],[120.3,9.45,-43],[126,9.45,-42.3],[128.5,9.45,-42.3],[129.5,7.5,-40],[126,5.7,-31],[125,5.7,-24],[129,3,-20],[134,2.3,-12],[143,.3,-4],[149,.2,4],E.access]}
 ]},
 {id:"redtowers",color:"#946942",segments:[
  // Separate Galatino extension from the forest, between Torres Bermejas and Carmen de los Porcel.
  {areas:["forest","bermejas"],direction:false,p:[[-139,.1,51],[-135,.1,61],[-128,.1,70],[-124,.1,78],[-121,.1,82],[-116,.1,84],[-110,.1,87],[-110,.1,91]]}
 ]}
];
// Public uphill pedestrian approach from Plaza Nueva: the city itself is outside the model.
const justiceApproach=[[-184,-.1,54],[-171,-.1,53],[-157,-.1,51],[-145,.1,50],[-139,.2,50],[-130,.2,49],[-119,.3,46],[-108,.4,44],[-95,.4,42],[-82,.45,41],[-70,.5,42],[-61,.6,40],E.justice];
function drawJusticeApproach(){
 if(!showRoutes||(group!=="all"&&group!=="forest"))return;
 ctx.save();ctx.lineCap="round";ctx.lineJoin="round";ctx.globalAlpha=.92;
 routePath(justiceApproach);ctx.setLineDash([]);ctx.strokeStyle="#fffdf4";ctx.lineWidth=4;ctx.stroke();
 routePath(justiceApproach);ctx.strokeStyle="#718575";ctx.lineWidth=2;ctx.stroke();
 routeArrows(justiceApproach,"#718575");
 ctx.restore();
}
function routePath(points){ctx.beginPath();points.forEach((v,i)=>{let p=project(v);if(i)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1])})}
function routeArrows(points,color){
 const pts=points.map(project),length=pts.slice(1).reduce((n,v,i)=>n+Math.hypot(v[0]-pts[i][0],v[1]-pts[i][1]),0);
 if(length<21)return;
 const count=Math.max(1,Math.floor(length/65)),spacing=length/(count+1);let next=spacing,total=0;
 ctx.setLineDash([]);ctx.strokeStyle=color;ctx.lineWidth=1.65;
 for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<.01)continue;const ux=(b[0]-a[0])/d,uy=(b[1]-a[1])/d;
  while(next<=total+d&&next<length-5){const x=a[0]+ux*(next-total),y=a[1]+uy*(next-total);ctx.beginPath();ctx.moveTo(x-ux*5-uy*3,y-uy*5+ux*3);ctx.lineTo(x,y);ctx.lineTo(x-ux*5+uy*3,y-uy*5-ux*3);ctx.stroke();next+=spacing}total+=d;
 }
}
function drawRoutes(){
 if(!showRoutes)return;
 ctx.save();ctx.lineJoin="round";ctx.lineCap="round";
 for(const route of visitorRoutes)for(const segment of route.segments){
  const active=group==="all"||segment.areas.includes(group);
  ctx.globalAlpha=active?.95:.20;routePath(segment.p);ctx.setLineDash([]);ctx.lineWidth=active?4.4:2.6;ctx.strokeStyle="#fffdf2";ctx.stroke();
  routePath(segment.p);ctx.setLineDash(active?[3.6,3.1]:[2.2,3.2]);ctx.lineWidth=active?2.4:1.4;ctx.strokeStyle=route.color;ctx.stroke();
  if(active&&segment.direction)routeArrows(segment.p,route.color);
 }
 ctx.restore();
}
function updateApproachGuide(){$("approachGuide").hidden=!showRoutes||(group!=="all"&&group!=="forest")}
function updateRouteSwitch(){const b=$("routesToggle");b.setAttribute("aria-checked",String(showRoutes));$("routeLegend").hidden=!showRoutes;updateApproachGuide()}

let camera=null,meshCache=null,groupFlight=null,interruptedFlight=false;
function baseScale(id=group){
 const g=groups.find(x=>x.id===id);
 return Math.min((Math.max(W,29)-28)/g.size,(Math.max(H,76)-75)/(g.size*.65));
}
function stateView(){return {yaw,elev,zoom,panX,panY}}
function groundView(id=group,state=stateView()){
 const g=groups.find(x=>x.id===id),scale=baseScale(id)*state.zoom;
 const a=Math.cos(state.yaw),b=Math.sin(state.yaw),se=Math.sin(state.elev);
 const rx=-state.panX/scale,rz=-state.panY/(scale*Math.max(.01,se));
 return {x:g.center[0]+a*rx+b*rz,z:g.center[1]-b*rx+a*rz,scale,yaw:state.yaw,elev:state.elev};
}
function applyGroundView(v){
 const g=groups.find(x=>x.id===group);
 yaw=v.yaw;elev=v.elev;zoom=v.scale/baseScale();
 const dx=v.x-g.center[0],dz=v.z-g.center[1],a=Math.cos(yaw),b=Math.sin(yaw);
 panX=-(a*dx-b*dz)*v.scale;
 panY=-(b*dx+a*dz)*Math.sin(elev)*v.scale;
}
function setFlightVisibility(active){$("pins").classList.toggle("in-flight",active)}
function cancelGroupFlight(){
 if(!groupFlight)return;
 groupFlight=null;interruptedFlight=true;cameraMotion++;setFlightVisibility(false);
}
function startGroupFlight(from){
 if(!from||!W||!H||typeof requestAnimationFrame!=="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)return;
 const target=stateView(),to=groundView();
 // Shortest angular path, and constant-scale-ratio interpolation for a gentle dolly.
 const da=Math.atan2(Math.sin(to.yaw-from.yaw),Math.cos(to.yaw-from.yaw));
 to.yaw=from.yaw+da;
 const token=++cameraMotion;
 const duration=620;
 groupFlight={token,target};interruptedFlight=false;
 setFlightVisibility(true);applyGroundView(from);
 let first=null;
 function frame(ms){
  if(groupFlight?.token!==token||token!==cameraMotion)return;
  if(first===null)first=ms;
  const t=Math.min(1,Math.max(0,(ms-first)/duration)),e=t*t*(3-2*t);
  if(t===1){
   yaw=target.yaw;elev=target.elev;zoom=target.zoom;panX=target.panX;panY=target.panY;
   groupFlight=null;setFlightVisibility(false);draw();return;
  }
  applyGroundView({x:from.x+(to.x-from.x)*e,z:from.z+(to.z-from.z)*e,
    scale:from.scale*Math.exp(Math.log(to.scale/from.scale)*e),
    yaw:from.yaw+da*e,elev:from.elev+(to.elev-from.elev)*e});
  draw();requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
}
function prepareCamera(){
 const g=groups.find(x=>x.id===group),a=Math.cos(yaw),b=Math.sin(yaw),se=Math.sin(elev),ce=Math.cos(elev);
 camera={key:group+"|"+(group==="nasrid"&&selected==="ambassadors"?"comares-cut":"full")+"|"+yaw+"|"+elev+"|"+g.center.join(","),cx:g.center[0],cz:g.center[1],a,b,se,ce,scale:baseScale()*zoom,ox:W/2+panX,oy:H*.49+panY};
 return camera;
}
function orient(v,c){let x=v[0]-c.cx,z=v[2]-c.cz,h=v[1],rx=c.a*x-c.b*z,rz=c.b*x+c.a*z;return [rx,c.se*rz-c.ce*h,c.ce*rz+c.se*h]}
function project(v){let c=camera||prepareCamera(),p=orient(v,c);return [c.ox+p[0]*c.scale,c.oy+p[1]*c.scale,p[2]]}
function cachedMesh(c){
 // A pinch changes scale and translation, not face depth. Reuse the projected
 // geometry and its depth order until the user rotates or enters another area.
 if(meshCache?.key===c.key)return meshCache.mesh;
 const mesh=faces.filter(f=>(!(group==="nasrid"&&selected==="ambassadors")||!f.comaresCover)&&(group==="partal"?!f.partalOverview:!f.partalDetail)&&(group==="generalife"?!f.generalifeOverview:!f.generalifeDetail)).map(f=>{
  const p=f.v.map(v=>orient(v,c));let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity,d=0;
  for(const v of p){minX=Math.min(minX,v[0]);maxX=Math.max(maxX,v[0]);minY=Math.min(minY,v[1]);maxY=Math.max(maxY,v[1]);d+=v[2]}
  return {f,p,d:d/p.length,minX,maxX,minY,maxY};
 }).sort((a,b)=>a.f.layer-b.f.layer||a.d-b.d);
 meshCache={key:c.key,mesh};return mesh;
}
function fit(){let r=view.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(groupFlight&&(r.width!==W||r.height!==H))cancelGroupFlight();if(W&&H){panX*=r.width/W;panY*=r.height/H}W=r.width;H=r.height;limitPan();canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0);draw()}
const groupBySpot=new Map(spots.map(s=>[s.id,s.group]));
function tint(hex,m){let n=parseInt(hex.slice(1),16), bg=[231,233,222];return "#"+[n>>16,(n>>8)&255,n&255].map((v,i)=>Math.round(v*(1-m)+bg[i]*m).toString(16).padStart(2,"0")).join("")}
function faceColor(f){let g=groupBySpot.get(f.id);if(f.context){if(f.id===selected)return shade(f.c,1.05);if(g===group)return tint(f.c,.14);return tint(f.c,group==="all"?.22:.47)}if(group==="all")return ["forest","bermejas","martires"].includes(g)?tint(f.c,.33):f.c;if(f.id===selected)return shade(f.c,1.05);if(g===group)return tint(f.c,.18);if(g&&g!==group)return tint(f.c,.64);if(!g)return tint(f.c,.30);return f.c}
function draw(){if(!W)return;ctx.clearRect(0,0,W,H);const c=prepareCamera(),visible=[];
for(const o of cachedMesh(c)){
 if(c.ox+o.maxX*c.scale<-2||c.ox+o.minX*c.scale>W+2||c.oy+o.maxY*c.scale<-2||c.oy+o.minY*c.scale>H+2)continue;
 let f=o.f,p=o.p.map(v=>[c.ox+v[0]*c.scale,c.oy+v[1]*c.scale,v[2]]);visible.push({f,p,d:o.d});
 ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.fillStyle=faceColor(f);ctx.fill();if(f.seam){ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.55;ctx.stroke()}if(f.line){ctx.strokeStyle="#695b4433";ctx.lineWidth=.5;ctx.stroke()}
}
drawJusticeApproach();
drawRoutes();
if(groupFlight){markers=[];$("compass").style.transform="rotate("+(Math.atan2(Math.sin(yaw),Math.sin(elev)*Math.cos(yaw))*180/Math.PI)+"deg)";window._visible=visible;return}
let locs=mapLocations(),placed=[];const nodes=Array.from($("pins").children);
const order=locs.map((m,i)=>i);if(group!=="all")order.sort((a,b)=>(locs[b].id===selected)-(locs[a].id===selected)||Number(!!locs[a].foreign)-Number(!!locs[b].foreign));
for(const i of order){
 let m=locs[i],p=project([m.pos[0],m.pos[2],m.pos[1]]),btn=nodes[i];if(!btn)continue;
 if(p[0]<-12||p[0]>W+12||p[1]<-12||p[1]>H+12){btn.style.display="none";continue}
 btn.style.display="block";
 let w=btn.offsetWidth,h=btn.offsetHeight,ax=p[0],ay=p[1]-17;
 if(m.approach){ax=p[0]+24;ay=p[1]+18}else if(m.route){ax=p[0];ay=p[1]+20}else if(m.region){const layout={nasrid:[-9,-32],partal:[0,-32],generalife:[0,-30],alcazaba:[-10,-17],carlos:[0,27],medina:[36,2],forest:[-9,34],bermejas:[-9,29],martires:[15,31]};let shift=layout[m.id]||[0,-17];ax=p[0]+shift[0];ay=p[1]+shift[1]}
 const clamp=(x,y)=>({x:Math.max(w/2+3,Math.min(W-w/2-3,x)),y:Math.max(h/2+5,Math.min(H-h/2-5,y))});
 let best=clamp(ax,ay),found=false,step=m.compact?10:18;
 for(let d=0;d<=(m.foreign?3:10)&&!found;d++){let candidates=[];for(let dx=-d;dx<=d;dx++)for(let dy=-d;dy<=d;dy++){if(Math.max(Math.abs(dx),Math.abs(dy))!==d)continue;candidates.push([dx,dy])}
 candidates.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b)||a[1]-b[1]);
 for(let [dx,dy] of candidates){let c=clamp(ax+dx*step,ay+dy*step);if(!placed.some(q=>Math.abs(q.x-c.x)<(q.w+w)/2+2&&Math.abs(q.y-c.y)<(q.h+h)/2+2)){best=c;found=true;break}}}
 if(m.foreign&&!found){btn.style.display="none";continue}
 const {x,y}=best;placed.push({x,y,w,h});btn.style.left=x+"px";btn.style.top=y+"px";
 ctx.save();ctx.globalAlpha=isSubdued(m)?.57:1;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(x,y);ctx.strokeStyle="#74694e7a";ctx.lineWidth=.7;ctx.stroke();
 if(!m.compact&&!m.approach){ctx.beginPath();ctx.arc(p[0],p[1],3,0,Math.PI*2);ctx.fillStyle=m.route?"#516b63":m.region?"#fffdf3":m.tier==="extended"?"#a78157":"#355547";ctx.fill();ctx.strokeStyle="#fffdf3";ctx.stroke()}
 ctx.restore();
}
markers=placed;$("compass").style.transform="rotate("+(Math.atan2(Math.sin(yaw),Math.sin(elev)*Math.cos(yaw))*180/Math.PI)+"deg)";window._visible=visible}
function routeMarker(id,label,v,action,areas){
 return {id,label,pos:[v[0],v[2],v[1]],route:true,action,areas};
}
function mapLocations(){
 const detailedNasrid={mexuar:[-57,-11,3.4],gold:[-46.5,-11,3.5],ambassadors:[-35,-28.8,selected==="ambassadors"?1.0:12.15],myrtles:[-35.15,-6.5,.7],lions:[-14.2,-6.26,.85],abenc:[-14.2,6,3.5],kings:[1.5,-6,3.5],sisters:[-14.2,-20,3.6],lindaraja:[-13.4,-38,2.8],mirador:[-14.2,-31,3.3],queen:[-1,-38,13.45],bath:[-24.1,-19.3,2.7]};
 const regions=groups.slice(1).filter(g=>g.id!==group).map(g=>({id:g.id,label:g.short||g.name,pos:g.anchor,region:true,foreign:group!=="all"}));
 for(const [id,v] of [["forest",E.justice],["entrance",E.access]]){const m=regions.find(m=>m.id===id);if(m)Object.assign(m,{pos:[v[0],v[2],v[1]],route:true})}
 const base=group==="all"?regions:spots.filter(s=>s.pos&&s.group===group&&(!s.contextOnly||s.id===selected)).map(s=>({id:s.id,label:s.short||s.name,pos:group==="nasrid"?(detailedNasrid[s.id]||s.pos):s.pos,tier:s.tier})).concat(regions);
 if(group==="entrance"||group==="forest"){const id=group==="entrance"?"access":"justice",v=group==="entrance"?E.access:E.justice,m=base.find(m=>m.id===id);if(m)Object.assign(m,{pos:[v[0],v[2],v[1]],route:true})}
 // The city direction is text only, not another Tier 1 attraction.
 if(showRoutes&&(group==="all"||group==="forest"))base.push({id:"city-direction",label:tr("新广场方向"),pos:[-180,53,0],approach:true});
 if(!showRoutes)return base;
 const entries=[
  routeMarker("access-route",tr("游客主入口"),E.access,()=>select("access"),["generalife","medina"]),
  routeMarker("justice-route",tr("正义之门"),E.justice,()=>select("justice"),["forest","carlos"]),
  routeMarker("check-route",tr("纳宫检票口"),E.check,()=>select("mexuar"),["nasrid","carlos","alcazaba"]),
  routeMarker("partal-exit-route",tr("往帕塔尔出口"),E.partalExit,()=>select("partal"),["nasrid","partal"])
 ];
 // Reuse the existing Gate of Justice region marker; do not create duplicates.
 if(group==="all")return base.concat(entries.filter(m=>!["justice-route","access-route"].includes(m.id)));
 return base.concat(entries.filter(m=>m.areas.includes(group)&&!["access-route","justice-route"].includes(m.id)));
}
function isSubdued(m){return !!m.foreign||(group!=="all"&&!m.region&&!m.approach&&!m.action&&m.id!==selected)}
function updatePins(){$("pins").replaceChildren(...mapLocations().map(m=>{let b=document.createElement(m.approach?"span":"button");b.className="pin "+(m.approach?"approach-pin ":"")+(m.region?"region":m.tier||"")+(m.route?" route-pin":"")+(m.compact?" compact":"")+(m.id===selected?" active":"")+(isSubdued(m)?" subdued":"")+(m.foreign?" foreign":"");b.title=m.label;if(!m.region&&!m.approach&&!m.action)b.setAttribute("aria-pressed",String(m.id===selected));b.setAttribute("aria-label",m.label+tr(m.approach?"，步行接入方向":m.region?"，一级景区":m.route?"，路线标记":m.tier==="extended"?"，延伸景点":"，核心景点"));let dot=document.createElement("b"),label=document.createElement("span");label.textContent=m.label;b.append(dot,label);if(!m.approach)b.onclick=()=>m.action?m.action():m.region?setGroup(m.id):select(m.id);return b}));draw()}
const viewHistory=new Map();
let cameraMotion=0;
function rememberView(){const v=groupFlight?.target||stateView();viewHistory.set(group,{yaw:v.yaw,elev:v.elev,zoom:v.zoom,px:v.panX/Math.max(1,W),py:v.panY/Math.max(1,H),selected})}
function enterGroup(id){
 if(id===group)return null;
 const from=W&&H?groundView():null;
 rememberView();cancelGroupFlight();interruptedFlight=false;cameraMotion++;group=id;
 const saved=viewHistory.get(id);
 // First-time entry keeps the exact orientation of the overview.
 yaw=saved?.yaw??yaw;elev=saved?.elev??elev;zoom=saved?.zoom??1;panX=(saved?.px??0)*W;panY=(saved?.py??0)*H;
 selected=saved?.selected??(id==="all"?"overview":groups.find(g=>g.id===id).start);limitPan();
 return from;
}
function setGroup(id){if(!groups.some(g=>g.id===id))return;const from=enterGroup(id);updateUI();startGroupFlight(from);updatePins()}
function focusSelection(){
 if(group==="all"||!W||!H)return;
 const m=mapLocations().find(v=>v.id===selected);if(!m)return;
 let p=project([m.pos[0],m.pos[2],m.pos[1]]);
 if(p[0]>=W*.17&&p[0]<=W*.83&&p[1]>=H*.18&&p[1]<=H*.82)return;
 const sx=panX,sy=panY;panX+=W*.5-p[0];panY+=H*.49-p[1];limitPan();const ex=panX,ey=panY;panX=sx;panY=sy;
 const token=++cameraMotion;
 if(typeof requestAnimationFrame!=="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches){panX=ex;panY=ey;draw();return}
 let first=null;
 function frame(ms){if(token!==cameraMotion)return;if(first===null)first=ms;let t=Math.min(1,(ms-first)/270),ease=1-(1-t)**3;panX=sx+(ex-sx)*ease;panY=sy+(ey-sy)*ease;draw();if(t<1)requestAnimationFrame(frame)}
 requestAnimationFrame(frame);
}
function select(id){
 let s=spots.find(s=>s.id===id);if(!s)return;
 const changed=s.group!==group;
 const from=changed?enterGroup(s.group):null;
 if(!changed)cancelGroupFlight();
 cameraMotion++;selected=id;updateUI();
 if(changed){
  // Include a selected item outside the regional centre in the flight destination.
  const m=mapLocations().find(v=>v.id===selected);
  if(m&&W&&H){const c=prepareCamera(),p=project([m.pos[0],m.pos[2],m.pos[1]]);
   if(p[0]<W*.17||p[0]>W*.83||p[1]<H*.18||p[1]>H*.82){panX+=W*.5-p[0];panY+=H*.49-p[1];limitPan()}}
  startGroupFlight(from);updatePins();
 }else {updatePins();focusSelection()}
}
const regionalOrder={
 nasrid:["mexuar","gold","myrtles","ambassadors","lions","abenc","kings","sisters","mirador","lindaraja","bath","queen"],
 partal:["partal","oratory","partalsteps","yusuf","picos","captive","princess","rey"],
 generalife:["auditorium","lower","medieval","descab","acequia","sultana","water","romantic","upper","royalcanal","amigos","huertas","albercones","silla","dararusa"],
 alcazaba:["armas","cubo","homenaje","barrio","alcazaba","adarves"],
 carlos:["carros","church","mosquebath","carlos","museum","wine","aljibes"],
 forest:["granadas","ganivet","irving","bib","pilar","justice"],
 medina:["seven","abruins","parador","sanfran"],
 bermejas:["bermejas","acosta","porcel"],
 martires:["martires","falla"],
 entrance:["access","plaza","archive","reserve"]
};
function localSpots(id){
 const members=spots.filter(s=>s.group===id),order=regionalOrder[id]||[];
 return [...members].sort((a,b)=>{let i=order.indexOf(a.id),j=order.indexOf(b.id);return (i<0?999:i)-(j<0?999:j)})
}
function updateUI(){let g=groups.find(g=>g.id===group),s=spots.find(s=>s.id===selected),list=group==="all"?groups.slice(1).map(g=>({...spots.find(s=>s.id===g.start),name:g.name,region:g.id})):localSpots(group);$("modelTitle").textContent=group==="all"?tr("宫城全景"):g.name;$("countLabel").textContent=group==="all"?countLabel(groups.length-1,"area"):group==="entrance"?countLabel(list.length,"facility"):countLabel(list.filter(s=>s.tier!=="service").length,"sight");$("overviewBtn").hidden=group==="all";$("mapLegend").hidden=group==="all"||group==="entrance";$("listTitle").textContent=tr(group==="all"?"景区索引":group==="entrance"?"入口与服务":"本区景点");updateApproachGuide();
for(let b of $("tabs").children){b.textContent=groups.find(x=>x.id===b.dataset.group).name;b.classList.toggle("active",b.dataset.group===group);b.setAttribute("aria-pressed",b.dataset.group===group)}
$("spotgrid").replaceChildren(...list.map(item=>{let b=document.createElement("button");b.className="spot "+(item.region?"":item.tier)+(selected===item.id?" active":"");let i=document.createElement("img");if(galleryAssets[item.id]?.length){i.src=galleryAssets[item.id][0].src;i.alt="";}else{i=null;}let t=document.createElement("span");t.textContent=item.name;let sub=document.createElement("small");sub.textContent=item.region?countLabel(spots.filter(s=>s.group===item.region).length,"sight"):item.es; t.append(sub);if(i)b.append(i);b.append(t);b.onclick=()=>item.region?setGroup(item.region):select(item.id);return b}));
$("name").textContent=s.name;$("spanish").textContent=s.es;$("category").textContent=s.category||g.name;$("description").textContent=s.desc;
$("look").replaceChildren(...s.look.map(t=>{let li=document.createElement("li");li.textContent=t;return li}));
renderGallery(s);
let seq=group==="all"?[]:localSpots(group),j=seq.findIndex(v=>v.id===s.id);$("prev").disabled=j<=0;$("next").disabled=j<0||j>=seq.length-1;
$("prev").onclick=()=>{if(j>0){select(seq[j-1].id);$("detail").scrollIntoView({block:"start"})}};$("next").onclick=()=>{if(j>=0&&j<seq.length-1){select(seq[j+1].id);$("detail").scrollIntoView({block:"start"})}}}
for(let g of groups){let b=document.createElement("button");b.textContent=g.name;b.dataset.group=g.id;b.onclick=()=>setGroup(g.id);$("tabs").append(b)}
$("routesToggle").onclick=()=>{showRoutes=!showRoutes;updateRouteSwitch();updatePins()};updateRouteSwitch();
// All map gestures are handled by the entire map, not just the canvas.
// This includes starts on labels, leader lines, the compass and the edge of the view.
// A zoom multiplier is relative to each group's fitted scale, not a world scale.
// Let the overview reach the closest view offered by any regional map.
const REGIONAL_MAX_ZOOM=6;
function maxZoom(){
 if(group!=="all")return REGIONAL_MAX_ZOOM;
 return REGIONAL_MAX_ZOOM*Math.max(...groups.filter(g=>g.id!=="all").map(g=>baseScale(g.id)))/baseScale("all");
}
function limitPan(){
 if(interruptedFlight)return; // Keep an interrupted dolly from snapping to regional bounds.
 const x=W*(Math.max(0,zoom-1)*.75+.28),y=H*(Math.max(0,zoom-1)*.75+.28);
 panX=Math.max(-x,Math.min(x,panX));panY=Math.max(-y,Math.min(y,panY));
}
function zoomBetween(next,oldMid,newMid){
 const min=interruptedFlight?Math.min(.5,zoom):.5,max=interruptedFlight?Math.max(maxZoom(),zoom):maxZoom();
 const z=Math.max(min,Math.min(max,next)),ratio=z/zoom;
 panX=newMid[0]+ratio*(W/2+panX-oldMid[0])-W/2;
 panY=newMid[1]+ratio*(H*.49+panY-oldMid[1])-H*.49;
 zoom=z;limitPan();
}
function zoomAt(next,pt=[W/2,H*.49]){zoomBetween(next,pt,pt)}
let drawPending=false;
function queueDraw(){
 if(drawPending)return;
 if(typeof requestAnimationFrame==="function"){drawPending=true;requestAnimationFrame(()=>{drawPending=false;draw()})}
 else draw();
}
let expanded=false,fullScroll=0;
function setExpanded(value){
 if(expanded===value)return;cancelGroupFlight();cameraMotion++;expanded=value;
 if(value)fullScroll=window.scrollY||0;
 $("modelCard").classList.toggle("is-fullscreen",value);document.body?.classList.toggle("map-expanded",value);
 $("fullscreenBtn").setAttribute("aria-pressed",String(value));$("fullscreenBtn").setAttribute("aria-label",tr(value?"退出全屏":"全屏地图"));
 if(typeof requestAnimationFrame==="function")requestAnimationFrame(()=>{fit();if(!value)window.scrollTo?.(0,fullScroll)});else fit();
}
$("fullscreenBtn").onclick=()=>setExpanded(!expanded);
document.addEventListener?.("keydown",e=>{if(e.key==="Escape"&&expanded&&!$("lightbox").open)setExpanded(false)});
$("overviewBtn").onclick=()=>setGroup("all");
// In the screen projection positive yaw rotates clockwise (↷), negative yaw counterclockwise (↶).
// Use a smaller step at high zoom for repeatable, fine adjustments.
let rotationToken=-1,rotationTarget=yaw;
function rotateStep(direction){
 cancelGroupFlight();
 const step=(zoom>=2.5?5:8)*Math.PI/180;
 const start=yaw,end=(rotationToken===cameraMotion?rotationTarget:yaw)+direction*step;
 const token=++cameraMotion;rotationToken=token;rotationTarget=end;
 if(typeof requestAnimationFrame!=="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches){
  yaw=end;rotationToken=-1;draw();return;
 }
 let first=null;
 const duration=220;
 function frame(ms){
  if(token!==cameraMotion)return;
  if(first===null)first=ms;
  const t=Math.max(0,Math.min(1,(ms-first)/duration));
  const ease=t*t*(3-2*t);
  yaw=start+(end-start)*ease;draw();
  if(t<1)requestAnimationFrame(frame);else rotationToken=-1;
 }
 requestAnimationFrame(frame);
}
$("left").onclick=()=>rotateStep(-1);$("right").onclick=()=>rotateStep(1);
$("plus").onclick=()=>{cancelGroupFlight();cameraMotion++;zoomAt(zoom*1.24);draw()};$("minus").onclick=()=>{cancelGroupFlight();cameraMotion++;zoomAt(zoom/1.24);draw()};
$("top").onclick=()=>{cancelGroupFlight();cameraMotion++;elev=1.54;yaw=0;draw()};$("reset").onclick=()=>{cancelGroupFlight();interruptedFlight=false;cameraMotion++;yaw=-.19;elev=.95;zoom=1;panX=panY=0;draw()};
const pointers=new Map();let gestureMoved=false,hadPinch=false,pinchState=null,suppressClickUntil=0;
function localPoint(e){let r=view.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function pinchMetrics(){
 const p=[...pointers.values()].slice(0,2);
 if(p.length<2)return null;
 const [a,b]=p.map(v=>v.pt);
 return {distance:Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1])),mid:[(a[0]+b[0])/2,(a[1]+b[1])/2]};
}
function captureGesture(){for(const [id,p] of pointers){if(p.captureTarget!==view){try{view.setPointerCapture(id);p.captureTarget=view}catch{}}}}
function hit(pt,poly){let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){let a=poly[i],b=poly[j];if((a[1]>pt[1])!==(b[1]>pt[1])&&pt[0]<(b[0]-a[0])*(pt[1]-a[1])/(b[1]-a[1])+a[0])inside=!inside}return inside}
view.addEventListener("pointerdown",e=>{
 if(e.pointerType==="mouse"&&e.button!==0)return;
 if(!pointers.size){const flying=!!groupFlight;cancelGroupFlight();if(flying)draw();cameraMotion++;gestureMoved=false;hadPinch=false;pinchState=null;suppressClickUntil=0}
 const pt=localPoint(e),label=e.target.closest?.("button.pin");
 const record={pt,start:pt,target:e.target,label,captureTarget:e.target};pointers.set(e.pointerId,record);
 // Capture on the original target, keeping native label taps and keyboard clicks intact.
 try{e.target.setPointerCapture(e.pointerId)}catch{try{view.setPointerCapture(e.pointerId);record.captureTarget=view}catch{}}
 if(pointers.size>=2){hadPinch=true;gestureMoved=true;pinchState=pinchMetrics();captureGesture()}
});
view.addEventListener("pointermove",e=>{
 const p=pointers.get(e.pointerId);if(!p)return;
 const old=p.pt;p.pt=localPoint(e);
 if(pointers.size>=2){
  const next=pinchMetrics();if(pinchState&&next){
   zoomBetween(zoom*next.distance/pinchState.distance,pinchState.mid,next.mid);gestureMoved=true;hadPinch=true;queueDraw();
  }
  pinchState=next;
 }else if(!hadPinch){
  if(!gestureMoved&&Math.hypot(p.pt[0]-p.start[0],p.pt[1]-p.start[1])<4)return;
  gestureMoved=true;captureGesture();
  yaw-=(p.pt[0]-old[0])*.008;elev=Math.max(.28,Math.min(1.55,elev+(p.pt[1]-old[1])*.007));queueDraw();
 }
});
function finishPointer(e,cancelled=false){
 const p=pointers.get(e.pointerId);if(!p)return;
 pointers.delete(e.pointerId);
 if(cancelled)gestureMoved=true;
 if(pointers.size>=2)pinchState=pinchMetrics();else pinchState=null;
 // Never jump into rotation or select an attraction when the first pinch finger lifts.
 if(pointers.size)return;
 if(gestureMoved||hadPinch){suppressClickUntil=Date.now()+450}
 else if(!cancelled&&!p.label&&p.target===canvas){
  const pt=localPoint(e),f=[...(window._visible||[])].reverse().find(o=>o.f.id&&groupBySpot.has(o.f.id)&&groupBySpot.get(o.f.id)!=="all"&&hit(pt,o.p));
  if(f){const id=groupBySpot.get(f.f.id);if(id!==group)setGroup(id);else select(f.f.id)}
 }
}
view.addEventListener("pointerup",e=>finishPointer(e));
view.addEventListener("pointercancel",e=>finishPointer(e,true));
view.addEventListener("lostpointercapture",e=>{const p=pointers.get(e.pointerId);if(p&&p.captureTarget===e.target)finishPointer(e,true)});
view.addEventListener("click",e=>{if(e.detail!==0&&Date.now()<suppressClickUntil){e.preventDefault();e.stopImmediatePropagation()}},true);
view.addEventListener("wheel",e=>{e.preventDefault();cancelGroupFlight();cameraMotion++;zoomAt(zoom*Math.exp(-e.deltaY*.001),localPoint(e));queueDraw()},{passive:false});
document.querySelector("dialog .close").onclick=()=>$("lightbox").close();$("lightbox").onclick=e=>{if(e.target===$("lightbox"))$("lightbox").close()};
if(typeof ResizeObserver!=="undefined"){new ResizeObserver(fit).observe(view)}else{window.addEventListener("resize",fit)};updateUI();updatePins();fit();

// Text-only re-render. No group or selection transition, and no camera reset.
function setLanguage(lang){
 if(lang===language)return;
 applyLanguage(lang);
 try{localStorage.setItem("alhambra-language",language)}catch{}
 try{const url=new URL(window.location.href);if(url.searchParams.has("lang")){url.searchParams.set("lang",language);window.history.replaceState(null,"",url)}}catch{}
 updateUI();updatePins();$("fullscreenBtn").setAttribute("aria-label",tr(expanded?"退出全屏":"全屏地图"));
}
$("lang-zh").onclick=()=>setLanguage("zh");
$("lang-en").onclick=()=>setLanguage("en");
