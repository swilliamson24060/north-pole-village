import {surfaceTexture} from './surface-source.js';
import {bayRug} from './care-textiles.js';
import * as T from './vendor/three.module.js';
import {musicCraft} from './music-props.js';
import {canvasArt} from './lodge-art.js?v=care-1';
import {buildCareProps} from './care-props.js?v=lumi3';
import {fabricMaterial} from './plush-props.js';
export const CARE_WALLS=[[-6,0,.24,12.4],[0,-6.2,12,.24],[-5.4,6.2,1.2,.24],[1.6,6.2,8.8,.24],[6,-5.5,.24,1.4],[6,1.7,.24,9]];
export const CARE_FURNITURE=[[-5.1,-2.8,1.1,3.8],[4.95,2.3,1.15,4.8],[0,-5.40,3.8,1.0],[-5.1,3.45,.9,2.4],[2.5,3.7,1.8,.65],[-1.0,-2.65,5.2,.12],[-3.6,-1.35,.12,2.6],[1.6,-1.35,.12,2.6],[-1.0,-1.1,4.6,1.8]];
export function buildCareRoom(root,finish){const c=musicCraft(root,finish),{M,staticRoot,mesh,box,beam,tube,lathe,lantern,combine,robin}=c;M.plaster.color.set('#a9b9ba');M.russet.color.set('#486761');M.oak.color.set('#b29c79');M.walnut.color.set('#82694f');M.cream.color.set('#ddceac');M.flame.opacity=.34;M.core.color.set('#d7b88a');M.gold.roughness=.72;M.gold.envMapIntensity=.12;M.glass=new T.MeshBasicMaterial({color:'#aabbab',transparent:true,opacity:.065,depthWrite:false,side:T.DoubleSide});const red=M.oak.clone();red.color.set('#87555a');const windows=[];
 function sign(title,sub,w,h,x,y,z,yaw=0,parent=staticRoot){const height=Math.round(1024*h/w),a=canvasArt(1024,height,q=>{q.fillStyle='#354c3d';q.fillRect(0,0,1024,height);q.strokeStyle='#b8a474';q.lineWidth=3;q.strokeRect(8,8,1008,height-16);q.textAlign='center';q.textBaseline='middle';q.fillStyle='#efdfb2';q.font=`${height*.30}px Georgia`;q.fillText(title,512,height*.39,970);q.font=`${height*.17}px Georgia`;q.fillText(sub,512,height*.73,970)});const o=mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:a.texture,roughness:.96}),x,y,z,parent);o.rotation.y=yaw;return o}
 function wall(axis,fixed,start,end,holes=[]){
  (root.userData.solidWalls??=[]).push({axis,fixed,start,end,holes,low:.15,high:3.85,alongZ:true});
  const shape=new T.Shape();shape.moveTo(start,.15);shape.lineTo(end,.15);shape.lineTo(end,3.85);shape.lineTo(start,3.85);shape.closePath();for(const[a,b,low,high]of holes){const p=new T.Path();p.moveTo(a,low);p.lineTo(a,high);p.lineTo(b,high);p.lineTo(b,low);p.closePath();shape.holes.push(p)}const o=mesh(new T.ExtrudeGeometry(shape,{depth:.24,bevelEnabled:false}),M.plaster);if(axis==='z')o.position.z=fixed-.12;else{o.rotation.y=-Math.PI/2;o.position.x=fixed+.12}for(const yy of[.24,1.12,3.77]){const cuts=[start,...holes.filter(h=>h[2]<yy&&h[3]>yy).flatMap(h=>[h[0],h[1]]),end].sort((a,b)=>a-b);for(let i=0;i<cuts.length-1;i+=2){const a=cuts[i],b=cuts[i+1],u=(a+b)/2;box(axis==='z'?b-a:.09,.09,axis==='z'?.09:b-a,M.walnut,axis==='z'?u:fixed-Math.sign(fixed)*.18,yy,axis==='z'?fixed-Math.sign(fixed)*.18:u);if(yy<.3)for(let v=a+.14;v<b;v+=.4)box(axis==='z'?.026:.035,.78,axis==='z'?.035:.026,M.oak,axis==='z'?v:fixed-Math.sign(fixed)*.15,.68,axis==='z'?fixed-Math.sign(fixed)*.15:v)}}}
 wall('z',6.2,-6,6,[[-4.8,-2.8,.15,3.12],[-1.4,4.8,1.35,3.35]]);wall('z',-6.2,-6,6,[[-4.65,-2.35,1.55,3.3],[2.35,4.65,1.55,3.3]]);wall('x',-6,-6.2,6.2,[[-4.4,-2,1.45,3.3],[2,4.4,1.45,3.3]]);wall('x',6,-6.2,6.2,[[-4.8,-2.8,.15,3.12],[.15,3.15,1.45,3.3]]);
 function window(xx,zz,w,low,high,yaw){const g=new T.Group();g.position.set(xx,0,zz);g.rotation.y=yaw;staticRoot.add(g);for(const yy of[low,high])box(w+.20,.12,.33,M.oak,0,yy,0,g);for(const sx of[-1,1])box(.11,high-low+.18,.33,M.oak,sx*w/2,(low+high)/2,0,g);box(w+.32,.09,.46,M.walnut,0,low-.08,0,g);const n=Math.max(2,Math.round(w/.95));for(let i=1;i<n;i++)box(.034,high-low,.09,M.cream,-w/2+i*w/n,(low+high)/2,0,g);box(w,.034,.09,M.cream,0,(low+high)/2,0,g);windows.push({x:xx,z:zz,w,low:low+.06,high:high-.06,yaw});return g}
 window(1.7,6.2,6.2,1.35,3.35,0);for(const xx of[-3.5,3.5])window(xx,-6.2,2.3,1.55,3.3,Math.PI);for(const zz of[-3.2,3.2])window(-6,zz,2.4,1.45,3.3,Math.PI/2);window(6,1.65,3,1.45,3.3,-Math.PI/2);
 const floorA=M.oak.clone(),floorB=M.oak.clone();floorA.color.set('#998769');floorB.color.set('#a18c6b');floorA.normalScale.set(.025,.025);floorB.normalScale.set(.025,.025);box(11.9,.10,12.2,M.walnut,0,.10,0);for(let row=0;row<28;row++)for(let col=0;col<4;col++){const a=-5.9+col*3.95-(row%2?1.97:0),b=Math.min(a+3.93,5.9),left=Math.max(-5.9,a);if(b>left)box(b-left,.04,.428,row%3?floorA:floorB,(left+b)/2,.17,-5.80+row*.43,staticRoot,.004)}
 const slope=2.85/6;for(const side of[-1,1]){const dx=6.85,dy=dx*slope;for(const[m,off,h]of[[M.cream,0,.15],[M.roof,.15,.10],[M.snow,.24,.08]]){const roof=box(Math.hypot(dx,dy),h,14.0,m,side*dx/2,6.70-dy/2+off,0);roof.rotation.z=-side*Math.atan(slope)}}
 for(const zz of[-6.2,6.2]){const s=new T.Shape();s.moveTo(-6,3.85);s.lineTo(6,3.85);s.lineTo(0,6.70);s.closePath();if(zz>0){const hole=new T.Path();hole.absarc(0,5.25,.67,0,Math.PI*2,true);s.holes.push(hole)}mesh(new T.ExtrudeGeometry(s,{depth:.20,bevelEnabled:false}),M.plaster,0,0,zz-.10);for(const side of[-1,1])beam([side*6,3.85,zz],[0,6.70,zz],.17,.20,M.oak)}for(const zz of[-5.0,-.6,4.3]){for(const side of[-1,1])beam([side*5.85,3.85,zz],[0,6.57,zz],.17,.20,M.walnut);beam([-3.45,4.90,zz],[3.45,4.90,zz],.15,.19,M.oak)}box(.18,.18,12.4,M.walnut,0,6.57,0);
 const ring=mesh(new T.TorusGeometry(.72,.055,10,80),M.oak,0,5.25,6.24);box(.035,1.30,.12,M.cream,0,5.25,6.24);box(1.30,.035,.12,M.cream,0,5.25,6.24);windows.push({x:0,z:6.25,radius:.65,round:true,yaw:0});
 for(const xx of[-5.94,5.94])for(const zz of[-6.20,6.20])box(.18,3.68,.18,M.walnut,xx,2.02,zz);for(const[a,b]of[[-5.95,-4.96],[-2.64,5.95]]){for(let x=a+.14;x<b;x+=.28)box(Math.min(.27,b-x+.14),.89,.045,M.russet,x,.70,6.345);box(b-a,.10,.10,M.oak,(a+b)/2,1.17,6.36);box(b-a,.16,.20,M.stone,(a+b)/2,.19,6.31)}for(const xx of[-1.64,5.12])box(.14,3.58,.11,M.walnut,xx,2.02,6.36);box(11.9,.13,.15,M.walnut,0,3.79,6.35);
 function frame(xx,zz,yaw){const g=new T.Group();g.position.set(xx,0,zz);g.rotation.y=yaw;staticRoot.add(g);for(const u of[-.07,2.07])box(.14,3.12,.36,M.oak,u,1.70,0,g);box(2.30,.14,.37,M.oak,1,3.25,0,g)}frame(-4.8,6.2,0);frame(6,-2.8,Math.PI/2);box(3.1,.13,1.50,M.stone,-3.8,.17,6.95);box(3.34,.10,.58,M.stone,-3.8,.075,7.99);box(.92,.12,2.45,M.stone,6.40,.14,-3.8);for(const xx of[-5.10,-2.50]){box(.12,3.25,.12,M.oak,xx,1.79,7.35);beam([xx,2.85,7.35],[xx,3.40,6.25],.10,.11,M.walnut)}const cap=box(3.4,.13,2.1,M.roof,-3.8,3.48,6.95);cap.rotation.x=.07;const capSnow=box(3.44,.08,2.13,M.snow,-3.8,3.59,6.95);capSnow.rotation.x=.07;sign('HEARTH & HOOF','THE REINDEER CARE LODGE',4.2,.56,.40,4.03,6.36);sign('A LITTLE CARE, EVERY WINTER DAY','E · OPEN THE LODGE',2.5,.32,-3.8,2.90,8.01);for(const xx of[-5.0,-2.6]){lantern(staticRoot,xx,1.70,6.61,0,true);beam([xx,2.62,6.61],[xx,2.95,6.37],.014,.014,M.iron)}
 // An open-front care bay keeps Lumi comfortable and the visitor aisle clear.
 const wool=fabricMaterial('#68796e','wool'),cranberry=fabricMaterial('#8b505b','tartan'),linen=fabricMaterial('#d3c7ad','linen');box(4.6,.035,2.9,wool,-1,.2075,-1.25,staticRoot,.09);
 mesh(new T.PlaneGeometry(4.57,2.87),bayRug(wool),-1,.2256,-1.25).rotation.x=-Math.PI/2;
 for(const x of [-3.6,1.6])for(const z of [-2.65,-.1]){
  for(const y of [.27,.94,1.025])lathe([[.072,0],[.09,.006],[.09,.031],[.071,.035]],M.gold,x,y,z);
 }
 for(const x of[-3.6,1.6])for(const z of[-2.65,-.10]){lathe([[.07,0],[.085,.06],[.07,.76],[.09,.80],[.07,.85],[0,.87]],M.oak,x,.19,z);mesh(new T.SphereGeometry(.075,16,12),M.walnut,x,1.08,z)}for(const y of[.62,.97]){beam([-3.6,y,-2.65],[1.6,y,-2.65],.095,.10,M.oak);for(const x of[-3.6,1.6])beam([x,y,-2.65],[x,y,-.10],.095,.10,M.oak)}
 function cabinet(x,z,w,yaw=0){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=yaw;staticRoot.add(g);box(w,1.01,.94,M.russet,0,.695,0,g,.025);box(w+.12,.10,1.07,M.oak,0,1.25,0,g,.025);const n=Math.max(2,Math.round(w/.72));for(let i=0;i<n;i++){const xx=-w/2+(i+.5)*w/n;box(w/n-.05,.74,.045,M.cream,xx,.67,.49,g);for(const dx of[-w/n/2+.055,w/n/2-.055])box(.025,.69,.017,M.oak,xx+dx,.67,.523,g);box(w/n-.07,.18,.045,red,xx,1.12,.49,g);mesh(new T.SphereGeometry(.024,12,10),M.gold,xx,1.12,.537,g);box(.12,.022,.035,M.gold,xx,.81,.535,g)}box(w,.09,.075,M.walnut,0,.24,.50,g);return g}
 const left=cabinet(-5.10,-2.80,3.8,Math.PI/2),right=cabinet(4.95,2.30,4.8,-Math.PI/2),back=cabinet(0,-5.40,3.8);for(const parent of[left,back]){for(const x of[-1.72,1.72])box(.075,1.55,.07,M.walnut,x,2.04,-.36,parent);for(const y of[1.83,2.49]){box(3.70,.07,.51,M.oak,0,y,-.19,parent);for(const x of[-1.7,1.7])beam([x,y-.26,-.35],[x,y-.03,.04],.048,.048,M.walnut,parent)}}
 function tin(parent,x,y,z,col,label){const mat=new T.MeshStandardMaterial({color:col,roughness:.55});lathe([[0,0],[.105,0],[.12,.025],[.12,.24],[.105,.26],[0,.26]],mat,x,y,z,parent);lathe([[0,0],[.126,0],[.128,.026],[.10,.034],[0,.034]],M.gold,x,y+.263,z,parent);const tag=sign(label,'KEEPER’S CUPBOARD',.18,.11,x,y+.14,z,0,parent);
 tag.geometry=new T.CylinderGeometry(.121,.121,.11,24,1,true,-.79,1.58)}for(const[y,n]of[[1.87,7],[2.53,6]])for(let i=0;i<n;i++)tin(left,-1.5+i*.48,y,-.15,['#8c5357','#6b8c83','#d8c6a6'][i%3],['WOOL','SOAP','BALM'][i%3]);for(let i=0;i<5;i++){const x=-1.45+i*.70;for(let j=0;j<3;j++)box(.48,.055,.37,j%2?linen:cranberry,x,1.90+j*.056,-.14,back,.022)}
 // Thick rolled towels, washcloths and bristle brushes read as real useful objects.
 for(let i=0;i<7;i++){const o=mesh(new T.CylinderGeometry(.085,.085,.28,32),i%2?linen:wool,-1.45+i*.47,2.62,-.16,back);o.rotation.x=Math.PI/2;for(const zz of[-.30,-.02]){const roll=mesh(new T.TorusGeometry(.061,.009,8,32),M.cream,-1.45+i*.47,2.62,zz,back)}}for(let i=0;i<3;i++){box(.39,.052,.30,linen,-5.13,1.326+i*.053,-3.55,staticRoot,.022)}
 // A wash stand with a hollow ceramic basin, curved tap, and visible plumbing against the wall.
 const wash=new T.Group();wash.position.set(4.96,1.30,4.35);staticRoot.add(wash);lathe([[0,0],[.22,0],[.32,.04],[.36,.17],[.35,.22],[.325,.22],[.30,.08],[.20,.035],[0,.035]],M.ivory,0,0,0,wash);tube([[.30,0,-.26],[.30,.40,-.26],[.15,.49,-.26],[0,.40,-.26],[0,.32,-.26]],.018,M.gold,wash);for(const x of[.17,.42]){lathe([[.04,0],[.045,.02],[.025,.04],[.025,.09],[.04,.11],[0,.11]],M.gold,x,0,-.26,wash)}tin(right,-.40,1.30,0,'#d6c9b1','SOAP');sign('FRESH WATER','E · REFILL LUMI’S BOWL',1.35,.26,4.33,.90,1.0,-Math.PI/2);
 // A free-standing blanket rail has proper feet, joinery and room for a draped wool blanket.
 for(const x of[1.68,3.32]){box(.11,1.13,.11,M.walnut,x,.745,3.7);box(.39,.09,.64,M.oak,x,.235,3.7,staticRoot,.025);mesh(new T.SphereGeometry(.085,16,12),M.gold,x,1.39,3.7)}beam([1.68,1.30,3.7],[3.32,1.30,3.7],.09,.09,M.oak);beam([1.68,.44,3.7],[3.32,.44,3.7],.07,.07,M.walnut);box(1.53,.21,.065,M.oak,2.5,.495,3.632);
 sign('THE WARMING RAIL','E · SET OUT A WOOL BLANKET',1.49,.18,2.5,.495,3.597,Math.PI);
 const bench=new T.Group();bench.position.set(-5.1,0,3.45);bench.rotation.y=Math.PI/2;staticRoot.add(bench);box(2.4,.11,.82,M.oak,0,.56,0,bench);for(const xx of[-.98,.98])for(const zz of[-.27,.27])box(.10,.42,.10,M.walnut,xx,.33,zz,bench);for(const xx of[-1.12,1.12])box(.10,.82,.10,M.oak,xx,.85,-.30,bench);for(const yy of[.98,1.20])box(2.3,.17,.07,M.oak,0,yy,-.30,bench);box(2.18,.14,.69,cranberry,0,.685,0,bench,.055);for(const xx of[-.70,.70]){const cushion=box(.48,.42,.14,linen,xx,.93,-.21,bench,.06);cushion.rotation.x=.15;tube([[xx-.18,.76,-.115],[xx+.18,.76,-.115],[xx+.19,1.11,-.115],[xx-.19,1.11,-.115],[xx-.18,.76,-.115]],.003,M.walnut,bench)}
 const hooks=new T.Group();hooks.position.set(-5.8,2.45,.12);hooks.rotation.y=Math.PI/2;staticRoot.add(hooks);box(2.6,.13,.08,M.oak,0,0,0,hooks);for(let i=0;i<5;i++){const x=-1+i*.5;tube([[x,.02,.04],[x,-.08,.12],[x,.01,.14]],.010,M.gold,hooks);if(i<3){box(.35,.50,.055,i%2?wool:cranberry,x,-.34,.11,hooks,.04);for(const dx of[-.15,.15])tube([[x+dx,-.11,.145],[x+dx,-.56,.145]],.0025,M.cream,hooks)}}
 const craft=buildCareProps(root,c);box(1.10,.36,.06,M.walnut,-3.47,.77,.002);
 sign('LUMI','E · BRUSH HER WINTER COAT',1.04,.31,-3.47,.77,.034);
 for(const dx of [-.485,.485])mesh(new T.SphereGeometry(.016,12,8),M.gold,-3.47+dx,.77,.035);
 // Gathered wool panels share the warming blanket's dye and weave.
 const drape=craft.clothMat.clone();
 drape.color=craft.clothMat.color;
 drape.side=T.DoubleSide;
 for(const cx of [-3.5,3.5]){
  beam([cx-1.49,3.51,-5.8],[cx+1.49,3.51,-5.8],.046,.046,M.walnut);
  for(const side of [-1,1]){
   mesh(new T.SphereGeometry(.065,16,10),M.gold,cx+side*1.49,3.51,-5.8);
   const edge=cx+side*1.31;
   beam([edge,3.51,-6.1],[edge,3.51,-5.8],.05,.05,M.gold);
   const panel=new T.PlaneGeometry(1,1,40,32);
   const pos=panel.attributes.position,uv=panel.attributes.uv;
   for(let i=0;i<pos.count;i++){
    const u=uv.getX(i),v=1-uv.getY(i),wave=Math.cos(8*Math.PI*u);
    const open=v<.66?1-Math.sin(v/.66*Math.PI/2):((v-.66)/.34)**1.4*.55;
    const width=.19+.51*open;
    pos.setXYZ(i,edge-side*(.025+width*u),3.47-v*(1.88+.034*wave),-5.8+wave*(.024+.055*open)+.043*Math.sin(v*Math.PI));
    uv.setXY(i,u*.84,v*2.25);
   }
   panel.computeVertexNormals();mesh(panel,drape);
   for(let j=0;j<=4;j++)mesh(new T.TorusGeometry(.048,.009,6,16),M.gold,edge-side*(.025+.175*j),3.51,-5.8).rotation.y=Math.PI/2;
   const knot=edge-side*.12;
   for(const y of [2.20,2.23])tube([[edge+.025*side,y,-5.78],[knot,y-.02,-5.702],[edge-.27*side,y,-5.78]],.014,M.gold);
   beam([knot,2.2,-5.70],[knot,2.05,-5.70],.018,.018,M.gold);
   lathe([[0,0],[.049,0],[.024,.09],[.029,.11],[0,.125]],M.gold,knot,1.94,-5.70);
  }
 }
 // Three carved snowflakes follow the brush, water and blanket on Lumi's card.
 const flakes=[];
 for(let i=0;i<3;i++){
  const x=(i-1)*1.05,y=i===1?4.82:4.39,r=i===1?.57:.40;
  const glow=new T.MeshStandardMaterial({color:'#ead59a',emissive:'#ffb044',emissiveIntensity:0});
  flakes.push(glow);
  mesh(new T.CylinderGeometry(r,r,.095,48),M.walnut,x,y,-6.05).rotation.x=Math.PI/2;
  mesh(new T.CircleGeometry(r*.92,48),M.russet,x,y,-5.997);
  mesh(new T.TorusGeometry(r*.91,.016,8,48),M.gold,x,y,-5.985);
  for(let k=0;k<6;k++){
   const a=k*Math.PI/3;
   const point=(u,v)=>[x+r*(u*Math.sin(a)+v*Math.cos(a)),y+r*(u*Math.cos(a)-v*Math.sin(a)),-5.965];
   beam(point(0,0),point(.78,0),.034,.03,glow);
   for(const d of [-1,1])beam(point(.39,0),point(.59,.19*d),.025,.03,glow);
  }
  mesh(new T.SphereGeometry(.061,12,8),M.gold,x,y,-5.95);
 }
 function showCare(step){flakes.forEach((m,i)=>m.emissiveIntensity=i<step?1.65:.025)}
 box(3.12,.42,.09,M.walnut,0,3.53,-6.06);
 sign('A QUIET PLACE TO REST','BRUSH · WATER · A WARMING BLANKET',3,.34,0,3.53,-6.012);
 for(const[xx,zz]of[[-3.4,-.6],[3.4,-.6],[0,4.3]]){lantern(staticRoot,xx,2.62,zz,0,true);beam([xx,3.54,zz],[xx,4.85,zz],.012,.012,M.iron)}
 const fir=surfaceTexture('./models/fireplace/fir-spray.png');fir.colorSpace=T.SRGBColorSpace;const garland=new T.InstancedMesh(new T.PlaneGeometry(.40,.29),new T.MeshStandardMaterial({map:fir,alphaTest:.58,side:T.DoubleSide,roughness:.94,color:'#b4bea1'}),96);for(let i=0;i<96;i++){const side=i<48?-1:1,u=(i%48)/47,xx=side*(1.0+u*4.7),yy=6.70-Math.abs(xx)*slope-.27,o=new T.Object3D();o.position.set(xx,yy,6.40);o.rotation.z=-side*Math.atan(slope)+Math.sin(i)*.12;o.updateMatrix();garland.setMatrixAt(i,o.matrix);if(i%9===3)mesh(new T.SphereGeometry(.021,10,8),M.core,xx,yy-.05,6.45)}garland.userData.excludeAO=true;root.add(garland);c.batch();return{...c,windows,craft,showCare,sign,garland};
}
