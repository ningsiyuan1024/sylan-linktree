/* Sylan · 订单合表。解析、校验、导出均在浏览器内完成。 */
(() => {
  'use strict';

  const LIMIT = Object.freeze({files:12, bytes:1048576, records:5000, total:30000, columns:24});
  const encoder = new TextEncoder();
  const fixtures = {
    regular: [
      '订单号,金额\nA1031,128\nA1032,86\nA1033,299.90',
      '订单号,金额\nA1032,86\nB2041,159\nB2042,238',
      '订单号,金额\nC3051,89.50\nC3052,177\nC3053,299'
    ],
    conflict: [
      '订单号,金额\nD1101,388\nD1102,129.50\nD1103,156',
      '订单号,金额\nD1101,368\nE1201,220',
      '订单号,金额\nF1301,92\nF1302,18.50\nF1302,18.50'
    ]
  };
  const labels = {
    valid:'有效', duplicate:'重复', mismatch:'金额冲突', missing:'缺订单号',
    idError:'单号异常', moneyError:'金额异常', invalid:'多项异常'
  };

  // Preserve physical source lines, including blank lines and quoted multi-line cells.
  function parse(text, allowTabs=false) {
    if (encoder.encode(text).byteLength > LIMIT.bytes) throw Error('每张表不能超过 1 MiB。');
    const input = text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
    if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(input)) throw Error('包含无法识别的控制字符，请使用 UTF-8 表格。');
    let delimiter = ',';
    if (allowTabs) {
      let quoted=false;
      for(let i=Math.max(0,input.search(/\S/));i<input.length&&input[i]!=='\n';i++){
        const char=input[i];
        if(char==='"')quoted=!quoted;
        if(!quoted&&(char===','||char==='\t')){delimiter=char;break;}
      }
    }
    let line=1, start=1, cell='', values=[], inside=false, afterQuote=false;
    let header=null, idCol=-1, amountCol=-1;
    const records = [];
    function commit() {
      if (!header) {
        header=values.map(v=>v.trim());
        if (header.some(v=>!v || /[\t\n]/.test(v) || v.length>80)) throw Error('列名须为 1 至 80 个字符，不能含换行或制表符。');
        if (new Set(header).size!==header.length) throw Error('列名不能重复。');
        idCol=header.indexOf('订单号');
        amountCol=header.indexOf('金额');
        if (idCol<0 || amountCol<0) throw Error('首行必须包含「订单号」和「金额」两列。');
      } else {
        if (values.length!==header.length) throw Error('第 '+start+' 行有 '+values.length+' 列，表头有 '+header.length+' 列。请检查分隔符。');
        if (records.length>=LIMIT.records) throw Error('每张表最多 5,000 行数据。');
        const id=values[idCol].trim(), raw=values[amountCol].trim();
        records.push({line:start,values,id,raw,cents:parseMoney(raw)});
      }
    }
    for (let i=0;i<=input.length;i++) {
      const c=input[i]??'\n';
      if (inside) {
        if (c==='"') {
          if (input[i+1]==='"') {cell+='"';i++;}
          else {inside=false;afterQuote=true;}
        } else {cell+=c;if(c==='\n')line++;}
        continue;
      }
      if (c===delimiter || c==='\n') {
        const blank=c==='\n'&&!values.length&&!cell.trim()&&!afterQuote;
        if (!blank) {
          if(values.length>=LIMIT.columns)throw Error('最多支持 24 列。');
          values.push(cell);
          if(c==='\n'){commit();values=[];}
        }
        cell='';afterQuote=false;
        if(c==='\n'){line++;start=line;}
      } else if (c==='"' && !cell && !afterQuote) inside=true;
      else if (c==='"'||(afterQuote&&!/\s/.test(c))) throw Error('第 '+line+' 行引号格式有误。');
      else if (!afterQuote) cell+=c;
    }
    if(inside)throw Error('第 '+start+' 行有未闭合的引号。');
    if (!header || !records.length) throw Error('请提供表头和至少一行订单。');
    return {header,records};
  }

  function parseMoney(value) {
    if (!/^(?:\d{1,9}|\d{1,3}(?:,\d{3}){1,2})(?:\.\d{1,2})?$/.test(value))return null;
    const [whole,fraction='']=value.replaceAll(',','').split('.');
    return Number(whole)*100+Number(fraction.padEnd(2,'0'));
  }
  // Max 30,000 × 99,999,999,999 cents < Number.MAX_SAFE_INTEGER.
  function money(cents, grouping=true) {
    const whole=Math.floor(cents/100);
    return (grouping?whole.toLocaleString('zh-CN'):String(whole))+'.'+String(cents%100).padStart(2,'0');
  }

  function source(name,text,allowTabs=false) {
    return {name,...parse(text,allowTabs)};
  }
  function sample(key) {
    return fixtures[key].map((data,i)=>source(['东店.csv','西店.csv','南店.csv'][i],data));
  }
  function uniqueNames(files) {
    const used=new Set();
    return files.map(f=>{
      let name=f.name,n=1;
      while (used.has(name))name=f.name+' ('+(++n)+')';
      used.add(name);
      return name===f.name?f:{...f,name};
    });
  }
  function merge(files,scope='across') {
    if (files.length>LIMIT.files)throw Error('一次最多核对 12 张表。');
    if (files.reduce((n,f)=>n+f.records.length,0)>LIMIT.total)throw Error('全部来源的行数合计不能超过 30,000。');
    const columns=new Set(files.flatMap(f=>f.header));
    if (columns.size>LIMIT.columns)throw Error('合并后最多支持 24 种列名。');
    const all=[], groups=new Map(), counts=Object.fromEntries(Object.keys(labels).map(x=>[x,0]));
    for (const file of files) {
      const localGroups=scope==='within'?new Map():groups;
      for(const input of file.records) {
        const row={...input,file,idx:all.length,status:'valid',group:null};
        all.push(row);
        const idIssue=!row.id?'missing':/[\t\r\n]/.test(row.id)?'idError':'';
        if(idIssue||row.cents===null) {
          row.status=idIssue?(row.cents===null?'invalid':idIssue):'moneyError';
          continue;
        }
        let group=localGroups.get(row.id);
        if(!group){group={members:[],mismatch:false};localGroups.set(row.id,group);}
        if(group.members.length && group.members[0].cents!==row.cents)group.mismatch=true;
        row.group=group;
        group.members.push(row);
      }
    }
    const valid=[],issues=[];
    let total=0,net=0,unreadable=0;
    for (const row of all) {
      if(row.group) {
        if(row.group.mismatch)row.status='mismatch';
        else if(row.group.members[0]!==row)row.status='duplicate';
      }
      counts[row.status]++;
      if(row.cents===null)unreadable++;
      else total+=row.cents;
      if(row.status==='valid'){valid.push(row);net+=row.cents;}
      else issues.push(row);
    }
    return {files,scope,all,valid,issues,counts,unreadable,total,net,excluded:total-net,
      extras:[...columns].filter(x=>x!=='订单号'&&x!=='金额')};
  }

  function explanation(row) {
    switch(row.status) {
      case 'valid':return row.group.members.length>1?'同号同额，按输入顺序保留首行。':'未发现重复记录，金额计入有效合计。';
      case 'duplicate':{
        const kept=row.group.members[0];
        return '同号同额，保留 '+kept.file.name+' 第 '+kept.line+' 行。本行不计入有效合计。';
      }
      case 'mismatch':return '同一订单号有多种金额，本组 '+row.group.members.length+' 行全部待核。请回查原始记录。';
      case 'missing':return '缺少订单号，无法查重。请补全订单号。';
      case 'idError':return '订单号中含换行或制表符，请修正原表。';
      case 'invalid':return '订单号为空或含不支持的字符，且金额格式有误。请核对这两列。';
      case 'moneyError':return '金额应为非负数字，整数不超过 9 位，小数不超过 2 位。请检查原始金额。';
    }
  }

  // Quote every field and make spreadsheet formula prefixes literal, including
  // full-width variants and invisible leading whitespace. CSV files never embed formulas.
  function csvCell(value) {
    let s=String(value??'');
    if (/^[\p{White_Space}\p{Cf}\p{Cc}]*[=+@\-−]/u.test(s.normalize('NFKC'))||/^[\t\r\n]/.test(s)) s="'"+s;
    return '"'+s.replaceAll('"','""')+'"';
  }
  const csvLine=values=>values.map(csvCell).join(',');
  function resultCSV(summary,group) {
    const columns=['订单号','金额','来源表','原始行','核对结果','说明'];
    const header=[...columns];
    for(const name of summary.extras){
      let unique=name;
      while(header.includes(unique))unique='原表·'+unique;
      header.push(unique);
    }
    const lines=[csvLine(header)];
    for(const row of summary[group]) {
      const extra=summary.extras.map(k=>row.values[row.file.header.indexOf(k)]??'');
      lines.push(csvLine([row.id,row.cents===null?row.raw:money(row.cents,false),row.file.name,row.line,labels[row.status],explanation(row),...extra]));
    }
    return '\uFEFF'+lines.join('\r\n')+'\r\n';
  }
  function makeReport(s,isExample=false) {
    const scope=s.scope==='across'?'跨表查重，所有表共用订单号。':'仅在每张表内查重，不同来源独立编号。';
    return [
      '订单合表 · 需求与验收说明'+(isExample?'（示例数据）':''),
      '',
      '处理范围',
      '合并 '+s.files.length+' 张表。以订单号为文本键，保留前导零，去掉首尾空白，区分大小写。金额单位为元，按分计算。',
      scope,
      '缺订单号、订单号含换行或制表符、金额不合规的行先列为异常。其余行按来源列表及原始行号顺序处理。同号同额仅保留首行，同号异额全部交经办人核对。',
      '',
      '交付文件',
      '分别导出有效订单与异常清单，保留来源、原始行号和核对说明。空清单可略。',
      '',
      '本次核对',
      '输入 '+s.all.length+' 行 = 有效 '+s.valid.length+' 行 + 异常 '+s.issues.length+' 行。',
      '其中重复 '+s.counts.duplicate+' 行，金额冲突 '+s.counts.mismatch+' 行，字段异常 '+(s.issues.length-s.counts.duplicate-s.counts.mismatch)+' 行。',
      '可读金额 '+money(s.total)+' 元 − 暂不计入 '+money(s.excluded)+' 元 = 有效合计 '+money(s.net)+' 元。',
      '另有 '+s.unreadable+' 行金额无法识别，已计入异常行数，不参与以上金额计算。',
      '',
      '验收',
      '经办人按来源和行号回查异常记录，用另一批同格式订单独立复跑。有效行加异常行须等于输入行，保留金额逐笔核对。修正原表后重新导入，复核后再交账。'
    ].join('\n');
  }

  if(typeof module!=='undefined' && module.exports) {
    module.exports={parse,parseMoney,money,source,fixtures,sample,uniqueNames,merge,explanation,csvCell,resultCSV,makeReport};
  }
  if(typeof document==='undefined')return;

  const $=id=>document.getElementById(id);
  const q=selector=>document.querySelector(selector);
  const el=(tag,content,style)=>{
    const node=document.createElement(tag);
    if(content!==undefined)node.textContent=content;
    if(style)node.className=style;
    return node;
  };
  const text=(id,content)=>{$(id).textContent=content;};
  const pressed=(node,value)=>node.setAttribute('aria-pressed',String(value));
  const svg=(name)=>{
    const node=document.createElementNS('http://www.w3.org/2000/svg','svg');
    const use=document.createElementNS(node.namespaceURI,'use');
    use.setAttribute('href','#i-'+name);
    node.setAttribute('aria-hidden','true');node.append(use);
    return node;
  };
  function popup(id){
    $(id).showModal();
    $(id).scrollTop=0;
  }
  function download(content,name,type='text/csv;charset=utf-8'){
    const blob=new Blob([content],{type});
    const a=el('a');
    a.href=URL.createObjectURL(blob);a.download=name;
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),15000);
  }

  const pageSize=10;
  const state={
    summary:merge([]),sample:'regular',filter:'all',source:null,
    page:1,importType:'file',pending:[],version:0,related:null,clearKind:''
  };
  const range=()=>q('input[name=range]:checked').value;
  const how=()=>q('input[name=how]:checked').value;
  const hasUserFiles=()=>!state.sample&&state.summary.files.length>0;
  let toastTimer;
  function notice(message) {
    clearTimeout(toastTimer);text('toast',message);
    toastTimer=setTimeout(()=>text('toast',''),3600);
  }
  function status(row){
    const tone=row.status==='valid'?'':(['duplicate','mismatch'].includes(row.status)?' held':' invalid');
    return el('span',labels[row.status],'status'+tone);
  }
  const origin=row=>row.file.name+' · 第 '+row.line+' 行';
  const amount=row=>row.cents===null?(row.raw||'空值'):money(row.cents);

  function resetView(){
    state.source=null;state.filter='all';state.page=1;$('query').value='';
  }
  function replaceData(next,key=null) {
    state.summary=next;state.sample=key;resetView();
    // Never retain previous rows in hidden dialogs or their event handlers.
    $('original').replaceChildren();$('related').replaceChildren();state.related=null;
    $('report').value='';text('reason','');text('rowTitle','订单记录');
    text('filterName','');text('clearInfo','');text('relatedTitle','');
    render();
  }
  function showSample(key) {
    replaceData(merge(sample(key),range()),key);
  }
  function render(){
    const s=state.summary;
    q('.sources').classList.toggle('custom',!state.sample);
    text('mode',state.sample?'内置示例':s.files.length?'本机数据':'尚未导入');
    $('examples').hidden=!state.sample;
    ['regular','conflict'].forEach(key=>pressed($(key),key===state.sample));
    $('getSample').hidden=!state.sample;
    $('restore').hidden=!!state.sample;
    $('clear').hidden=!hasUserFiles();
    $('fileList').replaceChildren();
    s.files.forEach((file,i)=>{
      const b=el('button',undefined,'file');
      b.title=file.name+' · 点击筛选此来源';
      pressed(b,file===state.source);
      b.append(svg('csv'),el('span',file.name),el('small',file.records.length+' 行'));
      b.addEventListener('click',()=>{
        state.source=state.source===file?null:file;state.page=1;
        updateRows();
      });
      $('fileList').append(b);
    });
    if(!s.files.length)$('fileList').append(el('p','选择文件或粘贴一张表。','hint'));
    text('rangeNote',s.scope==='across'?'所有表共用订单号。同号同额保留首行，同号异额整组待核。':'每张表独立编号。不同表中相同的订单号分别计入。');
    text('total',money(s.total));text('excluded',money(s.excluded));text('net',money(s.net));
    q('.balances').classList.toggle('long',s.total>=1000000000);
    $('track').classList.toggle('zero',!s.total);
    $('fill').style.width=(s.total?s.net/s.total*100:0)+'%';
    $('amountNotice').hidden=!s.unreadable;
    text('amountNotice',s.unreadable?'另有 '+s.unreadable+' 行金额无法识别，已列入异常，仅计算行数。':'');
    $('exportGood').disabled=!s.valid.length;
    $('exportBad').disabled=!s.issues.length;
    $('reportButton').disabled=!s.all.length;
    updateRows();
  }
  function updateRows(){
    const s=state.summary;
    const needle=$('query').value.trim().toLowerCase();
    const group=s.all.filter(r=>(!state.source||r.file===state.source)&&(!needle||
      r.id.toLowerCase().includes(needle)||r.file.name.toLowerCase().includes(needle)));
    const valid=group.filter(r=>r.status==='valid').length;
    text('allCount',group.length);text('validCount',valid);text('issueCount',group.length-valid);
    document.querySelectorAll('[data-filter]').forEach(b=>pressed(b,b.dataset.filter===state.filter));
    document.querySelectorAll('.file').forEach((b,i)=>pressed(b,s.files[i]===state.source));
    $('sourceFilter').hidden=!state.source;
    text('filterName',state.source?'仅筛选明细 · '+state.source.name:'');
    const selected=state.filter==='all'?group:group.filter(r=>(r.status==='valid')===(state.filter==='valid'));
    const pageCount=Math.max(Math.ceil(selected.length/pageSize),1);
    state.page=Math.max(1,Math.min(state.page,pageCount));
    const start=(state.page-1)*pageSize;
    const visible=selected.slice(start,start+pageSize);
    const fragment=document.createDocumentFragment();
    for (const row of visible) {
      const tr=el('tr');
      tr.dataset.idx=String(row.idx);
      const first=el('td');
      const id=el('button',row.id||'空单号','order');
      id.setAttribute('aria-haspopup','dialog');
      id.setAttribute('aria-label','查看 '+(row.id||'空单号')+' 的记录，'+origin(row));
      id.setAttribute('dir','auto');
      id.title='查看 '+(row.id||'空单号')+' 的原始记录';
      first.append(id,el('span',origin(row),'mobileOrigin'));
      const src=el('td',origin(row),'origin');src.title=src.textContent;
      const price=el('td',amount(row),row.cents>=1000000000?'value large':'value');price.title=price.textContent;
      const result=el('td',undefined,'outcome');result.append(status(row));
      tr.append(first,src,price,result);
      fragment.append(tr);
    }
    $('rows').replaceChildren(fragment);
    $('empty').hidden=!!visible.length;
    text('empty',!s.all.length?'导入数据后，这里会显示核对明细。':
      !group.length?'未找到对应的订单。请调整搜索词或来源。':
      state.filter==='issues'?'当前范围内没有异常记录。':'当前范围内没有有效订单。');
    const filtered=needle||state.source||state.filter!=='all';
    text('found',filtered?'匹配 '+selected.length+' 行，共 '+s.all.length+' 行':
      '输入 '+s.all.length+' 行 = 有效 '+s.valid.length+' 行 + 异常 '+s.issues.length+' 行');
    text('pagenum',state.page+' / '+pageCount);
    $('pages').hidden=pageCount===1;
    $('prev').disabled=state.page===1;$('next').disabled=state.page===pageCount;
  }

  function showOriginal(row) {
    if(!row)return;
    text('rowTitle',(row.id||'空单号')+' · '+labels[row.status]);
    text('reason',explanation(row));
    $('original').replaceChildren(el('dt','来源'),el('dd',row.file.name+' 第 '+row.line+' 行'));
    row.file.header.forEach((column,i)=>$('original').append(el('dt',column),el('dd',row.values[i]||'空值')));
    const members=row.group?.members||[];
    $('similar').hidden=members.length<2;
    $('related').replaceChildren();
    if(members.length>1){
      text('relatedTitle','同组记录 · '+members.length+' 行');
      state.related={members,picked:row,cursor:0};
      showRelated();
    }
    popup('rowDialog');
  }
  function showRelated(){
    const list=state.related;
    if(!list)return;
    list.members.slice(list.cursor,list.cursor+30).forEach(row=>{
      const li=el('li');
      li.append(el('span',origin(row),list.picked===row?'picked':''),el('span',amount(row)),status(row));
      $('related').append(li);
    });
    list.cursor+=30;
    $('moreRelated').hidden=list.cursor>=list.members.length;
  }

  function prepare(kind,files=[]) {
    state.importType=kind;
    $('importForm').reset();
    text('error','');$('apply').disabled=false;
    text('importTitle',kind==='file'?'导入 CSV':'粘贴表格');
    $('filePane').hidden=kind!=='file';$('pastePane').hidden=kind!=='paste';
    $('importMode').hidden=!hasUserFiles();
    if(kind==='paste') $('pasteName').value='粘贴表格 '+(hasUserFiles()?state.summary.files.length+1:1);
    selectFiles(files);
    updatePlan();
    popup('importDialog');
    if(kind==='paste')$('pasted').focus();
    else if(!files.length)$('pick').focus();
  }
  function selectFiles(files) {
    state.pending=Array.from(files);
    text('error','');
    $('pending').replaceChildren();
    text('pickerLabel',files.length?'重新选择文件':'选择 CSV 文件');
    if(files.length>LIMIT.files){
      state.pending=[];
      text('error','一次最多选择 12 份 CSV，请重新选择。');return;
    }
    for (const file of files) {
      const li=el('li');
      li.append(el('span',file.name),el('small',Math.ceil(file.size/1024)+' KiB'));
      $('pending').append(li);
    }
  }
  function updatePlan(){
    text('importPlan',state.sample?'本次导入将替换示例数据。':!hasUserFiles()?'核对仅在本机进行。':
      how()==='append'?'追加至当前的 '+state.summary.files.length+' 张表，一共最多 12 张。':'替换当前的全部数据。需要保留结果时请先导出。');
  }
  async function readFile(file) {
    if (!/\.csv$/i.test(file.name))throw Error('请选择扩展名为 .csv 的文件。');
    if(file.size>LIMIT.bytes)throw Error('文件超过 1 MiB。');
    const bytes=await file.arrayBuffer();
    let data;
    try {data=new TextDecoder('utf-8',{fatal:true}).decode(bytes);}
    catch {throw Error('请另存为 UTF-8 编码的 CSV 文件。');}
    return source(file.name,data);
  }
  async function applyImport(event) {
    event.preventDefault();
    if($('apply').disabled)return;
    const token=++state.version;
    text('error','');
    $('apply').disabled=true;$('pick').disabled=true;text('apply','正在核对');
    document.querySelectorAll('[name=how]').forEach(r=>r.disabled=true);
    try {
      const append=hasUserFiles() && how()==='append';
      const files=append?[...state.summary.files]:[];
      if(state.importType==='file'){
        if(!state.pending.length)throw Error('请先选择一份或多份 CSV 文件。');
        if(files.length+state.pending.length>LIMIT.files)throw Error('合并后不能超过 12 张表。请减少文件或替换现有数据。');
        for (const file of state.pending) {
          try {files.push(await readFile(file));}
          catch (e) {throw Error(file.name+' · '+e.message);}
          if(token!==state.version||!$('importDialog').open)return;
        }
      } else {
        const name=$('pasteName').value.trim();
        if(!name)throw Error('请给来源起一个名字。');
        files.push(source(name,$('pasted').value,true));
      }
      const result=merge(uniqueNames(files),range());
      if(token!==state.version||!$('importDialog').open)return;
      replaceData(result);
      $('importDialog').close();
      notice('已核对 '+result.all.length+' 行，发现 '+result.issues.length+' 行异常。');
    } catch (e) {
      if(token===state.version&&$('importDialog').open){
        text('error',e.message+' 未改变现有结果。');
        $('error').scrollIntoView({block:'nearest'});
      }
    } finally {
      if(token===state.version){
        $('apply').disabled=false;$('pick').disabled=false;text('apply','开始核对');
        document.querySelectorAll('[name=how]').forEach(r=>r.disabled=false);
      }
    }
  }

  document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
  $('rulesButton').onclick=()=>popup('rulesDialog');
  $('fileButton').onclick=()=>prepare('file');
  $('pasteButton').onclick=()=>prepare('paste');
  $('pick').onclick=()=>$('files').click();
  $('files').onchange=e=>{if(e.target.files.length)selectFiles(e.target.files);e.target.value='';};
  $('importMode').onchange=updatePlan;
  $('importForm').onsubmit=applyImport;
  $('importDialog').onclose=()=>{
    ++state.version;
    $('importForm').reset();$('pending').replaceChildren();
    state.pending=[];text('error','');$('pick').disabled=false;
    document.querySelectorAll('[name=how]').forEach(r=>r.disabled=false);
    $('apply').disabled=false;text('apply','开始核对');
  };
  function hasFiles(e){return e.dataTransfer&&Array.from(e.dataTransfer.types).includes('Files');}
  let dragTimer;
  function hideDrop(){
    $('dropHint').hidden=true;$('pick').classList.remove('hover');
    clearTimeout(dragTimer);
  }
  document.addEventListener('dragover',e=>{
    if(!hasFiles(e))return;
    e.preventDefault();
    if(!q('dialog[open]'))$('dropHint').hidden=false;
    else if($('importDialog').open&&state.importType==='file'&&!$('pick').disabled)$('pick').classList.add('hover');
    else {e.dataTransfer.dropEffect='none';return;}
    clearTimeout(dragTimer);
    dragTimer=setTimeout(hideDrop,450);
  });
  document.addEventListener('drop',e=>{
    hideDrop();
    if(!hasFiles(e))return;
    e.preventDefault();
    const files=Array.from(e.dataTransfer.files);
    if(!q('dialog[open]'))prepare('file',files);
    else if($('importDialog').open&&state.importType==='file'&&!$('pick').disabled)selectFiles(files);
  });
  $('regular').onclick=()=>showSample('regular');
  $('conflict').onclick=()=>showSample('conflict');
  $('getSample').onclick=()=>{
    const a=el('a');a.href='./'+state.sample+'.zip';
    a.download=(state.sample==='regular'?'订单重复':'金额冲突')+'-三店示例.zip';
    document.body.append(a);a.click();a.remove();
  };
  $('scope').onchange=()=>{
    const summary=merge(state.summary.files,range());
    replaceData(summary,state.sample);
    notice((summary.scope==='across'?'跨表查重':'仅表内查重')+' · 有效合计 '+money(summary.net)+' 元');
  };
  $('query').oninput=()=>{state.page=1;updateRows();};
  $('clearFilter').onclick=()=>{state.source=null;state.page=1;updateRows();$('query').focus();};
  document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
    state.page=1;state.filter=b.dataset.filter;updateRows();
  });
  $('rows').addEventListener('click',e=>{
    const tr=e.target.closest('tr');
    if(tr && (!e.detail||!window.getSelection()?.toString()))showOriginal(state.summary.all[Number(tr.dataset.idx)]);
  });
  $('rowDialog').onclose=()=>{state.related=null;$('related').replaceChildren();$('original').replaceChildren();};
  $('moreRelated').onclick=showRelated;
  function changePage(step) {
    state.page+=step;updateRows();
    q('.tableTop').scrollIntoView({block:'start'});
    $('rows').querySelector('button')?.focus({preventScroll:true});
  }
  $('next').onclick=()=>changePage(1);
  $('prev').onclick=()=>changePage(-1);
  function exportResult(group) {
    const s=state.summary;
    if(!s[group].length)return;
    const kind=group==='valid'?'有效订单':'异常清单';
    const file=(state.sample?'示例-':'')+kind+'-'+s[group].length+'行.csv';
    download(resultCSV(s,group),file);
    notice('已生成'+kind+'。在表格软件中导入时，请将订单号设为文本。');
  }
  $('exportGood').onclick=()=>exportResult('valid');
  $('exportBad').onclick=()=>exportResult('issues');
  $('reportButton').onclick=()=>{
    $('report').value=makeReport(state.summary,!!state.sample);
    text('copyStatus','');popup('reportDialog');
  };
  $('report').oninput=()=>text('copyStatus','');
  $('reportDialog').onclose=()=>{$('report').value='';};
  $('saveBrief').onclick=()=>{
    if(!$('report').value.trim()){text('copyStatus','请先填写说明。');return;}
    download('\uFEFF'+$('report').value,'订单合表-需求与验收说明.txt','text/plain;charset=utf-8');
  };
  $('copyBrief').onclick=async()=>{
    if(!$('report').value.trim()){text('copyStatus','请先填写说明。');return;}
    try{
      await navigator.clipboard.writeText($('report').value);
      text('copyStatus','已复制说明。');
    }catch{
      $('report').focus();$('report').select();
      text('copyStatus','说明已选中，请手动复制。');
    }
  };
  function askClear(kind){
    if(!hasUserFiles()){showSample('regular');return;}
    state.clearKind=kind;
    text('clearTitle',kind==='restore'?'恢复示例':'清空数据');
    text('clearInfo','这将移除本次导入的 '+state.summary.files.length+' 张表和核对结果。需要保留结果时，请先取消并导出。');
    text('confirmClear',kind==='restore'?'确认恢复':'确认清空');
    popup('clearDialog');
  }
  $('restore').onclick=()=>askClear('restore');
  $('clear').onclick=()=>askClear('clear');
  $('confirmClear').onclick=()=>{
    $('clearDialog').close();
    q('input[value=across]').checked=true;
    if(state.clearKind==='restore')showSample('regular');
    else replaceData(merge([]));
    $('fileButton').focus();
  };

  q('input[value=across]').checked=true;
  showSample(location.hash==='#conflict'?'conflict':'regular');
})();
