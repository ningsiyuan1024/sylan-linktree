"use strict";
const examples = [
  { id: "event", title: "线下活动执行清单", category: "模板", price: 29, origin: "为一次线下分享会整理报名、场地与签到流程。", deliverable: "筹备倒排表、当天分工表与活动复盘模板。" },
  { id: "receipts", title: "发票批量整理工具", category: "工具", price: 59, origin: "把每周手动重命名和登记发票的步骤做成脚本。", deliverable: "按日期和抬头整理文件的工具，以及一份使用说明。" },
  { id: "portfolio", title: "作品集诊断服务包", category: "服务包", price: 199, origin: "从多次作品集反馈中整理出重复出现的检查项。", deliverable: "一次结构诊断、一份带批注的反馈和一次修改后的复查。" },
];
const sample=[
 {name:'筹备倒排表.xlsx',icon:'sheet',note:'分阶段安排场地、报名和物料',price:19,body:eventSheet},
 {name:'现场分工清单.md',icon:'file',note:'覆盖签到、控场和应急节点',price:12,body:()=>`# 现场分工清单

活动名称 ______　日期 ______　总协调 ______

## 开场前
- [ ] 场务 ______　确认出口与指示牌、布置座位
- [ ] 技术 ______　测试投屏、音响、备用电脑
- [ ] 接待 ______　核对签到方式和候补规则

## 进行中
- [ ] 主持 ______　介绍讲者、串场、提醒时间
- [ ] 场控 ______　整理听众问题、补充物料
- [ ] 技术 ______　准备故障备用演示文件

## 结束后
- [ ] 反馈 ______　收集意见，确认照片使用授权
- [ ] 场务 ______　清点物资、检查遗失物品、恢复场地
`},
 {name:'活动复盘模板.md',icon:'note',note:'对照到场情况与参与者反馈',price:8,body:()=>`# 活动复盘

## 目标与结果
- 本次想验证的事情
- 报名人数 / 到场人数 / 到场率
- 预算 / 实际支出 / 人均成本
- 最受欢迎的环节与依据

## 匿名反馈
- 值得保留的做法
- 现场出现的意外、原因与处理
- 参与者未被满足的需求

## 下次行动
|优先级|具体改动|负责人|截止日|验收方法|
|---|---|---|---|---|
|高| | | | |
`},
 {name:'原始报名名单.xlsx',icon:'sheet',note:'含个人信息，已排除',locked:true}
];
const initPack=()=>({step:0,ids:[0,1,2],rights:false,name:'独立分享会筹办工具包',buyer:'第一次独立筹办线下分享会的人',price:39,desc:'按活动筹办流程整理，复制一份就可以替换为自己的活动信息。',draft:'',mode:'sample'});
const categories=['模板','工具','服务包'],icons=['sheet','bag','reader'];
const priceText=p=>'¥'+Number(p).toLocaleString('zh-CN',{maximumFractionDigits:2});
const myListings=load('listings',[]),favorites=new Set(load('favorites',[]));
let pack=load('clawpack-state')||initPack(),owned=[],filter='全部',tab=0;
const inventory=()=>pack.mode==='sample'?sample:owned;
const selected=()=>pack.ids.map(i=>inventory()[i]).filter(f=>f&&!f.locked);
const suggested=()=>selected().reduce((sum,f)=>sum+f.price,0);
const stepTitles=['选择素材','核对权限','制作产品','上架草稿'];
const filesList=()=>selected().map(f=>'· '+f.name).join('\n');
function savePack(){
 if(pack.mode==='sample'){
  save('clawpack-state',pack);recent(pack.name||'产品包',stepTitles[pack.step])
 }
}
function initOwned(){
 pack={...initPack(),mode:'local',ids:[],name:'',desc:'',buyer:'',price:0};owned=[]
}
function prepareDraft(){
 return [pack.name,'','适合'+pack.buyer+'。',pack.desc,'','交付清单',filesList(),'','售价 '+priceText(pack.price)].join('\n')
}
function packScreen(){
 const local=pack.mode==='local';
 const picked=selected();
 let body='';
 if(pack.step===0)body=`
 <div class="tabs"><button type="button" aria-pressed="${!local}" id="sample">示例背包</button><button type="button" aria-pressed="${local}" id="mine">我的文件</button></div>
 ${local?' <label>选择要打包的文件<input id="choose" type="file" multiple></label><small>最多 30 件，合计 40 MB。仅在浏览器内处理，离开页面后需重新选择。仅按文件名提示风险，请自行核对内容。</small>':'<p>独立分享会 · 选出可以交付给别人的资料。</p>'}
 <div class="inventory">${inventory().map((item,i)=>`<label class="item ${item.locked?'locked':''}">${img(item.icon)}<span>${escapeHTML(item.name)}<small>${escapeHTML(item.note)}</small></span><input type="checkbox" name="material" value="${i}" ${pack.ids.includes(i)?'checked':''} ${item.locked?'disabled':''}></label>`).join('')}</div>`;
 if(pack.step===1)body=`<h2>确认素材可以交付</h2><p>已选 ${picked.length} 件，请逐一核对版权、客户信息、联系方式和文件内的隐藏数据。</p>
 <div class="preview slot">${escapeHTML(filesList())}</div>
 <label class="item"><input id="rights" type="checkbox" ${pack.rights?'checked':''}>我有权对外提供这些材料，并已移除个人信息、客户机密和其他敏感内容。</label>`;
 if(pack.step===2)body=`<label>产品名称<input name="name" required maxlength="60" value="${escapeHTML(pack.name)}" placeholder="例如 分享会筹办包"></label>
 <label>适用人群<input name="buyer" required maxlength="100" value="${escapeHTML(pack.buyer)}" placeholder="谁会用到这份资料？"></label>
 <label>使用说明<textarea required name="desc" maxlength="500" rows="3" placeholder="买家应该如何使用？">${escapeHTML(pack.desc)}</textarea></label>
 <label>售价（元）<input name="price" type="number" min="0" max="100000" required step=".01" inputmode="decimal" value="${escapeHTML(pack.price)}"></label><small>${local?'自选文件由你定价。':'示例价按素材逐项相加，可自行调整。'}</small>`;
 if(pack.step===3)body=`<label>商品文案<textarea id="draft" name="draft" required maxlength="4000" rows="10">${escapeHTML(pack.draft)}</textarea></label>
 <div class="actions"><button id="copy" type="button">复制文案</button><button id="zip" type="button" class="primary">下载产品包 ZIP</button></div>
 <small>压缩包只包含选中的文件和使用说明。文案与售价仅用于本机试发。</small>`;
 return `<div class="shop">
 <form id="packForm" class="stack">
 <div class="spread"><h2>${pack.step+1} / 4 · ${stepTitles[pack.step]}</h2><button class="chip" type="button" id="packreset">重置</button></div>
 ${segments(pack.step+1,4)}${body}
 <p class="strong" role="status" id="packStatus"></p>
 <div class="actions">${pack.step?'<button id="prev" type="button">上一步</button>':''}<button id="next" class="hot">${['核对权限','整理产品包','生成上架草稿','预览并试发'][pack.step]}</button></div>
 </form>
 <aside class="slot stack stackbox">
 <div class="row">${img('clawpack','','badgeArt')}<h2>制作栏</h2></div>
 <div id="cart" class="stack"></div>
 </aside></div>`
}
function updateCart(){
 const local=pack.mode==='local';
 $('#cart').innerHTML=`<div class="spread"><b>${escapeHTML(pack.name||'未命名产品包')}</b><span class="right">${selected().length} 件</span></div>
 <div class="wrap">${selected().map(i=>`<span class="itemicon" title="${escapeHTML(i.name)}">${img(i.icon,i.name)}</span>`).join('')||'从背包里勾选素材'}</div>
 ${local&&pack.step<2?'':`<div class="spread"><span>${pack.step>=2?'售价':'示例建议价'}</span><strong class="money">${priceText(pack.price)}</strong></div>`}
 ${pack.step>=1?'<div class="preview sub">'+escapeHTML(filesList())+'</div>':''}
 <small>${pack.rights?'已确认使用权限':'待确认使用权限'} · ${local?'文件仅在当前页':'示例素材'}</small>`
}
function attachPack(){
 const form=$('#packForm'),status=$('#packStatus');
 const error=msg=>status.textContent=msg;
 updateCart();
 $('#packreset').onclick=()=>resetPrompt(()=>{owned=[];pack=initPack();savePack();workshop()},'将重置本次制作进度，已试发的作品会保留。');
 if(pack.step===0){
  $('#sample').onclick=()=>{if(pack.mode!=='sample'){pack=load('clawpack-state')||initPack();workshop()}};
  $('#mine').onclick=()=>{if(pack.mode!=='local'){initOwned();workshop()}};
  if($('#choose'))$('#choose').onchange=e=>{
   const files=[...e.target.files];e.target.value='';
   if(!files.length)return;
   if(files.length>30||files.reduce((s,i)=>s+i.size,0)>40*1024*1024)return error('请选 30 件以内、合计不超过 40 MB 的文件。');
   initOwned();
   owned=files.map(f=>{
    const locked=/名单|通讯录|手机号|客户信息|身份证|密码|密钥|\.env|credential|password|private.key|\.pem$|\.key$|\.exe$|\.sh$|\.bat$|\.cmd$/i.test(f.name);
    return {name:f.name,icon:/xls|csv/i.test(f.name)?'sheet':'file',price:0,locked,note:locked?'文件名提示风险，已排除':Math.ceil(f.size/1024)+' KB · 待本人核查',body:async()=>new Uint8Array(await f.arrayBuffer())}
   });
   pack.ids=owned.flatMap((i,n)=>i.locked?[]:[n]);workshop()
  };
 }
 if(pack.step)$('#prev').onclick=()=>{pack.step--;savePack();workshop()};
 form.oninput=e=>{
  const el=e.target;
  if(el.name==='material'){
   pack.ids=$$('[name="material"]:checked').map(item=>Number(item.value));pack.rights=false;pack.draft='';
   if(pack.mode==='sample')pack.price=suggested();
  }else if(el.id==='rights'){pack.rights=el.checked}
  else if(['name','buyer','desc','price','draft'].includes(el.name)){
   pack[el.name]=el.value;if(el.name!=='draft')pack.draft='';
  }
  error('');savePack();updateCart();
 };
 form.onsubmit=e=>{
  e.preventDefault();
  if(!selected().length)return error('请先勾选至少一件素材。');
  if(pack.step>0&&!pack.rights)return error('请先确认使用权限和隐私。');
  if(pack.step===2){
   if(![pack.name,pack.buyer,pack.desc].every(t=>t.trim()))return error('请填写名称、人群和使用说明。');
   pack.draft||=prepareDraft()
  }
  if(pack.step===3){
   if(!pack.draft.trim())return error('请填写商品文案。');
   return showListing({title:pack.name,origin:'为'+pack.buyer+'整理',deliverable:pack.draft,price:pack.price,category:'模板'})
  }
  pack.step++;savePack();workshop()
 };
 if(pack.step===3){
  $('#copy').onclick=()=>copyText(pack.draft);
  $('#zip').onclick=async function(){
   if(!pack.rights||!selected().length)return;
   const label=pack.name;
   this.disabled=true;
   const files=[['使用说明.txt',[label,'适合 '+pack.buyer,pack.desc,'','交付清单',filesList()].join('\n')]];
   try{
    const entries=selected();
    for(const [index,file] of entries.entries()){
     const clean=file.name.replace(/[\\/:*?"<>|\x00-\x1F]/g,'_');
     files.push(['交付文件/'+(index+1)+'-'+clean,await file.body()])
    }
    download(label+'.zip',makeZIP(files));toast('已生成 '+entries.length+' 件素材和使用说明')
   }catch{error('文件已失效，请重新选择素材。')}finally{this.disabled=false}
  };
 }
}
function categoryOptions(active){
 return categories.map(s=>`<option ${active===s?'selected':''}>${s}</option>`).join('')
}
function showListing(data={}){
 panel('试发作品',`<form class="stack" id="listing-form">
 <label>名称<input required name="title" maxlength="60" value="${escapeHTML(data.title)}"></label>
 <div class="cols"><label>类别<select name="category">${categoryOptions(data.category)}</select></label>
 <label>售价（元）<input required type="number" name="price" min="0" max="100000" step=".01" value="${escapeHTML(data.price)}"></label></div>
 <label>工作来源<input name="origin" required maxlength="300" value="${escapeHTML(data.origin)}"></label>
 <label>交付内容<textarea name="deliverable" required rows="5" maxlength="4000">${escapeHTML(data.deliverable)}</textarea></label>
 <small>仅在本机展示文字和价格，文件不会上传。</small>
 <button class="primary">确认本机试发</button></form>`);
 const f=$('#listing-form');f.oninput=e=>e.target.setCustomValidity('');
 f.onsubmit=e=>{
  e.preventDefault();const values=Object.fromEntries(new FormData(f));
  for(const key of ['title','origin','deliverable']){
   if(!values[key].trim()){const el=f.elements.namedItem(key);el.setCustomValidity('请填写这一项。');el.reportValidity();return}
  }
  myListings.unshift({...values,id:'local-'+Date.now(),price:Number(values.price)});
  save('listings',myListings);book.close();filter='全部';tab=1;workshop();toast('已在本机试发')
 }
}
function market(){
 const listings=[...myListings,...examples];
 const visible=listings.filter(item=>filter==='全部'||filter==='收藏'&&favorites.has(item.id)||item.category===filter);
 return `<div class="stack">
 <div class="spread"><label class="row">类别<select style="width:auto" id="filter">${['全部',...categories,'收藏'].map(k=>`<option ${filter===k?'selected':''}>${k}</option>`).join('')}</select></label><button id="list" class="primary">试发作品</button></div>
 <p class="sub">共 ${visible.length} 件 · 作品和收藏只保存在本机</p>
 <div class="goods">${visible.map(item=>`<article class="slot stack">
 <div class="row">${img(icons[categories.indexOf(item.category)]||'file')}<div><small>${escapeHTML(item.category)} · ${myListings.includes(item)?'我的试发':'示例'}</small><h3>${escapeHTML(item.title)}</h3></div></div>
 <p>${escapeHTML(item.origin)}</p>
 <strong class="money">${priceText(item.price)}</strong>
 <div class="actions"><button data-details="${listings.indexOf(item)}">交付内容</button>
 <button data-favorite="${listings.indexOf(item)}" aria-pressed="${favorites.has(item.id)}">${favorites.has(item.id)?'取消收藏':'收藏'}</button></div>
 </article>`).join('')||'<p>还没有收藏，去集市看看吧。</p>'}</div></div>`;
}
function attachMarket(){
 const all=[...myListings,...examples];
 $('#list').onclick=()=>showListing();
 $('#filter').onchange=e=>{filter=e.target.value;workshop()};
 $$('[data-details]').forEach(b=>b.onclick=()=>{
  const o=all[b.dataset.details];
  panel(escapeHTML(o.title),`<div class="spread"><span class="tag">${escapeHTML(o.category)}</span><b class="money">${priceText(o.price)}</b></div><h3>工作来源</h3><p>${escapeHTML(o.origin)}</p><h3>交付内容</h3><p class="preview">${escapeHTML(o.deliverable)}</p>`)
 });
 $$('[data-favorite]').forEach(b=>b.onclick=()=>{
  const item=all[b.dataset.favorite];
  if(favorites.has(item.id))favorites.delete(item.id);else favorites.add(item.id);
  save('favorites',[...favorites]);workshop(false);toast(favorites.has(item.id)?'已收藏':'已取消收藏');
  $('[data-favorite="'+b.dataset.favorite+'"]')?.focus({preventScroll:true})
 })
}
const prompts=[
 '请只在我明确授权的文件夹内寻找可复用的模板、清单和项目笔记。先列出候选项、用途、权属和隐私问题。先别移动或上传文件，等我确认后再整理产品包和上架草稿。',
 '先说明每份材料的来源及使用权限，排除含个人信息、客户数据和授权不明的内容。由所有者勾选确认后，再给出适用人群、建议价格及理由、交付清单、使用说明和中文商品文案。最后停在待审核状态。'
];
function guide(){
 return `<div class="stack"><h2>备货提示词</h2><p>请自行核对选中的文件。本站不会扫描电脑。</p>
 ${prompts.map((text,i)=>`<article class="slot stack"><div class="spread"><h3>${['用户指令','Agent 交付要求'][i]}</h3><button data-prompt="${i}">复制指令</button></div><p>${text}</p></article>`).join('')}
 <details><summary>哪些资料适合打包？</summary><p>可重复使用的空白模板、操作手册、项目复盘、检查清单和提示词。写清楚交付对象、用途、所需工具和适用范围。</p></details>
 <details><summary>打包与发布规则</summary><p>核对来源、授权和隐私，去掉客户信息与隐藏数据。检查压缩包中的每一份文件后，再自行决定是否对外发布。工坊的试发仅自己可见。</p></details></div>`
}
function workshop(scroll=true){
 main.innerHTML=`<section class="frame work stack">
 ${heading('闲虾工坊')}
 <nav class="tabs" aria-label="工坊功能">${['背包与制作','作品集市','Agent 指令'].map((s,i)=>`<button data-tab="${i}" aria-pressed="${tab===i}">${s}</button>`).join('')}</nav>
 ${[packScreen,market,guide][tab]()}</section>`;
 $$('[data-tab]').forEach(b=>b.onclick=()=>{tab=Number(b.dataset.tab);workshop()});
 if(tab===0)attachPack();else if(tab===1)attachMarket();else $$('[data-prompt]').forEach(b=>b.onclick=()=>copyText(prompts[b.dataset.prompt]));
 if(scroll)freshView()
}
workshop(false);
