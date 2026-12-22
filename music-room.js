import * as T from './vendor/three.module.js';
import {worldUV} from './materials.js';
import {musicCraft} from './music-props.js?v=book1';
import {WINTER_SCORE} from './music-score.js?v=music-1';
export function buildMusicRoom(root,finish){
 const c=musicCraft(root,finish),{M,staticRoot,mesh,box,tube,lathe,beam,label,handbell,musicBox,robin,lantern}=c,windows=[];
 function wall(axis,fixed,start,end,holes){
  (root.userData.solidWalls??=[]).push({axis,fixed,start,end,holes,low:0.12,high:3.85});
  const s=new T.Shape();s.moveTo(start,.12);s.lineTo(end,.12);s.lineTo(end,3.85);s.lineTo(start,3.85);s.closePath();for(const[a,b,lo,hi]of holes){const p=new T.Path();p.moveTo(a,lo);p.lineTo(a,hi);p.lineTo(b,hi);p.lineTo(b,lo);p.closePath();s.holes.push(p)}const o=mesh(new T.ExtrudeGeometry(s,{depth:.22,bevelEnabled:false}),M.plaster);o.position.set(axis==='z'?0:fixed-.11,0,axis==='z'?fixed-.11:0);if(axis==='x')o.rotation.y=Math.PI/2;
  for(const yy of[.23,1.24,3.69]){const cuts=[start,...holes.filter(h=>h[2]<yy&&h[3]>yy).flatMap(h=>[h[0],h[1]]),end].sort((a,b)=>a-b);for(let i=0;i<cuts.length-1;i+=2){const a=cuts[i],b=cuts[i+1],u=(a+b)/2;box(axis==='z'?b-a:.09,.095,axis==='z'?.09:b-a,M.oak,axis==='z'?u:fixed-Math.sign(fixed)*.15,yy,axis==='z'?fixed-Math.sign(fixed)*.15:-u)}}
  for(let u=start;u<end-.1;u+=.72){const w=Math.min(.65,end-u-.03),mid=u+w/2;if(holes.some(h=>mid>h[0]-.2&&mid<h[1]+.2&&h[2]<1.3))continue;box(axis==='z'?w:.04,.89,axis==='z'?.04:w,M.russet,axis==='z'?mid:fixed-Math.sign(fixed)*.14,.72,axis==='z'?fixed-Math.sign(fixed)*.14:-mid)}
 }
 wall('z',6,-5.4,5.4,[[-4.25,-2.35,.12,3.12],[-.9,4.5,.12,3.35]]);wall('z',-6,-5.4,5.4,[[-1.6,1.6,1.7,3.35]]);wall('x',-5.4,-6,6,[[-4.3,-2.1,1.6,3.35],[2.1,4.3,1.6,3.35]]);wall('x',5.4,-6,6,[[2.95,4.85,.12,3.12],[-3.6,-1.2,1.6,3.35]]);
 function windowBetween(a,b,low,high,bay=false){const dx=b[0]-a[0],dz=b[1]-a[1],w=Math.hypot(dx,dz),yaw=Math.atan2(-dz,dx),g=new T.Group();g.position.set((a[0]+b[0])/2,0,(a[1]+b[1])/2);g.rotation.y=yaw;staticRoot.add(g);
  if(bay){box(w,1.18,.16,M.russet,0,.72,0,g);for(const yy of[.21,1.31])box(w+.08,.09,.23,M.oak,0,yy,0,g);box(w+.08,.11,.26,M.oak,0,3.41,0,g)}
  for(const xx of[-w/2,w/2])box(.11,high-low+.20,.25,M.walnut,xx,(low+high)/2,0,g);for(const yy of[low,high])box(w+.16,.10,.25,M.walnut,0,yy,0,g);box(w+.20,.10,.34,M.oak,0,low-.05,0,g);const count=Math.max(1,Math.round(w/.75));for(let i=1;i<count;i++)box(.025,high-low,.07,M.cream,-w/2+i*w/count,(low+high)/2,0,g);box(w,.025,.07,M.cream,0,2.24,0,g);
  for(const xx of[-w/2+.14,w/2-.14]){const diamond=mesh(new T.PlaneGeometry(.12,.12),new T.MeshStandardMaterial({color:'#c7a45b',metalness:.2,roughness:.35,side:T.DoubleSide}),xx,high-.16,-.025,g);diamond.rotation.z=Math.PI/4}
  windows.push({x:g.position.x,z:g.position.z,low,high,w,yaw});return g;
 }
 windowBetween([-1.6,-6],[1.6,-6],1.7,3.35);for(const zz of[-3.2,3.2])windowBetween([-5.4,zz-1.1],[-5.4,zz+1.1],1.6,3.35);windowBetween([5.4,1.2],[5.4,3.6],1.6,3.35);
 const bay=[[-.9,6],[-.3,6.75],[3.9,6.75],[4.5,6]];for(let i=0;i<3;i++)windowBetween(bay[i],bay[i+1],1.38,3.32,true);
 const bayShape=new T.Shape();bayShape.moveTo(...bay[0]);bay.slice(1).forEach(p=>bayShape.lineTo(...p));bayShape.closePath();const bayFloor=mesh(new T.ShapeGeometry(bayShape),M.walnut,0,.16,0);bayFloor.rotation.x=Math.PI/2;bayFloor.material=M.walnut.clone();bayFloor.material.side=T.DoubleSide;
 const floor1=M.oak.clone(),floor2=M.oak.clone();floor1.color.set('#ae9576');floor2.color.set('#a58e71');floor1.normalScale.set(.07,.07);floor2.normalScale.set(.07,.07);box(10.65,.10,11.9,M.walnut,0,.08,0);
 for(let row=0;row<22;row++){const xx=-5.18+row*.48;for(let j=-1;j<4;j++){const a=-5.88+j*3.0+(row%2)*1.5,b=Math.min(5.88,a+2.99),lo=Math.max(-5.88,a);if(b<=lo)continue;const geo=new T.BoxGeometry(.473,.026,b-lo);geo.translate(xx,.145,(lo+b)/2);worldUV(geo,1.8);mesh(geo,row%3?floor1:floor2)}}
 for(const side of[-1,1]){const s=new T.Shape();s.moveTo(0,5.6);s.lineTo(side*6.02,3.88);s.lineTo(side*6.02,3.74);s.lineTo(0,5.46);s.closePath();mesh(new T.ExtrudeGeometry(s,{depth:13.1,bevelEnabled:false}),M.roof,0,0,-6.55);
  const surface=(y0,y1,zmax,mat)=>{const geo=new T.BufferGeometry().setFromPoints([new T.Vector3(0,y0,-zmax),new T.Vector3(side*6.05,y1,-zmax),new T.Vector3(side*6.05,y1,zmax),new T.Vector3(0,y0,zmax)]);geo.setIndex([0,1,2,0,2,3]);geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,2.5,0,2.5,zmax*.8,0,zmax*.8],2));geo.computeVertexNormals();const m=mat.clone();m.side=T.DoubleSide;mesh(geo,m)};surface(5.71,3.98,6.60,M.snow);surface(5.43,3.70,5.99,M.cream);
  for(const zz of[-5.0,0,5.0]){beam([0,5.37,zz],[side*5.22,3.88,zz],.13,.14,M.walnut);beam([side*5.1,3.24,zz],[side*4.48,3.85,zz],.11,.12,M.oak)}for(const zz of[-6.04,6.04])beam([0,5.6,zz],[side*5.95,3.91,zz],.18,.19,M.walnut);
 }
 for(const zz of[-6.01,6.01]){const s=new T.Shape();s.moveTo(-5.4,3.8);s.lineTo(5.4,3.8);s.lineTo(0,5.48);s.closePath();const m=M.plaster.clone();m.side=T.DoubleSide;mesh(new T.ShapeGeometry(s),m,0,0,zz)}for(const zz of[-5,0,5])box(10.5,.19,.19,M.walnut,0,3.87,zz);
 // The shallow bay roof meets its own top rail and the main facade.
 const bg=new T.BufferGeometry().setFromPoints([new T.Vector3(-1.05,3.62,5.96),new T.Vector3(4.65,3.62,5.96),new T.Vector3(4.09,3.48,6.94),new T.Vector3(-.49,3.48,6.94)]);bg.setIndex([0,1,2,0,2,3]);bg.setAttribute('uv',new T.Float32BufferAttribute([0,0,2.3,0,2.3,.4,0,.4],2));bg.computeVertexNormals();const bm=M.snow.clone();bm.side=T.DoubleSide;mesh(bg,bm);beam([-.49,3.46,6.94],[4.09,3.46,6.94],.12,.12,M.oak);for(const xx of[-5.4,5.4])for(const zz of[-6.03,6.03])box(.17,3.85,.19,M.walnut,xx,1.99,zz);
 function frame(xx,zz,yaw){const g=new T.Group();g.position.set(xx,0,zz);g.rotation.y=yaw;staticRoot.add(g);for(const u of[-.075,1.975])box(.14,3.20,.30,M.oak,u,1.67,0,g);box(2.2,.14,.32,M.oak,.95,3.23,0,g)}frame(-4.25,6,0);frame(5.4,-4.85,-Math.PI/2);box(2.20,.09,.86,M.stone,-3.3,.14,6.25);box(.86,.09,2.2,M.stone,5.65,.14,-3.9);
 label('THE SILVER CHIME','MUSIC BOXES · HANDBELLS · WINTER TUNES',4.8,.65,.5,4.13,6.17);
 // Velvet curtains are sewn folds, tied clear of the bay opening.
 for(const side of[-1,1]){const xx=side<0?-1.0:4.6;for(let i=0;i<7;i++){const panel=mesh(new T.CylinderGeometry(.045,.060,2.05,10),M.velvet,xx+(i-3)*.055,2.26,5.78);panel.scale.z=.8}tube([[xx-.20,1.98,5.86],[xx,1.94,5.89],[xx+.20,1.98,5.86]],.013,M.gold);mesh(new T.SphereGeometry(.03,12,8),M.gold,xx,1.92,5.90)}tube([[-1.3,3.42,5.74],[4.9,3.42,5.74]],.024,M.gold);
 // Bell maker's bench, with space to walk around all four sides.
 box(4.10,.13,1.80,M.oak,-.6,1.10,-.55);box(3.85,.18,1.55,M.russet,-.6,.91,-.55);for(const xx of[-2.35,1.15])for(const zz of[-1.23,.13])lathe([[.065,0],[.09,.045],[.055,.13],[.045,.68],[.08,.82]],M.walnut,xx,.16,zz);box(3.65,.07,1.4,M.oak,-.6,.36,-.55);
 for(let i=0;i<3;i++){const xx=-1.85+i*1.23;box(1.05,.25,.06,M.walnut,xx,.91,.26);tube([[xx-.15,.93,.31],[xx-.15,.93,.36],[xx+.15,.93,.36],[xx+.15,.93,.31]],.008,M.gold)}
 const bells=[];for(let i=0;i<6;i++){const b=handbell(root,-.75+i*.40,1.18,-.78,1-i*.065);b.traverse(o=>o.castShadow=false);bells.push(b);const badge=label(['C','D','E','G','A','C'][i],'',.19,.09,-.75+i*.40,1.18,-.54,0);badge.rotation.x=-Math.PI/2;}
 const heroBox=musicBox(root,-1.73,1.18,-.72,.72,true);heroBox.traverse(o=>o.castShadow=false);
 const score=c.notation(WINTER_SCORE),scoreMaterial=new T.MeshBasicMaterial({map:score.map,color:'#d1c6ab'});box(.82,.026,.48,M.walnut,.05,1.18,.10);const sheet=mesh(new T.PlaneGeometry(.77,.43),scoreMaterial,.05,1.198,.10);sheet.rotation.x=-Math.PI/2;
 box(2.22,1.17,.06,M.walnut,-3.43,2.72,-5.85);for(const xx of[-4.49,-2.37])box(.035,1.10,.018,M.gold,xx,2.72,-5.807);for(const yy of[2.18,3.26])box(2.15,.035,.018,M.gold,-3.43,yy,-5.807);mesh(new T.PlaneGeometry(2.06,1.03),scoreMaterial,-3.43,2.72,-5.797);
 const mallet=tube([[-2.12,1.20,.08],[-1.56,1.20,.23]],.012,M.walnut);mesh(new T.SphereGeometry(.043,16,10),M.velvet,-2.12,1.21,.08);
 // The upright piano occupies a solid wall, away from the back window.
 const piano=new T.Group();piano.position.set(-3.43,0,-5.33);piano.scale.set(.70,1,.90);staticRoot.add(piano);box(2.85,1.53,.67,M.walnut,0,1.0,0,piano);box(2.98,.11,.79,M.oak,0,1.82,0,piano);for(const xx of[-1.32,1.32])box(.14,1.15,.76,M.oak,xx,.90,.09,piano);box(2.52,.75,.035,M.russet,0,1.35,.36,piano);for(const xx of[-.97,0,.97]){const decoration=mesh(new T.TorusGeometry(.09,.006,6,32),M.gold,xx,1.42,.39,piano);decoration.scale.x=1.4}box(2.58,.11,.55,M.walnut,0,1.02,.55,piano);box(2.58,.05,.10,M.oak,0,1.24,.34,piano);
 const keys=[],activeIndices=[23,24,25,27,28,30],keyRoot=new T.Group();keyRoot.position.copy(piano.position);keyRoot.scale.copy(piano.scale);root.add(keyRoot);let whiteCount=0,blackCount=0;for(let i=0;i<52;i++){whiteCount++;const xx=-1.18+i*.0454;const key=box(.0438,.036,.28,M.ivory,xx,1.115,.57,activeIndices.includes(i)?keyRoot:piano,.005);if(activeIndices.includes(i)){key.castShadow=false;keys[activeIndices.indexOf(i)]=key}if(i<51&&![1,4].includes(i%7)){box(.025,.028,.16,M.black,xx+.0227,1.144,.50,piano,.005);blackCount++}}
 for(const xx of[-.2,0,.2]){const pedal=box(.07,.035,.22,M.gold,xx,.28,.53,piano);pedal.rotation.x=-.13}label('THE SILVER CHIME','MADE FOR WINTER EVENINGS',1.85,.23,-3.43,1.67,-4.95);
 box(1.65,.12,.65,M.walnut,-3.43,.70,-3.82);box(1.52,.14,.59,M.velvet,-3.43,.82,-3.82,staticRoot,.05);for(const xx of[-4.08,-2.78])for(const zz of[-4.03,-3.61])lathe([[.04,0],[.06,.045],[.04,.12],[.035,.50]],M.walnut,xx,.17,zz);
 // Fitted bell cabinet, with sufficient clearance above every handle.
 box(2.8,1.03,.83,M.russet,3.45,.67,-5.46);box(2.96,.09,.94,M.oak,3.45,1.23,-5.46);for(let i=0;i<3;i++){const xx=2.50+i*.95;box(.84,.72,.035,M.russet,xx,.67,-5.02);for(const dx of[-.42,.42])box(.028,.72,.018,M.oak,xx+dx,.67,-4.99);for(const yy of[.31,1.03])box(.84,.028,.018,M.oak,xx,yy,-4.99);mesh(new T.SphereGeometry(.022,12,8),M.gold,xx+.25,.73,-4.95)}box(2.86,1.93,.08,M.walnut,3.45,2.32,-5.76);for(const xx of[2.02,4.88])box(.10,1.98,.73,M.oak,xx,2.33,-5.43);for(const yy of[1.40,2.05,2.70,3.35])box(2.96,.07,.78,M.oak,3.45,yy,-5.43);box(3.10,.10,.88,M.oak,3.45,3.43,-5.43);for(let row=0;row<3;row++)for(let i=0;i<4;i++)handbell(staticRoot,2.38+i*.70,1.445+row*.65,-5.35,.64+((i+row)%3)*.07);
 // Repair bench and carefully stored music boxes between the left windows.
 const repair=new T.Group();repair.position.set(-4.87,0,0);repair.rotation.y=Math.PI/2;staticRoot.add(repair);box(2.65,.10,.85,M.oak,0,1.16,0,repair);for(const xx of[-1.15,1.15])for(const zz of[-.28,.28])box(.09,.99,.09,M.walnut,xx,.66,zz,repair);box(2.4,.065,.7,M.oak,0,.38,0,repair);musicBox(repair,-.62,1.21,-.04,.70,false);musicBox(repair,.61,1.21,-.04,.62,true);for(let i=0;i<4;i++)box(.32,.07,.45,i%2?M.velvet:M.russet,-.65+i*.43,.45+(i%2)*.015,0,repair);tube([[-1.05,1.22,.22],[-.78,1.22,.24]],.008,M.iron,repair);mesh(new T.SphereGeometry(.025,12,8),M.oak,-1.05,1.22,.22,repair);
 // A real suspended tubular chime, supported by a wooden frame.
 for(const zz of[-1.36,1.36])box(.10,2.3,.12,M.walnut,4.94,2.02,zz);box(.42,.12,2.94,M.oak,4.84,3.22,0);box(.78,.08,2.94,M.walnut,4.8,.90,0);const chimes=[];for(let i=0;i<5;i++){const length=1.10+i*.17,p=new T.Group();p.position.set(4.78,3.16,-1.05+i*.525);root.add(p);tube([[0,0,0],[0,-.12,0]],.003,M.cream,p);const pipe=lathe([[.034,-.12],[.034,-.12-length],[.026,-.12-length],[.026,-.12],[.034,-.12]],M.copper,0,0,0,p);const copper=M.copper.clone();pipe.material=copper;
 copper.emissive.set('#ffad55');copper.emissiveIntensity=0;p.userData.voice=copper;
 for(const y of [-.145,-.12-length+.025]){
  const ferrule=mesh(new T.TorusGeometry(.035,.004,6,28),M.gold,0,y,0,p);
  ferrule.rotation.x=Math.PI/2;
 }
 c.combine(p);p.traverse(o=>o.castShadow=false);chimes.push(p)}tube([[4.66,3.20,0],[4.66,1.88,0]],.003,M.cream);mesh(new T.SphereGeometry(.075,20,12),M.walnut,4.66,1.87,0).scale.set(.5,1,1.5);
 // Bay console and the robin automaton on its own circular plinth.
 box(3.25,.10,.92,M.walnut,1.80,1.13,5.55);for(const xx of[.40,3.20])for(const zz of[5.26,5.83])lathe([[.055,0],[.075,.045],[.04,.14],[.04,.78],[.075,.94]],M.oak,xx,.16,zz);box(2.95,.07,.72,M.oak,1.8,.43,5.55);
 lathe([[0,0],[.66,0],[.69,.035],[.69,.09],[.65,.12],[0,.12]],M.walnut,1.8,1.18,5.55);const rim=mesh(new T.TorusGeometry(.655,.013,8,64),M.gold,1.8,1.30,5.55);rim.rotation.x=Math.PI/2;
 const automaton=new T.Group();automaton.position.set(1.8,1.30,5.55);root.add(automaton);lathe([[.025,0],[.035,.04],[.035,.49],[.02,.55]],M.walnut,0,0,0,automaton);for(let i=0;i<5;i++){const yy=.11+i*.09,r=.27-i*.04;mesh(new T.ConeGeometry(r,.18,16),M.pine,0,yy+.10,0,automaton);mesh(new T.ConeGeometry(r*.46,.045,16),M.cream,0,yy+.19,0,automaton)}
 const birds=[];for(const side of[-1,1]){beam([0,.24,0],[side*.45,.26,.015],.025,.025,M.walnut,automaton);birds.push(robin(automaton,side*.45,.26,.015,Math.PI+side*.50))}
 // Six enamel notes across the audience side of the walnut plinth.
 const indicators=[];
 for(let i=0;i<6;i++){
  const angle=(i-2.5)*.39,u=1.8+.555*Math.sin(angle),v=5.55-.555*Math.cos(angle);
  const rim=mesh(new T.TorusGeometry(.044,.006,8,32),M.gold,u,1.307,v);
  rim.rotation.x=Math.PI/2;
  const gem=mesh(new T.SphereGeometry(.039,18,12),new T.MeshBasicMaterial({color:'#765132'}),u,1.308,v,root);
  gem.scale.y=.42;gem.castShadow=false;gem.name='Melody light '+i;indicators.push(gem);
 }
 const starShape=new T.Shape();
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5,r=i%2?.031:.073;
  starShape.lineTo(Math.sin(a)*r,Math.cos(a)*r);
 }
 starShape.closePath();
 mesh(new T.ExtrudeGeometry(starShape,{depth:.012,bevelSize:.003,bevelThickness:.003,bevelSegments:2}),M.gold,0,.70,-.006,automaton);
 const fairy=new T.MeshBasicMaterial({color:'#e9c985'})
 for(let tier=0;tier<5;tier++){
  const r=.27-tier*.04,y=.12+tier*.09;
  const wire=mesh(new T.TorusGeometry(r-.012,.004,5,32),M.gold,0,y,0,automaton);
  wire.rotation.x=Math.PI/2;
  for(let j=0;j<8;j++){
   const a=j*Math.PI/4+tier*.39;
   mesh(new T.SphereGeometry(.012,10,8),j%2?M.velvet:fairy,Math.sin(a)*(r-.009),y,Math.cos(a)*(r-.009),automaton);

  }
 }
 const tree=new T.Group();automaton.add(tree);
 for(const child of [...automaton.children])if(child.isMesh)tree.add(child);
 c.combine(tree);automaton.traverse(o=>o.castShadow=false);
 const windowKey=new T.Group();windowKey.position.set(2.56,1.25,5.55);root.add(windowKey);mesh(new T.CylinderGeometry(.015,.015,.20,16),M.gold,0,0,0,windowKey).rotation.z=Math.PI/2;for(const yy of[-.04,.04]){const loop=mesh(new T.TorusGeometry(.035,.007,8,24),M.gold,.10,yy,0,windowKey);loop.rotation.y=Math.PI/2}windowKey.traverse(o=>o.castShadow=false);
 label('THE ROBINS’ WINTER TUNE','E · WIND THE KEY AND HEAR YOUR TUNE',2.85,.36,1.8,.86,5.02,Math.PI);
 // A comfortable listening chair and a stack of winter songbooks.
 const chair=new T.Group();chair.position.set(-4.75,0,3.62);chair.rotation.y=Math.PI/2;staticRoot.add(chair);for(const xx of[-.32,.32])for(const zz of[-.30,.30])box(.07,.52,.07,M.walnut,xx,.40,zz,chair);box(.83,.10,.77,M.walnut,0,.66,0,chair);box(.75,.16,.71,M.velvet,0,.78,0,chair,.05);box(.83,.70,.10,M.walnut,0,1.13,-.35,chair);box(.72,.53,.13,M.velvet,0,1.16,-.28,chair,.05);for(const xx of[-.42,.42]){box(.06,.40,.06,M.walnut,xx,.97,.20,chair);box(.09,.07,.70,M.walnut,xx,1.20,0,chair)}
 for(const xx of[-2.8,2.8]){lantern(staticRoot,xx,2.91,0,0,true);tube([[xx,3.85,0],[xx,3.82,0]],.008,M.iron)}for(const xx of[-4.95,-1.66]){lantern(staticRoot,xx,1.84,6.35,1,true);tube([[xx,2.80,6.02],[xx,2.90,6.35],[xx,2.75,6.35]],.012,M.iron)}
 c.batch();return{...c,windows,bells,heroBox,score,keys,keyboard:{white:whiteCount,black:blackCount},chimes,automaton,birds,indicators,fairy,windowKey};
}
