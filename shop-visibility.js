import {Sphere} from './vendor/three.module.js';

// Test the whole projected bounding volume, never just its center. Only
// camera passes use this filter. The sun still sees all shadow casters.
export function shopVisibility(shops){
 const sphere=new Sphere();
 let planes=[],x,y,z;
 function hidden(object){
  if(!object.isMesh || object.isSkinnedMesh || object.morphTargetInfluences ||
     object.material?.isShaderMaterial || object.material?.displacementMap || Array.isArray(object.material))return false;
  const bounds=object.boundingSphere || object.geometry.boundingSphere;
  if(!bounds)return false;
  sphere.copy(bounds).applyMatrix4(object.matrixWorld);
  const c=sphere.center,r=sphere.radius+.025;
  for(const wall of planes){
   const {side,sign,distance,start,end,low,high,holes,u}=wall;
   const depth=sign*(side?c.x-x:c.z-z);
   if(depth-r<=distance)continue;
   // Project an enclosing cube onto the wall in its local coordinates.
   const near=distance/(depth-r),far=distance/(depth+r);
   const du=side?z-c.z:c.x-x,dy=c.y-y;
   const left=u+(du-r)*(du<r?near:far),right=u+(du+r)*(du>-r?near:far);
   if(left<=start+.04||right>=end-.04)continue;
   const bottom=y+(dy-r)*(dy<r?near:far),top=y+(dy+r)*(dy>-r?near:far);
   if(bottom<=low+.04||top>=high-.04)continue;
   // Rectangular envelopes include the arch, even when the door is shut.
   if(!holes.some(([a,b,l,h])=>right>=a-.04&&left<=b+.04&&top>=l-.04&&bottom<=h+.04))return true;
  }
  return false;
 }
 return camera=>{
  const p=camera.position;
  const shop=shops.find(s=>Math.abs(s.x-p.x)<12&&Math.abs(s.z-p.z)<12);
  const walls=shop?.root?.userData.solidWalls;
  if(!walls){camera.occluded=null;return}
  x=p.x;y=p.y;z=p.z;
  planes.length=0;
  for(const wall of walls){
   const side=wall.axis==='x';
   const delta=wall.fixed-(side?x-shop.x:z-shop.z);
   // Stay clear of the near clipping plane when walking through a door.
   if(Math.abs(delta)<.5)continue;
   planes.push({...wall,side,sign:Math.sign(delta),distance:Math.abs(delta),u:side?shop.z-z:x-shop.x});
  }
  camera.occluded=hidden;
 };
}
