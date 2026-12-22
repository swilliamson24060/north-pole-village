import * as T from './vendor/three.module.js';
import {candleCraft} from './candle-props.js?v=candles-1';
export function buildCandleRoom(root,finish){
 const c=candleCraft(root,finish),{M,staticRoot,mesh,box,tube,lathe,beam,label,candle,lantern}=c,windows=[];
 function wall(axis,fixed,start,end,holes){
  (root.userData.solidWalls??=[]).push({axis,fixed,start,end,holes,low:0.13,high:3.95});
  const s=new T.Shape();s.moveTo(start,.13);s.lineTo(end,.13);s.lineTo(end,3.95);s.lineTo(start,3.95);s.closePath();for(const[a,b,low,top]of holes){const p=new T.Path();p.moveTo(a,low);p.lineTo(a,top);p.lineTo(b,top);p.lineTo(b,low);p.closePath();s.holes.push(p)}const o=mesh(new T.ExtrudeGeometry(s,{depth:.22,bevelEnabled:false}),M.plaster);o.position.set(axis==='z'?0:fixed-.11,0,axis==='z'?fixed-.11:0);if(axis==='x')o.rotation.y=Math.PI/2;
  for(const yy of [.23,1.15,3.78]){const cuts=[start,...holes.filter(h=>h[2]<yy).flatMap(h=>[h[0],h[1]]),end].sort((a,b)=>a-b);for(let i=0;i<cuts.length-1;i+=2){const a=cuts[i],b=cuts[i+1],u=(a+b)/2;box(axis==='z'?b-a:.10,.10,axis==='z'?.10:b-a,M.walnut,axis==='z'?u:fixed-Math.sign(fixed)*.15,yy,axis==='z'?fixed-Math.sign(fixed)*.15:-u)}}
 }
 wall('z',5.75,-5.25,5.25,[[-4.05,-2.15,.13,3.12],[0,4.4,1.40,3.45]]);wall('z',-5.75,-5.25,5.25,[[-4.3,-2.0,1.50,3.35],[1.8,4.1,1.50,3.35]]);wall('x',-5.25,-5.75,5.75,[[-4.1,-2.1,1.50,3.35],[2.1,4.1,1.50,3.35]]);wall('x',5.25,-5.75,5.75,[[2.95,4.85,.13,3.12],[-3.6,-1.2,1.50,3.35]]);
 function window(axis,fixed,center,w,low,high){const g=new T.Group();staticRoot.add(g);g.position.set(axis==='z'?center:fixed,0,axis==='z'?fixed:center);if(axis==='x')g.rotation.y=Math.PI/2;for(const xx of [-w/2,w/2])box(.105,high-low+.20,.28,M.oak,xx,(low+high)/2,0,g);for(const yy of [low,high])box(w+.20,.105,.28,M.oak,0,yy,0,g);box(w+.34,.10,.42,M.walnut,0,low-.07,0,g);for(let i=1;i<Math.round(w/.7);i++)box(.023,high-low,.06,M.cream,-w/2+i*w/Math.round(w/.7),(low+high)/2,0,g);box(w,.025,.06,M.cream,0,(low+high)/2,0,g);windows.push({axis,fixed,center,w,low,high})}
 window('z',5.75,2.2,4.4,1.4,3.45);window('z',-5.75,-3.15,2.3,1.5,3.35);window('z',-5.75,2.95,2.3,1.5,3.35);for(const zz of[-3.1,3.1])window('x',-5.25,zz,2,1.5,3.35);window('x',5.25,2.4,2.4,1.5,3.35);
 // Warm-grey fitted flagstones, with narrow mortar joints.
 box(10.4,.10,11.4,M.walnut,0,.08,0);for(let row=0;row<12;row++)for(let col=0;col<9;col++){const a=-5.18+col*1.3+(row%2?-.65:0),b=Math.min(a+1.28,5.18),left=Math.max(-5.18,a);if(b>left)box(b-left,.04,.93,M.stone,(left+b)/2,.15,-5.2+row*.945,staticRoot,.008)}
 // A lower, sheltered cottage roof, distinct from the glass studio's tall arches.
 for(const side of[-1,1]){const s=new T.Shape();s.moveTo(0,5.25);s.lineTo(side*5.85,3.85);s.lineTo(side*5.85,3.72);s.lineTo(0,5.12);s.closePath();mesh(new T.ExtrudeGeometry(s,{depth:12.8,bevelEnabled:false}),M.roof,0,0,-6.4);const lining=new T.BufferGeometry().setFromPoints([new T.Vector3(0,5.10,-5.7),new T.Vector3(side*5.2,3.85,-5.7),new T.Vector3(side*5.2,3.85,5.7),new T.Vector3(0,5.10,5.7)]);lining.setIndex([0,1,2,0,2,3]);lining.computeVertexNormals();const liningMat=M.cream.clone();liningMat.side=T.DoubleSide;mesh(lining,liningMat);const p=new T.BufferGeometry().setFromPoints([new T.Vector3(0,5.34,-6.45),new T.Vector3(side*5.9,3.93,-6.45),new T.Vector3(side*5.9,3.93,6.45),new T.Vector3(0,5.34,6.45)]);p.setIndex([0,1,2,0,2,3]);p.computeVertexNormals();const snow=M.snow.clone();snow.side=T.DoubleSide;mesh(p,snow);for(const zz of[-5.76,5.76])beam([0,5.25,zz],[side*5.83,3.85,zz],.18,.18,M.oak);for(const zz of[-4.9,0,4.9])beam([0,5.07,zz],[side*5.05,3.85,zz],.16,.15,M.walnut)}
 for(const zz of[-5.76,5.76]){const s=new T.Shape();s.moveTo(-5.25,3.9);s.lineTo(5.25,3.9);s.lineTo(0,5.16);s.closePath();const m=M.plaster.clone();m.side=T.DoubleSide;mesh(new T.ShapeGeometry(s),m,0,0,zz)}for(const zz of[-4.9,0,4.9])box(10.2,.18,.20,M.walnut,0,3.94,zz);for(const xx of[-5.25,5.25])for(const zz of[-5.8,5.8])box(.18,3.8,.18,M.oak,xx,2,zz);
 function frame(xx,zz,yaw){const g=new T.Group();staticRoot.add(g);g.position.set(xx,0,zz);g.rotation.y=yaw;for(const u of[-.075,1.975])box(.14,3.20,.30,M.oak,u,1.67,0,g);box(2.2,.14,.32,M.oak,.95,3.24,0,g)}frame(-4.05,5.75,0);frame(5.25,-4.85,-Math.PI/2);box(2.2,.09,.85,M.stone,-3.1,.14,6);box(.85,.09,2.2,M.stone,5.50,.14,-3.9);
 label('WICK & WONDER','CANDLES · LANTERNS · WINTER LIGHT',4.3,.63,1.1,4.10,5.91);
 // Domestic fitted cupboards and open shelf storage.
 function cupboard(xx,zz,w){box(w,.95,.75,M.russet,xx,.64,zz);box(w+.12,.09,.88,M.oak,xx,1.16,zz);const count=Math.round(w/.7);for(let i=0;i<count;i++){const u=xx-w/2+(i+.5)*w/count,ww=w/count-.08;box(ww,.72,.05,M.russet,u,.67,zz+.405);for(const dx of[-ww/2,ww/2])box(.03,.72,.025,M.oak,u+dx,.67,zz+.44);for(const yy of[.31,1.03])box(ww,.03,.025,M.oak,u,yy,zz+.44);mesh(new T.SphereGeometry(.025,12,8),M.gold,u+.15,.76,zz+.46)}return w}
 cupboard(-3.15,-5.26,2.45);cupboard(2.95,-5.26,2.45);cupboard(0,-5.26,2.45);
 // Pairs of tapers hang from their continuous wicks on a supported rack.
 for(const xx of[-1.08,1.08])box(.08,1.95,.08,M.walnut,xx,2.18,-5.20);tube([[-1.08,3.12,-5.20],[1.08,3.12,-5.20]],.022,M.iron);for(let i=0;i<5;i++){const xx=-.86+i*.43;for(const side of[-1,1])candle(staticRoot,xx+side*.08,2.35,-5.15,{height:.48,radius:.030,color:i%2?M.cream:M.wax});tube([[xx-.08,2.86,-5.15],[xx-.07,3.11,-5.20],[xx+.07,3.11,-5.20],[xx+.08,2.86,-5.15]],.004,M.wick)}
 label('THE DIPPING RACK','WARM WAX · COOL AIR · PATIENT HANDS',2.15,.34,0,1.80,-4.80);
 // An oak dipping table and a nested copper water bath.
 box(3.25,.13,1.6,M.oak,-1.5,1.10,-.95);box(3.0,.18,1.36,M.russet,-1.5,.92,-.95);for(const xx of[-2.87,-.13])for(const zz of[-1.52,-.38]){lathe([[.055,0],[.08,.04],[.055,.12],[.05,.71],[.075,.80]],M.walnut,xx,.16,zz)}box(2.9,.08,1.15,M.oak,-1.5,.38,-.95);
 lathe([[0,0],[.35,0],[.37,.04],[.36,.52],[.34,.55],[.32,.53],[.32,.07],[0,.07]],M.copper,-1.5,1.18,-1,staticRoot);lathe([[.25,.08],[.25,.58],[.23,.61],[.21,.59],[.21,.12]],M.copper,-1.5,1.18,-1);const wax=mesh(new T.CircleGeometry(.21,48),M.wax.clone(),-1.5,1.75,-1,root);wax.rotation.x=-Math.PI/2;const water=new T.MeshStandardMaterial({color:'#a6b8af',metalness:.25,roughness:.17});const ring=mesh(new T.RingGeometry(.255,.319,48),water,-1.5,1.70,-1);ring.rotation.x=-Math.PI/2;for(const side of[-1,1])tube([[-1.5+side*.34,1.6,-1],[-1.5+side*.46,1.64,-1],[-1.5+side*.46,1.48,-1],[-1.5+side*.34,1.46,-1]],.016,M.iron);
 box(.80,.07,.78,M.cream,-1.5,1.18,-1);mesh(new T.CylinderGeometry(.045,.045,.025,20),M.gold,-1.5,1.20,-.59).rotation.x=Math.PI/2;
 // Wick arm is bolted to the rear edge of the table; its moving yoke is separate.
 box(.12,.08,.32,M.iron,-2.86,1.20,-1.48);box(.07,1.48,.07,M.iron,-2.86,1.93,-1.48);beam([-2.86,2.67,-1.48],[-1.5,2.67,-1],.06,.06,M.iron);for(const xx of[-2.91,-2.81])mesh(new T.SphereGeometry(.016,10,8),M.gold,xx,1.25,-1.4);
 label('HAND-DIPPED WINTER TAPERS','E · DIP, COOL AND BUILD THE WAX',2.50,.29,-1.5,.90,-.12);
 // Raw beeswax blocks, wick spool, folded cloth, trimming scissors and written notes.
 for(let i=0;i<4;i++)box(.27,.09,.30,M.wax,-2.65+(i%2)*.31,1.22+Math.floor(i/2)*.10,-.89);
 const spool=lathe([[0,0],[.11,0],[.12,.025],[.075,.04],[.075,.25],[.12,.27],[.12,.30],[0,.30]],M.cream,-.40,1.18,-1.34);tube([[-.4,1.3,-1.25],[-.27,1.19,-1.1],[-.34,1.19,-.7]],.004,M.cream);
 box(.53,.035,.39,M.cream,-.40,1.19,-.48);for(let i=0;i<3;i++)box(.4,.003,.007,M.walnut,-.4,1.21,-.58+i*.09);
 for(const dx of[-.06,.06]){const o=mesh(new T.TorusGeometry(.048,.007,8,24),M.iron,-.53+dx,1.225,-.75);o.rotation.x=Math.PI/2}beam([-.58,1.225,-.80],[-.4,1.225,-1.05],.014,.012,M.iron);beam([-.46,1.225,-.80],[-.63,1.225,-1.05],.014,.012,M.iron);
 // Left solid wall: a domestic stove and neatly stacked winter fuel.
 const hearth=new T.Group();hearth.position.set(-4.66,0,0);hearth.rotation.y=Math.PI/2;staticRoot.add(hearth);box(2.7,.13,1.18,M.stone,0,.20,0,hearth);box(1.35,1.06,.80,M.iron,0,.85,0,hearth);for(const side of[-1,1])box(.10,.25,.10,M.iron,side*.53,.32,.24,hearth);box(1.45,.09,.90,M.iron,0,1.42,0,hearth);box(.86,.61,.06,M.walnut,0,.90,.44,hearth);box(.75,.48,.02,M.iron,0,.9,.48,hearth);for(const yy of[.78,.91,1.04])box(.60,.025,.025,M.copper,0,yy,.50,hearth);mesh(new T.SphereGeometry(.035,12,8),M.gold,.48,.95,.47,hearth);mesh(new T.CylinderGeometry(.11,.11,3.4,24),M.iron,0,3.13,-.23,hearth);for(let i=0;i<3;i++){const log=mesh(new T.CylinderGeometry(.08,.09,.46,12),M.oak,1.03,.3+i*.13,0,hearth);log.rotation.x=Math.PI/2}lathe([[0,0],[.15,0],[.17,.05],[.16,.3],[.12,.34],[0,.35]],M.copper,.33,1.47,0,hearth);tube([[.45,1.72,0],[.65,1.76,0],[.70,1.61,0],[.47,1.55,0]],.014,M.iron,hearth);
 const flashing=box(.52,.04,.52,M.iron,-4.89,4.11,0);flashing.rotation.z=.235;lathe([[.11,0],[.11,.10],[.20,.12],[.20,.15],[.03,.23],[0,.23]],M.iron,-4.89,4.80,0);
 // Right wall sales counter, with tissue and three families of lantern.
 const sales=new T.Group();sales.position.set(4.63,0,.0);sales.rotation.y=-Math.PI/2;staticRoot.add(sales);box(3.3,1.02,.80,M.russet,0,.68,0,sales);box(3.45,.10,.94,M.oak,0,1.23,0,sales);for(let i=0;i<3;i++){lantern(sales,-1.05+i*1.05,1.29,-.04,i,true);box(.86,.52,.04,M.russet,-1.05+i*1.05,.75,.44,sales);for(const yy of[.48,1.02])box(.86,.03,.03,M.oak,-1.05+i*1.05,yy,.47,sales)}
 for(const yy of[2.5,3.20]){box(3.4,.065,.54,M.oak,0,yy,-.15,sales);for(const xx of[-1.47,1.47])beam([xx,yy-.34,-.35],[xx,yy-.03,.10],.04,.04,M.walnut,sales)}for(let i=0;i<8;i++){const xx=-1.35+(i%4)*.9,yy=i<4?2.55:3.25;for(const dx of[-.08,.08])candle(sales,xx+dx,yy,-.12,{height:.32+(i%3)*.05,radius:.036,color:i%2?M.wax:M.cream})}
 // Paper-banded bundles, ingredient crocks and wax trimmings show work in progress.
 const paper=new T.MeshStandardMaterial({color:'#ba9a72',roughness:.98}),berryWax=new T.MeshStandardMaterial({color:'#9f5c51',roughness:.61}),sageWax=new T.MeshStandardMaterial({color:'#718572',roughness:.61});
 for(let i=0;i<4;i++){const g=new T.Group();g.position.set(-3.90+i*.48,1.21,-5.16);staticRoot.add(g);for(const dx of[-.045,.045])candle(g,dx,0,0,{height:.35+(i%2)*.04,radius:.028,color:i%2?berryWax:M.wax});box(.155,.10,.082,paper,0,.15,.018,g);tube([[0,.21,.066],[0,.18,.073],[0,.11,.072]],.003,M.cream,g)}
 const glazed=new T.MeshStandardMaterial({color:'#6a7b70',roughness:.35});
 for(let i=0;i<3;i++){const xx=2.26+i*.64;lathe([[0,0],[.16,0],[.18,.04],[.17,.30],[.13,.34],[.11,.32],[.11,.06],[0,.04]],glazed,xx,1.21,-5.16);lathe([[0,0],[.15,0],[.16,.025],[.10,.05],[0,.05]],M.oak,xx+.04,1.21,-4.95);for(let j=0;j<5;j++){const a=j*2.4,chip=mesh(new T.CylinderGeometry(.055,.055,.015,16),i===0?M.wax:i===1?berryWax:sageWax,xx+Math.sin(a)*.07,1.44+j*.009,-5.16+Math.cos(a)*.06);chip.rotation.set(.5+j*.18,0,a)}}
 lathe([[0,0],[.19,0],[.25,.04],[.27,.13],[.25,.15],[.23,.12],[.18,.035],[0,.025]],glazed,-1.68,.43,-.78);for(let i=0;i<7;i++){const o=mesh(new T.CylinderGeometry(.025,.025,.12,12),i%2?M.wax:berryWax,-1.76+(i%3)*.07,.51+Math.floor(i/3)*.025,-.80+(i%2)*.06);o.rotation.z=Math.PI/2+(i%2)*.2}
 // Window console and candle holders for the visitor's finished pair.
 const table=new T.Group();table.position.set(2.1,0,4.88);staticRoot.add(table);box(3.35,.10,.76,M.oak,0,1.15,0,table);for(const xx of[-1.45,1.45])for(const zz of[-.22,.22])lathe([[.055,0],[.07,.05],[.04,.15],[.04,.82],[.075,.96]],M.walnut,xx,.17,zz,table);box(2.95,.06,.55,M.oak,0,.40,0,table);for(const xx of[-.28,.28])lathe([[0,0],[.14,0],[.15,.025],[.10,.06],[.03,.09],[.03,.20],[.07,.23],[.07,.27],[.04,.28],[0,.28]],M.gold,xx,1.21,0,table);
 // Woven Nordic runner under the turned brass candlesticks.
 const linen=document.createElement('canvas');linen.width=1536;linen.height=288;
 const q=linen.getContext('2d');q.fillStyle='#79283a';q.fillRect(0,0,1536,288);
 q.fillStyle='#efd9a4';
 for(const y of [14,24,260,270])q.fillRect(0,y,1536,4);
 for(let i=0;i<15;i++){
  q.save();q.translate(68+i*100,144);
  for(let j=0;j<8;j++){
   q.rotate(Math.PI/4);
   q.beginPath();q.moveTo(0,6);q.lineTo(10,25);q.lineTo(0,46);q.lineTo(-10,25);q.fill();
  }
  q.restore();
  for(const side of [-1,1])for(let j=-10;j<=10;j++)q.fillRect(66+i*100+j*5,144+side*(56+Math.abs(j)*3),5,5);
 }
 q.fillStyle='#f6e5c31a';for(let i=0;i<1536;i+=4)q.fillRect(i,0,1,288);
 for(let i=0;i<288;i+=4)q.fillRect(0,i,1536,1);
 const weave=new T.CanvasTexture(linen);weave.colorSpace=T.SRGBColorSpace;weave.anisotropy=8;
 box(2.94,.008,.55,M.russet,0,1.204,0,table);
 mesh(new T.PlaneGeometry(2.94,.55),new T.MeshStandardMaterial({map:weave,roughness:1}),0,1.209,0,table).rotation.x=-Math.PI/2;
 for(const side of [-1,1]){
  for(let j=0;j<29;j++)tube([[side*1.46,1.205,(j-14)*.018],[side*(1.53+.006*Math.sin(j)),1.204,(j-14)*.018]],.003,M.cream,table);
  const cx=side*.28;
  for(const [y,r] of [[1.248,.131],[1.31,.032],[1.40,.032],[1.477,.070]])
   mesh(new T.TorusGeometry(r,.005,6,36),M.gold,cx,y,0,table).rotation.x=Math.PI/2;
  lathe([[.027,0],[.045,.015],[.049,.03],[.043,.045],[.028,.055]],M.gold,cx,1.326,0,table);
 }
 label('A LIGHT TO WELCOME WINTER','BRING YOUR FINISHED TAPERS HERE',2.7,.34,2.1,.89,4.43,Math.PI);
 // Exterior stone plinth, lantern hooks and snowy sill caps.
 for(const xx of[-4.7,-1.45]){tube([[xx,2.70,5.9],[xx,2.82,6.15],[xx,2.70,6.25]],.014,M.iron);lantern(staticRoot,xx,1.79,6.25,1,true)}
 c.batch();return{...c,windows,waxSurface:wax};
}
