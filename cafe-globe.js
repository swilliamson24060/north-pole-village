import * as T from './vendor/three.module.js';
import {mergeGeometries} from './vendor/addons/utils/BufferGeometryUtils.js';

export function winterGlobe(root,brass){
 const globe=new T.Group();
 globe.name='The Copper Kettle · winter in miniature';
 globe.position.set(-3.82,.931,1.42);globe.rotation.y=.22;
 root.add(globe);
 const painted=new T.MeshStandardMaterial({vertexColors:true,roughness:.73});
 const glow=new T.MeshBasicMaterial({color:'#846144'});
 const groups=new Map();
 function part(geo,color,x,y,z,angle=0){
  const mat=typeof color==='string'?painted:color;
  geo.rotateZ(angle);geo.translate(x,y,z);
  if(mat===painted){
   const tint=new T.Color(color),colors=new Float32Array(geo.attributes.position.count*3);
   for(let i=0;i<colors.length;i+=3)tint.toArray(colors,i);
   geo.setAttribute('color',new T.BufferAttribute(colors,3));
  }
  if(!groups.has(mat))groups.set(mat,[]);
  if(geo.index){groups.get(mat).push(geo.toNonIndexed());geo.dispose()}else groups.get(mat).push(geo);
 }
 const box=(w,h,d,...args)=>part(new T.BoxGeometry(w,h,d),...args);
 const snow='#f9f4e6',wood='#542937',roof='#244342';
 const turned=(points,color)=>part(new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),64),color,0,0,0);
 turned([[0,0],[.136,0],[.145,.009],[.14,.023],[.13,.028],[.129,.063],[.145,.073],[.144,.084],[0,.084]],wood);
 for(const [r,y] of [[.143,.014],[.131,.032],[.131,.059],[.144,.077]]){
  part(new T.TorusGeometry(r,.0027,6,64).rotateX(Math.PI/2),brass,0,y,0);
 }
 for(let i=0;i<32;i++){
  const a=i*Math.PI/16;
  part(new T.OctahedronGeometry(.0045),brass,.13*Math.sin(a),.045,.13*Math.cos(a));
 }
 // The glass sphere meets the turned base at y=.08.
 turned([[0,.080],[.125,.080],[.132,.091],[.112,.102],[.07,.107],[0,.108]],snow);
 box(.105,.073,.077,'#a44035',0,.142,-.009);
 box(.076,.076,.076,'#a44035',0,.176,-.009,Math.PI/4);
 for(const s of [-1,1]){
  box(.095,.009,.098,roof,s*.031,.201,-.009,-s*Math.PI/4);
  box(.096,.009,.1,snow,s*.034,.207,-.009,-s*Math.PI/4);
  box(.025,.027,.004,wood,s*.032,.145,.031);
  box(.021,.023,.004,glow,s*.032,.145,.033);
  box(.002,.024,.002,roof,s*.032,.145,.036);
  box(.022,.002,.002,roof,s*.032,.145,.036);
 }
 box(.023,.044,.005,roof,0,.128,.032);
 box(.013,.012,.003,glow,0,.139,.036);
 part(new T.CylinderGeometry(.01,.01,.006,20).rotateX(Math.PI/2),glow,0,.191,.032);
 box(.017,.039,.019,wood,.033,.224,-.023);
 box(.022,.006,.022,snow,.033,.245,-.023);
 for(const [x,z,h] of [[-.088,-.033,.147],[.087,-.017,.119],[-.078,.051,.079],[.075,.055,.062]]){
  for(let k=0;k<4;k++){
   const r=.029-k*.004;
   for(const cap of [0,1])part(new T.ConeGeometry(r-cap*.003,h*.46,12),cap?snow:roof,x,.103+h*(.23+k*.18+cap*.068),z);
  }
 }
 for(const [material,parts] of groups){
  globe.add(new T.Mesh(mergeGeometries(parts),material));
  parts.forEach(g=>g.dispose());
 }
 const glass=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:`varying vec3 n,v;
   void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}`,
  fragmentShader:`varying vec3 n,v;
   void main(){vec3 N=normalize(n);float rim=pow(1.-clamp(dot(N,normalize(v)),0.,1.),3.);
    float shine=pow(max(0.,dot(N,normalize(vec3(-.58,.58,.55)))),92.);
    gl_FragColor=vec4(.85,.95,1.,.045+.62*rim+.67*shine);}`
 });
 const dome=new T.Mesh(new T.SphereGeometry(.168,64,40,0,Math.PI*2,0,Math.acos(-.11/.168)),glass);
 dome.position.y=.19;dome.renderOrder=3;globe.add(dome);
 const count=86,flakes=new T.InstancedMesh(new T.OctahedronGeometry(.002),new T.MeshBasicMaterial({color:'#fffcdf'}),count);
 globe.add(flakes);
 const transform=new T.Matrix4();
 return (active,age,reduced,near)=>{
  globe.visible=near;
  if(!near)return;
  glow.color.set(active?'#ffbd4d':'#80563e');
  flakes.visible=active&&(reduced||age<8);
  if(!flakes.visible)return;
  const t=reduced?2:age;
  for(let i=0;i<count;i++){
   const u=(i*.618+t*.34)%1,a=i*2.4+t*(.8+i%5*.1);
   const y=.331-u*.218,r=Math.sqrt(.153**2-(y-.19)**2)*(.79+.19*(i%9)/8);
   transform.makeTranslation(Math.cos(a)*r,y,Math.sin(a)*r);
   flakes.setMatrixAt(i,transform);
  }
  flakes.instanceMatrix.needsUpdate=true;
 };
}
