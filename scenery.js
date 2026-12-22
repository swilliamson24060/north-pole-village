import * as T from './vendor/three.module.js';
import {snowMaterial} from './materials.js';
let seed=198;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const foliageMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.95}),bark=new T.MeshStandardMaterial({color:'#4a3930',roughness:1});
// Needle-covered boughs are assembled into one mesh per tree, with irregular snow caps.
export function evergreen(scene,x,z,h=10,decor=false){const group=new T.Group();group.position.set(x,0,z);scene.add(group);const vertices=[],colors=[],snowV=[];const shades=['#122f2b','#234438','#315443','#3c5b48'].map(c=>new T.Color(c));
 function tri(a,b,c,color,out=vertices){out.push(...a,...b,...c);if(out===vertices)for(let i=0;i<3;i++)colors.push(color.r,color.g,color.b)}
 const trunk=new T.Mesh(new T.CylinderGeometry(.06,h*.025,h*.88,9),bark);trunk.position.y=h*.44;trunk.castShadow=h>8;group.add(trunk);
 for(let level=0;level<11;level++){const y=h*(.16+level*.073),r=h*.28*(1-level/12);const count=8;const phase=level*2.37;
  for(let j=0;j<count;j++){const a=phase+j/count*Math.PI*2,rr=r*(.85+rand()*.25),tip=[Math.cos(a)*rr,y-.25,Math.sin(a)*rr];
   for(let k=0;k<7;k++){const t=k/7,cx=tip[0]*t,cz=tip[2]*t,cy=y+.3*(1-t)-.2*t,w=rr*.28*(1-t)+.06;const side=[Math.cos(a+Math.PI/2)*w,Math.sin(a+Math.PI/2)*w];const col=shades[Math.floor(rand()*shades.length)];
    const end=[cx+Math.cos(a)*rr*.35,cy-.18,cz+Math.sin(a)*rr*.35];tri([cx-side[0],cy-.1,cz-side[1]],[cx,cy+.2,cz],end,col);tri([cx+side[0],cy-.1,cz+side[1]],end,[cx,cy+.2,cz],col);
    if(rand()>.17){const sw=w*(.55+rand()*.35);tri([cx-Math.cos(a+Math.PI/2)*sw,cy+.12,cz-Math.sin(a+Math.PI/2)*sw],[cx,cy+.22,cz],[end[0],end[1]+.14,end[2]],null,snowV);tri([cx+Math.cos(a+Math.PI/2)*sw,cy+.12,cz+Math.sin(a+Math.PI/2)*sw],[end[0],end[1]+.14,end[2]],[cx,cy+.22,cz],null,snowV)}
   }
  }
 }
 function geom(v){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return g}
 const crown=new T.Mesh(new T.ConeGeometry(h*.07,h*.24,9),new T.MeshStandardMaterial({color:'#254438',roughness:1}));crown.position.y=h*.9;group.add(crown);const snowTip=new T.Mesh(new T.ConeGeometry(h*.046,h*.18,9),new T.MeshStandardMaterial({color:'#cfdee7',roughness:1}));snowTip.position.y=h*.94;group.add(snowTip);const g=geom(vertices);g.setAttribute('color',new T.Float32BufferAttribute(colors,3));const f=new T.Mesh(g,foliageMat);f.castShadow=true;f.receiveShadow=true;group.add(f);const cap=new T.Mesh(geom(snowV),new T.MeshStandardMaterial({color:'#d4e2e9',roughness:1,side:T.DoubleSide}));cap.receiveShadow=true;group.add(cap);
 if(decor){const warm=new T.MeshBasicMaterial({color:'#ffcd70'}),red=new T.MeshStandardMaterial({color:'#962c2e',metalness:.4,roughness:.2});for(let i=0;i<85;i++){const y=h*(.18+rand()*.66),r=(h-y)*.29,a=rand()*6.28;const o=new T.Mesh(new T.SphereGeometry(i%3?.055:.12,8,6),i%3?warm:red);o.position.set(Math.cos(a)*r,y,Math.sin(a)*r);group.add(o)}}return group}
export function drift(parent,x,y,z,sx,sy,sz){const g=new T.SphereGeometry(1,24,12);const p=g.attributes.position;for(let i=0;i<p.count;i++){const yy=p.getY(i),xx=p.getX(i),zz=p.getZ(i);const wobble=1+.04*Math.sin(xx*11+zz*7)*Math.cos(yy*8);p.setXYZ(i,xx*wobble,yy*wobble,zz*wobble)}g.computeVertexNormals();const m=new T.Mesh(g,snowMaterial);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.receiveShadow=true;parent.add(m);return m}
export function sky(scene){const g=new T.SphereGeometry(500,32,20),m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{top:{value:new T.Color('#08172e')},bottom:{value:new T.Color('#586d86')}},vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 top;uniform vec3 bottom;varying vec3 v;void main(){float h=clamp(normalize(v).y,0.,1.);gl_FragColor=vec4(mix(bottom,top,pow(h,.4)),1.);}'});const dome=new T.Mesh(g,m);dome.userData.sky=true;scene.add(dome);
 const moon=new T.Mesh(new T.SphereGeometry(4,24,16),new T.MeshBasicMaterial({color:'#dceaf1'}));moon.position.set(-170,180,-240);scene.add(moon);
 const v=[];for(let i=0;i<400;i++){const a=rand()*6.28,h=.15+rand()*.8,r=Math.sqrt(1-h*h);v.push(Math.cos(a)*r*450,h*450,Math.sin(a)*r*450)}const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(v,3));scene.add(new T.Points(sg,new T.PointsMaterial({color:'#b8ccdf',size:.45,transparent:true,opacity:.55,fog:false})))
}
