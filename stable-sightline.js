// The stall floor is at .185. Enclose the full animated body, including
// antlers, in stable coordinates. The paddock has no such enclosure.
export function behindStableFront(x,z,eye,closed){
 const distance=eye.z-9;
 if(distance<35||eye.y<1.5||eye.y>2.5||Math.abs(eye.x)>22)return false;
 const side=Math.sign(x);
 // The front boards span 2.12..7, with jambs from 2.075. A shut leaf
 // extends to the centre. Stay clear of its seam and rounded edges.
 for(const depth of [z-2.35,z+2.35]){
  if(depth>=8.8)return false;
  for(const plane of [9,9.1]){
   const f=(eye.z-plane)/(eye.z-depth);
   const mid=side*(eye.x*(1-f)+x*f);
   const lo=mid-2.35*f,hi=mid+2.35*f;
   if(hi>=6.94||lo<=(closed ? .12 : 2.17))return false;
   // The lower wall has a stone plinth. Above the leaves the solid
   // header starts at 3.67, so never assume coverage of that joint.
   if(lo<=2.17&&eye.y*(1-f)+3.55*f>=3.58)return false;
  }
 }
 return true;
}
