export const kits=[
['旅行邮票','BEYOND THE SEA','tower','海岸来信','纸品','D19 I49 D8','保留地平线和主体。让纸张齿孔、斜盖邮戳和窄边框形成收藏感。'],
['年度独立杂志','FIELD NOTES','tree','旷野笔记','纸品','D6 D14 I12','给封面上方留出刊头空间，低饱和摄影搭配大号衬线字。'],
['人生展览','EXHIBITION','arch','空间的回声','网页','C84 C103 I124','用建筑线条引导视线。画面平移时，目录和展签保持静止。'],
['新年贺卡','DEAR YOU','flower','愿新岁如花','纸品','I21 D8 C87','让花瓣填满圆窗，留出安静的落款区。'],
['粒子星系','ORBIT','back','微光星云','互动','G35 G70 G25','叠加近远两层发光粒子，随指针偏转轨道，保持中心通透。'],
['通勤电影','ON THE ROAD','car','在路上','影像','I11 I49 I115','裁成宽银幕画幅，保留运动方向的空间，使用双语字幕。'],
['风格海报','FORM','leaf','自然构成','纸品','D6 I68 D3','提取叶片线条与明暗，用大字和高对比色块切分画面。'],
['商品广告','STILL LIFE','ceramic','器物研究','影像','I125 I138 I88','以侧向光呈现材质，把轮廓与背景分离，留出产品名位置。'],
['像素夜游','NIGHT WALK','neon','雨夜漫游','互动','G72 G26 C101','将城市夜景量化成像素，用指针移动探照灯，保留霓虹光斑。'],
['个人作品集','PORTFOLIO','falls','山水之间','网页','C11 C4 D107','同一张照片拆成三个不同景别的窗口，指针移动时各自平移。']
].map(([cn,en,img,label,cat,refs,tip],n)=>({cn,en,img,label,cat,refs:refs.split(' '),tip,n,id:'T'+(n+1),alias:'创作模板 '+label}))
const colors=[['#f7eed9','#222c29','#bc4025'],['#e7f3fa','#102654','#215be2'],['#e1edbd','#163d34','#b7ff4b'],['#ffdae1','#421d2b','#b01d52']]
function draw(c,img,s,x=.5,y=.5){
 const g=c.getContext('2d'),n=s.n,[paper,ink,red]=s.colors,W=1200,H=900
 c.width=W;c.height=H
 function box(a,b,w,h,color){g.fillStyle=color;g.fillRect(a,b,w,h)}
 function text(t,a,b,size,color,align='left',font='sans-serif',max=1080){g.fillStyle=color;g.textAlign=align;g.font='bold '+size+'px '+font;g.fillText(t,a,b,max)}
 function dot(a,b,r,f){g.beginPath();g.arc(a,b,r,0,7);g.fillStyle=f;g.fill()}
 function photo(a,b,w,h,k=1,offset=0){
 let z=Math.max(w/img.width,h/img.height)*s.zoom*k,iw=img.width*z,ih=img.height*z
 g.save();g.beginPath();g.rect(a,b,w,h);g.clip()
 g.drawImage(img,a+(w-iw)*Math.max(0,Math.min(1,s.pan+offset+(x-.5)*.35)),b+(h-ih)*Math.max(0,Math.min(1,s.vertical+(y-.5)*.35)),iw,ih);g.restore()
 }
 const {title:t,sub:u}=s
 box(0,0,W,H,paper)
 if(n===0){
 g.globalCompositeOperation='destination-out'
 for(let j=0;j<=1200;j+=30){dot(j,0,8,'black');dot(j,H,8,'black');if(j<=900){dot(0,j,8,'black');dot(W,j,8,'black')}}
 g.globalCompositeOperation='source-over'
 box(44,44,1112,648,ink);photo(49,49,1102,638)
 text('80',89,174,112,paper,'left','Georgia');text('POST',93,214,30,paper)
 text(t,52,815,82,ink,'left','serif',680);text(u,1140,813,32,ink,'right','monospace',389)
 g.save();g.translate(945,632);g.rotate(-.28);g.globalAlpha=.85
 for(let r of [102,115]){g.strokeStyle=red;g.lineWidth=5;g.beginPath();g.arc(0,0,r,0,7);g.stroke()}
 text('AIR MAIL',0,-36,26,red,'center');text('27 DEC',0,16,39,red,'center','Georgia');text('2026',0,65,29,red,'center')
 for(let i=0;i<3;i++)box(-300,-16+i*17,600,4,red);g.restore()
 }else if(n===1){
 photo(0,0,W,H);box(0,0,W,H,'#00132428');text(u,600,202,184,paper,'center','Georgia');text('VOL. 01    /    2026',62,264,26,paper);text(t,60,815,79,paper,'left','serif')
 }else if(n===2){box(0,0,W,H,ink);photo(393,0,807,H,1.16);text('01    /    03',55,86,28,paper);text(u,52,760,45,paper,'left','Georgia',318);text(t,52,826,39,paper,'left','serif',305);box(52,675,95,6,red)
 }else if(n===3){g.save();g.beginPath();g.arc(600,370,310,0,7);g.clip();photo(290,60,620,620,1.1);g.restore();dot(140,170,13,red);dot(1040,620,13,red);text(t,600,780,68,ink,'center','serif');text(u,600,846,28,ink,'center','Georgia')
 }else if(n===4){photo(0,0,W,H);box(0,0,W,H,'#050918d9');for(let j=0;j<1950;j++){let a=j*2.4+x*3,r=Math.sqrt(j)*11;dot(600+Math.cos(a)*r,410+Math.sin(a)*r*(.26+.45*y)+Math.cos(a)*r*(x-.5),1+j%5*.4,j%5?paper:red)}text(t,600,760,60,paper,'center');text(u,600,830,32,paper,'center','monospace')
 }else if(n===5){box(0,0,W,H,'#070707');photo(0,145,W,610,1.1);box(0,630,W,125,'#0005');text(t,600,693,42,paper,'center');text(u,600,735,25,paper,'center','Georgia')
 }else if(n===6){box(0,0,W,H,red);photo(50,50,700,800);text(u,76,797,195,paper,'left','Arial',640);text(t,804,135,49,ink,'left','sans-serif',345);for(let j=0;j<14;j++)box(808,350+j*35,322,j*2,ink)
 }else if(n===7){photo(0,0,W,H);box(0,0,450,H,ink+'db');text(u,48,431,59,paper,'left','Georgia',350);text(t,48,501,42,paper,'left','serif',350);text('OBJECT   /   08',48,830,23,paper)
 }else if(n===8){photo(0,0,W,H,1.1);let a=document.createElement('canvas');a.width=120;a.height=90;a.getContext('2d').drawImage(c,0,0,120,90);g.imageSmoothingEnabled=false;g.drawImage(a,0,0,W,H);let l=g.createRadialGradient(x*W,y*H,50,x*W,y*H,400);l.addColorStop(0,'transparent');l.addColorStop(1,'#07111bb0');box(0,0,W,H,l);text(u,60,105,60,paper,'left','monospace');text(t,60,828,56,paper)
 }else{for(let j=0;j<3;j++)photo(50+j*371,210,354,610,1+j*.3,(j-1)*.42);text(u,50,144,90,ink,'left','Georgia',700);text(t,1150,145,41,ink,'right','serif',365)}
}
function interactive(c,img,s){
 const move=e=>{let b=c.getBoundingClientRect();draw(c,img,s,(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height)}
 c.onpointermove=move;c.onpointerdown=move;c.onpointerleave=()=>draw(c,img,s)
 draw(c,img,s)
}
function defaults(k){return {n:k.n,title:k.label,sub:k.en,zoom:1,pan:.5,vertical:.5,colors:colors[0],src:'assets/I'+k.img+'.webp'}}
function load(s,c,fn=draw){
 let img=new Image();img.onload=()=>fn(c,img,s);img.src=s.src
}
export function previews(root){
 root.querySelectorAll('canvas[data-kit]').forEach(c=>load(defaults(kits[+c.dataset.kit]),c))
}
function download(blob,name){
 const box=document.querySelector('#outbox')
 if(!box||!blob)return
 const url=URL.createObjectURL(blob)
 const a=document.createElement('a');a.href=url;a.download=name;a.textContent='保存 '+name
 const preview=document.createElement('a');preview.href=url;preview.target='_blank';preview.rel='noopener';preview.textContent='打开预览'
 box.replaceChildren(preview,a);a.click()
 setTimeout(()=>{URL.revokeObjectURL(url);if(a.isConnected)box.replaceChildren()},300000)
}
function db(){
 return new Promise((ok,no)=>{let r=indexedDB.open('sylan-projects',1);r.onupgradeneeded=()=>r.result.createObjectStore('drafts',{keyPath:'key'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})
}
async function access(op,arg){
 let d=await db()
 return new Promise((ok,no)=>{let tx=d.transaction('drafts','readwrite'),r=tx.objectStore('drafts')[op](arg);tx.oncomplete=()=>{d.close();ok(r.result)};tx.onabort=()=>no(tx.error)})
}
export async function studio({root,mix,k,map,esc,toast,copyText,bookmark,chips,art}){
 const $=s=>root.querySelector(s),canvas=k=>'<canvas data-kit="'+k.n+'" aria-label="'+esc(k.cn)+'"></canvas>'
 let drafts=[]
 try{drafts=(await access('getAll')).reverse()}catch{}
 if(!root.isConnected)return
 if(!k){
 root.innerHTML=`<div class="headrow"><a href="../">返回 AI 创意</a><a href="#drafts">本机草稿</a></div><div class="feature"><div><h1>旅行邮票</h1><a class="dark" href="#T1">制作同款</a></div><a href="#T1">${canvas(kits[0])}</a></div>
 <div class="studioTitle"><h2>创作模板 <small>10</small></h2><button class="cp" data-action="search">全库搜索　/</button></div>
 <div class="tabs">${['全部','纸品','网页','互动','影像','本机草稿'].map((c,j)=>'<button aria-pressed="'+(!j)+'">'+c+'</button>').join('')}</div>
 <div class="tiles"></div>
 <div class="studioTitle"><h2>Vibe 词典</h2><a href="#gallery">浏览灵感库</a></div>
 <div class="books">${['Coding','Design','Image','Gamer'].map((b,j)=>'<a href="#'+b[0]+'101">'+b+'<small>'+[108,135,143,108][j]+' 词条</small></a>').join('')}</div>
 <footer><button data-action="info">关于 Sylan 的 AI 实践社</button><span>照片和草稿只在本机处理</span></footer>`
 function show(cat){
 let area=$('.tiles')
 if(cat==='本机草稿'){
 area.innerHTML=drafts.map(d=>`<div><a href="#T${d.n+1}~${d.key}"><div class="preview"><canvas></canvas></div>${esc(d.title)}</a> <button class="cp" data-remove="${d.key}">删除</button></div>`).join('')||'<p>编辑模板并保存副本后，可在这里继续创作。</p>'
 area.querySelectorAll('canvas').forEach((c,j)=>load(drafts[j],c))
 area.querySelectorAll('[data-remove]').forEach(b=>b.onclick=async()=>{if(!confirm('删除这份本机草稿？'))return;let key=Number(b.dataset.remove);await access('delete',key);drafts=drafts.filter(x=>x.key!==key);show(cat)})
 }else{
 area.innerHTML=kits.filter(k=>cat==='全部'||k.cat===cat).map(k=>`<a href="#${k.id}"><div class="preview">${canvas(k)}</div><div class="tilelabel">${k.cn}<small>${k.cat}</small></div></a>`).join('')
 previews(area)
 }}
 root.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{root.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-pressed',b===x));show(b.innerText)})
 previews(root);if(location.hash==='#drafts')$('.tabs button:last-child').click();else show('全部');if(location.hash==='#drafts')$('.tabs').scrollIntoView({block:'start'});return
 }
 let s=drafts.find(d=>d.n===k.n&&d.key===Number(location.hash.split('~')[1]))||defaults(k),img,task=0
 const slider=(name,label,min,max)=>`<label>${label}<input type="range" id="${name}" min="${min}" max="${max}" value="${s[name]*100}"></label>`
 let refs=k.refs.map(x=>map[x]),related=art.filter(t=>t.links.some(x=>k.refs.includes(x))).slice(0,4)
 root.innerHTML=`<div class="headrow"><a href="../">返回 AI 创意</a><a href="#studio">全部模板</a><a href="#drafts">本机草稿</a></div>
 <h1>${k.cn}</h1>
 <div class="desk"><div class="preview"><canvas aria-label="作品预览"></canvas></div>
 <div class="tools"><label class="dark">替换照片<input type="file" accept="image/*"></label>
 <label>标题<input id="title" maxlength="25" value="${esc(s.title)}"></label><label>副标题<input id="sub" maxlength="34" value="${esc(s.sub)}"></label>
 <div class="swatches">${colors.map((a,j)=>`<button aria-label="${['暖纸','海蓝','苔绿','樱粉'][j]}" style="background:linear-gradient(120deg,${a[0]} 49%,${a[1]} 50%)"></button>`).join('')}</div>
 ${slider('zoom','缩放',100,300)}${slider('pan','左右',0,100)}${slider('vertical','上下',0,100)}
 <div class="actions"><button class="cp" id="save">保存副本</button><button class="cp" id="reset">还原模板</button></div>
 <div class="actions"><button class="dark" id="png">导出 PNG</button><button class="dark" id="html">导出网页</button></div><div id="outbox" role="status"></div></div></div>
 <p class="hint">照片仅在本机处理。PNG 为 1200 × 900 静帧，离线网页保留照片和交互。</p>
 <div class="studioTitle"><h2>构图</h2><button class="cp" id="brief">复制创作指令</button></div>
 ${mix.length?'<label class="recipe"><input type="checkbox" id="useMix">复制时附上我的配方 · '+mix.map(x=>esc(map[x.id].cn)).join(' / ')+'</label>':''}<p>${k.tip}</p>
 <h2>相关词条</h2>${chips(refs)}${related.length?'<h2>灵感参考</h2>'+chips(related):''}<footer><a href="#T${(k.n+1)%10+1}">下一款 · ${kits[(k.n+1)%10].cn}</a></footer>`
 const c=$('canvas')
 function redraw(){$('#outbox').replaceChildren();if(img)interactive(c,img,s);root.querySelectorAll('.swatches button').forEach((b,j)=>b.setAttribute('aria-pressed',colors[j][0]===s.colors[0]))}
 function open(src){
 const i=new Image(),token=++task
 i.onload=()=>{if(token!==task)return;img=i;s.src=src;redraw()}
 i.onerror=()=>toast('无法读取图片，请换一张 JPG 或 PNG')
 i.src=src
 }
 open(s.src)
 for(let id of ['title','sub','zoom','pan','vertical'])$('#'+id).oninput=e=>{s[id]=e.target.type==='range'?+e.target.value/100:e.target.value;redraw()}
 root.querySelectorAll('.swatches button').forEach((b,j)=>b.onclick=()=>{s.colors=colors[j];redraw()})
 $('input[type=file]').onchange=async e=>{
 let f=e.target.files[0];if(!f)return
 try{e.target.value='';let bm=await createImageBitmap(f),a=document.createElement('canvas'),r=Math.min(1,2200/Math.max(bm.width,bm.height));a.width=Math.max(1,bm.width*r);a.height=Math.max(1,bm.height*r);a.getContext('2d').drawImage(bm,0,0,a.width,a.height);bm.close();open(a.toDataURL('image/jpeg',.92))}catch{toast('请选择浏览器可读取的图片')}
 }
 $('#save').onclick=async()=>{try{await access('put',{...s,key:Date.now()});toast('已保存至本机草稿')}catch{toast('本机存储不可用，请导出离线网页')}}
 $('#reset').onclick=()=>{s=defaults(k);for(let id of ['title','sub','zoom','pan','vertical'])$('#'+id).value=typeof s[id]==='number'?s[id]*100:s[id];open(s.src)}
 $('#png').onclick=()=>{if(img)c.toBlob(b=>download(b,k.id+'.png'))}
 $('#html').onclick=()=>{
 if(!img)return
 let a=document.createElement('canvas');a.width=img.width;a.height=img.height;a.getContext('2d').drawImage(img,0,0)
 let data=JSON.stringify({...s,src:a.toDataURL('image/jpeg',.95)}).replaceAll('<','\\u003c')
 download(new Blob([`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(s.title)}</title><style>body{margin:0;display:grid;place-items:center;background:#181919;height:100dvh}canvas{width:min(100%,130vh);touch-action:none}</style><canvas></canvas><script>${draw}\n${interactive}\n${load}\nload(${data},document.querySelector('canvas'),interactive)</script>`],{type:'text/html'}),k.id+'.html')
 }
 $('#brief').onclick=()=>copyText(['用我的照片制作 4:3 的'+k.cn+'，标题「'+s.title+'」，副标题「'+s.sub+'」。',k.tip,'配色 '+s.colors.join(' / ')+'，缩放 '+s.zoom+' 倍，水平焦点 '+Math.round(s.pan*100)+'%，垂直焦点 '+Math.round(s.vertical*100)+'%。',...refs.map(t=>t.cn+'：'+t.def),...($('#useMix')?.checked?mix.map(x=>x.text):[])].join('\n'))
}
