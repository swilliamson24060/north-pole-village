import * as T from './vendor/three.module.js';
export const SOFT_KINDS={bear:'Winter bear',rabbit:'Snow rabbit'},SOFT_FURS={honey:'#b48b59',cream:'#ded1ad',cocoa:'#85624e'},SOFT_SCARVES={red:'#974b59',pine:'#466e64',blue:'#527b91'};
export function plushRecord(r){if(!r||!Number.isSafeInteger(r.completed)||r.completed<0)return null;const valid=(map,key,fallback)=>Object.hasOwn(map,key)?key:fallback;return{kind:valid(SOFT_KINDS,r.kind,'bear'),fur:valid(SOFT_FURS,r.fur,'honey'),scarf:valid(SOFT_SCARVES,r.scarf,'red'),step:Number.isInteger(r.step)&&r.step>=0&&r.step<=3?r.step:0,completed:r.completed}}
import {fabricMaps} from './winter-surfaces.js';
export function fabricMaterial(color,type='wool'){if(!fabricMaps.has(type)){const cv=document.createElement('canvas');cv.width=cv.height=512;const q=cv.getContext('2d');q.fillStyle=type==='tartan'?'#b6b6b6':'#d7d7d7';q.fillRect(0,0,512,512);let seed=1943;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};if(type==='tartan')for(let i=0;i<512;i+=128){q.fillStyle='#656565';q.fillRect(i,0,36,512);q.fillRect(0,i,512,36);q.fillStyle='#e8e8e8';q.fillRect(i+90,0,3,512);q.fillRect(0,i+90,512,3)}for(let y=0;y<512;y+=4)for(let x=0;x<512;x+=4){const n=170+Math.round(rand()*70);q.strokeStyle=`rgb(${n},${n},${n})`;q.lineWidth=type==='wool'?1.6:.7;q.beginPath();q.moveTo(x,y);q.lineTo(x+2,y+3);q.lineTo(x+4,y);q.stroke()}for(let i=0;i<9000;i++){const x=rand()*512,y=rand()*512;q.strokeStyle=rand()>.5?'#ffffff26':'#3030301c';q.lineWidth=.5;q.beginPath();q.moveTo(x,y);q.lineTo(x+rand()*4-2,y+rand()*5-2);q.stroke()}const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(3,3);map.anisotropy=8;fabricMaps.set(type,map)}const map=fabricMaps.get(type);return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:type==='wool'?.0015:.0006,color,roughness:1})}
export function greetingPose(t,reduced=false){const u=T.MathUtils.clamp(t/7,0,1),envelope=Math.sin(Math.PI*u);return{wave:reduced?0:envelope*(.43+.20*Math.sin(t*5.4)),nod:reduced?0:envelope*.075*Math.sin(t*3),heart:Math.sin(Math.PI*u)**2,done:t>=7}}
export function makeSoftToy(parent,c,design){const {mesh,tube,box,M}=c,root=new T.Group();parent.add(root);root.name='Hand stitched soft toy';const fur=fabricMaterial(SOFT_FURS[design.fur]),pad=fabricMaterial('#e2c7a8','linen'),scarfMat=fabricMaterial(SOFT_SCARVES[design.scarf],'tartan'),thread=new T.MeshStandardMaterial({color:'#e4cfab',roughness:1}),dark=new T.MeshStandardMaterial({color:'#352e2a',roughness:.80}),heartMat=fabricMaterial('#a65362','felt');const shape=new T.Group(),face=new T.Group(),stitches=new T.Group(),dress=new T.Group();root.add(shape);shape.add(face,stitches,dress);const head=new T.Group();head.position.set(0,.73,-.025);shape.add(head);const ears=[];
 const ell=(par,x,y,z,sx,sy,sz,mat=fur)=>{const o=mesh(new T.SphereGeometry(1,32,24),mat,x,y,z,par);o.scale.set(sx,sy,sz);return o};
 ell(shape,0,.36,-.06,.245,.30,.19);ell(shape,0,.36,.105,.164,.205,.075,pad);ell(head,0,0,0,.245,.215,.205);ell(head,0,-.085,.160,.142,.10,.077,pad);
 for(const s of[-1,1]){const ear=new T.Group();ear.position.set(s*.188,.152,-.025);head.add(ear);ell(ear,0,0,0,.087,.089,.052);ell(ear,0,0,.039,.055,.059,.023,pad);ears.push(ear);const foot=new T.Group();foot.position.set(s*.157,.11,.055);shape.add(foot);ell(foot,0,0,.026,.120,.108,.155);ell(foot,0,-.006,.168,.081,.068,.031,pad)}
 const arms=[];for(const s of[-1,1]){const pivot=new T.Group();pivot.position.set(s*.232,.53,-.035);shape.add(pivot);const arm=ell(pivot,s*.028,-.125,0,.090,.182,.086);arm.rotation.z=s*.17;ell(pivot,s*.045,-.24,.055,.063,.063,.026,pad);arms.push(pivot);mesh(new T.CylinderGeometry(.027,.027,.012,20),pad,s*.004,-.018,.079,pivot).rotation.x=Math.PI/2}
 // Rounded embroidered eyes and nose; the thread stays seated on the cloth surface.
 for(const s of[-1,1]){ell(face,s*.083,.755,.167,.019,.024,.012,dark);tube([[s*.080,.765,.179],[s*.074,.770,.181]],.0025,thread,face)}ell(face,0,.678,.232,.037,.023,.017,dark);tube([[0,.663,.242],[0,.637,.236],[-.025,.625,.231],[-.045,.636,.229]],.0025,dark,face);tube([[0,.637,.236],[.025,.625,.231],[.045,.636,.229]],.0025,dark,face);
 function seam(par,fn,n=32){for(let i=0;i<n;i++){const a=fn(i/n),b=fn((i+.45)/n);tube([a,b],.0018,thread,par)}}
 seam(stitches,u=>{const a=u*Math.PI*2;return[Math.sin(a)*.247,.36+Math.cos(a)*.302,-.06]},56);for(const s of[-1,1])seam(stitches,u=>{const a=u*Math.PI*2;return[s*.157+Math.sin(a)*.06885,.104+Math.cos(a)*.0578,.2396]},24);
 const heartShape=new T.Shape();heartShape.moveTo(0,-.052);heartShape.bezierCurveTo(-.11,.02,-.08,.105,0,.055);heartShape.bezierCurveTo(.08,.105,.11,.02,0,-.052);const heart=mesh(new T.ExtrudeGeometry(heartShape,{depth:.008,bevelEnabled:true,bevelSize:.003,bevelThickness:.003,bevelSegments:2,steps:1}),heartMat,0,.37,.183,face);heart.scale.setScalar(.82);
 const edge=heartShape.getSpacedPoints(36);
 for(let i=0;i<36;i+=2){
   const a=edge[i],b=edge[i+1];
   beamStitch(a,b);
 }
 function beamStitch(a,b){
   c.beam([a.x*.68,.373+a.y*.68,.193],[b.x*.68,.373+b.y*.68,.193],.002,.002,thread,face);
 }
 seam(stitches,u=>{const a=u*Math.PI*2;return[Math.sin(a)*.135,.73+Math.cos(a)*.216,-.026+Math.sqrt(Math.max(0,1-(.135*Math.sin(a)/.245)**2-(.216*Math.cos(a)/.218)**2))*.207]},38);
 const band=mesh(new T.TorusGeometry(.175,.052,12,64),scarfMat,0,.568,-.02,dress);band.scale.y=.84;band.rotation.x=Math.PI/2;
 // Each end carries its own hem and knotted fringe as it drapes from the knot.
 for(const side of [-1,1]){
   const tail=new T.Group();dress.add(tail);
   tail.position.set(.145,.57,side<0?.201:.161);tail.rotation.z=side*.19;
   const length=side<0?.268:.218;
   box(.098,length,.033,scarfMat,0,-length/2,0,tail,.014);
   for(const y of [.022,.035])box(.095,.004,.034,thread,0,y-length,0,tail);
   for(let j=-3;j<=3;j++)mesh(new T.CylinderGeometry(.003,.004,.032,6),j%2?scarfMat:thread,j*.013,-length-.014,0,tail);
 }
 ell(dress,.126,.566,.157,.073,.058,.074,scarfMat);
  function select(d){fur.color.set(SOFT_FURS[d.fur]);scarfMat.color.set(SOFT_SCARVES[d.scarf]);ears.forEach((g,i)=>{g.scale.set(d.kind==='rabbit'?.67:1,d.kind==='rabbit'?2.8:1,1);g.rotation.z=d.kind==='rabbit'?(i===0?.20:-.13):0;g.position.y=d.kind==='rabbit'?.23:.152});root.userData.design={...d}}
 function pose(step,fill=1,t=0,reduced=false){const f=step===0?.58+.42*fill:1;shape.scale.set(1,f,step===0?.20+.80*fill:1);face.visible=step>=2;stitches.visible=step>=2;dress.visible=step>=3;const p=greetingPose(t,reduced);arms[0].rotation.z=p.wave;arms[1].rotation.z=-p.wave*.45;head.rotation.z=0;heartMat.emissive.set('#d5a75c');heartMat.emissiveIntensity=p.heart*.70;root.userData.step=step;return p}
 for(const part of[face,stitches,dress,...arms,...ears])c.combine(part);c.combine(head,ears);c.combine(shape,[head,face,stitches,dress,...arms]);
 select(design);pose(3);return{root,select,pose,arms,ears,head,face,stitches,dress,fur,scarfMat,heartMat};}
