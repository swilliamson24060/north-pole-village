import {surfaceTexture} from './surface-source.js';
import * as T from './vendor/three.module.js';
import {mergeGeometries} from './vendor/addons/utils/BufferGeometryUtils.js';

export {frostGlass} from './winter-surfaces.js';

export function furnishStable(root,{oak,iron,brass,ivory,green,red,mesh,box,tube}){
 const decoration=new T.Group();root.add(decoration);
 const paper=new T.MeshStandardMaterial({color:'#d2c4a4',roughness:1});
 const firMap=surfaceTexture('./models/fireplace/fir-spray.png');firMap.colorSpace=T.SRGBColorSpace;
 const fir=new T.MeshStandardMaterial({map:firMap,color:'#9fae8b',alphaTest:.55,side:T.DoubleSide,roughness:1});
 // Evergreen ropes follow the walls above the windows, away from the lanterns.
 for(const side of [-1,1])for(let i=0;i<86;i++){
  const z=-8.5+i/85*17,y=4.32+.12*Math.cos(z*1.6);const leaf=mesh(new T.PlaneGeometry(.43,.28),fir,side*6.66,y,z,decoration);leaf.rotation.y=side>0?-Math.PI/2:Math.PI/2;leaf.rotation.z=Math.sin(i*1.7)*.4;leaf.castShadow=false;
  if(i%16===0){const berry=mesh(new T.SphereGeometry(.043,12,8),red,side*6.53,y-.07,z,decoration);berry.castShadow=false}
 }
 stockPantry(decoration,mesh,brass,oak);
 // One shared painted surface for both faces of every hanging sign.
 const panel=document.createElement('canvas');panel.width=1024;panel.height=1536;
 const q=panel.getContext('2d');
 const paint=(i,fed)=>{
  q.save();q.translate(i%2*512,Math.floor(i/2)*384);
  const dye=q.createLinearGradient(0,0,0,192);
  dye.addColorStop(0,i<4?'#983845':'#226556');
  dye.addColorStop(1,i<4?'#501525':'#112f31');
  q.fillStyle=dye;q.fillRect(0,0,512,384);
  for(let y=0;y<192;y+=4){q.fillStyle='rgba(255,205,120,.055)';q.fillRect(0,y,512,2)}
  q.strokeStyle='#efc779';q.lineWidth=5;
  q.beginPath();q.roundRect(10,10,492,172,25);q.stroke();
  q.fillStyle='#ffeac0';q.textAlign='center';q.font='bold 72px Georgia';
  q.fillText(names[i],292,117,358);
  q.fillStyle=fed?'#ffdc75':'#301e20';
  if(fed){q.shadowColor='#ffad33';q.shadowBlur=26}
  q.beginPath();q.moveTo(72,132);q.bezierCurveTo(-10,72,53,44,72,76);
  q.bezierCurveTo(91,44,154,72,72,132);q.fill();q.stroke();
  q.restore();
 };
 const paintMap=new T.CanvasTexture(panel);paintMap.colorSpace=T.SRGBColorSpace;paintMap.anisotropy=8;
 const enamel=new T.MeshStandardMaterial({map:paintMap,emissiveMap:paintMap,emissive:0xffffff,emissiveIntensity:.45,roughness:.63});
 const stamps=[],fedTeam=new Set();
 decoration.markFed=index=>{
  if(fedTeam.has(index))return false;
  fedTeam.add(index);stamps[index]();paint(index,true);paintMap.needsUpdate=true;
  return fedTeam.size===stamps.length;
 };
 // Each stall has a different, legible card on its own gatepost.
 const names=['Dasher','Dancer','Prancer','Vixen','Comet','Cupid','Donner','Blitzen'];
 const notes=['Loves an apple slice','A gentle brush, please','Always first for a walk','Save a carrot for later','Out in the snowy paddock','Loves a warm blanket','A fine day for a stroll','Ready for sleigh practice'];
 for(let i=0;i<8;i++){
  const side=i<4?-1:1,z=[5,1.2,-2.6,-6.4][i%4]+1.77;
  paint(i,false);
  box(.12,1.94,.12,oak,side*1.99,2.495,z,decoration);
  box(1.48,.085,.095,oak,side*1.37,3.37,z,decoration);
  box(.16,.06,.16,brass,side*1.99,3.47,z,decoration);
  for(const x of [1,1.68])box(.035,.19,.035,brass,side*x,3.245,z,decoration);
  box(1.12,.45,.09,oak,side*1.34,2.94,z,decoration);
  for(const face of [-1,1]){
   const geo=new T.PlaneGeometry(1.065,.40),uv=geo.attributes.uv;
   for(let k=0;k<uv.count;k++)uv.setXY(k,(i%2+uv.getX(k))/2,1-(Math.floor(i/2)*2+1-uv.getY(k))/8);
   mesh(geo,enamel,side*1.34,2.94,z+face*.047,decoration).rotation.y=face<0?Math.PI:0;
  }
  const c=document.createElement('canvas');c.width=384;c.height=448;const g=c.getContext('2d');g.fillStyle='#d6c6a3';g.fillRect(0,0,384,448);g.strokeStyle='#777b64';g.lineWidth=3;g.strokeRect(17,17,350,414);g.fillStyle='#364c40';g.textAlign='center';g.font='bold 45px Georgia';g.fillText(names[i],192,83);g.font='16px Georgia';g.fillText('THE SLEIGH TEAM',192,117);g.strokeStyle='#9d9071';g.beginPath();g.moveTo(40,143);g.lineTo(344,143);g.stroke();g.textAlign='left';g.font='26px Georgia';g.fillText('✓  Fresh water',42,197);g.fillText('✓  Winter feed',42,246);g.fillText('✓  Brushed today',42,295);g.textAlign='center';g.font='italic 17px Georgia';g.fillText(notes[i],192,396,310);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  box(.046,.56,.49,oak,side*1.93,1.96,z,decoration);
  box(.012,.076,.13,brass,side*1.894,2.20,z,decoration);
  const center=z-1.77;
  for(const y of [.28,.96]){
   const hinge=center-side*1.43;
   box(.04,.083,.68,iron,side*1.902,y,hinge,decoration);
   for(const offset of [-.23,0,.23])mesh(new T.SphereGeometry(.024,10,6),brass,side*1.881,y,hinge+offset,decoration);
  }
  for(const offset of [-1,1]){
   box(.042,.73,.055,oak,side*1.921,.62,center+offset*1.03,decoration);
   const star=mesh(new T.OctahedronGeometry(.10),brass,side*1.921,.73,center+offset*.82,decoration);
   star.scale.set(.36,1.4,.75);
  }
  for(const y of [.24,1])box(.035,.036,2.08,oak,side*1.92,y,center,decoration);
  g.textAlign='left';g.font='bold 26px Georgia';g.fillStyle='#884032';g.fillText('○  Evening carrot',42,342);
  stamps.push(()=>{
   g.fillStyle='#265440';g.fillRect(34,307,316,46);
   g.fillStyle='#fff2cd';g.fillText('✓  Carrot enjoyed',42,340);map.needsUpdate=true;
  });
  const card=mesh(new T.PlaneGeometry(.43,.50),new T.MeshStandardMaterial({map,roughness:1}),side*1.905,1.96,z,decoration);card.rotation.y=side<0?Math.PI/2:-Math.PI/2;

 }
 // A daily care board gives the entry a focal point and a human presence.
 const c=document.createElement('canvas');c.width=1024;c.height=700;const g=c.getContext('2d');g.fillStyle='#233d34';g.fillRect(0,0,1024,700);g.strokeStyle='#b39c6f';g.lineWidth=5;g.strokeRect(20,20,984,660);g.textAlign='center';g.fillStyle='#e1d7bc';g.font='italic 60px Georgia';g.fillText('A little care, every day',512,110);g.font='25px Georgia';g.fillText('FROM THE STABLE KEEPER’S NOTEBOOK',512,164);g.textAlign='left';g.font='34px Georgia';for(const [i,line]of ['Morning · fresh water & winter oats','Midday · brushing & paddock walks','Evening · clean bedding & a carrot'].entries())g.fillText(line,70,272+i*82);g.font='italic 30px Georgia';g.fillText('Eight friends. One very special night.',70,596);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;box(2.8,1.98,.10,oak,4.9,4.91,8.82,decoration);const board=mesh(new T.PlaneGeometry(2.63,1.80),new T.MeshStandardMaterial({map,roughness:1}),4.9,4.91,8.75,decoration);board.rotation.y=Math.PI;
 // A few cards, folded notes and a brass clock break up the large entry wall.
 const clock=new T.Group();clock.position.set(-3.15,4.45,8.68);clock.rotation.y=Math.PI;decoration.add(clock);
 mesh(new T.CylinderGeometry(.32,.32,.09,48),oak,0,0,0,clock).rotation.x=Math.PI/2;
 mesh(new T.CircleGeometry(.275,48),paper,0,0,.055,clock);
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const tick=box(.012,.038,.008,iron,Math.sin(a)*.235,Math.cos(a)*.235,.064,clock);tick.rotation.z=-a}
 tube([[0,0,.07],[-.095,.04,.07]],.011,iron,clock);tube([[0,0,.075],[.05,.16,.075]],.008,iron,clock);
 // Fine hoof marks and swept straw sit mostly along the edges of the stone aisle.
 const tracks=[];const trackMat=new T.MeshStandardMaterial({color:'#65543e',transparent:true,opacity:.19,roughness:1,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
 for(let i=0;i<42;i++){
  const z=-7.8+i*.37,x=Math.sin(i*1.9)*.56;for(const toe of [-1,1]){const s=new T.Shape();s.absellipse(0,0,.025,.055,0,Math.PI*2,false,0);const geo=new T.ShapeGeometry(s,12);geo.rotateX(-Math.PI/2);geo.rotateY(Math.sin(i*2.7)*.35);geo.translate(x+toe*.034,.153,z);tracks.push(geo)}
 }
 const trackGeo=mergeGeometries(tracks,false);mesh(trackGeo,trackMat,0,0,0,decoration).castShadow=false;tracks.forEach(x=>x.dispose());
 const straw=new T.MeshStandardMaterial({color:'#b4a06b',roughness:1});const strawGeos=[];
 for(let i=0;i<220;i++){
  const side=i%2?-1:1,z=-8.3+(i*1.618%1)*16.6,x=side*(1.55+(i*.731%1)*.20),length=.04+(i*.39%1)*.12;const geo=new T.PlaneGeometry(.005,length);geo.rotateX(-Math.PI/2);geo.rotateY(i*2.23);geo.translate(x,.155,z);strawGeos.push(geo);
 }
 mesh(mergeGeometries(strawGeos,false),straw,0,0,0,decoration).castShadow=false;strawGeos.forEach(x=>x.dispose());
 // Merge repeated foliage and framing, retaining the individual printed cards.
 const batches=new Map();for(const o of [...decoration.children]){if(!o.isMesh||o.material.transparent)continue;o.updateMatrix();const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();geo.applyMatrix4(o.matrix);if(!batches.has(o.material))batches.set(o.material,[]);batches.get(o.material).push(geo);decoration.remove(o)}
 for(const [m,geos]of batches){const geo=mergeGeometries(geos,false);if(geo)mesh(geo,m,0,0,0,decoration);geos.forEach(g=>g.dispose())}
 return decoration;
}

// The care model is batched by material, with separate local origins.
const jars=[[3.96,'OATS',.45],[4.67,'HERBS',.36],[5.38,'LINSEED',.42],[5.97,'SALT',.30]];
const sacks=[[6.48,7.32,.73],[6.55,8.16,.88],[-4.8,8.45,.70]];
export function fitSupplies(o){
 const canvas=o.material.name==='Feed sack woven canvas';
 if(!canvas&&!['Warm linen labels','Ink and stitching'].includes(o.material.name))return;
 o.updateWorldMatrix(true,false);
 const inverse=o.matrixWorld.clone().invert(),v=new T.Vector3(),p=o.geometry.attributes.position;
 for(let i=0;i<p.count;i++){
  v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);
  if(canvas){
   for(const [x,z,h] of sacks){
    const dx=v.x-x,dz=v.z-z,t=(v.y-.11)/h;
    if(t<.69||Math.hypot(dx,dz)>.34)continue;
    if(v.y>=.099+h&&Math.hypot(dx,dz)>.21)v.z=z+dz*.74;
    else{
     const blend=T.MathUtils.smoothstep(t,.69,.97);
     const scale=T.MathUtils.lerp(1,.244/Math.hypot(dx,dz/.74),blend);
     v.x=x+dx*scale;v.z=z+dz*scale;
     v.y=Math.min(v.y,.11+h+.003);
    }
   }
  }else if(v.y>2.2&&v.y<2.47&&Math.abs(v.z-8.24)<.02&&v.x>3.77&&v.x<6.14){
   // Recess the old flat tags under the glaze.
   v.z+=.14;
  }else continue;
  v.applyMatrix4(inverse);p.setXYZ(i,v.x,v.y,v.z);
 }
 p.needsUpdate=true;
 if(canvas)o.geometry.computeVertexNormals();
}
function stockPantry(group,mesh,brass,oak){
 const oats=new T.MeshStandardMaterial({color:0xc49a60,roughness:1});
 for(const [x,z,h] of sacks)mesh(new T.SphereGeometry(1,24,10),oats,x,h+.036,z,group).scale.set(.24,.042,.176);
 for(const [x,label,h] of jars){
  const c=document.createElement('canvas');c.width=512;c.height=256;
  const g=c.getContext('2d');g.fillStyle='#f6e6be';g.fillRect(0,0,512,256);
  g.strokeStyle='#853932';g.lineWidth=8;g.strokeRect(12,12,488,232);
  g.lineWidth=3;g.strokeRect(24,24,464,208);
  g.fillStyle='#293d32';g.textAlign='center';g.font='bold 91px Georgia';g.fillText(label,256,162,416);
  for(const y of [56,200])g.fillRect(238,y-4,36,8);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  mesh(new T.CylinderGeometry(.193,.193,h*.33,32,1,true,Math.PI-.66,1.32),new T.MeshStandardMaterial({map}),x,2.17+h*.45,8.43,group);
  mesh(new T.TorusGeometry(.184,.007,6,32),brass,x,2.185+h,8.43,group).rotation.x=Math.PI/2;
  mesh(new T.SphereGeometry(.045,16,10),oak,x,2.222+h,8.43,group).scale.y=.8;
 }
}
