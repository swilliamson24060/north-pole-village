import * as T from './vendor/three.module.js';
import {frostLines,projectionArt,ICE_COLORS} from './ice-art.js?v=ice-1';
export const ICE_CRYSTAL_HOME=new T.Vector3(-4.1,1.31,1.2),ICE_CRYSTAL_SEAT=new T.Vector3(0,1.78,-2.7);
export function buildIceInstrument(root,c){const{M,mesh,box,tube,lathe,beam,combine,deep,edge}=c;const brass=M.gold,crystalMat=new T.MeshPhysicalMaterial({color:'#acd8e7',roughness:.16,metalness:.1,clearcoat:.7,iridescence:.5,iridescenceIOR:1.3,envMap:brass.envMap,envMapIntensity:.4}),ink=new T.LineBasicMaterial({color:'#eee9c8',toneMapped:false});
 // A shallow hexagonal crystal is held in a real brass tracing cradle.
 const crystal=new T.Group();root.add(crystal);crystal.name='Etched hexagonal frostlight crystal';const disk=mesh(new T.CylinderGeometry(.40,.40,.075,6),crystalMat,0,0,0,crystal);disk.rotation.y=Math.PI/6;const rim=mesh(new T.TorusGeometry(.405,.009,8,6),brass,0,.043,0,crystal);rim.rotation.x=-Math.PI/2;rim.rotation.z=0;let strokes;let etching=null,pattern='stellar',color='aurora',projections=[];const textures=new Map();
 function select(p='stellar',co='aurora'){pattern=p;color=co;crystalMat.color.set(ICE_COLORS[co].color);if(etching){etching.geometry.dispose();etching.removeFromParent()}const v=[];for(const[a,b]of frostLines(p,.34))v.push(a[0],.046,a[1],b[0],.046,b[1]);strokes=new Float32Array(v);const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));etching=new T.LineSegments(geo,ink);crystal.add(etching);if(!textures.has(p))textures.set(p,projectionArt(p).texture);for(const o of projections){o.material.map=textures.get(p);o.material.color.set(ICE_COLORS[co].color);o.material.needsUpdate=true}}
 // A recessed walnut socket with a brass lip and six indexing studs.
 const bed=new T.Group();root.add(bed);bed.position.set(-4.1,1.27,1.2);
 const outline=new T.Shape(),hole=new T.Path();
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3,x=Math.cos(a),z=Math.sin(a);
  for(const [path,r] of [[outline,.498],[hole,.428]])
   path[i?'lineTo':'moveTo'](x*r,z*r);
  mesh(new T.SphereGeometry(.013,12,8),brass,x*.465,.048,z*.465,bed);
 }
 outline.holes.push(hole);
 mesh(new T.ExtrudeGeometry(outline,{depth:.043,bevelThickness:.003,bevelSize:.003,bevelSegments:2}),M.walnut,0,.003,0,bed).rotation.x=-Math.PI/2;
 for(const r of [.435,.489])mesh(new T.TorusGeometry(r,.004,6,6),brass,0,.049,0,bed).rotation.x=-Math.PI/2;
 combine(bed);
 const stylus=new T.Group();root.add(stylus);lathe([[0,0],[.005,.01],[.009,.04],[.009,.21],[.017,.23],[.010,.25],[0,.26]],brass,0,0,0,stylus);const stylusHome=new T.Vector3(-5.0,1.320,1.43),stylusQ=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2);
 const receiver=new T.Group();receiver.position.set(0,0,-2.7);root.add(receiver);receiver.name='Brass frostlight receiver with open crystal seat';lathe([[0,.03],[.89,.03],[.91,.13],[.76,.24],[.52,.32],[.44,.44],[.40,1.13],[.54,1.22],[.54,1.30],[.38,1.37],[0,1.37]],deep,0,0,0,receiver);for(const y of[.17,.38,1.20])lathe([[.42,y],[.57,y+.035],[.57,y+.08],[.42,y+.105]],brass,0,0,0,receiver);lathe([[.19,1.34],[.27,1.40],[.29,1.49],[.26,1.56],[.20,1.56],[.18,1.42]],brass,0,0,0,receiver);
 // Three claws touch the hexagon rim, leaving the etched centre open to the light.
 for(let i=0;i<3;i++){const a=i*Math.PI*2/3+Math.PI/6;const p=(r,y)=>[Math.sin(a)*r,y,Math.cos(a)*r];tube([p(.25,1.40),p(.36,1.61),p(.38,1.74)],.024,brass,receiver);mesh(new T.SphereGeometry(.033,14,10),brass,...p(.38,1.74),receiver)}const lampMat=new T.MeshBasicMaterial({color:'#c2eee3'}),lamp=mesh(new T.SphereGeometry(.145,24,16),lampMat,0,1.55,0,receiver);const light=new T.PointLight('#b3e9d4',0,10,1.8);light.position.set(0,1.62,0);receiver.add(light);
 const wheelGroup=new T.Group();wheelGroup.position.set(1.0,1.02,0);receiver.add(wheelGroup);wheelGroup.rotation.y=Math.PI/2;const wheel=new T.Group();wheelGroup.add(wheel);const ring=mesh(new T.TorusGeometry(.34,.029,12,64),brass,0,0,0,wheel);for(let i=0;i<6;i++){const a=i*Math.PI/3;beam([0,0,0],[Math.sin(a)*.31,Math.cos(a)*.31,0],.018,.018,brass,wheel)}mesh(new T.CylinderGeometry(.075,.075,.14,24),brass,0,0,0,wheel).rotation.x=Math.PI/2;lathe([[0,0],[.033,0],[.045,.035],[.039,.12],[.028,.16],[0,.16]],M.walnut,.0,-.27,.05,wheel).rotation.x=Math.PI/2;beam([.42,1.02,0],[1.0,1.02,0],.10,.10,brass,receiver);
 const shutters=[];for(let i=0;i<6;i++){const a=i*Math.PI/3,g=new T.Group();g.position.set(Math.sin(a)*.29,1.50,Math.cos(a)*.29);g.rotation.order='YXZ';g.rotation.y=a;receiver.add(g);const petal=box(.18,.025,.35,brass,0,.0,.12,g,.035);g.userData.angle=a;shutters.push(g)}combine(receiver,[wheelGroup,...shutters]);
 // A suspended filigree snowflake unfolds over the receiver on six small hinges.
 const canopy=new T.Group();canopy.position.set(0,5.20,-2.7);root.add(canopy);const petals=[];const crownRing=mesh(new T.TorusGeometry(.27,.025,10,48),brass,0,0,0,canopy);crownRing.rotation.x=-Math.PI/2;for(let i=0;i<6;i++){const a=i*Math.PI/3,g=new T.Group();g.rotation.y=a;canopy.add(g);const hinge=new T.Group();hinge.position.z=.20;g.add(hinge);tube([[0,0,0],[0,.035,.56],[0,.015,1.22]],.018,edge,hinge);for(const s of[-1,1])for(let j=0;j<5;j++){const d=.18+j*.18;beam([0,0,d],[s*(.26-j*.028),.015,d+.26],.019,.019,edge,hinge);const b=mesh(new T.OctahedronGeometry(.10,0),crystalMat,s*(.26-j*.028),.015,d+.26,hinge);b.scale.set(.55,.33,1.45)}combine(hinge);petals.push(hinge)}const hanger=mesh(new T.CylinderGeometry(.009,.009,2.0,8),brass,0,6.20,-2.7,root);const finial=mesh(new T.OctahedronGeometry(.16),crystalMat,0,5.04,-2.7,root);finial.scale.y=1.65;
 // Each projection lies just inside the actual ellipse or on a clear wall panel.
 for(const z of[-5.9,-2.2,2.2,5.9])for(const x of[-3.3,3.3]){const mat=new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,color:ICE_COLORS.aurora.color}),v=[],uv=[],idx=[];for(let row=0;row<=2;row++)for(let col=0;col<=24;col++){const xx=x+(col/24-.5)*2.35,zz=z+(row/2-.5)*2.35,yy=4.1+3.1*Math.sqrt(1-(xx/6.3)**2)-.027;v.push(xx,yy,zz);uv.push(col/24,row/2);if(row<2&&col<24){const a=row*25+col,b=a+25;idx.push(a,b,a+1,a+1,b,b+1)}}strokes=new Float32Array(v);const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();const o=mesh(geo,mat,0,0,0,root);o.castShadow=o.receiveShadow=false;o.userData.excludeAO=true;projections.push(o)}
 const moteMat=new T.MeshBasicMaterial({color:'#d8f5ee',transparent:true,opacity:.70,depthWrite:false}),motes=new T.InstancedMesh(new T.OctahedronGeometry(.025),moteMat,96);root.add(motes);motes.frustumCulled=false;motes.visible=false;motes.userData.excludeAO=true;const dummy=new T.Object3D();let lit=false;
 function pose(step){crystal.position.copy(step>=2?ICE_CRYSTAL_SEAT:ICE_CRYSTAL_HOME);crystal.rotation.set(0,0,0);stylus.position.copy(stylusHome);stylus.quaternion.copy(stylusQ);etching.geometry.attributes.position.copyArray(strokes);etching.geometry.attributes.position.needsUpdate=true;etching.geometry.setDrawRange(0,step?Infinity:0);wheel.rotation.z=step===3?Math.PI*4:0;shutters.forEach(s=>s.rotation.x=step===3?-.85:0);petals.forEach(p=>p.rotation.x=step===3?0:-1.05);lit=step===3;show(lit?1:0)}
 function show(v){light.color.set(ICE_COLORS[color].color);light.intensity=v*6;
 crystalMat.emissive.set(ICE_COLORS[color].color);crystalMat.emissiveIntensity=v*.38;lampMat.color.set(v?ICE_COLORS[color].color:'#647b86');for(const p of projections)p.material.opacity=v*.30;canopy.visible=true}
 function trace(t,reduced){
  const u=T.MathUtils.smoothstep(t,0,3.6),attr=etching.geometry.attributes.position;
  const progress=u*attr.count/2,i=Math.min(Math.floor(progress),attr.count/2-1),k=i*6;
  const f=progress-i;
  const x=T.MathUtils.lerp(strokes[k],strokes[k+3],f),z=T.MathUtils.lerp(strokes[k+2],strokes[k+5],f);
  attr.copyArray(strokes);
  attr.setXYZ(i*2+1,x,.046,z);attr.needsUpdate=true;
  etching.geometry.setDrawRange(0,u===0?0:(i+1)*2);
  if(!reduced){
   stylus.position.set(x,.046,z).add(ICE_CRYSTAL_HOME);
   stylus.rotation.set(-.16,0,-.20);
  }
  return t>=3.6;
 }
 function fit(t,reduced){const u=T.MathUtils.smoothstep(t,0,4.3),v=reduced?(u===1?1:0):u;crystal.position.lerpVectors(ICE_CRYSTAL_HOME,ICE_CRYSTAL_SEAT,v);if(!reduced)crystal.position.y+=Math.sin(v*Math.PI)*1.20;return t>=4.3}
 function wake(t,reduced){const u=T.MathUtils.smoothstep(t,0,4.6),v=reduced?(u===1?1:0):u;wheel.rotation.z=v*Math.PI*4;shutters.forEach(s=>s.rotation.x=-v*.85);petals.forEach((p,i)=>p.rotation.x=-1.05*(1-T.MathUtils.smoothstep(v,i*.06,.65+i*.06)));show(v);return t>=4.6}
 function shimmer(t,reduced,responseAge){const active=lit&&responseAge<8&&!reduced;motes.visible=active;if(active){for(let i=0;i<96;i++){const u=((responseAge*.14+i/96)%1),a=i*2.399+responseAge*.18,r=.45+Math.sin(u*Math.PI)*1.5;dummy.position.set(Math.sin(a)*r,1.9+u*3.25,-2.7+Math.cos(a)*r);dummy.rotation.set(u*3,a,u);dummy.scale.setScalar(Math.sin(u*Math.PI)*(.55+i%3*.15));dummy.updateMatrix();motes.setMatrixAt(i,dummy.matrix)}motes.instanceMatrix.needsUpdate=true}if(lit)show(reduced?1:.96+.04*Math.sin(t*.0007))}
 select();pose(0);return{crystal,stylus,receiver,wheel,shutters,canopy,petals,projections,motes,light,select,pose,trace,fit,wake,shimmer,get etching(){return etching},get lit(){return lit}};
}
