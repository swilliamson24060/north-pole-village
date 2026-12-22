import * as T from './vendor/three.module.js';
export const WRAP_SHAPES={keepsake:{title:'Keepsake box',w:.92,h:.48,d:.68},storybook:{title:'Storybook box',w:1.04,h:.25,d:.76}};
export const WRAP_PAPERS={holly:{title:'Holly & berries',base:'#e3d8b6',ink:'#4b6855'},midnight:{title:'Midnight stars',base:'#354d60',ink:'#d9b46d'},woodland:{title:'Woodland winter',base:'#8b4c4f',ink:'#e7d3ad'}};
export const WRAP_RIBBONS={red:{title:'Cranberry satin',color:'#933d4b'},gold:{title:'Old gold satin',color:'#bd9658'},pine:{title:'Pine green satin',color:'#3f6655'}};
export const WRAP_HOME={x:-.60,y:1.235,z:-.65},WRAP_TRAY={x:1.55,y:1.275,z:-.65};
export function wrapRecord(r){if(!r||!Number.isSafeInteger(r.completed)||r.completed<0)return null;const own=(o,k,d)=>Object.hasOwn(o,k)?k:d;return{shape:own(WRAP_SHAPES,r.shape,'keepsake'),paper:own(WRAP_PAPERS,r.paper,'holly'),ribbon:own(WRAP_RIBBONS,r.ribbon,'red'),step:Number.isInteger(r.step)&&r.step>=0&&r.step<=4?r.step:0,completed:r.completed}}
const maps=new Map();
export function wrappingPaper(id='holly'){if(maps.has(id))return maps.get(id);const cv=document.createElement('canvas');cv.width=cv.height=1024;const q=cv.getContext('2d'),p=WRAP_PAPERS[id];q.fillStyle=p.base;q.fillRect(0,0,1024,1024);let seed=197;const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};for(let i=0;i<45000;i++){q.fillStyle=rand()>.5?'#fff4d316':'#27252412';q.fillRect(rand()*1024,rand()*1024,1,1)}
 // Stagger the engraved sprigs, with a full margin inside each repeating tile.
 function dot(x,y,r,color){q.fillStyle=color;q.beginPath();q.arc(x,y,r,0,Math.PI*2);q.fill()}
 function stroke(x,y,u,v,color,width=2){q.strokeStyle=color;q.lineWidth=width;q.beginPath();q.moveTo(x,y);q.lineTo(u,v);q.stroke()}
 for(let row=0;row<6;row++)for(let col=0;col<6;col++){
   q.save();q.translate((col+.5)*1024/6,(row+.5)*1024/6);
   const light='#fff1c5',gold='#ca9d54';
   q.rotate((row+col)%2?.21:-.21);
   for(const side of [-1,1]){
     const x=side*57,y=side*46;
     stroke(x-6,y,x+6,y,gold);stroke(x,y-9,x,y+9,gold);
     dot(x,y,2.5,id==='holly'?p.ink:light);
     dot(-x,y,2.5,id==='holly'?gold:light);
   }
   if(id==='holly'){
     for(const angle of [-.88,.6,2.69]){
       q.save();q.rotate(angle);
       q.fillStyle=angle<0?'#295345':p.ink;q.beginPath();q.moveTo(0,0);
       for(const [x,y,u,v] of [[-6,-15,-20,-14],[-13,-22,-22,-33],[-10,-31,-13,-48],[-6,-43,0,-59],[4,-44,14,-48],[11,-35,22,-33],[12,-23,20,-14],[6,-15,0,0]])q.quadraticCurveTo(x,y,u,v);
       q.fill();stroke(0,-3,0,-51,'#d3c896',1.6);
       for(const d of [-1,1])for(const y of [-14,-29])stroke(0,y,d*13,y-10,'#d3c896',1.3);
       q.restore();
     }
     for(const [x,y] of [[-9,-3],[7,-6],[4,10]]){dot(x,y,9,'#832837');dot(x,y-2,7,'#ba3941');dot(x-2,y-5,2,light)}
   }else if(id==='midnight'){
     for(let j=0;j<8;j++){
       q.rotate(Math.PI/4);const r=j%2?38:62;
       q.beginPath();q.moveTo(-10,-10);q.lineTo(0,-r);q.lineTo(10,-10);q.fillStyle=p.ink;q.fill();
       stroke(0,-12,0,-r+8,light);dot(0,-r-6,2.5,light);
     }
     dot(0,0,15,p.base);dot(0,0,10,light);dot(0,0,6,gold);
   }else{
     stroke(0,-45,0,55,p.ink,6);
     for(let j=0;j<8;j++)for(const d of [-1,1]){
       const y=-44+j*10,r=12+j*4;
       stroke(0,y,d*r,y+14,p.ink,4);
       for(let k=1;k<6;k++)stroke(d*r*k/6,y+14*k/6,d*(r*k/6+5),y+14*k/6+8,light,2);
       if(j%2===0)dot(d*r,y+17,3,gold);
     }
     dot(0,-51,6,gold);
   }
   q.restore();
 }
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;maps.set(id,map);return map}
let satinGrain;
function satinTexture(){if(satinGrain)return satinGrain;const cv=document.createElement('canvas');cv.width=cv.height=256;const q=cv.getContext('2d');q.fillStyle='#c6c6c6';q.fillRect(0,0,256,256);for(let y=0;y<256;y+=3){q.strokeStyle=y%2?'#d0d0d0':'#b9b9b9';q.lineWidth=1;q.beginPath();q.moveTo(0,y);q.lineTo(256,y+12);q.stroke()}for(let x=0;x<256;x+=5){q.fillStyle='#ffffff16';q.fillRect(x,0,1,256)}satinGrain=new T.CanvasTexture(cv);satinGrain.wrapS=satinGrain.wrapT=T.RepeatWrapping;satinGrain.anisotropy=8;return satinGrain}
function paperMesh(w,h,mat){const g=new T.PlaneGeometry(w,h);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++){uv.setXY(i,uv.getX(i)*w,uv.getY(i)*h)}return new T.Mesh(g,mat)}
export function stripGeometry(points,width=.075,axis=null){const pts=points.map(p=>new T.Vector3(...p));let curve;if(axis){curve=new T.CurvePath();for(let i=1;i<pts.length;i++)curve.add(new T.LineCurve3(pts[i-1],pts[i]))}else curve=new T.CatmullRomCurve3(pts);const v=[],uv=[],indices=[],edges=[[],[]];
 // Loops turn around the depth axis. Tails run toward the viewer across the lid.
 const tail=!axis&&points.at(-1)[2]>.15;
 const across=new T.Vector3(...(axis||(tail?[1,0,0]:[0,0,1])));
 const n=80,cols=axis?1:8;
 for(let i=0;i<=n;i++){const u=i/n,p=curve.getPoint(u),t=curve.getTangent(u),w=across.clone().addScaledVector(t,-t.dot(across)).normalize();
   w.applyAxisAngle(t,axis?0:Math.sin(u*Math.PI)*(tail?.08:.35));
   const normal=new T.Vector3().crossVectors(t,w);
   for(let j=0;j<=cols;j++){
     const f=j/cols,k=f*2-1;
     const flare=axis?1:tail?.68+.32*u:.56+.49*Math.sin(u*Math.PI);
     const e=p.clone().addScaledVector(w,k*width*.5*flare);
     if(!axis)e.addScaledVector(normal,(1-k*k)*.006*Math.sin(Math.PI*u));
     if(tail)e.addScaledVector(t,-.038*(1-Math.abs(k))*T.MathUtils.smoothstep(u,.68,1));
     v.push(...e.toArray());uv.push(u*4,f);
     if(j===0||j===cols)edges[j===0?0:1].push(e);
     if(i<n&&j<cols){const a=i*(cols+1)+j,b=a+cols+1;indices.push(a,a+1,b,a+1,b+1,b)}
   }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();return{g,edges}}
export function dispatchPose(t,reduced=false){const u=T.MathUtils.clamp(t/3.6,0,1),s=T.MathUtils.smoothstep(u,.20,.76),lift=T.MathUtils.smoothstep(u,0,.20)*(1-T.MathUtils.smoothstep(u,.76,1));return{x:T.MathUtils.lerp(WRAP_HOME.x,WRAP_TRAY.x,reduced?(u>=1?1:0):s),y:reduced?(u>=1?WRAP_TRAY.y:WRAP_HOME.y):T.MathUtils.lerp(WRAP_HOME.y,WRAP_TRAY.y,s)+lift*.60,z:WRAP_HOME.z,done:u>=1}}
export function makeParcel(parent,c,initial={shape:'keepsake',paper:'holly',ribbon:'red'}){const{M,box,mesh,tube,combine}=c,root=new T.Group();parent.add(root);root.position.set(WRAP_HOME.x,WRAP_HOME.y,WRAP_HOME.z);root.name='A folded and tied Christmas parcel';const paper=new T.MeshStandardMaterial({map:wrappingPaper(initial.paper),roughness:.85,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1}),ribbon=new T.MeshPhysicalMaterial({color:WRAP_RIBBONS[initial.ribbon].color,roughness:.52,bumpMap:satinTexture(),bumpScale:.00045,sheen:.65,sheenColor:'#c1a08a',side:T.DoubleSide}),edge=new T.MeshStandardMaterial({color:'#d1ae71',roughness:.64}),kraft=new T.MeshStandardMaterial({color:'#bca482',roughness:.95}),models=new Map();
 function build(id){const{w,h,d}=WRAP_SHAPES[id],g=new T.Group(),long=[],ends=[],bands=[],bows=[];root.add(g);box(w,h,d,kraft,0,h/2,0,g,.010);const bottom=paperMesh(w+.006,d+.006,paper);bottom.rotation.x=-Math.PI/2;bottom.position.y=.001;g.add(bottom);
 for(const s of[-1,1]){const hinge=new T.Group();hinge.position.set(0,.002,s*(d/2+.003));g.add(hinge);const wall=paperMesh(w+.008,h+.003,paper);wall.position.y=h/2;hinge.add(wall);const lip=new T.Group();lip.position.y=h+.003+(s>0?.001:0);hinge.add(lip);const cover=d/2+.020,flap=paperMesh(w+.008,cover,paper);flap.position.y=cover/2;lip.add(flap);long.push({hinge,lip,s})}
 for(const s of[-1,1]){const hinge=new T.Group();hinge.position.set(s*(w/2+.006),.003,0);g.add(hinge);const wall=paperMesh(d+.005,h+.003,paper);wall.rotation.y=Math.PI/2;wall.position.y=h/2;hinge.add(wall);const lip=new T.Group();lip.position.y=h+.006;hinge.add(lip);const f=paperMesh(d+.004,.19,paper);f.rotation.y=Math.PI/2;f.position.y=.095;lip.add(f);ends.push({hinge,lip,s})}
 const ties=new T.Group();g.add(ties);function addStrip(points,width,collection=bands){const {g:geo,edges}=stripGeometry(points,width,collection===bands?[1,0,0]:null),m=mesh(geo,ribbon,0,0,0,ties);collection.push(m);for(const pts of edges){const e=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),80,.0008,4,false),edge,0,0,0,ties);collection.push(e)}return m}
 // Two fitted flat satin bands pass under the package and return to the knot.
 addStrip([[0,h+.012,0],[0,h+.012,-d/2+.012],[0,h-.012,-d/2-.008],[0,.012,-d/2-.008],[0,.004,-d/2+.012],[0,.004,d/2-.012],[0,.012,d/2+.008],[0,h-.012,d/2+.008],[0,h+.012,d/2-.012],[0,h+.012,0]],.075,bands);
 // The cross band uses a rotated local frame, keeping its width perpendicular to its course.
 const cross=new T.Group();ties.add(cross);const points=[[0,h+.015,0],[0,h+.015,-w/2+.012],[0,h-.012,-w/2-.008],[0,.012,-w/2-.008],[0,.004,-w/2+.012],[0,.004,w/2-.012],[0,.012,w/2+.008],[0,h-.012,w/2+.008],[0,h+.015,w/2-.012],[0,h+.015,0]];const cs=stripGeometry(points,.075,[1,0,0]),cm=mesh(cs.g,ribbon,0,0,0,cross);bands.push(cm);for(const ps of cs.edges){const o=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(ps),80,.0008,4,false),edge,0,0,0,cross);bands.push(o)}cross.rotation.y=Math.PI/2;

 for(const s of [-1,1]){
   const lift=s<0?.185:.164;
   addStrip([[0,h+.053,0],[s*.136,h+.126,-.018],[s*.286,h+lift,-.036],
     [s*.35,h+.095,-.016],[s*.296,h+.041,.022],[s*.137,h+.043,.031],[0,h+.054,0]],.133,bows);
   addStrip([[s*.023,h+.041,.018],[s*.095,h+.044,.108],
     [s*.17,h+.03,.16],[s*.267,h+.022,s<0?.265:.222]],.092,bows);
 }
  const knot=box(.115,.079,.105,ribbon,0,h+.054,0,ties,.030);bows.push(knot);const tag=new T.Group();g.add(tag);tag.position.set(-.23,h-.08,d/2+.020);tag.rotation.z=-.24;const tagS=new T.Shape();tagS.moveTo(-.13,-.072);tagS.lineTo(.12,-.072);tagS.lineTo(.16,-.025);tagS.lineTo(.16,.025);tagS.lineTo(.12,.072);tagS.lineTo(-.13,.072);tagS.closePath();const hole=new T.Path();hole.absarc(.115,0,.009,0,7,true);tagS.holes.push(hole);mesh(new T.ExtrudeGeometry(tagS,{depth:.004,bevelEnabled:false}),M.cream,0,0,0,tag);const cv=document.createElement('canvas');cv.width=512;cv.height=256;const q=cv.getContext('2d');q.fillStyle='#e7d6b5';q.fillRect(0,0,512,256);q.strokeStyle='#a87a40';q.lineWidth=4;q.strokeRect(10,10,492,236);
 q.strokeStyle='#45614b';q.lineWidth=2;q.strokeRect(19,19,474,218);
 q.fillStyle='#913645';q.textAlign='center';q.font='italic 48px Georgia';q.fillText('Warm wishes',245,116);q.fillStyle='#355443';q.font='bold 24px Georgia';q.fillText('FROM THE NORTH POLE',245,174);const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;mesh(new T.PlaneGeometry(.24,.12),new T.MeshStandardMaterial({map,roughness:.94}),-.02,0,.005,tag);
 mesh(new T.TorusGeometry(.012,.003,6,24),M.gold,.115,0,.005,tag);
 const cord=tube([[0,h+.066,0],[-.057,h+.026,.14],[-.087,h+.02,d/2-.03],
   [-.096,h-.003,d/2+.015],[-.118,h-.107,d/2+.024],[-.126,h-.092,d/2+.034],
   [-.128,h-.013,d/2+.029],[-.116,h+.028,d/2-.05],[-.068,h+.039,.13],[0,h+.06,0]],.0025,M.cream,g);
 combine(tag);return{g,long,ends,ties,bands,bows,tag,cord,w,h,d}}
 for(const id of Object.keys(WRAP_SHAPES))models.set(id,build(id));let current,selection;function select(d){selection={...d};paper.map=wrappingPaper(d.paper);paper.needsUpdate=true;ribbon.color.set(WRAP_RIBBONS[d.ribbon].color);for(const[id,m]of models)m.g.visible=id===d.shape;current=models.get(d.shape)}
 function pose(step,progress=1,dispatch=0,reduced=false){const first=step===0?progress:1,second=step===1?progress:step>1?1:0;for(const p of current.long){p.hinge.rotation.x=p.s*Math.PI/2*(1-T.MathUtils.smoothstep(first,0,.55));p.lip.rotation.x=-p.s*Math.PI/2*T.MathUtils.smoothstep(first,.45,1)}for(const p of current.ends){p.hinge.rotation.z=-p.s*Math.PI/2*(1-T.MathUtils.smoothstep(second,0,.55));p.lip.rotation.z=p.s*Math.PI/2*T.MathUtils.smoothstep(second,.45,1)}const tied=step===2?progress:step>2?1:0;current.ties.visible=tied>0;for(const b of current.bands){if(b.geometry.index)b.geometry.setDrawRange(0,Math.floor(b.geometry.index.count*T.MathUtils.clamp(tied*1.7,0,1)/3)*3)}for(const b of current.bows){
   b.visible=tied>.55;
   if(b.geometry.index)b.geometry.setDrawRange(0,3*Math.floor(b.geometry.index.count*T.MathUtils.smoothstep(tied,.55,1)/3));
 }current.tag.visible=step>3||step===3&&progress>0;current.cord.visible=current.tag.visible;const p=dispatchPose(dispatch,reduced);root.position.set(p.x,p.y,p.z);root.userData.step=step;return p}
 select(initial);pose(0,0);return{root,models,paper,ribbon,select,pose,get current(){return current},get selection(){return selection}}}
