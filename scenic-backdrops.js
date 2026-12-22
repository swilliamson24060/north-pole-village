import * as T from './vendor/three.module.js';
import {vistas} from './vista-sites.js';

// One transparent draw. Preserve world bearing, ground contact and angular
// size at every distance while keeping the art in front of opaque fog.
const angles=12;
const {smoothstep,euclideanModulo}=T.MathUtils;
export function scenicBackdrops(scene,places,atlas){
 const sites=vistas.flatMap(([name,x,z,width],row)=>
  places.some(p=>p.name===name)?[{row,x,z,width,d:0}]:[]);
 const geometry=new T.BufferGeometry();
 const position=new T.BufferAttribute(new Float32Array(sites.length*18),3);
 const coords=new T.BufferAttribute(new Float32Array(sites.length*12),2);
 const frame=new T.BufferAttribute(new Float32Array(sites.length*18),3);
 geometry.setAttribute('position',position);
 geometry.setAttribute('uv',coords);
 geometry.setAttribute('frame',frame);
 const map=atlas||new T.TextureLoader().load(new URL('./winter-vistas.png',import.meta.url).href);
 map.colorSpace=T.SRGBColorSpace;
 map.generateMipmaps=false;
 map.minFilter=T.LinearFilter;
 map.flipY=false;
 const material=new T.ShaderMaterial({
  uniforms:{atlas:{value:map}},transparent:true,depthWrite:false,
  vertexShader:`attribute vec3 frame;
   varying vec3 page;
   varying vec2 corner;
   void main(){
    page=frame;corner=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`uniform sampler2D atlas;
   varying vec3 page;
   varying vec2 corner;
   vec4 sampleSite(float angle){
    vec2 tile=vec2(mod(angle,12.),page.x);
    vec2 uv=clamp(corner,vec2(.5/192.,.5/104.),vec2(191.5/192.,103.5/104.));
    vec4 c=texture2D(atlas,(tile+uv)/vec2(12.,${vistas.length}.));
    return c;
   }
   void main(){
    float a=floor(page.y);
    vec4 c=mix(sampleSite(a),sampleSite(a+1.),smoothstep(.0,1.,fract(page.y)));
    // Alpha encodes signed distance in a ten-pixel border.
    float edge=clamp(fwidth(c.a)*.55,.022,.12);
    float coverage=smoothstep(.5-edge,.5+edge,c.a);
    if(coverage<.005)discard;
    gl_FragColor=vec4(c.rgb,coverage*page.z*(1.-smoothstep(.78,1.,corner.y)));
   }`
 });
 const skyline=new T.Mesh(geometry,material);
 skyline.userData.excludeAO=true;skyline.name='Winter skyline';skyline.frustumCulled=false;
 scene.add(skyline);
 const corners=[[0,1],[1,1],[1,0],[0,1],[1,0],[0,0]];
 let px,py,pz,lastFar,lastBlend;
 return (p,far,blend)=>{
  if(px===p.x&&py===p.y&&pz===p.z&&lastFar===far&&lastBlend===blend)return;
  px=p.x;py=p.y;pz=p.z;lastFar=far;lastBlend=blend;
  skyline.visible=far>0&&far<200;
  if(!skyline.visible)return;
  for(const s of sites)s.d=Math.hypot(px-s.x,pz-s.z);
  sites.sort((a,b)=>b.d-a.d);
  let n=0;
  for(const {row,x,z,width,d} of sites){
   const opacity=.49*blend*smoothstep(d,far-9,far+13)*(1-smoothstep(d,100,200));
   if(opacity<=0)continue;
   const sx=(px-x)/d,sz=(pz-z)/d;
   const angle=euclideanModulo(Math.atan2(sx,sz)*angles/(2*Math.PI),angles);
   const ratio=(far-12)/d;
   for(const [u,v] of corners){
    const lateral=(u-.5)*width;
    const y=((1-v)*104-1)*width/192;
    position.setXYZ(n,px+(x-px+sz*lateral)*ratio,py+(y-py)*ratio,pz+(z-pz-sx*lateral)*ratio);
    coords.setXY(n,u,v);
    frame.setXYZ(n++,row,angle,opacity);
   }
  }
  geometry.setDrawRange(0,n);
  position.needsUpdate=coords.needsUpdate=frame.needsUpdate=true;
 };
}
