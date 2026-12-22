// One reusable, self-contained illustration. No network or WebGL work on departure.
const chapters=[
 ['Village Center','#905975','The clock strikes over the square.','tower'],
 ['Workshop Quarter','#a4584a','A whistle sounds above the workshop roofs.','mill'],
 ['Reindeer & Woodland','#356f69','Lanterns glow between the firs.','forest'],
 ['Snow & Ice','#466cad','The northern lights dance over the ice.','ice'],
 ['Gingerbread Neighborhood','#a95268','Cinnamon drifts from the bakery windows.','sweets']
];
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
function landscape(){
 const trees=(n,y)=>repeat(n,i=>`<use href="#railFir" transform="translate(${i*67-103} ${y+i*17%16}) scale(${.42+i*37%60/100})"/>`);
 const windows=repeat(4,i=>`<rect x="${i*21+9}" y="7" width="14" height="16" rx="2"/>`);
 return `<svg viewBox="0 0 900 320" aria-hidden="true" focusable="false">
 <defs>
 <linearGradient id="railSky" x2="0" y2="1"><stop stop-color="#0a1932"/><stop offset=".52" stop-color="var(--horizon)"/><stop offset=".8" stop-color="#ffcf98"/></linearGradient>
 <linearGradient id="railAurora" x2="0" y2="1"><stop stop-color="#55d8cd" stop-opacity="0"/><stop offset="1" stop-color="#93ffca" stop-opacity=".53"/></linearGradient>
 <radialGradient id="railMoon"><stop stop-color="#fff6d4"/><stop offset=".28" stop-color="#ffebb7"/><stop offset=".3" stop-color="#ffe4aa" stop-opacity=".42"/><stop offset="1" stop-color="#ffe4aa" stop-opacity="0"/></radialGradient>
 <linearGradient id="railGlass" x2="0" y2="1"><stop stop-color="#fff4bd"/><stop offset="1" stop-color="#e78d43"/></linearGradient>
 <g id="railFir"><path fill="#123245" d="M0-117L-20-70H-12L-30-38H-19L-41 0H41L20-38H30L12-70H20Z"/><path fill="#bfdbe2" d="M0-117L-20-70L-3-80L10-76ZM-12-70L-30-38L-7-51L10-46ZM-19-38L-41 0L-6-20L12-12Z"/></g>
 <g id="railHouse"><path fill="#452d3a" d="M0 0V-48L32-81L64-48V0Z"/><path stroke="#e6f2f6" stroke-width="9" stroke-linejoin="round" d="M-7-43L32-82L71-43" fill="none"/><path fill="url(#railGlass)" d="M10-12V-37H26V-12ZM38-12V-37H54V-12Z"/><circle cx="32" cy="-52" r="6" fill="#ffe8a1"/></g>
 <g id="railWheel"><circle r="12" fill="#0d1e2c" stroke="#d6a365" stroke-width="2"/><circle r="4" fill="#c67d4d"/></g>
 <g id="railCar"><rect width="96" height="38" rx="4" fill="#9b3237"/><path d="M-3 1H99" stroke="#edf6f7" stroke-width="6"/><g fill="url(#railGlass)">${windows}</g><path d="M0 29H96M0 35H107" stroke="#f3bf70" stroke-width="2"/><use href="#railWheel" x="20" y="42"/><use href="#railWheel" x="76" y="42"/></g>
 </defs>
 <rect width="900" height="320" fill="url(#railSky)"/>
 <path data-scene="ice" fill="url(#railAurora)" d="M0 0H900V58Q740 8 555 59T260 60T0 89Z"/>
 <circle cx="682" cy="88" r="105" fill="url(#railMoon)"/>
 <g fill="#fff5d2">${repeat(80,i=>`<circle cx="${i*193%900}" cy="${i*i*17%143}" r="${.6+i%4*.3}"/>`)}</g>
 <path fill="#577293" d="M0 142L130 69L221 151L365 91L500 155L569 124L710 171L850 65L900 91V244H0Z"/>
 <path fill="#d5e5f2" d="M66 105L130 69L176 111L124 88L112 101L113 90ZM770 126L850 65L900 91L853 82L821 108L827 92Z"/>
 <path fill="#8caec6" d="M0 132Q140 222 400 148T900 157V244H0Z"/>
 <g class="rail-far">${trees(18,208)}
 <g data-scene="tower"><path fill="#26384d" d="M418 201V90L440 32L462 90V201Z"/><circle cx="440" cy="106" r="16" fill="#ffda8f"/><path stroke="#522d37" stroke-width="3" d="M440 94V106L449 111"/></g>
 <g data-scene="mill" fill="#642f38"><path d="M337 182L342 63H360L365 182ZM406 168L411 89H427L432 168Z"/><path d="M334 63H367M403 89H433" stroke="#dee9ee" stroke-width="8"/></g>
 <g data-scene="ice" fill="#bbeefe" stroke="#f0ffff" stroke-width="2">${repeat(5,i=>`<path transform="translate(${350+i*42} 194)" d="M0 0V-76L20 -${166-Math.abs(2-i)*31}L40-76V0Z M20-83V0"/>`)}</g>
 <g data-scene="sweets">${[360,490].map(x=>`<g transform="translate(${x} 76)"><path d="M0 100V0A23 23 0 1 1 46 0" fill="none" stroke="#fff5d9" stroke-width="14"/><path d="M0 100V0A23 23 0 1 1 46 0" fill="none" stroke-width="14" stroke="#bf3747" stroke-dasharray="10 11"/></g>`).join('')}</g>
 <g data-scene="forest">${[355,422,490].map(x=>`<use href="#railFir" transform="translate(${x} 199) scale(1.4)"/>`).join('')}</g>
 ${[165,246,312,523,598,702].map((x,i)=>`<use href="#railHouse" transform="translate(${x} 210) scale(${.75+i%3*.15})"/>`).join('')}
 </g>
 <path fill="#eaf3fa" d="M0 194Q220 177 470 201T900 186V320H0Z"/>
 <path stroke="#273545" stroke-width="7" d="M0 263H900"/>
 <g class="rail-train"><g transform="translate(235 206)">
 ${repeat(3,i=>`<use href="#railCar" x="${i*106}"/>`)}
 <path fill="#122c38" stroke="#e8b675" stroke-width="2" d="M318 36V-9H360V8H407V-9H403V-17H425V-9H421V8H433V36Z"/>
 <path fill="#ffdf94" d="M326-2H350V17H326Z"/><path stroke="#f0f7fc" stroke-width="5" d="M313-10H365"/>
 <path fill="#b53435" d="M317 31H436L450 50H432V37H317Z"/>
 ${[336,364,392,420].map(x=>`<use href="#railWheel" x="${x}" y="42"/>`).join('')}
 <path stroke="#d1ae7e" stroke-width="4" d="M336 42H392"/>
 <circle cx="435" cy="15" r="7" fill="#fff3ac"/>
 <path fill="#fff1b6" opacity=".48" d="M436 15L554-5V44Z"/>
 <g fill="#f4f9fd" opacity=".74">${repeat(10,i=>`<circle cx="${410-i*17}" cy="${-27-13*Math.sqrt(i)}" r="${7+i*1.5}"/>`)}</g>
 </g></g>
 <path fill="#18394a" d="M0 249Q450 335 900 250V320H0Z"/>
 <g class="rail-near">${trees(5,329)}<g transform="translate(886)">${trees(5,329)}</g></g>
 <g fill="white" class="rail-flakes">${repeat(90,i=>`<circle cx="${i*139%900}" cy="${i*61%420-100}" r="${1+i%3*.6}"/>`)}</g></svg>`;
}

