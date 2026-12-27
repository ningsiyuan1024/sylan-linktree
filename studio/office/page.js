'use strict';
const lessons={"buddy": {"name": "把一段周会记录拆成待办表", "how": ["复制练习到 WorkBuddy，要求区分已完成的事、接下来要做的事和待确认的信息。", "逐行检查负责人和期限。没有明确指派的任务保留「待确认」，不要猜一个人。", "回复「把待确认的部分写成一句群里能发的追问」，核对后再自行发送。"], "material": "周会记录 · 周一\n小陈已完成初稿。小许周三前核对库存。\n周五前更新商品页，负责人还没定。", "prompt": "只根据记录，按任务、负责人、期限、原文依据四列列出未完成事项。缺失信息标「待确认」。另起一行列出已完成事项，不要自行补充日期。", "expected": "两项待办。小许在周三前核对库存，周五前的商品页更新缺负责人。小陈的初稿应归入已完成。", "tool": "WorkBuddy", "label": "周会纪要", "slug": "meeting-actions"}, "doubao": {"name": "用两天的数据写一份门店日报", "how": ["把两天的数据和提示词粘贴到豆包，先要求列出计算过程。", "核对变化率的分母是否用了前一天的数值。把总额除以订单量，再核对客单价。", "追问「把日报改成三句话，删掉数据没有证明的原因」，对照原记录复查。"], "material": "门店经营记录 · 同一口径\n周一　成交 40 单，成交额 3,200 元。\n周二　成交 48 单，成交额 3,600 元。", "prompt": "比较周二和周一的订单量、成交额和客单价，附上算式及变化率。写一份 80 字以内的门店日报，区分事实和待核实的原因，不推测促销或客流。", "expected": "订单量增加 20%，成交额增加 12.5%，客单价从 80 元降至 75 元，降幅 6.25%。记录不足以说明原因。", "tool": "豆包", "label": "门店日报", "slug": "shop-report"}, "qwen": {"name": "分清重复订单和金额冲突", "how": ["把练习复制到千问。先约定订单号在三家店之间唯一，金额以元计。", "要求保留每条记录的来源，检查重复行是否只保留第一次，金额冲突是否全部转人工复核。", "检查异常行是否计入了总额，再用页面上方的合表工具换一组数据试试。"], "material": "东店　A01 100 元，A02 80 元\n西店　A01 100 元，B03 50 元\n南店　A02 90 元，C04 60 元", "prompt": "按原顺序列出门店、订单号、金额和核对结果。订单号跨店唯一。同号同额仅保留首行，其余标重复。同号异额全部标金额冲突。只汇总有效记录，并核对输入行数。", "expected": "6 行输入，3 行有效，共 210 元。西店 A01 为重复行，两条 A02 均为金额冲突，不能计入有效金额。", "tool": "千问", "label": "订单查重", "slug": null}, "events": {"name": "从两封邮件里找出排期冲突", "how": ["将两封模拟邮件作为一个上下文交给 WorkBuddy，保留各自的发件人和收件时间。", "对照每封邮件的约束，检查最新消息能不能直接覆盖此前的安排。", "把回复改成两句发给项目负责人的确认请求，保留待确认时间，不自动发信。"], "material": "周二 10:00 · 小申\n周四 14:00–15:00 做产品评审，评审人小方和小吴必须一起参加。\n\n周二 16:25 · 小方\n周四 13:30–14:30 有客户演示，14:30 后有时间。小吴的时间我还没问。", "prompt": "提取原定时间、必要出席人、冲突时段和潜在替代方案。假设评审时长不变。尚未确认的时间不得写成已确定。给项目负责人起草两句话，仅输出文稿。", "expected": "14:00–14:30 冲突。可建议改到 14:30–15:30，小吴能否延后半小时尚未确认。保留一小时的评审时长。", "tool": "WorkBuddy", "label": "排期冲突", "slug": "schedule-conflict"}, "refund": {"name": "把售后留言整理成跟进清单", "how": ["把留言和提示词一起发给豆包。请它先按工单号合并，保留追问与更正。", "检查客户是否真的收到退款，分清已申请、已受理与已到账。", "让它把每一项缺失的信息整理成对客服同事的一句追问。"], "material": "R18 周一 10:00　客户申请退款，未给出原因。\nR21 周一 11:15　客户说外箱破了，想换一件。\nR18 周一 16:10　平台确认已受理，尚未核对到账情况。\nR21 周二 09:00　客户补充照片，客服还没确认换货。", "prompt": "按工单号给出客户诉求、最新进展、未确认项、下一步四列，保留时间依据。不要推测原因、到账日或换货结果。", "expected": "两张工单。R18 退款已受理，需核对到账情况。R21 已补照片，等待确认换货。两项均不能标记完成。", "tool": "豆包", "label": "售后跟进", "slug": "case-followup"}, "spec": {"name": "逐条比对两版交付要求", "how": ["把旧稿和新稿交给千问，给每条差异标明依据。", "先比较工作量，再比较时间和交付格式。", "若新稿没提到旧版条款，单独列入确认清单，不擅自删除。"], "material": "旧稿 · 周一\n交付 12 张竖版产品图，周五 18:00 前提供 JPG。含一轮修改。\n\n新稿 · 周三\n交付 10 张竖版产品图和 3 张方图，周四 18:00 前提供 JPG 和源文件。", "prompt": "按范围、期限、格式、修改次数逐项对照旧稿与新稿，计算数量差。列出需客户书面确认的事项。不要默认未提的条款已取消。", "expected": "总量从 12 张变为 13 张。少 2 张竖图，新增 3 张方图。期限提前一天，新增源文件。确认是否仍含一次修改，以及新增工作量和提前交稿如何处理。", "tool": "千问", "label": "版本比对", "slug": null}};
const review=pick('#review'),bill=pick('.bill'),tbody=pick('.bill tbody'),allRows=allNodes('.bill tbody tr');
review.onclick=()=>{
 const on=review.getAttribute('aria-pressed')==='false';review.setAttribute('aria-pressed',String(on));review.textContent=on?'显示全部':'只看异常';
 bill.classList.toggle('review',on);
 allRows.forEach(row=>row.hidden=on&&row.dataset.status==='保留');
 pick('#count').textContent=on?'2 行冲突，1 行重复':'5 行有效，合计';pick('#sum').textContent=on?'待核对':'¥616.00';
};
let current='buddy';
function showLesson(code){
 if(!Object.hasOwn(lessons,code))return;
 current=code;const v=lessons[current];
 allNodes('#choose button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.code===code)));
 pick('#tool').textContent=v.tool;pick('#lesson-name').textContent=v.name;
 const available=['buddy','doubao','events','refund'].includes(code)
 const skill=pick('#skill')
 skill.hidden=!available
 pick('#paper').hidden=!available
 pick('#useSkill').hidden=!available
 if(available){skill.href='skills/'+v.slug+'.zip';skill.download=v.slug+'.zip'}
 else {skill.removeAttribute('href');skill.removeAttribute('download')}
 pick('#steps').replaceChildren(...v.how.map(s=>{let li=document.createElement('li');li.textContent=s;return li}));
 for(const k of ['material','prompt','expected'])pick('#'+k).textContent=v[k];
 allNodes('#lesson details').forEach(d=>d.open=false);
}
const currentKey=()=>location.hash.split('/')[1]||'buddy';
showLesson(Object.hasOwn(lessons,currentKey())?currentKey():'buddy');
pick('#choose').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 showLesson(b.dataset.code);
 history.replaceState(null,'','#practice/'+b.dataset.code);
 if(matchMedia('(max-width:800px)').matches)pick('#practice').scrollIntoView({block:'start'})
};
function direct(){if(location.hash.startsWith('#practice/')){showLesson(currentKey());pick('#practice').scrollIntoView({block:'start',behavior:'instant'})}}
direct();addEventListener('hashchange',direct);
const example=v=>v.material+'\n\n'+v.prompt;
pick('#copy').onclick=()=>copyText(example(lessons[current]),'材料与提示词已复制');
pick('#paper').onclick=()=>{
 if(pick('#paper').hidden)return;
 const v=lessons[current];
 saveText(v.label+'-'+v.tool+'.md',['# '+v.name+' · '+v.tool,...v.how.map((s,i)=>(i+1)+'. '+s),'## 模拟材料与提示词',example(v),'## 对照答案',v.expected].join('\n\n'),'text/markdown;charset=utf-8')
};
pick('#copy-brief').onclick=()=>{
 const input=['raw','work','test'].map(k=>pick('#'+k)),bad=input.find(el=>!el.value.trim());
 pick('#brief-alert').hidden=!bad;
 if(bad){bad.focus();return}
 copyText(input.map((el,i)=>['输入材料','现有操作','验收条件'][i]+'\n'+el.value.trim()).join('\n\n'),'已复制')
};
