"use strict";
const groups={
 service:['服务类型',['设计 / 品牌 / 视觉','文案 / 内容 / 选题','咨询 / 策略 / 诊断','运营 / 增长 / 投放','剪辑 / 拍摄 / 短视频','开发 / 自动化 / 技术','其他服务'],0],
 rate:['你做的事，参考时薪是多少',['有人给清楚任务，你负责做完：约 ¥80/小时','你能独立交付成品：约 ¥150/小时','你能帮客户少走弯路：约 ¥300/小时','客户买你的判断和方案：约 ¥500/小时','我自己填'],1],
 skill:['你的能力交付档位',['刚入行，还在学','能独立完成项目','能替客户做判断','行业里有口碑'],1],
 complexity:['这单的工作复杂度',['简单，照着做就行','常规，需要独立交付','复杂，要拆方案','很复杂，多方协调'],1],
 client:['目标客户类型',['个人 / 熟人','小团队 / 创业公司','成熟公司','高预算品牌'],1],
 rush:['紧急排期程度',['正常排期','加急','极急，影响其他安排'],0],
 edits:['承诺包含的修改轮数',['1 轮','2 轮','3 轮','3 轮以上'],1],
 comm:['预估沟通对接成本',['低：一个人说了算','中：要来回确认','高：几个人审','很高：需求经常变'],1],
 risk:['不确定性风险成本',['低：做什么很清楚','中：有些要边做边定','高：周期长，结果不确定','很高：需求还没定，别直接报总价'],1]
};
const hints=['设计类项目先确认源文件、授权范围和修改轮次。','先确认篇幅、渠道和修改轮次。','先确认咨询时长与后续支持。','先确认运营周期和交付指标。','先确认成片时长与素材范围。','先确认功能范围与维护周期。','先确认服务范围与交付方式。'];
const steps=['基础工时','项目系数','隐性成本','报价结果'];
const defaultPricing=()=>({step:0,project:'',customRate:150,days:6,daily:4,extra:4,budget:'',scope:'',payment:'',delivery:'',...Object.fromEntries(Object.entries(groups).map(([key,group])=>[key,group[2]]))});
let quote=load('pricing-state')||defaultPricing();
const money=n=>'¥'+n.toLocaleString('zh-CN',{maximumFractionDigits:2});
function calculate(q) {
 const value=key=>Number(q[key]);
 const hours=value('days')*value('daily')+value('extra');
 const rate=[80,150,300,500,value('customRate')][value('rate')];
 const base=hours*rate*[0.85,1,1.25,1.5][value('skill')];
 const factors={complexity:[0.95,1,1.2,1.45],client:[1,1.1,1.2,1.35],rush:[1,1.25,1.5],edits:[1,1.08,1.16,1.3],comm:[1,1.06,1.15,1.25],risk:[1,1.04,1.18,1.35]};
 const total=Object.entries(factors).reduce((sum,[key,list])=>sum*list[value(key)],base);
 const round=n=>{const unit=n>=1000?100:n>=100?10:0.01;return Math.round(n/unit)*unit};
 const adjustedRate=rate*[0.85,1,1.25,1.5][value('skill')];
 let sum=base;
 const breakdown=Object.entries(factors).map(([key,list])=>{
   const prev=sum,mult=list[value(key)];sum*=mult;
   return [key,mult,sum-prev];
 });
 return {base,rate,hours,adjustedRate,low:round(total*.83),mid:round(total),high:round(total*1.28),breakdown,total}
}
function group(key){
 const [label,items]=groups[key];
 return `<fieldset><legend>${label}</legend><div class="choices ${key==='edits'?'short':''}">${items.map((item,i)=>`<label class="choice"><input type="radio" name="${key}" value="${i}" ${i===quote[key]?'checked':''}>${item}</label>`).join('')}</div></fieldset>`;
}
function input(key,title,min,max,unit){
 return `<label>${title}<span class="number"><input type="number" inputmode="decimal" step="any" min="${min}" max="${max}" name="${key}" required value="${escapeHTML(quote[key])}"><span>${unit}</span></span></label>`;
}
function ledger(){
 const c=calculate(quote);
 return `<div class="row">${img('coin')}<h2>${quote.step===3?'合理价':'预估报价'}</h2></div>
 <strong class="money">${money(c.mid)}</strong>
 <div class="spread"><span>预计工时</span><b>${+c.hours.toFixed(2)} 小时</b></div>
 <div class="spread"><span>调整后时薪</span><b>${money(c.adjustedRate)}</b></div>
 <div class="spread"><span>时间参考价</span><b>${money(c.base)}</b></div>
 <div class="divider">${c.breakdown.map(([key,mult,diff],i)=>`<div class="spread sub"><span>${['复杂度','客户类型','排期','修改','沟通','风险'][i]} × ${mult}</span><b>${diff>=0?'+':''}${money(diff)}</b></div>`).join('')}</div>
 <small>按顺序逐项相乘，最终金额取整。时薪和系数仅用于试算。</small>`
}
function results(){
 const c=calculate(quote);
 return `<h2>${escapeHTML(quote.project)}</h2>
 <div class="heroPrice">${img('coin')}<div>参考报价<strong class="money">${money(c.mid)}</strong></div></div>
 <div class="cols"><div class="slot"><span>保守价</span><strong class="money">${money(c.low)}</strong></div><div class="slot"><span>进取价</span><strong class="money">${money(c.high)}</strong></div></div>
 <p class="notice">${quote.risk===3?'范围还没确定。建议先约一次需求梳理，再谈固定总价。':hints[quote.service]+' 当前包含 '+groups.edits[1][quote.edits]+'修改。'}</p>
 <div class="slot stack"><h3>客户预算</h3>
 <label class="number"><input aria-label="客户预算" type="number" inputmode="decimal" name="budget" min="0" step="any" placeholder="输入预算" value="${escapeHTML(quote.budget)}"><span>元</span></label><p id="advice" aria-live="polite"></p></div>
 <details class="stack" id="client"><summary>客户报价单 · 编辑后导出</summary>
 ${[['scope','交付内容','如 3 张主视觉和 1 份源文件'],['delivery','交付时间','如 首款到账后 6 个工作日'],['payment','付款安排','如 签约与验收各付一半']].map(([key,name,hint])=>`<label>${name}<input name="${key}" maxlength="200" placeholder="${hint}" value="${escapeHTML(quote[key])}"></label>`).join('')}
 <label>对外报价（元）<input aria-label="对外报价" name="offer" min="0" max="100000000000000" step="any" type="number" value="${escapeHTML(quote.offer??c.mid)}"></label>
 <pre class="preview slot" id="clientText"></pre>
 <div class="actions"><button type="button" data-copy>复制</button><button type="button" id="downloadOffer">下载文本</button></div></details>
 <div class="actions"><button type="button" id="back">修改条件</button><button class="primary" id="offer" type="button">生成报价单</button></div>`;
}
function clientPreview(){
 const c=calculate(quote),budget=Number(quote.budget);
 const note=$('#advice');
 note.hidden=!quote.budget;
 if(quote.budget){
  const capacity=+(Math.floor(10*budget*c.hours/c.total)/10).toFixed(1);
  note.textContent=budget<0?'请填写有效预算。':quote.risk===3?'需求还有变动，先确认交付清单和验收节点。':
   budget<c.mid?`与合理价相差 ${money(c.mid-budget)}。按相同系数折算，预算可覆盖约 ${capacity} 小时。${quote.edits>0?'可先把修改限制在 1 轮，':'可先减少交付件数，'}${budget<c.low?'将核心交付以外的工作另行报价。':'与客户确认哪些工作可以延后。'}`:
   budget>=c.high?'预算达到进取价。可以单列可选增值服务，让客户决定要不要加。':'预算可覆盖合理价。建议先按合理价沟通，约定额外修改的费用。';
 }
 $('#clientText').textContent=[quote.project+' · 项目报价单','服务类型  '+groups.service[1][quote.service],'交付内容  '+(quote.scope.trim()||'双方待确认'),'交付时间  '+(quote.delivery.trim()||'双方待确认'),'含修改  '+groups.edits[1][quote.edits],'付款安排  '+(quote.payment.trim()||'双方待确认'),(quote.risk===3?'预估费用（范围待确认）':'项目报价')+'  '+(quote.offer===''?'待确认':money(Number(quote.offer??c.mid))),'超出约定范围的工作另行协商。'].join('\n')
}
function rememberQuote(){
 save('pricing-state',quote);
 recent(quote.project.trim()||'新项目',quote.step===3?money(calculate(quote).mid):steps[quote.step])
}
function wizard(){
 const i=quote.step;
 let fields=[
 `<label>项目名称<input name="project" maxlength="60" required placeholder="如 小红书运营项目" value="${escapeHTML(quote.project)}"></label>
 ${group('service')}<small class="notice" id="hint"></small>
 ${group('rate')}<div id="custom">${input('customRate','自定义时薪',0.01,1e6,'元')}</div>
 ${group('skill')}<small>按承担的交付责任调整时薪，四档分别乘以 0.85、1、1.25、1.5。</small>
 <div class="cols">${input('days','预计做几天',0.01,3650,'天')}${input('daily','每天投入',0.01,24,'小时')}</div>${input('extra','额外预留时间（沟通与收尾）',0,10000,'小时')}`,
 group('complexity')+group('client')+group('rush'),group('edits')+group('comm')+group('risk')
 ][i]??results();
 main.innerHTML=`<section class="frame work">
 ${heading('才华报价器',i===3?'项目报价结果':'第 '+(i+1)+' 步 / 共 3 步','<button id="restart" class="chip">重算</button>')}
 <nav class="tabs" aria-label="计算步骤">${steps.map((s,n)=>`<button data-step="${n}" aria-pressed="${i===n}" ${n>=i?'disabled':''}>${s}</button>`).join('')}</nav>
 <div class="liveSum" id="mini" hidden></div><div class="shop">
 <form class="stack" id="wizard">${fields}
 ${i<3?`<div class="actions">${i?'<button type="button" id="back">上一步</button>':''}<button class="hot">${i===2?'计算报价区间':'下一步'}</button></div>`:''}</form>
 <aside class="slot stack" id="ledger"></aside></div></section>`;
 const form=$('#wizard');
 const move=step=>{quote.step=step;rememberQuote();wizard();freshView()};
 function sync(){
  if(!i){
   $('#hint').textContent=hints[quote.service];$('#custom').hidden=quote.rate!==4;
   form.elements.customRate.disabled=quote.rate!==4
  }
  const invalid=$$('input[type=number]:enabled').some(el=>!el.validity.valid);
  $('#ledger').innerHTML=invalid&&i<3?'<p>请检查工时和时薪的输入范围。</p>':ledger();
  if(i===3)clientPreview();
  else{
   const c=calculate(quote);
   $('#mini').hidden=false;
   $('#mini').innerHTML=img('coin')+(invalid?'请检查工时和时薪':'预估报价 <b>'+money(c.mid)+'</b><span class="right">'+(+c.hours.toFixed(2))+' 小时</span>')
  }
 }
 form.oninput=e=>{
  const el=e.target;
  if(!el.name)return;
  quote[el.name]=el.type==='radio'?Number(el.value):el.value;
  if(i<3)delete quote.offer;
  el.setCustomValidity('');sync();rememberQuote();
 };
 form.onsubmit=e=>{
  e.preventDefault();
  if(i===3)return;
  if(!i&&!quote.project.trim()){form.elements.project.setCustomValidity('请先填写项目名称');form.elements.project.reportValidity();return}
  move(i+1)
 };
 $$('[data-step]').forEach(btn=>btn.onclick=()=>move(Number(btn.dataset.step)));
 if(i)$('#back').onclick=()=>move(i-1);
 $('#restart').onclick=()=>resetPrompt(()=>{quote=defaultPricing();save('pricing-entry',null);save('pricing-state',null);wizard();freshView()},'当前报价将被清空，请先保存要保留的报价单。');
 if(i===3){
  $('#offer').onclick=()=>{$('#client').open=true;$('#client').scrollIntoView({block:'start'});form.elements.scope.focus({preventScroll:true})};
  $('[data-copy]').onclick=()=>{if(form.reportValidity())copyText($('#clientText').textContent)};
  $('#downloadOffer').onclick=()=>{if(form.reportValidity())download(quote.project+'-报价单.txt',$('#clientText').textContent)};
 }
 sync()
}
wizard();
