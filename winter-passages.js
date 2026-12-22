import * as T from './vendor/three.module.js';
import {frame,bend,passages} from './passage-layout.js';
import {candleCraft} from './candle-props.js?v=candles-1';
import {createPostalMetalFinish} from './postal-metal.js';
import {iceSurface} from './ice-art.js?v=ice-1';
import {evergreen,drift} from './scenery.js';
import {pbr} from './materials.js';

export function buildPassages(scene,plan,obstacles){
 const views={},frames=[],finish=createPostalMetalFinish();
 const frost=iceSurface().texture;
 frost.wrapS=frost.wrapT=T.RepeatWrapping;
 const ice=new T.MeshStandardMaterial({map:frost,bumpMap:frost,bumpScale:.014,color:0x9fd8ed,roughness:.28,metalness:.12,envMap:finish.brass.envMap,envMapIntensity:.32});
 const blue=ice.clone();blue.color.set('#568cae');
 const cherry=pbr('wood','#a12e32',1.8),pine=pbr('wood','#205346',2);
 const cream=new T.MeshStandardMaterial({color:0xffefcc,roughness:.46});
 const warm=new T.MeshBasicMaterial({color:0xffcf77}),cold=new T.MeshBasicMaterial({color:0xb2f5ff});
 for(let i=0;i<passages.length;i++){
  const route=plan.routes[i],f=route.passageFrame||frame(route,i);
  const {key,name,destination,half:H,yaw,at}=f;
  const root=new T.Group(),[x,z]=at(0,0);root.position.set(x,0,z);root.rotation.y=yaw;root.name=name;
  scene.add(root);frames.push(f);
  const [sx,sz]=at(0,-H-7);
  views[key]={x:sx,z:sz,yaw,pitch:.06,message:name+' · '+destination};
  const {staticRoot:g,M,mesh,box,beam,tube,label,lantern,batch}=candleCraft(root,finish);
  f.x=x;f.z=z;f.sin=Math.sin(yaw);f.cos=Math.cos(yaw);
  const accent=[cherry,pine,blue,cherry][i],bulb=i===2?cold:warm;
  const block=(u,t,r=.14)=>{const [x,z]=at(u,t);obstacles.push({x,z,w:r,d:r,passage:key})};
  function light(u,y,t){
   const l=new T.PointLight(i===2?0x80dcff:0xffc57a,i===2?13:10,6);
   l.position.set(u,y,-t);root.add(l);
  }
  function bauble(u,y,z,r,m){mesh(new T.SphereGeometry(r,10,7),m,u,y,z)}
  function strand(a,b,y,z,sag){
   const pts=[];
   for(let j=0;j<=16;j++){
    const t=j/16,p=[a+(b-a)*t,y-sag*Math.sin(Math.PI*t),z];
    pts.push(p);if(j%2)bauble(p[0],p[1]-.04,z,.057,bulb);
   }
   tube(pts,.021,i===2?ice:pine);
  }
  const stripe=new T.MeshStandardMaterial({color:0xd63339,roughness:.32,emissive:0x530307});
  const glass=new T.MeshBasicMaterial({color:i===2?0xbceaff:0xffda91});
  function litLamp(u,y,z,type){
   const lamp=lantern(g,u,y,z,type,true);
   mesh(new T.CylinderGeometry(.074,.095,.32,12),glass,0,.31,0,lamp);
   return lamp;
  }
  // Readable from both approaches. Keep the opposite face behind solid timber.
  for(const end of [-1,1]){
   const z=end*H;
   box(5.68,.28,.31,accent,0,4.04,z);
   box(5.82,.105,.39,M.snow,0,4.226,z);
   box(3.62,.93,.14,accent,0,3.63,z+end*.23);
   for(const face of [1,-1]){
    const outward=end*face>0;
    const title=outward?destination:'Village Center';
    const sub=face>0?name.toUpperCase():outward?['WORKSHOPS AHEAD','FOLLOW THE FOREST PATH','BEAR RIGHT AT THE BEND','FOLLOW THE LANTERNS'][i]:'RETURN TO THE SQUARE';
    const plaque=label(title,sub,3.54,.875,0,3.63,z+end*.23+end*face*.076,outward?0:Math.PI);
    plaque.material.map.anisotropy=8;
    plaque.material.emissive.setHex(0xa89683);
    plaque.material.emissiveMap=plaque.material.map;
   }
   for(const side of [-1,1]){
    const u=side*2.56;
    box(.29,4.1,.29,accent,u,2,z);
    box(.43,.62,.43,i===2?ice:M.stone,u,.31,z);
    for(const y of [.72,3.81])box(.35,.09,.35,M.gold,u,y,z);
    block(u,-z,.21);
    const lamp=litLamp(side*2.14,2.79,z+end*.21,0);
    lamp.scale.setScalar(1.23);
    box(.46,.085,.49,M.walnut,side*2.29,2.75,z+end*.2);
    beam([u,2.3,z],[side*2.19,2.71,z+end*.2],.075,.075,M.gold);
   }
   for(const side of [-1,1])light(1.93*side,3.13,-z-end*.48);
  }
  if(i===0){
   // A plank deck crosses a shallow frozen runnel. The snow banks meet the deck ends.
   box(5.55,.04,16,blue,0,.015,0);
   for(const s of [-1,1]){
    const water=mesh(new T.CircleGeometry(1,42),blue,4.8*s,.012,0);
    water.rotation.x=-Math.PI/2;water.scale.set(4.1,2.8,1);
    for(let j=-3;j<=3;j++)drift(root,s*(4.8+j*.79),-.12,2.78*Math.sin(j*1.9),.69,.34,.46);
    box(.32,.38,16.4,M.walnut,s*2.53,.17,0);
    box(.27,.19,16.3,M.oak,s*2.53,1.31,0);
    box(.32,.07,16.3,M.snow,s*2.53,1.44,0);
    for(let t=-8;t<=8;t+=.45)block(s*2.53,t);
    for(let j=-8;j<=8;j+=4){
     if(Math.abs(j)<8)box(.26,4.15,.26,cherry,s*2.54,2.05,j);
     beam([s*2.54,3,j],[s*1.54,4,j],.17,.19,M.oak);
     beam([s*2.94,3.94,j],[0,5.36,j],.2,.21,M.walnut);
     if(j<8)for(const k of [-1,1])beam([s*2.53,.34,j+2+k*1.91],[s*2.53,1.22,j+2-k*1.91],.11,.105,cherry);
    }
    for(const [m,y] of [[M.walnut,4.74],[M.snow,4.93]])box(3.5,.19,17,m,s*1.52,y,0).rotation.z=-s*.45;
   }
   for(let j=0;j<56;j++)box(4.95,.1,16/56-.006,j%4?M.oak:M.walnut,0,.051,-8+(j+.5)*16/56);
   for(let z=-4;z<=4;z+=4){
    box(5.25,.2,.22,M.oak,0,4,z);strand(-2.5,2.5,3.92,z,.64);
   }
   for(const s of [-1,1]){
    const z=s*8.24;
    box(3.05,.18,.21,M.oak,0,4.68,s*8.06);
    mesh(new T.TorusGeometry(.35,.049,8,32),M.gold,0,4.68,z);
    for(let k=0;k<12;k++)box(.10,.15,.075,M.gold,.4*Math.sin(k*Math.PI/6),4.68+.4*Math.cos(k*Math.PI/6),z).rotation.z=-k*Math.PI/6;
    for(let k=0;k<3;k++)box(.64,.044,.06,M.gold,0,4.68,z).rotation.z=k*Math.PI/3;
   }
   light(0,3.3,0);
  }else if(i===1){
   for(const side of [-1,1]){
    for(let j=0;j<8;j++){
     const t=-10.5+j*3.05+side*.46,u=side*(5.2+.65*Math.sin(j*2.4))+bend(t);
     const h=6.4+2.1*Math.sin(j*3.7+side);
     evergreen(root,u,-t,h,false);block(u,t,.21);
     drift(root,u,-.17,-t,1.49,.63,1.58);
    }
    for(let t=-6;t<=6;t+=4){
     const u=side*2.63+bend(t);
     box(.23,1.27,.23,M.walnut,u,.63,-t);
     box(.37,.105,.37,M.gold,u,1.29,-t);
     litLamp(u,1.35,-t,1);block(u,t);
     if(t===side*2)light(u,1.72,t);
    }
   }
  }else if(i===2){
   // A continuous ice lining keeps daylight from leaking through bevels.
   const lining=blue.clone();
   lining.side=T.DoubleSide;
   const vault=new T.CylinderGeometry(3.22,3.22,15.97,60,1,true,Math.PI/2,Math.PI);
   mesh(vault,lining,0,2.35,0).rotation.x=Math.PI/2;
   // Closed, bevelled vault, with individual courses following the curve.
   for(const s of [-1,1]){
    for(let t=-8;t<=8;t+=.42)block(s*2.78,t,.27);
    for(let k=0;k<8;k++){
     const z=-7+2*k;
     for(let j=0;j<4;j++)box(.69,.59,1.99,(k+j)%3?ice:blue,s*2.83,.30+j*.59,z,g,.04);
     drift(root,s*3.28,.02,z,.87,1.4,1.45);
    }
   }
   for(let j=0;j<15;j++){
    const a=(j+.5)*Math.PI/15;
    for(let k=0;k<8;k++){
     const r=2.83,z=-7+2*k;
     const block=box(.59,.69,1.99,(j+k)%5?ice:blue,r*Math.cos(a),2.35+r*Math.sin(a),z,g,.028);
     const vertices=block.geometry.attributes.position;
     for(let v=0;v<vertices.count;v++)vertices.setX(v,vertices.getX(v)*(r+vertices.getY(v))*Math.tan(Math.PI/30)/.295);
     block.geometry.computeVertexNormals();
     block.rotation.z=a-Math.PI/2;
    }
    if(j>2&&j<12)box(.71,.22,16.1,M.snow,3.25*Math.cos(a),2.35+3.25*Math.sin(a),0).rotation.z=a-Math.PI/2;
   }
   for(const z of [-7.7,-4,0,4,7.7]){
    const pts=Array.from({length:29},(_,k)=>[2.49*Math.cos(k*Math.PI/28),2.35+2.49*Math.sin(k*Math.PI/28),z]);
    tube(pts,.075,cold);
    for(let k=2;k<=26;k+=2){
     const [u,y]=pts[k],h=.2+.32*Math.sin(k*5+z)**2;
     mesh(new T.ConeGeometry(.084,h,8),ice,u,y-h/2,z).rotation.z=Math.PI;
    }
   }
   light(0,3.72,0);
  }else{
   for(let z=-9;z<=9;z+=3){
    for(const s of [-1,1]){
     const u=2.55*s;
     if(Math.abs(z)<9){
      mesh(new T.CylinderGeometry(.139,.17,3.78,18),cream,u,1.89,z);
      const pts=Array.from({length:57},(_,k)=>[u+(.164-k*.0005)*Math.cos(k*.76),.21+k*.062,z+(.164-k*.0005)*Math.sin(k*.76)]);
      tube(pts,.055,stripe);block(u,-z,.18);
      box(.45,.35,.45,M.stone,u,.175,z);
     }
     bauble(u,3.91,z,.22,M.gold);
    }
    if(Math.abs(z)<9){
     const arch=Array.from({length:25},(_,k)=>[2.55*Math.cos(k*Math.PI/24),3.58+1.29*Math.sin(k*Math.PI/24),z]);
     tube(arch,.13,stripe);tube(arch.map(([x,y,z])=>[x,y+.14,z]),.08,M.snow);
     strand(-2.5,2.5,3.72,z,.55);
     for(let k=3;k<=21;k+=3)bauble(...arch[k],.17,k%2?cream:M.gold);
    }
   }
   for(const s of [-1,1])for(const y of [3.56,3.78])box(.16,.13,18.1,y>3.7?M.snow:pine,s*2.55,y,0);
   light(0,3,0);
  }
  batch();
 }
 const covered=[frames[0],frames[2]];
 let last=null;
 return {views,frames,underRoof(x,z){
  return covered.some(f=>Math.abs(x-f.x)<12&&Math.abs(z-f.z)<12&&
   Math.abs((x-f.x)*f.cos-(z-f.z)*f.sin)<2.95&&
   Math.abs((x-f.x)*f.sin+(z-f.z)*f.cos)<f.half);
 },approach(camera,districts,warm,sites){
  const p=camera.position;
  for(const f of frames){
   const dx=p.x-f.x,dz=p.z-f.z;
   if(dx*dx+dz*dz>400||Math.abs(dx*f.cos-dz*f.sin)>4)continue;
   // Prepare both ends, prioritising the view through the opening.
   const dir=Math.cos(camera.rotation.y-f.yaw)>0?1:-1;
   const token=f.key+dir;
   if(last===token)return;
   last=token;
   const [x,z]=f.at(0,dir*(f.half+12));
   districts.prepare({x,z});
   const [rx,rz]=f.at(0,-dir*(f.half+12));
   districts.prepare({x:rx,z:rz});
   const dist=site=>Math.hypot(site.x-x,site.z-z);
   warm(sites.reduce((a,b)=>dist(a)<dist(b)?a:b));
   return;
  }
  last=null;
 }};
}
