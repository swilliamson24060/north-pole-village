import * as T from './vendor/three.module.js';
import {fabricMaterial} from './plush-props.js?v=hems';
import {canvasArt} from './lodge-art.js?v=wood-1';

export function sewTheatre(c,textiles){
 const {staticRoot,mesh,box,beam,tube,M}=c;
 const velvet=fabricMaterial('#932f48','wool'),night=fabricMaterial('#253555','linen');
 velvet.side=T.DoubleSide;
 const stars=new T.MeshStandardMaterial({color:'#ffdb87',emissive:'#ffaf41',emissiveIntensity:.15});
 const stage=new T.Group();staticRoot.add(stage);stage.position.z=-5.4;
 // The shelving is the stage. Keep the curtains in front of the outer
 // posts, gathered clear of the ears of the toys in the end seats.
 box(4.48,2.91,.065,night,0,2.755,-.57,stage);
 beam([-2.33,4.24,.29],[2.33,4.24,.29],.067,.067,M.gold,stage);
 for(const d of [-1,1]){
  beam([d*2.18,4.24,-.68],[d*2.18,4.24,.3],.065,.065,M.walnut,stage);
  mesh(new T.SphereGeometry(.089,16,10),M.gold,d*2.33,4.24,.29,stage);
 }
 function cloth(nx,ny,point){
  const geo=new T.PlaneGeometry(1,1,nx,ny),p=geo.attributes.position;
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)p.setXYZ(j*(nx+1)+i,...point(i/nx,j/ny));
  geo.computeVertexNormals();mesh(geo,velvet,0,0,0,stage);
 }
 const pi=Math.PI;
 for(const d of [-1,1]){
  const fold=(u,v)=>{
   const pinch=Math.exp(-((v-.67)**2)/.035);
   const w=.13+.35*(1-pinch)+.31*(1-v)**4;
   return [d*(2.14+w*(u-.72)),4.22-v*2.88+.025*Math.cos(u*6*pi)*v,.308+(.068-.05*pinch)*Math.sin(6*pi*u)];
  };
  cloth(36,32,fold);
  tube(Array.from({length:33},(_,i)=>fold(0,i/32)),.012,M.gold,stage);
  for(const y of [2.26,2.31])mesh(new T.TorusGeometry(.106,.015,8,28),M.gold,d*2.11,y,.308,stage).rotation.x=pi/2;
  const swag=(u,v)=>[d*(.005+2.19*u),4.24-v*(.19+.38*Math.sin(pi*u)),.40+.038*Math.cos(16*pi*u)+.075*Math.sin(pi*v)];
  cloth(64,10,swag);
  tube(Array.from({length:45},(_,i)=>swag(i/44,1)),.018,M.gold,stage);
 }
 const moon=new T.Shape();
 moon.moveTo(.13,.26);moon.bezierCurveTo(-.44,.43,-.44,-.43,.18,-.24);
 moon.bezierCurveTo(-.10,-.18,-.15,.13,.13,.26);
 mesh(new T.ExtrudeGeometry(moon,{depth:.04,bevelSize:.012,bevelThickness:.01,bevelSegments:2}),M.ivory,0,3.60,-.44,stage);
 const star=new T.Shape();
 for(let j=0;j<10;j++){
  const a=j*pi/5,r=j%2?.44:1;
  star[j?'lineTo':'moveTo'](r*Math.sin(a),r*Math.cos(a));
 }
 star.closePath();
 const cut=new T.ExtrudeGeometry(star,{depth:.18,bevelEnabled:false});
 for(const d of [-1,1])for(let i=0;i<5;i++){
  const x=d*(.43+i*.345),y=3.43+[.18,.01,.12,-.02,.16][i],r=i%2?.068:.10;
  beam([x,4.18,-.54],[x,y,-.35],.008,.008,M.oak,stage);
  const s=mesh(cut,stars,x,y,-.36,stage);s.scale.setScalar(r);s.rotation.z=d*(i-2)*.14;
 }
 // A textile sampler stretched across two bays of the roof.
 for(const z of [-2.65,1.42]){
  const cord=x=>4.31-.43*(1-(x/4.48)**2);
  tube(Array.from({length:21},(_,i)=>{const x=(i/10-1)*4.48;return [x,cord(x),z]}),.012,M.oak);
  for(const d of [-1,1])beam([d*4.48,4.31,z],[d*4.48,4.54,z],.035,.035,M.walnut);
  for(let i=0;i<17;i++){
   const x=(i-8)*.51,y=cord(x);
   const tri=new T.Shape([new T.Vector2(-.218,0),new T.Vector2(.218,0),new T.Vector2(.015,-.346)]);
   const flag=mesh(new T.ExtrudeGeometry(tri,{depth:.008,bevelEnabled:false}),textiles[(i+(z>0?2:0))%4],x,y,z);
   flag.rotation.z=Math.atan(.86*x/4.48**2);
   flag.rotation.x=.09*Math.sin(i*7);
  }
 }
 // Piecework runner. The border and each eight-point block are stitched.
 const sampler=canvasArt(1536,512,q=>{
  const cream='#eddbb6',ink='#34565d',berry='#8b344b';
  q.fillStyle=berry;q.fillRect(0,0,1536,512);
  q.fillStyle=ink;q.fillRect(25,25,1486,462);
  q.setLineDash([6,5]);q.lineWidth=2;q.strokeStyle=cream;
  q.strokeRect(12,12,1512,488);q.strokeRect(38,38,1460,436);
  for(let j=0;j<2;j++)for(let i=0;i<7;i++){
   q.save();q.translate(168+i*200,156+j*200);
   q.fillStyle=(i+j)%2?cream:'#c88d80';q.fillRect(-99,-99,198,198);
   for(let k=0;k<8;k++){
    q.rotate(pi/4);q.fillStyle=k%2?ink:berry;
    q.beginPath();q.moveTo(0,0);q.lineTo(18,-45);q.lineTo(0,-90);q.lineTo(-18,-45);q.closePath();q.fill();
    q.strokeStyle='#f4ddb3';q.stroke();
   }
   q.restore();
  }
  for(let y=0;y<512;y+=3){q.fillStyle='#35211d24';q.fillRect(0,y,1536,1)}
  for(let x=0;x<1536;x+=3){q.fillStyle='#ffe7c328';q.fillRect(x,0,1,512)}
 });
 const rug=new T.MeshStandardMaterial({map:sampler.texture,bumpMap:sampler.texture,bumpScale:.001,roughness:1});
 box(4.96,.014,1.65,velvet,0,.198,1.56);
 mesh(new T.PlaneGeometry(4.94,1.63),rug,0,.206,1.56).rotation.x=-pi/2;
 return stars;
}
