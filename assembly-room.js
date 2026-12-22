import {surfaceTexture} from './surface-source.js';
import {hangCarousel} from './assembly-crown.js?v=2';
import * as T from './vendor/three.module.js';
import {musicCraft} from './music-props.js';
import {canvasArt} from './lodge-art.js?v=assembly-1';
import {buildAssemblyCarousel} from './assembly-carousel.js?v=valance';
export const ASSEMBLY_WALLS=[[-6.6,0,.24,14.8],[0,-7.4,13.2,.24],[-5.7,7.4,1.8,.24],[1.9,7.4,9.4,.24],[6.6,-6.45,.24,1.9],[6.6,1.95,.24,10.9]];
export const ASSEMBLY_FURNITURE=[[0,-.8,6.4,3.2],[-5.62,-2.6,1.40,4.4],[5.35,1.9,1.10,3.25],[0,-6.45,5.2,1.15],[-5.45,3.9,.9,2.4],[4.9,5.35,1.8,1.15]];
export function buildAssemblyRoom(root,finish){const c=musicCraft(root,finish),{M,staticRoot,mesh,box,beam,tube,lathe,lantern,combine}=c;M.plaster.color.set('#c8bda4');M.russet.color.set('#396968');M.walnut.color.set('#7f6047');M.oak.color.set('#b39872');M.core.color.set('#f3d6a3');M.flame.opacity=.35;M.core.color.set('#d4b485');M.glass=new T.MeshBasicMaterial({color:'#b1b9a5',transparent:true,opacity:.065,depthWrite:false,side:T.DoubleSide});M.gold.roughness=.72;M.gold.envMapIntensity=.12;const paint=new T.MeshStandardMaterial({color:'#8a4b48',roughness:.87}),paper=new T.MeshStandardMaterial({color:'#d8caa6',roughness:.99}),windows=[];
 function sign(title,sub,w,h,x,y,z,yaw=0,parent=staticRoot){const height=Math.round(1024*h/w),a=canvasArt(1024,height,q=>{q.fillStyle='#304b4b';q.fillRect(0,0,1024,height);q.strokeStyle='#b9a16d';q.lineWidth=3;q.strokeRect(8,8,1008,height-16);q.fillStyle='#eddbaf';q.textAlign='center';q.textBaseline='middle';q.font=`${height*.29}px Georgia`;q.fillText(title,512,height*.39,970);q.font=`${height*.16}px Georgia`;q.fillText(sub,512,height*.73,970)});const o=mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:a.texture,roughness:.93}),x,y,z,parent);o.rotation.y=yaw;return o}
 function wall(axis,fixed,start,end,holes=[]){
  (root.userData.solidWalls??=[]).push({axis,fixed,start,end,holes,low:.15,high:5.4,alongZ:true});
  const shape=new T.Shape();shape.moveTo(start,.15);shape.lineTo(end,.15);shape.lineTo(end,5.4);shape.lineTo(start,5.4);shape.closePath();for(const[a,b,low,top]of holes){const p=new T.Path();p.moveTo(a,low);p.lineTo(a,top);p.lineTo(b,top);p.lineTo(b,low);p.closePath();shape.holes.push(p)}const geo=new T.ExtrudeGeometry(shape,{depth:.24,bevelEnabled:false}),o=mesh(geo,M.plaster);if(axis==='z')o.position.z=fixed-.12;else{o.rotation.y=-Math.PI/2;o.position.x=fixed+.12}const split=(y)=>[start,...holes.filter(h=>h[2]<y&&h[3]>y).flatMap(h=>[h[0],h[1]]),end].sort((a,b)=>a-b);for(const yy of[.24,1.35,5.27]){const cuts=split(yy);for(let i=0;i<cuts.length-1;i+=2){const a=cuts[i],b=cuts[i+1],center=(a+b)/2;box(axis==='z'?b-a:.10,.10,axis==='z'?.10:b-a,M.oak,axis==='z'?center:fixed-Math.sign(fixed)*.18,yy,axis==='z'?fixed-Math.sign(fixed)*.18:center)}}const cuts=split(.8);for(let i=0;i<cuts.length-1;i+=2){const a=cuts[i],b=cuts[i+1],center=(a+b)/2;box(axis==='z'?b-a:.025,1.0,axis==='z'?.025:b-a,M.russet,axis==='z'?center:fixed-Math.sign(fixed)*.136,.79,axis==='z'?fixed-Math.sign(fixed)*.136:center);for(let u=a+.20;u<b-.10;u+=.48)box(axis==='z'?.035:.045,.91,axis==='z'?.045:.035,M.oak,axis==='z'?u:fixed-Math.sign(fixed)*.17,.79,axis==='z'?fixed-Math.sign(fixed)*.17:u)}}
 wall('z',7.4,-6.6,6.6,[[-4.8,-2.8,.15,3.40],[-1.2,1.2,1.65,4.35],[2.45,5.35,1.65,4.35]]);wall('z',-7.4,-6.6,6.6,[[-5.3,-2.7,2.05,4.40],[2.7,5.3,2.05,4.40]]);wall('x',-6.6,-7.4,7.4,[[-5.1,-1.9,1.65,4.40],[1.9,5.1,1.65,4.40]]);wall('x',6.6,-7.4,7.4,[[-5.5,-3.5,.15,3.40],[.1,3.7,1.65,4.40]]);
 function window(xx,zz,w,low,high,yaw){const g=new T.Group();g.position.set(xx,0,zz);g.rotation.y=yaw;staticRoot.add(g);for(const yy of[low,high])box(w+.23,.12,.34,M.oak,0,yy,0,g);for(const sx of[-1,1])box(.12,high-low+.12,.34,M.oak,sx*w/2,(low+high)/2,0,g);box(w+.32,.09,.49,M.walnut,0,low-.08,0,g);for(const sx of[-w/6,w/6])box(.038,high-low,.10,M.cream,sx,(low+high)/2,0,g);box(w,.04,.10,M.cream,0,(low+high)/2,0,g);windows.push({x:xx,z:zz,w,low:low+.06,high:high-.06,yaw})}
 window(0,7.4,2.4,1.65,4.35,0);window(3.9,7.4,2.9,1.65,4.35,0);for(const xx of[-4,4])window(xx,-7.4,2.6,2.05,4.40,Math.PI);for(const zz of[-3.5,3.5])window(-6.6,zz,3.2,1.65,4.40,Math.PI/2);window(6.6,1.9,3.6,1.65,4.40,-Math.PI/2);
 // Individual warm planks differ clearly from the teal walls and pale timber vault.
 box(13.0,.12,14.6,M.walnut,0,.10,0);for(let row=0;row<34;row++){const zz=-7.1+row*.424;for(let j=0;j<5;j++){const a=-6.45+j*3.25-(row%2?1.62:0),b=Math.min(a+3.23,6.45),left=Math.max(a,-6.45);if(b>left)box(b-left,.035,.413,row%4?M.oak:M.walnut,(left+b)/2,.178,zz,staticRoot,.004)}}
 // Long high gable with a fitted glazed ridge lantern. The roof leaves a real opening beneath it.
 const slope=.50;function roof(x0,x1){const center=(x0+x1)/2,dx=x1-x0,dy=-Math.sign(center)*slope*dx;for(const[m,yy,h]of[[M.cream,0,.15],[M.roof,.14,.10],[M.snow,.24,.075]]){const o=box(Math.hypot(dx,dy),h,16.7,m,center,8.60-Math.abs(center)*slope+yy,0);o.rotation.z=Math.atan2(dy,dx)}}roof(-7.35,-1.10);roof(1.10,7.35);
 for(const zz of[-7.4,7.4]){const shape=new T.Shape();shape.moveTo(-6.6,5.35);shape.lineTo(6.6,5.35);shape.lineTo(1.1,8.05);shape.lineTo(-1.1,8.05);shape.closePath();mesh(new T.ExtrudeGeometry(shape,{depth:.18,bevelEnabled:false}),M.plaster,0,0,zz-.09);for(const side of[-1,1])beam([side*6.6,5.33,zz],[side*1.1,8.08,zz],.18,.20,M.oak)}for(const zz of[-6.2,-2,2.3,6.0]){for(const side of[-1,1])beam([side*6.4,5.28,zz],[side*1.12,7.94,zz],.18,.22,M.walnut);beam([-3.9,6.55,zz],[3.9,6.55,zz],.16,.20,M.oak)}
 const skyGlass=new T.MeshBasicMaterial({color:'#a7bfc3',transparent:true,opacity:.18,depthWrite:false,side:T.DoubleSide});for(const xx of[-1.10,1.10]){for(const yy of[8.03,8.95])box(.13,.13,16.6,M.oak,xx,yy,0);for(let i=0;i<11;i++){box(.08,.88,.08,M.oak,xx,8.49,-7.9+i*1.58);if(i<10){const pane=box(.045,.80,1.50,skyGlass,xx,8.49,-7.11+i*1.58);pane.castShadow=false;pane.userData.excludeAO=true}}}for(const zz of[-8.22,8.22])box(2.2,.89,.10,M.russet,0,8.49,zz);for(const side of[-1,1]){const roof=box(1.47,.14,16.95,M.roof,side*.64,9.18,0);roof.rotation.z=-side*.30;const snow=box(1.49,.075,17.0,M.snow,side*.64,9.29,0);snow.rotation.z=-side*.30}box(.15,.14,16.95,M.walnut,0,9.38,0);
 // Front and rear ridge gables close the lantern roof beneath its actual sloping cap.
 for(const zz of[-8.22,8.22]){const shape=new T.Shape();shape.moveTo(-1.1,8.93);shape.lineTo(1.1,8.93);shape.lineTo(0,9.30);shape.closePath();mesh(new T.ExtrudeGeometry(shape,{depth:.10,bevelEnabled:false}),M.russet,0,0,zz-.05)}
 // Painted exterior boards and a fitted timber frame give the hall a worked, welcoming frontage.
 for(const[a,b]of[[-6.55,-4.94],[-2.66,6.55]]){const count=Math.ceil((b-a)/.29);for(let i=0;i<count;i++)box((b-a)/count-.008,1.09,.055,M.russet,a+(i+.5)*(b-a)/count,.79,7.56);box(b-a,.10,.095,M.oak,(a+b)/2,1.36,7.58);box(b-a,.12,.14,M.walnut,(a+b)/2,.20,7.57)}for(const xx of[-6.52,-1.53,1.53,6.52])box(.16,5.10,.13,M.oak,xx,2.79,7.57);for(const xx of[-6.6,6.6])for(const zz of[-7.4,7.4])box(.21,5.22,.21,M.walnut,xx,2.79,zz);box(13.15,.18,.18,M.oak,0,5.31,7.58);for(const xx of[-6.40,6.40])beam([xx,5.21,7.58],[xx-Math.sign(xx)*1.50,5.95,7.58],.14,.14,M.walnut);for(const[a,b]of[[-6.58,-4.95],[-2.65,6.58]])box(b-a,.18,.27,M.stone,(a+b)/2,.17,7.49);
 // Proper door frames and broad low steps, with a second exit in the right wall.
 function doorFrame(xx,zz,yaw){const g=new T.Group();g.position.set(xx,0,zz);g.rotation.y=yaw;staticRoot.add(g);for(const sx of[-.07,2.07])box(.15,3.42,.37,M.oak,sx,1.84,0,g);box(2.30,.15,.39,M.oak,1,3.51,0,g)}doorFrame(-4.8,7.4,0);doorFrame(6.6,-3.5,Math.PI/2);box(3.2,.15,1.8,M.stone,-3.8,.16,8.21);box(3.45,.10,.67,M.stone,-3.8,.07,9.43);box(.95,.12,2.5,M.stone,7.0,.13,-4.5);for(const xx of[-5.14,-2.46]){box(.12,3.42,.12,M.oak,xx,1.87,8.55);beam([xx,2.84,8.55],[xx,3.72,7.45],.11,.11,M.walnut)}const awning=box(3.5,.14,2.28,M.roof,-3.8,3.85,8.1);awning.rotation.x=.10;const snowAwning=box(3.55,.09,2.3,M.snow,-3.8,3.97,8.1);snowAwning.rotation.x=.10;sign('TOY ASSEMBLY HALL','SMALL PARTS · CAREFUL HANDS · CHRISTMAS WONDER',5.75,.78,.8,5.98,7.55);sign('COME MAKE A LITTLE WONDER','E · OPEN THE HALL',2.35,.40,-3.8,3.20,9.25);for(const xx of[-5.08,-2.52]){lantern(staticRoot,xx,2.0,7.9,0,true);beam([xx,2.92,7.9],[xx,3.20,7.50],.015,.015,M.iron)}
 // A broad assembly bench with fitted parts trays leaves a full walkable aisle on each side.
 box(6.4,.15,3.2,M.oak,0,1.16,-.8);for(const xx of[-2.8,2.8])for(const zz of[-2.05,.45]){box(.17,.93,.17,M.walnut,xx,.65,zz);box(.32,.08,.32,M.oak,xx,.24,zz)}for(const zz of[-1.9,.32])box(5.8,.12,.12,M.walnut,0,.55,zz);box(5.9,.075,2.65,M.oak,0,.39,-.8);for(const xx of[-2.2,2.2]){box(1.85,.010,1.85,M.russet,xx,1.240,-.9);for(const zz of[-1.8,0])box(1.86,.045,.035,M.walnut,xx,1.265,zz)}sign('THE SLEIGH CAROUSEL','E · FIT THE PARTS, THEN WIND AND TEST',3.8,.40,0,.86,.82);
 box(1.45,.010,1.40,M.russet,0,1.240,-1.70);mesh(new T.CylinderGeometry(.785,.785,.010,64),M.iron,0,1.240,-.05);const carousel=buildAssemblyCarousel(root,c);
 // Drawered storage with fitting parts, not a conveyor without a destination.
 function cabinet(parent,w,h=1.10){box(w,h,.80,M.russet,0,.20+h/2,0,parent);box(w+.12,.10,.94,M.oak,0,.25+h,0,parent);const n=Math.round(w/.72);for(let i=0;i<n;i++)for(let j=0;j<3;j++){const xx=-w/2+(i+.5)*w/n,yy=.40+j*.31;box(w/n-.06,.26,.055,M.oak,xx,yy,.43,parent);box(.20,.027,.035,M.gold,xx,yy,.475,parent)}}
 const rear=new T.Group();rear.position.set(0,0,-6.45);staticRoot.add(rear);cabinet(rear,5.2);for(const xx of[-2.1,2.1]){box(.09,1.09,.09,M.walnut,xx,1.855,-.50,rear);for(const y of [1.78,2.38])beam([xx,y-.066,-.50],[xx,y-.066,.065],.055,.055,M.walnut,rear)}for(const yy of[1.78,2.38]){box(5.2,.075,.52,M.oak,0,yy,-.18,rear);for(let i=0;i<8;i++){const xx=-2.24+i*.64,mat=i%2?M.russet:paint;box(.55,.05,.43,mat,xx,yy+.065,-.18,rear);for(const dx of[-.26,.26])box(.028,.22,.43,mat,xx+dx,yy+.18,-.18,rear);for(const zz of[-.395,.035])box(.55,.18,.028,mat,xx,yy+.16,zz,rear);sign(['AXLES','WHEELS','BRASS','BELLS'][i%4],'',.40,.13,xx,yy+.18,.055,0,rear);
  if(i%4===0)for(let j=0;j<4;j++){const rod=mesh(new T.CylinderGeometry(.012,.012,.25,12),M.iron,xx-.18+j*.12,yy+.105,-.18,rear);rod.rotation.x=Math.PI/2;for(const zz of[-.30,-.06])mesh(new T.SphereGeometry(.018,10,8),M.gold,xx-.18+j*.12,yy+.105,zz,rear)}
  if(i%4===1)for(let j=0;j<4;j++){const zz=-.18+(j%2?-.035:.035),wheel=mesh(new T.CylinderGeometry(.065,.065,.032,24),M.walnut,xx-.1725+j*.115,yy+.155,zz,rear);wheel.rotation.x=Math.PI/2;const hub=mesh(new T.CylinderGeometry(.018,.018,.036,16),M.gold,xx-.1725+j*.115,yy+.155,zz,rear);hub.rotation.x=Math.PI/2}
  if(i%4===2)for(let j=0;j<3;j++){const gx=xx-.15+j*.15,ring=mesh(new T.TorusGeometry(.043,.012,8,24),M.gold,gx,yy+.107,-.18,rear);ring.rotation.x=-Math.PI/2;for(let k=0;k<8;k++){const a=k*Math.PI/4,tooth=box(.014,.015,.024,M.gold,gx+Math.sin(a)*.063,yy+.107,-.18+Math.cos(a)*.063,rear);tooth.rotation.y=a}}
  if(i%4===3)for(const dx of[-.14,0,.14]){lathe([[.045,0],[.050,.014],[.035,.04],[.020,.08],[.009,.10],[.009,.084],[.016,.07],[.028,.03],[.040,.012],[.036,0]],M.gold,xx+dx,yy+.09,-.18,rear);mesh(new T.TorusGeometry(.015,.003,6,16),M.gold,xx+dx,yy+.205,-.18,rear)}
 }}
 const planArt=canvasArt(1536,1152,q=>{
   q.scale(1.5,1.5);
   const ink='#184651',red='#923f32',cream='#f6e9c8',gold='#c59049';
   q.fillStyle=cream;q.fillRect(0,0,1024,768);
   q.strokeStyle='#31626a24';q.lineWidth=1;
   for(let i=0;i<1024;i+=20){q.strokeRect(0,i,1024,20);q.strokeRect(i,0,20,768)}
   q.strokeStyle=ink;q.lineWidth=4;q.strokeRect(16,16,992,736);q.lineWidth=1;q.strokeRect(24,24,976,720);
   function label(t,x,y,size,color=ink){q.textAlign='center';q.font='bold '+size+'px Georgia';q.fillStyle=color;q.fillText(t,x,y)}
   function path(d,fill,stroke=ink,w=3){
     q.beginPath();d(q);q.lineWidth=w;q.strokeStyle=stroke;
     if(fill){q.fillStyle=fill;q.fill()}q.stroke();
   }
   const line=(x,y,u,v,c=ink,w=3)=>path(p=>{p.moveTo(x,y);p.lineTo(u,v)},null,c,w);
   label('THE SLEIGH CAROUSEL',512,91,48);
   line(60,115,964,115,red);
   for(const x of [294,512,730]){
     line(x,280,x,537,gold,12);
     for(const y of [305,510])line(x-11,y,x+11,y);
   }
   path(p=>{p.moveTo(229,255);p.quadraticCurveTo(410,214,512,151);p.quadraticCurveTo(614,214,795,255);p.closePath()},red);
   for(let i=-3;i<=3;i++)line(512+i*11,177,512+i*74,254,gold,4);
   for(let i=0;i<9;i++){
     const x=229+i*63;
     path(p=>{p.moveTo(x,256);p.lineTo(x+63,256);p.quadraticCurveTo(x+32,332,x,256)},i%2?gold:cream);
   }
   label('★',512,170,53,gold);
   for(const x of [322,512,702]){
     q.save();q.translate(x,430);
     path(p=>{p.moveTo(-62,46);p.lineTo(40,46);p.quadraticCurveTo(89,46,70,17)},null,ink,6);
     for(const dx of [-36,25])line(dx,22,dx,46);
     q.fillStyle=gold;q.fillRect(-32,-51,54,53);line(-6,-51,-6,0,red,7);
     path(p=>{p.moveTo(-64,-29);p.lineTo(-36,-4);p.lineTo(31,-4);p.quadraticCurveTo(76,-32,51,23);p.lineTo(-58,23);p.closePath()},red);
     label('✦',-6,18,23,cream);q.restore();
   }
   for(const y of [530,619]){q.fillStyle=ink;q.fillRect(240,y,544,20);line(240,y+10,784,y+10,gold,4)}
   for(let i=0;i<7;i++){
     const x=326+i*62;
     path(p=>p.arc(x,584,26,0,Math.PI*2),gold);
     for(let j=0;j<8;j++){const a=j*Math.PI/4;line(x,584,x+31*Math.cos(a),584+31*Math.sin(a),ink,5)}
     path(p=>p.arc(x,584,11,0,Math.PI*2),cream);
   }
   for(const [n,t,x,y,u] of [['01','BASE',133,595,240],['02','SLEIGHS',133,429,250],['03','CANOPY',891,269,795],['04','WIND',891,595,784]]){
     label(n,x,y-35,33,red);label(t,x,y,24);line(x,y+10,u,y+10,red,2);
   }
   line(60,663,964,663,red);label('NORTH POLE    •    TOY ASSEMBLY HALL    •    PLATE IV',512,715,25);
 });
