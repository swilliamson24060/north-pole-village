// Shared by walk-through doors. Positions use the doorway's parent coordinates.
export function createDoorCloser({x,z,yaw=0,width,swing=width}){
 const cos=Math.cos(yaw),sin=Math.sin(yaw),radius=.55;
 let previous=null,pending=false,clearFor=0,closing=false,closingFor=0;
 const point=p=>{const dx=p.x-x,dz=p.z-z;return {along:dx*cos-dz*sin,across:dx*sin+dz*cos}};
 const unsafe=p=>Math.abs(p.along)<width/2+radius&&Math.abs(p.across)<swing+radius;
 function reset(){previous=null;pending=false;clearFor=0;closing=false;closingFor=0}
 return {reset,update(dt,position,open){
  if(!position)return open;
  const p=point(position);
  // A landmark jump is not a walk through a doorway.
  if(previous&&Math.hypot(p.along-previous.along,p.across-previous.across)>6)reset();
  if(closing){
   if(unsafe(p)){closing=false;pending=true;clearFor=0;open=true}
   else {closingFor+=dt;if(closingFor>=1)closing=false;previous=p;return false}
  }
  if(!open){reset();return false}
  if(previous&&previous.across*p.across<=0&&previous.across!==p.across){
   const fraction=previous.across/(previous.across-p.across);
   const atThreshold=previous.along+(p.along-previous.along)*fraction;
   if(Math.abs(atThreshold)<=width/2+.1)pending=true;
  }
  previous=p;
  if(pending){
   clearFor=unsafe(p)?0:clearFor+dt;
   if(clearFor>=.25){pending=false;closing=true;closingFor=0;return false}
  }
  return true;
 }};
}
