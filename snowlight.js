import * as T from './vendor/three.module.js';

function painting(w,h,draw){
 const canvas=document.createElement('canvas');
 canvas.width=w;canvas.height=h;
 draw(canvas.getContext('2d'));
 const map=new T.CanvasTexture(canvas);
 map.colorSpace=T.SRGBColorSpace;
 map.anisotropy=4;
 return map;
}

export function snowlight(root,brass){
 const dial=painting(512,512,g=>{
  g.translate(256,256);
  g.fillStyle='#f4dfae';g.fillRect(-256,-256,512,512);
  g.strokeStyle='#544534';g.lineWidth=4;
  for(const radius of [245,205,138,44]){
   g.beginPath();g.arc(0,0,radius,0,Math.PI*2);g.stroke();
  }
  for(let i=0;i<120;i++){
   g.fillStyle='#343b39';g.fillRect(-2,-241,4,i%5?13:30);g.rotate(Math.PI/60);
  }
  g.font='bold 48px Georgia';g.textAlign='center';
  for(let i=0;i<8;i++){
   const length=i%2?105:145;
   for(const side of [-1,1]){
    g.fillStyle=side<0?'#324d52':'#b68b4e';
    g.beginPath();g.moveTo(0,0);g.lineTo(side*24,-26);g.lineTo(0,-length);g.fill();
   }
   if(i%2===0){g.fillStyle=i?'#243f45':'#a42e32';g.fillText('NESW'[i/2],0,-155)}
   g.rotate(Math.PI/4);
  }
  g.rotate(-.32);
  for(const color of ['#a5232e','#242e35']){
   g.fillStyle=color;g.beginPath();g.moveTo(-12,0);g.lineTo(0,-151);g.lineTo(12,0);g.fill();g.rotate(Math.PI);
  }
  g.fillStyle='#dfa949';g.beginPath();g.arc(0,0,15,0,Math.PI*2);g.fill();
 });
 const face=new T.Mesh(new T.CircleGeometry(.072,64).rotateX(-Math.PI/2),new T.MeshStandardMaterial({map:dial,roughness:.54}));
 face.name='Polar compass';face.position.set(2.53,1.116,-.25);face.rotation.y=-Math.PI/2;root.add(face);
 const bezel=new T.Mesh(new T.TorusGeometry(.073,.004,8,64),brass);
 bezel.position.set(2.53,1.115,-.25);bezel.rotation.x=Math.PI/2;root.add(bezel);
 const tea=new T.MeshStandardMaterial({color:'#783d1d',roughness:.17});
 const surface=new T.CircleGeometry(.059,36);
 for(const [x,z] of [[.36,-.41],[-.39,-.40]]){
  const cup=new T.Mesh(surface,tea);cup.position.set(x,.765,z);cup.rotation.x=-Math.PI/2;root.add(cup);
 }

 // Bake a seamless light curtain once. The snow joints remain visible through it.
 const sky=painting(1024,256,g=>{
  for(let i=0;i<1024;i++){
   const a=i*Math.PI/512;
   const y=150+32*Math.sin(3*a)+14*Math.cos(7*a)+5*Math.sin(19*a);
   const glow=g.createLinearGradient(0,y-94,0,y+42);
   for(const [t,c] of [[0,'#6333aa00'],[.32,'#937ddd80'],[.78,'#32ceb8bb'],[.84,'#98ffdbed'],[1,'#33749700']])glow.addColorStop(t,c);
   g.globalAlpha=.75+.13*Math.sin(a*93)+.09*Math.cos(a*173);
   g.fillStyle=glow;g.fillRect(i,0,1,256);
  }
 });
 sky.wrapS=T.RepeatWrapping;
 const veil=new T.Mesh(new T.SphereGeometry(1,96,32,0,2*Math.PI,.21,.90),
  new T.MeshBasicMaterial({map:sky,side:T.BackSide,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending}));
 veil.name='Snowlight aurora';veil.scale.set(4.21,3.68,4.21);veil.position.y=.08;veil.visible=false;root.add(veil);
 return (dt,lit,reduced)=>{
  veil.material.opacity=reduced?(lit?0:.68):T.MathUtils.damp(veil.material.opacity,lit?0:.68,2,dt);
  veil.visible=veil.material.opacity>.002;
  if(veil.visible&&!reduced)sky.offset.x=(sky.offset.x+dt*.008)%1;
 };
}
