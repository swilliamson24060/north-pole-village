import {interiorClassifier} from './interior-zones.js';
import * as T from './vendor/three.module.js';
import {RoundedBoxGeometry} from './vendor/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from './vendor/addons/utils/BufferGeometryUtils.js';
import {pbr,worldUV} from './materials.js';
import {createOrnament} from './ornament-forms.js?v=gilt2';
import {ORNAMENT_HOOK_X} from './ornament-layout.js?v=ornament-fixes-1';
export function buildOrnamentRoom(root,finish){
 const oak=pbr('wood','#c7ac81',2),dark=pbr('wood','#81674e',2);oak.normalScale.set(.10,.10);dark.normalScale.set(.10,.10);
 const blue=new T.MeshStandardMaterial({color:'#537a80',roughness:.80}),red=new T.MeshStandardMaterial({color:'#78464e',roughness:.78}),ivory=new T.MeshStandardMaterial({color:'#d7cdb8',roughness:.90}),plaster=new T.MeshStandardMaterial({color:'#ded7c5',roughness:.96}),roof=new T.MeshStandardMaterial({color:'#55656a',roughness:.85}),snow=new T.MeshStandardMaterial({color:'#dce6e9',roughness:.97}),gold=finish.brass.clone();gold.envMapIntensity=.30;gold.normalScale.set(.10,.10);gold.roughness=.70;
 const iron=new T.MeshStandardMaterial({color:'#36413d',metalness:.55,roughness:.6}),linen=new T.MeshStandardMaterial({color:'#9b6670',roughness:.95}),felt=new T.MeshStandardMaterial({color:'#3f6056',roughness:.99}),ceramic=new T.MeshStandardMaterial({color:'#ddcfaa',roughness:.3}),lamp=new T.MeshBasicMaterial({color:'#edd39b'});
 const staticRoot=new T.Group();root.add(staticRoot);const windows=[];
 function mesh(g,m,x,y,z,parent=staticRoot){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
 function box(w,h,d,m,x,y,z,parent=staticRoot,bevel=.015){const g=new RoundedBoxGeometry(w,h,d,1,Math.min(bevel,w/4,h/4,d/4));if(m.map)worldUV(g,2);return mesh(g,m,x,y,z,parent)}
 function tube(points,r,m,parent=staticRoot){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),Math.max(16,points.length*6),r,8,false),m,0,0,0,parent)}
 function lathe(profile,m,x,y,z,parent=staticRoot){return mesh(new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),32),m,x,y,z,parent)}
 function beam(a,b,w,d,m,parent=staticRoot){const aa=new T.Vector3(...a),bb=new T.Vector3(...b),o=box(w,aa.distanceTo(bb),d,m,...aa.clone().add(bb).multiplyScalar(.5).toArray(),parent);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),bb.sub(aa).normalize());return o}
 function label(title,sub,w,h,x,y,z,yaw=0,parent=staticRoot){const c=document.createElement('canvas');c.width=1024;c.height=256;const q=c.getContext('2d');q.fillStyle='#365757';q.fillRect(0,0,1024,256);q.strokeStyle='#c1a66c';q.lineWidth=8;q.strokeRect(12,12,1000,232);q.fillStyle='#f0dfb5';q.textAlign='center';q.font='56px Georgia';q.fillText(title,512,112);q.font='27px Georgia';q.fillText(sub,512,176);const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;const o=mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,roughness:.82}),x,y,z,parent);o.rotation.y=yaw;return o}
 function openingPath(o){const p=new T.Path(),[a,b,low,top]=o;const spring=top-(o[4]||0);p.moveTo(a,low);p.lineTo(b,low);p.lineTo(b,spring);if(o[4])p.quadraticCurveTo((a+b)/2,top+o[4],a,spring);else p.lineTo(a,top);p.lineTo(a,low);return p}
 function wall(axis,fixed,start,end,holes){
  (root.userData.solidWalls??=[]).push({axis,fixed,start,end,holes,low:0.12,high:4.2});
  
  const shape=new T.Shape();shape.moveTo(start,.12);shape.lineTo(end,.12);shape.lineTo(end,4.2);shape.lineTo(start,4.2);shape.closePath();shape.holes=holes.map(openingPath);
  const g=new T.ExtrudeGeometry(shape,{depth:.20,bevelEnabled:false,curveSegments:24}),outside=mesh(g,red,0,0,0);outside.position.set(axis==='z'?0:fixed-.10,0,axis==='z'?fixed-.10:0);if(axis==='x')outside.rotation.y=Math.PI/2;
  const interior=mesh(new T.ShapeGeometry(shape,24),new T.MeshStandardMaterial({color:plaster.color,roughness:.96,side:T.DoubleSide}),0,0,0);interior.position.set(axis==='z'?0:fixed-Math.sign(fixed)*.115,0,axis==='z'?fixed-Math.sign(fixed)*.115:0);if(axis==='x')interior.rotation.y=Math.PI/2;
  for(let u=start;u<end;u+=.62){if(holes.some(o=>u>o[0]-.1&&u<o[1]+.1&&o[2]<1.25))continue;const xx=axis==='z'?u+.30:fixed-Math.sign(fixed)*.14,zz=axis==='z'?fixed-Math.sign(fixed)*.14:-(u+.30);box(axis==='z'?.58:.045,1.12,axis==='z'?.045:.58,blue,xx,.70,zz)}
  for(const yy of [.2,1.29,4.05]){const pieces=[start,...holes.filter(o=>o[2]<yy).flatMap(o=>[o[0],o[1]]),end];for(let i=0;i<pieces.length-1;i+=2){const a=pieces[i],b=pieces[i+1],u=(a+b)/2;if(b<=a)continue;box(axis==='z'?b-a:.075,.07,axis==='z'?.075:b-a,oak,axis==='z'?u:fixed-Math.sign(fixed)*.17,yy,axis==='z'?fixed-Math.sign(fixed)*.17:-u)}}
 }
 wall('z',6,-5.75,5.75,[[-4.30,-2.40,.12,3.15],[-1.3,4.1,1.35,3.95,.65]]);
 wall('z',-6,-5.75,5.75,[[-1.6,1.6,1.7,3.85,.45]]);
 // Side-wall coordinates run opposite world Z after rotation.
 wall('x',-5.75,-6,6,[[-4.15,-1.85,1.55,3.75,.4],[1.85,4.15,1.55,3.75,.4]]);
 wall('x',5.75,-6,6,[[2.85,4.75,.12,3.15],[-3.9,-.9,1.55,3.8,.45]]);
 function archWindow(axis,fixed,c,w,low,top,rise){
  const spring=top-rise,points=[[-w/2,low],[-w/2,spring]];for(let j=0;j<=32;j++){const t=j/32;points.push([-w/2+w*t,spring+4*rise*t*(1-t)])}points.push([w/2,low]);
  const place=(u,y,offset=0)=>axis==='z'?[c+u,y,fixed+offset]:[fixed+offset,y,c-u];
  tube(points.map(([u,y])=>place(u,y,Math.sign(fixed)*.03)),.068,oak);tube(points.map(([u,y])=>place(u*.987,y+.003,-Math.sign(fixed)*.07)),.022,ivory);
  box(axis==='z'?w+.30:.34,.10,axis==='z'?.34:w+.30,oak,...place(0,low-.04));
  const shape=new T.Shape();shape.moveTo(-w/2,low);shape.lineTo(w/2,low);shape.lineTo(w/2,spring);shape.quadraticCurveTo(0,top+rise,-w/2,spring);shape.closePath();windows.push({shape,axis,fixed,c});
  const count=Math.max(2,Math.round(w/.9));for(let i=1;i<count;i++){const u=-w/2+i/count*w,y=spring+rise*(1-(u/(w/2))**2);tube([place(u,low),place(u,y)],.023,ivory)}
  tube([place(-w/2,2.18),place(w/2,2.18)],.021,ivory);
 }
 archWindow('z',6,1.4,5.4,1.35,3.95,.65);archWindow('z',-6,0,3.2,1.7,3.85,.45);for(const zz of [-3,3])archWindow('x',-5.75,zz,2.3,1.55,3.75,.4);archWindow('x',5.75,2.4,3,1.55,3.8,.45);
 // Herringbone blocks are fitted over a dark subfloor, with restrained wood relief.
 box(11.45,.10,11.9,dark,0,.08,0,staticRoot,0);
 for(let i=-15;i<16;i++)for(let j=-15;j<16;j++){
  const u=i*.42+j*.84,v=i*.42-j*.84;for(const k of [0,1]){const xx=u+(k?.63:0),zz=v+(k?-.21:0);if(Math.abs(xx)>5.45||Math.abs(zz)>5.7)continue;const b=box(k?.41:.83,.025,k?.83:.41,k?oak:dark,xx,.145,zz,staticRoot,.004)}
 }
 // Blue roof lining, exposed timber ties and a continuous snow cap.
 for(const side of [-1,1]){
  const sh=new T.Shape();sh.moveTo(0,6.3);sh.lineTo(side*6.25,4.12);sh.lineTo(side*6.25,4.02);sh.lineTo(0,6.2);sh.closePath();const roofMesh=mesh(new T.ExtrudeGeometry(sh,{depth:13,bevelEnabled:false}),roof,0,0,-6.5);
  const lg=new T.BufferGeometry().setFromPoints([new T.Vector3(0,6.19,-5.99),new T.Vector3(side*5.7,4.20,-5.99),new T.Vector3(side*5.7,4.20,5.99),new T.Vector3(0,6.19,5.99)]);lg.setIndex([0,1,2,0,2,3]);lg.computeVertexNormals();mesh(lg,new T.MeshStandardMaterial({color:'#b6b9a6',roughness:.96,side:T.DoubleSide}),0,0,0);
  // A slightly thicker snow sheet follows the roof pitch.
  const sg=new T.BufferGeometry().setFromPoints([new T.Vector3(0,6.41,-6.56),new T.Vector3(side*6.30,4.21,-6.56),new T.Vector3(side*6.30,4.21,6.56),new T.Vector3(0,6.41,6.56)]);sg.setIndex([0,1,2,0,2,3]);sg.computeVertexNormals();mesh(sg,new T.MeshStandardMaterial({color:snow.color,roughness:.97,side:T.DoubleSide}),0,0,0);
  for(const zz of [-5.5,0,5.5]){beam([0,6.12,zz],[side*5.6,4.16,zz],.13,.16,dark);box(.15,.59,.18,dark,side*5.52,3.85,zz);beam([side*5.52,3.63,zz],[side*4.75,4.15,zz],.11,.12,oak);box(.20,.07,.21,oak,side*5.52,3.57,zz)}
  for(const zz of [-6,6])beam([0,6.3,zz],[side*6.2,4.14,zz],.18,.20,oak);
 }
 for(const zz of [-5.5,0,5.5])box(11.15,.20,.18,dark,0,4.19,zz);
 for(const zz of [-6.01,6.01]){const s=new T.Shape();s.moveTo(-5.75,4.15);s.lineTo(5.75,4.15);s.lineTo(0,6.2);s.closePath();mesh(new T.ShapeGeometry(s),new T.MeshStandardMaterial({color:zz>0?red.color:ivory.color,side:T.DoubleSide,roughness:.9}),0,0,zz)}
 for(const xx of [-5.78,5.78])for(const zz of [-6.03,6.03])box(.18,4.2,.20,ivory,xx,2.16,zz);
 function doorFrame(xx,zz,yaw){const g=new T.Group();g.position.set(xx,0,zz);g.rotation.y=yaw;staticRoot.add(g);for(const u of [-.07,1.97])box(.13,3.26,.30,oak,u,1.68,0,g);box(2.17,.14,.32,oak,.95,3.27,0,g)}
 doorFrame(-4.3,6,0);doorFrame(5.75,-4.75,-Math.PI/2);
 box(2.20,.09,.85,dark,-3.35,.13,6.25);box(.85,.09,2.2,dark,6.05,.13,-3.8);
 label('GILT & GLOW','THE ORNAMENT STUDIO',4.65,.66,.30,4.34,6.14);
 // Cabinetry is kept on solid walls, clear of all windows and exits.
 function cabinet(cx,cz,w,display=false){
  box(w,.95,.80,blue,cx,.65,cz);box(w+.12,.09,.91,oak,cx,1.16,cz);
  for(let i=0;i<Math.round(w/.8);i++){const xx=cx-w/2+(i+.5)*w/Math.round(w/.8),ww=w/Math.round(w/.8)-.08;box(ww,.69,.04,blue,xx,.67,cz+.43);for(const dx of [-ww/2+.025,ww/2-.025])box(.035,.69,.025,ivory,xx+dx,.67,cz+.46);for(const yy of [.34,1.0])box(ww,.035,.025,ivory,xx,yy,cz+.46);mesh(new T.SphereGeometry(.021,12,8),gold,xx+.17,.72,cz+.49)}
  if(display){
   box(w,1.89,.09,dark,cx,2.27,cz-.27);for(const xx of [cx-w/2,cx+w/2])box(.10,1.95,.62,oak,xx,2.28,cz);
   for(const yy of [1.36,1.98,2.62,3.20])box(w+.10,.065,.67,oak,cx,yy,cz);box(w+.28,.10,.78,ivory,cx,3.28,cz);
   for(const xx of [cx-w/2+.035,cx+w/2-.035]){tube([[xx,1.98,cz+.30],[xx+.08,2.07,cz+.30],[xx,2.2,cz+.30]],.013,gold)}
  }
 }
 cabinet(-3.7,-5.48,2.7,true);cabinet(3.7,-5.48,2.7,true);
 // Finished samples have fitted metal caps and fine painted decoration.
 for(const side of [-1,1])for(let row=0;row<3;row++)for(let i=0;i<4;i++){
  const o=createOrnament({shape:['round','pear','finial'][(i+row)%3],color:['blue','cranberry','green','amber'][(i+row+(side>0?1:0))%4],pattern:['snowflake','holly','stars'][row]},finish.brass.envMap,{opaque:true});o.scale.setScalar(.53);o.position.set(side*3.7-1.00+i*.66,1.44+row*.63-o.userData.form.bottom*.53,-5.37);staticRoot.add(o);o.userData.winter.removeFromParent();
 }
 // The central decorating bench has turned legs, fitted drawers and a felt work mat.
 box(3.45,.13,1.62,oak,-.5,1.07,-.5);box(3.12,.14,1.32,blue,-.5,.88,-.5);
 for(const xx of [-1.9,.9])for(const zz of [-1.10,.10]){lathe([[.07,0],[.09,.06],[.045,.14],[.045,.62],[.08,.74],[.09,.80]],oak,xx,.16,zz);box(.16,.09,.16,dark,xx,.20,zz)}
 for(const xx of [-1.28,.28]){box(1.37,.25,.07,blue,xx,.89,.22);tube([[xx-.15,.90,.27],[xx-.15,.90,.32],[xx+.15,.90,.32],[xx+.15,.90,.27]],.009,gold)}
 box(2.80,.07,1.12,oak,-.5,.35,-.5);box(1.50,.014,1.05,felt,-.65,1.145,-.5);
 lathe([[0,0],[.21,0],[.22,.025],[.20,.07],[.15,.085],[0,.085]],dark,-.65,1.15,-.6);const cradle=mesh(new T.TorusGeometry(.115,.018,8,40),linen,-.65,1.245,-.6);cradle.rotation.x=Math.PI/2;
 // Paint pots, lids, a real hollow brush crock, palette, and open pattern book.
 const paintColors=['#a24150','#4e7b73','#c5aa67','#718f9e','#ded1b5'].map(color=>new T.MeshStandardMaterial({color,roughness:.34}));
 for(let i=0;i<5;i++){lathe([[0,0],[.053,0],[.058,.02],[.055,.12],[.047,.13],[.045,.11],[.045,.02],[0,.015]],ceramic,-1.67+i*.28,1.15,-1.03);mesh(new T.CircleGeometry(.044,24),paintColors[i],-1.67+i*.28,1.265,-1.03).rotation.x=-Math.PI/2;lathe([[0,0],[.059,0],[.06,.012],[0,.016]],gold,-1.64+i*.28,1.15,-.83)}
 lathe([[0,0],[.11,0],[.12,.03],[.115,.25],[.10,.26],[.09,.24],[.09,.03],[0,.02]],blue,.67,1.15,-.81);
 for(let i=0;i<6;i++){const a=i*2.4,top=[.67+Math.sin(a)*.11,1.69+(i%2)*.04,-.81+Math.cos(a)*.10],base=[.67,1.18,-.81];beam(base,top,.010,.010,oak);const ferrule=beam([top[0],top[1]-.07,top[2]],top,.018,.018,gold);mesh(new T.ConeGeometry(.014,.075,12),dark,top[0],top[1]+.035,top[2])}
 box(.60,.028,.40,ivory,.73,1.164,-.08);box(.64,.015,.44,red,.73,1.143,-.08);for(let i=0;i<4;i++)box(.32,.002,.006,dark,.73,1.180,-.20+i*.075);
 for(let i=0;i<5;i++){const d=mesh(new T.CylinderGeometry(.022,.024,.003,16),paintColors[i],.48+i*.11,1.184,.035)}
 // A wall bench stores ribbons and unfinished glass between the left windows.
 const care=new T.Group();care.position.set(-5.13,0,0);care.rotation.y=Math.PI/2;staticRoot.add(care);
 for(const xx of [-1.2,1.2])for(const zz of [-.3,.3])box(.10,.98,.10,oak,xx,.65,zz,care);box(2.8,.11,.85,oak,0,1.17,0,care);box(2.65,.07,.72,blue,0,.37,0,care);
 for(let i=0;i<7;i++){
  const xx=-1.02+i*.33,o=lathe([[.09,0],[.11,.01],[.11,.035],[.055,.045],[.055,.25],[.11,.265],[.11,.29],[0,.29]],i%2?linen:felt,xx,1.23,0,care);
  tube([[xx,1.35,.08],[xx+.08,1.28,.18],[xx+.10,1.24,.29]],.014,i%2?linen:felt,care);
 }
 // Shallow drawers and a supported drying rack occupy the right solid wall.
 const drying=new T.Group();drying.position.set(5.08,0,-.70);drying.rotation.y=-Math.PI/2;staticRoot.add(drying);
 box(2.4,.86,.83,blue,0,.65,0,drying);box(2.55,.09,.92,oak,0,1.13,0,drying);
 for(const xx of [-1.14,1.14]){box(.065,1.70,.065,oak,xx,2.03,-.18,drying);box(.17,.05,.30,dark,xx,1.21,-.18,drying)}
 for(const yy of [1.7,2.3,2.82])tube([[-1.14,yy,-.18],[1.14,yy,-.18]],.018,gold,drying);
 for(let i=0;i<9;i++){const o=createOrnament({shape:['pear','round','finial'][i%3],color:['pearl','blue','amber'][i%3],pattern:'stars'},finish.brass.envMap,{opaque:true});o.scale.setScalar(.45);o.position.set(-.8+(i%3)*.8,[1.7,2.3,2.82][Math.floor(i/3)]-.12-(o.userData.form.top+.139)*.45,-.16);drying.add(o);o.userData.winter.removeFromParent();tube([[o.position.x,o.position.y+(o.userData.form.top+.139)*.45,-.16],[o.position.x,[1.7,2.3,2.82][Math.floor(i/3)],-.18]],.004,gold,drying)}
 // Window display hooks are supported by the oak frame.
 tube([[-1.15,3.10,5.70],[4.0,3.10,5.70]],.025,gold);for(const xx of [-1.15,4.0])beam([xx,3.10,5.70],[xx,3.10,5.98],.025,.025,gold);
 for(const xx of ORNAMENT_HOOK_X)tube([[xx-.035,3.13,5.70],[xx,3.145,5.70],[xx+.035,3.10,5.70],[xx,3.03,5.70]],.006,gold);
 label('HANG YOUR ORNAMENT','BRING IT HERE · PRESS E',2.35,.39,1.95,1.10,5.74,Math.PI);
 // A sewn chair and tea shelf make a small resting corner.
 const chair=new T.Group();chair.position.set(-4.9,0,4.55);chair.rotation.y=Math.PI/2;staticRoot.add(chair);
 for(const xx of [-.32,.32])for(const zz of [-.31,.31])box(.07,.50,.07,oak,xx,.40,zz,chair);box(.83,.11,.80,oak,0,.66,0,chair);box(.77,.16,.73,linen,0,.78,0,chair,.06);box(.83,.62,.10,oak,0,1.11,-.36,chair);box(.73,.47,.13,linen,0,1.15,-.28,chair,.05);
 for(const xx of [-.42,.42]){box(.07,.42,.07,oak,xx,.95,.25,chair);box(.08,.07,.73,oak,xx,1.18,0,chair)}
 // Cozy caged pendant lights and exterior lanterns.
 const lightPoints=[];
 function lantern(xx,yy,zz,exterior=false){
  if(!exterior)tube([[xx,4.07,zz],[xx,yy+.44,zz]],.008,iron);else beam([xx,yy+.37,zz-.25],[xx,yy+.37,zz],.027,.027,iron);
  for(const y of [yy-.21,yy+.21])box(.30,.04,.30,gold,xx,y,zz);for(const dx of [-.13,.13])for(const dz of [-.13,.13])box(.015,.42,.015,gold,xx+dx,yy,zz+dz);box(.235,.36,.235,lamp,xx,yy,zz);mesh(new T.ConeGeometry(.23,.14,4),gold,xx,yy+.30,zz).rotation.y=Math.PI/4;lightPoints.push([xx,yy,zz,exterior?5:12,exterior?7:10]);
 }
 for(const p of [[-2.9,3.32,0],[2.8,3.32,0],[0,3.32,-4.4]])lantern(...p);for(const xx of [-4.9,-1.8])lantern(xx,2.55,6.38,true);
 // Batch by finish to keep the richly furnished studio efficient.
 root.updateMatrixWorld(true);const inverse=root.matrixWorld.clone().invert();const batches=new Map(),remove=[],inside=interiorClassifier(root,inverse);
 staticRoot.traverse(o=>{if(!o.isMesh)return;if(o.material.transparent)return;const m=o.material,interior=inside(o),key=m.uuid+interior;if(!batches.has(key))batches.set(key,{interior,m,geos:[]});const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(inverse.clone().multiply(o.matrixWorld));for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);if(!g.attributes.uv)g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2));batches.get(key).geos.push(g);remove.push(o)});
 remove.forEach(o=>o.removeFromParent());
 const shells=new T.Group(),bounds=new T.Box3();
 shells.name='Fixed scenery';
 root.add(shells);
 const room=new T.Group(),contents=new T.Box3();
 room.name='Interior furnishings';room.interiorZone=true;
 for(const{m,geos,interior}of batches.values()){const geometry=mergeGeometries(geos,false);const o=new T.Mesh(geometry,m);o.name='Studio · '+m.type;o.castShadow=o.receiveShadow=true;geometry.computeBoundingBox();
  if(interior){contents.union(o.geometry.boundingBox);room.add(o)}
  else{bounds.union(o.geometry.boundingBox);shells.add(o)}geos.forEach(g=>g.dispose())
 }
 if(!contents.isEmpty()){shells.separatedShell=true;room.staticExtent=contents.expandByScalar(.05);root.add(room)}
 if(!bounds.isEmpty())shells.staticExtent=bounds.expandByScalar(.1);
 return{windows,lightPoints,materials:{oak,dark,blue,red,ivory,gold,iron,linen,felt,ceramic},helpers:{box,tube,lathe,label,mesh},staticRoot};
}
