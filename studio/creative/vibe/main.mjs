import {kits,studio} from './studio.mjs?v=3'
import {icon as i,sym} from './icons.mjs'
const $=s=>document.querySelector(s),main=$('main'),side=$('aside'),lookup=$('#lookup'),info=$('#info'),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),names={C:'Coding',D:'Design',I:'Image',G:'Gamer'}
const books=Object.keys(names),searchButton='<button class="search" data-action="search">'+i('search',17)+'搜索词条、灵感或模板<kbd>/</kbd></button>'
const controls=(name,label,data='',extra='')=>'<button class="icon '+extra+'" title="'+label+'" aria-label="'+label+'" '+data+'>'+i(name,19)+'</button>'
let fav=new Set(),recent=[],id,key,engine,version=0,timer,section='',filter='',vibe='',direct=false,backRef='gallery',memory={},opened={},prevId='',sel=0
try{fav=new Set(JSON.parse(localStorage.vibeFav||'[]'));recent=JSON.parse(localStorage.vibeRec||'[]')}catch{}
function toast(t){$('#toast').textContent=t;$('#toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('#toast').hidden=true,1800)}
const [terms,art]=await Promise.all(['entries','gallery'].map(k=>fetch(k+'.json').then(r=>r.json()))).catch(()=>{main.innerHTML='<p>内容未载入。<button onclick="location.reload()">重试</button></p>';throw Error('missing records')})
const items=[...terms,...art,...kits],map=Object.fromEntries(items.map(t=>[t.id,t])),group=b=>terms.filter(t=>t.id[0]===b),href=t=>'#'+t.id,kind=t=>t.book?'Vibe '+t.book:t.cat,bookmark=t=>controls('book',fav.has(t.id)?'取消收藏':'收藏','data-fav="'+t.id+'"',fav.has(t.id)?'saved':''),go=x=>{if(location.hash==='#'+x)render();else location.hash=x}
const manual={"A2e36696a6a5f":"I74 D112","Ad587a8c30b35":"I59 I62","A2af2ea4dffe1":"I103 G37","A3c8aab1bf8e7":"G28 I85","Accaa78d38d14":"I74 I65","Ab6c10f975ccb":"G1 G31","A192a38d40c73":"D81 D130 D105","A6edc7f775c83":"G21 G39","A6dde301ab068":"C63 C13","A4709011529e8":"I35 I64","Aee937fa6bc8a":"I72 G25","A09a66b696421":"C72 C90","A205eedc20cbf":"G33 G1","A59debd3da3f1":"G27 G21","Ad6c5e4d83989":"D84 D134","Aaf1663ebbdcf":"I11 I74","A30e08e8d33b4":"G43 D128","A3e67491a6b89":"I57 I59","Af888368cdf6b":"I7 I88","Aa53389aae550":"G21 G25","Ab254116e20f3":"I73 D99","A3fa82525c12b":"I75 I57","A85ab2b968630":"I65 D112","Ad697f03e85c3":"D95 D72","Ad5b4639831f2":"D84 I58","A8ee061883c07":"C101 I64","A3acf78ad4137":"G83 I74","A0e59a461c66d":"G35 C42","Af2e1aa235cfa":"D128 D105","Afceb406178c2":"C81 C64","Ad005b240df58":"I15 I58","A593d9c566842":"I57 G25","A7ca9e0ce59fb":"C68 C106","Af589fdfd47b2":"I72 D128","Ab870acea0775":"D6 D1","A9c6fee376d00":"C51 C76","A699896b83940":"I74 I47","A29bea31b25c1":"G66 G80","Aa694842de279":"G26 C84","A9c29a5532c02":"I47 D16","A0c0017657cbe":"D6 D27","Af2e6f658d81b":"C104 C105","A52ac38ed3291":"I73","A3e201fa6afb4":"D105","A05c58e1921be":"G72","Ae9fecb227581":"D102","A5f869dcb09ab":"I53","Adc2a77d7d1f6":"C95 D38","A0d066bcb5b55":"D41","A073ad2d0aff2":"D36","Acd3272396c8d":"D116 C94","Acf929497953a":"C79 D44","Aac09dd16427b":"I80","A11f9a73c3350":"D40","A82071d001226":"D104","A23f995340a4c":"D112","A621fa26d90e8":"I96","Ad7a4d05172e6":"I72 I73","A353b90ddeefe":"C49","A0ea96f59c05f":"C106","Adc484c99cefb":"C21 C36","A1c687330d6ad":"G33","A542bd698c18e":"D44 D62","Ae057000e3a59":"D32 D33","Aeef8ad54ca3f":"C85","A91ac9c4168ff":"D64 I53","A4889b374ab61":"I72 D64","A4c3240585b3e":"D36","A1fc59844fe7f":"G35","A966d36ace067":"D105","Ae4e3e822ee08":"D99 C37","Ad1be03c22e2f":"G33","A853fa570bedb":"D20","A2ce8d6658f0e":"C88","A331df7491b79":"D36","A7c5e696de914":"D66 D99","A1234b0d61749":"D105","Ab20038b7432b":"C104","A00f141c8a289":"D56 D62","A5770574a372f":"I66 I111","Aad6b227979d6":"D50 C41","A7cc6bca4bd7c":"D19","Ac6cd71114b9a":"G51 D98"}
for(const [idx,o] of art.entries()){o.links=(manual[o.id]||'').split(' ').filter(x=>map[x]);o.sub=o.使用场景.match(/Vibe [A-Za-z]+/)?.[0]||''}
const norm=s=>String(s||'').toLowerCase().replace(/[\s·_，、。-]/g,'')
for(let t of items)t.indexText=norm([t.id,t.tip,t.来源,t.alias,t.cn,t.en,t.coll,t.cat,t.topic,t.book,t.def,t.note,t.prompt,t.使用场景,t.body].join(' '))
function search(s,base=items){let q=norm(s);if(!q)return base;let words=q.replace(/[的我要让个把有了是看起来像想]/g,'');return base.map(t=>{let n=norm(t.cn),e=norm(t.en),a=norm(t.alias);let p=n===q||e===q?100:n.includes(q)?96:e.includes(q)?90:a.includes(q)?85:t.indexText.includes(q)?80:words.length>=2&&t.indexText.includes(words)?60:0;if(!p&&words.length>=4){let score=0;for(let j=1;j<words.length;j++)if(t.indexText.includes(words.slice(j-1,j+1)))score++;if(score>=(words.length-1)*.48)p=score}return [t,p]}).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])}
function header(){
 $('#top').innerHTML=controls('menu','打开目录','data-action="menu"','mobile')+'<a class="brand" href="#studio"><img src="vibe-book.svg" width="34" height="34" alt="">Vibe<span>词典</span></a><nav><a href="#studio" '+(onStudio()?'aria-current="page"':'')+'>创作</a>'+books.map(b=>'<a href="#'+(memory[b]||b+'101')+'" '+(key===b?'aria-current="page"':'')+'>'+i(names[b],19)+names[b]+'</a>').join('')+'</nav><div class="right">'+controls('search','搜索','data-action="search"','mobile')+'<a href="#gallery" class="'+(key==='A'||id==='gallery'?'here':'')+'" aria-label="灵感库">'+i('gallery')+'<span>灵感库</span></a><a class="'+(id==='saved'?'here':'')+'" href="#saved" aria-label="我的收藏">'+i('book')+'<span>收藏</span></a></div>'
}
function sidebar(){
 let current=map[id],old=side.scrollTop,activeBook=books.includes(key),list=group(key),cats=[...new Set(list.map(x=>x.cat))]
 let html='<div class="keep">'+searchButton+'</div><a href="../">Sylan · AI 创意</a><a href="#studio">创作模板</a><a href="#drafts">本机草稿</a>'
 if(activeBook){html+='<button data-action="plates" class="chapterLink">'+i('gallery',15)+'章节图览</button>';let open=opened[key]??=new Set(['本期新词',cats[1]]);open.add(current.cat)
 html+=cats.map(cat=>'<details '+(open.has(cat)?'open':'')+'><summary>'+esc(cat)+i('down',15)+'</summary>'+list.filter(x=>x.cat===cat).map(x=>'<a href="'+href(x)+'" '+(x.id===id?'aria-current="page"':'')+'>'+sym(x)+esc(x.cn)+(fav.has(x.id)?'<b>★</b>':'')+'</a>').join('')+'</details>').join('')
 }else{
 html+='<div class="sideLinks"><a href="#gallery" '+(key=='A'||id==='gallery'?'aria-current="page"':'')+'>'+i('gallery')+'灵感库</a><a href="#saved" '+(id==='saved'?'aria-current="page"':'')+'>'+i('book')+'我的收藏</a></div><h3>创作词典</h3>'+books.map(b=>'<a href="#'+(memory[b]||b+'101')+'">'+i(names[b])+names[b]+'</a>').join('')
 }
 side.innerHTML='<div class="mobile mobileBooks">'+books.map(b=>'<a class="'+(key===b?'here':'')+'" href="#'+(memory[b]||b+'101')+'">'+names[b]+'</a>').join('')+'</div>'+html+'<button class="about" data-action="info">'+i('info',16)+'关于词典</button>'
 side.querySelectorAll('details').forEach(d=>d.ontoggle=()=>{if(!d.isConnected)return;let cat=d.firstChild.textContent;d.open?opened[key].add(cat):opened[key].delete(cat)})
 side.scrollTop=prevId[0]===key?old:0;const a=side.querySelector('[aria-current]');if(a&&a.offsetParent&&(a.getBoundingClientRect().top<150||a.getBoundingClientRect().bottom>innerHeight-25))side.scrollTop=a.offsetTop-side.clientHeight*.4
}
function mobileClose(){document.body.classList.remove('menuOpen')}
const pill=t=>'<a class="pill" href="'+href(t)+'">'+esc(t.cn)+'</a>'
const chips=arr=>'<div class="chips">'+arr.filter(Boolean).map(pill).join('')+'</div>'
const copy=(tag,label='复制')=>'<button class="cp" aria-label="'+(tag==='fix'?'复制微调指令':tag==='preset'?'复制参数':label==='复制'?'复制画面指令':label)+'" data-copy="'+tag+'">'+i('copy',15)+label+'</button>'
function row(t){return '<a class="result" href="'+href(t)+'">'+(t.book?sym(t):i('gallery',16))+'<div>'+esc(t.cn)+'<small>'+esc(t.en||t.sub)+'</small></div><span>'+kind(t)+'</span></a>'}
function arrows(t){
 let list=group(key),j=list.indexOf(t)
 return '<div class="buttons">'+bookmark(t)+controls('link','复制直达链接','data-action="link"')+'<em></em>'+[['prev',-1,'上一词'],['next',1,'下一词']].map(([name,d,label])=>controls(name,label,'data-to="'+list[(j+d+list.length)%list.length].id+'"')).join('')+'</div>'}