export function makeRagDoll(parent,c){const{mesh,box,tube,M}=c,root=new T.Group();parent.add(root);const cloth=fabricMaterial('#527d78','tartan'),skin=fabricMaterial('#dcc2a5','linen'),hair=fabricMaterial('#654b3c');const ell=(x,y,z,sx,sy,sz,m)=>{const o=mesh(new T.SphereGeometry(1,24,16),m,x,y,z,root);o.scale.set(sx,sy,sz);return o};
 const linen=fabricMaterial('#fff0cd','linen'),berry=fabricMaterial('#b43749','felt');
 // The apron follows the skirt flare and the bib sits against the bodice.
 const skirt=[[.215,.224],[.232,.239],[.218,.27],[.147,.467],[.135,.49],[.113,.59],[.095,.615]];
 c.lathe([[0,.224],...skirt,[0,.615]],cloth,0,0,0,root);
 const panel=(profile,angle,m)=>mesh(new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),32,-angle/2,angle),m,0,0,0,root);
 panel([[.227,.263],[.158,.459],[.139,.495]],1.34,linen);
 panel([[.14,.49],[.12,.58]],.94,linen);
 panel([[.223,.278],[.22,.287]],1.34,berry);
 panel([[.144,.474],[.135,.505]],Math.PI*2,berry);
 ell(0,.77,0,.15,.18,.13,skin);ell(0,.835,-.055,.164,.148,.126,hair);
 for(const side of [-1,1]){
   ell(side*.067,.896,.063,.099,.054,.062,hair).rotation.z=-side*.39;
   for(let j=0;j<3;j++){
     const points=[];
     for(let k=0;k<=14;k++){
       const a=k*.78+j*2*Math.PI/3;
       points.push([side*(.14+.005*k+.023*Math.cos(a)),.86-k*.017,.01+.022*Math.sin(a)]);
     }
     tube(points,.021,hair,root);
   }
   ell(side*.209,.586,.01,.033,.055,.036,hair);
   for(const d of [-1,1])ell(side*.209+d*.03,.626,.044,.035,.023,.015,berry).rotation.z=d*.42;
   ell(side*.209,.626,.052,.016,.016,.014,berry);
   ell(side*.151,.503,0,.054,.124,.054,cloth).rotation.z=side*.4;
   ell(side*.203,.373,.02,.039,.081,.041,skin).rotation.z=side*.31;
   ell(side*.188,.421,.013,.047,.023,.05,linen).rotation.z=side*.35;
   ell(side*.088,.125,0,.042,.135,.043,linen);
   ell(side*.088,.038,.045,.064,.038,.10,M.iron);
   ell(side*.088,.07,.055,.049,.011,.019,berry);
   ell(side*.048,.79,.122,.012,.015,.007,M.black);
   ell(side*.048-.003,.794,.129,.003,.004,.002,linen);
   ell(side*.076,.741,.107,.023,.012,.005,M.breast);
   ell(side*.048,.594,.087,.063,.031,.032,linen).rotation.z=side*.24;
 }
 tube([[-.032,.718,.122],[0,.706,.123],[.032,.718,.122]],.003,berry,root);
 for(let i=0;i<6;i++){
   const a=i*Math.PI/3;
   ell(.021*Math.sin(a),.376+.021*Math.cos(a),.189-.007*Math.cos(a),.009,.016,.006,berry).rotation.z=-a;
 }
 ell(0,.376,.19,.012,.012,.007,M.gold);
 c.combine(root);return{root};
}
