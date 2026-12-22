import * as T from './vendor/three.module.js';
import {planVillagePaths} from './village-layout.js?v=passages';
export function createVillagePaths(scene,places,snow){
 const plan=planVillagePaths(places),vertices=[],uvs=[];
 function triangle(a,b,c){for(const p of[a,b,c]){vertices.push(p[0],.025,p[1]);uvs.push(p[0]/900,p[1]/900)}}
 for(const{points,width}of plan.routes){
  const r=width/2;
  for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i],length=Math.hypot(b[0]-a[0],b[1]-a[1]);if(length<.001)continue;const dx=-(b[1]-a[1])/length*r,dz=(b[0]-a[0])/length*r;
   const v=[[a[0]+dx,a[1]+dz],[a[0]-dx,a[1]-dz],[b[0]-dx,b[1]-dz],[b[0]+dx,b[1]+dz]];triangle(v[0],v[2],v[1]);triangle(v[0],v[3],v[2]);
  }
  for(let i=1;i<points.length-1;i++)for(let j=0;j<16;j++){const a=j/16*Math.PI*2,b=(j+1)/16*Math.PI*2,p=points[i];triangle(p,[p[0]+Math.cos(b)*r,p[1]+Math.sin(b)*r],[p[0]+Math.cos(a)*r,p[1]+Math.sin(a)*r])}
 }
 const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geometry.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));geometry.computeVertexNormals();
 const material=snow.clone();material.color.set('#a9bbc2');material.normalScale.set(.14,.14);material.side=T.DoubleSide;
 // Stop packed snow where the granite plaza begins, including diagonals.
 material.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec2 plazaXZ;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n plazaXZ=position.xz;');
  shader.fragmentShader='varying vec2 plazaXZ;\n'+shader.fragmentShader.replace('void main() {','void main() { if(length((plazaXZ+vec2(0.,7.))/vec2(17.96,23.96))<1.) discard;');
 };
 const mesh=new T.Mesh(geometry,material);mesh.name='Public village paths to entrances';mesh.receiveShadow=true;scene.add(mesh);
 function contains(x,z,margin=0){return plan.routes.some(({points,width})=>points.slice(1).some((b,i)=>{const a=points[i],dx=b[0]-a[0],dz=b[1]-a[1],t=T.MathUtils.clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1);return Math.hypot(x-a[0]-t*dx,z-a[1]-t*dz)<width/2+margin}))}
 return{...plan,contains};
}
