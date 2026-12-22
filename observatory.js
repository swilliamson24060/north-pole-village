import {winterSky} from './winter-sky.js';
import * as T from './vendor/three.module.js';
import {musicCraft} from './music-props.js';
import {createPostalMetalFinish} from './postal-metal.js';
import {canvasArt} from './lodge-art.js?v=sky';
export function createObservatory(scene,x,z,blocks,camera,toast,stamp){
 const root=new T.Group();scene.add(root);
 const c=musicCraft(root,createPostalMetalFinish()),{M,mesh,box,beam,tube,lathe,lantern}=c;
 const enamel=new T.MeshStandardMaterial({color:'#255361',roughness:.44,metalness:.25}),brass=new T.MeshStandardMaterial({color:'#dfad5a',roughness:.32,metalness:.45});
 const ground=p=>2.2*(1-T.MathUtils.smoothstep(Math.hypot(p.x-x,p.z-z),5,11));
 const hill=new T.PlaneGeometry(22,22,100,100);hill.rotateX(-Math.PI/2);const v=hill.attributes.position;
 for(let i=0;i<v.count;i++)v.setY(i,ground({x:x+v.getX(i),z:z+v.getZ(i)})+.012);
 hill.computeVertexNormals();mesh(hill,M.snow,0,0,0);
 const deck=new T.Group();deck.position.y=2.23;c.staticRoot.add(deck);
 for(let i=-16;i<=16;i++)box(2*Math.sqrt(25-(Math.abs(i)*.29+.14)**2),.13,.285,M.oak,0,-.06,i*.29,deck);
 const polar=(a,h,r=4.56)=>[Math.sin(a)*r,h,Math.cos(a)*r];
 for(let i=0;i<16;i++){
 let a=(i+.5)*Math.PI/8,b=a+Math.PI/8,p=polar(a,0);
 const high=Math.cos(a)>-.25;
 box(.16,high?3.4:1,.16,M.walnut,p[0],high?1.7:.5,p[2],deck);
 blocks.push({x:x+p[0],z:z+p[2],w:.09,d:.09});
 if(i!==15&&i!==3&&i!==11){for(const h of [.38,.92,.99])beam(polar(a,h),polar(b,h),.12,.07,h>.95?M.snow:M.oak,deck);
 for(let k=1;k<6;k++){let [u,,w]=polar(a+k*Math.PI/48,0);blocks.push({x:x+u,z:z+w,w:.14,d:.14})}}
 if(high){beam(polar(a,3.35),polar(a,5.55,.18),.14,.14,M.walnut,deck);
 if(i!==4){beam(polar(a,3.3),polar(b,3.3),.19,.16,M.walnut,deck)}
 if(i%2===0||i===15){let l=lantern(root,p[0]*.93,4.80,p[2]*.93,0,true);l.scale.setScalar(.62);c.combine(l);beam(polar(a,3.13,4.24),polar(a,3.45,4.24),.025,.025,brass,deck)}
 }else box(.20,.08,.20,M.snow,p[0],1.04,p[2],deck)
 }
 for(const [r,h,m] of [[4.92,3.23,enamel],[4.98,3.30,M.snow]]){const roof=new T.ConeGeometry(r,2.44,48,1,true,-Math.PI*9/16,Math.PI*9/8);const mat=m.clone();mat.side=T.DoubleSide;mesh(roof,mat,0,h+1.22,0,deck)}
 lathe([[0,0],[.22,0],[.22,.13],[.08,.23],[.04,.68],[0,.76]],brass,0,5.61,0,deck);
 const art=canvasArt(1024,1024,q=>{q.translate(512,512);q.fillStyle='#173948';q.fillRect(-512,-512,1024,1024);q.strokeStyle=q.fillStyle='#e5c484';q.lineWidth=5;for(let r of [385,400,490]){q.beginPath();q.arc(0,0,r,0,7);q.stroke()}for(let i=0;i<64;i++){q.fillRect(-2,400,4,i%4?16:35);if(i%8===0){q.beginPath();q.moveTo(-40,0);q.lineTo(0,i%16?240:360);q.lineTo(40,0);q.fill()}q.rotate(Math.PI/32)}q.font='bold 60px Georgia';q.textAlign='center';for(let l of 'NESW'){q.fillText(l,0,-434);q.rotate(Math.PI/2)}});
 mesh(new T.CircleGeometry(2.36,96),new T.MeshStandardMaterial({map:art.texture}),0,.015,0,deck).rotation.x=-Math.PI/2;
 for(let i=0;i<3;i++){let a=i*2*Math.PI/3+Math.PI;beam(polar(a,.03,.84),polar(a,1.48,.12),.115,.11,M.walnut,deck);beam(polar(a,.59,.56),[0,.54,0],.04,.04,brass,deck)}
 lathe([[0,.51],[.09,.51],[.09,1.35],[.29,1.4],[.29,1.52],[.13,1.56],[.12,1.97],[0,1.97]],brass,0,0,0,deck);
 const mount=new T.Group(),barrel=new T.Group();root.add(mount);mount.position.y=4.20;mount.add(barrel);barrel.rotation.x=.51;
 function ring(r,y,len,m){const o=mesh(new T.CylinderGeometry(r,r,len,48),m,0,0,-y,barrel);o.rotation.x=Math.PI/2}
 ring(.176,.29,1.87,enamel);ring(.095,-.78,.34,brass);ring(.061,-1,.16,M.iron);
 for(let y of [-.64,-.56,-.07,.07,.87,1.19])ring(.19,y,.045,brass);
 ring(.214,1.26,.19,brass);ring(.182,1.36,.018,enamel);ring(.052,-1.09,.035,enamel);
 for(let s of [-1,1]){box(.10,.4,.08,brass,s*.205,-.16,0,mount);const knob=mesh(new T.CylinderGeometry(.089,.089,.15,30),M.iron,s*.24,0,0,mount);knob.rotation.z=Math.PI/2}
 // Graduated focusing collar, fluted knobs and a small parallel finder.
 for(let i=0;i<40;i++){
  const a=i*Math.PI/20;
  const tick=box(.005,.005,i%5?.042:.075,brass,.178*Math.sin(a),.178*Math.cos(a),.47,barrel);
  tick.rotation.z=-a;
 }
 for(const side of [-1,1]){
  for(let i=0;i<18;i++){
   const a=i*Math.PI/9;
   box(.096,.012,.012,brass,side*.257,.089*Math.cos(a),.089*Math.sin(a),mount);
  }
  const boss=mesh(new T.CylinderGeometry(.055,.055,.018,32),brass,side*.318,0,0,mount);
  boss.rotation.z=Math.PI/2;
 }
 const glass=new T.MeshPhysicalMaterial({color:'#164574',roughness:.12,clearcoat:1,emissive:'#092c46'});
 for(const v of [.04,.41])box(.035,.112,.044,brass,0,.22,v,barrel);
 for(const [v,r,l,m] of [[.22,.043,.62,enamel],[-.09,.052,.06,brass],[.53,.051,.046,brass],[.555,.04,.012,glass]]){
  mesh(new T.CylinderGeometry(r,r,l,32),m,0,.284,v,barrel).rotation.x=Math.PI/2;
 }
 ring(.046,-1.111,.012,glass);
 c.combine(barrel);blocks.push({x,z,w:.66,d:.72});
 const sign=canvasArt(1024,200,q=>{q.fillStyle='#143844';q.fillRect(0,0,1024,200);q.strokeStyle=q.fillStyle='#f6d699';q.lineWidth=6;q.strokeRect(9,9,1006,182);q.font='65px Georgia';q.textAlign='center';q.fillText('Aurora Observatory',512,92);q.font='32px Georgia';q.fillText('✦   LOOK NORTH   •   E AT THE TELESCOPE   ✦',512,155)});
 box(3.56,.72,.10,M.walnut,0,2.94,4.61,deck);mesh(new T.PlaneGeometry(3.5,.685),new T.MeshStandardMaterial({map:sign.texture}),0,2.94,4.67,deck);
 for(let s of [-1,1]){let l=new T.PointLight('#ffce8e',10,9);l.position.set(s*2.3,4.5,2);root.add(l)}
 c.batch();root.position.set(x,0,z);
 const uniforms={time:{value:0},glow:{value:.35}};
 const curtain=new T.Mesh(new T.PlaneGeometry(112,39),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms,vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 p;uniform float time,glow;void main(){float u=p.x*12.,t=time*.25;vec3 col=vec3(0.);for(int i=0;i<3;i++){float a=u+float(i)*2.1;float v=p.y-.15-.105*float(i)-.09*sin(a+t)-.046*sin(3.*a-t)-.012*sin(8.*a+t);float f=smoothstep(-.025,.02,v)*exp(-max(v,0.)*10.)*(.73+.18*sin(73.*a+sin(a+t)*16.)+.09*sin(182.*a));col+=mix(vec3(.12,1.,.62),vec3(.54,.27,1.),smoothstep(.01,.18,v))*f;}gl_FragColor=vec4(col,glow*smoothstep(0.,.21,min(p.x,1.-p.x))*(1.-smoothstep(.73,1.,p.y)));}`}));
 curtain.position.set(0,27,-47);root.add(curtain);
 // An original sleigh asterism, drawn in the same part of the sky as the curtain.
 const chart=canvasArt(1024,512,q=>{
  const stars=[[-385,10],[-340,68],[-285,85],[270,85],[330,53],[357,2],[343,-35],[302,-29],
   [-307,-135],[-260,-118],[-224,-30],[-120,-14],[55,-14],[174,-64],[239,-56],[200,12],[-224,12],[-178,82],[153,82]];
  q.translate(512,256);q.strokeStyle='#b6dbf5aa';q.lineWidth=3;
  for(const route of [[0,1,2,3,4,5,6,7],[8,9,10,11,12,13,14,15,16,8],[16,17],[15,18]]){
   q.beginPath();for(const k of route)q.lineTo(...stars[k]);q.stroke();
  }
  stars.forEach(([x,y],i)=>{
   const r=i%4?7:12;
   q.fillStyle='#fff2bd';q.shadowColor='#ffe4a3';q.shadowBlur=18;
   q.beginPath();q.arc(x,y,r,0,Math.PI*2);q.fill();
   q.fillRect(x-r*2,y-1,r*4,2);q.fillRect(x-1,y-r*2,2,r*4);
  });
 });
 const sleigh=new T.Mesh(new T.PlaneGeometry(15,7.5),new T.MeshBasicMaterial({map:chart.texture,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
 sleigh.name='Midwinter sleigh';sleigh.position.set(0,25,-46);sleigh.visible=false;root.add(sleigh);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');

 const mask=document.createElement('div');mask.style.cssText='position:fixed;inset:0;pointer-events:none;background:radial-gradient(circle at center,transparent 0 39vmin,#af8852 39.3vmin,#081320 40vmin);z-index:1';const dial=document.createElement('div');
 dial.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:77vmin;height:77vmin;border-radius:50%;border:1px solid #f2d298aa;background:repeating-conic-gradient(#ffdfa3aa 0deg .35deg,transparent .35deg 5deg);mask-image:radial-gradient(circle,transparent 0 68%,black 68.2%)';
 mask.append(dial);mask.hidden=true;document.body.append(mask);
 const survey=winterSky(root,mask,sleigh,stamp);
 let scoped=false,elapsed=0,won=false;const fov=camera.fov,near=p=>Math.hypot(p.x-x,p.z-z-1.85)<1.3;
 function view(on){scoped=on;mount.visible=!on;mask.hidden=!on;camera.fov=on?32:fov;camera.updateProjectionMatrix()}
 return {root,localDetail:true,x,z,ground,interact(p){if(!near(p)&&!scoped)return null;view(!scoped);return{scopeAim:scoped?{yaw:0,pitch:won ? .41 : .245}:null,message:scoped?'Page Up or Down to tilt · ← → to turn · E to leave':'Back on the observation deck'}},
 prompt:p=>scoped?'← → Turn · Page Up / Down tilt · E to leave':near(p)?'E · Look through the telescope':null,
 tick(dt,p,yaw,pitch){const d=Math.hypot(p.x-x,p.z-z);root.visible=d<86;curtain.visible=d<27;
 if(scoped&&!near(p))view(false);
 if(scoped){mount.rotation.y=yaw;barrel.rotation.x=T.MathUtils.clamp(pitch,.05,1.15);}
 if(!reduced.matches)elapsed+=dt;
 const fade=1-T.MathUtils.smoothstep(d,14,27);
 won=survey(dt,scoped,p,yaw,pitch,fade,reduced.matches);
 uniforms.time.value=elapsed;uniforms.glow.value=(won?.96:.54)*(1-T.MathUtils.smoothstep(d,14,27));
 },get scoped(){return scoped}};
}