box(3.0,2.20,.09,M.oak,0,3.87,-7.20);mesh(new T.PlaneGeometry(2.82,2.06),new T.MeshStandardMaterial({map:planArt.texture,roughness:.96}),0,3.87,-7.145);
 // Window repair bench: small tools, work in progress and organized everyday clutter.
 const repair=new T.Group();repair.position.set(-5.62,0,-2.6);repair.rotation.y=Math.PI/2;staticRoot.add(repair);cabinet(repair,4.4);
 // The repair bench shows the runner, the frame, and a finished sleigh.
 for(const x of [-1.39,0,1.39]){
   box(1.16,.018,.72,M.russet,x,1.409,0,repair);
   for(const z of [-.324,.324])box(1.1,.003,.009,M.gold,x,1.42,z,repair);
 }
 const sample=carousel.sleigh(repair,1.39,1.42,0);sample.scale.setScalar(.98);
 for(const d of [-1,1]){
   const z=.205*d;
   tube([[-.4,.035,z],[.25,.035,z],[.44,.08,z],[.51,.23,z],[.46,.27,z]],.023,M.gold,repair).position.y=1.42;
   for(const x of [-.23,.23])beam([x,1.45,z],[x,1.61,z*.8],.035,.035,M.gold,repair);
   const strip=tube([[-.42,0,0],[.19,0,0],[.34,0,.05],[.44,0,.18],[.4,0,.22]],.021,M.gold,repair);
   strip.position.set(-1.39,1.442,d*.14-.11);
 }
 box(.65,.09,.38,M.oak,-.025,1.65,0,repair);
 box(.078,.26,.34,M.oak,-.35,1.80,0,repair).rotation.z=.15;
 const tools=new T.Group();tools.position.set(-2.6,2.8,-.81);repair.add(tools);box(3.6,1.35,.09,M.walnut,0,0,0,tools);for(let i=0;i<7;i++){const xx=-1.35+i*.45;mesh(new T.SphereGeometry(.018,10,8),M.gold,xx,.48,.065,tools);if(i%3===0){beam([xx,.42,.09],[xx,-.32,.09],.04,.035,M.iron,tools);box(.28,.09,.11,M.oak,xx,-.28,.09,tools)}else{lathe([[.03,0],[.05,.06],[.04,.22],[.025,.25]],M.oak,xx,-.30,.10,tools);beam([xx,-.05,.10],[xx,.44,.10],.014,.014,M.iron,tools)}}
 const packing=new T.Group();packing.position.set(5.35,0,1.9);packing.rotation.y=-Math.PI/2;staticRoot.add(packing);cabinet(packing,3.25);for(const xx of[-1.45,1.45])box(.07,.96,.07,M.walnut,xx,1.88,-.37,packing);box(3.25,.075,.66,M.oak,0,2.4,-.20,packing);for(let i=0;i<4;i++){box(.62,.25,.54,paper,-1.15+i*.76,2.565,-.18,packing);box(.65,.035,.57,M.walnut,-1.15+i*.76,2.7075,-.18,packing);sign(['TASSELS','ROSETTES','CORD','RIBBONS'][i],'NORTH POLE',.45,.20,-1.15+i*.76,2.565,.10,0,packing)}for(let i=0;i<3;i++){lathe([[.14,0],[.16,.025],[.10,.06],[.10,.30],[.16,.33],[.16,.36],[0,.36]],paper,-1.0+i*.95,1.40,.10,packing);for(let j=0;j<8;j++){const o=mesh(new T.TorusGeometry(.107,.005,6,24),i%2?paint:M.russet,-1.0+i*.95,1.47+j*.025,.10,packing);o.rotation.x=Math.PI/2}}sign('FINISHED PARTS & TISSUE','EVERY LITTLE PIECE HAS A PLACE',2.9,.40,0,.88,.45,0,packing);
 // A proper rest bench and a small tea cupboard occupy the front corners.
 const bench=new T.Group();bench.position.set(-5.45,0,3.9);bench.rotation.y=Math.PI/2;staticRoot.add(bench);box(2.4,.10,.85,M.oak,0,.59,0,bench);for(const xx of[-1,1]){for(const zz of[-.3,.3])box(.10,.43,.10,M.walnut,xx,.37,zz,bench);box(.09,1.0,.09,M.oak,xx,.91,-.34,bench)}for(const yy of[.94,1.18])box(2.3,.18,.07,M.oak,0,yy,-.34,bench);const upholstery=new T.MeshStandardMaterial({color:'#80514b',roughness:.98,normalMap:surfaceTexture('./materials/seat-normal.jpg'),normalScale:new T.Vector2(.23,.23)});box(2.18,.13,.70,upholstery,0,.71,.02,bench,.045);const tea=new T.Group();tea.position.set(4.9,0,5.35);staticRoot.add(tea);cabinet(tea,1.8,.85);for(const xx of[-.4,.36]){lathe([[0,0],[.095,0],[.105,.17],[.09,.19],[.08,.17],[.08,.02],[0,.02]],M.cream,xx,1.16,.02,tea);tube([[xx+.09,1.29,.02],[xx+.17,1.32,.02],[xx+.17,1.20,.02],[xx+.10,1.19,.02]],.012,M.cream,tea)}lathe([[0,0],[.16,0],[.18,.07],[.16,.30],[.12,.34],[0,.34]],M.copper,0,1.16,-.15,tea);tube([[.15,1.43,-.15],[.32,1.50,-.15],[.36,1.29,-.15],[.17,1.23,-.15]],.015,M.iron,tea);tube([[-.14,1.30,-.15],[-.24,1.37,-.15],[-.31,1.47,-.15]],.025,M.copper,tea);lathe([[.12,0],[.13,.02],[.08,.04],[.025,.06],[0,.06]],M.copper,0,1.50,-.15,tea);sign('A LITTLE REST','TEA IS ALWAYS WARM',1.5,.30,4.9,1.65,7.20,Math.PI);
 // Three suspended work lanterns are anchored to real timber ties.
 for(const[xx,zz]of[[-3.5,-2],[3.5,-2],[2.65,2.3]]){lantern(staticRoot,xx,3.65,zz,0,true);beam([xx,4.57,zz],[xx,6.52,zz],.014,.014,M.iron);box(.18,.10,.18,M.iron,xx,6.51,zz)}
 const fir=surfaceTexture('./models/fireplace/fir-spray.png');fir.colorSpace=T.SRGBColorSpace;const garland=new T.InstancedMesh(new T.PlaneGeometry(.45,.32),new T.MeshStandardMaterial({map:fir,alphaTest:.58,side:T.DoubleSide,color:'#b4bfa1',roughness:.94}),168);for(let i=0;i<108;i++){const side=i<54?-1:1,j=i%54,u=j/53,xx=side*(.9+u*5.50),yy=8.18-Math.abs(xx)*.50,o=new T.Object3D();o.position.set(xx,yy,7.55);o.rotation.z=-side*.46+Math.sin(j)*.13;o.updateMatrix();garland.setMatrixAt(i,o.matrix);if(j%7===3)mesh(new T.SphereGeometry(.024,10,8),M.core,xx,yy-.05,7.60)}for(let j=0;j<60;j++){const u=j/59,xx=-5.3+u*10.6,yy=5.53-.15*Math.sin(u*Math.PI),o=new T.Object3D();o.position.set(xx,yy,-7.06);o.rotation.z=Math.sin(j)*.18;o.updateMatrix();garland.setMatrixAt(108+j,o.matrix);if(j%8===3)mesh(new T.SphereGeometry(.021,10,8),M.core,xx,yy-.06,-7.0)}for(const xx of[-3,0,3]){beam([xx,5.39,-7.0],[xx,5.18,-7.0],.007,.007,M.gold);mesh(new T.SphereGeometry(.055,16,12),paint,xx,5.12,-7.0)}root.add(garland);garland.userData.excludeAO=true;
 hangCarousel(c,carousel);c.batch();return{...c,windows,carousel,sign,garland,planArt,bench,tea};
}
