import * as T from './vendor/three.module.js';
import {roomBatch} from './room-batches.js';
import {candleCraft} from './candle-props.js?v=candles-1';
export function musicCraft(root,finish){
 const c=candleCraft(root,finish),{M,mesh,box,lathe,tube}=c;
 M.russet.color.set('#334e4e');M.plaster.color.set('#c3c9b8');M.cream.color.set('#e0d5b5');M.oak.color.set('#bc9a73');M.walnut.color.set('#8b6c50');
 M.velvet=new T.MeshStandardMaterial({color:'#763f4b',roughness:.95});M.black=new T.MeshStandardMaterial({color:'#252d29',roughness:.37});M.ivory=new T.MeshStandardMaterial({color:'#e1d8bd',roughness:.46});M.bird=M.oak.clone();M.bird.color.set('#927754');M.bird.normalScale.set(.025,.025);M.breast=new T.MeshStandardMaterial({color:'#b76d4a',roughness:.82});M.pine=new T.MeshStandardMaterial({color:'#486956',roughness:.88});
 function combine(group,keep=[]){group.updateWorldMatrix(true,true);const inverse=group.matrixWorld.clone().invert(),batches=new Map(),remove=[];group.traverse(o=>{if(!o.isMesh||o.material.transparent)return;for(let p=o;p&&p!==group;p=p.parent)if(keep.includes(p))return;const m=o.material;if(!batches.has(m))batches.set(m,[]);batches.get(m).push(o);remove.push(o)});remove.forEach(o=>o.removeFromParent());for(const[m,geos]of batches){const o=new T.Mesh(roomBatch(geos,inverse),m);o.castShadow=o.receiveShadow=true;group.add(o)}}
 function handbell(parent,x,y,z,scale=1){const g=new T.Group();g.name='Turned brass handbell';g.position.set(x,y,z);g.scale.setScalar(scale);parent.add(g);
  // The profile returns along the inside, so the bell has a real hollow mouth.
  lathe([[.145,.008],[.157,.018],[.159,.034],[.147,.044],[.135,.066],[.116,.11],[.095,.18],[.076,.24],[.051,.275],[.025,.284],[.020,.265],[.045,.255],[.067,.225],[.086,.17],[.104,.105],[.125,.058],[.141,.035],[.139,.018]],M.gold,0,0,0,g);
  for(const yy of[.028,.079]){const o=mesh(new T.TorusGeometry(yy<.04?.155:.128,.005,6,40),M.gold,0,yy,0,g);o.rotation.x=Math.PI/2}
  lathe([[.018,.278],[.028,.29],[.032,.31],[.019,.33],[.019,.46],[.033,.48],[.035,.50],[.022,.515],[0,.515]],M.walnut,0,0,0,g);mesh(new T.SphereGeometry(.026,12,8),M.gold,0,.50,0,g);
  tube([[0,.265,0],[0,.09,0]],.004,M.iron,g);mesh(new T.SphereGeometry(.026,12,10),M.iron,0,.079,0,g);combine(g);return g;
 }
 function robin(parent,x,y,z,yaw=0){const g=new T.Group();g.name='Carved winter robin';g.position.set(x,y,z);g.rotation.y=yaw;parent.add(g);
  const ellipsoid=(r,s,mat,xx,yy,zz,p=g)=>{const m=mesh(new T.SphereGeometry(r,24,16),mat,xx,yy,zz,p);m.scale.set(...s);return m};
  ellipsoid(.10,[.88,1.12,.83],M.bird,0,.12,0);ellipsoid(.078,[.88,1.12,.36],M.breast,0,.135,.066);ellipsoid(.062,[1,1,1],M.bird,0,.245,.019);ellipsoid(.046,[.9,.75,.35],M.breast,0,.225,.064);
  for(const side of[-1,1]){ellipsoid(.006,[1,1,1],M.black,side*.045,.258,.061);ellipsoid(.002,[1,1,1],M.ivory,side*.046,.260,.065)}
  const beak=mesh(new T.ConeGeometry(.012,.039,12),M.walnut,0,.242,.09,g);beak.rotation.x=Math.PI/2;
  const wings=[];for(const side of[-1,1]){const pivot=new T.Group();g.add(pivot);pivot.position.set(side*.073,.157,-.005);const wing=ellipsoid(.065,[.26,1.33,.78],M.walnut,side*.005,-.023,-.015,pivot);wing.rotation.x=-.35;wings.push(pivot)}
  for(let i=-1;i<=1;i++){const tail=ellipsoid(.055,[.22,.85,.36],M.walnut,i*.018,.057,-.101);tail.rotation.x=-.87}
  for(const side of[-1,1]){tube([[side*.025,.055,.015],[side*.026,.008,.024]],.004,M.gold,g);for(const dx of[-.012,.012])tube([[side*.026,.008,.024],[side*.026+dx,.006,.050]],.003,M.gold,g)}g.userData.wings=wings;g.userData.facing=yaw;combine(g,wings);return g;
 }
 function musicBox(parent,x,y,z,scale=1,open=true){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(scale);g.name='Walnut cylinder music box';parent.add(g);
  box(1.13,.11,.70,M.walnut,0,.09,0,g);for(const xx of[-.54,.54])box(.065,.22,.69,M.oak,xx,.22,0,g);for(const zz of[-.325,.325])box(1.12,.22,.06,M.walnut,0,.22,zz,g);box(1.22,.035,.78,M.oak,0,.07,0,g);for(const zz of[-.3625,.3625])box(1.22,.035,.055,M.oak,0,.34,zz,g);for(const xx of[-.5825,.5825])box(.055,.035,.67,M.oak,xx,.34,0,g);
  for(const xx of[-.46,.46])for(const zz of[-.25,.25])lathe([[.025,0],[.04,.015],[.035,.04],[.018,.065]],M.gold,xx,0,zz,g);
  const lid=new T.Group();lid.position.set(0,.36,-.35);lid.rotation.x=open?-1.94:0;g.add(lid);box(1.20,.055,.74,M.walnut,0,0,.35,lid);box(1.02,.009,.54,M.russet,0,-.034,.35,lid);for(const xx of[-.55,.55])box(.022,.014,.64,M.gold,xx,-.033,.35,lid);for(const zz of[.045,.655])box(1.1,.014,.022,M.gold,0,-.033,zz,lid);
  for(const xx of[-.39,.39]){const o=mesh(new T.CylinderGeometry(.017,.017,.16,16),M.gold,xx,.36,-.355,g);o.rotation.z=Math.PI/2}
  const barrel=new T.Group();barrel.position.set(0,.245,-.06);g.add(barrel);mesh(new T.CylinderGeometry(.085,.085,.69,40),M.gold,0,0,0,barrel).rotation.z=Math.PI/2;
  for(let i=0;i<36;i++){const a=i*2.399,xx=-.30+(i%12)*.055;mesh(new T.SphereGeometry(.008,8,6),M.iron,xx,Math.cos(a)*.091,Math.sin(a)*.091,barrel)}
  for(const xx of[-.37,.37]){box(.06,.15,.18,M.gold,xx,.20,-.06,g);mesh(new T.SphereGeometry(.028,12,8),M.iron,xx,.245,-.06,g)}
  for(let i=0;i<19;i++)box(.022,.014,.19+(i%6)*.006,M.gold,-.30+i*.034,.302,.13,g);box(.72,.05,.08,M.iron,0,.294,.246,g);
  const key=new T.Group();g.add(key);key.position.set(.67,.235,-.06);mesh(new T.CylinderGeometry(.014,.014,.25,16),M.gold,0,0,0,key).rotation.z=Math.PI/2;for(const yy of[-.055,.055]){const o=mesh(new T.TorusGeometry(.052,.009,8,30),M.gold,.13,yy,0,key);o.rotation.y=Math.PI/2}
  combine(barrel);combine(key);combine(lid);combine(g,[barrel,key,lid]);g.userData={barrel,key,lid};return g;
 }
 function notation(score){const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512;const q=canvas.getContext('2d');const draw=(notes,title='Winter Welcome',beat=-1)=>{q.fillStyle='#e7d9b3';q.fillRect(0,0,1024,512);q.strokeStyle='#a69575';q.lineWidth=4;q.strokeRect(18,18,988,476);q.fillStyle='#43514a';q.font='42px Georgia';q.textAlign='center';q.fillText(title.toUpperCase(),512,85);q.font='23px Georgia';q.fillText('The Silver Chime · North Pole',512,125);if(beat>=0){
  const x=205+beat*96;
  q.fillStyle='#efc677';q.fillRect(x-34,163,68,234);
  q.fillStyle='#8c3032';q.beginPath();q.moveTo(x-15,163);q.lineTo(x+15,163);q.lineTo(x,183);q.fill();
 }
 q.fillStyle='#43514a';q.strokeStyle='#667365';q.lineWidth=2;for(let i=0;i<5;i++){q.beginPath();q.moveTo(76,215+i*30);q.lineTo(950,215+i*30);q.stroke()}q.font='74px Georgia';q.fillText('𝄞',112,320);notes.forEach((n,i)=>{q.fillStyle=q.strokeStyle=i===beat?'#8c3032':'#43514a';const xx=205+i*96,yy=365-([0,1,2,4,5,7][n]||0)*15;if(n<0){q.lineWidth=5;q.beginPath();q.moveTo(xx+5,262);q.lineTo(xx-5,278);q.lineTo(xx+9,294);q.lineTo(xx-7,307);q.quadraticCurveTo(xx+7,306,xx+3,324);q.stroke();return}q.beginPath();q.ellipse(xx,yy,14,10,-.3,0,Math.PI*2);q.fill();q.lineWidth=4;q.beginPath();q.moveTo(xx+12,yy);q.lineTo(xx+12,yy-70);q.stroke();if(yy>=365){q.beginPath();q.moveTo(xx-21,365);q.lineTo(xx+21,365);q.stroke()}});q.fillStyle='#43514a';q.font='26px Georgia';q.fillText(beat<0?'The Silver Chime · Winter songbook':'Beat '+(beat+1)+' of 8',512,442)};draw(score);const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;return{map,update(notes,title,beat){draw(notes,title,beat);map.needsUpdate=true}}}
 return{...c,handbell,robin,musicBox,notation,combine};
}
