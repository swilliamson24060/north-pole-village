import {Box3,Matrix4} from './vendor/three.module.js';

// Split before merging by material. Never cut a prop at the wall or
// reparent interactive objects. All inputs here are already static.
export function interiorClassifier(root,inverse){
 const walls=root.userData.solidWalls;
 if(!walls?.length)return ()=>false;
 const range=axis=>walls.filter(w=>w.axis===axis).map(w=>w.fixed);
 const x=range('x'),z=range('z');
 const room=new Box3(),bounds=new Box3(),matrix=new Matrix4();
 room.min.set(Math.min(...x),Math.max(...walls.map(w=>w.low)),Math.min(...z));
 room.max.set(Math.max(...x),Math.min(...walls.map(w=>w.high)),Math.max(...z));
 room.expandByScalar(-.13);
 return o=>{
  const g=o.geometry;
  if(!g.boundingBox)g.computeBoundingBox();
  bounds.copy(g.boundingBox).applyMatrix4(matrix.multiplyMatrices(inverse,o.matrixWorld));
  return room.containsBox(bounds);
 };
}

// Project a tight room-local batch box through a single real wall.
// A gap between separate wall sections is always treated as open.
export function sealed(box,walls,e,eye,frustum,opening){
 const low=box.min.y+e[13]-eye.y,high=box.max.y+e[13]-eye.y;
 for(const w of walls){
  if(!w.indexed)continue;
  const axis=w.side?'x':'z',u=w.side?'z':'x';
  const delta=e[w.side?12:14]-eye[axis];
  const d1=w.sign*(box.min[axis]+delta),d2=w.sign*(box.max[axis]+delta);
  const near=Math.min(d1,d2),far=Math.max(d1,d2);
  if(near<=w.distance+.08)continue;
  const a=w.distance/near,b=w.distance/far;
  const l=box.min[u]-w.u,r=box.max[u]-w.u;
  const left=w.u+l*(l<0?a:b)-.08,right=w.u+r*(r>0?a:b)+.08;
  const bottom=eye.y+low*(low<0?a:b)-.08,top=eye.y+high*(high>0?a:b)+.08;
  if(left<=w.lo||right>=w.hi||bottom<=w.bottom||top>=w.top)continue;
  let visible=false;
  for(const [x1,x2,y1,y2] of w.holes){
   if(left>x2||right<x1||top<y1||bottom>y2)continue;
   opening.copy(w.box);
   const base=e[w.side?14:12];
   opening.min[u]=base+Math.max(left,x1);
   opening.max[u]=base+Math.min(right,x2);
   opening.min.y=Math.max(bottom,y1);
   opening.max.y=Math.min(top,y2);
   if(frustum.intersectsBox(opening.expandByScalar(.08))){visible=true;break}
  }
  if(!visible)return true;
 }
 return false;
}
