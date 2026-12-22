import {surfaceTexture} from './surface-source.js';
import {farmGuide} from './farm-guide.js?v=crest1';
import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/addons/loaders/GLTFLoader.js';
import {RoundedBoxGeometry} from './vendor/addons/geometries/RoundedBoxGeometry.js';
import {authoredWreath} from './authored-props.js?v=stable-3';
import {pbr} from './materials.js';

export const treeFarmFootprint=(x,z)=>(xx,zz)=>Math.abs(xx-x)<14.3&&zz-z>-15&&zz-z<18.5;
export function createTreeFarm(scene,x,z,obstacles,notify=()=>{}){
 const root=new T.Group();root.position.set(x,0,z);scene.add(root);
 const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const detailBatches=[],trunkColliders=[],shadowState={version:0};let nextDetailUpdate=0;
 const dummy=new T.Object3D();
 const loader=new GLTFLoader(),lights=[],stages=[new T.Group(),new T.Group(),new T.Group()],supplies=[];
 const ornamentRoot=new T.Group();ornamentRoot.position.set(-5.3,0,6.3);root.add(ornamentRoot);stages.forEach(s=>ornamentRoot.add(s));
 let level=0,busyUntil=0,lightsOn=true,lanternsOn=true,stageStarted=-Infinity,readyState=false;
 try{level=Math.floor(T.MathUtils.clamp(Number(localStorage.getItem('north-pole-farm-decoration'))||0,0,3))}catch{}
 const brass=new T.MeshStandardMaterial({color:'#bda56c',roughness:.43,metalness:.55});
 const red=new T.MeshStandardMaterial({color:'#973c43',roughness:.28,metalness:.18});
 const wood=pbr('wood','#e5c68e',1),twine=new T.MeshStandardMaterial({color:'#a3926d',roughness:1});
 wood.color.setRGB(1.75,1.50,1.10);wood.normalScale.set(.12,.12);
 const firTexture=surfaceTexture('./models/fireplace/fir-spray.png');firTexture.colorSpace=T.SRGBColorSpace;firTexture.anisotropy=8;
 const sprays=new T.MeshStandardMaterial({map:firTexture,color:'#b8c5ab',alphaTest:.58,side:T.DoubleSide,roughness:.98,emissive:'#304632',emissiveIntensity:.12});
 const spruceSprays=new T.MeshStandardMaterial({map:firTexture,color:'#9bbac5',alphaTest:.52,side:T.DoubleSide,roughness:.97,emissive:'#2c4248',emissiveIntensity:.12});
 const pineTexture=new T.TextureLoader().load('./models/tree-farm/scots-pine-spray.png');pineTexture.colorSpace=T.SRGBColorSpace;pineTexture.anisotropy=8;
 const pineSprays=new T.MeshStandardMaterial({map:pineTexture,color:'#c0c7aa',alphaTest:.52,side:T.DoubleSide,roughness:.97,emissive:'#30432b',emissiveIntensity:.12});
 const amber=new T.MeshStandardMaterial({color:'#e6af49',emissive:'#ffb739',roughness:.32,metalness:.28});
 const bulbs=new T.MeshBasicMaterial({color:'#ffe2a1'});
 function obstacle(xx,zz,w,d){obstacles.push({x:x+xx,z:z+zz,w:w/2,d:d/2})}
 const speciesNames={balsam:'Balsam fir',spruce:'Blue spruce',pine:'Scots pine'};
 let guide,growingTrees=[];
 const placements=[...[[-10.2,9],[-9.5,11.5],[10.8,0],[10.8,-2]].map(([xx,zz],i)=>({x:xx,z:zz,y:.54,species:['balsam','pine','spruce','balsam'][i],height:1.0+i*.10,width:.58+i*.05,yaw:i})),{x:8.85,z:11.5,y:.76,species:'pine',height:2.10,width:1.15,yaw:1.4,tilt:-.28},{x:9.20,z:12.05,y:.76,species:'balsam',height:1.90,width:1.0,yaw:-.7,tilt:.25},{x:6.55,z:9.20,y:1.47,species:'balsam',height:.9,width:.52,yaw:.5}];

 for(const b of [[-12.6,.5,.2,28.2],[12.6,.5,.2,28.2],[-7.9,14.5,9.5,.2],[7.9,14.5,9.5,.2],[-7.9,-13.5,9.5,.2],[7.9,-13.5,9.5,.2],[-2.45,15.1,.25,.25],[2.45,15.1,.25,.25],[7,4.2,6.6,.20],[10.2,7,.20,5.8],[3.8,8.4,.20,3.1],[8,9.25,4,.85],[-5.3,11.1,3.7,1],[9,11.7,1.4,2.1],[-3.14,-12.6,.2,.2]])obstacle(...b);
 // The farm uses the village's continuous snow surface, without lane overlays or tracks.
 function light(xx,yy,zz,power,range){const l=new T.PointLight('#ffe2b0',power,range,1.9);l.position.set(xx,yy,zz);l.userData.power=power;lights.push(l);root.add(l);return l}
 // Three soft pools of light cover the gate, hut and celebration tree.
 light(0,2.7,15.0,8,10);light(7,2.6,8.1,18,10);
 const celebrationLight=light(-5.3,2.5,7.5,1.6,8);
 const litGlass=new Set();
 function refine(model){model.traverse(o=>{if(!o.isMesh)return;o.castShadow=o.receiveShadow=true;const convert=m=>{
  if(m.map)m.map.anisotropy=8;
  if(m.name.includes('furrowed bark')){m.normalScale?.set(.18,.18)}
  if(m.name==='Farm honey oak'||m.name==='Farm aged cedar') {m.color.multiplyScalar(1.65);m.normalScale?.set(.12,.12)}
  if(m.name==='Farm sage painted boards'||m.name==='Farm cranberry painted trim'){m.roughnessMap=null;m.roughness=.82;m.normalScale?.set(.12,.12)}
  if(m.name==='Farm needle photograph sprays'){o.userData.excludeAO=true;return sprays}
  if(m.name==='Blue spruce needle sprays'){o.userData.excludeAO=true;return spruceSprays}
  if(m.name==='Scots pine needle sprays'){o.userData.excludeAO=true;return pineSprays}
  if(m.name.includes('needle')||m.name.includes('snow'))m.side=T.DoubleSide;
  if(m.name.includes('needle')){o.userData.needleDetail=true;o.userData.excludeAO=true;o.castShadow=false;o.receiveShadow=false;}
  if(m.name==='Farm warm lantern glass'){const a=new T.MeshBasicMaterial({color:'#e9cc96'});litGlass.add(a);return a}
  return m;
 };o.material=Array.isArray(o.material)?o.material.map(convert):convert(o.material)});return model}
 function starGeometry(r,depth=.016){const s=new T.Shape();for(let i=0;i<10;i++){const a=i/10*Math.PI*2,rr=r*(i%2?.46:1);i?s.lineTo(Math.sin(a)*rr,Math.cos(a)*rr):s.moveTo(Math.sin(a)*rr,Math.cos(a)*rr)}s.closePath();return new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.003,bevelThickness:.002})}
 const woodStar=starGeometry(.088),topStar=starGeometry(.23,.045),ballGeometry=new T.SphereGeometry(.067,24,16),capGeometry=new T.CylinderGeometry(.017,.020,.019,12),threadGeometry=new T.CylinderGeometry(.003,.003,1,6);
 function hanging(parent,tip,type,i){const g=new T.Group();g.position.fromArray(tip);parent.add(g);const thread=new T.Mesh(threadGeometry,twine);thread.scale.y=.17;thread.position.y=-.085;g.add(thread);
  const body=new T.Mesh(type==='star'?woodStar:ballGeometry,type==='star'?wood:red);body.position.y=-.21;body.rotation.y=i*1.91;body.castShadow=true;g.add(body);
  if(type==='bauble'){const cap=new T.Mesh(capGeometry,brass);cap.position.y=-.143;g.add(cap)}
  g.userData.scale=1;return g;
 }
 function suppliesForBench(){
  for(let type=0;type<2;type++)for(let i=0;i<7;i++){
   const g=new T.Group();g.position.set(type===0?-6.45:-5.3,1.105,11.08);const o=new T.Mesh(type===0?woodStar:ballGeometry,type===0?wood:red);o.position.set((i%3-1)*.17,type===0?Math.floor(i/3)*.016:.04+Math.floor(i/3)*.045,(Math.floor(i/3)-1)*.13);if(!type)o.rotation.x=-Math.PI/2;o.rotation.z=i*.8;g.add(o);g.userData.type=type;supplies.push(g);root.add(g);
  }
  // Warm-light reel, coiled rather than loose in the snow.
  const coil=new T.Group();coil.position.set(-4.15,1.11,11.08);root.add(coil);
  for(let j=0;j<4;j++){const torus=new T.Mesh(new T.TorusGeometry(.15,.004,5,48),twine);torus.rotation.x=Math.PI/2;torus.position.y=j*.009;coil.add(torus)}coil.userData.type=2;supplies.push(coil);
 }
 suppliesForBench();
 const assetJSON=name=>fetch(`./models/tree-farm/${name}.json?v=varieties-3`).then(r=>{if(!r.ok)throw Error(`Missing farm ${name}`);return r.json()});
 const ready=Promise.all([loader.loadAsync('./models/tree-farm/farm.glb?v=varieties-3'),loader.loadAsync('./models/tree-farm/fir.glb?v=varieties-3'),loader.loadAsync('./models/tree-farm/blue-spruce.glb?v=varieties-3'),loader.loadAsync('./models/tree-farm/scots-pine.glb?v=varieties-3'),assetJSON('branch-tips'),assetJSON('species-dimensions'),assetJSON('planting-plan')]).then(([farm,balsam,spruce,pine,tips,dimensions,plan])=>{
  // The post and lantern are split across material batches in the farm asset.
  // Move all their vertices together, in farm coordinates, before attaching it.
  farm.scene.updateMatrixWorld(true);
  const v=new T.Vector3();
  farm.scene.traverse(o=>{
   if(!o.isMesh)return;
   const attr=o.geometry.attributes.position,inv=o.matrixWorld.clone().invert();
   let moved=false;
   for(let i=0;i<attr.count;i++){
    v.fromBufferAttribute(attr,i).applyMatrix4(o.matrixWorld);
    if(Math.abs(v.x)>.25||Math.abs(v.z+12.6)>.25)continue;
    v.x-=3.14;v.applyMatrix4(inv);attr.setXYZ(i,v.x,v.y,v.z);moved=true;
   }
   if(moved){attr.needsUpdate=true;o.geometry.computeBoundingBox();o.geometry.computeBoundingSphere()}
  });
  root.add(refine(farm.scene));const masters={balsam:refine(balsam.scene),spruce:refine(spruce.scene),pine:refine(pine.scene)},master=masters.balsam;
  guide=farmGuide(root,plan,wood,brass,sprays);growingTrees=plan;placements.unshift(...plan);
  trunkColliders.push(...plan.map(p=>({x:x+p.x,z:z+p.z,radius:.30+.15*p.width/(2*dimensions[p.species].radius)})),{x:x-5.3,z:z+6.3,radius:.44});
  for(const [species,model]of Object.entries(masters)){
   const trees=placements.filter(p=>p.species===species),size=dimensions[species];model.updateMatrixWorld(true);
   model.traverse(o=>{if(!o.isMesh)return;const inst=new T.InstancedMesh(o.geometry,o.material,trees.length);inst.castShadow=o.castShadow;inst.receiveShadow=o.receiveShadow;inst.userData.excludeAO=o.userData.excludeAO;const instances=[];
    trees.forEach((p,i)=>{dummy.position.set(p.x,p.y,p.z);dummy.rotation.set(0,p.yaw,p.tilt||0);const radial=p.width/(2*size.radius);dummy.scale.set(radial,p.height/size.height,radial*(p.depthRatio||1));dummy.updateMatrix();const matrix=new T.Matrix4().multiplyMatrices(dummy.matrix,o.matrixWorld),color=new T.Color(i%2?'#dfe4d8':'#ffffff');inst.setMatrixAt(i,matrix);inst.setColorAt(i,color);instances.push({matrix,color,x:x+p.x,z:z+p.z,near:false})});inst.instanceMatrix.needsUpdate=true;inst.userData.staticFarmTrees=!o.userData.needleDetail;root.add(inst);if(o.userData.needleDetail)detailBatches.push({inst,instances});
   });
  }
  document.documentElement.dataset.farmSpecies=Object.keys(masters).join(',');
  document.documentElement.dataset.farmTrees=JSON.stringify(plan.map(({species,height,width,x,z})=>({species,height,width,x,z})));
  const feature=master.clone(true);feature.position.set(-5.3,0,6.3);root.add(feature);
  const usable=tips.filter(p=>p[1]>.85&&p[1]<3.55);
  for(let i=0;i<15;i++)hanging(stages[0],usable[(i*17+9)%usable.length],'star',i);
  for(let i=0;i<22;i++)hanging(stages[1],usable[((i+15)*17+9)%usable.length],'bauble',i);
  const cablePoints=[];for(let i=0;i<=280;i++){const y=.75+i/280*3.3,a=i/280*Math.PI*2*5,rr=1.49*(1-y/4.6)**.87+.026;cablePoints.push(new T.Vector3(Math.sin(a)*rr,y,Math.cos(a)*rr))}
  const cable=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(cablePoints),280,.004,5,false),twine);stages[2].add(cable);
  const bulbGeo=new T.SphereGeometry(.021,10,8),bulbMesh=new T.InstancedMesh(bulbGeo,bulbs,90);
  for(let i=0;i<90;i++){const p=cablePoints[Math.floor(i/90*280)];dummy.position.copy(p);dummy.rotation.set(0,0,0);dummy.scale.set(1,1.4,1);dummy.updateMatrix();bulbMesh.setMatrixAt(i,dummy.matrix)}stages[2].add(bulbMesh);
  const crown=new T.Group();crown.position.set(0,4.53,-.02);stages[2].add(crown);
  const topper=new T.Mesh(topStar,brass);topper.castShadow=true;crown.add(topper);
  const inset=starGeometry(.196,.01);
  for(const z of [-.013,.048]){
   const face=new T.Mesh(inset,amber);face.position.z=z;crown.add(face);
  }
  const socket=new T.Mesh(new T.CylinderGeometry(.018,.037,.21,16),brass);
  socket.position.set(0,-.184,.022);crown.add(socket);
  authoredWreath(root,7,3.91,9.89,.38).userData.ready.then(()=>shadowState.version++);
  const flatWreath=authoredWreath(root,-6.0,.42,11.09,.27);flatWreath.rotation.x=-Math.PI/2;
  // Fresh fir cuttings lie over the right end of the bench.
  for(let i=0;i<9;i++){const o=new T.Mesh(new T.PlaneGeometry(.47,.31),sprays);o.position.set(-4.12+(i%3)*.07,1.13+(i%3)*.007,10.96+Math.floor(i/3)*.09);o.rotation.set(-Math.PI/2,0,i*.59);o.userData.excludeAO=true;root.add(o)}
  readyState=true;shadowState.version++;document.documentElement.dataset.treeFarm='ready';document.documentElement.dataset.farmGround='continuous-snow';report();
 }).catch(e=>{document.documentElement.dataset.treeFarm='failed';console.error('The Christmas Tree Farm could not load.',e)});
 document.documentElement.dataset.treeFarm='loading';
 function report(){document.documentElement.dataset.farmDecoration=['bare','stars','baubles','lit'][level];document.documentElement.dataset.farmLanterns=lanternsOn?'on':'off';document.documentElement.dataset.farmTreeLights=lightsOn&&level===3?'on':'off'}report();
 function local(p){return {x:p.x-x,z:p.z-z}}
 const near=(p,xx,zz,r)=>{const q=local(p);return Math.hypot(q.x-xx,q.z-zz)<r};
 function nearBench(p){const q=local(p);return q.z>11.55&&Math.hypot(q.x+5.3,q.z-11.1)<2.6}
 function nearTag(p){const q=local(p);return growingTrees.find(t=>Math.hypot(q.x-(t.x+.90),q.z-(t.z+1.25))<1.40)}
 const nearSwitch=p=>near(p,4.5,9.9,2.0),nearFeature=p=>near(p,-5.3,6.3,2.7);
 // A fitted, reachable switch is mounted on the sales hut's front post.
 const switchPlate=new T.Mesh(new RoundedBoxGeometry(.15,.23,.032,2,.008),brass);switchPlate.position.set(4.15,1.32,9.93);root.add(switchPlate);
 const lever=new T.Mesh(new T.CylinderGeometry(.009,.011,.105,12),ironMaterial());lever.position.set(4.15,1.32,9.98);lever.rotation.x=-.4;root.add(lever);
 function ironMaterial(){return new T.MeshStandardMaterial({color:'#36483e',roughness:.5,metalness:.5})}
 return{root,ready,x,z,trunkColliders,
  // Hidden needle batches otherwise first upload as the player enters a row.
  travelDetails(){return detailBatches.map(({inst})=>inst)},
  prepareArrival(){nextDetailUpdate=0},
  get shadowVersion(){return shadowState.version},
  get shadowsAnimating(){return performance.now()<busyUntil+150},
  contains:p=>{const q=local(p);return Math.abs(q.x)<13.2&&q.z>-14.5&&q.z<17.8},
  containsFootprint:treeFarmFootprint(x,z),
  underRoof(xx,zz){const qx=xx-x,qz=zz-z;return qx>3.5&&qx<10.6&&qz>3.5&&qz<10.5},
  prompt(p){
   if(!readyState)return null;
   if(nearBench(p))return performance.now()<busyUntil?'A little Christmas magic is taking shape…':['E · Hang the wooden stars','E · Add the cranberry baubles','E · Finish with warm lights','E · Decorate the tree again'][level];
   if(nearSwitch(p))return `E · ${lanternsOn?'Dim':'Light'} the farm lanterns`;
   if(nearFeature(p))return level===3?`E · ${lightsOn?'Dim':'Light'} your decorated fir`:'The celebration fir · Visit the decorating bench';
   if(near(p,8.0,6.87,1.76))return "E · Check your evergreen field notes";
   const tag=nearTag(p);if(tag)return `E · Read the ${speciesNames[tag.species]} tag`;
   return null;
  },
  interact(p){
   if(!readyState)return null;
   if(nearBench(p)){
    if(performance.now()<busyUntil)return {message:'Let the last decorations settle into their branches.'};
    if(level===3){level=0;shadowState.version++;lightsOn=true;stageStarted=-Infinity;try{localStorage.removeItem('north-pole-farm-decoration')}catch{}report();return{message:'The decorations are back in their trays. A fresh little Christmas awaits.'}}
    level++;shadowState.version++;stageStarted=performance.now();busyUntil=stageStarted+1700;try{localStorage.setItem('north-pole-farm-decoration',String(level))}catch{}report();
    return {message:['','Wooden stars settle onto the fir’s real boughs.','Cranberry baubles nestle among the wooden stars.','Your fir glows with warm lights. A little Christmas, made by you.'][level],...(level===3?{discover:'Christmas Tree Farm'}:{})};
   }
   if(nearSwitch(p)){lanternsOn=!lanternsOn;report();return {message:lanternsOn?'The farm lanterns glow warmly again.':'The farm lanterns dim beneath the stars.'}}
   if(nearFeature(p)){if(level===3){lightsOn=!lightsOn;report();return{message:lightsOn?'Your decorated fir shines again.':'The little fir rests in the moonlight.'}}return{message:'A little balsam fir, grown for seven winters. The bench has decorations waiting for its boughs.'}}
   if(near(p,8.0,6.87,1.76))return {message:guide.summary()};
   const tag=nearTag(p);if(tag)return {message:guide.read(tag)};
   return null;
  },
  update(dt,t,p){
   const age=(t-stageStarted)/1000;
   if(t>=nextDetailUpdate){nextDetailUpdate=t+200;
    for(const {inst,instances}of detailBatches){let changed=!inst.userData.initialized;
     for(const item of instances){
      const inside=(p.x-item.x)**2+(p.z-item.z)**2<(item.near?100:64);
      if(item.near!==inside){item.near=inside;changed=true}
     }
     if(!changed)continue;
     inst.userData.initialized=true;
     let count=0;for(const item of instances){if(item.near){inst.setMatrixAt(count,item.matrix);inst.setColorAt(count,item.color);count++}}
     inst.count=count;inst.visible=count>0;if(count){inst.instanceMatrix.needsUpdate=true;inst.instanceColor.needsUpdate=true;inst.computeBoundingSphere()}
    }
   }

   stages.forEach((group,i)=>{group.visible=level>i;group.children.forEach((o,j)=>{const value=i===level-1?(reducedMotion?(age>=j*.027?1:.001):T.MathUtils.smoothstep(age-j*.027,0,.55)):1;o.scale.setScalar(Math.max(.001,value))})});
   supplies.forEach(o=>o.visible=level<=o.userData.type);
   const nearby=Math.hypot(p.x-x,p.z-z)<70;
   for(const l of lights){l.visible=nearby;if(l!==celebrationLight)l.intensity=T.MathUtils.damp(l.intensity,lanternsOn?l.userData.power:0,5,dt)}
   for(const m of litGlass)m.color.set('#e9cc96').multiplyScalar(lanternsOn?1:.12);
   const treeAmount=level===3&&lightsOn?T.MathUtils.smoothstep(age,0,1):0;amber.emissiveIntensity=treeAmount*2.1;bulbs.color.set('#ffe2a1').multiplyScalar(Math.max(.025,treeAmount*1.6));celebrationLight.intensity=T.MathUtils.damp(celebrationLight.intensity,(lanternsOn?1.6:0)+treeAmount*2.5,4,dt);
   lever.rotation.x=T.MathUtils.damp(lever.rotation.x,lanternsOn?-.4:.4,6,dt);
  }
 };
}
