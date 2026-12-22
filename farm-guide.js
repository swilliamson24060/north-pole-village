import * as T from './vendor/three.module.js';
import {mergeGeometries} from './vendor/addons/utils/BufferGeometryUtils.js';

const profiles={
 balsam:['Balsam fir','Soft, flat needles','Layered green boughs','#28553c'],
 spruce:['Blue spruce','Short, stiff needles','Silver-blue crown','#365c70'],
 pine:['Scots pine','Long needles in pairs','Open, uneven branches','#58612e']
};
function paper(w,h){
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8;
 return {ctx:canvas.getContext('2d'),texture};
}
function background(g,w,h){
 g.fillStyle='#f4e6c4';g.fillRect(0,0,w,h);
 g.strokeStyle='#805535';g.lineWidth=4;g.strokeRect(10,10,w-20,h-20);
 g.lineWidth=1;g.strokeRect(17,17,w-34,h-34);
 let seed=22;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 g.fillStyle='#7d43181c';
 for(let i=0;i<w*h/42;i++)g.fillRect(rnd()*w,rnd()*h,2,1);
}
// Pen and wash studies. Dense radial spruce, flattened fir and paired pine needles.
function sprig(g,key,x,y,scale){
 g.save();g.translate(x,y);g.scale(scale,scale);g.rotate(.31);
 const pine=key==='pine',fir=key==='balsam';
 function stroke(x,y,u,v,w,color){
  g.strokeStyle=color;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();
 }
 g.lineCap='round';
 function stem(length,angle){
  g.save();g.rotate(angle);
  stroke(0,0,0,-length,6,'#70452c');
  for(let i=0;i<38;i++){
   const t=i/38,py=-length*((pine?.55:.16)+t*(pine?.45:.84));
   for(const side of [-1,1]){
    const a=side*(.20+(fir?1.02:pine?.55:.96)*(1-t**3)+.11*Math.sin(i*17.2+side*3.8));
    const size=(pine?82:fir?42:32)*(1+.14*Math.sin(i*22.42+side*1.41))*(1-.26*t);
    for(let n=0;n<(pine?2:1);n++){
     const b=a+n*.067,dx=size*Math.sin(b),dy=py-size*Math.cos(b);
     stroke(0,py,dx,dy,pine?1.65:fir?4:2.6,i%3===1?profiles[key][3]:fir?'#648258':pine?'#89914b':'#699292');
     if(!fir&&!pine&&i%2)stroke(0,py,dx*.39,dy-4,2,'#507a79');
    }
   }
  }
  g.restore();
 }
 for(const side of [-1,1]){g.save();g.translate(0,-51);stem(98,side*.77);g.restore()}
 stem(194,0);g.restore();
}
export function farmGuide(root,plan,wood,brass,sprays){
 const key='north-pole-farm-sprigs-v1',ids=Object.keys(profiles),found=new Set();
 try{const saved=JSON.parse(localStorage.getItem(key));for(const id of ids)if(Array.isArray(saved)&&saved.includes(id))found.add(id)}catch{}
 const page=paper(1536,768),tags=paper(2048,792);
 // Double-sided botanical badges on the entrance beam, visible on the way out.
 const badges=[],oak=[],rings=[],lamps=[];
 ids.forEach((id,i)=>{
  const x=(i-1)*1.38,y=i===1?4.29:4.08,z=15.1,r=.435;
  const art=paper(512,512),q=art.ctx;
  background(q,512,512);
  q.strokeStyle=profiles[id][3];q.lineWidth=9;q.beginPath();q.arc(256,256,237,0,Math.PI*2);q.stroke();
  sprig(q,id,220,311,id==='pine'?1.02:1.17);
  q.fillStyle=profiles[id][3];q.font='bold 53px Georgia';q.textAlign='center';q.fillText(profiles[id][0],256,386,346);
  const enamel=new T.MeshStandardMaterial({map:art.texture,emissiveMap:art.texture,emissive:0xffedc1,roughness:.61});
  const gold=new T.MeshStandardMaterial({color:0xc59552,emissive:0xffb636,metalness:.4,roughness:.4});
  badges.push({id,enamel,gold});
  oak.push(new T.CylinderGeometry(r,r,.14,48).rotateX(Math.PI/2).translate(x,y,z));
  oak.push(new T.BoxGeometry(.15,y-3.58,.12).translate(x,(y+3.58)/2,z));
  const faces=[],studs=[];
  for(const side of [-1,1]){
   faces.push(new T.CircleGeometry(.39,48).rotateY(side<0?Math.PI:0).translate(x,y,z+side*.072));
   rings.push(new T.TorusGeometry(.404,.024,8,48).translate(x,y,z+side*.073));
   for(let k=0;k<16;k++){
    const a=k*Math.PI/8;
    studs.push(new T.SphereGeometry(.022,8,6).translate(x+.404*Math.sin(a),y+.404*Math.cos(a),z+side*.099));
   }
  }
  add(mergeGeometries(faces),enamel);add(mergeGeometries(studs),gold);
 });
 add(mergeGeometries(oak),wood);add(mergeGeometries(rings),brass);
 // Fir sprays follow the rising crest without covering the lettering.
 const leaves=new T.InstancedMesh(new T.PlaneGeometry(.47,.32),sprays,96);
 const pose=new T.Object3D();
 for(let j=0;j<96;j++){
  const x=(j%48-23.5)*.105,side=j<48?1:-1;
  const y=3.64+.22*Math.cos(x*.64)**4;
  pose.position.set(x,y,15.1+side*.034);pose.rotation.set(.14*Math.sin(j),0,.45*Math.cos(j*3));
  pose.updateMatrix();leaves.setMatrixAt(j,pose.matrix);
  if(j%4===0)lamps.push(new T.SphereGeometry(.028,10,7).translate(x,y-.013,15.1+side*.118));
 }
 root.add(leaves);
 const glow=new T.MeshStandardMaterial({color:0xc44637,emissive:0xff9c31});
 add(mergeGeometries(lamps),glow);
 function draw(){
  for(const b of badges){
   b.enamel.emissiveIntensity=found.has(b.id)?.97:.19;
   b.gold.emissiveIntensity=found.has(b.id)?3:0;
  }
  glow.emissiveIntensity=found.size===3?2.6:.03;
  const g=page.ctx;background(g,1536,768);
  g.textAlign='center';g.fillStyle='#843e33';g.font='bold 32px Georgia';g.fillText('F R O S T   &   F I R     ✦     F I E L D   N O T E S',768,76);
  g.fillStyle='#23463d';g.font='bold 61px Georgia';g.fillText('Evergreens of the North Pole',768,151);
  ids.forEach((id,i)=>{
   const [title,line,detail,color]=profiles[id],x=288+i*480;
   if(i){g.fillStyle='#b89e73';g.fillRect(x-240,192,2,456)}
   sprig(g,id,x-30,426,.93);
   g.fillStyle=color;g.font='bold 46px Georgia';g.fillText(title,x,485);
   g.font='34px Georgia';g.fillText(line,x,532);g.fillText(detail,x,573);
   g.fillStyle=found.has(id)?'#376149':'#dcc59b';g.fillRect(x-124,598,248,52);
   g.fillStyle=found.has(id)?'#fff2d0':'#60472e';g.font='bold 28px Georgia';g.fillText(found.has(id)?'✓  FOUND':'FIND A TAG',x,633);
  });
  g.fillStyle='#843e33';g.font='italic 34px Georgia';
  g.fillText(found.size===3?'All three found · A winter naturalist in the making!':'Read a tag for each species in the snowy rows · '+found.size+' of 3',768,716);
  page.texture.needsUpdate=true;
 }
 draw();
 const faces=[],frames=[],studs=[];
 // Turn the framed page onto the east wall, clear of the tool rail and tea shelf.
 const mount=new T.Matrix4().makeRotationY(-Math.PI/2);
 mount.setPosition(10.15+4.24,-.18,6.87-5.88);
 const frame=(x,y,z,w,h,d)=>frames.push(new T.BoxGeometry(w,h,d).translate(x,y,z));
 frame(5.88,2.19,4.29,2.88,1.42,.1);
 for(const side of [-1,1]){
  frame(5.88,2.19+side*.70,4.345,2.96,.065,.055);
  frame(5.88+side*1.414,2.19,4.345,.063,1.38,.055);
  for(const v of [-1,1])studs.push(new T.SphereGeometry(.018,8,6).translate(5.88+side*1.41,2.19+v*.69,4.377));
 }
 for(const geo of [...frames,...studs])geo.applyMatrix4(mount);
 plan.forEach(({x,z,height,species},i)=>{
  const col=i%4,row=Math.floor(i/4),g=tags.ctx;
  g.save();g.translate(col*512,row*264);background(g,512,264);
  sprig(g,species,91,222,.66);
  g.fillStyle=profiles[species][3];g.textAlign='center';g.font='bold 45px Georgia';g.fillText(profiles[species][0],332,106,291);
  g.fillStyle='#843e33';g.font='bold 29px Georgia';g.fillText('Nº '+String(i+1).padStart(2,'0')+'   •   '+height.toFixed(1)+' m',332,170);
  g.font='italic 24px Georgia';g.fillText('Frost & Fir',332,214);g.restore();
  const geo=new T.PlaneGeometry(.578,.298).translate(x+.90,1.02,z+1.304);
  const uv=geo.attributes.uv;
  for(let j=0;j<uv.count;j++)uv.setXY(j,(col+uv.getX(j))/4,(2-row+uv.getY(j))/3);
  faces.push(geo);frame(x+.90,1.02,z+1.288,.624,.345,.028);
  for(const side of [-1,1])studs.push(new T.SphereGeometry(.009,8,5).translate(x+.90+side*.293,1.02,z+1.305));
 });
 function add(geo,mat){
  const m=new T.Mesh(geo,mat);m.receiveShadow=true;root.add(m);
 }
 const print=t=>new T.MeshStandardMaterial({map:t,roughness:.92,emissive:0x2b2116,emissiveMap:t});
 add(new T.PlaneGeometry(2.72,1.32).translate(5.88,2.19,4.344).applyMatrix4(mount),print(page.texture));
 add(mergeGeometries(faces),print(tags.texture));
 add(mergeGeometries(frames),wood);add(mergeGeometries(studs),brass);
 return {
  read(t){
   const id=t.species,[name,detail]=profiles[id],fresh=!found.has(id);
   if(fresh){
    found.add(id);draw();
    try{localStorage.setItem(key,JSON.stringify([...found]))}catch{}
   }
   return name+' · '+t.height.toFixed(1)+' m · '+detail+' · '+(fresh&&found.size===3?'All three found! The entrance garland is glowing.':found.size+' of 3 species found');
  },
  summary:()=>found.size===3?'All three evergreens found!':'Still to find · '+ids.filter(id=>!found.has(id)).map(id=>profiles[id][0]).join(', ')
 };
}
