import {surfaceTexture} from './surface-source.js';
import {dressClausHome} from './claus-study.js?v=polaris1';
import {createKitchenBustle} from './kitchen-bustle.js?v=bustle-2';
import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/addons/loaders/GLTFLoader.js';
import {authoredWreath} from './authored-props.js?v=stable-3';
import {frostGlass} from './stable-life.js?v=motion-3';
import {createPostalMetalFinish} from './postal-metal.js';
import {createDoorCloser} from './door-closer.js?v=doors-1';
import {FireShader} from './vendor/fire-shader.js';
import {createPreservesActivity} from './preserves-activity.js?v=toast1';
export function createKitchen(scene,x,z,obstacles,camera,notify=()=>{}){
 const root=new T.Group();root.position.set(x,0,z);scene.add(root);
 const loader=new GLTFLoader(),finish=createPostalMetalFinish(),doors=[],lights=[],flames=[],windowPanes=[];const assetCount=5;let loaded=0;
 const metal=finish.brass.clone();metal.envMapIntensity=.45;metal.roughness=.55;
 function obstacle(xx,zz,w,d){const o={x:x+xx,z:z+zz,w:w/2,d:d/2};obstacles.push(o);return o}
 // Wall segments follow the actual front, passage and pantry openings.
 for(const b of [[6.7,-2.45,1.2,5.92],[-5.72,5.84,2.30,1.09],[-5.75,-5.76,1.48,1.12],[-5.725,6.5,2.55,.22],[2.475,6.5,10.05,.22],[-7,-1.925,.22,9.15],[-7,5.525,.22,1.95],[-1.825,-6.5,10.35,.22],[6.375,-6.5,2.25,.22],[.5,-8.5,.22,4],[7.5,-8.5,.22,4],[4,-10.5,7,.22],[-10,2.15,6,.14],[-10,5.05,6,.14],[-.45,-1.6,4.5,2.0],[-3.65,-5.75,2.17,1.09],[.7,-5.75,4.72,1.19],[-6.2,.5,1.22,3.45],[-6.05,-2.6,1.75,2.5],[-5.02,-3.2,.64,.65],[2.8,-2.1,.66,.66],[2.8,-.85,.66,.66],[3.4,3.7,2.98,1.7],[2.5,2,.74,.8],[4.3,2,.74,.8],[1.2,3.7,.8,.74],[5.6,3.7,.8,.74],[3.4,5.82,4.4,.9],[4,-9.7,6.1,.66],[-4.85,8,.13,.13],[-2.15,8,.13,.13]])obstacle(...b);
 // The family wing is a solid navigation boundary, including every window and door.
 obstacle(12,-.5,9,14);
 obstacle(12.25,6.8,5,.48);
 const study=dressClausHome(root,finish);
 function load(name){return loader.loadAsync(`./models/kitchen/${name}.glb?v=bustle-2`).then(g=>{
  g.scene.traverse(o=>{if(!o.isMesh)return;o.castShadow=o.receiveShadow=true;for(const m of(Array.isArray(o.material)?o.material:[o.material])){
   if(m.map)m.map.anisotropy=8;
   if(m.name==='Kitchen honey oak'||m.name==='Kitchen dark walnut'){m.color.multiplyScalar(1.5);m.normalScale?.set(.12,.12)}
   if(m.name==='Kitchen blue cabinetry'||m.name==='Kitchen cranberry door'){m.roughnessMap=null;m.roughness=.84;m.normalScale?.set(.1,.1)}
   if(m.name==='Kitchen honey pine floor'){m.color.setRGB(2.6,2.2,1.75);m.normalScale?.set(.08,.08);m.roughness=.91}
   if(m.name==='Kitchen sage weatherboards')m.normalScale?.set(.09,.09);
   if(m.name==='Kitchen rubbed brass'||m.name==='Kitchen brushed copper'||m.name==='Bustle brushed steel mixing bowl'){m.envMap=finish.brass.envMap;m.envMapIntensity=.30;m.roughness=.5}
   if(m.name==='Kitchen lamp glass'){m.emissive.set('#edba70');m.emissiveIntensity=.25;m.transparent=true;m.opacity=.40;m.depthWrite=false;m.roughness=.40}
   if(name==='furniture'&&m.name==='Kitchen glazed crockery'){
    const geo=o.geometry,points=geo.attributes.position,colors=new T.Float32BufferAttribute(new Float32Array(points.count*3).fill(1),3);
    const glaze=[[1.9,1.22,.84],[.88,.95,1],[1.7,.4,.27],[1.4,1.12,.8],[.42,.79,.85]];
    for(let i=0;i<points.count;i++){
     const x=points.getX(i),y=points.getY(i),z=points.getZ(i);
     if(x< -1.56&&x> -3.65&&Math.abs(z+.1)<.27&&y>.44){
      const col=Math.round((x+3.4)/.4),row=y>1?1:0;
      colors.setXYZ(i,...glaze[(col+row*2+5)%5]);
     }
    }
    geo.setAttribute('color',colors);m.vertexColors=true;m.roughness=.35;m.needsUpdate=true;
   }
   if(m.name==='Bustle cream glaze'){m.roughness=.32;m.envMap=finish.brass.envMap;m.envMapIntensity=.28}
   if(m.name==='Bustle warm aged oak'){m.color.setRGB(1.8,1.6,1.35);m.normalScale?.set(.12,.12)}
   if(m.name==='Bustle pantry clear glass'){m.transparent=true;m.opacity=.17;m.roughness=.22;m.depthWrite=false;o.castShadow=false;o.userData.excludeAO=true}
   if(m.name==='Bustle botanical fir sprays'){m.transparent=false;m.alphaTest=.55;m.side=T.DoubleSide;o.castShadow=false;o.userData.excludeAO=true}
   if(m.name==='Bustle warm fairy lights'){m.emissive.set('#edbd72');m.emissiveIntensity=1.2}
   if(m.name==='Claus gallery clear glass'){m.transparent=true;m.opacity=.16;m.depthWrite=false;m.roughness=.26;o.castShadow=false;o.userData.excludeAO=true}
  }});root.add(g.scene);loaded++;document.documentElement.dataset.kitchen=loaded===assetCount?'ready':'loading';return g.scene;
 }).catch(e=>{document.documentElement.dataset.kitchen='failed';console.error(`The Claus home could not load ${name}.`,e);return null})}
 const architecture=load('architecture'),furniture=load('furniture'),family=load('family'),bustleModel=load('bustle');
 const doorAsset=loader.loadAsync('./models/kitchen/door.glb?v=bustle-2').then(g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;for(const m of(Array.isArray(o.material)?o.material:[o.material])){if(m.normalMap)m.normalScale.set(.10,.10);if(m.name==='Kitchen cranberry door'){m.roughnessMap=null;m.roughness=.84}if(m.name==='Kitchen rubbed brass'){m.envMap=finish.brass.envMap;m.envMapIntensity=.30}}}});loaded++;document.documentElement.dataset.kitchen=loaded===assetCount?'ready':'loading';return g.scene}).catch(e=>{console.error('The Claus home doors could not load.',e);return null});
 // Keep this outside the permanent room batches and shadow cache.
 let openingShell=clausExterior(scene,x,z);
 architecture.then(model=>{
  if(model)openingShell();
  openingShell=null;
 });
 function door(xx,zz,yaw,openYaw,key){const pivot=new T.Group();pivot.position.set(xx,0,zz);pivot.rotation.y=yaw;root.add(pivot);const collision=obstacle(xx,zz,.15,.15),closer=createDoorCloser({x:x+xx+Math.cos(yaw)*.95,z:z+zz-Math.sin(yaw)*.95,yaw,width:1.9,swing:key==='kitchenPantryDoor'?1.45:1.9});const d={pivot,xx,zz,yaw,openYaw,key,open:false,angle:yaw,collision,closer};doors.push(d);doorAsset.then(m=>m&&pivot.add(m.clone(true)));return d}
 const front=door(-4.45,6.5,0,-Math.PI*.54,'kitchenFrontDoor'),passage=door(-7,2.65,-Math.PI/2,0,'kitchenPassageDoor'),pantry=door(3.35,-6.5,0,-Math.PI/2,'kitchenPantryDoor');authoredWreath(front.pivot,.95,2.24,.16,.33);
 function lockedDoor(xx,zz,yaw){const pivot=new T.Group();pivot.position.set(xx,0,zz);pivot.rotation.y=yaw;root.add(pivot);doorAsset.then(m=>m&&pivot.add(m.clone(true)));return pivot}
 lockedDoor(7.5,1.75,-Math.PI/2);lockedDoor(7.5,6.5,0);lockedDoor(11.55,-1.5,0);
 function plaque(text,sub,xx,yy,zz,yaw=0){const c=document.createElement('canvas');c.width=768;c.height=192;const q=c.getContext('2d');q.fillStyle='#485e49';q.fillRect(0,0,768,192);q.strokeStyle='#c7b27d';q.lineWidth=6;q.strokeRect(8,8,752,176);q.fillStyle='#f1e4bf';q.textAlign='center';q.font='38px Georgia';q.fillText(text,384,85);q.font='26px Georgia';q.fillText(sub,384,140);const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;const o=new T.Mesh(new T.PlaneGeometry(1.65,.41),new T.MeshStandardMaterial({map,roughness:.8}));o.position.set(xx,yy,zz);o.rotation.y=yaw;root.add(o)}
 plaque('FAMILY QUARTERS','PRIVATE · THANK YOU',7.34,2.13,2.7,-Math.PI/2);plaque('SANTA’S HOME & STUDY','PRIVATE RESIDENCE',8.45,.84,6.66);plaque('TO THE WORKSHOP','FAMILY PASSAGE',-6.83,2.13,3.6,Math.PI/2);
 const frost=frostGlass();function window(xx,yy,zz,w,h,yaw=0,privatePane=false){const material=new T.MeshPhysicalMaterial({map:frost,color:'#dae5d7',roughness:privatePane ? .62 : .30,transparent:true,opacity:privatePane ? .42 : .23,emissive:'#b49b6c',emissiveIntensity:.07,side:T.DoubleSide,depthWrite:false});const p=new T.Mesh(new T.PlaneGeometry(w,h),material);p.position.set(xx,yy,zz);p.rotation.y=yaw;p.userData.excludeAO=true;root.add(p);windowPanes.push({material,x:x+xx,z:z+zz})}
 window(2.05,2.1,6.5,7.68,1.88);window(0,2.35,-6.5,3.58,1.58);window(-7,2.2,.2,2.78,1.68,Math.PI/2);window(4.1,2.25,-10.5,2.58,1.18);window(12.25,2.05,6.5,5.08,1.88,0,true);window(12.4,2.08,-7.5,4.78,1.83,0,true);window(16.5,2.1,-4.35,3.08,1.78,-Math.PI/2,true);window(16.5,2.1,5.15,1.28,1.78,-Math.PI/2,true);
 function light(xx,yy,zz,power,range){const l=new T.PointLight('#ffe1b6',power,range,1.9);l.position.set(xx,yy,zz);root.add(l);lights.push(l)}
 for(const a of [[-1.6,3.35,1,10,10],[1.2,3.35,-3.1,12,10],[3.4,3.35,3.7,10,10],[-5.4,3.35,-3,8,9],[.2,4.4,-.2,9,12],[6.05,2.45,-3.1,2.5,5.5],[-.2,2.8,-4.9,3.6,6],[-6.0,.9,-3.1,1,4],[4,2.6,-8.4,10,7],[-10,2.8,3.6,7,7],[8.45,2.55,7.72,5,5],[15.91,1.85,5.12,1.8,2.8],[13,2.7,2.6,8,8],[12.5,2.5,-4.5,3,7],[15.4,1.0,2.6,3,6]])light(...a);
 function fire(xx,yy,zz,sx,sy,sz){const uniforms=T.UniformsUtils.clone(FireShader.uniforms);uniforms.fireTex.value=surfaceTexture('./models/fireplace/fire-profile.png');uniforms.color.value=new T.Color('#ffe1a2');uniforms.invModelMatrix.value=new T.Matrix4();uniforms.scale.value=new T.Vector3(sx,sy,sz);uniforms.seed.value=9.2;uniforms.noiseScale.value=new T.Vector4(1.1,2.5,1.1,.6);uniforms.magnitude.value=.82;const fragment=FireShader.fragmentShader.replace('col.a = col.r;','col.rgb *= vec3(0.55, 0.24, 0.055); col.a = clamp(col.r * 0.85, 0.0, 0.9);');const mesh=new T.Mesh(new T.BoxGeometry(1,1,1),new T.ShaderMaterial({defines:{...FireShader.defines,ITERATIONS:'28'},uniforms,vertexShader:FireShader.vertexShader,fragmentShader:fragment,transparent:true,depthWrite:false,toneMapped:false}));mesh.position.set(xx,yy,zz);mesh.scale.set(sx,sy,sz);mesh.userData.excludeAO=true;root.add(mesh);flames.push({mesh,uniforms})}
 fire(-5.85,.91,-3.1,.72,.42,.65);fire(15.7,.85,2.6,.72,1.05,1.75);
 const activity=createPreservesActivity(root,camera,{x,z,metal,notify,roomScale:1});
 const bustle=createKitchenBustle(root,{x,z});bustleModel.then(m=>bustle.attach(m));
 const near=(p,xx,zz,r)=>Math.hypot(p.x-x-xx,p.z-z-zz)<r;
 const byStudy=p=>p.x>x+16.5&&Math.abs(p.z-z-5.15)<1.22&&near(p,16.5,5.15,2.65);
 const nearPrivate=p=>near(p,7.5,2.7,2.25)||near(p,8.45,6.65,2.35);
 const privacy=()=>({message:'The Claus family’s living quarters are private. Please enjoy the kitchen and the rest of the village.',discover:'Santa’s Home & Study'});
 const taps=[{xx:-6.2,zz:.05,spot:[-5.0,.5],open:false},{xx:1.10,zz:-1.66,spot:[1.8,.12],open:false}];
 for(const tap of taps){const m=new T.MeshPhysicalMaterial({color:'#c4e1dc',transparent:true,opacity:.32,roughness:.12,depthWrite:false});tap.stream=new T.Mesh(new T.CylinderGeometry(.009,.012,.55,12),m);tap.stream.position.set(tap.xx,1.325,tap.zz);tap.stream.visible=false;tap.stream.userData.excludeAO=true;root.add(tap.stream)}
 const doorNear=p=>near(p,-3.5,6.65,2.1)?front:near(p,-7,3.6,2.05)?passage:near(p,4.3,-6.5,1.9)?pantry:null;
 return{root,x,z,windowPanes,exteriorReady:Promise.all([architecture,doorAsset]),ready:Promise.all([architecture,furniture,family,doorAsset,bustleModel]),
  inside:p=>(p.x-x>-6.85&&p.x-x<7.35&&p.z-z>-6.35&&p.z-z<6.35)||(p.x-x>.65&&p.x-x<7.35&&p.z-z>-10.35&&p.z-z< -6.35)||(p.x-x>-13&&p.x-x< -6.85&&p.z-z>2.2&&p.z-z<5.0),
  atEntrance:p=>p.x-x>-6&&p.x-x<7.5&&p.z-z>6.3&&p.z-z<19,
  containsFootprint:(xx,zz,margin=0)=>xx-x>-14-margin&&xx-x<18+margin&&zz-z>-12-margin&&zz-z<10+margin,
  underRoof:(xx,zz)=>{const a=xx-x,b=zz-z;return(a>-7.5&&a<17&&b>-8&&b<7)||(a>0&&a<8&&b>-11&&b< -6)||(a>-13.5&&a< -6.7&&b>1.9&&b<5.3)},
  setAudioEnabled(v){activity.setAudioEnabled(v)},renderOverlay(r){activity.renderOverlay(r)},
  prompt(p){if(loaded<assetCount)return null;if(byStudy(p))return study.prompt();if(nearPrivate(p))return 'E · Claus family quarters · Private';const d=doorNear(p);if(d)return `E · ${d.open?'Close':'Open'} ${d===front?'the garden door':d===passage?'the workshop passage door':'the walk-in pantry door'}`;const tap=taps.find(t=>near(p,...t.spot,.75));if(tap)return `E · ${tap.open?'Turn off':'Turn on'} the ${tap===taps[0]?'main':'prep'} sink tap`;return bustle.prompt(p)||activity.prompt(p)},
  interact(p){if(loaded<assetCount)return null;if(byStudy(p))return study.interact();if(nearPrivate(p))return privacy();const d=doorNear(p);if(d){d.closer.reset();d.open=!d.open;return{message:d===pantry?'Winter stores and family ingredients, ready for the kitchen.':d===passage?'The covered passage leads straight to Santa’s workshop.':'The garden door opens onto the snowy family courtyard.'}}const tap=taps.find(t=>near(p,...t.spot,.75));if(tap){tap.open=!tap.open;tap.stream.visible=tap.open;return{message:tap.open?'Fresh water runs into the porcelain basin.':'The tap closes.'}}return bustle.interact(p)||activity.interact(p)},
  update(dt,t,p){activity.update(dt,t,p);bustle.update(dt,t,p);const close=Math.hypot(p.x-x,p.z-z)<55;for(const l of lights)l.visible=close;for(const f of flames){f.mesh.visible=close;if(close){f.mesh.updateWorldMatrix(true,false);f.uniforms.time.value=t*.0008;f.uniforms.invModelMatrix.value.copy(f.mesh.matrixWorld).invert();f.uniforms.scale.value.copy(f.mesh.scale)}}for(const d of doors){d.open=d.closer.update(dt,p,d.open);d.angle=T.MathUtils.damp(d.angle,d.open?d.openYaw:d.yaw,7,dt);d.pivot.rotation.y=d.angle;const co=Math.cos(d.angle),si=Math.sin(d.angle);d.collision.x=x+d.xx+co*.95;d.collision.z=z+d.zz-si*.95;d.collision.w=(Math.abs(co)*1.9+Math.abs(si)*.14)/2;d.collision.d=(Math.abs(si)*1.9+Math.abs(co)*.14)/2;document.documentElement.dataset[d.key]=d.open?'open':'closed'}document.documentElement.dataset.clausFamilyAccess='private';document.documentElement.dataset.kitchenWater=taps.map(t=>t.open?'on':'off').join(',')}
 };
}

