import * as T from './vendor/three.module.js';
import {musicCraft} from './music-props.js';
import {sculptureMaterials} from './ice-statues.js?v=grotto-1';
import {canvasArt} from './lodge-art.js?v=grotto-1';
import {pbr,worldUV} from './materials.js';
import {fabricMaterial} from './plush-props.js';
import {glacialRock} from './grotto-rock.js?v=grotto-1';
import {GROTTO_NOTES} from './grotto-echo.js?v=grotto-1';
export const GROTTO_BLOCKS=[[-7.2,-2.525,1.6,8.15],[0,-6.65,13.0,.65],[7.2,-5.675,1.6,1.85],[7.2,-.05,1.6,3.2],[0,2.65,7.6,1.7],[-4.85,-4.65,.95,2.6],[-4.8,-2.4,.8,.8],[-2.45,-4.9,.65,.65],[2.45,-4.9,.65,.65],[-8.1,7.14,.15,.15],[-6.1,7.14,.15,.15]];
export const LANTERN_STARS=[[-.40,4.25],[0,4.60],[.40,4.25],[-.82,3.85],[.82,3.85],[-.65,2.35],[.65,2.35],[0,2.18],[0,3.15]];
export const LANTERN_LINKS=[[0,1],[1,2],[0,3],[2,4],[3,4],[3,5],[4,6],[5,7],[7,6],[5,6],[8,3],[8,4],[8,5],[8,6]];
export function buildGrotto(root,finish){const c=musicCraft(root,finish);Object.assign(c,sculptureMaterials(finish));const{M,staticRoot,mesh,box,tube,beam,lathe,lantern,combine,ice,edge,deep}=c;const rock=glacialRock();const darkRock=rock.clone();darkRock.color.set('#96b5c0');
 // Diffuse light from the ice reaches sheltered stone. Modulate it with
 // the same strata as the albedo so the crevices retain their contrast.
 darkRock.emissiveMap=rock.map;
 darkRock.emissive.set('#538eaa');
 darkRock.emissiveIntensity=.42;
 M.oak.color.set('#a58c67');M.walnut.color.set('#786044');M.gold.roughness=.67;M.flame.opacity=.24;M.core.color.set('#e4cfa2');ice.roughness=.28;const ribs=[],roofMeshes=[];
 function sign(title,sub,w,h,x,y,z,yaw=0,parent=staticRoot){const g=new T.Group();g.position.set(x,y,z);g.rotation.y=yaw;parent.add(g);box(w+.05,h+.05,.06,M.walnut,0,0,-.04,g,.018);const H=Math.round(1024*h/w),a=canvasArt(1024,H,q=>{q.fillStyle='#304d5b';q.fillRect(0,0,1024,H);q.strokeStyle='#beac82';q.lineWidth=4;q.strokeRect(8,8,1008,H-16);q.fillStyle='#eee0b9';q.textAlign='center';q.font=`${H*.30}px Georgia`;q.fillText(title,512,H*.40,975);q.font=`${H*.17}px Georgia`;q.fillText(sub,512,H*.76,975)});mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:a.texture,roughness:.98}),0,0,0,g);return g}
 const innerY=(x,z)=>3.2+3.45*Math.sqrt(Math.max(0,1-(x/6.4)**2))+.08*Math.sin(z*1.7+x*.8);
 // Continuous irregular inner and outer vault skins form an actual traversable rock cavern.
 function roof(outer=false,snow=false){const A=64,B=28,v=[],uv=[],idx=[];for(let j=0;j<=B;j++){const z=-6.6+j/B*8.8;for(let i=0;i<=A;i++){const a=(snow?.13:0)+i/A*(Math.PI-(snow?.26:0)),x=Math.cos(a)*(outer?8.6:6.4),y=outer?3.8+Math.sin(a)*4.65+.10*Math.sin(a*9+z*1.1):3.2+Math.sin(a)*3.45+.08*Math.sin(z*1.7+x*.8);v.push(x,y+(snow?.09:0),z);uv.push(i/A*3,j/B*2);if(i<A&&j<B){const a=j*(A+1)+i,b=a+A+1;if(outer)idx.push(a,a+1,b,a+1,b+1,b);else idx.push(a,b,a+1,a+1,b,b+1)}}}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();const o=mesh(geo,snow?M.snow:outer?rock:darkRock);roofMeshes.push(o);return o}roof();roof(true);roof(true,true);
 function outline(shape,w,spring,h){shape.moveTo(-w,0);shape.lineTo(w,0);shape.lineTo(w,spring);for(let i=0;i<=64;i++){const a=i/64*Math.PI;shape.lineTo(Math.cos(a)*w,spring+Math.sin(a)*h)}shape.closePath()}
 const face=new T.Shape(),ridge=[[-9.0,0],[-9.25,3.6],[-8.30,6.1],[-6.55,7.85],[-3.35,8.65],[-.60,8.40],[2.45,8.95],[5.35,8.05],[8.10,5.9],[9.10,2.7],[9.10,0]];face.moveTo(...ridge[0]);for(const p of ridge.slice(1))face.lineTo(...p);face.closePath();const opening=new T.Path();outline(opening,6.4,3.2,3.45);face.holes.push(opening);mesh(worldUV(new T.ExtrudeGeometry(face,{depth:1.0,bevelEnabled:false}),2.8),rock,0,0,1.15);
 const rear=new T.Shape();outline(rear,6.55,3.2,3.50);mesh(worldUV(new T.ExtrudeGeometry(rear,{depth:.65,bevelEnabled:false}),2.8),darkRock,0,0,-6.95);
 // The eastern wall has a full arched exit through the rock thickness.
 const wall=new T.Shape();wall.moveTo(-6.6,0);wall.lineTo(1.55,0);wall.lineTo(1.55,3.35);wall.lineTo(-6.6,3.35);wall.closePath();const h=new T.Path();h.moveTo(-4.75,.01);h.lineTo(-4.75,1.45);h.absarc(-3.2,1.45,1.55,Math.PI,0,true);h.lineTo(-1.65,.01);h.closePath();wall.holes.push(h);const side=mesh(worldUV(new T.ExtrudeGeometry(wall,{depth:1.6,bevelEnabled:false}),2.8),rock);side.rotation.y=-Math.PI/2;side.position.x=8.0;box(1.6,3.35,8.15,rock,-7.2,1.675,-2.525,staticRoot,.08);
 // Angular outcrops soften the tunnel silhouette; their positions preserve both openings.
 let seed=7411;const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};for(const side of[-1,1])for(let j=0;j<5;j++)for(let k=0;k<3;k++){const z=-6.25+j*1.75;if(side>0&&z> -5.0&&z< -1.4&&k<2)continue;const geo=new T.DodecahedronGeometry(1,1),p=geo.attributes.position;for(let i=0;i<p.count;i++){const scale=1+Math.sin(p.getX(i)*12.73+p.getY(i)*23.19+p.getZ(i)*31.63)*.065;p.setXYZ(i,p.getX(i)*scale,p.getY(i)*scale,p.getZ(i)*scale)}geo.computeVertexNormals();worldUV(geo,2.5);const o=mesh(geo,rock,side*(8.05+rand()*.25),(side>0&&z> -5.0&&z< -1.4&&k===2)?4.3:.8+k*1.13,z);o.scale.set(1.25,1.20,1.23);o.rotation.set(rand()*.3,rand()*3,rand()*.2);if(k===2){const snow=mesh(new T.SphereGeometry(1,20,12),M.snow,o.position.x,o.position.y+1.00,z);snow.scale.set(1.00,.17,1.00)}}

 const ridgeSnow=ridge.slice(2,9).map(([x,y])=>[x,y+.055,1.6]);tube(ridgeSnow,.15,M.snow);
 box(12.65,.10,8.1,darkRock,0,-.015,-2.5,staticRoot,.025);
 // Long, fluted frozen flows bend over the rock lip. Their frosted veins remain still.
 const flows=[];function flow(x,index){const width=.23+(index*7%5)*.045;const curve=new T.CatmullRomCurve3([[x,8.10+Math.sin(index*2)*.18,1.65],[x+.10*Math.sin(index),6.9,2.25],[x-.09*Math.cos(index*2),5.2,2.60],[x+.08*Math.sin(index*3),3.30,3.05],[x-.05,.90,3.30],[x,.05,3.52]].map(p=>new T.Vector3(...p))),N=64,R=14,frames=curve.computeFrenetFrames(N,false),v=[],uv=[],ids=[];for(let i=0;i<=N;i++){const u=i/N,p=curve.getPoint(u),r=(width+.08*Math.sin(u*Math.PI)+.025*Math.sin(u*19+index))*(1-.32*u);for(let j=0;j<=R;j++){const a=j/R*Math.PI*2,rr=r*(1+.12*Math.cos(a*5+u*2)),n=frames.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(frames.binormals[i],Math.sin(a));v.push(...p.clone().addScaledVector(n,rr).toArray());uv.push(j/R,u*4)}if(i<N)for(let j=0;j<R;j++){const a=i*(R+1)+j,b=a+R+1;ids.push(a,a+1,b,a+1,b+1,b)}}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ids);geo.computeVertexNormals();mesh(geo,index%3?ice:deep);for(const s of[-1,1]){const pts=[];for(let j=0;j<=28;j++){const u=j/28,p=curve.getPoint(u);p.x+=s*.13;p.z+=.22;pts.push(p.toArray())}tube(pts,.012,edge)}flows.push(curve)}for(const[i,x]of[-3.58,-3.10,-2.76,-2.10,-1.76,-1.05,-.61,-.10,.68,1.10,2.0,2.72,3.28].entries())flow(x,i);const sheetVerts=[],sheetUV=[],sheetIDs=[];for(let row=0;row<=48;row++)for(let col=0;col<=36;col++){const u=col/36,v=row/48,x=-3.70+u*7.4+.05*Math.sin(v*8+u*7),y=8.13*(1-v)+.06*Math.sin(u*11),z=1.57+1.85*Math.pow(v,.65)+.065*Math.sin(u*17)*Math.sin(v*Math.PI);sheetVerts.push(x,y,z);sheetUV.push(u*2,v*3);if(row<48&&col<36){const a=row*37+col,b=a+37;sheetIDs.push(a,b,a+1,a+1,b,b+1)}}const sheetGeo=new T.BufferGeometry();sheetGeo.setAttribute('position',new T.Float32BufferAttribute(sheetVerts,3));sheetGeo.setAttribute('uv',new T.Float32BufferAttribute(sheetUV,2));sheetGeo.setIndex(sheetIDs);sheetGeo.computeVertexNormals();const sheetMat=deep.clone();sheetMat.side=T.DoubleSide;mesh(sheetGeo,sheetMat);const snowLip=mesh(new T.SphereGeometry(1,48,16),M.snow,0,8.30,1.66);snowLip.scale.set(3.92,.19,.85);
 const icicleGeo=new T.LatheGeometry([[.18,0],[.21,-.07],[.16,-.19],[.14,-.31],[.10,-.51],[.078,-.68],[.040,-.88],[0,-1.0]].reverse().map(p=>new T.Vector2(...p)),14),icicles=new T.InstancedMesh(icicleGeo,edge,84),dummy=new T.Object3D();for(let i=0;i<84;i++){const z=-6.05+rand()*7.10,x=-5.98+rand()*11.96,y=innerY(x,z);dummy.position.set(x,y+.04,z);const width=.38+rand()*.50;dummy.scale.set(width,.40+rand()*1.0,width);dummy.updateMatrix();icicles.setMatrixAt(i,dummy.matrix)}icicles.castShadow=icicles.receiveShadow=true;root.add(icicles);
 // A frozen pool is level and walkable, with fine fissures and buried-blue depth.
 const poolMat=ice.clone();poolMat.color.set('#789cb6');poolMat.roughness=.24;const pool=mesh(new T.CircleGeometry(4.2,96),poolMat,0,.032,5.45);pool.rotation.x=-Math.PI/2;pool.scale.y=.62;const poolBase=mesh(new T.CircleGeometry(4.23,96),deep,0,.018,5.45);poolBase.rotation.x=-Math.PI/2;poolBase.scale.y=.62;for(let i=0;i<15;i++){const a=rand()*Math.PI*2,r=.3+rand()*3.7,pts=[];for(let j=0;j<5;j++){const rr=r+j*.13;pts.push([Math.sin(a+j*.015)*rr,.039,5.45+Math.cos(a+j*.015)*rr*.62])}tube(pts,.005,edge)}const rings=[];for(let i=0;i<4;i++){const m=new T.MeshBasicMaterial({color:'#99e2df',transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}),o=mesh(new T.RingGeometry(.96,1,96),m,0,.045,5.45,root);o.rotation.x=-Math.PI/2;o.castShadow=o.receiveShadow=false;o.userData.excludeAO=true;rings.push(o)}
 sign('THE FROZEN WATERFALL','FOLLOW THE LANTERNS BEHIND THE ICE',2.2,.49,-7.1,1.5,7.2);for(const x of[-8.1,-6.1])beam([x,.02,7.14],[x,1.76,7.14],.075,.075,M.walnut);const entryRock=mesh(new T.SphereGeometry(1,20,14),rock,-5.9,.17,2.9);entryRock.scale.set(.36,.18,.32);const entryLamp=lantern(root,-5.9,.35,2.9,0,true);entryLamp.scale.setScalar(.65);combine(entryLamp);sign('THE EASTERN PASSAGE','A SECOND WAY TO THE SNOW',1.50,.29,6.12,2.80,-3.2,-Math.PI/2);
 // An explorer's resting alcove has thick wool, a field journal and a sheltered lamp.
 const wool=fabricMaterial('#745e79','tartan'),linen=fabricMaterial('#bac8bd','linen'),bench=new T.Group();bench.position.set(-4.85,0,-4.65);bench.rotation.y=Math.PI/2;staticRoot.add(bench);box(2.6,.15,.92,M.oak,0,.52,0,bench,.04);for(const x of[-1.08,1.08])for(const z of[-.25,.25])box(.12,.38,.12,M.walnut,x,.255,z,bench);box(2.52,.67,.12,M.russet,0,1.00,-.32,bench,.035);for(const x of[-.65,.65]){box(1.18,.17,.72,wool,x,.68,.01,bench,.055);const p=box(.43,.43,.17,linen,x*1.4,.98,-.18,bench,.06);p.rotation.x=.12}box(.80,.11,.80,M.oak,-4.8,.82,-2.4);for(const x of[-5.08,-4.52])for(const z of[-2.67,-2.13])box(.09,.72,.09,M.walnut,x,.405,z);// Turn the field guide toward the open side of the alcove.
 const journal=new T.Group();journal.position.set(-4.8,.875,-2.4);
 journal.rotation.y=Math.PI/2;staticRoot.add(journal);
 box(.66,.036,.57,M.walnut,0,.018,0,journal,.011);
 box(.62,.024,.54,M.cream,0,.048,0,journal,.005);
 box(.026,.061,.566,M.russet,-.316,.031,0,journal,.008);
 for(const z of [-.23,-.19,.19,.23])box(.029,.064,.009,M.gold,-.316,.032,z,journal);
 const art=canvasArt(960,800,q=>{
  q.fillStyle='#f1e4c3';q.fillRect(0,0,960,800);
  q.strokeStyle='#906b38';q.lineWidth=4;q.strokeRect(16,16,928,768);
  q.lineWidth=1;q.strokeRect(24,24,912,752);
  q.fillStyle='#244859';q.textAlign='center';q.font='bold 56px Georgia';
  q.fillText('THE WATERFALL’S ECHO',480,106);
  q.font='italic 36px Georgia';q.fillText('Watch the light. Remember its order.',480,165);
  q.fillStyle='#694934';q.fillRect(104,205,752,12);
  GROTTO_NOTES.forEach((note,i)=>{
   const x=210+i*270,y=275,h=(1.07-i*.19)*270;
   q.fillStyle='#845d29';q.fillRect(x-2,215,4,60);
   const facet=(pts,color)=>{
    q.beginPath();for(const [a,b] of pts)q.lineTo(x+a,y+b);
    q.closePath();q.fillStyle=color;q.fill();
   };
   facet([[-45,0],[45,0],[38,h-40],[0,h],[-38,h-40]],['#367477','#486889','#7e5484'][i]);
   facet([[-45,0],[13,0],[0,h],[-38,h-40]],note.color);
   facet([[-35,3],[-19,3],[-23,h-61]],'#fff9dd');
   q.fillStyle='#92662c';for(const offset of [3,31])q.fillRect(x-47,y+offset,94,8);
   q.fillStyle='#244859';q.font='bold 43px Georgia';
   q.fillText((i+1)+' · '+note.title.split(' ')[0],x,640);
  });
  q.font='34px Georgia';q.fillText('Play the three notes back to light the lantern.',480,730);
 });
 const page=mesh(new T.PlaneGeometry(.607,.525),new T.MeshStandardMaterial({map:art.texture,roughness:1}),0,.061,0,journal);
 page.rotation.x=-Math.PI/2;
 lantern(staticRoot,-5.85,1.40,-3.50,0,true);tube([[-6.20,2.50,-3.5],[-5.85,2.48,-3.5],[-5.85,2.31,-3.5]],.018,M.iron);
 // Three actual hanging crystals are supported by a timber beam held between stone piers.
 for(const x of[-2.45,2.45]){box(.60,1.2,.60,rock,x,.60,-4.9,staticRoot,.09);box(.17,3.35,.17,M.walnut,x,2.875,-4.9)}beam([-2.45,4.55,-4.9],[2.45,4.55,-4.9],.18,.22,M.oak);const crystals=[];for(let i=0;i<3;i++){const pivot=new T.Group();pivot.position.set(-1.2+i*1.2,4.48,-4.9);root.add(pivot);tube([[0,0,0],[0,-1.10,0]],.007,M.gold,pivot);const mat=ice.clone();mat.color.set(GROTTO_NOTES[i].color);mat.emissive.set(GROTTO_NOTES[i].color);mat.emissiveIntensity=.025;const len=1.07-i*.19;mesh(new T.LatheGeometry([[0,-1.10],[.13,-1.12],[.15,-1.18],[.13,-1.10-len+.14],[0,-1.10-len]].reverse().map(p=>new T.Vector2(...p)),6),mat,0,0,0,pivot);for(const y of[-1.14,-1.26]){const ring=mesh(new T.TorusGeometry(.14,.010,8,32),M.gold,0,y,0,pivot);ring.rotation.x=Math.PI/2}combine(pivot);const light=new T.PointLight(GROTTO_NOTES[i].color,0,5,1.8);light.position.set(0,-1.60,.25);pivot.add(light);crystals.push({pivot,mat,light})}sign('THE CRYSTAL ECHO','E · WATCH, THEN REPEAT WITH 1 · 2 · 3',2.75,.34,0,1.45,-4.72);
 // The lantern constellation is an original winter picture, set into the rear rock face.
 const stars=[],links=[],starMat=new T.MeshStandardMaterial({color:'#c7e6df',emissive:'#9bdecc',emissiveIntensity:.025,roughness:.26,metalness:.10});for(const[x,y]of LANTERN_STARS){const o=mesh(new T.OctahedronGeometry(.105),starMat,x*2.15,y-.20,-6.20,root);o.scale.y=1.3;stars.push(o)}for(const[a,b]of LANTERN_LINKS){const m=new T.MeshBasicMaterial({color:'#a8e1d4',transparent:true,opacity:.035,depthWrite:false}),aa=LANTERN_STARS[a],bb=LANTERN_STARS[b],o=tube([[aa[0]*2.15,aa[1]-.20,-6.18],[bb[0]*2.15,bb[1]-.20,-6.18]],.015,m,root);o.castShadow=false;o.userData.excludeAO=true;links.push(o)}const veil=canvasArt(512,128,q=>{const pixels=q.createImageData(512,128);for(let y=0;y<128;y++)for(let x=0;x<512;x++){const i=(y*512+x)*4;pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=255;pixels.data[i+3]=Math.sin(y/127*Math.PI)**2*Math.sin(x/511*Math.PI)**.7*210}q.putImageData(pixels,0,0)});const ribbons=[];for(let k=0;k<3;k++){const v=[],uv=[],ids=[];for(let i=0;i<=80;i++){const u=i/80,x=-3.4+u*6.8,y=5.35+Math.sin(u*Math.PI*2+k*.5)*.26;for(const s of[-1,1]){v.push(x,y+s*(.13+Math.sin(u*Math.PI)*.10),-6.10+Math.sin(u*Math.PI*2)*.06+k*.045);uv.push(u,s>0?1:0)}if(i<80){const a=i*2;ids.push(a,a+1,a+2,a+1,a+3,a+2)}}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ids);geo.computeVertexNormals();const mat=new T.MeshBasicMaterial({map:veil.texture,color:['#7fcebe','#9fb7e2','#beabc9'][k],transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}),o=mesh(geo,mat,0,0,0,root);o.castShadow=false;o.userData.excludeAO=true;ribbons.push(o)}
 // Six existing sources, with short warm pools and broad glacial bounce.
 const lights=[];
 for(const [xx,yy,zz,power,color,reach] of [
  [-5.9,.76,2.9,8,'#ffce88',5.5],
  [4.45,2.48,-2.95,18,'#99dcff',8],
  [-4.55,2.05,-3.58,15,'#ffce91',6],
  [0,4.58,-3.85,12,'#a3e3f4',7],
  [-2.35,3.55,.42,24,'#90d9ff',9],
  [2.15,2.95,3.95,10,'#a6d6e9',9]
 ]){
 const l=new T.PointLight(color,power,reach,1.8);l.position.set(xx,yy,zz);root.add(l);lights.push(l)}const hiddenLight=new T.PointLight('#9bdac7',0,9,1.8);hiddenLight.position.set(0,3.4,-5.8);root.add(hiddenLight);
 // Amber flame behind the centre jewel of the lantern constellation.
 const fireArt=canvasArt(256,384,q=>{
  const halo=q.createRadialGradient(128,207,8,128,207,128);
  halo.addColorStop(0,'#ffda76ee');halo.addColorStop(.45,'#ffa24066');halo.addColorStop(1,'#ff9a3400');
  q.fillStyle=halo;q.fillRect(0,0,256,384);
  for(const [size,color] of [[1,'#ffaf45'],[.72,'#ffe8a4'],[.41,'#fffde1']]){
   q.save();q.translate(128,280);q.scale(size,size);q.beginPath();q.moveTo(0,0);
   q.bezierCurveTo(-104,-21,-12,-122,-25,-222);
   q.bezierCurveTo(12,-189,95,-32,0,0);q.fillStyle=color;q.fill();q.restore();
  }
 });
 const flame=mesh(new T.PlaneGeometry(1.04,1.56),new T.MeshBasicMaterial({map:fireArt.texture,transparent:true,depthWrite:false}),0,3.04,-6.05,root);
 flame.castShadow=false;flame.visible=false;flame.userData.excludeAO=true;
 function illuminate(solved,t=10,reduced=false){const reveal=solved?(reduced?1:T.MathUtils.smoothstep(t,2.2,3.3)):0;
 flame.visible=reveal>0;flame.material.opacity=reveal;
 flame.scale.y=solved&&!reduced&&t<8?1+.045*Math.sin(t*6)*Math.sin(t*Math.PI/8):1;
 starMat.emissiveIntensity=solved?.42:.025;hiddenLight.intensity=5*reveal;hiddenLight.color.set(0xffc47b);for(let i=0;i<links.length;i++)links[i].material.opacity=solved?(!reduced&&t<6?T.MathUtils.smoothstep(t,i*.12,1.6+i*.12)*.62:.55):.035;for(let i=0;i<ribbons.length;i++)ribbons[i].material.opacity=solved?(reduced?.13:.13+Math.sin(t*.7+i)*.035):0;for(let i=0;i<rings.length;i++){const u=(t*.28+i/4)%1,s=.6+u*3.5;rings[i].scale.set(s,s*.62,1);rings[i].material.opacity=solved&&t<8&&!reduced?Math.sin(u*Math.PI)*.13:0}}
 function note(index,strength=0,time=0,reduced=false){for(let i=0;i<crystals.length;i++){const active=i===index,cr=crystals[i];cr.mat.emissiveIntensity=.025+(active?strength*.45:0);cr.light.intensity=active?strength*2.5:0;cr.pivot.rotation.z=active&&!reduced?Math.sin(time*13)*.026*strength:0}}
 c.batch();return{...c,rock,innerY,roofMeshes,flows,icicles,pool,rings,crystals,stars,links,ribbons,flame,lights,hiddenLight,sign,illuminate,note,art};
}
