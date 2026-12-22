import {surfaceTexture} from './surface-source.js';
import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/addons/loaders/GLTFLoader.js';
import {mergeGeometries} from './vendor/addons/utils/BufferGeometryUtils.js';

const loader=new GLTFLoader(),cache=new Map();let loaded=0,failed=0;
function state(){document.documentElement.dataset.craftedAssets=`${loaded}/7`;document.documentElement.dataset.craftedErrors=String(failed)}
// Compile static parts by material once, then share their geometry among repeated packages.
function batch(model){model.updateMatrixWorld(true);const groups=new Map(),remove=[];model.traverse(o=>{if(!o.isMesh||o.name==='ConveyorBelt'||Array.isArray(o.material)||o.material.transparent)return;const key=o.material.uuid;if(!groups.has(key))groups.set(key,{material:o.material,items:[]});const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();geo.applyMatrix4(o.matrixWorld);for(const a of Object.keys(geo.attributes))if(!['position','normal','uv'].includes(a))geo.deleteAttribute(a);if(!geo.attributes.uv)geo.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(geo.attributes.position.count*2),2));groups.get(key).items.push(geo);remove.push(o)});remove.forEach(o=>o.removeFromParent());for(const {material,items}of groups.values()){const geometry=mergeGeometries(items,false);if(geometry){const mesh=new T.Mesh(geometry,material);mesh.name=material.name;mesh.castShadow=mesh.receiveShadow=true;model.add(mesh)}items.forEach(g=>g.dispose())}}
function asset(name){if(!cache.has(name)){cache.set(name,loader.loadAsync(`./models/crafted/${name}.glb?v=stable-3`).then(gltf=>{const model=gltf.scene;model.traverse(o=>{if(!o.isMesh)return;o.castShadow=o.receiveShadow=true;for(const m of(Array.isArray(o.material)?o.material:[o.material])){m.side=T.DoubleSide;if(m.map)m.map.anisotropy=8;if(m.normalMap)m.normalMap.anisotropy=8;if(/honey oak/i.test(m.name))m.color.set('#bd9870');if(/flagstone/i.test(m.name))m.color.setRGB(2.0,2.25,2.45)}});batch(model);loaded++;state();return model}).catch(error=>{failed++;state();console.error(`Could not load ${name}.`,error);return null}))}return cache.get(name)}
function place(name,parent,x,y,z,scale=1){const group=new T.Group();group.position.set(x,y,z);group.scale.setScalar(scale);parent.add(group);group.userData.ready=asset(name).then(model=>{if(model)group.add(model.clone(true));return group});return group}

const firTexture=surfaceTexture('./models/fireplace/fir-spray.png');firTexture.colorSpace=T.SRGBColorSpace;firTexture.anisotropy=8;
const firMaterial=new T.MeshStandardMaterial({map:firTexture,color:'#c4d2b8',alphaTest:.55,side:T.DoubleSide,roughness:.92});
export function authoredWreath(parent,x,y,z,r){const group=place('wreath',parent,x,y,z,r/.48);for(let i=0;i<42;i++){const angle=i/42*Math.PI*2;const spray=new T.Mesh(new T.PlaneGeometry(.38,.26),firMaterial);spray.position.set(Math.cos(angle)*.49,Math.sin(angle)*.49,.115+Math.sin(i*2.7)*.028);spray.rotation.set(Math.sin(i*2.1)*.5,Math.cos(i*1.3)*.4,angle+Math.PI/2+.25);spray.userData.excludeAO=true;group.add(spray)}return group}
export function authoredGift(parent,x,y,z,size,variant=0){const gift=place(`gift-${variant%4}`,parent,x,y,z,size);gift.rotation.y=((variant%3)-1)*.07;return gift}
export function authoredWalkway(scene,x,z){return place('walkway',scene,x,0,z)}