export function storyTravel(dialog){
 const note=document.createElement('section');
 note.className='travel-note';note.hidden=true;
 note.innerHTML=`<div class="rail-page"><div class="rail-story"><small></small>${landscape()}<p></p></div>
 <div role="status"><span>Travelling to</span><h2></h2></div>
 <button type="button">Skip scene</button></div>`;
 const menu=[...dialog.children],skip=note.querySelector('button');
 dialog.prepend(note);
 function dismiss(){
  note.classList.add('rail-skipped');
  note.querySelector('span').textContent='Preparing';
  skip.hidden=true;
  note.tabIndex=-1;note.focus({preventScroll:true});
 }
 skip.onclick=dismiss;
 note.addEventListener('keydown',e=>{
  if(e.key===' '||e.key==='Enter'){
   e.preventDefault();
   if(!e.repeat&&!skip.hidden)dismiss();
  }
 });
 return {
  show(id,title){
   const choice=[...dialog.querySelectorAll('[data-landmark]')].find(b=>b.dataset.landmark===id);
   const district=choice?.closest('.districts > details')?.firstElementChild.textContent;
   const chapter=chapters.find(c=>c[0]===district)||
    chapters[({northBridge:1,firWalk:2,iceWalk:3,sugarWalk:4})[id]??(id==='reset'?0:1)];
   const [label,color,line,scene]=chapter;
   note.querySelector('small').textContent=label;
   note.querySelector('p').textContent=line;
   note.querySelector('h2').textContent=title;
   note.querySelector('span').textContent='Travelling to';
   note.style.setProperty('--horizon',color);
   for(const g of note.querySelectorAll('[data-scene]'))g.style.display=g.dataset.scene===scene?'':'none';
   for(const el of menu)el.inert=true;
   note.classList.remove('rail-skipped');
   skip.hidden=false;note.hidden=false;
   skip.focus({preventScroll:true});
  },
  hide(){
   if(note.hidden)return;
   note.hidden=true;
   for(const el of menu)el.inert=false;
  }
 };
}
