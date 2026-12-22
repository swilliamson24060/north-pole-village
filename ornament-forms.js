import * as T from './vendor/three.module.js';
import {mergeGeometries} from './vendor/addons/utils/BufferGeometryUtils.js';
export const GLASS_COLORS=[['cranberry','Cranberry','#9f4153'],['blue','Winter blue','#69a4bc'],['green','Evergreen','#4c806b'],['amber','Honey amber','#c29958'],['plum','Sugar plum','#956b98'],['pearl','Pearl','#d9d7c4']];
export const PATTERNS=[['snowflake','Golden snowflakes'],['holly','Holly and berries'],['stars','A sky of stars']];
export const FORMS={round:{label:'Round bauble',bottom:-.25,top:.25},pear:{label:'Pear drop',bottom:-.32,top:.32},finial:{label:'Long finial',bottom:-.44,top:.40}};
const shapes=new Map(),decorationMaps=new Map(),sampleMaterials=new Map(),samplePaints=new Map(),goldMaterials=new Map();
let fittedCap=null,winterTemplate=null;
function geometry(shape){
 if(!shapes.has(shape)){
  if(shape==='round')shapes.set(shape,new T.SphereGeometry(.25,48,32));
  else{const p=shape==='pear'?[[0,-.32],[.08,-.30],[.18,-.23],[.25,-.1],[.25,.02],[.20,.16],[.09,.26],[.035,.32]]:[[0,-.44],[.05,-.40],[.10,-.33],[.115,-.24],[.09,-.15],[.18,-.08],[.23,.03],[.23,.14],[.15,.25],[.055,.35],[.035,.40]];shapes.set(shape,new T.LatheGeometry(p.map(v=>new T.Vector2(...v)),48).rotateY(-Math.PI/2))}
 }
 return shapes.get(shape);
}
function star(q,x,y,r){q.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.43:r;q.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}q.closePath();q.fill()}
export function decorationTexture(pattern,initials=''){
 const key=pattern;if(!initials&&decorationMaps.has(key))return decorationMaps.get(key);
 const c=document.createElement('canvas');c.width=1024;c.height=512;const q=c.getContext('2d');q.strokeStyle='#d8bc75';q.fillStyle='#ddc78f';q.lineWidth=4;q.lineCap='round';
 for(const y of [80,92,420,432]){q.beginPath();q.moveTo(0,y);q.lineTo(1024,y);q.stroke()}
 for(let i=0;i<8;i++){
  const x=64+i*128,y=256+(i%2?22:-22);
  if(pattern==='snowflake'){
   for(let a=0;a<6;a++){
    const t=a*Math.PI/3;q.beginPath();q.moveTo(x,y);q.lineTo(x+Math.cos(t)*49,y+Math.sin(t)*49);q.stroke();
    for(const r of [24,38])for(const side of [-1,1]){const xx=x+Math.cos(t)*r,yy=y+Math.sin(t)*r;q.beginPath();q.moveTo(xx,yy);q.lineTo(xx+Math.cos(t+side*2.2)*13,yy+Math.sin(t+side*2.2)*13);q.stroke()}
   }
  }else if(pattern==='stars'){
   star(q,x,y,37);for(const dx of [-45,45]){q.beginPath();q.arc(x+dx,y+35,4,0,Math.PI*2);q.fill()}
  }else{
   for(const side of [-1,1]){q.save();q.translate(x,y);q.rotate(side*.65);q.beginPath();q.moveTo(0,0);q.bezierCurveTo(side*14,-8,side*32,-23,side*40,-53);q.lineTo(side*27,-45);q.lineTo(side*22,-57);q.lineTo(side*16,-39);q.lineTo(side*5,-41);q.bezierCurveTo(side*7,-19,side*3,-10,0,0);q.fillStyle='#708c69';q.fill();q.stroke();q.restore()}
   q.fillStyle='#b55955';for(const[dx,dy]of[[-9,1],[9,1],[0,15]]){q.beginPath();q.arc(x+dx,y+dy,9,0,Math.PI*2);q.fill();q.stroke()}q.fillStyle='#ddc78f';
  }
 }
 if(initials){
  q.fillStyle='#fcf0cc';q.strokeStyle='#b58940';q.lineWidth=5;
  q.beginPath();q.ellipse(256,351,69,39,0,0,Math.PI*2);q.fill();q.stroke();
  q.fillStyle='#623528';q.font='bold 43px Georgia';q.textAlign='center';q.fillText(initials,256,366,103);
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;if(!initials)decorationMaps.set(key,map);else map.userData.ornamentOwned=true;return map;
}
function batchWinter(){
 const winter=new T.Group();
 const snow=new T.MeshStandardMaterial({color:'#e4e6df',roughness:.94}),pine=new T.MeshStandardMaterial({color:'#416456',roughness:.9}),plaster=new T.MeshStandardMaterial({color:'#dfd4b4',roughness:.9}),roof=new T.MeshStandardMaterial({color:'#755052',roughness:.8}),warm=new T.MeshBasicMaterial({color:'#f2cf82'});
 const base=new T.Mesh(new T.SphereGeometry(.17,24,12),snow);base.scale.y=.26;base.position.y=-.155;winter.add(base);
 for(const[xx,zz,s]of[[0,.025,1],[-.105,-.05,.54],[.095,-.065,.52]]){
  const home=new T.Group();home.position.set(xx,-.087-(1-s)*.088,zz);home.rotation.y=-xx*2.2;home.scale.setScalar(s);winter.add(home);
  const box=new T.Mesh(new T.BoxGeometry(.105,.100,.09),plaster);home.add(box);
  const cap=new T.Mesh(new T.ConeGeometry(.095,.065,4),roof);cap.rotation.y=Math.PI/4;cap.position.y=.080;home.add(cap);const snowcap=new T.Mesh(new T.ConeGeometry(.096,.060,4),snow);snowcap.rotation.y=Math.PI/4;snowcap.position.y=.086;home.add(snowcap);
  function detail(w,h,d,m,x,y,z){
   const item=new T.Mesh(new T.BoxGeometry(w,h,d),m);
   item.position.set(x,y,z);home.add(item);
  }
  detail(.017,.049,.018,roof,.029,.086,-.016);
  detail(.022,.007,.023,snow,.029,.111,-.016);
  for(const dx of [-.030,.030]){
   detail(.022,.027,.003,warm,dx,.012,.046);
   detail(.002,.029,.002,roof,dx,.012,.048);
   detail(.023,.002,.002,roof,dx,.012,.048);
   detail(.027,.004,.008,snow,dx,-.003,.048);
  }
  detail(.020,.042,.004,roof,0,-.006,.047);
  detail(.011,.011,.002,warm,0,.006,.050);
 }
 for(const xx of [-.11,.11]){
  for(let i=0;i<3;i++){
   const r=.037-.008*i,y=-.116+i*.029;
   for(const [mat,offset,scale] of [[pine,0,1],[snow,.009,.84]]){
    const tree=new T.Mesh(new T.ConeGeometry(r*scale,.059,12),mat);
    tree.position.set(xx,y+offset,.052);winter.add(tree);
   }
  }
 }
 winter.updateMatrixWorld(true);const batches=new Map();winter.traverse(o=>{if(!o.isMesh)return;const m=o.material;if(!batches.has(m))batches.set(m,[]);const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);batches.get(m).push(g)});
 const result=new T.Group();for(const[m,geos]of batches){const mesh=new T.Mesh(mergeGeometries(geos,false),m);result.add(mesh);geos.forEach(g=>g.dispose())}winter.traverse(o=>o.geometry?.dispose());return result;
}
function capGeometry(){
 if(fittedCap)return fittedCap;
 const pieces=[],add=(g,x,y,z,sy=1)=>{g.scale(1,sy,1);g.translate(x,y,z);pieces.push(g.index?g.toNonIndexed():g);if(g.index)g.dispose()};
 add(new T.CylinderGeometry(.049,.063,.055,24,1,true),0,.022,0);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;add(new T.SphereGeometry(.009,8,6),Math.sin(a)*.056,.002,Math.cos(a)*.056,1.9)}add(new T.CylinderGeometry(.05,.05,.012,24),0,.053,0);add(new T.TorusGeometry(.038,.005,6,32),0,.101,0);
 fittedCap=mergeGeometries(pieces,false);pieces.forEach(g=>g.dispose());return fittedCap;
}
function winterShape(winter,shape){winter.scale.setScalar(shape==='pear'?.9:shape==='finial'?.60:1);winter.position.y=shape==='pear'?-.035:shape==='finial'?.10:0}
export function updateOrnament(g,config){
 const shape=FORMS[config.shape]?config.shape:'round',data=g.userData,old=data.config||{},next={...config,shape};data.glass.color.set(GLASS_COLORS.find(v=>v[0]===config.color)?.[2]||GLASS_COLORS[0][2]);
 if(old.shape!==shape){data.body.geometry=geometry(shape);data.overlay.geometry=geometry(shape);data.cap.position.y=FORMS[shape].top;data.form=FORMS[shape];winterShape(data.winter,shape)}
 if(old.pattern!==next.pattern||old.initials!==next.initials){const oldMap=data.paint.map;data.paint.map=decorationTexture(next.pattern||'snowflake',next.initials||'');if(oldMap?.userData.ornamentOwned)oldMap.dispose()}
 data.config=next;return g;
}
export function createOrnament(config,env,{opaque=false,miniature=false}={}){
 const shape=FORMS[config.shape]?config.shape:'round',color=GLASS_COLORS.find(v=>v[0]===config.color)?.[2]||GLASS_COLORS[0][2],g=new T.Group();
 let glass=opaque?sampleMaterials.get(color):null;if(!glass){glass=new T.MeshPhysicalMaterial({color,metalness:opaque?.42:.08,roughness:opaque?.25:.15,transparent:!opaque,opacity:opaque?1:.38,envMap:env,envMapIntensity:opaque?.45:.24,clearcoat:.6,clearcoatRoughness:.18,depthWrite:opaque,side:T.FrontSide});if(opaque)sampleMaterials.set(color,glass)}
 const body=new T.Mesh(geometry(shape),glass);body.castShadow=opaque;body.receiveShadow=true;g.add(body);
 const paintKey=config.pattern||'snowflake';let paint=opaque?samplePaints.get(paintKey):null;if(!paint){paint=new T.MeshStandardMaterial({map:decorationTexture(paintKey,config.initials||''),transparent:!opaque,alphaTest:.10,roughness:.42,metalness:.46,envMap:env,envMapIntensity:.18,depthWrite:opaque,side:T.FrontSide});if(opaque)samplePaints.set(paintKey,paint)}
 const overlay=new T.Mesh(geometry(shape),paint);overlay.scale.setScalar(1.007);overlay.userData.excludeAO=!opaque;g.add(overlay);
 let gold=goldMaterials.get(env);if(!gold){gold=new T.MeshStandardMaterial({color:'#bba16b',metalness:.80,roughness:.40,envMap:env,envMapIntensity:.45});goldMaterials.set(env,gold)}
 const cap=new T.Mesh(capGeometry(),gold);cap.position.y=FORMS[shape].top;g.add(cap);
 const winter=new T.Group(),flakes=[];g.add(winter);winter.visible=miniature;let snowPoints=null;
 if(miniature){winterTemplate??=batchWinter();winter.add(winterTemplate.clone(true));const positions=new Float32Array(14*3),geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(positions,3));snowPoints=new T.Points(geo,new T.PointsMaterial({color:'#e4e6df',size:.006,transparent:true,opacity:.9,depthWrite:false}));winter.add(snowPoints);for(let i=0;i<14;i++)flakes.push(new T.Object3D())}
 winterShape(winter,shape);g.userData={config:{...config,shape},glass,paint,cap,winter,flakes,snowPoints,form:FORMS[shape],body,overlay,opaque};return g;
}
export function disposeOrnament(g){
 g.removeFromParent();const d=g.userData;if(!d.opaque){d.glass.dispose();if(d.paint.map?.userData.ornamentOwned)d.paint.map.dispose();d.paint.dispose()}if(d.snowPoints){d.snowPoints.geometry.dispose();d.snowPoints.material.dispose()}
}
export function animateMiniature(g,t,reduced=false){const d=g.userData;if(!d.winter.visible||!d.snowPoints)return;const p=d.snowPoints.geometry.attributes.position;d.flakes.forEach((f,i)=>{const a=((reduced?0:t*.00008)+i/14)%1,r=.14*Math.sqrt((i%5+1)/6);f.position.set(Math.sin(i*2.4)*r,.11-a*.24,Math.cos(i*2.4)*r);p.setXYZ(i,f.position.x,f.position.y,f.position.z)});p.needsUpdate=true}
