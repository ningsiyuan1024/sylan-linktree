"use strict";
// Each signal is counted at most once per round. A sentence may support several attributes.
const talents=[
 ['洞察','线索研究员',/分析|验证|数据|实验|推导|模型|研究|判断|规律|逻辑|信息|定位问题|对比|复盘|拆解|细节|找出|调研|抓住|关键|推理|原理|原因|本质|比较|为什么|区别|方向|选择|思考|读书|阅读|洞察|学习|策略|观察|调查|路线|research|insight/i,'识别影响结果的关键细节','从杂乱的信息里找出关键差异，再用事实检验猜想','把下一个想法拆成三个假设，找一条可能推翻它的证据','你是怎样发现别人没注意到的细节的？','你最先找到了什么线索？'],
 ['创造','灵感设计师',/美感|颜色|原创|风格|设计|原型|制作|搭建|产品|创作|界面|画|视频|剪辑|摄影|拍|编程|写代码|做饭|灵感|创意|音乐|唱|艺术|海报|视觉|发明|审美|造型|美术|创造|工具|作品集|写歌|小说|图|design|code/i,'把抽象想法做出形状','通过作品、画面或工具，让旁人看见你的想法','把一个点子做成两版样稿，请三个人各选一版并说说理由','如果只保留作品的一处设计，你会留下什么？','你动手改了哪里？'],
 ['行动','原型开拓者',/行动|推进|上线|执行|尝试|动手|开始做|坚持|训练|跑步|攀岩|运动|做出|实现|开发|编程|代码|验证|测试|练习|完成|挑战|比赛|解决|落地|卖出|变现|创业|交付|快速|赚|实践|试用|搭建|实验|demo/i,'快速尝试并拿到反馈','把迟迟没有进展的事情拆成一次小实验，先做出第一版','在两天内交付一个最小样品，记录试用者第一个卡住的地方','是什么让你决定先迈出那一步？','你实际完成的第一步是什么？'],
 ['共情','需求观察者',/倾听|陪伴|访谈|安慰|支持|共情|理解|需求|情绪|照顾|沟通|对方|感受|安抚|耐心|朋友|同理|关系|咨询|体会|用户|体谅|倾诉|聊天|心事|心理|情感|开导|顾虑|帮助/i,'听出没有被说出口的需求','先弄清对方真正担心什么，再为具体的人调整方案','约两个人各聊十分钟，用对方的原话写一份需求清单，再请他们确认','你从哪里听出对方真正关心的事？','对方哪句话改变了你的做法？'],
 ['表达','故事编织者',/讲解|科普|写作|解释|表达|教学|分享|讲|写|教|说清|明白|文案|演讲|视频|播客|演出|故事|传播|内容|自媒体|笔记|文档|培训|文章|课程|沟通|发帖|描述|比喻|编辑|表演|演示|叙述/i,'把复杂的事情讲得容易理解','从听众熟悉的经验出发，让一个陌生概念变得具体','把一个难懂的概念写成三百字教程，看看第一次接触的人能否照着完成','你用了什么例子让人一下就懂了？','你是怎么把它讲清楚的？'],
 ['组织','团队主理人',/协调|组织|带队|团队|召集|分工|推动|管理|活动|安排|规划|次序|秩序|领导|流程|排期|计划|策划|整合|资源|整理|协作|清单|模板|结构|社群|统筹|分类|聚会|运营|带人|旅行|旅游|攻略|表格|带领/i,'把混乱的任务和资源理出次序','梳理谁需要什么、谁负责哪一步，让合作顺利推进','把最近一次合作整理成一页清单，交给另一个人独立走一遍','大家最容易卡在哪个环节？','你最先安排了哪一件事？']
];
// Name roster from AI Talent Career Copilot. The practice prompts are editorial suggestions.
const mentors=[
 ['可可·香奈儿',1,0,'去掉多余装饰','给同一件作品做一次减法，直到剩下的元素都在传达主题。'],
 ['萨拉·布雷克里',2,3,'把日常不便做成样品','从最近一次凑合使用的东西开始，做一件自己愿意反复用的样品。'],
 ['纳瓦尔',0,4,'沉淀独特经验','将你经常给朋友的建议写成一份任何人都能查阅的指南。'],
 ['埃隆·马斯克',2,0,'拆掉默认前提','挑一个常被认为太贵的步骤，逐项估算材料和时间，再试一版新做法。'],
 ['梅兰妮·珀金斯',1,3,'为新手降低门槛','把熟练操作做成可套用的模板，看新手能否独立完成。'],
 ['惠特尼·沃尔夫·赫德',3,2,'重新设计互动规则','找到让参与者犹豫的一个时刻，换一种发起对话的方式试试。'],
 ['史蒂夫·乔布斯',1,4,'让产品自己讲故事','用一段简短演示展示前后变化，删掉需要反复解释的步骤。'],
 ['蕾哈娜',1,2,'照顾被忽略的使用场景','请一个很少被同类产品照顾到的人试用，按反馈做出新版本。'],
 ['金·卡戴珊',4,2,'从关注走向试用','把受众提问最多的一条内容，做成一件可以直接试用的作品。'],
 ['艾米丽·魏斯',4,3,'从读者对话中选题','整理读者反复出现的提问，用一篇具体案例作答。'],
 ['维吉尔·阿布洛',1,5,'跨领域重组','邀请一位不同领域的伙伴交换素材，为同一主题各做一版。'],
 ['西蒙·波特·雅克姆斯',4,1,'让人记住一个场景','用一个出人意料的场景呈现作品，让朋友复述他们记住的画面。'],
 ['谢丽尔·桑德伯格',5,4,'让分工透明','在协作前写下每个人的目标和交付时间，用一句话核对共识。'],
 ['卢英德',5,0,'兼顾长短期目标','给项目写下本周结果和半年影响，找出两者冲突的那一项。'],
 ['杰夫·贝佐斯',0,3,'从交付结果倒推','先写下用户收到成品后会说的话，再倒推出必须完成的工作。'],
 ['瑞·达利欧',0,5,'把判断写成原则','回看三次相似的决策，把有效的部分记成一条可以复查的原则。'],
 ['查理·芒格',0,2,'反过来想','列出三种让方案失败的做法，挑其中一项做个小测试。'],
 ['奥普拉·温弗瑞',3,4,'让故事自然浮现','一次访谈里先留出三秒沉默，顺着对方重复的词继续问下去。'],
 ['安娜·温图尔',5,1,'建立选择标准','把十件作品编成一个主题系列，并写下三条取舍依据。'],
 ['布莱恩·切斯基',3,1,'亲自走一遍体验','陪一位新手从头走到尾，把最犹豫的一步画成改进草图。'],
 ['黛安·冯芙丝汀宝',1,4,'保留标志性元素','找出最能代表自己的一个元素，把它延续到接下来的三件作品。'],
 ['董明珠',2,5,'盯住交付环节','把承诺写进交付清单，逐条检查阻碍履约的地方。'],
 ['玛丽·博拉',5,2,'明确执行责任','给最难的一项任务配一个负责人、截止日期和验收动作。'],
 ['阿比盖尔·约翰逊',0,5,'持续追踪反馈','给一个长期判断设定固定复查时间，记录哪些变化值得调整计划。'],
 ['帕特·麦格拉斯',1,2,'用材料做实验','用同一主题试三种材料或配色，把表现最好的一版展示给真实用户。'],
 ['张小龙',0,1,'观察使用习惯','看一个人自然地用完你的产品，记下他在哪一步停手，再删去一次操作。'],
 ['伊冯·乔纳德',2,1,'从自己的爱好出发','找出爱好里最不顺手的一个工具，做个改良版让同好试用。'],
 ['布内罗·库奇内利',3,5,'为合作留出余地','在下一份排期里留出一次只讨论体验和细节的时间。'],
 ['雅诗·兰黛',4,5,'用样品开启交流','把一小份试用装交给三位潜在用户，记录他们会如何介绍它。'],
 ['斯特拉·麦卡特尼',1,0,'把限制变成设计条件','拿掉最依赖的一种材料或工具，再做一件同样有用的作品。']
];
const quick=[
 ['分析问题','改作品集','做出小工具','倾听心事','讲解知识','组织活动'],
 ['找出关键原因','重新做了设计','做原型试用','先问清对方需求','换个比喻讲解','列出分工清单'],
 ['判断更准确了','作品更有风格了','提前完成了','对方感到被理解','听众学会了','团队协作更顺了'],
 ['研究一个有趣的问题','拍照或画画','动手做新东西','与人深入聊天','写下故事或教程','策划一次旅行'],
 ['做一次深入研究','设计系列作品','开发付费产品','提供一对一咨询','开一门小课','发起一个社群'],
 ['判断方向','确定作品风格','迈出第一步','了解用户需求','向别人介绍','安排时间和分工']
];
const stages=['朋友眼中的你','你的做法','别人给的反馈','自发的兴趣','下一个舞台','需要的支援'];
const initial=()=>({answers:[],step:0,name:'',done:false,buffer:''});
let state=load('reader-state')||initial();
function signals(answer){
 if(!answer)return [];
 if(Number.isInteger(answer.choice))return [answer.choice];
 const clean=answer.text.replace(/(不擅长|讨厌|不喜欢|不会|不爱|不想|不愿意)[^，。；,、 ]*/g,'');
 return talents.flatMap((t,i)=>t[2].test(clean)?[i]:[]);
}
function question(i){
 const first=signals(state.answers[0])[0], second=signals(state.answers[1])[0]??first;
 const lead=signals(state.answers[3])[0],planned=signals(state.answers[4])[0];
 const probe=[
  '这次判断后来得到验证了吗？别人怎么评价？',
  '看过成品的人，对哪个部分印象最深？',
  '交到别人手上后，哪件事变得更快或更轻松了？',
  '你听到的反馈里，有哪句话让你知道自己理解对了？',
  '听完你的解释，对方后来独立做成了什么？',
  '这次分工给大家带来了什么变化？'
 ];
 const next=['一份研究','一件原创作品','一个试用品','一次深度咨询','一期内容','一次小型活动'];
 return ['你好，我是小满。最近，朋友最常请你帮什么忙？',
 first!=null?talents[first][7]+' 想一次具体的经历就好。':'回想最近一次帮上忙的经历，你当时做了什么？',
 second!=null?probe[second]:'后来发生了什么，让你觉得这件事做得不错？',
 '换个场景。给你一个没人打扰的下午，你会自发去做什么？',
 lead!=null?'把这个下午变成一个月，你想试试'+next[lead]+'，还是别的项目？':'如果可以用一个月完成一件自己的作品，你最想做什么？',
 planned!=null?'如果下周就开始，你最希望有人帮你解决什么？':'真要开始做这件事，哪个环节最想找人搭把手？'][i]
}
function persistReader(){
 save('reader-state',state);
 if(state.answers.length||state.buffer)recent(state.step===6?'个人选秀报告':'球探访谈',state.step===6?profile().title:'第 '+(state.step+1)+' 轮')
}
function interview(){
 const i=state.step;
 if(i===6)return report();
 let order=[0,1,2,3,4,5],prior=state.answers[i-1];
 const topic=signals(prior)[0];
 if(topic!=null&&i!==5)order=[topic,...order.filter(n=>n!==topic)];
 main.innerHTML=`<section class="frame work narrow stack">
 ${heading('天赋解读师',stages[i],'<span class="tag">'+(i+1)+' / 6</span>')}
 ${segments(i+1,6)}
 <div class="callout"><div class="portrait">${img('scout','球探小满')}</div>
 <div aria-live="polite"><span class="tag">小满 · 球探</span><h2 class="speech">${question(i)}</h2></div></div>
 ${prior?'<details><summary>上次回答 · '+escapeHTML(prior.text.slice(0,24))+(prior.text.length>24?'…':'')+'</summary>'+state.answers.slice(0,i).map((o,n)=>'<p>'+stages[n]+' · '+escapeHTML(o.text)+'</p>').join('')+'</details>':''}
 <form class="stack" id="chat"><textarea aria-label="我的回答" required maxlength="800" id="answer" rows="3" placeholder="写下真实经历，或直接选择下方回答…">${escapeHTML(state.buffer||state.answers[i]?.text)}</textarea>
 <div class="answers">${order.map(n=>`<button type="button" data-answer="${n}">${quick[i][n]}</button>`).join('')}</div>
 <div class="actions">${i?'<button type="button" id="back">上一问</button>':''}<button class="primary">${i===5?'查看选秀报告':'发送回答'}</button></div></form>
 <small>按关键词匹配人物。记录仅存本机，可在手册中清除。</small>
 </section>`;
 const field=$('#answer');
 field.oninput=()=>{state.buffer=field.value;persistReader();field.setCustomValidity('')};
 function answer(text,choice=null){
  const old=state.answers[i];
  if(old?.text!==text||old?.choice!==choice){state.answers.length=i;state.done=false}
  state.answers[i]={text,choice};state.step++;state.buffer='';persistReader();interview();freshView()
 }
 $$('.answers button').forEach(btn=>btn.onclick=()=>answer(btn.textContent,Number(btn.dataset.answer)));
 $('#chat').onsubmit=event=>{
  event.preventDefault();
  if(!field.value.trim()){field.setCustomValidity('写下一件具体的事，或选择下面的回答。');field.reportValidity();return}
  const text=field.value.trim();
  answer(text,state.answers[i]?.text===text?state.answers[i].choice:null)
 };
 if(i)$('#back').onclick=()=>{state.buffer='';state.step--;persistReader();interview();freshView()};
}
function profile(){
 const evidence=talents.map(()=>[]);
 state.answers.slice(0,4).forEach((answer,idx)=>signals(answer).forEach(k=>evidence[k].push(idx)));
 const rank=talents.map((_,i)=>i).sort((i,j)=>evidence[j].length-evidence[i].length||(+evidence[j].includes(1))-(+evidence[i].includes(1)));
 const [a,b]=rank;
 const dream=signals(state.answers[4])[0]??b,help=signals(state.answers[5])[0]??rank[5];
 const title=evidence[a].length?talents[a][1]:'待补充经历';
 const selected=[];
 const affinities=[/服装|穿搭|时尚/,/日常|不便|样品/,/独立|自由/,/工程|成本/,/教学|模板|新手|工具/,/社交|互动/,/演示|讲解|产品/,/包容|不同|彩妆/,/流量|粉丝/,/读者|写作/,/跨界|联名/,/摄影|拍照|画面/,/沟通|分工/,/战略|长期/,/顾客|客户/,/原则|决策/,/逻辑|推理/,/访谈|倾听/,/策展|杂志/,/用户|体验/,/系列|标志/,/销售|卖出/,/管理|带队/,/复盘|追踪/,/材料|配色/,/软件|习惯|简化/,/攀岩|户外|运动/,/合作|手工/,/试用|样品/,/环境|环保/];
 const corpus=state.answers.map(o=>o.text).join(' ');
 for(const [first,other] of [[a,evidence[b].length?b:dream],[dream,a],[help,dream]]){
  const options=mentors.filter(m=>!selected.includes(m));
  const score=m=>9*Number(first===m[1])+3*Number(affinities[mentors.indexOf(m)].test(corpus))+2*Number(other===m[2])+Number(m[2]===b)+Number(m[2]===a);
  selected.push(options.sort((x,y)=>score(y)-score(x))[0])
 }
 return {title,selected,evidence,rank,a,b,dream,help}
}
function report(){
 const {title,selected,evidence,rank,a,b,dream,help}=profile();
 const cited=i=>'「'+escapeHTML(state.answers[i].text)+'」';
 if(!evidence[a].length){
  main.innerHTML=`<section class="frame work narrow stack">${heading('再补充一条线索')}
  <p>请选择最符合这段经历的动作。</p>
  <div class="answers">${quick[1].map((t,i)=>`<button data-k="${i}">${t}</button>`).join('')}</div></section>`;
  $$('[data-k]').forEach(btn=>btn.onclick=()=>{state.answers[1].choice=Number(btn.dataset.k);state.answers[1].text+=' · '+btn.textContent;persistReader();report()});return
 }
 const names=['与你相似','成长参考','互补搭档'],focus=[a,dream,help];
 const best=evidence[a].includes(1)?1:evidence[a][0],refs=[best,4,5];
 const portrait=k=>'<span aria-hidden="true" class="face" style="background-position:'+k*20+'% 0"></span>';
 const makesSense=[true,signals(state.answers[4]).length>0,signals(state.answers[5]).length>0];
 const share=talents[a][3],skill=talents[a],second=talents[b];
 const notes=`你的经历里，最突出的线索是「${share}」。你倾向于${skill[4]}。${evidence[b].length?'当这份优势遇上'+second[0]+'，你还可以试着'+second[4]+'。':''}`;
 const reason=(m,i)=>makesSense[i]?`${['你提到','你想尝试','你想找人帮忙的部分是'][i]}${cited(refs[i])}。${['这件事里，你在','这个目标需要你','这一步可以借助搭档来'][i]}${talents[focus[i]][3]}。图鉴将${m[0]}的「${m[3]}」归为${talents[m[1]][0]}与${talents[m[2]][0]}的结合，适合用来练习这一步。`:`这部分的线索还不够具体。可以先从「${m[3]}」这个角度想想${cited(refs[i])}。`;
 main.innerHTML=`<section class="frame work stack">
 ${heading('个人选秀报告','','<button class="chip noPrint" id="rename">署名</button>')}
 <div class="metagrid">
 <div class="stack">
 <article class="slot stack">
 <div class="row">${portrait(a)}<div><small id="nickname">${escapeHTML(state.name||'小镇新秀')}</small><h2 class="strong">${title}</h2></div></div>
 <p>${notes}</p>
 <h3>高光回放</h3><blockquote class="evidence">${cited(evidence[a].includes(1)?1:evidence[a][0])}</blockquote>
 <h3>适合你的舞台</h3>
 <p>${['调研与策略评估','原型设计与视觉创作','新产品试做与交付','访谈与个体咨询','教学与内容创作','项目策划与团队运营'][a]}。${evidence[a].length===1?'目前只有一次线索，适合做个小尝试。':'这项特质在不同回答里反复出现。'}</p>
 </article>
 </div>
 <div class="stack">
 <h2>属性记录</h2>
 <small>色块表示前四轮中提及该特质的次数。展开查看原话。</small>
 ${rank.map(k=>`<details class="slim"><summary class="skill"><span>${talents[k][0]}</span>${segments(evidence[k].length,4,['#49a49d','#dd6b35','#65a438','#e0747f','#9275ba','#5780c4'][k])}<span>${evidence[k].length}/4</span></summary>${evidence[k].map(n=>'<blockquote class="evidence">'+stages[n]+' · '+cited(n)+'</blockquote>').join('')||'暂未提及，留待下次观察。'}</details>`).join('')}
 </div></div>
 <h2 class="divider">人物图鉴</h2>
 <div class="mentors">${selected.map((m,i)=>`<button class="slot mentor" data-mentor="${i}">${img(['note','diary','bag'][i])}<span class="sub">${names[i]}</span><strong>${m[0]}</strong><small>${m[3]}</small><span class="strong">查看匹配理由</span></button>`).join('')}</div>
 <div class="printOnly">${selected.map((m,i)=>`<h3>${names[i]} · ${m[0]}</h3><p>${reason(m,i)} ${m[4]}</p>`).join('')}</div>
 <article class="slot stack"><h3>下一次训练</h3>
 <p>你想尝试${cited(4)}。${makesSense[1]?talents[dream][5]:skill[5]}。</p>
 <p>遇到${cited(5)}这样的难点时，试试这一步。${selected[2][4]}</p>
 <label class="check noPrint"><input id="task" type="checkbox" ${state.done?'checked':''}>完成本周挑战</label></article>
 <div class="actions noPrint"><button class="primary" id="poster">保存选秀卡</button><button id="print">打印报告</button><button id="edit">修改回答</button><button id="restart">重新访谈</button></div>
 <small>属性依据自述整理，仅供探索。人物参考来自 AI Talent 的 30 人导师库，练习建议为编辑设计。</small>
 </section>`;
 $$('[data-mentor]').forEach(btn=>btn.onclick=()=>{
  const i=Number(btn.dataset.mentor),m=selected[i];
  panel(img(['note','diary','bag'][i])+' '+m[0],`<div class="tag">${names[i]} · ${m[3]}</div><p>${reason(m,i)}</p><div class="slot"><h3>借鉴练习</h3><p>${m[4]}</p></div><small>这是根据你的访谈整理的建议，并非本人发言。</small>`)
 });
 $('#print').onclick=()=>window.print();
 $('#task').onchange=e=>{state.done=e.target.checked;persistReader();toast(state.done?'本周挑战已完成':'挑战已重新打开')};
 $('#edit').onclick=()=>{state.step=0;persistReader();interview();freshView()};
 $('#restart').onclick=()=>resetPrompt(()=>{state=initial();save('reader-state',null);save('reader-entry',null);interview();freshView()},'这份报告将被新访谈替换，建议先保存选秀卡。');
 $('#rename').onclick=()=>{
  panel('卡片署名',`<form class="stack" id="nameForm"><input aria-label="署名" placeholder="小镇新秀" maxlength="12" value="${escapeHTML(state.name)}"><button class="primary">保存署名</button></form>`);
  $('#nameForm').onsubmit=e=>{e.preventDefault();state.name=$('#nameForm input').value.trim();$('#nickname').textContent=state.name||'小镇新秀';persistReader();book.close()}
 };
 $('#poster').onclick=async()=>{
  const can=document.createElement('canvas');can.width=900;can.height=1200;
  const ctx=can.getContext('2d');ctx.imageSmoothingEnabled=false;
  const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
  const text=(t,x,y,size,color='#542715')=>{ctx.fillStyle=color;ctx.font=size+'px Grain,sans-serif';ctx.fillText(t,x,y,745)};
  try{
   const valley=new Image();valley.src=root+'art/valley.webp';await Promise.all([valley.decode(),document.fonts.ready]);
   ctx.drawImage(valley,0,0,900,530);
   ['#421f24','#be672e','#ffd879','#83371e','#ffe4a4'].forEach((c,i)=>box(28+i*7,350+i*7,844-i*14,827-i*14,c));
   ctx.textAlign='center';const faces=new Image();faces.src=root+'art/faces.png';await faces.decode();
   box(335,207,230,230,'#4a231c');box(340,212,220,220,'#ffc854');
   ctx.drawImage(faces,32*a,0,32,32,345,217,210,210);
   text((state.name||'小镇新秀')+' · 选秀报告',450,483,36);text(title,450,577,72,'#943526');text(share,450,654,37);
   ctx.textAlign='left';
   rank.slice(0,3).forEach((k,i)=>{text(talents[k][0],118,754+i*62,35);for(let r=0;r<4;r++)box(254+134*r,723+i*62,118,32,r<evidence[k].length?'#488568':'#dbad67')});
   ctx.textAlign='center';text('Role Model · '+selected[0][0],450,984,40);text('才华工坊',450,1092,38,'#975532');
   can.toBlob(blob=>{if(blob)download('我的选秀卡.png',blob);else toast('保存失败，请使用打印报告')})
  }catch{toast('此浏览器不支持导出，请使用打印报告')}
 };
}
interview();
