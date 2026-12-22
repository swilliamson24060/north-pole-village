import * as T from './vendor/three.module.js';

const ribbons=['#8f3d4b','#22634f','#365987'];
function draw(canvas,to,from,color){
 const q=canvas.getContext('2d');
 q.clearRect(0,0,960,480);
 const paper=q.createLinearGradient(0,0,960,480);
 paper.addColorStop(0,'#fffbde');paper.addColorStop(1,'#ebd19c');
 q.fillStyle=paper;q.fillRect(0,0,960,480);
 q.strokeStyle=color;q.lineWidth=11;q.strokeRect(17,17,926,446);
 q.strokeStyle='#b28238';q.lineWidth=4;q.strokeRect(34,34,892,412);
 q.textAlign='center';q.fillStyle=color;q.font='bold 42px Georgia';
 q.fillText('TWIST  &  TWINE',475,105);
 q.fillStyle='#263f36';q.font='italic bold 98px Georgia';
 q.fillText('For '+(to.trim()||'a dear friend'),510,255,710);
 q.font='italic 62px Georgia';q.fillText(from.trim()?'From '+from.trim():'With love',510,366,700);
 for(const [x,y] of [[115,91],[747,91]]){
  q.save();q.translate(x,y);q.fillStyle='#245844';
  for(const s of [-1,1]){
   q.beginPath();q.ellipse(s*29,-8,33,13,s*-.42,0,Math.PI*2);q.fill();
  }
  q.fillStyle='#ac3043';
  for(const [u,v] of [[0,-8],[-10,11],[12,11]]){
   q.beginPath();q.arc(u,v,12,0,Math.PI*2);q.fill();
  }
  q.restore();
 }
 q.beginPath();q.arc(88,238,23,0,Math.PI*2);q.fillStyle='#5f392b';q.fill();q.lineWidth=10;q.stroke();
}

export function giftTag(bow,satin,metal){
 const tag=new T.Group();tag.rotation.y=Math.PI;tag.position.set(-.272,.004,-.153);bow.add(tag);
 const canvas=document.createElement('canvas');canvas.width=960;canvas.height=480;
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const sheet=new T.Mesh(new T.BoxGeometry(.326,.005,.163),new T.MeshStandardMaterial({color:'#ca9a62'}));
 const print=new T.Mesh(new T.PlaneGeometry(.326,.163),new T.MeshStandardMaterial({map,roughness:.85}));
 print.rotation.x=-Math.PI/2;print.position.y=.003;
 const eye=new T.Mesh(new T.TorusGeometry(.008,.0017,8,24),metal);
 eye.rotation.x=Math.PI/2;eye.position.set(-.133,.004,0);
 const cord=new T.CatmullRomCurve3([[-.133,.004,0],[-.14,.014,-.02],[-.18,.013,-.058],[-.232,.014,-.09],[-.272,.021,-.153]].map(v=>new T.Vector3(...v)));
 tag.add(sheet,print,eye,new T.Mesh(new T.TubeGeometry(cord,32,.0014,6,false),metal));
 let to='',from='',color=ribbons[0];
 function reset(){
  to=from='';tag.visible=false;color=ribbons[0];
  satin.color.set(color);satin.sheenColor.set('#c48a94');
 }
 reset();
 function edit(){
  const d=document.createElement('dialog');
  d.id='parcelTag';d.setAttribute('aria-label','Personalize your peppermint gift');
  d.innerHTML=`<style>
  #parcelTag{width:min(520px,93vw);max-height:92vh;box-sizing:border-box;overflow:auto;background:#163f39;color:#fff2d2;border:4px double #d9b472;border-radius:14px;padding:20px;font:18px/1.45 Georgia,serif}
  #parcelTag canvas{display:block;position:static;width:100%;height:auto;margin-bottom:15px}
  #parcelTag label{display:block;font:17px Georgia;color:#fff2d2}
  #parcelTag input[type=text],#parcelTag button{box-sizing:border-box;font:17px Georgia;color:#38251d;background:#fff3d8;border-radius:6px;border:1px solid #ddb977;padding:10px}
  #parcelTag input[type=text]{display:block;width:100%;margin:5px 0 12px}
  #parcelTag fieldset{display:flex;flex-wrap:wrap;gap:12px;border:1px solid #bb9d68;padding:10px;margin:0 0 15px}
  #parcelTag button{cursor:pointer}#parcelTag button[type=submit]{background:#f4cd85;float:right}
  </style><form><canvas width="960" height="480" aria-label="Gift tag preview"></canvas>
  <label>For<input type="text" name="recipient" maxlength="22" placeholder="A dear friend" autocomplete="off"></label>
  <label>From<input type="text" name="sender" maxlength="22" placeholder="With love" autocomplete="off"></label>
  <fieldset><legend>Satin ribbon</legend>${['Cranberry','Spruce','Midnight'].map((s,i)=>'<label><input type="radio" name="ribbon" value="'+ribbons[i]+'" style="accent-color:'+ribbons[i]+'"> '+s+'</label>').join('')}</fieldset>
  <button type="button">Cancel</button><button type="submit">Tie the tag</button></form>`;
  const form=d.querySelector('form'),f=form.elements;
  f.recipient.value=to;f.sender.value=from;f.ribbon.value=color;
  const preview=d.querySelector('canvas');
  form.oninput=()=>draw(preview,f.recipient.value,f.sender.value,f.ribbon.value);
  form.oninput();
  form.onsubmit=e=>{
   e.preventDefault();
   to=f.recipient.value;from=f.sender.value;color=f.ribbon.value;
   draw(canvas,to,from,color);map.needsUpdate=true;
   satin.color.set(color);satin.sheenColor.set(color).lerp(new T.Color('#fff6dd'),.26);
   tag.visible=true;d.close();
  };
  d.onkeydown=e=>e.stopPropagation();
  d.querySelector('button').onclick=()=>d.close();
  d.onclose=()=>d.remove();
  document.exitPointerLock?.();document.body.append(d);d.showModal();
 }
 return {edit,reset,get attached(){return tag.visible}};
}
