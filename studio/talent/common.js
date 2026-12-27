"use strict";
const page=document.body.dataset.page, root=page==='home'?'':'../../';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const main=$('#main'), book=$('#book');
const escapeHTML=text=>String(text??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(name,alt='',cls='')=>'<img class="pixel '+cls+'" src="'+root+'art/'+name+'.png" alt="'+escapeHTML(alt)+'">';
const toolsInfo={
 reader:['天赋解读师','梳理经历和特长','talent-reader'],
 pricing:['才华报价器','算出项目报价','talent-pricing'],
 clawpack:['闲虾工坊','打包数字作品','clawpack']
};
const urlFor=id=>root+'apps/'+toolsInfo[id][2]+'/index.html';
let toastTimer;
function toast(message){
 $('#toast').textContent=message;
 clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>$('#toast').textContent='',2900);
}
const memory=new Map();
function load(key,fallback=null){
 try {return JSON.parse(localStorage.getItem('sylan-talents-studio:'+key)??'null')??fallback}
 catch{return memory.get(key)??fallback}
}
function save(key,v){
 memory.set(key,v);
 try{localStorage.setItem('sylan-talents-studio:'+key,JSON.stringify(v))}
 catch{toast('浏览器无法保存，本次操作仅在当前页面有效。')}
}
function recent(title,desc){save(page+'-entry',{title,desc,date:new Date().toLocaleDateString('zh-CN')})}
function download(name,data,type='text/plain;charset=utf-8'){
 const a=document.createElement('a'), uri=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type}));
 a.href=uri;a.download=name.replace(/[\/:*?"<>|]/g,'-');document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(uri),20000);
}
async function copyText(text){
 try{await navigator.clipboard.writeText(text);toast('已复制到剪贴板')}
 catch{
  const target=document.createElement('textarea');target.value=text;(book.open?book:document.body).append(target);
  target.select();
  try{if(!document.execCommand('copy'))throw Error();toast('已复制到剪贴板')}catch{window.prompt('请手动复制',text)}
  target.remove();
 }
}
function panel(title,html){
 book.innerHTML='<div class="spread"><h2>'+title+'</h2><button class="close" aria-label="关闭" type="button">×</button></div>'+html;
 book.querySelector('.close').onclick=()=>book.close();
 if(!book.open)book.showModal();
 book.scrollTop=0;
}
function resetPrompt(action,message='未保存的内容将会清空。'){
 panel('重新开始？','<p>'+message+'</p><div class="actions"><button id="cancel">取消</button><button id="reset" class="hot">重新开始</button></div>');
 $('#cancel').onclick=()=>book.close();
 $('#reset').onclick=()=>{book.close();action()};
}
function showDiary(){
 let contents='<p class="sub">每件工具保留最近一次记录，存放在当前浏览器里。</p>';
 for(const [k,[name,description]] of Object.entries(toolsInfo)){
  const entry=load(k+'-entry');
  contents+='<a class="slot row entry" href="'+urlFor(k)+'">'+img(k)+'<div><b>'+name+'</b><small>'+(entry?escapeHTML(entry.title)+' · '+escapeHTML(entry.desc):description)+'</small></div><span class="right">'+(entry?'继续':'开始')+'</span></a>'
 }
 panel(img('diary')+' 我的手册',contents+'<details><summary>关于小镇与本机数据</summary><p>才华工坊 · Sylan 的创作者工具集。访谈按本地规则追问和匹配，价格来自试算公式。闲虾的集市仅在本机演示。清除浏览器数据会丢失记录，请先导出重要内容。</p><button id="clear">清除三件工具的进度</button></details>');
 $('#clear').onclick=()=>resetPrompt(()=>{
  for(const key of Object.keys(toolsInfo)){save(key+'-entry',null);save(key+'-state',null)}
  location.reload();
 },'会清除访谈、报价和打包进度，保留本机集市里的作品和收藏。');
}
function freshView(){
 window.scrollTo({top:0,behavior:'instant'});
 main.setAttribute('tabindex','-1');main.focus({preventScroll:true});
}
const isHome=page==='home';
document.querySelector('header').innerHTML='<a class="frame hud" href="../../index.html#tools">'+img('home')+'<span>才华工坊</span></a><div class="row"><button class="frame hud" id="diary">'+img('diary')+'<span>我的手册</span></button></div>';
$('#diary').onclick=showDiary;
const scene=$('#scene');
for(let i=0;i<13;i++){
 const el=document.createElement('i');
 el.style.cssText='left:'+(i*23%105)+'%;top:'+(34+i*29%68)+'%;animation-delay:-'+(i*.91)+'s;animation-duration:'+(7+i%5)+'s';
 scene.append(el);
}

function segments(count,total,fill=''){
 return '<span class="bar" style="'+(fill?'--fill:'+fill:'')+'">'+Array.from({length:total},(_,i)=>'<i class="'+(i<count?'on':'')+'"></i>').join('')+'</span>';
}
function heading(title,noteText='',side=''){
 return `<div class="heading spread"><div class="row">${img(page)}<div><h1>${title}</h1>${noteText?'<div class="sub">'+noteText+'</div>':''}</div></div>${side}</div>`
}
