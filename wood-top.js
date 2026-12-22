import * as T from './vendor/three.module.js';
export const TOP_PROFILES={acorn:{title:'Acorn',r:[0,0,.018,.052,.100,.173,.223,.235,.221,.185,.120,.058,.030,.026,.026,.040,.042,0]},bell:{title:'Bell',r:[0,0,.017,.060,.151,.231,.242,.225,.180,.125,.078,.040,.028,.026,.027,.041,.042,0]},pear:{title:'Pear',r:[0,0,.016,.038,.080,.126,.166,.199,.220,.213,.170,.102,.044,.027,.027,.040,.042,0]}};
export const TOP_HEIGHTS=[0,0,.03,.06,.10,.14,.18,.22,.26,.30,.34,.38,.42,.46,.50,.54,.58,.60];
export const TOP_WOODS={ash:{title:'Pale ash',color:'#cab78c'},cherry:{title:'Warm cherry',color:'#ae7652'},walnut:{title:'Dark walnut',color:'#795b46'}};
export const TOP_COLORS={red:{title:'Cranberry red',color:'#984d4c'},green:{title:'Forest green',color:'#416c5a'},blue:{title:'Winter blue',color:'#527e92'}};
export function topRecord(value){if(!value||!Number.isSafeInteger(value.completed)||value.completed<0)return null;return{completed:value.completed,profile:Object.hasOwn(TOP_PROFILES,value.profile)?value.profile:'acorn',wood:Object.hasOwn(TOP_WOODS,value.wood)?value.wood:'ash',color:Object.hasOwn(TOP_COLORS,value.color)?value.color:'red',step:Number.isInteger(value.step)&&value.step>=0&&value.step<=3?value.step:0,resting:value.resting===true}}
export function topRadius(id,y){const r=TOP_PROFILES[id]?.r||TOP_PROFILES.acorn.r;for(let i=1;i<TOP_HEIGHTS.length;i++)if(y<=TOP_HEIGHTS[i]&&TOP_HEIGHTS[i]>TOP_HEIGHTS[i-1])return T.MathUtils.lerp(r[i-1],r[i],T.MathUtils.clamp((y-TOP_HEIGHTS[i-1])/(TOP_HEIGHTS[i]-TOP_HEIGHTS[i-1]),0,1));return 0}
export const TOP_LATHE={x:-1.25,y:1.70,z:-.65},TOP_DISH={x:1.25,y:1.255,z:-.65};
export function topSupport(id,tilt){const r=TOP_PROFILES[id]?.r||TOP_PROFILES.acorn.r;let min=Infinity;for(let i=0;i<r.length;i++)min=Math.min(min,(TOP_HEIGHTS[i]-.30)*Math.cos(tilt)-(r[i]+.0025)*Math.abs(Math.sin(tilt)));return-min}
export function topSpinPose(id,age,reduced=false){const u=T.MathUtils.clamp(age/12,0,1),fall=T.MathUtils.smoothstep(u,.55,1),tilt=reduced?(u===1?1.40:0):.025*(1-fall)+1.40*fall,azimuth=reduced?.60:.60+(1-u)**2*Math.sin(age*.9)*.8,spin=reduced?0:120*(1-(1-u)**3);return{x:TOP_DISH.x+(reduced?0:Math.sin(age*1.4)*(1-u)**2*.08),z:TOP_DISH.z+(reduced?0:Math.sin(age*.8)*(1-u)**2*.06),y:TOP_DISH.y+topSupport(id,tilt),tilt,azimuth,spin}}
export function topTransferPose(age,reduced=false){const u=T.MathUtils.clamp((age-(reduced?0:.28))/(reduced?.15:2.8),0,1),move=reduced?1:T.MathUtils.smoothstep(u,.18,.78),lift=reduced?0:T.MathUtils.smoothstep(u,0,.18)*(1-T.MathUtils.smoothstep(u,.78,1))*.34;return{x:T.MathUtils.lerp(TOP_LATHE.x,TOP_DISH.x,move),y:T.MathUtils.lerp(TOP_LATHE.y,TOP_DISH.y+.30,move)+lift,z:TOP_LATHE.z,angle:T.MathUtils.lerp(-Math.PI/2,0,move),done:u===1}}
export function buildWoodTop(root,c){const{M,mesh,box,tube,beam,lathe,combine,staticRoot}=c;const cache=new Map(),wood=M.oak.clone();wood.color.set(TOP_WOODS.ash.color);wood.roughness=.84;wood.envMapIntensity=.06;wood.normalScale.set(.025,.025);const band=new T.MeshStandardMaterial({color:TOP_COLORS.red.color,roughness:.63,transparent:true,opacity:0,depthWrite:false}),gold=new T.MeshStandardMaterial({color:'#b9a16a',roughness:.70,metalness:.40});
 for(const[id,p]of Object.entries(TOP_PROFILES)){const points=TOP_HEIGHTS.map((y,i)=>new T.Vector2(p.r[i],y-.30)),target=new T.LatheGeometry(points,64),blankPoints=TOP_HEIGHTS.map((y,i)=>new T.Vector2(i===0||i===TOP_HEIGHTS.length-1?0:.245,y-.30)),geometry=new T.LatheGeometry(blankPoints,64);geometry.morphAttributes.position=[target.attributes.position.clone()];geometry.morphAttributes.normal=[target.attributes.normal.clone()];const bands=[];for(const[a,b]of[[.165,.190],[.285,.315]]){const pts=[];for(let i=0;i<=10;i++){const y=T.MathUtils.lerp(a,b,i/10);pts.push(new T.Vector2(topRadius(id,y)+.0025,y-.30))}bands.push(new T.LatheGeometry(pts,64))}cache.set(id,{geometry,target,bands})}
 const product=new T.Group();root.add(product);const body=mesh(cache.get('acorn').geometry,wood,0,0,0,product);body.morphTargetInfluences[0]=0;const stripes=cache.get('acorn').bands.map(g=>{const o=mesh(g,band,0,0,0,product);o.castShadow=false;return o});const nib=mesh(new T.ConeGeometry(.020,.030,20),gold,0,-.285,0,product);nib.rotation.z=Math.PI;nib.visible=false;
 const machine=new T.Group();machine.position.set(TOP_LATHE.x,0,TOP_LATHE.z);staticRoot.add(machine);const frame=M.walnut,paint=M.russet,tailstock=new T.Group();machine.add(tailstock);for(const xx of[-.98,.98])box(.16,.31,.54,paint,xx,1.37,0,xx>0?tailstock:machine);for(const zz of[-.20,.20])box(2.48,.10,.075,M.iron,0,1.44,zz,machine);for(const xx of[-.99,.99]){box(.32,.38,.41,frame,xx,1.64,0,xx>0?tailstock:machine);lathe([[.07,0],[.10,.025],[.10,.07],[.05,.10]],M.gold,xx,1.85,0,xx>0?tailstock:machine)}
 for(const side of[-1,1]){const spindle=mesh(new T.CylinderGeometry(.027,.027,.66,24),M.iron,side*.64,TOP_LATHE.y,0,side>0?tailstock:machine);spindle.rotation.z=Math.PI/2;const point=mesh(new T.ConeGeometry(.045,.12,24),M.iron,side*.35,TOP_LATHE.y,0,side>0?tailstock:machine);point.rotation.z=side*Math.PI/2}const tail=new T.Group();tail.position.set(.98,TOP_LATHE.y,0);tailstock.add(tail);for(const yy of[-.1,.1])box(.03,.24,.03,M.gold,.20,yy,0,tail);mesh(new T.CylinderGeometry(.015,.015,.40,16),M.iron,.18,0,0,tail).rotation.z=Math.PI/2;combine(tail);
 const crank=new T.Group();crank.position.set(-1.31,TOP_LATHE.y,0);machine.add(crank);const rim=mesh(new T.TorusGeometry(.30,.025,8,48),M.walnut,0,0,0,crank);rim.rotation.y=Math.PI/2;for(let i=0;i<6;i++){const a=i*Math.PI/3;beam([0,0,0],[0,Math.cos(a)*.28,Math.sin(a)*.28],.022,.022,M.oak,crank)}mesh(new T.CylinderGeometry(.070,.070,.07,24),M.gold,0,0,0,crank).rotation.z=Math.PI/2;const handle=mesh(new T.CylinderGeometry(.034,.034,.16,20),M.oak,-.11,.20,0,crank);handle.rotation.z=Math.PI/2;combine(crank);mesh(new T.CylinderGeometry(.030,.030,.43,20),M.iron,-1.15,TOP_LATHE.y,0,machine).rotation.z=Math.PI/2;root.attach(crank);root.attach(tailstock);
 box(.06,.27,.06,M.iron,-.03,1.43,.24,machine);box(.64,.035,.055,M.iron,0,1.58,.24,machine);for(const xx of[-.20,.20])mesh(new T.SphereGeometry(.018,12,8),M.gold,xx,1.62,.24,machine);
 const dishMat=M.oak.clone();dishMat.color.set('#b9a47c');dishMat.roughness=.58;dishMat.normalScale.set(.02,.02);const dish=lathe([[0,0],[.73,0],[.79,.012],[.83,.045],[.83,.078],[.816,.092],[.796,.10],[.774,.098],[.759,.082],[.735,.042],[.70,.025],[0,.025]],dishMat,TOP_DISH.x,1.23,TOP_DISH.z);
 for(const [r,y,m] of [[.608,1.256,M.walnut],[.68,1.256,M.walnut],[.79,1.329,M.gold],[.831,1.294,M.russet]]){
   mesh(new T.TorusGeometry(r,.004,6,80),m,TOP_DISH.x,y,TOP_DISH.z).rotation.x=-Math.PI/2;
 }
 const inlayMaterial=new T.MeshStandardMaterial({color:'#c7b68d',roughness:.64,emissive:'#b37a37',emissiveIntensity:.01}),inlay=new T.Group();inlay.position.set(TOP_DISH.x,1.257,TOP_DISH.z);staticRoot.add(inlay);
 // Two-tone compass rose and a ring of lozenges cut into the maple.
 function veneer(points,m){
   const shape=new T.Shape(points.map(([x,z])=>new T.Vector2(x,z)));
   mesh(new T.ShapeGeometry(shape),m,0,0,0,inlay).rotation.x=-Math.PI/2;
 }
 const polar=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
 for(let i=0;i<8;i++){
   const a=i*Math.PI/4,tip=polar(i%2?.43:.56,a);
   veneer([[0,0],polar(.158,a-.3927),tip],M.walnut);
   veneer([[0,0],tip,polar(.158,a+.3927)],inlayMaterial);
   for(let j=0;j<4;j++){
     const b=a+j*Math.PI/16;
     veneer([polar(.618,b),polar(.644,b-.067),polar(.67,b),polar(.644,b+.067)],j%2?M.russet:M.velvet);
   }
 }

 const turnAxis=new T.Vector3(0,1,0),tiltAxis=new T.Vector3(),qa=new T.Quaternion(),qb=new T.Quaternion();let design={profile:'acorn',wood:'ash',color:'red'};
 function select(value){design=value;const p=cache.get(value.profile);body.geometry=p.geometry;body.updateMorphTargets();stripes.forEach((o,i)=>o.geometry=p.bands[i]);wood.color.set(TOP_WOODS[value.wood].color);band.color.set(TOP_COLORS[value.color].color)}
 function lathePose(shape=0,finished=0,angle=0){product.position.set(TOP_LATHE.x,TOP_LATHE.y,TOP_LATHE.z);product.rotation.set(0,0,-Math.PI/2);product.rotateY(angle);body.morphTargetInfluences[0]=shape;band.opacity=finished;stripes.forEach(o=>o.visible=finished>0);nib.visible=shape>=1;wood.roughness=T.MathUtils.lerp(.84,.46,finished)}
 function transfer(age,reduced){const p=topTransferPose(age,reduced);product.position.set(p.x,p.y,p.z);product.rotation.set(0,0,p.angle);return p.done}
 function applyPose(p){product.position.set(p.x,p.y,p.z);tiltAxis.set(Math.cos(p.azimuth),0,Math.sin(p.azimuth));qa.setFromAxisAngle(tiltAxis,p.tilt);qb.setFromAxisAngle(turnAxis,p.spin);product.quaternion.copy(qa).multiply(qb)}
 function spin(age,reduced=false){applyPose(topSpinPose(design.profile,age,reduced))}
 function prepare(age,wasResting,reduced=false){const tilt=wasResting?1.40*(1-T.MathUtils.smoothstep(age,0,reduced?.15:1.1)):0;applyPose({x:TOP_DISH.x,z:TOP_DISH.z,y:TOP_DISH.y+topSupport(design.profile,tilt),tilt,azimuth:.60,spin:0})}
 function staticTop(parent,id,x,y,z,scale=.60,color=M.velvet){const g=new T.Group();g.position.set(x,y+.30*scale,z);g.scale.setScalar(scale);parent.add(g);mesh(cache.get(id).target,M.oak,0,0,0,g);for(const b of cache.get(id).bands)mesh(b,color,0,0,0,g);return g}
 select(design);lathePose();return{product,body,stripes,nib,wood,band,cache,crank,tail,dish,setTail:f=>{tailstock.position.x=TOP_LATHE.x+f*.18},inlayMaterial,select,lathePose,transfer,spin,prepare,staticTop,design:()=>design};
}
