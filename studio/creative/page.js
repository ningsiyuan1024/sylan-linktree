'use strict';
const player=pick('.player'),video=pick('.player video'),launch=pick('#play');
launch.onclick=()=>{player.showModal();video.currentTime=0;video.play().catch(()=>{video.controls=true})};
pick('[data-close]').onclick=()=>player.close();
player.onclose=()=>{video.pause();launch.focus({preventScroll:true})};
player.addEventListener('click',e=>{if(e.target===player){const b=player.getBoundingClientRect();if(e.clientX<b.left||e.clientY<b.top||e.clientY>b.bottom||e.clientX>b.right)player.close()}});
const toggle=pick('#switch'),filters=pick('#filters'),more=pick('#more'),cards=allNodes('#list a');
let kind='全部',expanded=false;
function update(keep=false){
 const cutoff=4;
 const focus=cards.findIndex(a=>a.contains(document.activeElement));
 cards.forEach((a,j)=>{
  a.hidden=kind==='全部'?(!expanded&&j>=cutoff):a.dataset.kind!==kind;
  a.style.viewTransitionName='layout-'+j;
 });
 more.hidden=kind!=='全部';more.textContent=expanded?'收起模板':'展开全部 10 套模板';more.setAttribute('aria-expanded',String(expanded));
 toggle.querySelector('span').textContent=kind==='全部'?'筛选':kind;
 if(keep && focus>=cutoff && cards[focus].hidden)more.focus()
}
toggle.onclick=()=>{filters.hidden=!filters.hidden;toggle.setAttribute('aria-expanded',String(!filters.hidden))};
filters.addEventListener('click',e=>{
 const chip=e.target.closest('button');if(!chip)return;kind=chip.dataset.filter;
 filters.querySelectorAll('.chip').forEach(b=>b.setAttribute('aria-pressed',String(chip===b)));
 transition(()=>update());
});
more.onclick=()=>{
 expanded=!expanded;update(true);
 if(!expanded)pick('#layouts').scrollIntoView({block:'start'});
 else{cards[4].scrollIntoView({block:'nearest'});cards[4].focus({preventScroll:true})}
};
update();
const input=pick('#q'),output=pick('#hits'),first=Array.from(output.children);
let terms,seq=0;
async function getMatches(){
 const id=++seq;const value=input.value.trim().toLowerCase();if(!value){output.replaceChildren(...first);return}
 try{
  terms??=fetch('vibe/entries.json').then(r=>{if(!r.ok)throw new Error();return r.json()});
  const list=await terms;if(id!==seq)return;
  const rank=t=>t.cn.includes(value)||t.en?.toLowerCase().includes(value)?0:t.alias?.includes(value)?1:2;
  const matches=list.filter(t=>[t.cn,t.en,t.alias,t.note,t.def,t.id].join(' ').toLowerCase().includes(value)).sort((a,b)=>rank(a)-rank(b)).slice(0,6);
  output.replaceChildren(...matches.map(t=>{
   const link=document.createElement('a'),caption=document.createElement('small');link.href='vibe/index.html#'+encodeURIComponent(t.id);link.append(t.cn);caption.lang='en';caption.textContent=t.en;link.append(caption);return link
  }));
  if(!matches.length){const p=document.createElement('p');p.textContent='没找到这个说法。试试「纸张」「光线」或「滚动」。';output.append(p)}
 }catch(e){terms=null;if(id===seq)say('词典暂时无法读取，请重试。')}
}
input.oninput=()=>getMatches();input.onkeydown=async e=>{
 if(e.isComposing||e.key!=='Enter')return;e.preventDefault();await getMatches();if(input.value.trim())output.querySelector('a')?.click()
};
window.addEventListener('pageshow',()=>{if(input.value)getMatches()});