function title(t){return '<div class="headrow"><div class="crumb"><span>Vibe '+t.book+'</span>'+i('next',13)+'<button class="catlink" data-action="plates" title="章节图览">'+esc(t.cat)+'</button>'+(t.topic!==t.cat?i('next',13)+esc(t.topic):'')+'</div>'+arrows(t)+'</div><h1>'+esc(t.cn)+' <small>'+esc(t.en)+'</small></h1><p class="def">'+esc(t.def)+'</p>'}
async function reader(t,cycle){
 const refs=art.filter(x=>x.links.includes(t.id)),related=t.rel.map(r=>map[r])
 main.innerHTML='<article>'+title(t)+'<div class="stage"><div class="show"></div></div><div class="prompt"><div class="bar"><h2>'+i('prompt',20)+'Vibe 指令</h2>'+copy('ask','复制指令')+'</div><p id="ask">'+esc(t.prompt)+'</p><details><summary>微调指令 '+i('down',14)+'</summary><div class="bar"><p id="fix">'+esc(t.rev)+'</p>'+copy('fix')+'</div></details></div><div class="notes"><section><h2>图例</h2><p id="note">'+esc(t.note)+'</p></section><section><h2>辨析</h2><p>'+esc(t.dif)+'</p></section></div><div class="notes"><section><h2>常见搭配</h2><p>'+esc(t.coll)+'</p></section><section><h2>关联词</h2>'+chips(related)+'</section></div>'+(refs.length?'<section><h2>灵感库</h2>'+refs.map(row).join('')+'</section>':'')+'<footer><a href="#gallery">灵感库</a><button data-action="info">关于词典</button></footer></article>'
 addMix(t);try{let mod=await import('./'+(t.id==='C101'?'coast':key)+'.mjs');if(cycle!==version)return;engine=mod;engine.start(t)}catch(e){console.error(e);if(cycle===version)$('.show').innerHTML='<button class="pill" data-action="retry">重新载入图例</button>'}
}
let mix=[]
try{mix=JSON.parse(localStorage.vibeMix||'[]').filter(x=>map[x.id])}catch{}
function addMix(t){
 let el=document.createElement('section');el.className='mix'
 ;($('.prompt')||$('.material .def')).after(el)
 function paint(){
 let links=kits.filter(k=>k.refs.some(r=>r===t.id||t.links?.includes(r)))
 el.innerHTML='<div class="bar"><h2>创作配方</h2><button class="cp" id="addMix">＋ 加入当前'+(t.book?'指令':'参考')+'</button></div><div class="chips">'+mix.map((v,j)=>'<button class="pill" data-drop="'+j+'">'+esc(map[v.id].cn)+' ×</button>').join('')+'</div>'+(mix.length?'<textarea aria-label="组合指令" rows="4"></textarea><button id="combine" class="cp">复制组合指令</button>':'<p>把不同词条的参数和灵感组合起来，保存在本机。</p>')+(links.length?'<div class="chips">试做模板 '+links.map(pill).join('')+'</div>':'')
 function sync(){try{localStorage.vibeMix=JSON.stringify(mix)}catch{toast('仅本次浏览可用')}paint()}
 $('#addMix').onclick=()=>{mix=mix.filter(x=>x.id!==t.id);mix.push({id:t.id,text:t.book?$('#ask').innerText:t.使用场景+' '+t.来源+' '+t.授权与费用});sync()}
 el.querySelectorAll('[data-drop]').forEach(b=>b.onclick=()=>{mix.splice(+b.dataset.drop,1);sync()})
 if(mix.length){let a=el.querySelector('textarea');a.setAttribute('aria-description','编辑仅用于本次复制');a.value=mix.map(x=>map[x.id].cn+'：'+x.text).join('\n');$('#combine').onclick=()=>copyText(a.value)}
 }
 paint()
}
function pic(x){
 let colors=x.body.match(/#[0-9a-fA-F]{6}\b/g)?.slice(0,6),pos=art.indexOf(x)
 let fallback=colors?.length>=2?colors.map(c=>'<span style="background:'+c+'"></span>').join(''):'<strong>'+esc(x.cn.split('｜')[0].slice(0,18))+'</strong>'
 const cover=x.cover?.startsWith('https://')?'<img loading="lazy" alt="" src="'+esc(x.cover)+'" referrerpolicy="no-referrer">':''
 return '<div class="pic scheme'+pos%5+'">'+fallback+cover+'</div>'
}
function cards(){const is=id==='saved'
 let a=is?[...fav].reverse().map(x=>map[x]).filter(Boolean):art
 a=search(filter,a.filter(x=>(!section||x.cat===section||x.book===section)&&(!vibe||x.sub===vibe)&&(!direct||x.复用状态==='数值可复制')))
 $('#total').textContent=a.length+' 项';$('#cards').innerHTML=a.map(x=>'<div class="card"><a href="'+href(x)+'">'+(x.book?'<div class="pic scheme'+books.indexOf(x.id[0])+'"><strong>'+x.en+'</strong></div>':pic(x))+'<small>'+esc(x.book||x.sub||'素材')+' · '+x.cat+'</small><b>'+esc(x.cn)+'</b></a>'+bookmark(x)+'</div>').join('')||'<p class="empty">'+(is&&!fav.size?'还没有收藏。打开词条或灵感，点书签即可保存在本机。':'没有符合条件的内容。')+'</p>'
 $('#cards').querySelectorAll('img').forEach(image=>{image.onerror=()=>image.remove();if(image.complete&&!image.naturalWidth)image.remove()})
}
function collection(){
 const is=id==='saved';let cats=[...new Set([...(is?Object.values(names):[]),...art.map(x=>x.cat)])]
 const opts=(name,arr,first,val)=>'<select aria-label="'+name+'" id="'+name+'"><option value="">'+first+'</option>'+arr.map(k=>'<option '+(k===val?'selected':'')+'>'+k+'</option>').join('')+'</select>'
 main.innerHTML='<article class="gallery"><h1>'+(is?'我的收藏':'灵感库')+' <small id="total"></small></h1><div class="filters"><label>'+i('search',16)+'<input type="search" id="find" value="'+esc(filter)+'" placeholder="搜索'+(is?'收藏':'作品、作者或场景')+'"></label>'+opts('category',cats,'全部类别',section)+(is?'':opts('direction',[...new Set(art.map(x=>x.sub).filter(Boolean))],'全部方向',vibe)+'<label><input type="checkbox" id="param" '+(direct?'checked':'')+'>可直接取参数</label>')+'</div><div id="cards"></div></article>'
 $('#find').oninput=e=>{filter=e.target.value;cards()};$('#category').onchange=e=>{section=e.target.value;cards()};if(!is){$('#direction').onchange=e=>{vibe=e.target.value;cards()};$('#param').onchange=e=>{direct=e.target.checked;cards()}}cards()
}
function markdown(body){
 let z=0,code=false
 return body.split('\n').map(line=>{if(!line.trim())return ''
 if(line.startsWith('```')){code=!code;return ''}
 let s=esc(line).replace(/\[([^\]]+)\]\((https?:\/\/[^ )]+|#[A-Za-z0-9]+)\)/g,(_,n,u)=>{const target=u.startsWith('#')&&Object.hasOwn(map,u.slice(1))?map[u.slice(1)]:null;return '<a '+(target?'href="'+href(target)+'"':'target="_blank" rel="noopener" href="'+u+'"')+'>'+n+'</a>'}).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>')
 if(s.startsWith('#'))return '<h2>'+s.replace(/^#+ /,'')+'</h2>'
 if(s.startsWith('&gt; ')){z++;return '<blockquote><p id="quote'+z+'">'+s.slice(5)+'</p>'+copy('quote'+z)+'</blockquote>'}
 return '<p>'+s.replace(/^- \[ \] /,'□ ').replace(/^- /,'• ')+'</p>'}).join('')
}
function material(t){
 main.innerHTML='<article class="material"><div class="headrow"><a href="#'+backRef+'" class="crumb">'+i('prev',14)+(backRef==='saved'?'我的收藏':'灵感库')+'</a><div class="buttons">'+bookmark(t)+controls('link','复制直达链接','data-action="link"')+'</div></div><h1>'+esc(t.cn)+'</h1><p class="def">'+esc(t.使用场景)+'</p>'+(t.cover?pic(t):'')+'<div class="prose">'+markdown(t.body)+'</div>'+(t.links.length?'<h2>相关词条</h2>'+chips(t.links.map(k=>map[k])):'')+'<p class="license">'+esc(t.复用状态)+' · '+esc(t.授权与费用)+'</p><footer>'+(/^https?:/.test(t.来源)?'<a rel="noopener" target="_blank" href="'+esc(t.来源)+'">原始来源</a>':'')+'</footer></article>'
 addMix(t);let img=$('.material img');if(img)img.onerror=()=>img.remove()
}
let scrolls={}
const onStudio=()=>id==='studio'||id==='drafts'||key==='T'
function render(){
 lookup.close();info.close();mobileClose();engine?.close();version++;if(id)scrolls[id]=main.scrollTop
 prevId=id||'';id=location.hash.slice(1).split('~')[0]||'studio';if(!Object.hasOwn(map,id)&&!['studio','drafts','gallery','saved'].includes(id))id='C101'
 key=id[0];let t=map[id];if(t?.book)memory[key]=id
 if(t){recent=[id,...recent.filter(x=>x!==id)].slice(0,8);try{localStorage.vibeRec=JSON.stringify(recent)}catch{}}
 document.body.classList.toggle('wide',onStudio());document.title=(t?.cn||(onStudio()?'创作模板':'')||(id==='saved'?'我的收藏':'灵感库'))+' · Vibe 词典';header();sidebar()
 if(onStudio()){main.innerHTML='<article class="vStudio"></article>';studio({root:$('.vStudio'),mix,k:t,map,esc,toast,copyText,bookmark,chips,art}).then(()=>{if(id==="studio")main.scrollTop=scrolls.studio||0})}else if(t?.book)reader(t,version);else if(t)material(t);else{if(id!==backRef){section=filter=vibe='';direct=false;scrolls[id]=0}backRef=id;collection()}
 main.scrollTop=t?0:(scrolls[id]||0)
}
function showSearch(){
 mobileClose();lookup.innerHTML='<div class="searchTop">'+i('search')+'<input placeholder="词名、英文、效果描述或素材" type="search" aria-label="全库搜索">'+controls('x','关闭','data-action="close"')+'</div><div id="hits"></div>';lookup.showModal();const field=$('#lookup input');field.focus()
 const run=()=>{let has=field.value.trim(),hits=has?search(has):[...new Set([...recent,'I1','C3','D6','G101'])].map(x=>map[x]).filter(Boolean);sel=0;$('#hits').innerHTML='<small>'+(has?hits.length+' 个结果':'最近浏览与推荐')+'</small>'+hits.map(row).join('')+(!hits.length?'<p>换个短词试试，例如「轮廓光」「回弹」。</p>':'');$('#hits a')?.classList.add('on');$('#hits').scrollTop=0}
 run();field.oninput=run;field.onkeydown=e=>{if(e.isComposing)return;let a=[...lookup.querySelectorAll('a')];if(!a.length)return;if(e.key==='Enter'){a[sel].click();return}if(!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();a[sel].classList.remove('on');sel=(sel+(e.key==='ArrowUp'?-1:1)+a.length)%a.length;a[sel].classList.add('on');a[sel].scrollIntoView({block:'nearest'})}
}
function openPlates(cat=map[id].cat){
 mobileClose()
 const list=group(key),cats=[...new Set(list.map(x=>x.cat))],idx=cats.indexOf(cat),show=idx<({C:6,D:5,I:5,G:6})[key]
 info.innerHTML='<div class="bar"><h2>Vibe '+names[key]+' · 章节图览</h2>'+controls('x','关闭','data-action="close"')+'</div><div class="chapters">'+cats.map((c,j)=>'<button data-chapter="'+j+'" aria-pressed="'+(j===idx)+'">'+esc(c)+'</button>').join('')+'</div>'+(show?'<img class="plate" src="plates/'+key+idx+'.jpg" alt="'+esc(cat)+'章节集合图">':'')+'<div class="chaplist">'+list.filter(t=>t.cat===cat).map(t=>'<a href="'+href(t)+'" '+(t.id===id?'aria-current="page"':'')+'>'+sym(t)+esc(t.cn)+'</a>').join('')+'</div>'
 if(!info.open)info.showModal()
 info.scrollTop=0
}
function about(){
 info.innerHTML='<div class="bar"><h2>Vibe 词典</h2>'+controls('x','关闭','data-action="close"')+'</div><p>按 / 搜索，按左右方向键切换词条。</p><p>草稿、收藏和浏览记录保存在当前浏览器。</p><p>灵感库作品归原作者所有，使用前请核对授权。</p><a href="../">回到 AI 创意</a>'
 info.showModal()
}
async function copyText(s){try{await navigator.clipboard.writeText(s)}catch{let a=document.createElement('textarea');a.value=s;document.body.append(a);a.select();let ok=document.execCommand('copy');if(!ok){a.onblur=()=>a.remove();return toast('已选中文本，请手动复制')}a.remove()}toast('已复制')}
document.onclick=e=>{let a=e.target.closest('a');if(a){if(a.hash===location.hash){info.close();lookup.close();mobileClose()}return}
 if(e.target===$('#veil'))mobileClose()
 if(e.target.tagName==='DIALOG'&&e.target.matches('dialog')){let box=e.target.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)e.target.close()}
 let b=e.target.closest('button');if(!b)return;let d=b.dataset
 if(d.to)go(d.to);if(d.copy)copyText(document.getElementById(d.copy).innerText)
 if(d.fav){let v=d.fav;fav.has(v)?fav.delete(v):fav.add(v);try{localStorage.vibeFav=JSON.stringify([...fav]);toast(fav.has(v)?'已加入收藏':'已取消收藏')}catch{toast('仅保存在本次浏览中')}if($('#cards'))cards();else{b.outerHTML=bookmark(map[v]);sidebar()}}
 if(d.action==='search')showSearch();if(d.action==='menu')document.body.classList.toggle('menuOpen')
 if(d.action==='link')copyText(location.href.split('#')[0]+'#'+id)
 if(d.action==='plates')openPlates();if(d.chapter!==undefined)openPlates([...new Set(group(key).map(t=>t.cat))][Number(d.chapter)]);if(d.action==='info')about();if(d.action==='close')b.closest('dialog').close();if(d.action==='retry')render()
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')mobileClose();if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing||$('dialog[open]')||e.target.closest('input,textarea,select,[contenteditable]'))return
 if(e.key==='/'){e.preventDefault();showSearch()}else if(['ArrowLeft','ArrowRight'].includes(e.key)&&map[id]?.book&&!document.body.classList.contains('menuOpen')){let a=main.querySelectorAll('[data-to]');a[e.key==='ArrowLeft'?0:1]?.click()}})
addEventListener('hashchange',render);render()