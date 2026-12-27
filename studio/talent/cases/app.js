'use strict';

(() => {
const {cats,modes,proofs,fields,empty,urlOkay,normalizeLead,normalize,experiment,seed,find,
       tally,offerText,report} = casebook;
const storageKey = 'sylan-talents-cases-v1';
const $ = id => document.getElementById(id);
const main = $('content');
const pop = $('pop');
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const headline = text => esc(text).replace(/([一-龥]{3})$/u, '<span class="tail">$1</span>');
const date = () => new Intl.DateTimeFormat('sv-SE').format(new Date());
const svg = (shape,cls='') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${shape}</svg>`;
const pinIcon = svg('<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z"/>','bookmark');
const glass = svg('<circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/>');
const knobs = svg('<path d="M3 7h4m5 0h9M3 17h9m5 0h4"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/>');
const channels = [...new Set(Object.values(outreach))];
const fresh = () => ({q:'',mode:'',hours:'',kind:'',channel:'',cat:'全部',expanded:false});
const filters = {home:fresh(), saved:fresh()};
const drafts = new Map();
const offsets = {};
let db = empty(), selected = [], page = '', route = '', record = null,
    previousList = 'home', isUnavailable = false, timer, previousTrigger;
// Lead with one direction from each area. Keep the travel triptych together.
const publicShelf = ['cos','excel','review','route','journal','tapestry','pitch','cost','editor']
  .map(id=>edition.find(item=>item.id===id));
const all = () => [...db.local,...publicShelf];
const get = id => all().find(x=>x.id===id);
try {
  const stored = localStorage.getItem(storageKey);
  if (stored) db = normalize(JSON.parse(stored));
} catch {
  isUnavailable = true;
  $('warning').hidden = false;
}
function notice(text) {
  clearTimeout(timer);
  $('status').textContent = text;
  timer = setTimeout(() => $('status').textContent = '', 3500);
}
function save(message) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(db));
    isUnavailable = false;
  } catch {
    isUnavailable = true;
  }
  $('warning').hidden = !isUnavailable;
  notice(isUnavailable ? '已暂存本页，记得导出备份' : message);
  header();
}
function safeFilename(name) {
  return name.replace(/[<>:"/\\|?*\u0000-\u001f]/g,'-').slice(0,50);
}
function download(name, payload, type='text/plain;charset=utf-8') {
  const a = document.createElement('a');
  a.download = name;
  const url = URL.createObjectURL(new Blob([payload],{type}));
  a.href = url;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url),5000);
}
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    notice('已复制');
  } catch {
    modal('手动复制',`<label for="copybox">请选中并复制下方文字</label><textarea id="copybox" rows="5" readonly>${esc(text)}</textarea>`);
    $('copybox').select();
  }
}
function modal(title, body) {
  previousTrigger = document.activeElement;
  $('dialogTitle').textContent = title;
  $('dialogbody').innerHTML = body;
  if (!pop.open) pop.showModal();
  pop.scrollTop = 0;
}
function header() {
  $('saves').innerHTML = pinIcon + '收藏' + (db.pins.length?` <b>${db.pins.length}</b>`:'');
  const active = page==='trial'?'log':page==='case'?previousList:page;
  document.querySelectorAll('header a[href^="#"]').forEach(a=>{
    if (a.hash === '#' + active) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
}
function art(a) {
  if (a.user) return '<div class="art paper" aria-hidden="true">个人线索</div>';
  const x = a.art % 3 * 50, y = Math.floor(a.art / 3) * 50;
  return `<div class="art" aria-hidden="true" style="--tile:${x}% ${y}%"></div>`;
}
const source = a => a.links.filter(pair=>urlOkay(pair[1])).map(([label,href])=>
  `<a class="text" href="${esc(href)}" target="_blank" rel="noreferrer noopener">${esc(label)}</a>`).join('');
function favorite(a, full=false) {
  const on = db.pins.includes(a.id);
  return `<button class="favorite ${full?'outline':''}" data-pin="${a.id}" aria-label="收藏${esc(a.title)}" aria-pressed="${on}">${pinIcon}${full?(on?'已收藏':'收藏'):''}</button>`;
}
function compareButton(a) {
  const on = selected.includes(a.id);
  return `<button class="choose" data-compare="${a.id}" aria-pressed="${on}" aria-label="对比${esc(a.title)}"><span aria-hidden="true"></span>${on?'已选':'对比'}</button>`;
}
function trialButton(a) {
  const title = drafts.has(a.id) ? '继续写草稿' : db.logs[a.id] ? '更新试单笔记' : '起草试单计划';
  return `<a class="primary" href="#trial/${a.id}">${title}</a>`;
}
function tray() {
  const n = selected.length;
  const visible = n && ['home','saved','case','story'].includes(page);
  $('tray').hidden = !visible;
  document.body.classList.toggle('selecting',!!visible);
  $('tray').innerHTML = visible ? `<span>已选 ${n} / 3</span><button class="clear" data-clear-selection>清空</button>`+
    (n >= 2 ? '<a href="#compare">比较方向</a>' : '<span>再选一个方向</span>') : '';
}
function compareToggle(id) {
  if (!get(id)) return;
  if (selected.includes(id)) selected = selected.filter(x=>x!==id);
  else if (selected.length >= 3) return notice('最多同时比较三个方向，请先取消一个');
  else selected.push(id);
  if (page==='compare') {
    if (selected.length<2) location.hash = previousList;
    else render();
    return;
  }
  const b = document.querySelector('[data-compare="'+id+'"]');
  if (b) {
    const hadFocus = document.activeElement===b;
    b.outerHTML = compareButton(get(id));
    if (hadFocus) document.querySelector('[data-compare="'+id+'"]').focus({preventScroll:true});
  }
  tray();
}
function togglePin(id) {
  if (!get(id)) return;
  const on = db.pins.includes(id);
  if (on) db.pins = db.pins.filter(k=>k!==id); else db.pins.unshift(id);
  save(on ? '已移出收藏' : '已收藏这个方向');
  if (page==='saved') {
    paintList();
    ($('query')||main).focus({preventScroll:true});
    return;
  }
  const btn = document.querySelector('[data-pin="'+id+'"]');
  if (btn) {
    btn.outerHTML = favorite(get(id),page==='case');
    document.querySelector('[data-pin="'+id+'"]').focus({preventScroll:true});
  }
}
function card(a) {
  const link = a.links.find(pair=>urlOkay(pair[1]));
  const marker = link && !a.user ?
    `<a class="proof" href="${esc(link[1])}" target="_blank" rel="noreferrer noopener" aria-label="${esc(a.marker)}，来源为${esc(link[0])}" title="${esc(link[0])}">${esc(a.marker)}</a>` :
    `<b>${esc(a.marker)}</b>`;
  return `<article class="sample">
    <div class="print">${art(a)}${favorite(a)}</div>
    <div class="meta"><strong>${esc(a.skill)}</strong><span>${esc(a.mode||'待确认')}</span><span>约 ${a.hours} 小时</span></div>
    <h2><a href="#case/${a.id}">${headline(a.title)}</a></h2>
    <p>${esc(a.pitch)}</p>
    <div class="sample-end"><div><span>${a.kind}</span>${marker}</div>${compareButton(a)}</div>
  </article>`;
}
function menu(key, label, opts, value) {
  return `<label class="select"><select data-filter="${key}" aria-label="${label}" class="${value?'set':''}"><option value="">${label}</option>${opts.map(x=>{
    const [v,t] = Array.isArray(x)?x:[x,x];
    return `<option value="${v}"${v===value?' selected':''}>${t}</option>`;
  }).join('')}</select></label>`;
}
function browse() {
  const home = page==='home', f = filters[page];
  main.innerHTML = `<section class="lead ${home?'':'compact'}">
    <div>
      <h1>${home?'有门生意':'我的收藏'}</h1>
      
    </div>
    ${home?`<a class="feature" href="#story"><div class="spreads">${art(edition[0])}${art(edition[1])}</div><div><strong>本期专题</strong><h2>同一趟旅行，三门生意</h2><span class="text">阅读专题</span></div></a>`:''}
  </section>
  <section aria-label="筛选方向">
    <div class="tools">
      <div id="categories" role="group" aria-label="分类"></div>
      <div class="quick">
        <label class="search">${glass}<input id="query" type="search" aria-label="搜索技能、客户或案例" placeholder="搜索技能、客户" value="${esc(f.q)}"></label>
        <button id="openFilters" type="button" aria-expanded="${f.expanded}" aria-controls="options">${knobs}<span id="filterTitle">筛选</span></button>
      </div>
    </div>
    <div class="options" id="options"${f.expanded?'':' hidden'}>
      ${menu('mode','生意模式',modes,f.mode)}
      ${menu('hours','准备时间',[['2','2 小时内'],['3','3 小时内'],['6','6 小时内']],f.hours)}
      ${menu('channel','获客方式',channels,f.channel)}
      ${menu('kind','依据类型',proofs,f.kind)}
    </div>
    <div class="notes"><span id="resultCount" role="status"></span><button class="text" id="clear" data-reset>清除筛选</button></div>
    <div id="cards" class="gallery"></div>
  </section>
  <p class="endnote">工时仅估算首份样品。标价、销量及工单数不能推算实收。点击下划线查看来源。插画由 AI 生成。</p>`;
  const disclosure = $('openFilters');
  disclosure.onclick = () => {
    f.expanded=!f.expanded;
    $('options').hidden=!f.expanded;
    disclosure.setAttribute('aria-expanded',String(f.expanded));
    paintList();
  };
  $('options').onkeydown = e => {
    if (e.key==='Escape') {
      disclosure.click();
      disclosure.focus();
    }
  };
  $('query').oninput = e => {f.q=e.target.value;paintList()};
  main.querySelectorAll('[data-filter]').forEach(el=>el.onchange = () => {
    f[el.dataset.filter] = el.value;
    el.classList.toggle('set', !!el.value);
    paintList();
  });
  paintList();
}
function paintList() {
  const f = filters[page];
  const list = page==='saved' ? db.pins.map(get).filter(Boolean) : all();
  const matches = find(list,f,false);
  const show = matches.filter(a=> f.cat===cats[0] || a.cat===f.cat);
  $('categories').innerHTML = cats.map((name,i)=>`<button data-cat="${i}" aria-pressed="${f.cat===name}">${name}<small>${i?matches.filter(a=>a.cat===name).length:matches.length}</small></button>`).join('');
  const active = [f.mode,f.hours && f.hours+' 小时内',f.channel,f.kind].filter(Boolean);
  $('filterTitle').textContent = (f.expanded?'收起筛选':'筛选') + (active.length?' '+active.length:'');
  $('openFilters').classList.toggle('set', !!active.length);
  $('resultCount').textContent = show.length + ' 个方向' + (active.length?' · '+active.join(' · ') : show.length >= 2 ? ' · 任选两至三个比较' : '');
  $('clear').hidden = f.cat===cats[0] && !active.length && !f.q;
  $('cards').innerHTML = show.map(card).join('') || (page==='saved' && !db.pins.length ?
    '<div class="empty"><h2>先收藏一个想试的方向</h2><p>点插画上的书签，就能在这里找到它。</p><a href="#home" class="primary">浏览案例库</a></div>' :
    '<div class="empty"><h2>没有符合条件的方向</h2><p>试着放宽准备时间，或换一个关键词。</p><button class="outline" data-reset>清除筛选</button></div>');
}
function story() {
  main.innerHTML = `<section class="lead"><div><strong class="eyebrow">本期专题 · 旅行</strong><h1 class="story-heading">同一趟旅行，三门生意</h1></div><button class="outline" id="travel">比较这三个方向</button></section>
  <section class="gallery">${edition.slice(0,3).map(card).join('')}</section>
  <article class="column">
    <h2>三种买家</h2>
    <p>推着婴儿车的家长，可能只想找一条不用上台阶的路线。每天记账的同行者，最在意分摊车费的那一页。对刚结束异地的情侣，最值得留下的是两个人来回经过的车站。</p>
    <h3>行前，替人取舍</h3>
    <p>拿一条走过的路线做样张，标明删掉的两个景点和原因。有人带着日期和同行人的步行上限来问，才到了谈报价的时候。每接一单，都要重新核实路线和开放时间。</p>
    <h3>途中，让记账更顺手</h3>
    <p>把笔记做成带目录的手账，先请三位旅行者在各自的设备上打开，试着找到当天的账本。多卖一份电子文件很容易，难在找到下一批愿意试用的人。</p>
    <h3>回家后，把回忆做成礼物</h3>
    <p>先为同一段行程画一幅电子地图，试试用户愿不愿意为两个人的名字、城市和日期付费。改成挂布，还要多算一次打样、包装、运费和返工。</p>
    <h3>这个周末的试验</h3>
    <p>挑一段旧旅行记录，只选一种交付，做一张看得清细节的样张。请三位近期有需要的人看，标好价格与交期。把他们的第一句顾虑也记下来。</p>
    <a class="primary" href="#home">浏览全部方向</a>
  </article>`;
  $('travel').onclick = () => {selected=edition.slice(0,3).map(a=>a.id); location.hash='compare'};
}
const backLabel = () => ({home:'回案例库',saved:'回收藏',story:'回旅行专题',log:'回试单笔记',compare:'继续比较'})[previousList] || '回案例库';
function detail(a) {
  const e = experiment(a);
  const block = (label,v) => v ? `<section><h3>${label}</h3><p>${esc(v)}</p></section>` : '';
  main.innerHTML = `<div class="breadcrumbs"><a href="#${previousList}">${backLabel()}</a><span>${esc(a.cat)}</span></div>
  <article class="detail">
    <div class="case-head">
      ${art(a)}
      <div><div class="meta"><strong>${esc(a.skill)}</strong><span>${esc(a.mode||'待确定')}</span><span>${esc(a.model)}</span></div>
      <h1>${headline(a.title)}</h1>
      <p>${esc(a.pitch)}</p>
      <div class="row">${trialButton(a)}${favorite(a,true)}${compareButton(a)}</div>
      <button class="text" id="share">${a.user?'编辑这条线索':'复制案例链接'}</button></div>
    </div>
    <div class="case-body">
      <aside class="evidence"><h2>${a.user?'个人观察':'原始记录'}</h2>
        <p class="sub">${a.kind}${a.user?'':' · 2026 年 12 月 26 日收录'}</p>
        <strong>${esc(a.marker)}</strong><p>${esc(a.evidence||'尚未记录证据。')}</p>
        <div class="sources">${source(a)}</div>
        ${a.user?'':'<button class="text" data-guide>查看收录标准</button>'}
      </aside>
      <div class="reading">
        ${block('潜在买家',a.who)}${block('交付方式',a.how)}
        <h2>${a.user?'我的试单计划':'试单计划'}</h2>
        <p class="sub">${a.user?'来自你记录的线索。':'以下为试单建议，价格未经成交验证。'}</p>
        <div class="proposal"><strong>${esc(e.offer)}</strong><span>${esc(e.quote||'价格待定')} · 预计准备 ${a.hours} 小时</span></div>
        ${block('先做一份样品',a.test)}${block('找第一位客户',a.channel)}
        ${a.ask?`<section><h3>邀约示例</h3><blockquote>${esc(a.ask)}</blockquote><button class="text" id="copyAsk">复制邀约示例</button></section>`:''}
        ${block('容易低估的成本',a.risk)}${block('复盘指标',a.metric)}
        <div class="row">${trialButton(a)}<a href="#${previousList}" class="text">${backLabel()}</a></div>
      </div>
    </div>
  </article>`;
  $('share').onclick = () => a.user ? editor(a) : copy(location.href);
  if ($('copyAsk')) $('copyAsk').onclick = () => copy(a.ask);
}
function compare() {
  const items = selected.map(get).filter(Boolean);
  if (items.length < 2) {
    main.innerHTML = '<div class="empty"><h1>先挑两个方向</h1><p>点案例下方的「对比」，再打开比较表。</p><a href="#home" class="primary">回案例库</a></div>';
    return;
  }
  const row = (t,fn) => `<div class="compare-row"><h2>${t}</h2>${items.map(a=>`<div>${fn(a,experiment(a))}</div>`).join('')}</div>`;
  main.innerHTML = `<section class="lead compact"><div><h1>比较方向</h1></div>
    <div class="row"><a class="text" href="#home">调整选择</a><button class="outline" data-clear-selection>结束比较</button></div></section>
    <section class="comparison" style="--n:${items.length}">
      <div class="compare-head"><div>方向</div>${items.map(a=>`<a href="#case/${a.id}">${art(a)}<strong>${headline(a.title)}</strong></a>`).join('')}</div>
      ${row('公开依据',a=>`<b>${esc(a.marker)}</b><p class="sub">${a.kind}</p>${source(a)}`)}
      ${row('第一位客户',(_,e)=>esc(e.buyer))}
      ${row('先去哪找',(_,e)=>esc(e.via||'待填写'))}
      ${row('首份样品',(a,e)=>esc(e.offer)+'<p class="sub">约 '+a.hours+' 小时</p>')}
      ${row('试单建议',(_,e)=>esc(e.quote||'待试价'))}
      ${row('容易漏算的成本',(_,e)=>esc(e.risk))}
      ${row('试一个方向',a=>`<a class="text" href="#trial/${a.id}">起草计划</a>`)}
    </section>
    <p class="endnote">公开依据保留各来源的原始单位。试单建议是另行设计的练习，尚未验证成交。</p>`;
}

function trial(a) {
  const v = {...seed(a), ...db.logs[a.id], ...drafts.get(a.id)};
  const ta = (name, label, placeholder, n=3) => `<label>${label}<textarea rows="${n}" name="${name}" maxlength="8000" placeholder="${esc(placeholder)}">${esc(v[name])}</textarea></label>`;
  const input = (name,label,example,required=false) => `<label>${label}<input name="${name}" maxlength="500" ${required?'required':''} placeholder="${esc(example)}" value="${esc(v[name])}"></label>`;
  const title = db.logs[a.id]?'更新试单笔记':'起草试单计划';
  main.innerHTML = `<div class="breadcrumbs"><a href="#case/${a.id}">回看案例</a><a href="#log">所有笔记</a></div>
    <section class="lead small"><div><strong class="eyebrow">${esc(a.title)}</strong><h1>${title}</h1>
      </div></section>
    <form id="trialForm">
      <section class="sectionpair first">
        <div class="formcol">
          <h2>对外服务说明</h2>
          <p class="sub">试价仅供练习，发出前请核对交付、交期和费用。</p>
          ${input('offer','交付内容','例如一张路线图',true)}
          ${input('quote','试单报价和范围','写明价格、单位和包含的修改次数')}
          ${ta('terms','交期与约定','例如收到出行日期和步行上限后两天内交付。不含代订。')}
        </div>
        <aside class="slip">
          <h2>给客户的报价</h2>
          <output id="offerPreview"></output>
          <div class="row">
            <button type="button" class="primary" id="copyOffer">复制报价</button>
            <button type="button" class="text" id="getOffer">下载文字版</button>
          </div>
          <p class="sub">仅含交付内容、报价和约定，不自动发送。</p>
        </aside>
      </section>
      <section class="sectionpair">
        <div class="formcol">
          <h2>找第一位客户</h2>
          <p class="sub">请勿填写姓名、号码或私密材料。</p>
          ${ta('buyer','想联系的人','填一类人和目前的难处',2)}
          ${ta('via','接触渠道与开场白','列一个触达渠道和一句开场白')}
          ${ta('plan','这次要做的样品','标明交付内容和验收标准')}
        </div>
        <aside class="pad">
          <h3>开始前再确认</h3>
          <p>${esc(a.risk || '核对线索、确认对方愿意看样品，再投入时间。')}</p>
          ${a.ask?`<h3>邀约示例</h3><p>${esc(a.ask)}</p><button type="button" class="text" id="copyAsk">复制邀约示例</button>`:''}
        </aside>
      </section>
      <section class="sectionpair">
        <div class="formcol">
          <h2>记录这轮结果</h2>
          <p class="sub">填写累计数，未核实留空，确认未收款填 0。</p>
          <div class="grid-inputs">
            ${fields.map(([name,label,step])=>`<label>${label}<input type="number" inputmode="${step===1?'numeric':'decimal'}" min="0" max="99999999" step="${step}" name="${name}" value="${esc(v[name])}" placeholder="待填"></label>`).join('')}
            <label>下次复盘<input type="date" name="check" max="9999-12-31" value="${esc(v.check)}"></label>
          </div>
          <output id="counting" aria-live="polite"></output>
          <p class="sub">实收扣除退款，直接成本含获客与交付。时薪按实际耗时计算，四舍五入至分，未扣税费、固定开支与本人工资。</p>
          ${ta('result','实际反馈','记录认可、疑虑和拒绝理由',2)}
          ${ta('next','下一步','下一次只改一件事',2)}
        </div>
        <aside class="pad">
          <h3>这次重点看</h3>
          <p>${esc(a.metric || '记下能复述你交付内容的人数、明确付款的人数和最常见的一句拒绝。')}</p>
          <p class="sub">案例标价与试价不计入实收。</p>
        </aside>
      </section>
      <div class="row final-row"><button class="primary" type="submit">保存笔记</button>
        <button type="button" class="outline" id="downloadPlan">导出私人笔记</button>
        <button type="button" class="text" id="cancelPlan">放弃修改</button>
        <span id="draftState" class="sub" role="status"></span>
      </div>
      <p class="sub">保存在当前浏览器，可在「试单笔记」中备份和恢复。</p>
    </form>`;
  const form = $('trialForm');
  const state = () => Object.fromEntries([...new FormData(form)].map(([k,x])=>[k,x.trim()]));
  function update(v) {
    const text = offerText(v);
    $('offerPreview').textContent = text || '写下交付内容和报价。';
    $('copyOffer').disabled = $('getOffer').disabled = !v.offer?.trim();
    $('counting').textContent = tally(v);
    $('draftState').textContent = drafts.has(a.id) ? '本页草稿尚未保存' : db.logs[a.id] ? '上次保存于 '+db.logs[a.id].updated : '';
  }
  update(v);
  form.oninput = () => {
    const data = state();
    drafts.set(a.id,data);
    form.elements.namedItem('offer').setCustomValidity('');
    update(data);
  };
  $('copyOffer').onclick = () => copy(offerText(state()));
  $('getOffer').onclick = () => download('服务说明-'+date()+'.txt',offerText(state()));
  if ($('copyAsk')) $('copyAsk').onclick = () => copy(a.ask);
  const check = () => {
    if (!state().offer) form.elements.namedItem('offer').setCustomValidity('请填写你打算交付的内容。');
    return form.reportValidity();
  };
  $('downloadPlan').onclick = () => {
    if (check()) download('试单笔记-'+safeFilename(a.title)+'.txt',report(a,{...state(),updated:date()}));
  };
  $('cancelPlan').onclick = () => {
    if (drafts.has(a.id) && !confirm('放弃这次尚未保存的内容？')) return;
    drafts.delete(a.id);
    location.hash = db.logs[a.id] ? 'log' : 'case/'+a.id;
  };
  form.onsubmit = ev => {
    ev.preventDefault();
    if (!check()) return;
    db.logs[a.id] = {...state(),updated:date()};
    drafts.delete(a.id);
    if (!db.pins.includes(a.id)) db.pins.unshift(a.id);
    save('笔记已保存');
    offsets.log = 0;
    location.hash = 'log';
  };
}

function logs() {
  const rows = all().filter(a=>db.logs[a.id]||drafts.has(a.id)).sort((a,b)=>
     (db.logs[b.id]?.updated||'').localeCompare(db.logs[a.id]?.updated||''));
  const list = rows.map(a=>{
    const v = db.logs[a.id];
    return `<article class="log">
      <a href="#case/${a.id}" tabindex="-1" aria-hidden="true">${art(a)}</a>
      <div>
        <p class="sub">${drafts.has(a.id)?'有未保存草稿 · ':''}${v?`${esc(v.updated)} 更新${v.check?' · '+esc(v.check)+' 复盘':''}`:'离开网页会丢失'}</p>
        <h2><a href="#case/${a.id}">${headline(a.title)}</a></h2>
        ${v?`<p>${esc(v.offer||v.plan||a.title)}${v.quote?' · '+esc(v.quote):''}</p>
          <p class="stats">报价 ${esc(v.askCount||'—')} 人 · 付款 ${esc(v.orders||'—')} 人 · ${esc(tally(v))}</p>
          ${v.next?`<p class="sub">下一步 · ${esc(v.next)}</p>`:''}`:''}
        <div class="row">${trialButton(a)}
          ${v?`<button class="text" data-export="${a.id}">导出已存笔记</button>`:''}
          <button class="text" data-remove="${a.id}">删除${v?'笔记':'草稿'}</button>
        </div>
      </div>
    </article>`;
  }).join('');
  main.innerHTML = `<section class="lead compact"><div><h1>试单笔记</h1></div><a class="outline" href="#home">挑选方向</a></section>
    ${list || '<section class="empty"><h2>暂无笔记</h2><p>打开案例，选择「起草试单计划」。</p><a href="#home" class="primary">浏览案例库</a></section>'}
    <section class="backups"><h2>备份与恢复</h2>
      <p>记录仅存于当前浏览器。换设备或清理数据前请导出 JSON。备份不含未保存的草稿。</p>
      <div class="row"><button class="outline" id="export">导出全部记录</button><button class="text" id="import">从备份恢复</button>
        <input id="load" type="file" accept=".json,application/json" hidden></div>
      <p class="sub" id="backupState" role="status"></p>
    </section>`;
  $('export').onclick = () => {
    download('有门生意-'+date()+'.json', JSON.stringify(db,null,2), 'application/json;charset=utf-8');
    $('backupState').textContent = '已生成 '+db.local.length+' 条个人线索、'+db.pins.length+' 个收藏和 '+Object.keys(db.logs).length+' 份笔记的备份。';
  };
  $('import').onclick = () => $('load').click();
  $('load').onchange = async e => {
    const input = e.target, file = input.files[0];
    if (!file) return;
    try {
      if (file.size > 8*1024*1024) throw Error('备份过大');
      const next = normalize(JSON.parse(await file.text()));
      if (page!=='log') return;
      const text = '备份中有 '+next.local.length+' 条个人线索、'+next.pins.length+' 个收藏和 '+Object.keys(next.logs).length+
        ' 份笔记。恢复将覆盖本浏览器现有记录，并清除未保存的草稿。确定继续？';
      if (!confirm(text)) return;
      db = next;
      drafts.clear();
      selected = [];
      save('恢复成功');
      render();
    } catch {
      notice('无法恢复，请选用本站导出的 JSON 备份。');
    } finally {
      input.value = '';
    }
  };
}

function editor(item) {
  const v = item || {cat:cats[1],hours:2,links:[]};
  modal(item ? '编辑个人线索' : '记一条线索',`<p class="sub">个人线索只保存在当前浏览器。请勿记录客户姓名、号码等敏感信息。</p>
    <form id="leadForm">
      <label>方向名称<input name="title" required maxlength="60" placeholder="例如替小店拍节日菜单" value="${esc(v.title)}"></label>
      <label>潜在买家与需求<textarea name="pitch" required maxlength="500" rows="3" placeholder="写下具体人群和场景">${esc(v.pitch)}</textarea></label>
      <div class="grid-inputs">
        <label>分类<span class="select"><select name="cat">${cats.slice(1).map(c=>`<option${v.cat===c?' selected':''}>${c}</option>`).join('')}</select></span></label>
        <label>模式<span class="select"><select name="mode"><option value="">待确定</option>${modes.map(m=>`<option${v.mode===m?' selected':''}>${m}</option>`).join('')}</select></span></label>
        <label>技能<input name="skill" maxlength="40" value="${esc(v.skill)}"></label>
        <label>准备时间（小时）<input name="hours" type="number" min="1" max="999" value="${v.hours}" required></label>
      </div>
      <label>原始来源<input type="url" name="url" placeholder="https://" maxlength="2000" value="${esc(v.links[0]?.[1])}"></label>
      <label>观察和待核实的证据<textarea name="evidence" maxlength="8000" rows="3">${esc(v.evidence)}</textarea></label>
      <label>接触第一批客户的渠道<input name="channel" maxlength="8000" value="${esc(v.channel)}"></label>
      <label>首份样品与试价<input name="test" maxlength="8000" value="${esc(v.test)}"></label>
      <p class="problem" id="leadError" role="alert"></p>
      <div class="row"><button type="submit" class="primary">保存线索</button><button type="button" class="text" data-close>取消</button>
      ${item?'<button type="button" class="text" id="removeLead">删除线索</button>':''}</div>
    </form>`);
  if (item) $('removeLead').onclick = () => {
    if (!confirm('同时删除这条线索和对应的试单笔记？')) return;
    const id = item.id;
    db.local = db.local.filter(a=>a.id!==id);
    db.pins = db.pins.filter(k=>k!==id);
    selected = selected.filter(k=>k!==id);
    delete db.logs[id];
    drafts.delete(id);
    pop.close();
    save('线索已删除');
    location.hash = 'home';
  };
  $('leadForm').onsubmit = ev => {
    ev.preventDefault();
    const data = Object.fromEntries(new FormData(ev.target));
    if (!data.title.trim() || !data.pitch.trim()) {
      $('leadError').textContent = '请填写名称和具体人群。';
      return;
    }
    if (data.url && !urlOkay(data.url)) {
      $('leadError').textContent = '请使用有效的 http 或 https 公开链接。';
      return;
    }
    const id = item?.id || 'local-'+Date.now();
    const lead = normalizeLead({...data,id,links:data.url?[['来源',data.url]]:[]});
    db.local = [lead,...db.local.filter(a=>a.id!==id)];
    pop.close();
    save('个人线索已保存');
    filters.home=fresh();
    if (item) render();
    else {
      previousList='home';
      location.hash='case/'+id;
    }
  };
}
function guide() {
  modal('收录标准与数据说明',`<p>本期于 2026 年 12 月 26 日整理。每个公开案例都附有出处，方便回到原文。价格、平台口径和销量以采集时页面为准，可能已发生变化。插图由 AI 生成，仅供示意。</p>
  <h3>五种公开依据</h3>
  <p>商家标价显示对外报价，平台销量是页面显示的累计售出件数。完成工单只记平台单位与完成状态。例如方方格子的 700 财富值没有公开人民币结算额。媒体访谈与团队自述注明时间，缺少独立财务核验。</p>
  <h3>首单试验</h3>
  <p>假设你已掌握相关技能，准备时间只估算制作首份样品的工时，不含寻找客户与后续交付。练习中的试单价、渠道和邀约均为编辑建议。实际回款由你自行记录。</p>
  <h3>你的记录</h3>
  <p>你增加的线索均注明「个人线索」，只存在当前浏览器。请在「试单笔记」中导出备份，换设备时可手动导入。导入将替换现有记录，请先备份。跨站点不自动同步。</p>`);
}
function render() {
  if (pop.open) pop.close();
  const next = location.hash.slice(1) || 'home';
  if (route !== next && route) offsets[route] = window.scrollY;
  const [section,id] = next.split('/');
  const lastPage=page;
  route=next;
  record=get(id);
  if (['home','saved','story','log','compare'].includes(section)) page=section;
  else if (['case','trial'].includes(section) && record) page=section;
  else page='home';
  if (page==='case' && ['home','saved','story','log','compare'].includes(lastPage)) previousList=lastPage;
  if (page==='case' && previousList==='compare' && selected.length<2) previousList='home';
  if (page==='compare' && ['home','saved','story'].includes(lastPage)) previousList=lastPage;
  if (page==='compare' && previousList==='compare') previousList='home';
  header();
  switch (page) {
    case 'home': case 'saved': browse(); break;
    case 'story': story(); break;
    case 'compare': compare(); break;
    case 'log': logs(); break;
    case 'case': detail(record); break;
    case 'trial': trial(record); break;
  }
  const name=page==='case' && record?.user ? '个人线索' : main.querySelector('h1')?.textContent;
  document.title=(name && name !== '有门生意' ? name+' · ' : '')+'有门生意 · 才华工坊';
  tray();
  if(lastPage) main.focus({preventScroll:true});
  const returnToList = ['case','trial','compare'].includes(lastPage) && ['home','saved','story','log','compare'].includes(page);
  window.scrollTo({top:returnToList?(offsets[route]||0):0,behavior:'instant'});
}
document.addEventListener('click',ev=>{
  const a = ev.target.closest('a');
  if (a?.getAttribute('href')==='#content') {
    ev.preventDefault();
    main.focus();
    return;
  }
  const button=ev.target.closest('button');
  if(!button)return;
  const d=button.dataset;
  if (d.pin) togglePin(d.pin);
  else if (d.compare) compareToggle(d.compare);
  else if (d.cat!==undefined) {
    filters[page].cat=cats[+d.cat];
    paintList();
    $('categories').children[+d.cat]?.focus({preventScroll:true});
  } else if(d.reset!==undefined) {
    filters[page]=fresh();
    browse();
    $('query').focus();
  } else if (d.close!==undefined) pop.close();
  else if (d.guide!==undefined) guide();
  else if (d.clearSelection!==undefined) {
    selected=[];
    if(page==='compare') location.hash='home';
    else {
      document.querySelectorAll('[data-compare]').forEach(b=>b.outerHTML=compareButton(get(b.dataset.compare)));
      tray();
      notice('已清空选择');
    }
  } else if (d.export) {
    const item=get(d.export);
    download('试单笔记-'+safeFilename(item.title)+'.txt',report(item,db.logs[item.id]));
  } else if (d.remove) {
    if (!confirm('删除这个方向的试单笔记和未保存草稿？原案例与收藏会保留。')) return;
    drafts.delete(d.remove);
    delete db.logs[d.remove];
    save('已移除试单笔记');
    render();
  }
});
$('close').onclick=()=>pop.close();
$('guide').onclick=guide;
$('add').onclick=()=>editor();
pop.onclose=()=>{if(previousTrigger?.isConnected) previousTrigger.focus({preventScroll:true})};
pop.onclick=ev=>{
  if(ev.target!==pop)return;
  const r=pop.getBoundingClientRect();
  if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) pop.close();
};
if ('scrollRestoration' in history) history.scrollRestoration='manual';
window.addEventListener('hashchange',render);
window.addEventListener('beforeunload',e=>{
  if (drafts.size) {e.preventDefault();e.returnValue=true}
});
render();
})();
