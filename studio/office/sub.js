'use strict';
const pick=s=>document.querySelector(s), allNodes=s=>Array.from(document.querySelectorAll(s));
const menu=pick('.menu'), navbar=pick('#nav'), toast=pick('#toast');
function setOpen(open) {
 navbar.dataset.open=String(open);
 menu.setAttribute('aria-expanded',String(open));
 menu.setAttribute('aria-label',open?'收起菜单':'打开菜单');
}
menu.addEventListener('click',()=>setOpen(navbar.dataset.open!=='true'));
navbar.addEventListener('click',()=>setOpen(false));
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.mast'))setOpen(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('.mast'))setOpen(false)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && navbar.dataset.open==='true'){setOpen(false);menu.focus()}
});
let toastTimer;
function say(line){
 toast.textContent=line;toast.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,2950);
}
async function copyText(value,line='已复制'){
 try{await navigator.clipboard.writeText(value);say(line)}
 catch{
  const helper=document.createElement('dialog'),label=document.createElement('label'),area=document.createElement('textarea'),btn=document.createElement('button');
  helper.style.cssText='padding:22px;width:460px';area.value=value;area.readOnly=true;area.rows=8;label.textContent='复制受限，请选中后手动复制';label.append(area);
  btn.className='btn';btn.style.marginTop='16px';btn.textContent='完成';btn.onclick=()=>helper.close();
  helper.onclose=()=>helper.remove();helper.append(label,btn);document.body.append(helper);helper.showModal();area.select();
 }
}
function saveText(name,value,mime='text/plain;charset=utf-8'){
 const blob=new Blob([value],{type:mime}),link=document.createElement('a');
 link.href=URL.createObjectURL(blob);link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),4000);
}
function transition(fn){
 if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches)return fn();
 return document.startViewTransition(fn)
}
