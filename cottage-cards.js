import * as T from './vendor/three.module.js';
import {canvasArt} from './lodge-art.js?v=elves';

export function cottageCards(root, homes, colors, restart){
 const letters=[
  ['That golden thread arrived just in time.','I stitched a little sun inside each mitten','so even the darkest mornings feel warm.','Pip, the tailor'],
  ['We opened your music box at rehearsal.','Even the shyest voice in our choir','joined in on the second verse.','The Starling singers'],
  ['We saved the last spoonful of berry jam','for the thumbprint biscuits. There’s one','on the cooling rack with your name on it.','Juniper at Holly House']
 ];
 const dialog=document.createElement('dialog');
 dialog.style.cssText='width:min(92vw,630px);max-height:90vh;padding:16px;border:2px solid #d5ae66;border-radius:14px;background:#163735;text-align:center';
 dialog.onkeydown=e=>e.stopPropagation();
 document.body.append(dialog);
 const cards=homes.map((name,i)=>{
  const art=canvasArt(960,640,q=>{
   const ink='#'+colors[i].color.getHexString();
   const paper=q.createLinearGradient(0,0,450,640);
   paper.addColorStop(0,'#fff8df');paper.addColorStop(1,'#f3dfb8');
   q.fillStyle=paper;q.fillRect(0,0,960,640);
   q.lineWidth=7;q.strokeStyle=ink;q.strokeRect(18,18,924,604);
   q.strokeStyle='#bf9043';q.lineWidth=2;q.strokeRect(31,31,898,578);
   q.textAlign='center';q.fillStyle=ink;
   q.font='bold 52px Georgia';q.fillText(name,480,220);
   q.font='38px Georgia';letters[i].slice(0,3).forEach((s,j)=>q.fillText(s,480,313+j*55,840));
   q.font='italic 44px Georgia';q.fillText(letters[i][3],480,541);
   q.translate(480,106);
   for(const side of [-1,1]){
    q.save();q.scale(side,1);q.strokeStyle='#43624b';q.lineWidth=4;
    q.beginPath();q.moveTo(95,0);q.quadraticCurveTo(212,28,316,-16);q.stroke();
    for(let j=0;j<12;j++){
     const x=110+j*17,y=8-.0013*(x-180)**2;
     for(const d of [-1,1]){
      q.fillStyle=j%2?'#406b51':'#214e40';q.beginPath();q.ellipse(x+12,y+d*10,21,6,d*.65,0,7);q.fill();
     }
     if(j%4===0){q.fillStyle='#aa3034';q.beginPath();q.arc(x,y,8,0,7);q.fill()}
    }q.restore();
   }
   if(i===0){
    q.fillStyle='#79452c';for(const y of [-50,34])q.fillRect(-53,y,106,16);
    for(let j=0;j<21;j++){q.fillStyle=['#db9c32','#ffdc73','#bd7629'][j%3];q.fillRect(-39,-34+j*3.25,78,3.5)}
   }else if(i===1){
    q.fillStyle=ink;q.font='bold 112px Georgia';q.fillText('♫',0,37);
   }else{
    q.fillStyle='#a02c3b';q.beginPath();q.roundRect(-44,-36,88,85,15);q.fill();
    q.fillStyle='#cf963e';q.fillRect(-46,-49,92,18);
    q.fillStyle='#fff0cd';q.fillRect(-37,-14,74,42);q.fillStyle='#a02c3b';q.font='34px Georgia';q.fillText('♥',0,19);
   }
  });
  const face=new T.Mesh(new T.PlaneGeometry(.60,.40),new T.MeshStandardMaterial({map:art.texture,side:T.DoubleSide}));
  face.position.set(-3.58+i*.74,1.24,6.06);face.rotation.x=-Math.acos(.95);
  const back=new T.Mesh(face.geometry,new T.MeshStandardMaterial({color:'#efdab1',side:T.DoubleSide}));
  back.position.set(face.position.x,1.24,6.06-Math.sqrt(1-.95**2)*.4);back.rotation.x=-face.rotation.x;
  root.add(face,back);
  return {face,back,image:art.texture.image};
 });
 function open(count){
  document.exitPointerLock?.();dialog.replaceChildren();
  const image=document.createElement('img');image.style.cssText='width:100%;display:block;margin-bottom:12px';dialog.append(image);
  function show(i){image.src=cards[i].image.toDataURL();image.alt=[homes[i],...letters[i]].join(' ')}
  function button(label,fn){
   const b=document.createElement('button');b.textContent=label;b.style.cssText='margin:4px;padding:9px;color:#183532;background:#fff1cf;border-radius:7px;font:16px Georgia';b.onclick=fn;dialog.append(b);
  }
  for(let i=0;i<count;i++)button(homes[i],()=>show(i));
  if(count===3)button('Start another round',()=>{dialog.close();restart()});
  button('Back to the courtyard',()=>dialog.close());show(count-1);dialog.showModal();
 }
 return {open,sync(count){cards.forEach(({face,back},i)=>face.visible=back.visible=i<count)}};
}
