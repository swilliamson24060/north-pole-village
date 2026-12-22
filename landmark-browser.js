export function groupLandmarks(dialog){
 const grid=dialog.querySelector('.detail-choices');
 const sections=[
 ['Village Center','square postOffice lodge townHall market gazebo pond'],
 ['Workshop Quarter','workshop assembly woodStudio plush wrapping playground sleighHouse kitchen'],
 ['Reindeer & Woodland','stable paddock feedBarn careLodge farm decorBarn forester wishingTree'],
 ['Snow & Ice','igloo icePalace sculptureGarden grotto meadow hill observatory camp'],
 ['Gingerbread Neighborhood','bakery cafe sweets ornament candle music elves'],['Connecting passages','northBridge firWalk iceWalk sugarWalk']];
 const groups=new Map(),byDistrict=[];
 const search=document.createElement('input');search.type='search';search.placeholder='Find a place or activity';search.setAttribute('aria-label',search.placeholder);
 const empty=document.createElement('p');empty.textContent='No matches. Try a place like “stable” or an activity like “paint”.';empty.hidden=true;
 const list=document.createElement('div');list.className='districts';
 for(const [title,keys] of sections){
  const panel=document.createElement('details'),heading=document.createElement('summary');heading.textContent=title;panel.append(heading);list.append(panel);byDistrict.push(panel);
  for(const key of keys.split(' ')){const row=document.createElement('div');row.className='place-row';panel.append(row);groups.set(key,row)}
 }
 let current;
 for(const button of [...grid.querySelectorAll('[data-landmark]')]){
  const key=button.dataset.landmark;
  if(groups.has(key)){current=groups.get(key);current.prepend(button);continue}
  if(key==='comet')current=groups.get('paddock');
  let sub=current.querySelector('details');
  if(!sub){sub=document.createElement('details');const title=document.createElement('summary');title.textContent='Nearby activities and views';sub.append(title);current.append(sub)}
  sub.append(button)
 }
 grid.replaceWith(search,list,empty);
 const style=document.createElement('style');style.textContent=`
 #landmarks input[type=search]{width:100%;padding:12px 16px;margin:16px 0;border:1px solid #ad9771;border-radius:8px;background:#132435;color:#fff;font:inherit}
 #landmarks input::placeholder{color:#c9d2d6}
 .districts summary{cursor:pointer;padding:13px 5px;color:#efd299;font:22px Georgia;border-bottom:1px solid #ffffff30}
 .districts .place-row{margin:12px 0}.districts button{display:block;text-align:left;width:100%;padding:12px 16px;margin:5px 0}.districts button[hidden]{display:none}
 .districts strong,.districts span{display:block}.districts span{margin-top:5px;color:#ccdadf;font-size:14px}.place-row summary{font-family:inherit;font-size:15px;padding:7px 16px;border:0}.place-row details{margin-left:18px}
 `;document.head.append(style);
 search.oninput=()=>{const q=search.value.trim().toLowerCase();let count=0;
 for(const panel of byDistrict){let any=false;
 for(const row of panel.querySelectorAll('.place-row')){
 const all=!q||panel.firstChild.textContent.toLowerCase().includes(q)||row.firstChild.textContent.toLowerCase().includes(q);
 let match=all;
 for(const b of row.querySelectorAll('details button')){b.hidden=!all&&!(b.textContent+' '+b.dataset.landmark+' '+row.firstChild.firstChild.textContent).toLowerCase().includes(q);if(!b.hidden)match=true}
 row.hidden=!match;const sub=row.querySelector('details');if(sub)sub.open=!!q&&(!all||row.firstChild.dataset.landmark==="paddock");if(match)any=true
 }panel.hidden=!any;panel.open=!!q&&any;if(any)count++}
 empty.hidden=count!==0};
 dialog.addEventListener('close',()=>{search.value='';search.oninput()})
}
