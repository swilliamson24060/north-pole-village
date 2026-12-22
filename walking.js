// Small movement steps preserve speed on slow frames and prevent wall tunneling.
export function moveWalker(position,dx,dz,isBlocked,circles=[]){
 const count=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.07)),stepX=dx/count,stepZ=dz/count;
 for(let i=0;i<count;i++){
  let nx=position.x+stepX,nz=position.z+stepZ;
  // Project contact onto a round trunk so diagonal input glides along its edge.
  for(const c of circles){const x=nx-c.x,z=nz-c.z,distance=Math.hypot(x,z);if(distance<c.radius){
   const previousX=position.x-c.x,previousZ=position.z-c.z,previousLength=Math.hypot(previousX,previousZ);
   const normalX=distance>.00001?x/distance:previousLength?previousX/previousLength:1;
   const normalZ=distance>.00001?z/distance:previousLength?previousZ/previousLength:0;
   nx=c.x+normalX*(c.radius+.0001);nz=c.z+normalZ*(c.radius+.0001);
  }}
  if(!isBlocked(nx,nz)){position.x=nx;position.z=nz;continue}
  if(!isBlocked(nx,position.z))position.x=nx;
  if(!isBlocked(position.x,nz))position.z=nz;
 }
}
