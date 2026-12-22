// Portals are measured along clear segments of the four public trunk roads.
export const passages=[
 ['northBridge','Clockwork Bridge','Workshop Quarter',2,27,8],
 ['firWalk','Lanternwood Trail','Reindeer & Woodland',2,15,10],
 ['iceWalk','Glacier Passage','Snow & Ice',1,14,8],
 ['sugarWalk','Peppermint Walk','Gingerbread Neighborhood',0,38,9]
];
export const bend=t=>Math.abs(t)<10?1.4*Math.sin(t*Math.PI/10)*Math.cos(t*Math.PI/20)**2:0;
export function frame(route,i){
 const [key,name,destination,j,offset,half]=passages[i],a=route.points[j],b=route.points[j+1];
 const length=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length;
 const yaw=Math.atan2(-dx,-dz);
 const at=(u,t)=>[a[0]+dx*(offset+t)-dz*u,a[1]+dz*(offset+t)+dx*u];
 return {key,name,destination,half,yaw,at};
}
export function windTrail(routes){
 const route=routes[1],f=frame(route,1),curve=[];
 for(let t=-10;t<=10;t++)curve.push(f.at(bend(t),t));
 route.passageFrame=f;route.points.splice(3,0,...curve);
}
