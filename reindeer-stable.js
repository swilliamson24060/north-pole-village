import {behindStableFront} from './stable-sightline.js';
import {surfaceTexture} from './surface-source.js';
import {practiceLane} from './paddock.js?v=hooves1';
import * as T from './vendor/three.module.js';
import {RoundedBoxGeometry} from './vendor/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from './vendor/addons/utils/BufferGeometryUtils.js';
import {GLTFLoader} from './vendor/addons/loaders/GLTFLoader.js';
import {pbr,worldUV,snowMaterial} from './materials.js';
import {evergreen,drift} from './scenery.js';
import {clone as cloneSkeleton} from './vendor/addons/utils/SkeletonUtils.js';
import {createReindeerLife} from './reindeer-life.js?v=stance-3';
import {frostGlass,furnishStable,fitSupplies} from './stable-life.js?v=keeper5';

import {createDoorCloser} from './door-closer.js?v=doors-1';

export const reindeerStableFootprint=(x,z)=>(xx,zz)=>xx>x-25&&xx<x+11&&zz>z-12&&zz<z+19;
export function createReindeerStable(scene,x,z,obstacles){
 const root=new T.Group();root.position.set(x,0,z);scene.add(root);for(const side of [-1,1])for(const zz of [-3.8,3.8]){
 const wash=new T.PointLight('#ffdca8',5.2,6,1.8);wash.position.set(side*2.85,3.05,zz);root.add(wash)
}
let seed=4053;const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
 const mat=(color,roughness=.8,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const oak=pbr('floor','#b39a70',1.8),timber=pbr('wood','#75543d',2),stone=pbr('stone','#aba797',2.1),red=pbr('wood','#7b3d38',2),green=pbr('wood','#354b3c',2),ivory=mat('#cfc4a4'),iron=mat('#333e3b',.55,.55),brass=mat('#a88d53',.42,.7),snow=snowMaterial;
 red.bumpMap=red.map;red.bumpScale=.012;red.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb = vec3(0.19,0.052,0.040) * (0.7 + dot(sampledDiffuseColor.rgb,vec3(0.333)) * 2.2);')};red.customProgramCacheKey=()=> 'stable-red-painted-wood';green.bumpMap=green.map;green.bumpScale=.012;green.map=null;
 const hayMap=surfaceTexture('./models/shared-textures/1f3eeb4a8d2640b6b4503da031063e0aac3355f6c0fc3fbd6877ea49e753b656.jpg');hayMap.colorSpace=T.SRGBColorSpace;hayMap.wrapS=hayMap.wrapT=T.RepeatWrapping;hayMap.anisotropy=8;const hay=new T.MeshStandardMaterial({map:hayMap,bumpMap:hayMap,bumpScale:.022,color:'#bdac78',roughness:1});hay.userData.tile=.9;
 const water=new T.MeshStandardMaterial({color:'#597d7d',metalness:.15,roughness:.3});
 function mesh(geo,m,xx=0,yy=0,zz=0,parent=root){const o=new T.Mesh(geo,m);o.position.set(xx,yy,zz);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
 function box(w,h,d,m,xx,yy,zz,parent=root,r=.025){const g=new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/5,h/5,d/5));if(m.userData.tile)worldUV(g,m.userData.tile);return mesh(g,m,xx,yy,zz,parent)}
 function ball(r,m,xx,yy,zz,parent=root){return mesh(new T.SphereGeometry(r,16,10),m,xx,yy,zz,parent)}
 function tube(points,r,m,parent=root){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),32,r,8,false),m,0,0,0,parent)}
 function pole(a,b,r,m,parent=root){const va=new T.Vector3(...a),vb=new T.Vector3(...b),o=mesh(new T.CylinderGeometry(r,r,va.distanceTo(vb),12),m,...va.clone().add(vb).multiplyScalar(.5).toArray(),parent);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),vb.sub(va).normalize());return o}
 function collide(xx,zz,w,d,extra={}){obstacles.push({x:x+xx,z:z+zz,w:w/2,d:d/2,...extra})}
 function sign(title,sub,w,h,xx,yy,zz,parent=root){const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const g=c.getContext('2d');g.fillStyle='#2a463b';g.fillRect(0,0,c.width,c.height);g.strokeStyle='#d1b67a';g.lineWidth=7;g.strokeRect(12,12,c.width-24,c.height-24);g.textAlign='center';g.fillStyle='#f2dfae';let fs=Math.round(c.height*.30);g.font=`bold ${fs}px Georgia`;while(g.measureText(title).width>930){fs--;g.font=`bold ${fs}px Georgia`}g.fillText(title,512,c.height*.46);g.font=`${Math.round(c.height*.12)}px Georgia`;g.fillText(sub,512,c.height*.76,925);const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,roughness:.8,side:T.DoubleSide}),xx,yy,zz,parent)}
 function lathe(points,m,xx,yy,zz,parent=root){return mesh(new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),32),m,xx,yy,zz,parent)}
 function bale(xx,yy,zz,rotation=0){const g=new T.Group();g.position.set(xx,yy,zz);g.rotation.y=rotation;root.add(g);box(1.10,.64,.68,hay,0,.32,0,g,.07);for(const s of [-1,1]){tube([[s*.33,.02,-.35],[s*.33,.64,-.35],[s*.33,.66,.35],[s*.33,.02,.35]],.009,ivory,g)}return g}
 function bucket(xx,yy,zz,m=iron){const g=new T.Group();g.position.set(xx,yy,zz);root.add(g);lathe([[.15,0],[.20,.015],[.225,.40],[.21,.43],[.195,.40],[.17,.04]],m,0,0,0,g);tube([[-.21,.35,0],[-.20,.61,0],[0,.68,0],[.20,.61,0],[.21,.35,0]],.012,iron,g);mesh(new T.CircleGeometry(.19,32),water,0,.33,0,g).rotation.x=-Math.PI/2;return g}
 const floorMat=pbr('floor','#a89372',1.3);floorMat.color.setRGB(1.35,1.18,.97);box(14,.14,18,floorMat,0,.025,0);box(3.65,.06,18.4,stone,0,.12,0);
 // A real shell, with a broad center aisle and separate front and rear openings.
 for(const side of [-1,1]){box(.28,5.7,18,timber,side*7,2.9,0);box(.39,.64,18,stone,side*7,.32,0);for(let i=0;i<7;i++){box(.22,5.75,.24,timber,side*6.80,2.93,-8.6+i*2.86)}for(let i=0;i<28;i++)box(.027,4.95,.027,red,side*7.16,3.2,-8.75+i*.65)}
 for(const end of [-1,1]){for(const side of [-1,1]){box(4.88,5.7,.30,red,side*4.56,2.9,end*9);box(4.88,.6,.43,stone,side*4.56,.3,end*9);collide(side*4.56,end*9,4.88,.3)}box(4.3,2.1,.30,red,0,4.72,end*9);box(14,.22,.45,timber,0,5.67,end*9);for(const side of [-1,1])box(.25,3.9,.42,timber,side*2.2,1.95,end*9.08)}
 collide(-7,0,.28,18);collide(7,0,.28,18);
 const roofY=xx=>8.6-3.3*(Math.abs(xx)/7.8)+.2*(xx/7.8)**2;
 function roofSurface(offset,m){const g=new T.PlaneGeometry(15.8,20.2,64,40);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const xx=p.getX(i),zz=p.getZ(i);p.setY(i,roofY(xx)+offset+Math.sin(zz*1.7+xx*.9)*.024)}g.computeVertexNormals();worldUV(g,2);return mesh(g,m)}
 roofSurface(.20,snow);const lining=pbr('floor','#c6b48c',2.5);lining.side=T.DoubleSide;roofSurface(-.12,lining);
 for(const end of [-1,1]){const shape=new T.Shape();shape.moveTo(-7,5.4);shape.lineTo(7,5.4);for(let i=48;i>=0;i--){const xx=-7+i/48*14;shape.lineTo(xx,roofY(xx)+.02)}shape.closePath();mesh(new T.ShapeGeometry(shape),new T.MeshStandardMaterial({color:'#733d34',map:red.bumpMap,normalMap:red.normalMap,side:T.DoubleSide,roughness:.9}),0,0,end*9.03);for(const side of [-1,1]){const pts=[];for(let i=0;i<=32;i++){const xx=side*i/32*7.9;pts.push([xx,roofY(xx)+.05,end*10.1])}tube(pts,.15,timber);tube(pts.map(p=>[p[0],p[1]+.22,p[2]]),.14,snow)}}
 // Exposed trusses follow the roof slope instead of cutting through the ceiling.
 for(const zz of [-7.6,-3.8,0,3.8,7.6]){box(13.6,.19,.24,timber,0,5.38,zz);for(const side of [-1,1]){pole([0,8.27,zz],[side*6.8,5.53,zz],.10,timber);pole([0,5.50,zz],[side*4.3,6.6,zz],.065,timber)}pole([0,5.45,zz],[0,8.22,zz],.08,timber)}
 // Tall frosted casements and deep green interior boarding make each stall warm and legible.
 const pane=new T.MeshStandardMaterial({map:frostGlass(),color:'#c7d8e2',emissive:'#7695ac',emissiveIntensity:.08,roughness:.72});
 for(const side of [-1,1])for(const zz of [-6.4,-2.6,1.2,5.0]){box(.07,1.45,2.1,green,side*6.80,.95,zz);box(.09,1.72,1.5,timber,side*6.79,3.25,zz);box(.10,1.49,1.28,pane,side*6.72,3.25,zz);box(.15,.045,1.32,ivory,side*6.65,3.25,zz);box(.15,1.5,.045,ivory,side*6.65,3.25,zz);box(.30,.10,1.72,timber,side*6.65,2.35,zz)}
 // Front casements, lower cross-bracing and narrow board battens give the barn a crafted facade.
 for(const side of [-1,1]){const xx=side*4.7;box(1.96,2.05,.13,timber,xx,3.10,9.24);box(1.72,1.81,.09,pane,xx,3.10,9.33);box(.055,1.82,.09,ivory,xx,3.10,9.40);box(1.76,.055,.09,ivory,xx,3.10,9.40);box(2.16,.12,.48,oak,xx,2.02,9.26);box(.24,5.50,.24,timber,side*6.86,2.86,9.18);pole([xx-.86,.84,9.21],[xx+.86,1.83,9.21],.045,oak);pole([xx-.86,1.83,9.215],[xx+.86,.84,9.215],.045,oak)}
 for(let i=0;i<37;i++){const xx=-6.83+i*.38;if(Math.abs(xx)>2.3)box(.022,4.70,.024,red,xx,3.18,9.18)}
 const names=['Dasher','Dancer','Prancer','Vixen','Comet','Cupid','Donner','Blitzen'],stallZ=[5.0,1.2,-2.6,-6.4],actors=[],stallPositions=[];
 for(const side of [-1,1])for(let row=0;row<4;row++){const zz=stallZ[row],i=(side<0?0:4)+row;stallPositions.push({side,z:zz,name:names[i],index:i});
  box(4.68,.075,3.63,hay,side*4.43,.13,zz);for(const edge of [-1,1]){box(4.73,1.05,.095,green,side*4.43,.69,zz+edge*1.84);box(4.74,.09,.12,oak,side*4.43,1.26,zz+edge*1.84);for(let k=0;k<6;k++)pole([side*(2.20+k*.82),1.29,zz+edge*1.84],[side*(2.20+k*.82),1.72,zz+edge*1.84],.022,iron)}
  const gate=new T.Group();gate.position.set(side*1.99,0,zz);gate.rotation.y=side>0?-Math.PI/2:Math.PI/2;root.add(gate);box(3.52,.89,.10,green,0,.62,0,gate);for(const y of [1.10,1.46])box(3.56,.075,.09,oak,0,y,0,gate);for(const a of [-1,1])box(.11,1.57,.14,timber,a*1.77,.82,0,gate);box(.15,.13,.07,brass,1.35,1.04,.09,gate);
  const plaque=sign(names[i],i===4?'OUT IN THE PADDOCK':'NORTH POLE SLEIGH TEAM',1.18,.29,0,.78,.07,gate);
  collide(side*4.45,zz,4.9,3.65);
  box(.59,.16,1.04,oak,side*2.65,.73,zz-.55);box(.45,.10,.91,hay,side*2.65,.83,zz-.55);for(const s of [-1,1])box(.55,.65,.06,green,side*2.65,.40,zz-.55+s*.4);
  bucket(side*6.2,.19,zz+1.12);for(let j=0;j<8;j++){const geo=new T.PlaneGeometry(.17,.012);const stalk=mesh(geo,ivory,side*(2.7+random()*3.7),.181,zz+(random()-.5)*3.3);stalk.rotation.set(-Math.PI/2,0,random()*6.28)}
 }
 // A compact hay loft at the rear keeps the exit and the center aisle open below.
 for(const side of [-1,1]){box(4.65,.15,3.8,oak,side*4.38,4.40,-6.8);for(let i=0;i<5;i++){pole([side*(2.35+i*.9),4.5,-4.9],[side*(2.35+i*.9),5.17,-4.9],.035,timber)}box(4.65,.08,.08,timber,side*4.38,5.17,-4.9);for(let i=0;i<3;i++)bale(side*(3+i*.95),4.48,-6.6,.03*i)}
 for(const side of [-1,1]){bale(side*3.55,5.12,-6.1,.06*side);bale(side*5.0,5.12,-6.8,-.08*side);bale(side*5.9,4.48,-7.4,.1*side)}
 // Tack and feed alcoves flank the front door without occupying the door swing.
 box(2.65,.11,.82,oak,4.9,1.16,8.35);for(const a of [-1,1])for(const b of [-1,1])box(.09,1.02,.09,green,4.9+a*1.18,.62,8.35+b*.30);collide(4.9,8.35,2.65,.82);
 box(2.5,1.75,.08,green,-4.85,2.6,8.82);sign('SLEIGH TACK','BRUSHED  ·  POLISHED  ·  READY',2.2,.43,-4.85,3.70,8.75).rotation.y=Math.PI;
 bale(-6.2,.08,7.6,.06);collide(-6.2,7.6,1.2,.8);collide(-4.52,7.68,.95,.78);collide(6.5,7.75,.7,1.65);
 // Warm lanterns use small shades and local light rather than luminous ceiling boards.
 const lanternGlow=new T.MeshStandardMaterial({color:'#ffe2aa',emissive:'#f3bb62',emissiveIntensity:1.0,roughness:.4});
 for(const zz of [-5.5,0,5.5]){pole([0,5.28,zz],[0,4.65,zz],.014,iron);box(.38,.55,.38,lanternGlow,0,4.36,zz);for(const a of [-1,1])for(const b of [-1,1])box(.022,.59,.022,iron,a*.20,4.36,zz+b*.20);mesh(new T.ConeGeometry(.35,.22,4),green,0,4.75,zz).rotation.y=Math.PI/4;box(.48,.07,.48,iron,0,4.04,zz);const light=new T.PointLight('#ffdeb0',32,13,1.8);light.position.set(0,4.0,zz);root.add(light)}
 for(const end of [-1,1])for(const side of [-1,1]){box(.28,.49,.28,lanternGlow,side*2.7,2.8,end*9.30);const light=new T.PointLight('#ffd49a',4,5,2);light.position.set(side*2.7,2.8,end*9.7);root.add(light)}
 // Two task lamps illuminate the furnished entry without filling the aisle.
 for(const xx of [-3.02,3.02]){box(.16,.46,.16,lanternGlow,xx,2.92,8.57);box(.25,.035,.25,iron,xx,2.67,8.57);box(.25,.035,.25,green,xx,3.17,8.57);tube([[xx,3.22,8.72],[xx,3.22,8.57]],.018,iron);const lamp=new T.PointLight('#ffe1b3',11,6,1.8);lamp.position.set(xx,2.75,8.12);root.add(lamp)}
 const furnishings=furnishStable(root,{oak,iron,brass,ivory,green,red,mesh,box,tube});
 const careLoader=new GLTFLoader();let careCount=0;const loadCare=(file,position)=>careLoader.loadAsync(`./models/stable/${file}.glb?v=motion-3`).then(gltf=>{const g=gltf.scene;g.position.set(...position);g.traverse(o=>{if(o.isMesh){if(file==='stable-care')fitSupplies(o);o.castShadow=o.receiveShadow=true;for(const m of(Array.isArray(o.material)?o.material:[o.material])){if(m.map)m.map.anisotropy=8;if(/leaf/i.test(m.name))m.side=T.DoubleSide;if(m.name==='Natural carrot skin'){m.bumpMap=m.map;m.bumpScale=.0009}}}});root.add(g);careCount++;document.documentElement.dataset.stableCare=careCount===2?'ready':'loading'}).catch(e=>{document.documentElement.dataset.stableCare='failed';console.error('The stable furnishings could not load.',e)});
 const careReady=Promise.all([loadCare('carrot-basket',[3.95,1.23,8.27]),loadCare('stable-care',[0,0,0])]);
 // Detailed front identity, loft shutters, a copper weather vane, snow trim and holiday greenery.
 sign('THE REINDEER STABLE','NORTH POLE  ·  HOME OF THE SLEIGH TEAM',5.7,.98,0,5.04,9.25);box(5.94,1.12,.12,timber,0,5.04,9.17);
 box(2.0,1.5,.12,green,0,6.75,9.10);for(const side of [-1,1]){box(.06,1.4,.08,ivory,side*.49,6.75,9.19);pole([side*.91,6.10,9.20],[side*.10,7.40,9.20],.035,ivory)}
 pole([0,8.8,-1],[0,10.1,-1],.025,brass);pole([-.65,9.8,-1],[.65,9.8,-1],.016,brass);mesh(new T.ConeGeometry(.10,.28,3),brass,.68,9.8,-1).rotation.z=-Math.PI/2;
 const firMap=surfaceTexture('./models/fireplace/fir-spray.png');firMap.colorSpace=T.SRGBColorSpace;const fir=new T.MeshStandardMaterial({map:firMap,alphaTest:.55,side:T.DoubleSide,color:'#b3c2a5',roughness:.95});for(let i=0;i<50;i++){const xx=-6.75+i/49*13.5,yy=4.4+.3*Math.cos(xx*.4);const leaf=mesh(new T.PlaneGeometry(.42,.27),fir,xx,yy,9.27);leaf.rotation.z=Math.sin(i*2)*.3;leaf.castShadow=false;leaf.userData.excludeAO=true;if(i%7===0)ball(.035,red,xx,yy-.08,9.31)}
 for(const side of [-1,1])for(let i=0;i<20;i++){const len=.17+random()*.38;mesh(new T.ConeGeometry(.035,len,7),new T.MeshStandardMaterial({color:'#c7dde0',transparent:true,opacity:.55,roughness:.2}),side*7.8,roofY(7.8)-len/2,-9.8+i*1.02).rotation.z=Math.PI}
 for(let row=0;row<13;row++)for(let col=0;col<5;col++)box(.57,.045,.60,stone,(col-2)*.60,.04,9.5+row*.64);
 for(const side of [-1,1]){evergreen(root,side*8.6,10.3,4.4,true);drift(root,side*7.2,.03,10.3,1.5,.3,1);}
 // Both ends have broad independently working double doors.
 function barnDoor(end){const frame=new T.Group();frame.position.set(0,0,end*9.10);if(end<0)frame.rotation.y=Math.PI;root.add(frame);const leaves=[];for(const side of [-1,1]){const leaf=new T.Group();leaf.position.x=side*2.1;frame.add(leaf);const mid=-side*1.05;box(2.1,3.54,.14,green,mid,1.85,0,leaf);for(const yy of [.37,3.36])box(1.98,.12,.07,oak,mid,yy,.105,leaf);pole([mid-.83,.43,.11],[mid+.83,3.29,.11],.045,oak,leaf);box(.08,.34,.07,brass,-side*.16,1.67,.14,leaf);leaves.push({leaf,side})}let open=false;const closer=createDoorCloser({x:0,z:end*9.1,width:4.2,swing:2.1});const api={end,get shut(){return !open&&Math.abs(leaves[0].leaf.rotation.y)<.001},get isOpen(){return open},toggle(){closer.reset();open=!open;return `${end>0?'Front':'Rear'} stable doors ${open?'open':'closed'}.`},blocked(){return !open||Math.abs(leaves[0].leaf.rotation.y)<1.3},update(dt,p){open=closer.update(dt,p,open);leaves.forEach(({leaf,side})=>leaf.rotation.y=T.MathUtils.damp(leaf.rotation.y,open?side*Math.PI/2:0,6,dt))}};collide(0,end*9.1,4.2,.16,{isBlocked:()=>api.blocked()});if(end<0){const marker=sign('REAR EXIT','KEEP THE AISLE CLEAR',2.5,.45,0,4.0,-8.80);marker.rotation.y=0}return api}
 const front=barnDoor(1),rear=barnDoor(-1);box(4.1,.055,3.5,stone,0,.04,-10.65);
 // An open-air training paddock sits beside the stable, replacing its old cabin placeholder.
 for(const zz of [-9,9])for(let i=0;i<=5;i++){const xx=-23+i*3;box(.16,1.45,.16,timber,xx,.75,zz);ball(.11,snow,xx,1.49,zz)}
 for(const xx of [-23,-8])for(let i=1;i<6;i++){const zz=-9+i*3;box(.16,1.45,.16,timber,xx,.75,zz);ball(.11,snow,xx,1.49,zz)}
 for(const zz of [-9,9])for(const yy of [.58,1.10]){if(zz<0)box(15,.10,.075,oak,-15.5,yy,zz);else{box(6,.10,.075,oak,-20,yy,zz);box(6,.10,.075,oak,-11,yy,zz)}}for(const xx of [-23,-8])for(const yy of [.58,1.10])box(.075,.10,18,oak,xx,yy,0);
 for(const xx of [-17.15,-13.85]){box(.18,2.92,.18,timber,xx,1.48,9);ball(.14,snow,xx,2.98,9)}box(3.62,.16,.24,timber,-15.5,2.86,9);box(3.67,.11,.29,snow,-15.5,2.97,9);
 collide(-15.5,-9,15,.1);collide(-23,0,.1,18);collide(-8,0,.1,18);collide(-20,9,6,.1);collide(-11,9,6,.1);
 const paddockGate=new T.Group();paddockGate.position.set(-17,0,9);root.add(paddockGate);for(const yy of [.58,1.1])box(3,.10,.09,green,1.5,yy,0,paddockGate);pole([.1,.58,.02],[2.9,1.10,.02],.035,green,paddockGate);let gateOpen=false;const gateCloser=createDoorCloser({x:-15.5,z:9,width:3});collide(-15.5,9,3,.12,{isBlocked:()=>!gateOpen||Math.abs(paddockGate.rotation.y)<1.3});sign('TRAINING PADDOCK','STAR RUN TO THE LEFT',3.4,.53,-15.5,2.57,9.15);bale(-18.4,.06,-7.64,.05);bucket(-18.9,.08,-7);
 const lane=practiceLane(root,{mesh,box,pole,tube,ball,sign,collide,oak,green,ivory,brass,red,snow,iron});
 // A warm paddock lantern keeps the winter coat readable against the blue twilight.
 box(.13,3.15,.13,timber,-11.5,1.59,1);pole([-11.5,3.13,1],[-12.1,3.13,1],.035,iron);pole([-12.1,3.13,1],[-12.1,2.98,1],.018,iron);box(.25,.38,.25,new T.MeshStandardMaterial({color:'#e6cfa6',emissive:'#c49c61',emissiveIntensity:.10,roughness:.5}),-12.1,2.75,1);for(const a of [-1,1])for(const b of [-1,1])box(.018,.40,.018,iron,-12.1+a*.135,2.75,1+b*.135);mesh(new T.ConeGeometry(.24,.17,4),green,-12.1,3.02,1).rotation.y=Math.PI/4;box(.34,.05,.34,iron,-12.1,2.53,1);const paddockLantern=new T.PointLight('#ffdda8',30,14,1.8);paddockLantern.position.set(-12.1,2.5,1);root.add(paddockLantern);
 // Load the separately authored, fur-textured model once, then share its geometry among the team.
 const movingObstacle={x:x-15.5,z:z-1.7,w:.6,d:1.4};obstacles.push(movingObstacle);
 let model=null,carrots=0,motionSampleAt=0;const viewerLocal=new T.Vector3();
 const modelReady=new GLTFLoader().loadAsync('./models/stable/reindeer-animated.glb?v=stance-3').then(gltf=>{
  model=gltf.scene;model.traverse(o=>{if(o.isMesh){
   // Fit the shared bind pose before cloning. Keep the bells round.
   if(o.material.name==='Sleigh leather'){
    o.geometry.scale(.71,1,1.19);
    o.geometry.translate(0,0,-.85*.19);
    o.material.side=T.DoubleSide;
   }
   if(o.material.name==='Aged sleigh brass'){
    o.geometry.computeBoundingBox();
    const x=o.geometry.boundingBox.getCenter(new T.Vector3()).x;
    o.geometry.translate(-x*.32,0,.055-.3*Math.abs(x));
   }
   o.castShadow=o.receiveShadow=true;for(const m of(Array.isArray(o.material)?o.material:[o.material])){if(m.name==='Winter fur'){m.bumpMap=m.map;m.bumpScale=.007;m.roughness=1}if(m.map)m.map.anisotropy=8}}});
  stallPositions.forEach((s,i)=>{const g=cloneSkeleton(model),isPaddock=i===4;g.position.set(isPaddock?-15.5:s.side*4.43,isPaddock?0:.19,isPaddock?-1.7:s.z);g.rotation.y=isPaddock?.2:s.side>0?-Math.PI/2:Math.PI/2;g.scale.setScalar([.96,1,.97,.92,1.02,.94,1,.98][i]);g.userData.reindeerRig=true;
  if(!isPaddock){
   const eye=new T.Vector3();
   g.behindStable=camera=>behindStableFront(g.position.x,g.position.z,eye.copy(camera.position).sub(root.position),front.shut);
  }
  root.add(g);const life=createReindeerLife(g,gltf.animations,{index:i,isPaddock,side:s.side});actors.push({...s,group:g,life,isPaddock,fedUntil:0})});document.documentElement.dataset.reindeer='ready';return model;
 }).catch(e=>{document.documentElement.dataset.reindeer='failed';console.error('The reindeer asset could not load.',e);return null});
 // Batch the static architecture without touching doors, animals, or transparent foliage.
 const batches=new Map();for(const o of [...root.children]){if(!o.isMesh||o.material.transparent||o.material.alphaTest)continue;o.updateMatrix();const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();geo.applyMatrix4(o.matrix);for(const a of Object.keys(geo.attributes))if(!['position','normal','uv'].includes(a))geo.deleteAttribute(a);if(!geo.attributes.uv)geo.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(geo.attributes.position.count*2),2));if(!batches.has(o.material))batches.set(o.material,[]);batches.get(o.material).push(geo);root.remove(o)}for(const [m,gs]of batches){const geo=mergeGeometries(gs,false);if(geo)mesh(geo,m);gs.forEach(g=>g.dispose())}
 const local=position=>({x:position.x-x,z:position.z-z});
 function target(position,camera){const p=local(position);if(Math.hypot(p.x,p.z-9.3)<3.2)return {type:'front'};if(Math.hypot(p.x,p.z+9.3)<3.2)return {type:'rear'};if(Math.hypot(p.x+15.5,p.z-9)<3.1)return {type:'gate'};if(Math.hypot(p.x-3.95,p.z-8.27)<1.8)return {type:'carrot'};let best=null,dist=2.8;const forward=new T.Vector3();if(camera)camera.getWorldDirection(forward);for(const a of actors){const tx=a.isPaddock?a.group.position.x+Math.sin(a.group.rotation.y)*1.05:a.side*2.8,tz=a.isPaddock?a.group.position.z+Math.cos(a.group.rotation.y)*1.05:a.z,dx=tx-p.x,dz=tz-p.z,d=Math.hypot(dx,dz);if(d<dist&&(!camera||(dx*forward.x+dz*forward.z)/d>.35)){best=a;dist=d}}return best?{type:'animal',animal:best}:null}
 function prompt(position,camera){const hint=lane.prompt(local(position));if(hint)return hint;const t=target(position,camera);if(!t)return null;if(t.type==='front'||t.type==='rear')return `E · ${(t.type==='front'?front:rear).isOpen?'Close':'Open'} the ${t.type} stable doors`;if(t.type==='gate')return `E · ${gateOpen?'Close':'Open'} the paddock gate`;if(t.type==='carrot')return 'E · Take three carrots';return carrots>0?`E · Offer a carrot to ${t.animal.name}`:`${t.animal.name} · Take a carrot from the feed corner`}
 return {root,x,z,ready:Promise.all([modelReady,careReady]),cometView(){const a=actors.find(a=>a.isPaddock);if(!a)return null;const p=a.group.position;let cx=T.MathUtils.clamp(p.x+Math.sin(a.group.rotation.y)*3.6+Math.cos(a.group.rotation.y)*2.8,-22.3,-8.7),cz=T.MathUtils.clamp(p.z+Math.cos(a.group.rotation.y)*3.6-Math.sin(a.group.rotation.y)*2.8,-8.3,8.3);if(Math.hypot(cx+11.5,cz-1)<1.1)cx=T.MathUtils.clamp(cx+1.4,-22.3,-8.7);if(Math.hypot(cx+18.4,cz+7.64)<1.1)cz+=1.4;return {x:x+cx,z:z+cz,yaw:Math.atan2(cx-p.x,cz-p.z),pitch:-.12,message:'Comet · Walking, grazing and enjoying the snow'}},inside(position){const p=local(position);return Math.abs(p.x)<6.9&&Math.abs(p.z)<9},inPaddock(position){const p=local(position);return p.x>-23.3&&p.x<-7.7&&Math.abs(p.z)<9.4},containsFootprint:reindeerStableFootprint(x,z),prompt,
 interact(position,camera){const t=target(position,camera);if(!t)return null;if(t.type==='front')return front.toggle();if(t.type==='rear')return rear.toggle();if(t.type==='gate'){gateCloser.reset();gateOpen=!gateOpen;return `Paddock gate ${gateOpen?'open':'closed'}.`}if(t.type==='carrot'){carrots=3;return 'Three carrots in your pocket. Offer one to a reindeer.'}if(!carrots)return 'Pick up a carrot at the feed corner first.';carrots--;t.animal.fedUntil=performance.now()+6000;t.animal.life.feed();if(furnishings.markFed(t.animal.index))return "Eight golden hearts! Every reindeer has had an evening carrot.";return `${t.animal.name} crunches a carrot. ${carrots?`${carrots} left.`:'A little Christmas kindness.'}`},
 update(dt,t,viewer,toast){const walker=viewer?local(viewer):null;lane.update(dt,walker,toast);front.update(dt,walker);rear.update(dt,walker);gateOpen=gateCloser.update(dt,walker,gateOpen);document.documentElement.dataset.stableFrontDoor=front.isOpen?'open':'closed';document.documentElement.dataset.stableRearDoor=rear.isOpen?'open':'closed';document.documentElement.dataset.paddockGate=gateOpen?'open':'closed';paddockGate.rotation.y=T.MathUtils.damp(paddockGate.rotation.y,gateOpen?-Math.PI/2:0,6,dt);if(viewer)viewerLocal.set(viewer.x-x,viewer.y,viewer.z-z);const sample=t>motionSampleAt,motions=[];actors.forEach(a=>{const pose=a.life.update(dt,t,viewer?viewerLocal:null,sample);if(sample)motions.push({name:a.name,...pose});if(a.isPaddock){const p=a.group.position,yaw=a.group.rotation.y;movingObstacle.x=x+p.x;movingObstacle.z=z+p.z;movingObstacle.w=Math.abs(Math.cos(yaw))*.42+Math.abs(Math.sin(yaw))*1.20;movingObstacle.d=Math.abs(Math.sin(yaw))*.42+Math.abs(Math.cos(yaw))*1.20}});if(sample){motionSampleAt=t+1000;document.documentElement.dataset.reindeerMotion=JSON.stringify(motions)}document.documentElement.dataset.stableCarrots=String(carrots)}
 };
}
