import {SNOW_SCARVES} from './snow-friends.js?v=wool2';

function picture(friend,page){
 const wool=SNOW_SCARVES[friend.scarf].color;
 const hat={
  top:'<path fill="#243546" d="M-54 0h108v-10H36v-57h-72v57h-18z"/><path fill="'+wool+'" d="M-36 -24h72v14h-72z"/>',
  ears:'<path d="M-43 22a43 52 0 0 1 86 0" fill="none" stroke="#382f32" stroke-width="8"/><ellipse cx="-43" cy="24" rx="12" ry="19"/><ellipse cx="43" cy="24" rx="12" ry="19"/>',
  knit:'<path d="M-41 0Q-39 -52 0 -52T41 0Z"/><circle cy="-57" r="14" fill="ivory"/><rect x="-45" y="-11" width="90" height="18" rx="8" fill="#e9c482"/>'
 }[friend.hat];
 const x=[336,266,76][page],y=[335,208,160][page];
 return `<svg viewBox="0 0 420 410" role="img" aria-label="A snowfriend and a robin in a snowy pine grove">
 <defs>
 <linearGradient id="eve" x2="0" y2="1"><stop stop-color="${['#102843','#29416a','#724965'][page]}"/><stop offset=".82" stop-color="#efc79e"/></linearGradient>
 <radialGradient id="snow" cx=".32" cy=".25" r=".8"><stop stop-color="#fffbe6"/><stop offset=".6" stop-color="#e0eef0"/><stop offset="1" stop-color="#8eaac3"/></radialGradient>
 <g id="pine"><path d="M0 0l-34 62h14l-32 58h18l-35 66H69l-35-66h18L20 62h14z" fill="#153f48"/><path d="M0 0l-34 62 34-24 34 24zM-20 62l-32 58 52-29 52 29-32-58 12 29L0 72l-32 19z" fill="#adcbd6"/></g>
 </defs>
 <rect width="420" height="410" fill="url(#eve)"/><circle cx="325" cy="72" r="35" fill="#ffecbc"/>
 ${[18,77,148,285,359,410].map((a,i)=>'<use href="#pine" transform="translate('+a+' '+[90,144,200,177,133,65][i]+') scale('+[1.35,1,.7,.9,1.1,1.5][i]+')"/>').join('')}
 <path d="M0 301Q158 264 420 327V410H0Z" fill="#c2d9e7"/><path d="M0 370Q260 294 420 310V410H0Z" fill="#edf3ee"/>
 <ellipse cx="176" cy="363" rx="115" ry="14" fill="#91aabd"/>
 <g stroke="#573e32" stroke-width="7" fill="none" stroke-linecap="round"><path d="M162 241L99 194 76 159M99 194l-42-12M199 244l81-42 24-28M280 202l34 1"/></g>
 <g fill="url(#snow)"><ellipse cx="176" cy="307" rx="78" ry="63"/><circle cx="176" cy="225" r="56"/><circle cx="176" cy="136" r="44"/></g>
 <g fill="${wool}"><g transform="translate(176 111)">${hat}</g>
 <path d="M200 177q6 56 44 82l-24 16q-37-47-41-98z"/>
 <path d="M132 159Q177 182 218 158Q233 167 222 187Q179 207 129 184Q118 166 132 159"/>
 </g>
 <path d="M129 176Q175 197 224 179" stroke="#f5d499" stroke-width="4" fill="none"/>
 <g fill="#273240"><circle cx="171" cy="130" r="5"/><circle cx="203" cy="130" r="5"/>
 ${[211,235,259].map(v=>'<circle cx="178" cy="'+v+'" r="6"/>').join('')}
 ${[0,1,2,3,4].map(v=>'<circle cx="'+(174+v*7)+'" cy="'+(156-(v-2)**2)+'" r="2.5"/>').join('')}</g>
 <path d="M184 136L233 144L184 148Z" fill="#e17b28"/>
 <g transform="translate(${x} ${y})"><path fill="#493834" d="M9 -8l34-14-23 24z"/><ellipse cy="-13" rx="20" ry="16" fill="#764937"/><circle cx="-10" cy="-11" r="12" fill="#da552c"/><circle cx="-12" cy="-22" r="3"/><path d="M-19-19l-12 4 11 2z" fill="#edac41"/></g>
 ${Array.from({length:75},(_,i)=>'<circle fill="white" opacity=".65" cx="'+(i*167%420)+'" cy="'+(i*i*13%405)+'" r="'+(1+i%3*.6)+'"/>').join('')}
 </svg>`;
}

