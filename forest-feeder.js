import * as T from './vendor/three.module.js';
import {canvasArt} from './lodge-art.js?v=forest-1';
export const FEEDER_COLORS={pine:{title:'Pine green',color:'#526f62'},cranberry:{title:'Cranberry red',color:'#95545d'},blue:{title:'Winter blue',color:'#638797'}};
export function forestRecord(r){if(!r||!Number.isSafeInteger(r.completed)||r.completed<0)return null;return{color:Object.hasOwn(FEEDER_COLORS,r.color)?r.color:'pine',step:Number.isInteger(r.step)&&r.step>=0&&r.step<=3?r.step:0,completed:r.completed}}
export const FEEDER_HOME=new T.Vector3(-.7,1.295,-.6),FEEDER_HANG=new T.Vector3(1.7,1.76,8.9),ROOF_HOME=new T.Vector3(.90,1.3125,-.65);
const ease=(t,a,b)=>T.MathUtils.smoothstep(t,a,b);
export function buildForestFeeder(root,c){const{M,mesh,box,tube,lathe,beam,combine,robin,lantern}=c,paint=M.oak.clone();paint.color.set(FEEDER_COLORS.pine.color);paint.normalScale.set(.025,.025);const feeder=new T.Group();feeder.name='A hollow, roofed woodland seed tray';root.add(feeder);box(.54,.045,.40,M.oak,0,.0225,0,feeder,.014);for(const x of[-.25,.25])box(.04,.075,.40,paint,x,.083,0,feeder,.008);for(const z of[-.18,.18])box(.47,.075,.04,paint,0,.083,z,feeder,.008);for(const x of[-.23,.23])for(const z of[-.16,.16]){box(.029,.30,.029,paint,x,.20,z,feeder,.004);mesh(new T.SphereGeometry(.005,10,8),M.gold,x,.085,z+Math.sign(z)*.024,feeder)}for(const x of[-.31,.31]){const perch=mesh(new T.CylinderGeometry(.012,.012,.47,16),M.oak,x,.08,0,feeder);perch.rotation.x=Math.PI/2;for(const z of[-.15,.15])beam([Math.sign(x)*.23,.06,z],[x,.065,z],.018,.018,paint,feeder)}// Painted apron with a gilded pinstripe and a repeating spruce pattern.
 for(const side of [-1,1]){
  box(.446,.004,.003,M.gold,0,.056,side*.201,feeder);
  for(let j=-3;j<=3;j++){
   const x=j*.059;
   box(.003,.031,.003,M.ivory,x,.088,side*.202,feeder);
   for(const d of [-1,1])for(let k=0;k<2;k++)
    box(.003,.020,.003,M.ivory,x+d*.007,.084+k*.011,side*.202,feeder).rotation.z=d*.78;
  }
 }
 combine(feeder);
 const roof=new T.Group();roof.name='Removable cedar feeder roof and hanging loop';root.add(roof);for(const side of[-1,1]){const o=box(Math.hypot(.33,.17),.035,.55,M.walnut,side*.165,.085,0,roof,.008);o.rotation.z=-side*Math.atan2(.17,.33);for(let i=0;i<6;i++){const xx=side*(.025+i*.055),yy=.17-Math.abs(xx)/.33*.17+.021;tube([[xx,yy,-.25],[xx,yy,.25]],.002,M.oak,roof)}}tube([[-.12,.17,0],[-.08,.29,0],[0,.31,0],[.08,.29,0],[.12,.17,0]],.006,M.gold,roof);// Matched bargeboards, brass ridge and eight-point marquetry stars.
 for(const face of [-1,1]){
  for(const side of [-1,1]){
   const angle=-side*Math.atan2(.17,.33);
   box(.378,.036,.018,paint,side*.165,.085,face*.28,roof,.004).rotation.z=angle;
   box(.36,.005,.003,M.ivory,side*.165,.085,face*.29,roof).rotation.z=angle;
  }
  box(.084,.084,.014,paint,0,.104,face*.277,roof,.005).rotation.z=Math.PI/4;
  for(let i=0;i<4;i++)box(.006,.076,.004,M.gold,0,.104,face*.286,roof).rotation.z=i*Math.PI/4;
  mesh(new T.SphereGeometry(.010,12,8),M.ivory,0,.104,face*.29,roof);
 }
 tube([[0,.191,-.287],[0,.191,.287]],.009,M.gold,roof);
 combine(roof);
 const seedMat=new T.MeshStandardMaterial({color:'#b3a17b',roughness:1}),seedGeo=new T.SphereGeometry(.0055,8,6),seeds=new T.InstancedMesh(seedGeo,seedMat,220),dummy=new T.Object3D();feeder.add(seeds);let randSeed=6103;const rand=()=>{randSeed=(randSeed*1664525+1013904223)>>>0;return randSeed/4294967296};for(let i=0;i<220;i++){dummy.position.set((rand()-.5)*.43,.053+rand()*.012,(rand()-.5)*.27);dummy.rotation.set(rand()*3,rand()*6,rand()*3);dummy.scale.set(1,1.7,.65);dummy.updateMatrix();seeds.setMatrixAt(i,dummy.matrix);seeds.setColorAt(i,new T.Color(i%3?'#b6a17a':'#564e3b'))}
 seeds.computeBoundingSphere();
 const crock=new T.Group();crock.position.set(-1.92,1.295,-.62);root.add(crock);lathe([[0,0],[.13,0],[.18,.06],[.18,.27],[.17,.34],[.153,.34],[.155,.26],[.155,.06],[0,.04]],M.ivory,0,0,0,crock);const grainDisk=mesh(new T.CircleGeometry(.151,48),seedMat,0,.275,0,crock);grainDisk.rotation.x=-Math.PI/2;for(let i=0;i<65;i++){const a=rand()*Math.PI*2,r=Math.sqrt(rand())*.14,o=mesh(seedGeo,i%2?M.walnut:seedMat,Math.sin(a)*r,.28+rand()*.008,Math.cos(a)*r,crock);o.scale.set(1,1.7,.65);o.rotation.set(rand()*3,rand()*3,rand()*3)}for(const y of [.085,.216,.254])
  mesh(new T.TorusGeometry(.18,.004,6,52),paint,0,y,0,crock).rotation.x=Math.PI/2;
 for(let j=0;j<20;j++){
  const a=j*Math.PI/10;
  const leaf=mesh(new T.OctahedronGeometry(.016),paint,.181*Math.sin(a),.15,.181*Math.cos(a),crock);
  leaf.rotation.y=a;leaf.scale.set(1,2.5,.32);
 }
 combine(crock);
 const scoop=new T.Group();scoop.name='Hollow beech seed scoop';root.add(scoop);lathe([[0,0],[.067,0],[.093,.03],[.10,.11],[.087,.12],[.078,.10],[.075,.035],[0,.025]],M.oak,0,0,0,scoop);tube([[.08,.07,0],[.20,.10,0],[.32,.12,0]],.018,M.walnut,scoop);combine(scoop);const scoopHome=new T.Vector3(-1.92,1.60,-.62);
 const pour=new T.InstancedMesh(seedGeo,seedMat,36);root.add(pour);pour.visible=false;pour.frustumCulled=false;
 // A real sash in the centre bay opens before the completed feeder passes through it.
 const sash=new T.Group();sash.position.set(1.277,0,6.20);root.add(sash);for(const x of[.015,.831])box(.030,1.84,.06,M.oak,x,2.35,0,sash,.004);for(const y of[1.43,3.27,2.35])box(.846,.030,.06,M.oak,.423,y,0,sash,.004);const sashGlass=new T.MeshPhysicalMaterial({map:null,color:'#c0d0c8',transparent:true,opacity:.10,roughness:.33,depthWrite:false,side:T.DoubleSide});mesh(new T.PlaneGeometry(.79,1.79),sashGlass,.423,2.35,0,sash).userData.excludeAO=true;tube([[.73,2.28,-.035],[.73,2.28,-.09],[.73,2.41,-.09]],.009,M.gold,sash);for(const y of[1.65,3.04])box(.08,.08,.06,M.gold,.012,y,0,sash,.006);
 // The feeder hangs from an independent, braced outdoor post clear of the cabin windows.
 box(.15,2.40,.15,M.walnut,3.2,1.39,8.9);box(.25,.16,.25,M.stone,3.2,.22,8.9);beam([3.2,2.58,8.9],[1.7,2.58,8.9],.11,.11,M.oak);beam([3.2,1.95,8.9],[2.55,2.58,8.9],.07,.07,M.oak);tube([[1.7,2.59,8.9],[1.7,2.44,8.9],[1.74,2.405,8.9],[1.78,2.44,8.9]],.006,M.iron);box(.19,.12,.20,M.snow,3.2,2.65,8.9,undefined,.025);
 const postLantern=lantern(root,2.84,2.03,9.42,0,true);postLantern.scale.setScalar(.48);tube([[3.2,2.55,8.93],[2.84,2.55,9.42],[2.84,2.47,9.42]],.013,M.iron);const birdLight=new T.PointLight('#ffe0b1',5,5,1.9);birdLight.position.set(2.84,2.20,9.42);root.add(birdLight);
 // Fine layered feather marks distinguish a living woodland robin from the carved shop toys.
 function plumage(color){const art=canvasArt(256,256,q=>{q.fillStyle=color;q.fillRect(0,0,256,256);for(let row=0;row<24;row++)for(let col=0;col<16;col++){const x=col*18+(row%2?9:0),y=row*12;q.strokeStyle=(row+col)%3?'#e8d5aa28':'#332d2928';q.lineWidth=.8;q.beginPath();q.moveTo(x-6,y-3);q.quadraticCurveTo(x,y+9,x+6,y-3);q.stroke()}});return new T.MeshStandardMaterial({map:art.texture,bumpMap:art.texture,bumpScale:.0006,roughness:.96})}
 const feather=plumage('#776c59'),rust=plumage('#a75e39'),wing=plumage('#5e5b4c'),feet=new T.MeshStandardMaterial({color:'#655243',roughness:.94}),bird=robin(root,0,0,0,-Math.PI/2);bird.name='A visiting woodland robin';bird.rotation.order='YXZ';bird.scale.setScalar(.8);bird.traverse(o=>{if(o.isMesh){if(o.material===M.bird)o.material=feather;else if(o.material===M.breast)o.material=rust;else if(o.material===M.walnut)o.material=wing;else if(o.material===M.gold)o.material=feet}});const wings=bird.userData.wings;let step=0,arrival=10,birdTime=0;
 const birdPerch=new T.Vector3(FEEDER_HANG.x+.31,FEEDER_HANG.y+.094,FEEDER_HANG.z),flight=new T.CubicBezierCurve3(new T.Vector3(6,3.3,12.5),new T.Vector3(4.8,3.0,11),new T.Vector3(2.9,2.6,9.8),birdPerch);
 function select(color){paint.color.set(FEEDER_COLORS[color].color)}
 function pose(s){step=s;feeder.position.copy(s===3?FEEDER_HANG:FEEDER_HOME);roof.position.copy(s>1?feeder.position.clone().add(new T.Vector3(0,.35,0)):ROOF_HOME);seeds.count=s>0?220:0;scoop.position.copy(scoopHome);scoop.rotation.z=0;pour.visible=false;sash.rotation.y=0;bird.visible=s===3;arrival=10;bird.position.copy(birdPerch)}
 const spout=new T.Vector3(),floor=new T.Vector3();function fill(t,reduced){const u=ease(t,0,1.4)*(1-ease(t,3.7,5.1));scoop.position.lerpVectors(scoopHome,new T.Vector3(-.7,1.85,-.6),reduced?0:u);scoop.position.y+=reduced?0:Math.sin(u*Math.PI)*.24;scoop.rotation.z=reduced?0:1.97*ease(t,1.35,1.8)*(1-ease(t,3.2,3.6));seeds.count=Math.floor(ease(t,1.8,3.2)*220);pour.visible=!reduced&&t>=1.8&&t<3.2;if(pour.visible){scoop.updateMatrix();spout.set(-.09,.11,0).applyMatrix4(scoop.matrix);floor.copy(spout);floor.y=FEEDER_HOME.y+.065;for(let i=0;i<36;i++){const v=((t*1.8+i/36)%1);dummy.position.lerpVectors(spout,floor,v);dummy.position.x+=Math.sin(i*5.2)*.015;dummy.position.z+=Math.cos(i*4.8)*.012;dummy.scale.set(1,1.7,.65);dummy.updateMatrix();pour.setMatrixAt(i,dummy.matrix)}pour.instanceMatrix.needsUpdate=true}return t>=5.1}
 function fitRoof(t,reduced){const u=ease(t,0,3.2),target=FEEDER_HOME.clone().add(new T.Vector3(0,.35,0));roof.position.lerpVectors(ROOF_HOME,target,reduced?(u===1?1:0):u);if(!reduced)roof.position.y+=Math.sin(u*Math.PI)*.65;return t>=3.2}
 function hang(t,reduced){sash.rotation.y=-Math.PI/2*ease(t,0,.85)*(1-ease(t,5.25,6.25));if(reduced){feeder.position.copy(t>=6.25?FEEDER_HANG:FEEDER_HOME)}else if(t<2.8){const u=ease(t,.9,2.8);feeder.position.lerpVectors(FEEDER_HOME,new T.Vector3(1.7,1.85,5.20),u);feeder.position.y+=Math.sin(u*Math.PI)*.24}else if(t<4.1){feeder.position.set(1.7,1.85,T.MathUtils.lerp(5.2,7.3,ease(t,2.8,4.1)))}else feeder.position.lerpVectors(new T.Vector3(1.7,1.85,7.3),FEEDER_HANG,ease(t,4.1,5.2));roof.position.copy(feeder.position).add(new T.Vector3(0,.35,0));return t>=6.25}
 function arrive(){arrival=0;birdTime=0}
 function updateBird(dt,t,near,reduced){birdLight.visible=near;bird.visible=step===3&&near;if(!bird.visible)return;arrival+=dt;birdTime+=dt;const u=ease(arrival,0,3);bird.position.copy(reduced?birdPerch:flight.getPoint(u));bird.rotation.set(0,-Math.PI/2,0);const flap=reduced?0:Math.sin(arrival*32)*(1-u)*.75;wings[0].rotation.z=flap;wings[1].rotation.z=-flap;if(u===1&&!reduced){const cycle=birdTime%8;bird.rotation.x=cycle>4&&cycle<5.4?Math.sin((cycle-4)/1.4*Math.PI)**2*1.1:0;bird.rotation.y+=Math.sin(birdTime*.9)*.12}}
 pose(0);return{feeder,roof,seeds,crock,scoop,pour,sash,sashGlass,bird,wings,birdPerch,flight,select,pose,fill,fitRoof,hang,arrive,updateBird,get birdState(){return step!==3?'waiting':arrival<3?'arriving':'perched'}};
}