function beltTexture(){const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=256;const ctx=canvas.getContext('2d');ctx.fillStyle='#45473c';ctx.fillRect(0,0,1024,256);let seed=91;const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};for(let i=0;i<55000;i++){ctx.fillStyle=rand()>.5?'#cbc5a01c':'#0d141223';ctx.fillRect(rand()*1024,rand()*256,1+rand()*2,.5+rand())}ctx.strokeStyle='#978d6b77';ctx.lineWidth=1;for(const y of [10,246]){ctx.setLineDash([3,4]);ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(1024,y);ctx.stroke()}ctx.setLineDash([]);ctx.strokeStyle='#1c292a88';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(4,0);ctx.lineTo(12,256);ctx.stroke();const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=8;return map}
function plate(){const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=128;const ctx=canvas.getContext('2d');ctx.fillStyle='#b4a074';ctx.fillRect(0,0,1024,128);ctx.strokeStyle='#62573e';ctx.lineWidth=3;ctx.strokeRect(10,10,1004,108);ctx.fillStyle='#2a3932';ctx.textAlign='center';ctx.font='bold 40px Georgia';ctx.fillText('NORTH POLE TOY WORKS',512,57);ctx.font='21px Georgia';ctx.fillText('WRAPPING LINE  •  No. 01  •  1823',512,96);const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;return new T.Mesh(new T.PlaneGeometry(1.28,.16),new T.MeshStandardMaterial({map,color:'#ffffff',roughness:.58,metalness:.25}))}
export function authoredConveyor(root){const group=place('conveyor',root,0,0,-3.3);let belt=null;const map=beltTexture();group.userData.ready.then(()=>{belt=group.getObjectByName('ConveyorBelt');if(belt){belt.material=belt.material.clone();belt.material.map=map;belt.material.needsUpdate=true}});const label=plate();label.position.set(0,.98,.765);group.add(label);
 const parcels=[];for(let i=0;i<4;i++){const parcel=new T.Group();parcel.position.set(-4.3+i*.6,1.29,0);group.add(parcel);authoredGift(parcel,0,0,0,.45,i);parcels.push(parcel)}
 const lever=new T.Group();lever.position.set(2.6,1.18,.67);group.add(lever);const iron=new T.MeshStandardMaterial({color:'#444c48',metalness:.7,roughness:.45});const stem=new T.Mesh(new T.CylinderGeometry(.014,.014,.24,12),iron);stem.position.y=.12;lever.add(stem);const knob=new T.Mesh(new T.SphereGeometry(.042,20,12),new T.MeshStandardMaterial({color:'#713c32',roughness:.45}));knob.position.y=.25;lever.add(knob);lever.rotation.z=-.32;
 const switchLamp=new T.Mesh(new T.SphereGeometry(.023,14,10),new T.MeshStandardMaterial({color:'#9b332c',emissive:'#571e18',emissiveIntensity:.3,roughness:.25}));switchLamp.position.set(2.49,1.178,.7);group.add(switchLamp);
 const report=state=>{document.documentElement.dataset.conveyorState=state};report('ready');
 const api={group,parcels,rollers:[],switchLamp,completed:false,
 resetBatch(){api.completed=false;parcels.forEach((p,i)=>{p.userData.travel=0;p.userData.delivered=false;p.position.set(-4.3+i*.6,1.29,0);p.rotation.y=0});report('ready')},
 update(dt,running){lever.rotation.z=T.MathUtils.damp(lever.rotation.z,running?.32:-.32,8,dt);if(!running){if(!api.completed&&document.documentElement.dataset.conveyorState==='running')report('paused');return}if(document.documentElement.dataset.conveyorState!=='running')report('running');map.offset.x-=dt*.297;let delivered=0;
 parcels.forEach((p,i)=>{if(p.userData.delivered){delivered++;return}p.userData.travel=(p.userData.travel||0)+dt*.55;const x=-4.3+i*.6+p.userData.travel;p.position.x=x;
 if(placeParcel(p.position,i,x)){p.userData.delivered=true;delivered++}});
 if(delivered===parcels.length){api.completed=true;report('delivered')}
 }};return api;
}

// The leading pair fills the far side. Split into lanes before dropping
// so the trailing pair never passes over or through a loaded slot.
export function placeParcel(position,i,x){
 const lane=(i%2?1:-1)*.28*T.MathUtils.smoothstep(x,2.52,3.22);
 const target=i>=2?4.21:3.58;
 const u=T.MathUtils.clamp((x-3.22)/.48,0,1);
 const drop=T.MathUtils.clamp((x-3.49)/.36,0,1);
 const advance=T.MathUtils.lerp(3.22,target,1-(1-u)**2);
 const bottom=.19+[.006,.016,0,.006][i];
 position.set(x<3.22?x:advance,1.29-(1.29-bottom)*drop*drop,lane);
 return x>=3.85;
}
