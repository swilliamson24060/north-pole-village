import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/addons/loaders/GLTFLoader.js';
import {authoredWreath} from './authored-props.js?v=stable-3';
import {frostGlass} from './stable-life.js?v=motion-3';
import {createPostalMetalFinish} from './postal-metal.js';
import {createDoorCloser} from './door-closer.js?v=doors-1';
import {createPeppermintActivity} from './peppermint-activity.js?v=tag2';

export const confectioneryFootprint=(x,z)=>(xx,zz)=>Math.abs(xx-x)<7.5&&Math.abs(zz-z)<8.4;
export function createConfectionery(scene,x,z,obstacles,camera,notify=()=>{}){
 const root=new T.Group();root.position.set(x,0,z);scene.add(root);
 const loader=new GLTFLoader(),finish=createPostalMetalFinish(),doors=[],lights=[],windowPanes=[];let loaded=0;
 const metal=finish.brass.clone();metal.envMapIntensity=.45;metal.roughness=.55;
 const jarGlass=new T.MeshPhysicalMaterial({color:'#e3ebe0',transparent:true,opacity:.07,roughness:.32,specularIntensity:.10,envMap:finish.brass.envMap,envMapIntensity:.05,depthWrite:false,side:T.DoubleSide});
 function obstacle(xx,zz,w,d){const o={x:x+xx,z:z+zz,w:w/2,d:d/2};obstacles.push(o);return o}
 for(const b of [[-4.425,5,2.15,.24],[2.025,5,6.95,.24],[0,-5,11,.24],[-5.5,0,.24,10],[5.5,-4.35,.24,1.3],[5.5,1.60,.24,6.8],[-.45,-1.8,3.58,1.38],[1.6,-4.43,6.35,.92],[3.3,2.75,3.16,1.28],[2.3,4.55,4.85,.66],[-4.84,1.7,1.02,4.7]])obstacle(...b);
 function load(name){return loader.loadAsync(`./models/confectionery/${name}.glb?v=sweets-3`).then(g=>{
  g.scene.traverse(o=>{if(!o.isMesh)return;o.castShadow=o.receiveShadow=true;const convert=m=>{
   if(m.map)m.map.anisotropy=8;
   if(m.name==='Sweet honey oak'||m.name==='Sweet dark walnut'){m.color.multiplyScalar(1.6);m.normalScale?.set(.12,.12)}
   if(m.name==='Sweet mint paneling'||m.name==='Sweet cranberry paint'){m.roughnessMap=null;m.roughness=.84;m.normalScale?.set(.10,.10)}
   if(m.name==='Sweet weathered brick'){m.color.setRGB(1.22,1.10,1.0);m.normalScale?.set(.20,.20)}
   if(m.name==='Sweet foundation stone')m.normalScale?.set(.1,.1);
   if(m.name==='Sweet rubbed brass'||m.name==='Sweet copper pan'){m.envMap=finish.brass.envMap;m.envMapIntensity=.45;m.roughness=.48}
   if(m.name==='Sweet clear confectionery glass'){o.castShadow=false;o.userData.excludeAO=true;return jarGlass}
   if(m.name==='Sweet lantern glass'){m.emissive.set('#d3b57b');m.emissiveIntensity=.22}
   return m;
  };o.material=Array.isArray(o.material)?o.material.map(convert):convert(o.material)});
  loaded++;document.documentElement.dataset.confectionery=loaded===3?'ready':'loading';return g.scene;
 }).catch(e=>{document.documentElement.dataset.confectionery='failed';console.error(`The confectionery could not load ${name}.`,e);return null})}
 const architecture=load('architecture').then(m=>m&&root.add(m)),furniture=load('furniture').then(m=>m&&root.add(m)),doorAsset=load('door');
 function door(xx,zz,yaw,openYaw){const pivot=new T.Group();pivot.position.set(xx,0,zz);pivot.rotation.y=yaw;root.add(pivot);const collision=obstacle(xx,zz,.15,.15),closer=createDoorCloser({x:x+xx+Math.cos(yaw)*.95,z:z+zz-Math.sin(yaw)*.95,yaw,width:1.9});const d={pivot,xx,zz,yaw,openYaw,open:false,angle:yaw,collision,closer};doors.push(d);doorAsset.then(m=>m&&pivot.add(m.clone(true)));return d}
 const front=door(-3.35,5,0,-Math.PI*.54),exit=door(5.5,-3.70,-Math.PI/2,0);authoredWreath(front.pivot,.95,2.24,.16,.33);
 const ready=Promise.all([architecture,furniture,doorAsset]),frost=frostGlass();
 function window(xx,yy,zz,w,h,yaw=0){const material=new T.MeshPhysicalMaterial({map:frost,color:'#dae5d7',roughness:.30,transparent:true,opacity:.23,emissive:'#b49b6c',emissiveIntensity:.10,side:T.DoubleSide,depthWrite:false});const pane=new T.Mesh(new T.PlaneGeometry(w,h),material);pane.position.set(xx,yy,zz);pane.rotation.y=yaw;pane.userData.excludeAO=true;root.add(pane);windowPanes.push({material,x:x+xx,z:z+zz})}
 window(2.325,2.05,5,4.62,1.98);window(-4.385,2.05,5,1.04,1.78);window(-5.5,2.125,1.85,3.87,1.92,Math.PI/2);window(5.5,2.125,2.35,3.07,1.92,-Math.PI/2);
 function light(xx,yy,zz,power,range){const l=new T.PointLight('#ffe1b6',power,range,1.9);l.position.set(xx,yy,zz);root.add(l);lights.push(l)}
 light(-.2,3.05,1,23,10);light(-.2,2.8,-1.8,10,8);light(-3.9,2.6,1.5,7,6);
 const activity=createPeppermintActivity(root,camera,{x,z,metal,notify});
 const near=(p,xx,zz,r)=>Math.hypot(p.x-x-xx,p.z-z-zz)<r,nearFront=p=>near(p,-2.4,5.15,2.15),nearExit=p=>near(p,5.6,-2.75,2.0);
 return{root,ready,x,z,windowPanes,
  inside:p=>Math.abs(p.x-x)<5.35&&Math.abs(p.z-z)<4.90,
  atEntrance:p=>Math.abs(p.x-x)<7.4&&p.z-z>4.9&&p.z-z<17,
  containsFootprint:confectioneryFootprint(x,z),
  underRoof:(xx,zz)=>Math.abs(xx-x)<6.1&&Math.abs(zz-z)<6.2,
  setAudioEnabled(v){activity.setAudioEnabled(v)},renderOverlay(renderer){activity.renderOverlay(renderer)},
  prompt(p){if(loaded<3)return null;if(nearFront(p))return `E · ${front.open?'Close':'Open'} the sweet shop door`;if(nearExit(p))return `E · ${exit.open?'Close':'Open'} the sweet shop courtyard door`;return activity.prompt(p)},
  interact(p){if(loaded<3)return null;const d=nearFront(p)?front:nearExit(p)?exit:null;if(d){d.closer.reset();d.open=!d.open;return{message:d.open?'The sweet shop door opens. Peppermint and winter spice await.':'The sweet shop door closes gently.'}}return activity.interact(p)},
  update(dt,t,p){activity.update(dt,t,p);for(const l of lights)l.visible=Math.hypot(p.x-x,p.z-z)<40;for(const d of doors){d.open=d.closer.update(dt,p,d.open);d.angle=T.MathUtils.damp(d.angle,d.open?d.openYaw:d.yaw,7,dt);d.pivot.rotation.y=d.angle;const co=Math.cos(d.angle),si=Math.sin(d.angle);d.collision.x=x+d.xx+co*.95;d.collision.z=z+d.zz-si*.95;d.collision.w=(Math.abs(co)*1.9+Math.abs(si)*.14)/2;d.collision.d=(Math.abs(si)*1.9+Math.abs(co)*.14)/2}document.documentElement.dataset.sweetFrontDoor=front.open?'open':'closed';document.documentElement.dataset.sweetSideDoor=exit.open?'open':'closed'}
 };
}
