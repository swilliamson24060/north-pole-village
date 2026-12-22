import {surfaceTexture} from './surface-source.js';
import {winterFair} from './play-fair.js?v=fair2';
import * as T from './vendor/three.module.js';
import {musicCraft} from './music-props.js';
import {canvasArt} from './lodge-art.js?v=play-1';
import {TOP_PROFILES,TOP_HEIGHTS,topSupport,topRadius} from './wood-top.js';
import {PLAY_TRACK,trackPoint,sleighRunPose,robinRockPose,PLAY_FINISHES} from './play-motion.js';
export const PLAY_OBSTACLES=[[-2.4,-3.1,9.2,5.3],[-2.4,-.10,1.4,.8],[5.15,-3.45,3.25,1.85],[5.15,2.5,3.25,1.85],[7.25,-.4,.80,2.05],[5.15,-5.4,5.2,.9]];
export const PLAY_POSTS=[[-2.05,8.3],[2.05,8.3],[2.45,-6.1],[7.85,-6.1],[2.45,5.7],[7.85,5.7]];
export function buildPlayground(root,finish){const c=musicCraft(root,finish),{M,mesh,box,beam,tube,lathe,combine,staticRoot,lantern,robin}=c;const green=M.oak.clone();green.color.set('#47645a');const red=M.oak.clone();red.color.set('#8b4d4a');M.flame.opacity=.32;M.core.color.set('#e3c38c');M.gold.roughness=.57;M.gold.envMapIntensity=.22;const paint=M.oak.clone();paint.color.set(PLAY_FINISHES.cranberry.color);paint.normalScale.set(.018,.018);const steel=new T.MeshStandardMaterial({color:'#a9b0a5',metalness:.75,roughness:.37,envMap:finish.brass.envMap,envMapIntensity:.25});
 function sign(title,sub,w,h,x,y,z,yaw=0,parent=staticRoot){const high=Math.round(1024*h/w),art=canvasArt(1024,high,q=>{q.fillStyle='#354b43';q.fillRect(0,0,1024,high);q.strokeStyle='#c3a56b';q.lineWidth=4;q.strokeRect(8,8,1008,high-16);q.textAlign='center';q.textBaseline='middle';q.fillStyle='#ecdbb2';q.font=`${high*.30}px Georgia`;q.fillText(title,512,high*.38,980);q.font=`${high*.16}px Georgia`;q.fillText(sub,512,high*.74,980)});const o=mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:art.texture,roughness:.94}),x,y,z,parent);o.rotation.y=yaw;return o}
 // Flush snow courtyard and low open rails: two broad public entrances.
 const rails=[];function rail(a,b){rails.push({a,b});for(const y of[.40,.89])beam([a[0],y,a[1]],[b[0],y,b[1]],.065,.085,M.oak);const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.45);for(let i=0;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,z=a[1]+(b[1]-a[1])*i/n;box(.105,1.05,.105,green,x,.525,z);box(.17,.05,.17,M.snow,x,1.065,z)}}rail([-8.6,-7.0],[8.6,-7.0]);rail([8.6,-7],[8.6,8.3]);rail([-8.6,8.3],[-2.05,8.3]);rail([2.05,8.3],[8.6,8.3]);rail([-8.6,-7],[-8.6,3.6]);rail([-8.6,6.2],[-8.6,8.3]);
 for(const xx of[-2.05,2.05]){box(.16,3.30,.16,green,xx,1.65,8.3);beam([xx,2.5,8.3],[xx-Math.sign(xx)*.5,3.18,8.3],.09,.10,M.oak);lantern(staticRoot,xx,1.58,8.60,0,true);beam([xx,2.51,8.6],[xx,2.80,8.3],.018,.018,M.iron)}beam([-2.12,3.33,8.3],[2.12,3.33,8.3],.18,.18,M.oak);sign('THE TOY TESTING PLAYGROUND','LITTLE WONDERS · TRIED WITH CARE',3.85,.60,0,2.95,8.43);
 // The miniature snow circuit rests on a braced, red-painted timber table.
 box(9.2,.17,5.3,red,-2.4,.86,-3.1,staticRoot,.06);box(9.15,.06,5.25,M.oak,-2.4,.975,-3.1,staticRoot,.045);box(8.96,.045,5.06,M.snow,-2.4,1.013,-3.1,staticRoot,.045);for(const xx of[-6.5,1.7])for(const zz of[-5.05,-1.15]){box(.18,.76,.18,green,xx,.39,zz);box(.28,.07,.28,M.oak,xx,.055,zz)}for(const zz of[-5.05,-1.15]){beam([-6.5,.26,zz],[1.7,.26,zz],.12,.12,M.walnut);beam([-6.5,.20,zz],[-2.4,.72,zz],.085,.085,M.walnut);beam([1.7,.20,zz],[-2.4,.72,zz],.085,.085,M.walnut)}
 // Two continuous brass guide channels follow the ellipse's true normal offset.
 for(const side of[-1,1]){const pts=[];for(let i=0;i<=220;i++){const p=trackPoint(i/220);pts.push([p.x+p.nx*side*.174,1.045,p.z+p.nz*side*.174])}tube(pts,.008,steel)}
 const sleigh=new T.Group();root.add(sleigh);sleigh.name='Spring driven miniature sleigh';const key=new T.Group();sleigh.add(key);key.position.set(.256,.25,-.04);mesh(new T.CylinderGeometry(.013,.013,.16,16),M.gold,.055,0,0,key).rotation.z=Math.PI/2;for(const yy of[-.045,.045])mesh(new T.TorusGeometry(.050,.009,8,32),M.gold,.12,yy,0,key).rotation.y=Math.PI/2;combine(key);
 // Curved, closed side panels, upholstered seat and runners with their noses turned up.
 for(const side of[-1,1]){const s=new T.Shape();s.moveTo(-.35,.14);s.lineTo(.28,.14);s.quadraticCurveTo(.42,.18,.35,.33);s.quadraticCurveTo(.29,.41,.25,.28);s.lineTo(.04,.27);s.quadraticCurveTo(-.08,.28,-.12,.42);s.quadraticCurveTo(-.20,.50,-.35,.40);s.closePath();const o=mesh(new T.ExtrudeGeometry(s,{depth:.035,bevelEnabled:true,bevelSize:.009,bevelThickness:.006,bevelSegments:3,steps:1}),paint,side*.22+.0175,0,0,sleigh);o.rotation.y=-Math.PI/2;const runner=new T.Shape();runner.moveTo(-.40,.002);runner.lineTo(.28,.002);runner.quadraticCurveTo(.49,.004,.48,.22);runner.lineTo(.445,.22);runner.quadraticCurveTo(.45,.048,.27,.045);runner.lineTo(-.4,.045);runner.closePath();const r=mesh(new T.ExtrudeGeometry(runner,{depth:.018,bevelEnabled:false}),steel,side*.174+.009,0,0,sleigh);r.rotation.y=-Math.PI/2;for(const zz of[-.23,.20])beam([side*.174,.041,zz],[side*.174,.18,zz],.020,.025,M.gold,sleigh);tube([[side*.242,.43,-.31],[side*.242,.46,-.20],[side*.242,.29,.02],[side*.242,.29,.24],[side*.242,.35,.33]],.006,M.gold,sleigh)}box(.42,.07,.54,M.walnut,0,.17,-.015,sleigh,.025);box(.36,.075,.25,new T.MeshStandardMaterial({color:'#d5bd95',normalMap:surfaceTexture('./materials/seat-normal.jpg'),roughness:1}),0,.25,-.09,sleigh,.025);box(.38,.21,.05,green,0,.34,-.29,sleigh,.025);
 // A brass front rail carries two bells. The seat holds a tied parcel.
 for(const x of [-.155,.155]){
   beam([x,.196,.21],[x,.31,.21],.018,.018,M.gold,sleigh);
   lathe([[0,0],[.032,0],[.027,.012],[.018,.041],[0,.048]],M.gold,x,.251,.21,sleigh);
 }
 beam([-.17,.31,.21],[.17,.31,.21],.019,.019,M.gold,sleigh);
 box(.254,.15,.204,red,0,.3625,-.09,sleigh);
 box(.259,.153,.026,M.cream,0,.3625,-.09,sleigh);
 box(.028,.156,.208,M.cream,0,.3625,-.09,sleigh);
 for(const side of [-1,1]){
   tube([[0,.441,-.09],[side*.058,.486,-.09],[side*.074,.455,-.09],[0,.441,-.09]],.009,M.cream,sleigh);
   for(const z of [-.29,-.14,.07,.26])mesh(new T.SphereGeometry(.011,8,6),M.gold,side*.244,.192,z,sleigh);
   mesh(new T.TorusGeometry(.041,.007,6,20),M.gold,side*.245,.324,-.216,sleigh).rotation.y=Math.PI/2;
   mesh(new T.OctahedronGeometry(.022),M.cream,side*.245,.324,-.216,sleigh).scale.y=1.35;
 }
 combine(sleigh,[key]);
 box(1.4,.12,.65,M.oak,-2.4,.93,-.12);for(const xx of[-2.96,-1.84])box(.10,.89,.10,green,xx,.445,.12);sign('THE LITTLE SLEIGH RUN','E · WIND, RELEASE & FOLLOW THE FOUR LANTERNS',5.9,.37,-2.4,.65,-.405);
 const checkpointMats=[],lanternPoints=[];for(let i=0;i<4;i++){const p=trackPoint((i+1)*.2),xx=p.x+p.nx*.55,zz=p.z+p.nz*.55;box(.055,.65,.055,green,xx,1.36,zz);const bulb=new T.MeshStandardMaterial({color:'#453c36',emissive:'#ffbd59',emissiveIntensity:.06,roughness:.65});const globe=mesh(new T.SphereGeometry(.065,20,16),bulb,xx,1.73,zz);lathe([[.09,0],[.09,.025],[.04,.07],[.015,.10]],M.gold,xx,1.78,zz);lathe([[.093,0],[.09,.03],[.05,.06],[.034,.13]],M.gold,xx,1.036,zz);
   for(const dx of [-.066,.066])box(.01,.124,.01,M.gold,xx+dx,1.73,zz);
   checkpointMats.push(bulb);lanternPoints.push({x:xx,z:zz})}
 for(const s of[.25,.75]){const p=trackPoint(s);for(const side of[-1,1])box(.045,.83,.045,M.oak,p.x+side*.52*p.nx,1.45,p.z+side*.52*p.nz);beam([p.x-.52*p.nx,1.87,p.z-.52*p.nz],[p.x+.52*p.nx,1.87,p.z+.52*p.nz],.06,.06,red);
   for(let j=-2;j<=2;j++){
     const x=p.x+j*.185*p.nx,z=p.z+j*.185*p.nz;
     mesh(new T.ConeGeometry(.062,.105,4),j%2?M.cream:red,x,1.792,z).rotation.z=Math.PI;
   }
   for(const d of [-1,1])mesh(new T.SphereGeometry(.049,10,8),M.gold,p.x+d*.52*p.nx,1.932,p.z+d*.52*p.nz);
 }

 // Each house shares its lamp's material, so its windows follow the actual test.
 const hamlet=new T.Group();hamlet.position.set(-2.4,1.035,-3.1);staticRoot.add(hamlet);
 const gable=new T.Shape();gable.moveTo(-.34,.39);gable.lineTo(0,.71);gable.lineTo(.34,.39);gable.closePath();
 const roofEnd=new T.ExtrudeGeometry(gable,{depth:.52,bevelEnabled:false});
 for(const [i,x,z,yaw] of [[0,-1.85,.18,.33],[1,-.87,-.33,.13],[2,.84,-.34,-.11],[3,1.85,.17,-.35]]){
   const house=new T.Group();house.position.set(x,0,z);house.rotation.y=yaw;hamlet.add(house);
   const wall=[red,green,M.oak,red][i],light=checkpointMats[i];
   box(.68,.4,.52,wall,0,.2,0,house);mesh(roofEnd,wall,0,0,-.26,house);
   box(.09,.26,.11,M.walnut,.19,.63,-.09,house);
   box(.116,.035,.13,M.snow,.19,.77,-.09,house);
   for(const d of [-1,1]){
     for(const [m,y,h] of [[M.walnut,.53,.053],[M.snow,.564,.044]])
       box(.57,h,.66,m,d*.199,y,0,house).rotation.z=-d*.755;
     for(const face of [-1,1]){
       const wx=d*.208;
       box(.157,.186,.028,M.cream,wx,.234,face*.264,house);
       box(.127,.155,.018,light,wx,.234,face*.281,house);
       box(.012,.16,.01,M.walnut,wx,.234,face*.292,house);
       box(.13,.012,.01,M.walnut,wx,.234,face*.292,house);
       box(.174,.025,.055,M.snow,wx,.139,face*.278,house);
     }
     box(.145,.26,.025,M.walnut,0,.13,d*.269,house);
     mesh(new T.CircleGeometry(.057,16),light,0,.491,d*.263,house).rotation.y=d<0?Math.PI:0;
     mesh(new T.TorusGeometry(.061,.009,6,20),M.cream,0,.491,d*.267,house);
   }
 }
 for(const [x,z,height] of [[0,.06,1.19],[-.48,.39,.52],[.43,.42,.6],[-2.4,-.13,.72],[2.36,-.12,.81],[-1.52,-.51,.7],[1.52,-.5,.59]]){
   const pine=new T.Group();pine.position.set(x,0,z);pine.scale.setScalar(height);hamlet.add(pine);
   mesh(new T.CylinderGeometry(.045,.057,.3,10),M.walnut,0,.15,0,pine);
   for(let i=0;i<3;i++){
     const r=.30-i*.043;
     mesh(new T.ConeGeometry(r,.38,12),green,0,.33+i*.226,0,pine);
     mesh(new T.ConeGeometry(r*.94,.36,12),M.snow,0,.367+i*.226,0,pine);
   }
   if(x===0){
     for(let i=0;i<24;i++){
       const tier=Math.floor(i/8),a=i*Math.PI/4+tier*.4;
       const r=(.30-tier*.043)*.902,y=.18+tier*.226;
       mesh(new T.SphereGeometry(.024,8,6),i%2?red:M.gold,r*Math.cos(a),y,r*Math.sin(a),pine);
     }
     const star=new T.Shape();
     for(let j=0;j<10;j++){
       const a=Math.PI/2+j*Math.PI/5,r=j%2?.047:.108;
       if(!j)star.moveTo(0,r);else star.lineTo(r*Math.cos(a),r*Math.sin(a));
     }
     star.closePath();
     mesh(new T.ExtrudeGeometry(star,{depth:.018,bevelEnabled:false}),M.gold,0,1.064,-.009,pine);
   }
 }
  // Open testing pavilion, supported shelter roof and a cabinet full of toys.
 const pavilion=new T.Group();pavilion.position.set(5.15,0,-.25);staticRoot.add(pavilion);for(let i=0;i<29;i++)box(.185,.08,11.8,M.oak,-2.66+i*.19,.04,0,pavilion);for(const xx of[-2.70,2.70])for(const zz of[-5.85,5.95]){box(.15,3.10,.15,green,xx,1.59,zz,pavilion);beam([xx,2.50,zz],[xx-Math.sign(xx)*.48,3.13,zz],.09,.09,M.oak,pavilion)}for(const zz of[-6.1,6.1]){beam([-2.92,3.1,zz],[0,4.12,zz],.14,.16,M.oak,pavilion);beam([0,4.12,zz],[2.92,3.1,zz],.14,.16,M.oak,pavilion)}for(const side of[-1,1]){const roof=box(Math.hypot(3.05,1.05),.12,12.3,green,side*1.525,3.60,0,pavilion);roof.rotation.z=-side*Math.atan2(1.05,3.05);const snow=box(Math.hypot(3.07,1.05),.07,12.4,M.snow,side*1.535,3.71,0,pavilion);snow.rotation.z=-side*Math.atan2(1.05,3.07)}for(let i=0;i<18;i++)box(.29,2.70,.11,green,-2.57+i*.302,1.44,-5.84,pavilion);sign('THE WINTER TEST SHELTER','BALANCE, SPIN & A LITTLE PATIENCE',4.50,.43,5.15,2.77,5.80);
 function table(xx,zz){box(3.25,.12,1.85,M.oak,xx,.98,zz);for(const x of[-1.35,1.35])for(const z of[-.64,.64])box(.10,.88,.10,green,xx+x,.48,zz+z);for(const z of[-.64,.64])box(2.8,.08,.10,M.walnut,xx,.38,zz+z)}table(5.15,-3.45);table(5.15,2.5);
 const dish=new T.Group();dish.position.set(5.15,1.047,-3.45);staticRoot.add(dish);lathe([[0,0],[.70,0],[.76,.04],[.77,.08],[.74,.11],[.69,.085],[.66,.025],[0,.025]],M.walnut,0,0,0,dish);for(let i=0;i<24;i++){
   const a=i*Math.PI/12;
   const gem=mesh(new T.OctahedronGeometry(.024),i%2?M.gold:M.cream,.568*Math.cos(a),.025,.568*Math.sin(a),dish);
   gem.scale.set(1.7,.08,.68);gem.rotation.y=-a;
 }
 for(const rr of[.69,.75])mesh(new T.TorusGeometry(rr,.006,6,64),M.gold,0,.085,0,dish).rotation.x=Math.PI/2;
 const top=new T.Group();top.position.set(5.15,1.072,-3.45);root.add(top);const profile=TOP_PROFILES.acorn.r.map((r,i)=>new T.Vector2(r*.65,(TOP_HEIGHTS[i]-.30)*.65));mesh(new T.LatheGeometry(profile,64),paint,0,0,0,top);for(const yy of[.18,.30]){const band=[yy-.009,yy,yy+.009].map(y=>new T.Vector2(topRadius('acorn',y)*.65+.002,(y-.30)*.65));mesh(new T.LatheGeometry(band,64),M.cream,0,0,0,top)}combine(top);sign('THE SPINNING DISH','E · A LITTLE BALANCE TEST',2.9,.32,5.15,.75,-2.49);
 const rocker=new T.Group();rocker.position.set(5.15,1.047+.438,2.50);root.add(rocker);const cradle=new T.Group();cradle.position.y=-.438;rocker.add(cradle);for(const xx of[-.25,.25]){const pts=[];for(let i=0;i<=50;i++){const z=-.30+i*.60/50;pts.push([xx,.438-Math.sqrt(.42*.42-z*z),z])}tube(pts,.018,M.walnut,cradle);
   for(const z of [-.22,.22]){
     lathe([[.023,0],[.027,.013],[.017,.028],[.022,.053],[.028,.06]],M.gold,xx,.08,z,cradle);
     mesh(new T.SphereGeometry(.015,10,8),M.gold,xx+Math.sign(xx)*.027,.16,z,cradle);
   }}for(const zz of[-.22,.22])beam([-.25,.16,zz],[.25,.16,zz],.06,.07,M.oak,cradle);box(.60,.065,.47,green,0,.215,0,cradle,.035);const bird=robin(cradle,0,.248,0);bird.scale.setScalar(1.75);
 const scarf=mesh(new T.TorusGeometry(.107,.022,8,32),red,0,.596,.022,cradle);
 scarf.rotation.x=Math.PI/2;
 mesh(new T.SphereGeometry(.022,12,8),M.gold,0,.57,.154,cradle);
 for(const d of [-1,1]){
   box(.586,.012,.009,M.cream,0,.214,d*.235,cradle);
   for(const x of [-.196,0,.196])mesh(new T.OctahedronGeometry(.021),M.gold,x,.215,d*.239,cradle).scale.set(1,.95,.43);
 }
 combine(cradle,[bird]);sign('THE ROCKING ROBIN','E · A GENTLE ROCKER TEST',2.9,.32,5.15,.75,3.46);
 // Ready-made keepsakes, drawers, fitted pegs and a comfortable winter bench.
 box(5.2,.80,.78,green,5.15,.49,-5.4);box(5.35,.10,.91,M.oak,5.15,.94,-5.4);for(let i=0;i<7;i++)for(const yy of[.32,.58,.81]){box(.66,.19,.04,red,2.90+i*.75,yy,-4.99);box(.13,.022,.025,M.gold,2.90+i*.75,yy,-4.955)}for(const yy of[1.66,2.31]){box(4.95,.06,.48,M.oak,5.15,yy,-5.83);for(const xx of[2.85,7.45])beam([xx,yy-.25,-6.02],[xx,yy-.04,-5.60],.05,.055,M.walnut);for(let i=0;i<7;i++){const xx=3.05+i*.69;if(i%3===0)robin(staticRoot,xx,yy+.035,-5.82,i%2?-.12:.12);else if(i%3===1){const spare=top.clone(true);spare.position.set(xx,yy+.035+.195,-5.82);spare.scale.setScalar(1);staticRoot.add(spare)}else{box(.36,.025,.30,M.oak,xx,yy+.047,-5.82);lathe([[.018,0],[.024,.25],[0,.28]],M.walnut,xx,yy+.06,-5.82);for(let j=0;j<3;j++)mesh(new T.TorusGeometry(.11-j*.025,.023,8,28),j%2?red:green,xx,yy+.10+j*.062,-5.82).rotation.x=-Math.PI/2}}}
 // Brushes and small wooden blocks make the test shelter feel in daily use.
 for(let i=0;i<4;i++){box(.24,.24,.24,i%2?green:red,3.45+i*.29,1.11,-5.38);box(.14,.14,.14,M.oak,3.45+i*.29,1.30,-5.38)}
 const toolCup=new T.Group();toolCup.position.set(6.78,1.0,-5.37);staticRoot.add(toolCup);lathe([[.10,0],[.12,.025],[.115,.22],[.095,.22],[.095,.03],[0,.03]],M.cream,0,0,0,toolCup);for(let i=0;i<4;i++){const xx=-.05+i*.032;beam([xx,.04,0],[xx,.42,0],.009,.009,M.oak,toolCup);box(.020,.055,.015,M.gold,xx,.43,0,toolCup);box(.022,.075,.017,M.walnut,xx,.49,0,toolCup)}
 const bench=new T.Group();bench.position.set(7.25,0,-.40);bench.rotation.y=-Math.PI/2;staticRoot.add(bench);box(2.05,.10,.78,M.oak,0,.55,0,bench);for(const xx of[-.83,.83])for(const zz of[-.26,.26])box(.09,.48,.09,green,xx,.285,zz,bench);for(const xx of[-.83,.83])box(.08,.90,.08,green,xx,.83,-.28,bench);for(const yy of[.89,1.10])box(2.0,.16,.07,M.oak,0,yy,-.29,bench);box(1.88,.13,.65,new T.MeshStandardMaterial({color:'#8b4c50',roughness:1,normalMap:surfaceTexture('./materials/seat-normal.jpg'),normalScale:new T.Vector2(.16,.16)}),0,.66,0,bench,.045);
 for(const z of[-3.5,2.5]){lantern(staticRoot,5.15,2.20,z,0,true);beam([5.15,3.11,z],[5.15,4.06,z],.012,.012,M.iron)}
 const fir=surfaceTexture('./models/fireplace/fir-spray.png');fir.colorSpace=T.SRGBColorSpace;const garland=new T.InstancedMesh(new T.PlaneGeometry(.40,.28),new T.MeshStandardMaterial({map:fir,alphaTest:.58,side:T.DoubleSide,roughness:.95,color:'#b7c2a5'}),76);for(let i=0;i<76;i++){const o=new T.Object3D();if(i<30)o.position.set(-1.98+i*3.96/29,3.40,8.36);else{const x=-2.9+(i-30)*5.8/45;o.position.set(5.15+x,4.20-Math.abs(x)*.35,5.93)}o.rotation.z=Math.sin(i)*.12;o.updateMatrix();garland.setMatrixAt(i,o.matrix)}root.add(garland);garland.userData.excludeAO=true;
 const fair=winterFair(c,green,red);
 c.batch();function palette(id){paint.color.set((PLAY_FINISHES[id]||PLAY_FINISHES.cranberry).color)}function sleighPose(t,speed,reduced=false){const p=sleighRunPose(t,speed,reduced);sleigh.position.set(p.x,p.y,p.z);sleigh.rotation.y=p.yaw;return p}function topPose(t,reduced=false,wasResting=false){const u=Math.min(1,Math.max(0,(t-.8)/9)),tilt=reduced?0:t<.8?(wasResting?1.40*(1-T.MathUtils.smoothstep(t,0,.8)):0):.015*(1-u)+1.40*u*u*u;top.position.set(5.15,1.072+topSupport('acorn',tilt)*.65,-3.45);top.quaternion.setFromAxisAngle(new T.Vector3(0,0,1),tilt).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),reduced?0:100*(1-(1-u)**3)));top.userData.resting=t>=9.8;return t>=9.8}function rockPose(t,reduced=false){const p=robinRockPose(t,reduced);rocker.rotation.x=p.angle;bird.userData.wings.forEach((w,i)=>w.rotation.z=p.wing*(i?1:-1));return p.done}sleighPose(0,'gentle');topPose(0);rockPose(0);return{...c,fair,sign,rails,garland,sleigh,key,top,rocker,cradle,bird,checkpointMats,lanternPoints,palette,sleighPose,topPose,rockPose};
}
