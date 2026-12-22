import {surfaceTexture} from './surface-source.js';
import {fitCarvings} from './wood-carvings.js?v=3';
import * as T from './vendor/three.module.js';
import {musicCraft} from './music-props.js';
import {canvasArt} from './lodge-art.js?v=wood-1';
import {buildWoodTop,TOP_PROFILES} from './wood-top.js?v=rose';
export const WOOD_WALLS=[[-6,0,.24,12.4],[0,-6.2,12,.24],[-5.4,6.2,1.2,.24],[1.6,6.2,8.8,.24],[6,-5.5,.24,1.4],[6,1.7,.24,9]];
export const WOOD_FURNITURE=[[0,-.65,5.2,2.25],[0,-5.4,4.4,.95],[-5.12,-2.7,1.05,3.8],[5.15,1.3,1.05,3.2],[1.7,5.50,5.7,.95],[-5.1,3.45,.9,2.4]];
export function buildWoodRoom(root,finish){const c=musicCraft(root,finish),{M,staticRoot,mesh,box,beam,tube,lathe,lantern,combine,robin}=c;M.plaster.color.set('#a7b1a0');M.russet.color.set('#385a49');M.oak.color.set('#b29c79');M.walnut.color.set('#82694f');M.cream.color.set('#ddceac');M.flame.opacity=.34;M.core.color.set('#d7b88a');M.gold.roughness=.72;M.gold.envMapIntensity=.12;M.glass=new T.MeshBasicMaterial({color:'#aabbab',transparent:true,opacity:.065,depthWrite:false,side:T.DoubleSide});const red=M.oak.clone();red.color.set('#8e5450');const windows=[];
 function sign(title,sub,w,h,x,y,z,yaw=0,parent=staticRoot){const height=Math.round(1024*h/w),a=canvasArt(1024,height,q=>{q.fillStyle='#354c3d';q.fillRect(0,0,1024,height);q.strokeStyle='#b8a474';q.lineWidth=3;q.strokeRect(8,8,1008,height-16);q.textAlign='center';q.textBaseline='middle';q.fillStyle='#efdfb2';q.font=`${height*.30}px Georgia`;q.fillText(title,512,height*.39,970);q.font=`${height*.17}px Georgia`;q.fillText(sub,512,height*.73,970)});const o=mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:a.texture,roughness:.96}),x,y,z,parent);o.rotation.y=yaw;return o}
 function wall(axis,fixed,start,end,holes=[]){
  (root.userData.solidWalls??=[]).push({axis,fixed,start,end,holes,low:.15,high:3.85,alongZ:true});
  const shape=new T.Shape();shape.moveTo(start,.15);shape.lineTo(end,.15);shape.lineTo(end,3.85);shape.lineTo(start,3.85);shape.closePath();for(const[a,b,low,high]of holes){const p=new T.Path();p.moveTo(a,low);p.lineTo(a,high);p.lineTo(b,high);p.lineTo(b,low);p.closePath();shape.holes.push(p)}const o=mesh(new T.ExtrudeGeometry(shape,{depth:.24,bevelEnabled:false}),M.plaster);if(axis==='z')o.position.z=fixed-.12;else{o.rotation.y=-Math.PI/2;o.position.x=fixed+.12}for(const yy of[.24,1.12,3.77]){const cuts=[start,...holes.filter(h=>h[2]<yy&&h[3]>yy).flatMap(h=>[h[0],h[1]]),end].sort((a,b)=>a-b);for(let i=0;i<cuts.length-1;i+=2){const a=cuts[i],b=cuts[i+1],u=(a+b)/2;box(axis==='z'?b-a:.09,.09,axis==='z'?.09:b-a,M.walnut,axis==='z'?u:fixed-Math.sign(fixed)*.18,yy,axis==='z'?fixed-Math.sign(fixed)*.18:u);if(yy<.3)for(let v=a+.14;v<b;v+=.4)box(axis==='z'?.026:.035,.78,axis==='z'?.035:.026,M.oak,axis==='z'?v:fixed-Math.sign(fixed)*.15,.68,axis==='z'?fixed-Math.sign(fixed)*.15:v)}}}
 wall('z',6.2,-6,6,[[-4.8,-2.8,.15,3.12],[-1.4,4.8,1.35,3.35]]);wall('z',-6.2,-6,6,[[-4.65,-2.35,1.55,3.3],[2.35,4.65,1.55,3.3]]);wall('x',-6,-6.2,6.2,[[-4.4,-2,1.45,3.3],[2,4.4,1.45,3.3]]);wall('x',6,-6.2,6.2,[[-4.8,-2.8,.15,3.12],[.15,3.15,1.45,3.3]]);
 function window(xx,zz,w,low,high,yaw){const g=new T.Group();g.position.set(xx,0,zz);g.rotation.y=yaw;staticRoot.add(g);for(const yy of[low,high])box(w+.20,.12,.33,M.oak,0,yy,0,g);for(const sx of[-1,1])box(.11,high-low+.18,.33,M.oak,sx*w/2,(low+high)/2,0,g);box(w+.32,.09,.46,M.walnut,0,low-.08,0,g);const n=Math.max(2,Math.round(w/.95));for(let i=1;i<n;i++)box(.034,high-low,.09,M.cream,-w/2+i*w/n,(low+high)/2,0,g);box(w,.034,.09,M.cream,0,(low+high)/2,0,g);windows.push({x:xx,z:zz,w,low:low+.06,high:high-.06,yaw});return g}
 window(1.7,6.2,6.2,1.35,3.35,0);for(const xx of[-3.5,3.5])window(xx,-6.2,2.3,1.55,3.3,Math.PI);for(const zz of[-3.2,3.2])window(-6,zz,2.4,1.45,3.3,Math.PI/2);window(6,1.65,3,1.45,3.3,-Math.PI/2);
 const floorA=M.oak.clone(),floorB=M.oak.clone();floorA.color.set('#998769');floorB.color.set('#a18c6b');floorA.normalScale.set(.025,.025);floorB.normalScale.set(.025,.025);box(11.9,.10,12.2,M.walnut,0,.10,0);for(let row=0;row<28;row++)for(let col=0;col<4;col++){const a=-5.9+col*3.95-(row%2?1.97:0),b=Math.min(a+3.93,5.9),left=Math.max(-5.9,a);if(b>left)box(b-left,.04,.428,row%3?floorA:floorB,(left+b)/2,.17,-5.80+row*.43,staticRoot,.004)}
 const lining=M.oak.clone();lining.color.set('#9a6a47');
 const slope=2.85/6;for(const side of[-1,1]){const dx=6.85,dy=dx*slope;for(const[m,off,h]of[[lining,0,.15],[M.roof,.15,.10],[M.snow,.24,.08]]){const roof=box(Math.hypot(dx,dy),h,14.0,m,side*dx/2,6.70-dy/2+off,0);roof.rotation.z=-side*Math.atan(slope)}}
 for(const zz of[-6.2,6.2]){const s=new T.Shape();s.moveTo(-6,3.85);s.lineTo(6,3.85);s.lineTo(0,6.70);s.closePath();if(zz>0){const hole=new T.Path();hole.absarc(0,5.25,.67,0,Math.PI*2,true);s.holes.push(hole)}mesh(new T.ExtrudeGeometry(s,{depth:.20,bevelEnabled:false}),M.plaster,0,0,zz-.10);for(const side of[-1,1])beam([side*6,3.85,zz],[0,6.70,zz],.17,.20,M.oak)}for(const zz of[-5.0,-.6,4.3]){for(const side of[-1,1])beam([side*5.85,3.85,zz],[0,6.57,zz],.17,.20,M.walnut);beam([-3.45,4.90,zz],[3.45,4.90,zz],.15,.19,M.oak)}box(.18,.18,12.4,M.walnut,0,6.57,0);
 // Arched walnut knee braces and pegged joints under each timber tie.
 for(const z of [-5,-.6,4.3])for(const d of [-1,1]){
  tube([[d*5.74,3.52,z],[d*5.28,3.61,z],[d*4.43,4.02,z],[d*3.34,4.90,z]],.088,M.walnut);
  box(.22,.61,.24,M.oak,d*5.74,3.69,z);
  for(const x of [3.34,5.74])mesh(new T.CylinderGeometry(.048,.048,.268,12),M.gold,d*x,x>4?3.55:4.9,z).rotation.x=Math.PI/2;
 }
 const ring=mesh(new T.TorusGeometry(.72,.055,10,80),M.oak,0,5.25,6.24);box(.035,1.30,.12,M.cream,0,5.25,6.24);box(1.30,.035,.12,M.cream,0,5.25,6.24);windows.push({x:0,z:6.25,radius:.65,round:true,yaw:0});
 for(const xx of[-5.94,5.94])for(const zz of[-6.20,6.20])box(.18,3.68,.18,M.walnut,xx,2.02,zz);for(const[a,b]of[[-5.95,-4.96],[-2.64,5.95]]){for(let x=a+.14;x<b;x+=.28)box(Math.min(.27,b-x+.14),.89,.045,M.russet,x,.70,6.345);box(b-a,.10,.10,M.oak,(a+b)/2,1.17,6.36);box(b-a,.16,.20,M.stone,(a+b)/2,.19,6.31)}for(const xx of[-1.64,5.12])box(.14,3.58,.11,M.walnut,xx,2.02,6.36);box(11.9,.13,.15,M.walnut,0,3.79,6.35);
 function frame(xx,zz,yaw){const g=new T.Group();g.position.set(xx,0,zz);g.rotation.y=yaw;staticRoot.add(g);for(const u of[-.07,2.07])box(.14,3.12,.36,M.oak,u,1.70,0,g);box(2.30,.14,.37,M.oak,1,3.25,0,g)}frame(-4.8,6.2,0);frame(6,-2.8,Math.PI/2);box(3.1,.13,1.50,M.stone,-3.8,.17,6.95);box(3.34,.10,.58,M.stone,-3.8,.075,7.99);box(.92,.12,2.45,M.stone,6.40,.14,-3.8);for(const xx of[-5.10,-2.50]){box(.12,3.25,.12,M.oak,xx,1.79,7.35);beam([xx,2.85,7.35],[xx,3.40,6.25],.10,.11,M.walnut)}const cap=box(3.4,.13,2.1,M.roof,-3.8,3.48,6.95);cap.rotation.x=.07;const capSnow=box(3.44,.08,2.13,M.snow,-3.8,3.59,6.95);capSnow.rotation.x=.07;sign('CEDAR & SHAVINGS','THE WOODEN TOY STUDIO',4.2,.56,.40,4.03,6.36);sign('COME TRY THE TOY MAKER’S LATHE','E · OPEN THE STUDIO',2.5,.32,-3.8,2.90,8.01);for(const xx of[-5.0,-2.6]){lantern(staticRoot,xx,1.70,6.61,0,true);beam([xx,2.62,6.61],[xx,2.95,6.37],.014,.014,M.iron)}
 // A hand-cranked lathe and its finishing dish share one substantial, fully supported bench.
 box(5.2,.14,2.25,M.oak,0,1.16,-.65);for(const xx of[-2.20,2.20])for(const zz of[-1.49,.19]){box(.17,.91,.17,M.walnut,xx,.64,zz);box(.29,.07,.29,M.oak,xx,.22,zz)}for(const zz of[-1.50,.20])box(4.55,.11,.12,M.walnut,0,.51,zz);box(4.6,.06,1.70,M.oak,0,.42,-.65);sign('TURN A LITTLE WINTER WONDER','E · SHAPE, FINISH AND SPIN YOUR OWN WOODEN TOP',3.75,.35,0,.85,.49);const craft=buildWoodTop(root,c);
 function cabinet(g,w,h=1.0){box(w,h,.77,M.russet,0,.20+h/2,0,g);box(w+.10,.09,.89,M.oak,0,.245+h,0,g);const n=Math.round(w/.7);for(let i=0;i<n;i++)for(let j=0;j<3;j++){const xx=-w/2+(i+.5)*w/n,yy=.38+j*.28;box(w/n-.055,.23,.045,red,xx,yy,.415,g);box(.17,.023,.025,M.gold,xx,yy,.45,g)}}
 const rear=new T.Group();rear.position.set(0,0,-5.40);staticRoot.add(rear);cabinet(rear,4.4);for(const xx of[-2.11,2.11])box(.08,1.30,.08,M.walnut,xx,1.94,-.40,rear);for(const yy of[1.85,2.43]){box(4.45,.07,.48,M.oak,0,yy,-.22,rear);for(const xx of[-2.11,2.11])beam([xx,yy-.25,-.39],[xx,yy-.035,-.02],.055,.055,M.walnut,rear)}
 // Three toy families use the same handmade scale: stacking rings, little houses and pull-along robins.
 function rings(parent,x,y,z,scale=1){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(scale);parent.add(g);box(.40,.045,.40,M.oak,0,.0225,0,g,.035);lathe([[.025,0],[.030,.04],[.025,.40],[.035,.43],[0,.45]],M.walnut,0,.045,0,g);
 // Rounded shoulders, flat bearing faces and a common bore around the peg.
 for(let i=0;i<4;i++){
   const r=.18-i*.029,y=.045+i*.084;
   lathe([[.034,0],[r-.018,0],[r-.006,.006],[r,.019],[r,.065],
     [r-.006,.078],[r-.018,.084],[.034,.084],[.031,.077],[.031,.007],[.034,0]],
     [red,M.russet,M.cream,M.breast][i],0,y,0,g);
   mesh(new T.TorusGeometry(r,.003,5,32),i===2?red:M.cream,0,y+.043,0,g).rotation.x=Math.PI/2;
 }
 lathe([[.027,0],[.052,.014],[.049,.046],[.026,.067],[0,.072]],red,0,.431,0,g);
 combine(g);return g}
 function house(parent,x,y,z,scale=1){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(scale);parent.add(g);box(.35,.33,.29,red,0,.165,0,g,.015);const s=new T.Shape();s.moveTo(-.21,.32);s.lineTo(.21,.32);s.lineTo(0,.55);s.closePath();mesh(new T.ExtrudeGeometry(s,{depth:.35,bevelEnabled:false}),M.russet,0,0,-.175,g);for(const xx of[-.10,.10]){box(.068,.10,.012,M.cream,xx,.20,.153,g);box(.008,.10,.014,M.walnut,xx,.20,.163,g);box(.068,.008,.014,M.walnut,xx,.20,.163,g)}box(.075,.16,.014,M.walnut,0,.08,.155,g);
 for(const d of [-1,1]){
   beam([0,.559,.188],[d*.221,.318,.188],.024,.026,M.cream,g);
   box(.024,.32,.022,M.cream,d*.161,.16,.146,g);
   box(.082,.013,.029,M.cream,d*.10,.144,.155,g);
 }
 box(.052,.14,.068,M.walnut,.113,.461,-.055,g);
 box(.066,.023,.082,M.cream,.113,.54,-.055,g);
 mesh(new T.TorusGeometry(.039,.007,6,18),M.cream,0,.398,.179,g);
 mesh(new T.CircleGeometry(.034,20),M.core,0,.398,.177,g);
 box(.012,.066,.009,M.walnut,0,.398,.18,g);
 box(.066,.012,.009,M.walnut,0,.398,.18,g);
 box(.106,.024,.046,M.oak,0,.012,.168,g);
 mesh(new T.SphereGeometry(.008,8,6),M.gold,.021,.084,.164,g);
 combine(g);return g}
 function pullRobin(parent,x,y,z,scale=1){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(scale);parent.add(g);box(.43,.05,.27,M.oak,0,.16,0,g,.025);for(const xx of[-.14,.14]){const axle=mesh(new T.CylinderGeometry(.012,.012,.39,16),M.iron,xx,.09,0,g);axle.rotation.x=Math.PI/2;for(const side of[-1,1]){const wheel=mesh(new T.CylinderGeometry(.09,.09,.035,24),M.russet,xx,.09,side*.16,g);wheel.rotation.x=Math.PI/2;mesh(new T.SphereGeometry(.018,12,10),M.gold,xx,.09,side*.185,g)}}
 robin(g,0,.179,0,1.05);
 const collar=mesh(new T.TorusGeometry(.064,.013,7,24),red,0,.382,0,g);
 collar.rotation.x=Math.PI/2;
 mesh(new T.SphereGeometry(.018,10,8),M.gold,0,.369,.071,g);
 for(const x of [-.14,.14]){
   box(.049,.057,.225,M.walnut,x,.117,0,g);
   for(const d of [-1,1]){
     mesh(new T.TorusGeometry(.066,.005,6,24),M.cream,x,.09,d*.178,g);
     mesh(new T.CylinderGeometry(.034,.034,.009,16),red,x,.09,d*.181,g).rotation.x=Math.PI/2;
   }
 }
 mesh(new T.TorusGeometry(.025,.005,6,20),M.gold,.22,.16,.0,g).rotation.y=Math.PI/2;tube([[.22,.16,0],[.32,.07,.03],[.42,.008,.15],[.52,.008,.09],[.57,.008,.17]],.004,M.cream,g);
 mesh(new T.TorusGeometry(.038,.008,6,20),red,.608,.008,.17,g).rotation.x=Math.PI/2;combine(g);return g}
 for(const yy of[1.89,2.47])for(let i=0;i<7;i++){const xx=-1.83+i*.61;if(i%3===0)rings(rear,xx,yy,-.207,.70);else if(i%3===1)house(rear,xx,yy,-.207,.70);else pullRobin(rear,xx-.05,yy,-.20,.70)}
 const drawing=canvasArt(1024,768,q=>{q.fillStyle='#ded6b5';q.fillRect(0,0,1024,768);q.strokeStyle='#b5ad8c';q.lineWidth=1;for(let x=0;x<1024;x+=32){q.beginPath();q.moveTo(x,0);q.lineTo(x,768);q.stroke()}for(let y=0;y<768;y+=32){q.beginPath();q.moveTo(0,y);q.lineTo(1024,y);q.stroke()}q.fillStyle='#3d5748';q.font='bold 58px Georgia';q.textAlign='center';q.fillText('THE TOY MAKER’S TOPS',512,100);q.font='29px Georgia';q.fillText('Three little shapes, made to turn',512,153);Object.entries(TOP_PROFILES).forEach(([id,p],k)=>{const xx=190+k*322;q.strokeStyle='#4c6654';q.lineWidth=5;q.beginPath();p.r.forEach((r,i)=>{const y=610-[0,0,.03,.06,.1,.14,.18,.22,.26,.30,.34,.38,.42,.46,.50,.54,.58,.60][i]*610;i?q.lineTo(xx+r*420,y):q.moveTo(xx+r*420,y)});for(let i=p.r.length-1;i>=0;i--){const y=610-[0,0,.03,.06,.1,.14,.18,.22,.26,.30,.34,.38,.42,.46,.50,.54,.58,.60][i]*610;q.lineTo(xx-p.r[i]*420,y)}q.closePath();q.stroke();q.font='bold 37px Georgia';q.fillText(p.title,xx,692)})});const drawingFrame=new T.Group();drawingFrame.position.set(5.81,2.55,4.65);drawingFrame.rotation.y=-Math.PI/2;staticRoot.add(drawingFrame);box(2.50,1.82,.08,M.oak,0,0,0,drawingFrame);mesh(new T.PlaneGeometry(2.34,1.68),new T.MeshStandardMaterial({map:drawing.texture,roughness:.97}),0,0,.047,drawingFrame);
 const timber=new T.Group();timber.position.set(-5.12,0,-2.70);timber.rotation.y=Math.PI/2;staticRoot.add(timber);cabinet(timber,3.8);for(const xx of[-1.65,1.65])box(.08,1.49,.08,M.walnut,xx,2.035,-.30,timber);for(let i=0;i<8;i++){const length=.52+(i%3)*.14,o=box(length,.09,.20,i%2?M.oak:M.walnut,-1.48+(i%4)*.91,1.34+Math.floor(i/4)*.10,-.12,timber);o.rotation.y=(i%3-1)*.055}for(const yy of[2.04,2.72]){box(3.8,.075,.50,M.oak,0,yy,-.18,timber);for(let i=0;i<5;i++){const o=box(.57,.075,.27,M.oak,-1.40+i*.70,yy+.08,-.18,timber);o.rotation.y=(i%2?1:-1)*.06}}
 const paintBench=new T.Group();paintBench.position.set(5.15,0,1.30);paintBench.rotation.y=-Math.PI/2;staticRoot.add(paintBench);cabinet(paintBench,3.2);for(const[i,col]of['#964c49','#436653','#567e91'].entries()){const mat=new T.MeshStandardMaterial({color:col,roughness:.48}),xx=-1.0+i*.96;lathe([[.105,0],[.115,.025],[.115,.19],[.10,.21],[.09,.19],[.09,.025],[0,.025]],M.iron,xx,1.29,-.08,paintBench);const paint=mesh(new T.CircleGeometry(.09,40),mat,xx,1.48,-.08,paintBench);paint.rotation.x=-Math.PI/2;for(const dx of[-.04,.04]){beam([xx+dx,1.35,-.08],[xx+dx+.04,1.82,-.10],.010,.010,M.oak,paintBench);box(.025,.08,.016,M.cream,xx+dx+.04,1.85,-.10,paintBench)}const lid=mesh(new T.CylinderGeometry(.115,.115,.015,32),M.iron,xx,1.2975,.25,paintBench);
   for(const y of [1.32,1.465])mesh(new T.TorusGeometry(.115,.005,6,28),M.gold,xx,y,-.08,paintBench).rotation.x=Math.PI/2;
   mesh(new T.CylinderGeometry(.117,.117,.065,28),mat,xx,1.39,-.08,paintBench);
   mesh(new T.CylinderGeometry(.082,.082,.002,24),mat,xx,1.306,.25,paintBench);
   for(const side of[-1,1])tube([[xx+side*.11,1.44,-.08],[xx+side*.16,1.58,-.08],[xx,1.65,-.08]],.005,M.iron,paintBench)}sign('PAINT, WAX & PATIENCE','GOOD THINGS TAKE A LITTLE CARE',2.65,.34,0,.88,.46,0,paintBench);
 const display=new T.Group();display.position.set(1.70,0,5.50);display.rotation.y=Math.PI;staticRoot.add(display);cabinet(display,5.7,.82);rings(display,-2.20,1.11,0,.95);house(display,-1.15,1.11,0,.95);pullRobin(display,-.10,1.11,0,.95);for(const[i,id]of['acorn','bell','pear'].entries())craft.staticTop(display,id,.95+i*.57,1.11,0,.72,[red,M.russet,M.breast][i]);sign('TOYS MADE TO BE LOVED','WOODEN WONDERS · FROM OUR HANDS TO YOURS',4.8,.39,1.70,.72,4.98,Math.PI);
 const bench=new T.Group();bench.position.set(-5.10,0,3.45);bench.rotation.y=Math.PI/2;staticRoot.add(bench);box(2.4,.10,.82,M.oak,0,.56,0,bench);for(const xx of[-.98,.98]){for(const zz of[-.27,.27])box(.10,.42,.10,M.walnut,xx,.33,zz,bench);box(.08,.95,.08,M.oak,xx,.90,-.30,bench)}for(const yy of[.91,1.13])box(2.30,.17,.07,M.oak,0,yy,-.31,bench);box(2.15,.13,.68,new T.MeshStandardMaterial({color:'#794d49',roughness:.98,normalMap:surfaceTexture('./materials/seat-normal.jpg'),normalScale:new T.Vector2(.19,.19)}),0,.675,0,bench,.045);
 // A folded linen wiping cloth has real thickness and visible hems, clear of the dish rim.
 const linen=canvasArt(256,256,q=>{q.fillStyle='#805048';q.fillRect(0,0,256,256);for(let i=0;i<256;i+=64){q.fillStyle='#4c6359';q.fillRect(i,0,22,256);q.fillRect(0,i,256,22);q.fillStyle='#c6b187';q.fillRect(i+45,0,2,256);q.fillRect(0,i+45,256,2)}for(let i=0;i<256;i+=3){q.fillStyle='#e1cfab24';q.fillRect(i,0,1,256);q.fillRect(0,i,256,1)}}),cloth=new T.MeshStandardMaterial({map:linen.texture,bumpMap:linen.texture,bumpScale:.001,roughness:1});box(.46,.035,.33,cloth,2.18,1.2475,.18,staticRoot,.016);const fold=box(.40,.032,.30,cloth,2.16,1.276,.18,staticRoot,.015);fold.rotation.y=-.035;for(const zz of[.037,.32])tube([[1.97,1.294,zz],[2.15,1.294,zz],[2.35,1.294,zz]],.002,M.cream);
 // Hand tools hang on a solid pier between the left windows.
 const tools=new T.Group();tools.position.set(-5.82,2.45,0);tools.rotation.y=Math.PI/2;staticRoot.add(tools);box(2.9,1.25,.08,M.walnut,0,0,0,tools);for(let i=0;i<6;i++){const xx=-1.12+i*.45;mesh(new T.SphereGeometry(.018,10,8),M.gold,xx,.43,.065,tools);lathe([[.025,0],[.04,.05],[.035,.20],[.022,.23]],M.oak,xx,-.24,.09,tools);beam([xx,-.02,.09],[xx,.40,.09],.015,.015,M.iron,tools);if(i%2===0)box(.18,.065,.07,M.walnut,xx,-.17,.1,tools)}
 const shaveTray=new T.Group();shaveTray.position.set(-1.3,.465,-.65);staticRoot.add(shaveTray);box(1.65,.04,1.20,M.walnut,0,0,0,shaveTray);for(let i=0;i<18;i++){const pts=[];for(let k=0;k<22;k++){const a=k*.28;pts.push([Math.sin(a)*(.025+i%3*.006),k*.0015,Math.cos(a)*(.025+i%3*.006)])}const curl=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),36,.004,5,false),M.oak,-.62+(i%6)*.24,.027,-.36+Math.floor(i/6)*.30,shaveTray);curl.rotation.y=i*.75}
 for(const[xx,zz]of[[-3.4,-.6],[3.4,-.6],[0,4.3]]){lantern(staticRoot,xx,2.62,zz,0,true);beam([xx,3.54,zz],[xx,4.85,zz],.012,.012,M.iron)}
 const fir=surfaceTexture('./models/fireplace/fir-spray.png');fir.colorSpace=T.SRGBColorSpace;const garland=new T.InstancedMesh(new T.PlaneGeometry(.40,.29),new T.MeshStandardMaterial({map:fir,alphaTest:.58,side:T.DoubleSide,roughness:.94,color:'#b4bea1'}),136);for(let i=0;i<96;i++){const side=i<48?-1:1,u=(i%48)/47,xx=side*(1.0+u*4.7),yy=6.70-Math.abs(xx)*slope-.27,o=new T.Object3D();o.position.set(xx,yy,6.40);o.rotation.z=-side*Math.atan(slope)+Math.sin(i)*.12;o.updateMatrix();garland.setMatrixAt(i,o.matrix);if(i%9===3)mesh(new T.SphereGeometry(.021,10,8),M.core,xx,yy-.05,6.45)}for(let i=0;i<40;i++){const xx=-2.1+i*4.2/39,yy=5.52-.10*Math.sin(i/39*Math.PI),o=new T.Object3D();o.position.set(xx,yy,-6.04);o.rotation.z=Math.sin(i)*.15;o.updateMatrix();garland.setMatrixAt(96+i,o.matrix)}garland.userData.excludeAO=true;root.add(garland);
 const villageWindows=fitCarvings(c,red);
 c.batch();return{...c,villageWindows,windows,craft,sign,drawing,bench,garland};
}
