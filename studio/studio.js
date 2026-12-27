'use strict'
const $=sel=>document.querySelector(sel)
const all=sel=>Array.from(document.querySelectorAll(sel))
const menu=$('.menu'),nav=$('#nav')
function openNav(open){
 nav.dataset.open=String(open)
 menu.setAttribute('aria-expanded',String(open))
 menu.setAttribute('aria-label',open?'收起菜单':'打开菜单')
 if(open)nav.querySelector('a').focus({preventScroll:true})
}
menu.onclick=()=>openNav(nav.dataset.open!=='true')
nav.onclick=()=>openNav(false)
for(const name of ['pointerdown','focusin'])document.addEventListener(name,e=>{if(!e.target.closest('.mast'))openNav(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.dataset.open==='true'){openNav(false);menu.focus()}})
if($('[data-filter]')){
 function change(t){
  if(!all('[data-filter]').some(b=>b.dataset.filter===t))t='all'
  all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(t===b.dataset.filter)))
  all('[data-topic]').forEach(a=>{a.hidden=t!=='all'&&a.dataset.topic!==t})
 }
 const load=()=>change(new URL(location.href).searchParams.get('topic'))
 load()
 addEventListener('popstate',load)
 for(const b of all('[data-filter]'))b.onclick=()=>{
  const topic=b.dataset.filter,u=new URL(location.href)
  if(topic==='all')u.searchParams.delete('topic')
  else u.searchParams.set('topic',topic)
  history.replaceState(history.state,'',u.href)
  change(topic)
 }
}
for(const b of all('[data-layout]'))b.onclick=()=>{
 all('[data-layout]').forEach(o=>o.setAttribute('aria-pressed',String(o===b)))
 const p=b.dataset.layout
 $('#coast').src='../../prints/'+p+'.webp'
 $('#coast').alt=b.textContent+'，夕阳下的海岸灯塔'
 $('#cap').textContent=b.dataset.caption
 $('#edit').hash=p
}
const money=n=>'¥'+n.toLocaleString('zh-CN',{maximumFractionDigits:2})
const percent=(a,b)=>((a-b)/b).toLocaleString('zh-CN',{style:'percent',signDisplay:'exceptZero',maximumFractionDigits:2})
if($('#orders')){
 function read(){
  const n=+$('#orders').value,amt=+$('#amount').value
  $('#qty').textContent=n+' 单'
  $('#sum').textContent=money(amt)
  $('#numbers').innerHTML=['订单量','成交额','客单价'].map((s,i)=>{
   const bef=[40,3200,80][i],aft=[n,amt,amt/n][i]
   return '<tr><th scope="row">'+s+'</th><td>'+(i?money(bef):bef)+'</td><td>'+(i?money(aft):aft)+'</td><td>'+percent(aft,bef)+'</td></tr>'
  }).join('')
  const delta=amt-n*80
  $('#target').textContent=delta===0?'客单价与周一持平。':'卖出 '+n+' 单时，成交额达到 '+money(n*80)+'，客单价就与周一持平。'
 }
 $('#orders').oninput=$('#amount').oninput=read
 $('#reset').onclick=()=>{$('#orders').value=48;$('#amount').value=3600;read()}
 read()
}
if($('#hours')){
 function recalc(){
  const h=+$('#hours').value
  $('#extra').textContent=h+' 小时'
  $('#total').textContent='总计 '+(4+h)+' 小时'
  $('#bar').style.width=400/(4+h)+'%'
  $('#hourly').textContent=money(480/(4+h))+' / 小时'
  $('#target').textContent='扣除 30 元交通费。保持原时薪，报价应为 '+money(510+h*120)+'。'
 }
 $('#hours').oninput=recalc
 $('#reset').onclick=()=>{$('#hours').value='1';recalc()}
 recalc()
}
for(const b of all('[data-option]'))b.onclick=()=>{
 const result=$('.response'),ans=+$('.choices').dataset.answer
 result.hidden=false
 result.querySelector('strong').textContent=+b.dataset.option===ans?'答对了。':'建议选 '+('ABC'[ans])+'。'
 all('[data-option]').forEach(o=>o.setAttribute('aria-pressed',String(o===b)))
}
const box=$('#contact')
if(box){
 const input=$('#interest'),msg=$('#result')
 box.querySelector('form').onsubmit=e=>e.preventDefault()
 $('[data-request]').onclick=()=>box.showModal()
 $('[data-close]').onclick=()=>box.close()
 box.onclick=e=>{if(e.target===box){const b=box.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)box.close()}}
 $('#copy-interest').onclick=async()=>{
  if(!input.value.trim()){input.focus();msg.textContent='请填写咨询内容。';return}
  try{await navigator.clipboard.writeText(input.value);msg.textContent='已复制，尚未发送。'}
  catch{input.focus();input.select();msg.textContent='请手动复制选中的文字。'}
 }
 if(location.hash==='#contact')box.showModal()
 window.addEventListener('hashchange',()=>{if(location.hash==='#contact'&&!box.open)box.showModal()})
}

