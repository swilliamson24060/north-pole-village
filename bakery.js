import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/addons/loaders/GLTFLoader.js';
import {authoredWreath} from './authored-props.js?v=stable-3';
import {frostGlass} from './stable-life.js?v=motion-3';
import {createPostalMetalFinish} from './postal-metal.js';
import {createBakeryActivity} from './bakery-activity.js?v=recipe1';

import {createDoorCloser} from './door-closer.js?v=doors-1';

export const bakeryFootprint=(x,z)=>(xx,zz)=>Math.abs(xx-x)<7.7&&Math.abs(zz-z)<8.4;
export function createBakery(scene,x,z,obstacles,camera,notify=()=>{}){
 const root=new T.Group();root.position.set(x,0,z);scene.add(root);
 const loader=new GLTFLoader(),doors=[],lights=[],windowPanes=[],finish=createPostalMetalFinish();let loaded=0;
 const steel=new T.MeshStandardMaterial({color:'#9ba7a3',roughness:1,roughnessMap:finish.brass.roughnessMap,metalness:.83,envMap:finish.brass.envMap,envMapIntensity:.25});
 function obstacle(xx,zz,w,d){const o={x:x+xx,z:z+zz,w:w/2,d:d/2};obstacles.push(o);return o}
 for(const b of [[-4.425,5,2.15,.24],[2.025,5,6.95,.24],[0,-5,11,.24],[-5.5,0,.24,10],[5.5,-4.35,.24,1.3],[5.5,1.60,.24,6.8],[-.1,-1.5,3.35,1.30],[2.5,3.2,3.8,1.05],[1.9,-4.52,6,.74],[-4.62,-2.60,1.30,1.82],[-4,2.35,1.30,1.30],[-4,1.20,.65,.65],[-4,3.52,.65,.65]])obstacle(...b);
 const caseMaterial=new T.MeshPhysicalMaterial({color:'#d4e4dc',roughness:.18,metalness:.02,transparent:true,opacity:.075,specularIntensity:.25,side:T.DoubleSide,depthWrite:false,envMap:finish.brass.envMap,envMapIntensity:.08});
 function load(name){return loader.loadAsync(`./models/bakery/${name}.glb?v=bakery-3`).then(g=>{
  g.scene.traverse(o=>{if(!o.isMesh)return;o.castShadow=o.receiveShadow=true;const convert=m=>{
   if(m.map)m.map.anisotropy=8;
   if(m.name==='Bakery honey oak'||m.name==='Bakery dark walnut') {m.color.multiplyScalar(1.65);m.normalScale?.set(.12,.12)}
   if(m.name==='Bakery teal painted wood'||m.name==='Bakery cranberry painted wood'){m.roughnessMap=null;m.roughness=.84;m.normalScale?.set(.12,.12)}
   if(m.name==='Bakery cinnamon brick'){m.color.setRGB(1.25,1.10,1.0);m.normalScale?.set(.2,.2)}
   if(m.name==='Bakery warm stone'){m.color.multiplyScalar(1.15);m.roughnessMap=null;m.roughness=.79;m.normalScale?.set(.10,.10)}
   if(m.name==='Bakery brushed copper'||m.name==='Bakery antique brass'){m.envMap=finish.brass.envMap;m.envMapIntensity=.75;m.roughness=.35}
   if(m.name==='Bakery display glazing'){o.castShadow=false;o.userData.excludeAO=true;return caseMaterial}
   if(m.name==='Bakery warm lamp glass')return new T.MeshBasicMaterial({color:'#e6c28a'});
   return m;
  };o.material=Array.isArray(o.material)?o.material.map(convert):convert(o.material)});
  loaded++;document.documentElement.dataset.bakery=loaded===3?'ready':'loading';return g.scene;
 }).catch(e=>{document.documentElement.dataset.bakery='failed';console.error(`The bakery could not load ${name}.`,e);return null})}
 const architecture=load('architecture').then(m=>m&&root.add(m)),furniture=load('furniture').then(m=>m&&root.add(m)),doorAsset=load('door');
 function door(xx,zz,yaw,openYaw){const pivot=new T.Group();pivot.position.set(xx,0,zz);pivot.rotation.y=yaw;root.add(pivot);const collision=obstacle(xx,zz,.15,.15);collision.isBlocked=()=>true;const closer=createDoorCloser({x:x+xx+Math.cos(yaw)*.95,z:z+zz-Math.sin(yaw)*.95,yaw,width:1.9});const d={pivot,xx,zz,yaw,openYaw,open:false,angle:yaw,collision,closer};doors.push(d);doorAsset.then(m=>m&&pivot.add(m.clone(true)));return d}
 const front=door(-3.35,5,0,-Math.PI*.54),exit=door(5.5,-3.70,-Math.PI/2,0);authoredWreath(front.pivot,.95,2.24,.16,.33);
 const ready=Promise.all([architecture,furniture,doorAsset]);
 const frost=frostGlass();
 function window(xx,yy,zz,w,h,yaw=0){const material=new T.MeshPhysicalMaterial({map:frost,color:'#cfdbd1',roughness:.28,transparent:true,opacity:.28,emissive:'#b79b6c',emissiveIntensity:.12,side:T.DoubleSide,depthWrite:false});const pane=new T.Mesh(new T.PlaneGeometry(w,h),material);pane.position.set(xx,yy,zz);pane.rotation.y=yaw;pane.userData.excludeAO=true;root.add(pane);windowPanes.push({material,x:x+xx,z:z+zz})}
 window(-4.35,2,5,.98,1.68);window(2.275,2.075,5,4.73,1.93);window(-5.5,2.05,2.175,2.63,1.78,Math.PI/2);window(5.5,2.075,2.15,2.28,1.93,-Math.PI/2);
 function light(xx,yy,zz,power,range){const l=new T.PointLight('#ffe0ac',power,range,1.9);l.position.set(xx,yy,zz);root.add(l);lights.push(l);return l}
 light(.3,3,1.3,24,10);light(-.4,2.7,-2.9,13,8);const ovenLight=light(-4.65,1.48,-2.6,.12,2.6);
 const activity=createBakeryActivity(root,camera,{x,z,metal:steel,notify,ovenLight});
 const near=(p,xx,zz,r)=>Math.hypot(p.x-x-xx,p.z-z-zz)<r,nearFront=p=>near(p,-2.4,5.15,2.15),nearExit=p=>near(p,5.6,-2.75,2.0);
 return{root,ready,x,z,windowPanes,
  inside:p=>Math.abs(p.x-x)<5.35&&Math.abs(p.z-z)<4.90,
  atEntrance:p=>Math.abs(p.x-x)<9.3&&p.z-z>4.9&&p.z-z<17,
  containsFootprint:bakeryFootprint(x,z),
  underRoof(xx,zz){return Math.abs(xx-x)<6.1&&Math.abs(zz-z)<5.75},
  setAudioEnabled(v){activity.setAudioEnabled(v)},
  renderOverlay(renderer){activity.renderOverlay(renderer)},
  prompt(p){if(loaded<3)return null;if(nearFront(p))return `E · ${front.open?'Close':'Open'} the bakery door`;if(nearExit(p))return `E · ${exit.open?'Close':'Open'} the bakery courtyard door`;return activity.prompt(p)},
  interact(p){if(loaded<3)return null;const d=nearFront(p)?front:nearExit(p)?exit:null;if(d){d.closer.reset();d.open=!d.open;return{message:d.open?'The bakery door swings open. Warm spice and fresh bread await.':'The bakery door closes gently.'}}return activity.interact(p)},
  update(dt,t,p){activity.update(dt,t,p);for(const l of lights)l.visible=Math.hypot(p.x-x,p.z-z)<43;for(const d of doors){d.open=d.closer.update(dt,p,d.open);d.angle=T.MathUtils.damp(d.angle,d.open?d.openYaw:d.yaw,7,dt);d.pivot.rotation.y=d.angle;const co=Math.cos(d.angle),si=Math.sin(d.angle);d.collision.x=x+d.xx+co*.95;d.collision.z=z+d.zz-si*.95;d.collision.w=(Math.abs(co)*1.9+Math.abs(si)*.14)/2;d.collision.d=(Math.abs(si)*1.9+Math.abs(co)*.14)/2}document.documentElement.dataset.bakeryFrontDoor=front.open?'open':'closed';document.documentElement.dataset.bakerySideDoor=exit.open?'open':'closed'}
 };
}
