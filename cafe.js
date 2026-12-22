import {surfaceTexture} from './surface-source.js';
import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/addons/loaders/GLTFLoader.js';
import {authoredWreath} from './authored-props.js?v=stable-3';
import {frostGlass} from './stable-life.js?v=motion-3';
import {createPostalMetalFinish} from './postal-metal.js';
import {createDoorCloser} from './door-closer.js?v=doors-1';
import {FireShader} from './vendor/fire-shader.js';
import {createCocoaActivity} from './cocoa-activity.js?v=globe2';

export const cafeFootprint=(x,z)=>(xx,zz)=>Math.abs(xx-x)<7.5&&Math.abs(zz-z)<8.4;
export function createCafe(scene,x,z,obstacles,camera,notify=()=>{}){
 const root=new T.Group();root.position.set(x,0,z);scene.add(root);
 const loader=new GLTFLoader(),doors=[],lights=[],windowPanes=[],finish=createPostalMetalFinish();let loaded=0;
 function obstacle(xx,zz,w,d){const o={x:x+xx,z:z+zz,w:w/2,d:d/2};obstacles.push(o);return o}
 for(const b of [[-4.425,5,2.15,.24],[2.025,5,6.95,.24],[0,-5,11,.24],[-5.5,0,.24,10],[5.5,-4.35,.24,1.3],[5.5,1.60,.24,6.8],[1.15,-2.6,5.0,1.13],[1.9,-4.4,6.1,1.1],[-4.2,-3.45,2.1,2.4],[-4.77,1.95,1.1,3.65],[4.77,1.95,1.1,3.65],[-3.45,1.25,1.32,1.32],[3.42,2.65,1.32,1.32],[-2.2,1.25,.9,.9],[2.18,2.65,.9,.9]])obstacle(...b);
 function load(name){return loader.loadAsync(`./models/cafe/${name}.glb?v=cafe-5`).then(g=>{
  g.scene.traverse(o=>{if(!o.isMesh)return;o.castShadow=o.receiveShadow=true;for(const m of(Array.isArray(o.material)?o.material:[o.material])){
   if(m.map)m.map.anisotropy=8;
   if(m.name==='Cafe honey oak'||m.name==='Cafe walnut'){m.color.multiplyScalar(1.65);m.normalScale?.set(.12,.12)}
   if(m.name==='Cafe cranberry paneling'||m.name==='Cafe spruce door'){m.roughnessMap=null;m.roughness=.82;m.normalScale?.set(.10,.10)}
   if(m.name==='Cafe russet brick'){m.color.setRGB(1.22,1.10,1.0);m.normalScale?.set(.2,.2)}
   if(m.name==='Cafe hearth limestone')m.normalScale?.set(.12,.12);
   if(m.name==='Cafe rubbed brass'||m.name==='Cafe hammered copper'){m.envMap=finish.brass.envMap;m.envMapIntensity=.50;m.roughness=.42}
   if(m.name==='Cafe black cast iron'){m.envMap=finish.brass.envMap;m.envMapIntensity=.15;m.roughness=.64}
   if(m.name==='Cafe lamp glass'){m.emissive.set('#e3c68e');m.emissiveIntensity=.3}
  }});root.add(g.scene);loaded++;document.documentElement.dataset.cafe=loaded===4?'ready':'loading';return g.scene;
 }).catch(e=>{document.documentElement.dataset.cafe='failed';console.error(`The cafe could not load ${name}.`,e);return null})}
 const architecture=load('architecture'),furniture=load('furniture');
 // Door source stays detached so the two hinge instances are its only visible copies.
 const doorAsset=loader.loadAsync('./models/cafe/door.glb?v=cafe-5').then(g=>{g.scene.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;for(const m of(Array.isArray(o.material)?o.material:[o.material])){if(m.normalMap)m.normalScale.set(.10,.10);if(m.name==='Cafe spruce door'){m.roughnessMap=null;m.roughness=.82}if(m.name==='Cafe rubbed brass'){m.envMap=finish.brass.envMap;m.envMapIntensity=.7}}}});loaded++;document.documentElement.dataset.cafe=loaded===4?'ready':'loading';return g.scene}).catch(e=>{document.documentElement.dataset.cafe='failed';console.error('The cafe doors could not load.',e);return null});
 function door(xx,zz,yaw,openYaw){const pivot=new T.Group();pivot.position.set(xx,0,zz);pivot.rotation.y=yaw;root.add(pivot);const collision=obstacle(xx,zz,.15,.15),closer=createDoorCloser({x:x+xx+Math.cos(yaw)*.95,z:z+zz-Math.sin(yaw)*.95,yaw,width:1.9});const d={pivot,xx,zz,yaw,openYaw,open:false,angle:yaw,collision,closer};doors.push(d);doorAsset.then(m=>m&&pivot.add(m.clone(true)));return d}
 const front=door(-3.35,5,0,-Math.PI*.54),exit=door(5.5,-3.70,-Math.PI/2,0);authoredWreath(front.pivot,.95,2.24,.16,.33);
 const welcomeAsset=loader.loadAsync('./models/cafe/welcome-sign.glb?v=cafe-5').then(g=>{
  g.scene.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});
  front.pivot.add(g.scene.clone(true));
  const outsideExit=g.scene.clone(true);outsideExit.rotation.y=Math.PI;outsideExit.position.x=1.9;exit.pivot.add(outsideExit);
  loaded++;document.documentElement.dataset.cafe=loaded===4?'ready':'loading';return g.scene;
 }).catch(e=>{document.documentElement.dataset.cafe='failed';console.error('The cafe welcome signs could not load.',e);return null});
 const ready=Promise.all([architecture,furniture,doorAsset,welcomeAsset]),frost=frostGlass();
 function window(xx,yy,zz,w,h,yaw=0){const material=new T.MeshPhysicalMaterial({map:frost,color:'#d6e0d4',roughness:.28,transparent:true,opacity:.24,emissive:'#b79b6c',emissiveIntensity:.10,side:T.DoubleSide,depthWrite:false});const pane=new T.Mesh(new T.PlaneGeometry(w,h),material);pane.position.set(xx,yy,zz);pane.rotation.y=yaw;pane.userData.excludeAO=true;root.add(pane);windowPanes.push({material,x:x+xx,z:z+zz})}
 window(2.325,2.05,5,4.62,1.98);window(-4.385,2.05,5,1.04,1.78);window(-5.5,2.125,1.85,3.87,1.92,Math.PI/2);window(5.5,2.125,2.35,3.07,1.92,-Math.PI/2);
 function light(xx,yy,zz,power,range){const l=new T.PointLight('#ffe0b2',power,range,1.9);l.position.set(xx,yy,zz);root.add(l);lights.push(l);return l}
 light(-.1,3.0,1.1,25,10);light(1.6,2.75,-2.4,14,8);const stoveLight=light(-4.2,1.05,-3.55,.9,3.5);
 const pane=new T.Mesh(new T.PlaneGeometry(.56,.48),new T.MeshPhysicalMaterial({color:'#b1bcb0',transparent:true,opacity:.035,roughness:.60,specularIntensity:0,depthWrite:false,side:T.DoubleSide}));pane.position.set(-4.2,1.02,-2.965);pane.userData.excludeAO=true;root.add(pane);
 const uniforms=T.UniformsUtils.clone(FireShader.uniforms);uniforms.fireTex.value=surfaceTexture('./models/fireplace/fire-profile.png');uniforms.color.value=new T.Color('#ffe1a2');uniforms.invModelMatrix.value=new T.Matrix4();uniforms.scale.value=new T.Vector3(.50,.60,.35);uniforms.seed.value=3.4;uniforms.noiseScale.value=new T.Vector4(1.1,2.5,1.1,.6);uniforms.magnitude.value=.82;
 const fragment=FireShader.fragmentShader.replace('col.a = col.r;','col.rgb *= vec3(0.55, 0.24, 0.055); col.a = clamp(col.r * 0.85, 0.0, 0.9);');
 const flame=new T.Mesh(new T.BoxGeometry(1,1,1),new T.ShaderMaterial({defines:{...FireShader.defines,ITERATIONS:'28'},uniforms,vertexShader:FireShader.vertexShader,fragmentShader:fragment,transparent:true,depthWrite:false,toneMapped:false}));flame.position.set(-4.2,1.00,-3.44);flame.scale.set(.52,.62,.37);flame.userData.excludeAO=true;flame.renderOrder=2;root.add(flame);
 const metal=finish.brass.clone();metal.color.set('#b9a26d');metal.envMapIntensity=.5;
 const activity=createCocoaActivity(root,camera,{x,z,metal,notify});
 const near=(p,xx,zz,r)=>Math.hypot(p.x-x-xx,p.z-z-zz)<r,nearFront=p=>near(p,-2.4,5.15,2.15),nearExit=p=>near(p,5.6,-2.75,2.0);
 return {root,ready,x,z,windowPanes,
  inside:p=>Math.abs(p.x-x)<5.35&&Math.abs(p.z-z)<4.90,
  atEntrance:p=>Math.abs(p.x-x)<7.4&&p.z-z>4.9&&p.z-z<17,
  containsFootprint:cafeFootprint(x,z),
  underRoof:(xx,zz)=>Math.abs(xx-x)<6.1&&Math.abs(zz-z)<5.75,
  setAudioEnabled(v){activity.setAudioEnabled(v)},renderOverlay(renderer){activity.renderOverlay(renderer)},
  prompt(p){if(loaded<4)return null;if(nearFront(p))return `E · ${front.open?'Close':'Open'} the cafe door`;if(nearExit(p))return `E · ${exit.open?'Close':'Open'} the cafe courtyard door`;return activity.prompt(p)},
  interact(p){if(loaded<4)return null;const d=nearFront(p)?front:nearExit(p)?exit:null;if(d){d.closer.reset();d.open=!d.open;return{message:d.open?'The cafe door opens. Come in from the snow.':'The cafe door closes gently.'}}return activity.interact(p)},
  update(dt,t,p){activity.update(dt,t,p);const nearby=Math.hypot(p.x-x,p.z-z)<40;for(const l of lights)l.visible=nearby;flame.visible=nearby;if(nearby){flame.updateWorldMatrix(true,false);uniforms.time.value=t*.0008;uniforms.invModelMatrix.value.copy(flame.matrixWorld).invert();uniforms.scale.value.copy(flame.scale);stoveLight.intensity=.9+Math.sin(t*.008)*.08+Math.sin(t*.019)*.04}
   for(const d of doors){d.open=d.closer.update(dt,p,d.open);d.angle=T.MathUtils.damp(d.angle,d.open?d.openYaw:d.yaw,7,dt);d.pivot.rotation.y=d.angle;const co=Math.cos(d.angle),si=Math.sin(d.angle);d.collision.x=x+d.xx+co*.95;d.collision.z=z+d.zz-si*.95;d.collision.w=(Math.abs(co)*1.9+Math.abs(si)*.14)/2;d.collision.d=(Math.abs(si)*1.9+Math.abs(co)*.14)/2}
   document.documentElement.dataset.cafeFrontDoor=front.open?'open':'closed';document.documentElement.dataset.cafeSideDoor=exit.open?'open':'closed';
  }
 };
}