export function readMeadowStory(friend={hat:'top',scarf:'red',name:'The greeter'}){
 const name=friend.name||'Pip';
 const pages=[
  ['The smallest guest',name+' heard a sneeze from a footprint. A robin stood at the bottom, up to her knees in snow. “I’m looking for the tallest tree in the meadow,” she said.'],
  ['A better perch','“I’m due to sing the first carol, but the pines are full.” '+name+' held out a twig. “How about a very short tree with a very warm scarf?”'],
  ['The first carol','The robin hopped up to the highest twig and sang. One by one, the pines answered. By the last verse, every branch in the meadow was singing along.']
 ];
 const d=document.createElement('dialog');
 d.id='meadowStory';d.setAttribute('aria-label','Winter Friends');
 d.innerHTML=`<style>
 #meadowStory{width:min(880px,94vw);max-height:90vh;overflow:auto;padding:0;color:#283e40;background:#f8e9ca;border:9px solid #235049;border-radius:12px;font:20px/1.5 Georgia,serif}
 #meadowStory::backdrop{background:#081b29cf}
 #meadowStory article{display:grid;grid-template-columns:1fr 1fr}
 #meadowStory figure{margin:0;padding:18px;align-self:center}
 #meadowStory svg{display:block;border:2px solid #bd975a;border-radius:45% 45% 4px 4px}
 #meadowStory section{background:linear-gradient(90deg,#d6c5a5,transparent 8%);padding:30px;align-content:center;overflow-wrap:anywhere}
 #meadowStory p{color:#283e40;font:20px/1.45 Georgia,serif;margin:10px 0} #meadowStory h2{font: bold 30px Georgia;color:#873637;margin:12px 0}
 #meadowStory .bookButtons{display:flex;justify-content:space-between;gap:6px;padding:12px;background:#235049}
 #meadowStory button{font:17px Georgia;padding:9px 14px;border:1px solid #ddbd7e;color:#fff2cf;background:#20433f;border-radius:6px;cursor:pointer}
 #meadowStory button:disabled{opacity:.45}
 @media(max-width:660px){#meadowStory article{display:block}#meadowStory figure{max-width:210px;margin:auto;padding:8px}#meadowStory section{padding:12px 20px;background:none;font-size:17px}}
 </style><article><figure></figure><section aria-live="polite"><small></small><h2></h2><p></p></section></article><div class="bookButtons"><button>Back</button><button>Close</button><button>Next</button></div>`;
 let i=0;
 const [back,close,next]=d.querySelectorAll('button');
 function paint(){
  d.querySelector('figure').innerHTML=picture(friend,i);
  d.querySelector('small').textContent='WINTER FRIENDS   ·   '+(i+1)+' / 3';
  d.querySelector('h2').textContent=pages[i][0];
  d.querySelector('p').textContent=pages[i][1];
  back.disabled=i===0;next.textContent=i===2?'Finish':'Next';
 }
 back.onclick=()=>{if(i){i--;paint()}};
 close.onclick=()=>d.close();
 next.onclick=()=>{if(i===2)d.close();else{i++;paint()}};
 d.onkeydown=e=>{
  e.stopPropagation();
  if(e.key==='ArrowRight')next.click();
  if(e.key==='ArrowLeft')back.click();
 };
 d.onclose=()=>d.remove();
 document.exitPointerLock?.();document.body.append(d);paint();d.showModal();
}