// First-paint silhouette of the kitchen, pantry, covered passage and private
// wing. One untextured draw, no fetch, no frame hooks or persistent resources.
function clausExterior(scene,x,z){
 const cube=new T.BoxGeometry(),positions=[],colors=[],indices=[];
 const point=new T.Vector3(),paint=new T.Color();
 const sage=0x37483a,cream=0x928c77,snow=0xbfcfe1,oak=0x352c25;
 function box(cx,cy,cz,w,h,d,color,angle=0){
  const a=cube.attributes.position,n=cube.attributes.normal;
  const c=Math.cos(angle),s=Math.sin(angle);
  const base=positions.length/3;
  for(const index of cube.index.array)indices.push(base+index);
  paint.setHex(color);
  for(let i=0;i<a.count;i++){
   point.fromBufferAttribute(a,i);
   const u=w*point.x,v=h*point.y;
   positions.push(cx+c*u-s*v,cy+s*u+c*v,cz+point.z*d);
   const shade=.64+.32*(s*n.getX(i)+c*n.getY(i))+.13*n.getZ(i);
   colors.push(paint.r*shade,paint.g*shade,paint.b*shade);
  }
 }
 function wing(left,right,back,front,eave,peak,overhang=.45){
  const mid=(left+right)/2,depth=front-back,center=(back+front)/2;
  const half=mid-left+overhang,rise=peak-eave;
  box(mid,eave/2,center,right-left,eave,depth,sage);
  box(mid,.45,center,right-left+.05,.9,depth+.05,cream);
  for(const side of [-1,1]){
   const angle=-side*Math.atan2(rise,half);
   const roofX=mid+side*half/2,roofY=eave+rise/2;
   box(roofX,roofY,center,Math.hypot(half,rise),.24,depth+2*overhang,oak,angle);
   box(roofX,roofY+.25,center,Math.hypot(half,rise)+.04,.34,depth+2*overhang,snow,angle);
  }
  for(const end of [front,back]){
   const base=positions.length/3;
   positions.push(left,eave,end,right,eave,end,mid,peak,end);
   paint.setHex(sage).multiplyScalar(end===front ? .77 : .51);
   for(let i=0;i<3;i++)colors.push(paint.r,paint.g,paint.b);
   if(end===front)indices.push(base,base+1,base+2);
   else indices.push(base,base+2,base+1);
  }
 }
 wing(-7,7.5,-6.5,6.5,4.45,6.38);
 wing(7.5,16.5,-7.5,6.5,3.65,5.35);
 wing(.5,7.5,-10.5,-6.5,3.18,4);
 box(-10,1.55,3.6,6,3.1,2.9,sage);
 box(-10,3.19,3.6,6,.18,3.25,snow);
 for(const [cx,w] of [[2.05,7.68],[12.25,5.08]]){
  box(cx,2.1,6.52,w,1.88,.03,0x4b483e);
  for(let i=0;i<=6;i++)box(cx+w*(i/6-.5),2.1,6.56,.075,2,.09,cream);
  for(const y of [1.16,2.1,3.04])box(cx,y,6.58,w+.25,.09,.13,cream);
 }
 for(const cx of [-3.5,8.45]){
  box(cx,1.5,6.54,2.1,3,.06,cream);
  box(cx,1.43,6.58,1.9,2.86,.04,0x782f40);
 }
 for(const side of [-1,1]){
  box(-3.5+side*1.45,1.65,8.16,.13,3.3,.13,cream);
  box(-3.5+side*.8,3.81,7.47,1.76,.16,1.9,snow,-side*.375);
  box(-3.5+side*.8,3.65,7.47,1.74,.16,1.9,oak,-side*.375);
 }
 cube.dispose();
 const geo=new T.BufferGeometry();
 geo.setIndex(indices);
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 const shell=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true}));
 shell.position.set(x,0,z);
 scene.add(shell);
 return ()=>{shell.removeFromParent();geo.dispose();shell.material.dispose()};
}
