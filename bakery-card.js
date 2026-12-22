const recipes=[
 {name:'Cranberry Snow',icing:'#fff1d1',center:'#ad243a',pearl:'#fff5db',note:'Vanilla icing, cranberries and sugar pearls'},
 {name:'Peppermint Frost',icing:'#96e0c3',center:'#bc1734',pearl:'#fff5db',note:'Mint icing, red candy and white nonpareils'},
 {name:'Spiced Orange',icing:'#ffbf60',center:'#54271c',pearl:'#783922',note:'Orange glaze, dark chocolate and cocoa drops'}
];

// Project the same star edges, icing splines and sugar beads as the 3D tray.
function sample(canvas,points,paths,recipe,grain){
 const q=canvas.getContext('2d');
 canvas.width=600;canvas.height=340;
 for(const [i,x] of [112,300,488].entries()){
  q.save();q.translate(x,i===1?117:218);q.scale(940,940);
  q.beginPath();for(const p of points)q.lineTo(p.x,-p.y);q.closePath();
  q.shadowColor='#4e210d80';q.shadowBlur=12;q.shadowOffsetY=10;
  q.lineJoin='round';q.lineWidth=.009;q.strokeStyle='#7e341b';q.stroke();
  q.fillStyle='#bd642c';q.fill();q.shadowBlur=0;q.shadowOffsetY=0;
  q.save();q.clip();
  if(grain?.width){q.globalAlpha=.36;q.drawImage(grain,-.11,-.11,.22,.22);q.globalAlpha=1}
  for(let j=0;j<1350;j++){
   q.fillStyle=j%2?'#61240d55':'#ffda9955';
   q.fillRect(.108*Math.sin(j*31.1),.108*Math.cos(j*17.4),.002,.002);
  }
  q.restore();
  q.beginPath();for(const p of paths[i].getPoints(160))q.lineTo(p.x,p.z);
  q.shadowColor='#492017aa';q.shadowOffsetY=3;q.lineWidth=.0072;q.strokeStyle=recipe.icing;q.stroke();
  function bead(x,y,r,color){
   q.fillStyle=color;q.beginPath();q.arc(x,y,r,0,Math.PI*2);q.fill();
   q.fillStyle='#ffffff99';q.beginPath();q.arc(x-r*.3,y-r*.4,r*.25,0,Math.PI*2);q.fill();
  }
  bead(0,0,.012,recipe.center);
  for(let k=0;k<10;k+=2){
   const s=i===1?.80:.49;
   bead(points[k].x*s,-points[k].y*s,.004,recipe.pearl);
  }
  q.restore();
 }
}

export function chooseBatch(points,paths,grain,select){
 const card=document.createElement('dialog');
 card.id='batchCard';card.setAttribute('aria-label','Crumb & Clove recipe book');
 card.innerHTML=`<style>
 #batchCard{box-sizing:border-box;width:min(850px,94vw);max-height:90vh;overflow:auto;border:6px double #b79153;border-radius:15px;padding:22px;background:#fff1d4;color:#39281d;text-align:center;font:18px/1.4 Georgia,serif}
 #batchCard::backdrop{background:#201009ac}
 #batchCard h2{font: bold 32px Georgia;color:#79293a;margin:6px auto 16px}
 #batchCard .choices{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
 #batchCard button{font:16px/1.35 Georgia,serif;cursor:pointer;padding:12px;border-radius:10px;background:#fae5bd;color:#402718;border:1px solid #b99056}
 #batchCard .choices button{display:flex;flex-direction:column;align-items:center;gap:8px}
 #batchCard button:hover,#batchCard button:focus-visible{outline:3px solid #26564a;background:#fff7e8}
 #batchCard canvas{display:block;position:static;width:100%;height:auto;max-width:235px}
 #batchCard strong{font:bold 21px Georgia;color:#773341}
 #batchCard .cancel{margin-top:18px;color:#ffefd1;background:#255347;padding:9px 24px}
 @media(max-width:650px){#batchCard .choices{grid-template-columns:1fr}#batchCard canvas{max-width:140px}#batchCard{padding:12px}}
 </style>CRUMB &amp; CLOVE<h2>Choose your gingerbread stars</h2><div class="choices"></div><button class="cancel">Cancel</button>`;
 recipes.forEach((recipe,i)=>{
  const button=document.createElement('button');
  button.innerHTML='<canvas aria-hidden="true"></canvas><strong>'+recipe.name+'</strong><span>'+recipe.note+'</span>';
  sample(button.querySelector('canvas'),points,paths,recipe,grain);
  button.onclick=()=>{card.close();select(recipe)};
  card.querySelector('.choices').append(button);
 });
 card.querySelector('.cancel').onclick=()=>card.close();
 card.onclose=()=>card.remove();
 card.onkeydown=e=>e.stopPropagation();
 document.exitPointerLock?.();document.body.append(card);card.showModal();
}
