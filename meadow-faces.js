// The camera may move anywhere inside this box, in any direction. Transform
// it to mesh space once so mirrored and nonuniform scales work as usual.
import {Box3,Vector3,Matrix4} from './vendor/three.module.js';
export const meadowBox=new Box3(new Vector3(29,0,71),new Vector3(63,5,108));
export const insideMeadow=p=>meadowBox.containsPoint(p);
const views=new WeakMap();
export function eyeBounds(o,sphere){
 if(o.isInstancedMesh||o.material.displacementMap||o.material.wireframe||
    sphere.center.z>60||sphere.center.z<-175||!o.matrixWorld.determinant())return;
 const b=meadowBox.clone().applyMatrix4(new Matrix4().copy(o.matrixWorld).invert());
 return [...b.min.toArray(),...b.max.toArray()];
}
export function registerView(o,world,original,front){
 let levels=views.get(o);
 if(!levels)views.set(o,levels=new WeakMap());
 levels.set(original,{world,original,front,position:original.attributes.position,version:original.attributes.position.version,
  index:original.index,indexVersion:original.index?.version});
}
function faces(o,g){
 const v=views.get(o)?.get(g);
 return v&&g===v.original&&g.attributes.position===v.position&&v.position.version===v.version&&
  !o.material.displacementMap&&g.index===v.index&&g.index?.version===v.indexVersion&&
  v.world.equals(o.matrixWorld)&&g.drawRange.start===0&&g.drawRange.count===Infinity?v.front:g;
}
export function selectMeadowFaces(camera){
 camera.meadowFaces=meadowBox.containsPoint(camera.position)?faces:null;
}
