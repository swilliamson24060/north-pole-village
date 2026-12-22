import * as T from './vendor/three.module.js';
import {RoundedBoxGeometry} from './vendor/addons/geometries/RoundedBoxGeometry.js';
import {worldUV} from './materials.js';

import {createDoorCloser} from './door-closer.js?v=doors-1';

export function createCourtyardExit(root,collide,m){
 const entry=new T.Group();entry.position.set(7,0,-2.7);entry.rotation.y=-Math.PI/2;root.add(entry);
 function mesh(geo,mat,x,y,z,parent=entry){const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
 function box(w,h,d,mat,x,y,z,parent=entry){const g=new RoundedBoxGeometry(w,h,d,2,Math.min(.025,w*.1,h*.1,d*.1));if(mat.userData.tile)worldUV(g,mat.userData.tile);return mesh(g,mat,x,y,z,parent)}
 function plaque(text,sub,x,y,z,parent=entry){const c=document.createElement('canvas');c.width=1024;c.height=220;const g=c.getContext('2d');g.fillStyle='#254c3d';g.fillRect(0,0,1024,220);g.strokeStyle='#cab781';g.lineWidth=7;g.strokeRect(10,10,1004,200);g.textAlign='center';g.fillStyle='#f7e9bd';g.font='bold 57px Georgia';g.fillText(text,512,97);g.font='26px Georgia';g.fillText(sub,512,158);const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return mesh(new T.PlaneGeometry(2.25,.48),new T.MeshStandardMaterial({map,emissive:'#375141',emissiveIntensity:.12,roughness:.8,side:T.DoubleSide}),x,y,z,parent)}
 // Full-height opening, with a leaf that swings toward the outside courtyard.
 for(const x of [-.08,2.18])box(.15,3.5,.42,m.beam,x,1.75,0);box(2.42,.19,.42,m.beam,1.05,3.5,0);
 const leaf=new T.Group();entry.add(leaf);box(2.1,3.25,.12,m.green,1.05,1.7,0,leaf);for(const x of [.26,1.05,1.84])box(.045,2.9,.025,m.brass,x,1.7,.071,leaf);
 box(1.5,.075,.095,m.iron,1.05,1.24,.14,leaf);for(const x of [.38,1.72])box(.10,.16,.12,m.brass,x,1.24,.095,leaf);
 box(.14,.30,.09,m.brass,1.8,1.45,-.11,leaf);plaque('FAMILY PASSAGE','MRS. CLAUS’S KITCHEN',1.05,3.58,.35);
 box(.2,.5,.21,m.iron,1.05,3.88,-.33);const exteriorSign=plaque('SANTA’S WORKSHOP','TOYMAKERS AT WORK',1.05,3.58,-.46);exteriorSign.rotation.y=Math.PI;
 collide(7,-1.65,.20,2.1,{door:'side'});
 // This doorway opens into the enclosed family gallery. Outdoor walks use the public front doors.
 const lamp=new T.PointLight('#ffd598',5,7,2);lamp.position.set(8.1,3.5,-1.65);root.add(lamp);
 box(.32,.45,.32,m.glass,7.43,3.45,-.18,root);box(.42,.06,.42,m.iron,7.43,3.72,-.18,root);
 let open=false;const closer=createDoorCloser({x:7,z:-1.65,yaw:-Math.PI/2,width:2.1});
 return {near(position,x,z){return Math.hypot(position.x-x-7,position.z-z+1.65)<2.8},prompt(){return `E · ${open?'Close':'Open'} the workshop passage door`},toggle(){closer.reset();open=!open;return open?'The covered passage leads to Mrs. Claus’s kitchen.':'The workshop passage door is closed.'},blocked(){return !open||leaf.rotation.y<1.3},update(dt,position){open=closer.update(dt,position,open);leaf.rotation.y=T.MathUtils.damp(leaf.rotation.y,open?Math.PI/2:0,7,dt);document.documentElement.dataset.courtyardExit=open?'open':'closed'}};
}
