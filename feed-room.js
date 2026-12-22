import {surfaceTexture} from './surface-source.js';
import {drawLedger,dressBench} from './feed-details.js';
import * as T from './vendor/three.module.js';
import {musicCraft} from './music-props.js';
import {canvasArt} from './lodge-art.js?v=feed-1';
import {buildFeedPail,grainTexture,FEED_TEAMS} from './feed-props.js';
export const BARN_WALLS=[[-3.9,7,4.2,.24],[3.9,7,4.2,.24],[0,-7,12,.24],[-6,0,.24,14],[6,-5.9,.24,2.2],[6,2.1,.24,9.8]];
export const BARN_FURNITURE=[[-.9,.2,4.8,2.0],[3.5,.2,1.9,1.35],[-5.1,-3.8,1.2,4.5],[-4.9,3.8,1.5,2.7],[4.2,5.9,2.5,1.2],[0,-5.9,8.2,1.2],[-5.4,-3.15,.24,.24],[5.4,-3.15,.24,.24]];
export function buildFeedRoom(root,finish){const c=musicCraft(root,finish),{M,staticRoot,mesh,box,beam,tube,lathe,lantern,combine}=c;M.plaster.color.set('#c7bca2');M.russet.color.set('#8b4944');M.oak.color.set('#b79b72');M.walnut.color.set('#80654c');M.cream.color.set('#dfd0ac');M.roof.color.set('#4b6159');M.flame.opacity=.32;M.core.color.set('#dfbd8a');const green=M.oak.clone();green.color.set('#466359');const windows=[];
 function sign(title,sub,w,h,x,y,z,yaw=0,parent=staticRoot){const high=Math.round(1024*h/w),art=canvasArt(1024,high,q=>{q.fillStyle='#3f5143';q.fillRect(0,0,1024,high);q.strokeStyle='#baa374';q.lineWidth=4;q.strokeRect(8,8,1008,high-16);q.fillStyle='#edddb4';q.textAlign='center';q.textBaseline='middle';q.font=`${high*.30}px Georgia`;q.fillText(title,512,high*.38,980);q.font=`${high*.16}px Georgia`;q.fillText(sub,512,high*.74,980)});const o=mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:art.texture,roughness:.96}),x,y,z,parent);o.rotation.y=yaw;return o}
 function wall(axis,fixed,start,end,holes=[]){
  (root.userData.solidWalls??=[]).push({axis,fixed,start,end,holes,low:.13,high:3.85,alongZ:true});
  const s=new T.Shape();s.moveTo(start,.13);s.lineTo(end,.13);s.lineTo(end,3.85);s.lineTo(start,3.85);s.closePath();for(const[a,b,low,high]of holes){const h=new T.Path();h.moveTo(a,low);h.lineTo(a,high);h.lineTo(b,high);h.lineTo(b,low);h.closePath();s.holes.push(h)}const o=mesh(new T.ExtrudeGeometry(s,{depth:.24,bevelEnabled:false}),M.plaster);if(axis==='z')o.position.z=fixed-.12;else{o.position.x=fixed+.12;o.rotation.y=-Math.PI/2}for(let x=start+.145;x<end;x+=.30){const cuts=[.14,...holes.filter(h=>x>h[0]&&x<h[1]).flatMap(h=>[h[2],h[3]]),3.85].sort((a,b)=>a-b);for(let i=0;i<cuts.length-1;i+=2){const lo=cuts[i],hi=cuts[i+1];box(axis==='z'?.285:.035,hi-lo,axis==='z'?.035:.285,M.russet,axis==='z'?x:fixed+Math.sign(fixed)*.145,(lo+hi)/2,axis==='z'?fixed+Math.sign(fixed)*.145:x)}}for(const y of[.25,1.15,3.75]){const cuts=[start,...holes.filter(h=>h[2]<y&&h[3]>y).flatMap(h=>[h[0],h[1]]),end].sort((a,b)=>a-b);for(let i=0;i<cuts.length-1;i+=2)box(axis==='z'?cuts[i+1]-cuts[i]:.10,.11,axis==='z'?.10:cuts[i+1]-cuts[i],M.walnut,axis==='z'?(cuts[i+1]+cuts[i])/2:fixed-Math.sign(fixed)*.18,y,axis==='z'?fixed-Math.sign(fixed)*.18:(cuts[i+1]+cuts[i])/2)}}
 wall('z',7,-6,6,[[-1.8,1.8,.13,3.50],[-5.2,-3.1,1.6,3.25],[3.1,5.2,1.6,3.25]]);wall('z',-7,-6,6,[[-4.8,-2.4,1.55,3.05],[2.4,4.8,1.55,3.05]]);wall('x',-6,-7,7,[[-5.25,-2.75,1.65,3.20],[2.75,5.25,1.65,3.20]]);wall('x',6,-7,7,[[-4.8,-2.8,.13,3.2],[2.3,4.9,1.65,3.20]]);
 function window(x,z,w,low,high,yaw=0){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=yaw;staticRoot.add(g);for(const u of[-w/2,w/2])box(.11,high-low+.18,.30,M.oak,u,(low+high)/2,0,g);for(const y of[low,high])box(w+.20,.11,.30,M.oak,0,y,0,g);box(w+.30,.08,.40,M.walnut,0,low-.07,0,g);for(let i=1;i<Math.max(2,Math.round(w/.75));i++)box(.03,high-low,.07,M.cream,-w/2+i*w/Math.max(2,Math.round(w/.75)),(low+high)/2,0,g);box(w,.03,.07,M.cream,0,(low+high)/2,0,g);windows.push({x,z,w,low:low+.06,high:high-.06,yaw})}for(const x of[-4.15,4.15])window(x,7,2.1,1.6,3.25);for(const x of[-3.6,3.6])window(x,-7,2.4,1.55,3.05,Math.PI);for(const z of[-4,4])window(-6,z,2.5,1.65,3.2,Math.PI/2);window(6,3.6,2.6,1.65,3.2,-Math.PI/2);
 // A joined gambrel roof creates a broad, tall agricultural interior.
 const points=[[0,7.35],[3.7,6.55],[6.6,3.15]];for(const side of[-1,1])for(let i=0;i<2;i++){const a=points[i],b=points[i+1],dx=b[0]-a[0],dy=b[1]-a[1],angle=Math.atan2(dy,dx);for(const[m,offset,h]of[[M.cream,-.06,.12],[M.roof,.08,.13],[M.snow,.20,.09]]){const o=box(Math.hypot(dx,dy)+.045,h,15.7,m,side*(a[0]+b[0])/2,(a[1]+b[1])/2+offset,0);o.rotation.z=side*angle}}box(.13,.13,15.8,M.roof,0,7.42,0);box(.12,.065,15.82,M.snow,0,7.525,0);
 for(const z of[-7,7]){const s=new T.Shape();s.moveTo(-6,3.85);s.lineTo(-3.7,6.55);s.lineTo(0,7.35);s.lineTo(3.7,6.55);s.lineTo(6,3.85);s.closePath();if(z>0){const h=new T.Path();h.moveTo(-.9,4.95);h.lineTo(-.9,6.15);h.lineTo(.9,6.15);h.lineTo(.9,4.95);h.closePath();s.holes.push(h)}mesh(new T.ExtrudeGeometry(s,{depth:.20,bevelEnabled:false}),M.russet,0,0,z-.10);for(const side of[-1,1]){beam([side*6,3.85,z],[side*3.7,6.55,z],.18,.20,M.oak);beam([side*3.7,6.55,z],[0,7.35,z],.18,.20,M.oak)}}window(0,7.03,1.8,4.95,6.15,0);
 for(const z of[-5.8,-1.0,4.8]){beam([-5.85,3.9,z],[5.85,3.9,z],.18,.20,M.walnut);for(const side of[-1,1]){beam([side*5.85,3.9,z],[side*3.64,6.48,z],.15,.18,M.walnut);beam([side*3.64,6.48,z],[0,7.24,z],.15,.18,M.walnut);beam([side*2.2,3.9,z],[0,7.24,z],.12,.13,M.oak)}}
 for(const x of[-5.92,5.92])for(const z of[-6.95,6.95])box(.20,3.8,.20,M.walnut,x,2.0,z);
 // The flagstone aisle contrasts with warm timber walls and loft boards.
 box(11.9,.09,13.9,M.walnut,0,.07,0);for(let row=0;row<15;row++)for(let col=0;col<11;col++){const left=Math.max(-5.90,-5.90+col*1.2-(row%2?.6:0)),right=Math.min(5.90,-5.90+(col+1)*1.2-(row%2?.6:0)-.025);if(right>left)box(right-left,.045,.89,M.stone,(left+right)/2,.1375,-6.5+row*.92,staticRoot,.012)}
 sign('PINE & PROVENDER','THE FEED BARN · CARE FOR THE SLEIGH TEAM',5.2,.72,0,4.26,7.18);for(const x of[-1.88,1.88])box(.16,3.55,.34,M.oak,x,1.84,7);box(3.95,.17,.36,M.oak,0,3.57,7);for(const x of[-2.65,2.65]){lantern(staticRoot,x,2.0,7.35,0,true);beam([x,2.92,7.35],[x,3.23,7.14],.015,.015,M.iron)}for(const z of[-4.88,-2.72])box(.14,3.25,.33,M.oak,6,1.76,z);box(.33,.14,2.32,M.oak,6,3.29,-3.8);box(4.2,.13,1.2,M.stone,0,.14,7.60);box(4.45,.09,1.0,M.stone,0,.065,8.65);box(1.0,.12,2.6,M.stone,6.45,.10,-3.8);
 // Hay loft: a real load-bearing platform and guard rail above rear storage.
 box(11.0,.20,3.15,M.oak,0,3.45,-5.0);for(const x of[-5.4,5.4])box(.22,3.38,.22,M.walnut,x,1.85,-3.15);beam([-5.4,3.28,-3.35],[5.4,3.28,-3.35],.22,.50,M.walnut);for(let i=0;i<17;i++)box(.07,.82,.07,green,-5.25+i*.66,3.96,-3.36);for(const y of[3.60,4.38])box(10.8,.08,.08,M.oak,0,y,-3.36);sign('WINTER FORAGE LOFT','A DRY STORE ABOVE THE KEEPER’S AISLE',3.1,.34,0,4.05,-3.26);
 const hayMap=surfaceTexture('./models/shared-textures/1f3eeb4a8d2640b6b4503da031063e0aac3355f6c0fc3fbd6877ea49e753b656.jpg');hayMap.colorSpace=T.SRGBColorSpace;hayMap.wrapS=hayMap.wrapT=T.RepeatWrapping;hayMap.anisotropy=8;const hay=new T.MeshStandardMaterial({map:hayMap,bumpMap:hayMap,bumpScale:.004,color:'#c3ae76',roughness:1});const twine=new T.MeshStandardMaterial({color:'#b29a6c',roughness:1});function bale(x,y,z,yaw=0){const g=new T.Group();g.position.set(x,y,z);g.rotation.y=yaw;staticRoot.add(g);box(1.18,.68,.80,hay,0,.34,0,g,.065);for(const xx of[-.33,.33])tube([[xx,.02,-.38],[xx,.65,-.38],[xx,.69,0],[xx,.65,.38],[xx,.02,.38],[xx,.012,0],[xx,.02,-.38]],.009,twine,g);return g}for(let row=0;row<2;row++)for(let i=0;i<7;i++)bale(-4.1+i*1.34,3.56+row*.69,-5.65+row*.38,(i%2?1:-1)*.025);for(const p of[[-5.1,.17,3.1],[-5.1,.17,4.0],[-5.1,.17,4.9],[-5.1,.87,3.55]])bale(...p);
 // Detailed burlap sacks have a gathered neck, stitched seam and original labels.
 const burlap=canvasArt(256,256,q=>{q.fillStyle='#b5a17d';q.fillRect(0,0,256,256);for(let i=0;i<256;i+=4){q.fillStyle=i%8?'#d7c39b90':'#7a694b90';q.fillRect(i,0,1,256);q.fillRect(0,i,256,1)}}),sackMat=new T.MeshStandardMaterial({map:burlap.texture,bumpMap:burlap.texture,bumpScale:.0015,roughness:1,color:'#d5bd95'});function sack(parent,x,y,z,yaw=0){const g=new T.Group();g.position.set(x,y,z);g.rotation.y=yaw;parent.add(g);const s=lathe([[0,0],[.20,.02],[.27,.12],[.285,.40],[.235,.67],[.11,.76],[.10,.86],[.13,.90],[.075,.88],[.06,.78],[0,.75]],sackMat,0,0,0,g);
  const seed=x*13+z;
  const vertices=s.geometry.attributes.position;
  for(let i=0;i<vertices.count;i++){
   const h=vertices.getY(i),angle=Math.atan2(vertices.getZ(i),vertices.getX(i));
   const fold=1+(.025+.10*T.MathUtils.smoothstep(h,.65,.90))*Math.sin(8*angle+seed+h*3);
   vertices.setXYZ(i,vertices.getX(i)*fold+.044*h*h*Math.cos(seed),h+.019*Math.sin(5*angle+seed)*T.MathUtils.smoothstep(h,.8,.9),vertices.getZ(i)*fold*.73);
  }
  s.geometry.computeVertexNormals();
  for(const yy of [.768,.78,.792]){
   const loop=mesh(new T.TorusGeometry(.109,.007,6,32),twine,.026*Math.cos(seed),yy,0,g);
   loop.rotation.x=Math.PI/2;loop.scale.y=.74;
  }
  for(const side of [-1,1])tube([[.026*Math.cos(seed),.78,.08],[side*.043,.752,.099],[side*.072,.697,.162]],.005,twine,g);
  const tag=sign('WINTER OATS','NORTH POLE STORES',.30,.19,0,.39,0,0,g);
  tag.geometry=new T.PlaneGeometry(.30,.19,16,4);
  const uv=tag.geometry.attributes.position;
  for(let j=0;j<uv.count;j++){
   const h=uv.getY(j)+.39,u=uv.getX(j),r=.285-Math.max(0,h-.4)*.185-Math.max(0,.4-h)*.054;
   uv.setZ(j,.012+.73*Math.sqrt(r*r-u*u));
  }
  tag.geometry.computeVertexNormals();
  combine(g);return g
 }
 for(const [i,[x,z]] of [[-3.56,-6.25],[-2.86,-6.20],[-3.29,-5.67],[-2.09,-6.12],[-1.42,-6.23],[1.55,-6.13],[2.22,-6.24],[2.94,-6.21],[3.64,-6.25],[3.29,-5.65]].entries()){
  const bag=sack(staticRoot,x,.17,z,.32*Math.sin(i*4));
  bag.scale.set(1+.08*Math.cos(i),.91+.16*Math.sin(i*2),1);
 }
 for(let i=0;i<3;i++)sack(staticRoot,2.2+i*.65,.17,5.85,Math.PI+(i%2?1:-1)*.08);
 // Three proper grain bins line the left wall; the visitor bench remains central and clear.
 const grainMat=new T.MeshStandardMaterial({map:grainTexture(),bumpMap:grainTexture(),bumpScale:.001,roughness:1});for(let i=0;i<3;i++){const g=new T.Group();g.position.set(-5.08,0,-5.2+i*1.48);g.rotation.y=Math.PI/2;staticRoot.add(g);box(1.24,1.0,.97,green,0,.67,0,g,.04);box(1.14,.045,.86,M.walnut,0,1.19,0,g);box(.99,.025,.73,grainMat,0,1.224,0,g);for(const x of[-.60,.60])box(.06,.12,1.02,M.oak,x,1.24,0,g);for(const z of[-.47,.47])box(1.24,.12,.06,M.oak,0,1.24,z,g);sign(['WINTER OATS','MEADOW CHAFF','CLEAN STRAW'][i],'DRY STORE · KEEP THE GRAIN DRY',1.1,.29,0,.90,.50,0,g)}
 function workTable(x,z,w,d){box(w,.14,d,M.oak,x,1.16,z);for(const xx of[-w/2+.22,w/2-.22])for(const zz of[-d/2+.20,d/2-.20])box(.15,.94,.15,green,x+xx,.63,z+zz);box(w-.35,.07,d-.34,M.walnut,x,.38,z)}workTable(-.9,.2,4.8,2.0);workTable(3.5,.2,1.9,1.35);box(1.75,.04,1.18,M.walnut,3.5,1.25,.2);for(const z of[-.36,.76])box(1.75,.11,.05,green,3.5,1.325,z);sign('THE KEEPER’S PICKUP SHELF','A PAIL PREPARED WITH CARE',1.7,.28,3.5,.89,.92);sign('THE WINTER FEED BENCH','E · MEASURE, MIX & LABEL A PAIL',3.90,.35,-.9,.84,1.245);
 // Open measuring bin and a small forage basket sit on the worktop.
 for(const x of[-2.70,-2.0])box(.035,.25,.72,green,x,1.36,-.30);for(const z of[-.65,.05])box(.72,.25,.035,M.oak,-2.35,1.36,z);box(.66,.025,.66,grainMat,-2.35,1.39,-.30);sign('WINTER OATS','THE MEASURING BIN',.64,.13,-2.35,1.36,.075);
 const wicker=new T.MeshStandardMaterial({map:burlap.texture,bumpMap:burlap.texture,bumpScale:.001,color:'#b39769',roughness:1});const forageBasket=new T.Group();forageBasket.position.set(.72,1.235,.20);staticRoot.add(forageBasket);lathe([[0,0],[.20,0],[.27,.06],[.28,.24],[.25,.24],[.24,.05],[0,.05]],wicker,0,0,0,forageBasket);for(let i=0;i<12;i++)mesh(new T.TorusGeometry(.22+i*.004,.003,6,40),M.walnut,0,.025+i*.018,0,forageBasket).rotation.x=Math.PI/2;for(let i=0;i<22;i++){const a=i*Math.PI/11;tube([[Math.cos(a)*.207,.025,Math.sin(a)*.207],[Math.cos(a)*.26,.12,Math.sin(a)*.26],[Math.cos(a)*.276,.23,Math.sin(a)*.276]],.003,wicker,forageBasket)}dressBench(c,green,forageBasket,hay);
 const craft=buildFeedPail(root,c);
 // A legible illustrated keeper’s ledger and a set of eight loft stars.
 const ledger=new T.Group();ledger.position.set(0,2.30,-6.78);staticRoot.add(ledger);box(2.25,1.65,.07,M.oak,0,0,0,ledger);const ledgerArt=canvasArt(1024,768,(q,...args)=>drawLedger(q,FEED_TEAMS,...args));
 for(const side of [-1,1]){
  box(.065,1.64,.084,M.walnut,side*1.09,0,.047,ledger);
  box(2.25,.068,.084,M.walnut,0,side*.786,.047,ledger);
  for(const j of [-1,1])mesh(new T.SphereGeometry(.022,12,8),M.gold,side*1.09,j*.786,.09,ledger);
 }
 mesh(new T.PlaneGeometry(2.10,1.50),new T.MeshStandardMaterial({map:ledgerArt.texture,roughness:.98}),0,0,.043,ledger);
 // Paired brass stars on the painted loft beam.
 const stars=[],ids=Object.keys(FEED_TEAMS);
 const star=new T.Shape(Array.from({length:10},(_,k)=>{
  const a=k*Math.PI/5+Math.PI/2,r=k%2?.067:.15;
  return new T.Vector2(Math.cos(a)*r,Math.sin(a)*r);
 }));
 const casting=new T.ExtrudeGeometry(star,{depth:.024,bevelSize:.005,bevelThickness:.004,bevelSegments:2});
 const rim=new T.TorusGeometry(.169,.012,6,32);
 for(const [i,id] of ids.entries()){
  const x=(i-1.5)*2.52;
  box(2.45,.55,.126,M.oak,x,3.28,-3.05);
  box(2.39,.485,.045,i%2?green:M.russet,x,3.28,-2.976);
  const lettering=canvasArt(768,216,q=>{
   q.fillStyle='#ffedba';q.textAlign='center';q.font='bold 82px Georgia';
   q.fillText(FEED_TEAMS[id],384,137,750);
   q.strokeStyle='#dfae63';q.lineWidth=5;
   for(const y of [26,188]){
    q.beginPath();q.moveTo(64,y);q.lineTo(704,y);q.stroke();
    for(const d of [-1,1])for(let n=0;n<5;n++){
     const a=64+n*24;
     q.beginPath();q.moveTo(a,y);q.lineTo(a-16,y+d*13);
     q.moveTo(768-a,y);q.lineTo(784-a,y+d*13);q.stroke();
    }
   }
  }).texture;
  mesh(new T.PlaneGeometry(1.53,.43),new T.MeshStandardMaterial({map:lettering,alphaTest:.35,emissiveMap:lettering,emissive:0xffffff,emissiveIntensity:.58}),x,3.28,-2.948);
  for(const side of [-1,1]){
   const sx=x+side*.98;
   mesh(rim,M.gold,sx,3.28,-2.944);
   const m=new T.MeshStandardMaterial({color:'#947446',metalness:.4,roughness:.48,emissive:'#ffbf57',emissiveIntensity:.025});
   mesh(casting,m,sx,3.28,-2.947);stars.push(m);
   for(const y of [3.09,3.47])mesh(new T.SphereGeometry(.019,8,6),M.gold,x+side*1.136,y,-2.95);
  }
 }
 function setSupplied(supplied){
  ids.forEach((id,i)=>{
   const v=supplied.has(id)?1.8:.025;
   stars[i*2].emissiveIntensity=stars[i*2+1].emissiveIntensity=v;
  });
 }
 // Pegged tools and a hand rope stay against a solid wall pier, clear of windows.
 const tools=new T.Group();tools.position.set(-5.81,2.05,0);tools.rotation.y=Math.PI/2;staticRoot.add(tools);box(2.20,1.4,.07,M.walnut,0,0,0,tools);for(let i=0;i<4;i++){const x=-.75+i*.5;mesh(new T.SphereGeometry(.021,10,8),M.gold,x,.48,.08,tools);beam([x,-.45,.11],[x,.35,.11],.020,.020,M.oak,tools);box(.21,.20,.025,i%2?M.iron:green,x,-.52,.11,tools,.03)}
 for(const z of[-5.5,-1,4.8]){const y=z< -5?2.35:2.75,xx=z< -5?2.2:z===-1?-4.45:0;lantern(staticRoot,xx,y,z,0,true);beam([xx,y+.91,z],[xx,z< -5?3.34:3.82,z],.013,.013,M.iron)}
 const fir=surfaceTexture('./models/fireplace/fir-spray.png');fir.colorSpace=T.SRGBColorSpace;const garland=new T.InstancedMesh(new T.PlaneGeometry(.41,.29),new T.MeshStandardMaterial({map:fir,alphaTest:.58,side:T.DoubleSide,roughness:.94,color:'#b3bf9f'}),80);for(let i=0;i<80;i++){const o=new T.Object3D();if(i<44)o.position.set(-5.6+i*11.2/43,3.78,7.20);else o.position.set(-5.2+(i-44)*10.4/35,4.45,-3.25);o.rotation.z=Math.sin(i)*.16;o.updateMatrix();garland.setMatrixAt(i,o.matrix)}root.add(garland);garland.userData.excludeAO=true;c.batch();return{...c,green,windows,sign,craft,stars,setSupplied,garland,ledger,ledgerArt};
}
