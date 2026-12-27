'use strict';
const covers=allNodes('[data-exhibit]'),selectors=allNodes('[data-turn]');
function switchTo(i){
 covers.forEach((link,j)=>{
  link.style.setProperty('--z',String((j+3-i)%3));
  link.setAttribute('aria-hidden',String(j!==i));
  link.tabIndex=j===i?0:-1;
  selectors[j].setAttribute('aria-pressed',String(i===j));
 });
}
selectors.forEach((s,i)=>s.onclick=()=>switchTo(i));switchTo(0);
let start=null;const box=pick('#exhibit');
box.addEventListener('touchstart',e=>{const t=e.touches[0];start={x:t.clientX,y:t.clientY}},{passive:true});
box.addEventListener('touchend',e=>{
 if(!start)return;const t=e.changedTouches[0]; const x=t.clientX-start.x,y=t.clientY-start.y;start=null;
 if(Math.abs(x)>50&&Math.abs(x)>1.5*Math.abs(y)){
  const i=selectors.findIndex(el=>el.getAttribute('aria-pressed')==='true');
  switchTo((i+(x<0?1:2))%3);
 }
},{passive:true});
const defaults=[
 ['北京半日散步路线，含一张地图和一份雨天备选','4','120','30','确认需求后 3 天内交付，含一次路线调整'],
 ['六张漫展照片后期，含基础调色和一张特效精修','3','90','15','收到原图后 2 天内交付，含一轮集中修改'],
 ['合并三份门店订单，附有效明细、冲突表和核对摘要','2.5','120','0','收到脱敏数据后 2 天内交付，按原表头复核一次']
];
const types=allNodes('[data-type]'),fields=['job','hours','rate','cost','scope'].map(id=>pick('#'+id)),drafts=defaults.map(x=>[...x]),[job,hour,rate,cost,scope]=fields;
const money=n=>'¥'+(n/100).toLocaleString('zh-CN',{maximumFractionDigits:2,minimumFractionDigits:n%100?2:0});
const cents=input=>Math.round(input.valueAsNumber*100);
let activeType=0,copy='',amount=0;
function writeQuote(){
 const invalid=fields.some(el=>!el.value.trim()||!el.validity.valid);
 amount=invalid?0:Math.round(cents(hour)*cents(rate)/100)+cents(cost);
 const invalidLine=invalid||amount<1;
 pick('#deliver').textContent=job.value.trim()||'请填写交付内容';pick('#due').textContent=scope.value.trim();
 pick('#formula').textContent=invalidLine?'试算金额':hour.valueAsNumber+' 小时 × '+money(cents(rate))+' ＋ '+money(cents(cost));
 pick('#sum').textContent=invalidLine?'—':money(amount);
 const warning=pick('#warning');warning.hidden=!invalidLine;
 warning.textContent=invalid?'请补全交付内容和范围。工时须大于 0，时薪和成本不能为负，数字最多保留两位小数。':'合计金额至少为 0.01 元。';
 for(const button of allNodes('.ticket button'))button.disabled=invalidLine;
 copy=invalidLine?'':[job.value.trim(),scope.value.trim(),'本次报价　'+money(amount)].join('\n');
}
function swap(i){
 drafts[activeType]=fields.map(el=>el.value);activeType=i;
 types.forEach((v,j)=>v.setAttribute('aria-pressed',String(i===j)));
 fields.forEach((f,j)=>f.value=drafts[i][j]);writeQuote()
}
types.forEach((b,i)=>b.onclick=()=>swap(i));
pick('#sheet').addEventListener('input',writeQuote);
pick('#sheet').onsubmit=e=>e.preventDefault();
pick('#issue').onclick=()=>copyText(copy,'已复制客户版报价，未包含时薪与成本');
pick('#save').onclick=()=>saveText('报价草稿.txt',copy);
pick('#print').onclick=()=>window.print();
writeQuote();addEventListener('pageshow',writeQuote);
