import * as T from './vendor/three.module.js';
import {canvasArt} from './lodge-art.js?v=wish-1';
export const WISH_KINDS={kindness:{title:'Kindness',text:'May every visitor find a little kindness.'},peace:{title:'Peace',text:'A quiet moment, and warmth for everyone.'},wonder:{title:'Wonder',text:'May the world keep a little Christmas wonder.'}};
export const WISH_RIBBONS={red:{title:'Cranberry satin',color:'#994d5c'},gold:{title:'Winter gold',color:'#b3a16d'},blue:{title:'Midnight blue',color:'#536e91'}};
export const WISH_HOME=new T.Vector3(-3.49,1.375,4.86);
export const WISH_ANCHORS=[[1.20,2.45,1.50],[-1.45,2.65,1.15],[2.70,3.08,.35],[-2.80,3.20,-.30],[1.75,3.35,-2.65],[-1.25,3.65,-3.20]].map(p=>new T.Vector3(...p));
const clean=s=>Array.from(String(s??'').replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim()).slice(0,100).join('');
export function wishDesign(r={}){const kind=Object.hasOwn(WISH_KINDS,r.kind)?r.kind:'kindness',ribbon=Object.hasOwn(WISH_RIBBONS,r.ribbon)?r.ribbon:'red';return{kind,ribbon,text:clean(r.text)||WISH_KINDS[kind].text,initials:String(r.initials??'').toUpperCase().replace(/[^A-Z]/g,'').slice(0,3)}}
export function wishRecord(r){if(!r||!Number.isSafeInteger(r.completed)||r.completed<0)return null;const history=Array.isArray(r.history)?r.history.filter(v=>v&&typeof v==='object'&&typeof v.text==='string').slice(-Math.min(6,r.completed)).map(wishDesign):[];if(r.completed===0)history.length=0;return{...wishDesign(r),step:r.step===1?1:r.step===2&&history.length?2:0,completed:r.completed,history}}
export function makeWishTag(parent,c,design={},small=false){const{M,mesh,tube,combine}=c,g=new T.Group();g.name='Drilled wooden wish tag and satin bow';parent.add(g);const s=new T.Shape();s.moveTo(-.14,-.18);s.lineTo(.14,-.18);s.lineTo(.14,.105);s.lineTo(.075,.18);s.lineTo(-.075,.18);s.lineTo(-.14,.105);s.closePath();const hole=new T.Path();hole.absarc(0,.132,.013,0,Math.PI*2,true);s.holes.push(hole);const body=mesh(new T.ExtrudeGeometry(s,{depth:.018,bevelEnabled:true,bevelSize:.004,bevelThickness:.003,bevelSegments:2,steps:1}),M.oak,0,0,0,g);tube([[-.125,-.164,.024],[.125,-.164,.024],[.125,.100,.024],[.064,.163,.024],[-.064,.163,.024],[-.125,.100,.024],[-.125,-.164,.024]],.0018,M.walnut,g);
 const art=canvasArt(512,600,()=>{}),paper=new T.MeshStandardMaterial({map:art.texture,roughness:.98}),inlay=mesh(new T.PlaneGeometry(.238,.265),paper,0,-.032,.024,g),ribbon=new T.MeshPhysicalMaterial({color:WISH_RIBBONS.red.color,roughness:.56,sheen:.65,sheenColor:'#c3a691',side:T.DoubleSide});
 function strip(points,width){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),verts=[],uv=[],idx=[];for(let i=0;i<=48;i++){const u=i/48,p=curve.getPoint(u),t=curve.getTangent(u),axis=new T.Vector3(1,0,0).addScaledVector(t,-t.x).normalize();if(axis.length()<.1)axis.set(0,0,1);axis.applyAxisAngle(t,Math.sin(u*Math.PI)*.30);for(const side of[-1,1]){const v=p.clone().addScaledVector(axis,side*width/2);verts.push(...v.toArray());uv.push(u*3,side>0?1:0)}if(i<48){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();mesh(geo,ribbon,0,0,0,g)}
 // The thin cord passes through the real hole and meets the branch above the bow.
 tube([[0,.132,.028],[-.018,.19,.030],[0,.44,0],[.018,.19,-.006],[0,.132,.010]],.0025,M.cream,g);for(const side of[-1,1])strip([[0,.19,.034],[side*.055,.235,.054],[side*.09,.22,.048],[side*.065,.184,.027],[0,.19,.034]],.020);strip([[-.012,.19,.034],[-.031,.11,.038],[-.044,.065,.033]],.022);strip([[.009,.19,.034],[.037,.12,.045],[.050,.075,.034]],.022);mesh(new T.SphereGeometry(.014,14,10),ribbon,0,.192,.041,g).scale.set(1,.70,.70);
 const cursor=new T.Vector3();let selection=wishDesign(design);function select(d,reveal=1){selection=wishDesign(d);ribbon.color.set(WISH_RIBBONS[selection.ribbon].color);const q=art.texture.image.getContext('2d');q.fillStyle='#eadfc2';q.fillRect(0,0,512,600);q.strokeStyle='#c4ad7e';q.lineWidth=3;q.strokeRect(15,15,482,570);q.textAlign='center';q.fillStyle='#4b6255';q.font='bold 35px Georgia';q.fillText('A WINTER WISH',256,68,465);// Retain source offsets when a long word spans more than one line.
 const chars=Array.from(selection.text),lines=[];
 for(let start=0;start<chars.length;){
  let end=Math.min(start+21,chars.length);
  if(end<chars.length&&chars[end]!==' '){
   const gap=chars.lastIndexOf(' ',end);
   if(gap>=start+12)end=gap;
  }
  lines.push({start,text:chars.slice(start,end)});
  start=end+(chars[end]===' '?1:0);
 }
 const n=Math.floor(chars.length*reveal),spacing=Math.min(54,340/Math.max(1,lines.length-1));
 q.font=Math.min(35,Math.floor(spacing*.8))+'px Georgia';
 for(const [i,row] of lines.entries()){
  const visible=row.text.slice(0,Math.max(0,n-row.start)).join('');
  const full=q.measureText(row.text.join(''))?.width||420;
  const width=Math.min(450,full);
  const advance=(q.measureText(visible)?.width??full*visible.length/row.text.length)*width/full;
  const y=150+i*spacing;
  q.textAlign='left';
  q.fillText(visible,256-width/2,y,Math.max(.01,advance));
  if(n>=row.start)cursor.set((advance-width/2)*.238/512,-.032+(300-y)*.265/600,.026);
 }
 q.textAlign='center';
 q.font='italic 30px Georgia';if(reveal>=1)q.fillText(selection.initials?`With love, ${selection.initials}`:'From a woodland visitor',256,530,450);art.texture.needsUpdate=true}
 select(selection);combine(g,[inlay]);if(small)g.scale.setScalar(.84);return{cursor,root:g,body,inlay,art,ribbon,select,dispose(){g.traverse(o=>{if(o.isMesh)o.geometry.dispose()});paper.dispose();ribbon.dispose();art.texture.dispose();g.removeFromParent()},get design(){return selection}};
}
export function buildWishCraft(root,c){const{M,mesh,tube,combine}=c,active=makeWishTag(root,c),archived=[];let design=wishDesign(),history=[],completed=0,lastReveal=-1;const homeQ=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-Math.PI/2+.14),pen=new T.Group();pen.name='A cedar pencil with graphite nib';root.add(pen);mesh(new T.CylinderGeometry(.0065,.0065,.21,6),M.russet,0,.149,0,pen);mesh(new T.ConeGeometry(.008,.032,6),M.oak,0,.028,0,pen).rotation.z=Math.PI;mesh(new T.ConeGeometry(.003,.012,8),M.iron,0,.006,0,pen).rotation.z=Math.PI;mesh(new T.CylinderGeometry(.007,.007,.022,12),M.gold,0,.263,0,pen);mesh(new T.SphereGeometry(.007,12,8),M.velvet,0,.279,0,pen).scale.y=1.3;combine(pen);const penHome=new T.Vector3(-4.10,1.418,4.55),penQ=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2+.14);let target=WISH_ANCHORS[0].clone().add(new T.Vector3(0,-.44,0));
 function select(d){design=wishDesign(d);active.select(design);lastReveal=-1}
 function restore(items,count){history=items.slice(-6).map(wishDesign);completed=count;for(const tag of archived)tag.dispose();archived.length=0;history.forEach((d,i)=>{const tag=makeWishTag(root,c,d);const index=(completed-history.length+i)%6;tag.root.userData.wishAnchor=WISH_ANCHORS[(index+6)%6].clone();tag.root.position.copy(tag.root.userData.wishAnchor).add(new T.Vector3(0,-.44,0));tag.root.rotation.y=index*.63;archived.push(tag)});target.copy(WISH_ANCHORS[completed%6]).add(new T.Vector3(0,-.44,0))}
 function pose(step){pen.position.copy(penHome);pen.quaternion.copy(penQ);active.root.visible=step<2;active.root.position.copy(WISH_HOME);active.root.quaternion.copy(homeQ);active.select(design,step===0?0:1)}
 function write(t,reduced){const u=T.MathUtils.smoothstep(t,0,3.1),n=Math.floor(u*design.text.length);if(n!==lastReveal){active.select(design,u);lastReveal=n}if(!reduced){const p=active.cursor.clone();active.root.updateMatrix();p.applyMatrix4(active.root.matrix);pen.position.copy(p);pen.rotation.set(-.18,0,-.24)}return t>=3.1}
 function hang(t,reduced){const u=T.MathUtils.smoothstep(t,0,4.1);active.root.position.lerpVectors(WISH_HOME,target,reduced?(u===1?1:0):u);if(!reduced)active.root.position.y+=Math.sin(u*Math.PI)*.55;active.root.quaternion.copy(homeQ).slerp(new T.Quaternion(),reduced?(u===1?1:0):u);return t>=4.1}
 const offset=new T.Vector3();function sway(t,reduced){archived.forEach((tag,i)=>{tag.root.rotation.z=reduced?0:Math.sin(t*.0006+i*1.7)*.027;offset.set(0,.44,0).applyQuaternion(tag.root.quaternion);tag.root.position.copy(tag.root.userData.wishAnchor).sub(offset)})}
 pose(0);return{active,archived,pen,target,homeQ,select,restore,pose,write,hang,sway};
}
