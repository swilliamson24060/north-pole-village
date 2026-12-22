import * as T from './vendor/three.module.js';

// The practice lane runs outside the westernmost bend of Comet's walk.
export function practiceLane(root,{mesh,box,pole,tube,ball,sign,collide,oak,green,ivory,brass,red,snow,iron}){
 const center=-20.65, gates=[4,0,-4], lights=[];
 const lamp=new T.MeshStandardMaterial({color:0xffdc96,emissive:0xffbc55,emissiveIntensity:1.7});
 const star=new T.Shape();
 for(let j=0;j<10;j++){
  const a=Math.PI/2+j*Math.PI/5,r=j%2?.106:.237;
  star[j?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);
 }
 star.closePath();
 const casting=new T.ExtrudeGeometry(star,{depth:.055,bevelThickness:.012,bevelSize:.012,bevelSegments:2});
 // Snow on the rails, leaving the swinging gate free.
 for(const z of [-9,9])for(const x of [-21.5,-18.5,-15.5,-12.5,-9.5]){
  if(z===9&&x===-15.5)continue;
  box(2.9,.048,.10,snow,x,1.166,z);
 }
 for(const x of [-23,-8])box(.1,.048,18,snow,x,1.166,0);
 for(const x of [-17.15,-13.85]){
  for(const y of [.34,2.26,2.72])box(.215,.065,.215,brass,x,y,9);
  box(.27,.38,.23,iron,x,1.89,9.15);
  box(.216,.30,.18,lamp,x,1.89,9.21);
  box(.024,.31,.02,iron,x,1.89,9.31);
  mesh(new T.ConeGeometry(.26,.18,4),green,x,2.16,9.19).rotation.y=Math.PI/4;
 }
 box(3.54,.61,.12,green,-15.5,2.57,9.08);
 sign('←  STAR RUN','WALK THROUGH ALL THREE ARCHES',2.42,.53,-18.56,.83,9.10);
 box(2.49,.59,.09,oak,-18.56,.83,9.04);
 for(const [i,z] of gates.entries()){
  const glow=new T.MeshStandardMaterial({color:0xd6aa63,emissive:0xffb632,emissiveIntensity:0});
  lights.push(glow);
  for(const side of [-1,1]){
   const x=center+side*1.29;
   collide(x,z,.32,.32);
   box(.34,.38,.34,green,x,.21,z);
   box(.39,.06,.39,snow,x,.41,z);
   pole([x,.4,z],[x,2.79,z],.087,red);
   for(let j=0;j<6;j++)pole([x,.46+j*.38,z],[x,.63+j*.38,z],.089,ivory);
   for(const y of [.46,2.33,2.67])pole([x,y-.04,z],[x,y+.04,z],.106,brass);
   ball(.123,glow,x,2.83,z);
   pole([x,2.22,z],[x-side*.56,2.98,z],.042,green);
   // Fishtail pennants with gold edging and a Roman numeral.
   const banner=new T.Shape();
   banner.moveTo(-.18,0);banner.lineTo(.18,0);banner.lineTo(.18,-.63);banner.lineTo(0,-.51);banner.lineTo(-.18,-.63);banner.closePath();
   for(const [mat,s,d] of [[brass,1,0],[red,.9,.008]]){
    const cloth=mesh(new T.ShapeGeometry(banner),mat,x+side*.28,2.57,z+d);
    cloth.scale.set(s,s,1);
    const back=mesh(cloth.geometry,mat,x+side*.28,2.57,z-d);
    back.rotation.y=Math.PI;back.scale.copy(cloth.scale);
   }
   pole([x,2.59,z],[x+side*.5,2.59,z],.023,brass);
   for(let k=0;k<=i;k++)box(.03,.24,.024,ivory,x+side*.28+(k-i/2)*.073,2.31,z);
  }
  const bow=[[-1.29,2.66],[-.75,2.98],[0,3.08],[.75,2.98],[1.29,2.66]];
  for(const [mat,dy,r] of [[green,0,.077],[snow,.068,.039]])tube(bow.map(([dx,y])=>[center+dx,y+dy,z]),r,mat);
  // Small brass studs pick out the joinery.
  for(const side of [-1,1])for(const [dx,y] of [[1.29,2.24],[.74,2.97]]){
   ball(.037,brass,center+side*dx,y,z+.075);
  }
  pole([center,3.05,z],[center,2.85,z],.018,brass);
  mesh(new T.TorusGeometry(.293,.019,8,40),brass,center,2.70,z);
  mesh(casting,glow,center,2.70,z-.027);
  for(let j=-4;j<=4;j++)ball(.033,lamp,center+j*.27,3.069-j*j*.017,z+.076);
 }
 // A three-star finish board lets walkers see their progress facing forward.
 box(2.5,.68,.13,green,center,1.32,-8.87);
 for(const side of [-1,1])box(.13,1.65,.14,oak,center+side*1.10,.83,-8.97);
 for(const [i,mat] of lights.entries()){
  const x=center+(i-1)*.68;
  mesh(new T.TorusGeometry(.259,.014,8,32),brass,x,1.32,-8.789);
  mesh(casting,mat,x,1.32,-8.8).scale.setScalar(.83);
 }
 // A miniature Christmas village on the finish rail. The windows and
 // matching arch share a material so they always reset together.
 const sill=-8.82;
 box(2.61,.11,.48,oak,center,1.72,sill);
 box(2.64,.046,.5,snow,center,1.79,sill);
 for(const [i,glow] of lights.entries()){
  const x=center+(i-1)*.68,h=[.49,.74,.54][i],y=1.81+h;
  const paint=[red,green,oak][i];
  box(.54,h,.36,paint,x,1.81+h/2,sill);
  const peak=new T.Shape();
  peak.moveTo(-.27,0);peak.lineTo(.27,0);peak.lineTo(0,.26);peak.closePath();
  mesh(new T.ExtrudeGeometry(peak,{depth:.36,bevelEnabled:false}),paint,x,y-.002,sill-.18);
  for(const d of [-1,1]){
   for(const [mat,dy] of [[iron,0],[snow,.044]]){
    box(.446,.05,.45,mat,x+d*.155,y+.13+dy,sill).rotation.z=-d*.76;
   }
   const wx=x+d*.159,wy=1.81+h*.55;
   box(.14,.206,.025,ivory,wx,wy,sill+.184);
   box(.113,.179,.014,glow,wx,wy,sill+.2);
   box(.012,.18,.012,iron,wx,wy,sill+.21);
   box(.116,.012,.012,iron,wx,wy+.02,sill+.21);
   box(.16,.022,.06,snow,wx,wy-.11,sill+.20);
  }
  box(.15,.296,.032,iron,x,1.958,sill+.19);
  box(.117,.268,.021,red,x,1.951,sill+.21);
  ball(.015,brass,x+.035,1.94,sill+.225);
  mesh(new T.TorusGeometry(.064,.011,6,24),ivory,x,y-.028,sill+.19);
  mesh(new T.CircleGeometry(.059,24),glow,x,y-.028,sill+.191);
  box(.09,.32,.085,red,x+.192,y+.246,sill-.08);
  box(.118,.048,.11,snow,x+.192,y+.42,sill-.08);
 }
 // Split hoof impressions lead away from the entrance in alternating pairs.
 const track=new T.MeshBasicMaterial({color:'#223a50',transparent:true,opacity:.41,depthWrite:false});
 const prints=new T.InstancedMesh(new T.CircleGeometry(1,14),track,88);
 const stamp=new T.Object3D();
 for(let i=0;i<22;i++){
  const stride=i%2?1:-1;
  for(let j=0;j<4;j++){
   const toe=j%2?1:-1,small=j>=2;
   stamp.position.set(center+stride*.142+.09*Math.sin(i*.65)+toe*.038,-.022,7.4-i*.58+(small?.104:0));
   stamp.rotation.set(-Math.PI/2,0,toe*.19+stride*.09);
   stamp.scale.set(small?.017:.032,small?.023:.076,1);
   stamp.updateMatrix();prints.setMatrixAt(i*4+j,stamp.matrix);
  }
 }
 root.add(prints);
 const points=new T.BufferGeometry(),xyz=new Float32Array(144*3);
 points.setAttribute('position',new T.BufferAttribute(xyz,3));
 const sprite=document.createElement('canvas');sprite.width=sprite.height=64;
 const brush=sprite.getContext('2d'),halo=brush.createRadialGradient(32,32,0,32,32,32);
 halo.addColorStop(0,'white');halo.addColorStop(.18,'#fffffff0');halo.addColorStop(.5,'#ffffff50');halo.addColorStop(1,'#ffffff00');
 brush.fillStyle=halo;brush.fillRect(0,0,64,64);
 brush.fillStyle='#ffffffbb';brush.beginPath();brush.moveTo(32,1);
 for(const [x,y] of [[36,28],[62,32],[36,36],[32,63],[28,36],[2,32],[28,28]])brush.lineTo(x,y);
 brush.fill();
 const flakes=new T.Points(points,new T.PointsMaterial({map:new T.CanvasTexture(sprite),color:0xffdf80,size:.074,transparent:true,depthWrite:false}));
 flakes.visible=false;flakes.frustumCulled=false;root.add(flakes);
 let count=0,lastX=0,lastZ=0,age=5;
 function update(dt,p,toast){
  if(!p)return;
  const z=gates[count===3?0:count];
  if(lastZ>z&&p.z<=z&&lastZ-p.z<1&&Math.abs(lastX-p.x)<1){
   const x=T.MathUtils.lerp(lastX,p.x,(lastZ-z)/(lastZ-p.z));
   if(Math.abs(x-center)<1.24){
    if(count===3)count=0;
    count++;
    for(const [i,m] of lights.entries())m.emissiveIntensity=i<count?2.4:0;
    if(count===3)age=0;
    toast(count===3?'Three stars! The whole village is glowing.':count+' of 3 cottages lit · Keep going!');
   }
  }
  lastX=p.x;lastZ=p.z;
  if(age>=4)return;
  age+=dt;flakes.visible=age<4;flakes.material.opacity=Math.max(0,Math.min(1,4-age));
  for(let j=0;j<144;j++){
   const t=age-(j%23)*.06;
   xyz[j*3]=center+Math.sin(j*37)*1.45+.15*Math.sin(t*3+j);
   xyz[j*3+1]=t<0?-1:3.3-t*(1.2+(j%9)*.075);
   xyz[j*3+2]=-5.9+Math.cos(j*13)*1.66-t*.64;
  }
  points.attributes.position.needsUpdate=true;
 }
 return {update,prompt:p=>Math.abs(p.x-center)<2&&Math.abs(p.z)<8.8?
  (count===3?'Star Run complete · Return to I to replay':'Star Run · Walk through '+['I','II','III'][count]+' toward the back fence'):null};
}
