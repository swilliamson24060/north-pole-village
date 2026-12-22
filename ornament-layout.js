// Shared by the room, its interaction, and clearance checks.
export const ORNAMENT_HOOK_X=[1.4,.3,2.5,3.6];
export const ORNAMENT_HOOK_Y=3.03;
export function atOrnamentWindow(p,x,z){const xx=p.x-x,zz=p.z-z;return xx>=-.9&&xx<=4.25&&zz>=2.3&&zz<=5.55}
export const ORNAMENT_PARCELS=[
 {x:-3.1,z:-5.40,scale:.34,variant:2,y:3.331},
 {x:-4.15,z:-5.44,scale:.40,variant:1,y:3.331+.03449367*.40},
 {x:3.8,z:-5.45,scale:.37,variant:3,y:3.331+.01255458*.37}
];
