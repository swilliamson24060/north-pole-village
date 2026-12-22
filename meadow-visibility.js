import {meadowNormals} from './meadow-normals.js';
import {meadowBatches} from './meadow-batches.js';
import {selectMeadowFaces} from './meadow-faces.js?v=levels1';
import {Box3,Matrix4,InstancedMesh,StaticDrawUsage} from './vendor/three.module.js';

// The Snowlight Igloo spans 9.6 m. Use only its solid inner silhouette
// from the meadow approach. Keep the tunnel, block joints and crown clear.
export function meadowVisibility(igloo){
 const batches=meadowBatches(),normals=meadowNormals();
 const box=new Box3(),matrix=new Matrix4(),groves=new WeakMap();
 let shell,x,y,z,d;
 igloo.ready.then(([model])=>model?.traverse(o=>{
  if(o.isMesh&&o.material.name==='Packed snow blocks')shell=o;
 }),()=>{});
 function covered({min:a,max:b}){
  if(b.z>=igloo.z-5)return false;
  const near=d/(z-b.z),far=d/(z-a.z);
  const left=x-igloo.x+(a.x-x)*(a.x<x?near:far);
  const right=x-igloo.x+(b.x-x)*(b.x>x?near:far);
  if(left<=-3.8||right>=3.8)return false;
  const bottom=y+(a.y-y)*(a.y<y?near:far);
  const top=y+(b.y-y)*(b.y>y?near:far);
  const gap=bottom<1.65?.72:.09;
  return bottom>1.08&&top<3.02&&Math.max(-left,right)<5.62-.9*top&&(right<-gap||left>gap);
 }
 function hidden(o,worldBound){
  if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.morphTargetInfluences||
     o.material.isShaderMaterial||o.material.displacementMap||Array.isArray(o.material))return false;
  const g=o.geometry,s=g.boundingSphere;
  if(!s||g.attributes.position.usage!==StaticDrawUsage)return false;
  // Cheap broad phase before touching the box or computing it for a new mesh.
  const m=o.matrixWorld;
  const sphere=worldBound||s.clone().applyMatrix4(m);
  const depth=z-sphere.center.z,r=sphere.radius;
  if(depth+r<=d+5||Math.abs(sphere.center.x-x)>r+7*(depth+r)/d)return false;
  if(!g.boundingBox)g.computeBoundingBox();
  return covered(box.copy(g.boundingBox).applyMatrix4(m).expandByScalar(.05));
 }
 // Bound the entire animated rig, including antlers and outstretched
 // legs. Never rely on a skinned mesh's rest-pose bounding box.
 function hiddenRig(o){
  const e=o.matrixWorld.elements;
  box.min.set(e[12]-2.35,e[13]-1,e[14]-2.35);
  box.max.set(e[12]+2.35,e[13]+4,e[14]+2.35);
  return covered(box);
 }
 // A camera-only draw copy keeps the complete grove in the shadow pass.
 function trees(o){
  if(!o.userData.staticFarmTrees||o.userData.excludeAO||o.children.length||!o.instanceColor)return o;
  let state=groves.get(o);
  const g=o.geometry;
  if(!state||state.view.geometry!==g){
   if(state)state.view.dispose();
   const view=new InstancedMesh(g,o.material,o.count);
   view.receiveShadow=o.receiveShadow;view.userData=o.userData;
   view.boundingSphere=o.boundingSphere;view.parent=o.parent;
   if(!g.boundingBox)g.computeBoundingBox();
   const bounds=[];
   for(let i=0;i<o.count;i++){
    o.getMatrixAt(i,matrix);matrix.premultiply(o.matrixWorld);
    bounds.push(g.boundingBox.clone().applyMatrix4(matrix).expandByScalar(.05));
   }
   state={view,bounds,ids:[]};groves.set(o,state);
  }
  const {view,bounds,ids}=state;
  let count=0,changed=false;
  for(let i=0;i<bounds.length;i++){
   if(covered(bounds[i]))continue;
   if(ids[count]!==i){
    ids[count]=i;changed=true;
    o.getMatrixAt(i,matrix);view.setMatrixAt(count,matrix);
    if(!view.instanceColor)view.instanceColor=o.instanceColor.clone();
    view.instanceColor.copyAt(count,o.instanceColor,i);
   }
   count++;
  }
  if(changed)view.instanceMatrix.needsUpdate=view.instanceColor.needsUpdate=true;
  if(count===o.count)return o;
  if(!count)return null;
  view.count=count;view.matrixWorld.copy(o.matrixWorld);
  return view;
 }
 return camera=>{
  selectMeadowFaces(camera);
  camera.meadowNormals=camera.meadowFaces?normals:null;
  camera.meadowBatches=camera.meadowFaces?batches:null;
  if(camera.occluded===hidden)camera.occluded=null;
  camera.visibleTrees=camera.hiddenRig=null;
  if(!shell||!shell.visible||!shell.material.visible||!igloo.root.visible)return;
  ({x,y,z}=camera.position);d=z-igloo.z;
  if(Math.abs(x-igloo.x)>3||d<36||d>62||Math.abs(y-2)>.015)return;
  camera.occluded=hidden;
  camera.hiddenRig=hiddenRig;
  camera.visibleTrees=trees;
 };
}
