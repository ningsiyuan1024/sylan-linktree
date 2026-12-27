const pack={},mini=false,q=s=>document.querySelector(s);
 let e,variant,ver=0,promptText,rootMounted;
 function tokenValid(){return rootMounted===q('.show')&&q('#ask')}
 export function close(){ver++;if(typeof stopGame==='function')stopGame()}
 export function start(term){
 close();rootMounted=q('.show');e={...term};variant=e.id==='I32'?2:['I76','I77','I78','I79','I80','I81','I82','I83','I84','I98','I100'].includes(e.id)?0:1;
 promptText=e.optsP?.[variant]||e.prompt;q('#ask').textContent=promptText;demo()}
 ;
const renderers=null;
function special(root,id,pack){
let c,rev=0,k=id.slice(0,1),n=+id.slice(1),cut=()=>{},imgs=new Image(),base,control,read,paint,scale,record=[];
const $=s=>root.querySelector(s),colors=['#eb6a3a','#1d6258','#203e60'],ink='#192827',ivory='#fff8e5',sage='#7c977d',sea='#41777e',red='#d75a31';
const pos=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,u)=>'rgb('+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-u)+parseInt(b.slice(i,i+2),16)*u)).join(',')+')';
root.innerHTML='<div class="newstage"><canvas aria-label="互动图例" width="1280" height="730"></canvas></div><div class="rail"></div>';
const stage=$('.newstage'),bar=$('.rail'),can=$('canvas');c=can.getContext('2d');c.scale(2,2);let seed=54;const rand=()=> (seed=(seed*16807)%2147483647)/2147483647;
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function dot(x,y,r,col,ry=r){c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,ry,0,0,Math.PI*2);c.fill()}
function poly(pts,col){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill()}
function txt(s,x,y,size,color=ink,font='Arial',align='left',wt=500){c.textAlign=align;c.fillStyle=color;c.font=wt+' '+size+'px '+font;c.fillText(s,x,y)}
function layer(fn){c.save();fn();c.restore()}
function grad(top,low,y=0,end=365){let g=c.createLinearGradient(0,y,0,end);g.addColorStop(0,top);g.addColorStop(1,low);return g}
function grit(n=4500,op=.13){layer(()=>{c.globalAlpha=op;for(let i=0;i<n;i++)rect(rand()*640,rand()*365,rand()*2+.5,rand()*1.6+.3,i%2?'#fff':'#231e1d')})}
function pine(x,y,h,col){rect(x-h*.026,y-h*.52,h*.052,h*.52,col);for(let i=0;i<4;i++){const w=h*(.13+.048*i),cy=y-h+h*.153*i;poly([[x,cy],[x+w,cy+h*.435],[x+w*.7,cy+h*.41],[x,cy+h*.46],[x-w,cy+h*.43]],col)}}
function tower(x,y,h,night=false){layer(()=>{c.translate(x,y);c.scale(h/100,h/100);poly([[-9,0],[-6,-74],[6,-74],[9,0]],ivory);poly([[3,0],[2,-74],[6,-74],[9,0]],'#bbaf95');poly([[-8,-26],[-7.5,-43],[7.5,-43],[8,-26]],red);rect(-11,-76,22,5,ink);rect(-7,-90,14,14,ink);rect(-5,-88,10,9,night?'#ffe476':'#efbe69');poly([[-13,-90],[0,-101],[13,-90]],'#ad432e');rect(-2,-61,4,8,ink);rect(-3,-12,6,12,ink);if(night){let gl=c.createRadialGradient(0,-84,1,0,-84,30);gl.addColorStop(0,'#ffdc80cc');gl.addColorStop(1,'#ffde7600');dot(0,-84,30,gl)}})}
function coast(t=0.48,night=false){
 let u=Math.max(0,(t-.53)/.47),v=Math.max(0,(t-.26)/.48);u=Math.min(1,u);
 rect(0,0,640,365,grad(mix('#81b0c7','#162447',u),(t<.53?mix('#ffe7b3','#ff9d68',Math.max(0,(t-.26)/.27)):mix('#ff9d68','#3d4864',u)),0,231));
 if(u>0)layer(()=>{c.globalAlpha=u;for(let i=0;i<63;i++)dot(rand()*640,rand()*173,rand()*1.55,ivory)});
 let x=65+510*t,y=210-Math.sin(t*3.85)*135;
 if(night){x=170;y=86}
 dot(x,y,37,'#ffe69b');
 for(let i=0;i<24;i++){let a=rand()*640,h=rand()*170;rect(a,h,rand()*132,1.6, '#fffae22e')}
 for(let i=0;i<2;i++)poly([[0,207+i*9],[45,173+i*22],[110,201+i*11],[190,174+i*22],[225,188+i*18],[382,142+i*45],[490,192+i*6],[561,162+i*14],[640,176+i*13],[640,233],[0,233]],mix(i?'#608891':'#94a6a9',i?'#273453':'#49516f',u))
 rect(0,224,640,141,grad(mix('#85a8a6','#283d56',u),mix('#31525a','#111d35',u),224));
 for(let i=0;i<220;i++){let a=rand()*640,h=224+rand()*140;rect(a,h,rand()*58+4,rand()*2,Math.abs(x-a)<35&&u<.65?'#ffeaad99':'#f5ffe42e')}
 poly([[305,254],[359,224],[416,220],[449,213],[518,233],[602,206],[640,202],[640,276],[542,262],[465,258]],mix('#374e4c','#111c31',u));
 tower(435,221,119,u>.4);for(let i=0;i<11;i++)pine(511+rand()*130,234,rand()*67+35,mix('#263e3c','#152135',u))
 poly([[0,261],[135,325],[166,339],[254,365],[0,365]],ink);
 for(let i=0;i<8;i++)pine(i*15,309+i*5,rand()*115+55,ink);
 if(u>.43)layer(()=>{c.globalAlpha=(u-.43)*.62;poly([[432,121],[3,194],[3,135]],'#ffe9a8')});
 grit()
}
function range(label,min,max,start,fn,unit='',step=1){
 bar.innerHTML='<label>'+label+'</label><input type="range" aria-label="'+label+'" min="'+min+'" max="'+max+'" value="'+start+'" step="'+step+'"><output></output>';
 control=$('input');read=$('output');paint=()=>{seed=7;let z=+control.value;read.textContent=z+unit;fn(z)};control.oninput=paint;paint()
}
if(id=='C101'){
 range('港口时间',6,22,16,v=>{let t=(v-6)/16;coast(t);read.textContent=String(Math.floor(v)).padStart(2,'0')+'∶'+(v%1?'30':'00');txt('NORTH   /   PIER',26,37,14,ivory,'monospace')},'',.5);
 const drag=e=>{let r=can.getBoundingClientRect();control.value=6+16*pos(((e.clientX-r.left)*640/r.width-65)/510,0,1);paint()};
 can.style.touchAction='pan-y';can.style.cursor='ew-resize';can.onpointerdown=e=>{can.setPointerCapture(e.pointerId);drag(e)};can.onpointermove=e=>{if(can.hasPointerCapture(e.pointerId))drag(e)}
}else if(id=='C102'){
 root.innerHTML='<div class="collab"><div class="dialogue"><small>改稿记录</small><ol></ol></div><section class="postcan"></section></div><div class="rail action"></div>';
 $('.postcan').append(can);can.width=640;can.height=728;c=can.getContext('2d');c.scale(2,2);
 let b=['换成夜色','改标题','撤回一步'];const update=()=>{seed=7;let night=record.includes(0),type=record.includes(1);layer(()=>{c.translate(-194,0);coast(night?.99:.43,night)});txt(type?'远岸':'海风',24,80,46,ivory,'serif','left',600);txt('VOL. 04    /    FIELD NOTES',26,109,12,ivory,'monospace');$('.dialogue ol').innerHTML=['海岸海报'].concat(record.map(i=>b[i])).map((s,i)=>'<li><small>V'+(i+1)+'</small>'+s+'</li>').join('');[...$('.rail').children].forEach((x,i)=>x.disabled=i===2?!record.length:record.includes(i))};
 b.forEach((s,i)=>{let btn=document.createElement('button');btn.textContent=s;btn.onclick=()=>{if(i===2)record.pop();else if(!record.includes(i))record.push(i);update()};$('.rail').append(btn)});update()
}else if(id=='C103'){
 range('展开进度',0,100,38,z=>{rect(0,0,640,365,'#f0ebdd');dot(320,310-166*pos(z/40,0,1),118,'#e35835');let h=232-50*pos((z-25)/45,0,1);rect(0,h,640,365-h,'#223d4c');for(let i=0;i<18;i++){let s=pos((z-23-i*1.2)/31,0,1);rect(320-318*s,h+11*i,636*s,2+i*.06,'#92b1b3');rect(320-(110-i*4)*s,h+11*i,(220-i*8)*s,3,'#e9a471')}layer(()=>{c.globalAlpha=pos((z-63)/37,0,1);txt('High Tide',320,141,86,ivory,'Georgia,serif','center');txt('THE   COAST   SERIES     /     04',320,325,16,ivory,'monospace','center')});grit(4000)},'%');
 const box=document.createElement('div');box.className='wheel';box.tabIndex=0;box.setAttribute('aria-label','在此滚动控制海报');box.innerHTML='<div style="height:300%"></div>';stage.append(box);
 let drive=()=>{box.scrollTop=(box.scrollHeight-box.clientHeight)*control.value/100};drive();control.oninput=()=>{paint();drive()};box.onscroll=()=>{control.value=100*box.scrollTop/Math.max(1,box.scrollHeight-box.clientHeight);paint()};
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){control.value=100;paint();drive()}
}else if(id=='D101'){
 stage.innerHTML='<div class="letters"><div>AXIS &nbsp; / &nbsp; wght <span>01 — 04</span></div><b>VIBE</b><div>200 &nbsp; — &nbsp; 900 <span>TYPE STUDY</span></div></div>';
 range('字重',200,900,590,v=>$('.letters b').style.fontVariationSettings='"wght" '+v)
}else if(id=='D102'){
 range('每日场次',2,8,6,v=>{rect(0,0,640,365,'#153f36');txt('西岸美术馆    /    接待容量推演',38,48,20,ivory);txt(v*40,36,176,108,ivory,'Arial','left',600);txt('人次 / 日',224,170,20,ivory);txt(v+' 场 × 40 人',599,99,21,ivory,'Arial','right');txt(v>5?'高出目标 '+(v*40-200)+' 人次':v===5?'恰好达到目标':'距目标还差 '+(200-v*40)+' 人次',599,145,21,'#f2ce76','Arial','right');rect(40,217,560,26,'#ffffff23');rect(40,217,v*70,26,'#e5c967');rect(389,201,3,55,ivory);txt('目标 200',390,283,16,ivory,'Arial','center');txt('0',38,283,15,ivory);txt('320',600,283,15,ivory,'Arial','right');txt('示例数据    ·    假设每场满员，实际客流另计',39,334,16,'#c5d6c9')},' 场')
}else if(id=='D103'){
 imgs.onload=()=>{range('原片占比',36,64,51,z=>{let y=Math.round(3.65*z),s=760/640;rect(0,0,640,365,'#f5edd8');c.drawImage(imgs,0,243-y*s/2,760,y*s,0,0,640,y);layer(()=>{c.translate(0,y+6);c.scale(1,(359-y)/178);rect(0,0,640,178,grad('#f2e5be','#d97f40',0,120));dot(243,96,26,'#fff3bb');rect(0,119,640,66,'#879f9b');for(let i=0;i<83;i++)rect(rand()*640,120+rand()*62,rand()*64,1.5,'#f7e4b47a');for(let i=0;i<32;i++)dot(130+rand()*360,146+rand()*34,rand()*45+5,i%2?'#354d51':'#495858',rand()*14);tower(433,149,113);txt('N°  07    THE  PIER',19,30,15,ink,'monospace');grit()});rect(0,y,640,6,'#fcf8e7')},'%')};imgs.src=pack.tower
}else if(id=='I101'){
 range('地台厚度',0,65,33,z=>{rect(0,0,640,365,'#f6f2e6');let h=223-z*.36;dot(324,h+z+8,194,'#8b876827',54);for(let i=z;i>0;i-=1)dot(320,h+i,195,mix('#a48b6d','#e6bb8f',1-i/65),65);dot(320,h,195,'#e4e6d3',65);layer(()=>{c.clip();for(let i=0;i<530;i++)dot(110+rand()*413,h+rand()*140-70,3+rand()*55,['#00607321','#26918429','#609ba624','#fffce726'][i%4],1+rand()*11)});for(let i=0;i<86;i++){let x=rand()*256;dot(149+x,h-28+x*.1+rand()*26-30,rand()*41+5,['#74654881','#9a916b95','#80774371','#d6bf80a8'][i%4],rand()*14+3)};for(let j=0;j<3;j++)pine(218+j*39,h-17-j*5,76+(j%2)*54,'#31665ed9');tower(362,h-4,148);for(let j=0;j<35;j++)rect(202+rand()*220,h+15+rand()*37,rand()*44,rand()*2,'#fffaeac4');grit(18030,.12);txt('PIER  STUDIES    /    01',24,339,14,'#786647','monospace')})
}else if(id=='I102'){
 range('层间距',0,24,12,z=>{rect(0,0,640,365,'#f7dfae');dot(398,114,70,red);
 for(let i=0;i<5;i++)layer(()=>{let off=(i-2)*z*.64,col=['#b5b994','#799c88','#4a8683','#255968','#173d44'][i];c.translate(0,off);c.shadowColor='#191b1c75';c.shadowOffsetY=-z*.76;c.shadowOffsetX=z*.64;c.shadowBlur=z*.58;let pts=Array.from({length:22},(_,j)=>[j*32-12,126+35*i+Math.sin(j*.6+i)*33-rand()*17]);if(i==2){tower(280,197,103);pts=[[0,226],[235,202],[301,180],[377,220],[650,209]]}if(i>2)for(let j=0;j<19;j++){let x=rand()*675;pine(x,302+i*8,(Math.abs(x-346)/356)*144+rand()*70+25,col)}poly([...pts,[680,420],[-13,420]],col)});grit(15000,.14)},' px')
}else{
 range('翻开角度',15,180,135,z=>{rect(0,0,640,365,'#204840');let f=Math.sin(z*Math.PI/360),w=259*f,Y=(1-f)*143;
 let shape=(side,dy,col)=>poly([[320,193+dy],[320+w*.88*side,145-Y+dy],[320+w*side,269-Y+dy],[320,327+dy]],col);
 for(let l=11;l>=0;l--)for(let m of [-1,1])shape(m,l,l?l===11?'#b74b32':l%3?'#dac39b':'#bdad96':m<0?'#f7e9c9':'#eee1c0');
 layer(()=>{c.translate(320,244);c.scale(f,1);dot(5,-16,142,'#9ebfba',30);poly([[-152,-15],[-60,-66],[10,-12],[111,-41],[153,-4],[6,16]],'#416257');poly([[5,0],[64*f,15],[111*f,13],[18,-7]],'#3c483d64');for(let j=0;j<5;j++)pine([-100,-70,-36,70,95][j],-7+(j%2)*13,f*(74+rand()*47),'#274d40');tower(8,4,186*f);poly([[-9,3],[24,3],[31,11],[-16,11]],'#fff9dd');rect(-11,4,39,1,'#96775d');for(let i=0;i<5;i++)rect(-147,24+i*5,60-i*6,1.3,'#918269')});grit(6000,.11)},'°')
}
}

function drawArt(root,token){
 const opt=e.options,before=variant===0?1:0;let art=renderers;let split=false;
 root.innerHTML='<div class="controlstrip"><canvas width="1280" height="880" aria-label="'+e.cn+'效果图"></canvas><div class="rule" hidden></div><input hidden type="range" min="0" max="100" value="50" aria-label="左右比较"></div><div class="rail">'+opt.map((s,j)=>'<button data-o="'+j+'">'+s+'</button>').join('')+'<button class="pair">对照</button></div>';
 const c=root.querySelector('canvas'),pen=c.getContext('2d'),sl=root.querySelector('input'),line=root.querySelector('.rule'),btn=root.querySelector('.pair');
 let ready=false,cache={};function tile(j){return cache[j]||(cache[j]=art.draw(e,j))}
 function paint(){
  if(token!==ver||!ready)return;
  pen.drawImage(tile(variant),0,0);
  if(split){let frac=+sl.value/100;pen.save();pen.beginPath();pen.rect(0,0,1280*frac,880);pen.clip();pen.drawImage(tile(variant===0?1:0),0,0);pen.restore();line.style.left=sl.value+'%'}
  line.hidden=sl.hidden=!split;btn.classList.toggle('active',split);btn.textContent=split?'退出对照':'对照';
  root.querySelectorAll('[data-o]').forEach((b,i)=>b.setAttribute('aria-pressed',i===variant));promptText=e.optsP[variant];
  if(tokenValid())q('#ask').textContent=promptText;
  if(q('#live'))q('#live').textContent=split?'左侧「'+opt[variant===0?1:0]+'」与右侧「'+opt[variant]+'」对照，拖动分隔线。':e.lab+'　'+opt[variant]
 }
 root.querySelectorAll('[data-o]').forEach((b,j)=>b.onclick=()=>{variant=j;paint()});btn.onclick=()=>{split=!split;sl.value=50;paint()};sl.oninput=paint;
 art.prepare(e).then(()=>{ready=true;paint()}).catch(err=>{if(ver==token){root.innerHTML='<p>图例载入失败，请重新选择词条。</p>';console.error(err)}})
}
function labScene(c,n,v,t){
const ctx=c.getContext('2d'),{PI:pi,sin,cos,sqrt,exp,pow,max,min,abs,round,floor,atan2,hypot}=Math,TAU=pi*2;
const U=(a,b,d)=>[a,b,d][v],clamp=x=>min(max(x,0),1),mix=(a,b,s)=>a+(b-a)*s,st=x=>clamp(x)**2*(3-2*clamp(x)),ink='#182529',rust='#df512c',milk='#faf6eb',dim='#798882',teal='#0f746d',navy='#193955',gold='#edb545',paper='#eee9de',gray='#dfdfd5',blue='#426598';
let seed=1925;const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
ctx.save();ctx.setTransform(c.width/600,0,0,c.height/360,0,0);
function shade(x1,y1,x2,y2,...a){let g=ctx.createLinearGradient(x1,y1,x2,y2);a.forEach((col,i)=>g.addColorStop(i/(a.length-1),col));return g}
function halo(x,y,r,...a){let g=ctx.createRadialGradient(x,y,0,x,y,r);a.forEach((col,i)=>g.addColorStop(i/(a.length-1),col));return g}
function finish(col,sw=0){if(sw){ctx.lineWidth=sw;ctx.strokeStyle=col;ctx.stroke()}else{ctx.fillStyle=col;ctx.fill()}}
function rect(x,y,w,h,col,r=0,sw=0){ctx.beginPath();ctx.roundRect(x,y,w,h,r);finish(col,sw)}
function circ(x,y,r,col,ry=r,w=0){ctx.beginPath();ctx.ellipse(x,y,r,ry,0,0,TAU);finish(col,w)}
function shape(pts,col,w=0){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));if(!w)ctx.closePath();finish(col,w)}
const line=(x,y,X,Y,col,w=1)=>shape([[x,y],[X,Y]],col,w);
function text(s,x,y,size=18,col=ink,weight=500,align='left',family='Arial, sans-serif'){ctx.fillStyle=col;ctx.font=weight+' '+size+'px '+family;ctx.textAlign=align;ctx.fillText(s,x,y)}
function place(x,y,fn,a=0,s=1){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);fn();ctx.restore()}
const grain=(count,alpha=.075)=>{ctx.save();ctx.globalAlpha=alpha;for(let i=0;i<count;i++){ctx.fillStyle=rng()<.45?'#000':'#fff';ctx.fillRect(rng()*600,rng()*360,rng()*2+.3,1)}ctx.restore()};
const label=(s,x,y,col=ink)=>text(s,x,y,17,col,600,'left','monospace');
const arrow=(x,y,k,col)=>place(x,y,()=>shape([[-23,-8],[0,-8],[0,-21],[26,0],[0,21],[0,8],[-23,8]],col),0,k);
function shadow(x,y,w,h,a=.27){place(x,y,()=>circ(0,0,w,halo(0,0,w,'rgba(26,28,24,'+a+')','rgba(25,24,22,0)')),0,1)}
function foot(x,y,w,h){ctx.save();ctx.translate(x,y);ctx.scale(1,h/w);circ(0,0,w,halo(0,0,w,'#25242366','#25242325','#25242300'));ctx.restore()}
function jar(x,y,s,col=teal,gloss=.14){place(x,y,()=>{foot(5,0,110,13);let a=new Path2D('M-36 -145 L-36 -115 C-36 -85 -105 -99 -67 -7 Q-65 2 -48 2 L48 2 Q65 2 67 -7 C105 -99 36 -85 36 -115 L36 -145 Z');ctx.fillStyle=col;ctx.fill(a);ctx.save();ctx.clip(a);rect(-90,-150,180,160,shade(-74,0,74,0,'#0d1c2366','#ffffff38','#ffffff09','#00000019','#14202b80'));ctx.globalAlpha=gloss;circ(-36,-68,8,'white',25);ctx.restore();circ(0,-145,36,'#252725',4);circ(0,-145,36,'#ffffff77',4,1.5)},0,s)}
function facade(bg,m){rect(0,0,600,360,bg);rect(0,278,600,90,'#cac2b1');rect(44,61,512,220,m);rect(44,61,512,10,'#171b1b22');rect(258,122,84,160,ink);for(let a of [-1,1])for(let j=0;j<3;j++)rect(300+a*(86+j*56)-14+(a===1&&n===46?U(28,0,7):0),134,28,104,shade(0,125,0,239,ink,'#64706b'));shape([[258,281],[342,281],[284,345],[154,345]],'#24282442');grain(13000)}
function scene(){
rect(0,0,600,360,paper);
if([7,11,12,13,14,15,16,19,20,112,119].includes(n)){
 const m=n===112?U(12,14,15):n,metal=m>=11&&m<=15;
 rect(0,0,600,360,shade(46,0,578,360,'#edebe4','#d9d5ca','#a59f93'));
 if(m===7||m===19)rect(0,0,600,360,shade(0,0,0,360,'#101e2e','#2c4151','#111e26'));
 grain(24000,.05);foot(310,metal?210:300,metal?200:166,metal?145:28);
 if(metal){circ(300,192,140,shade(158,0,441,0,'#6e7777','#d1cec0','#58564f','#22282a','#555957'));circ(300,180,142,'#53565b')}
 const N=c.width<600?174:570,img=ctx.createImageData(N,N),d=img.data,gauss=(x,w)=>exp(-x*x/(w*w));let tone= m===11?U([209,209,205],[116,149,174],[68,77,86]):m===15&&n!==112?U([126,137,151],[230,190,124],[212,135,99]):m===16?[133,181,164]:m===20?[152,142,160]:m===119?[204,148,106]:[202,208,212];
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
 let x=(i-N/2)*570/(N*280),y=(j-N/2)*570/(N*280),r=hypot(x,y),a=atan2(y,x);
 if(m===19)r+=U(.025,.066,.112)*(sin(3*a+.2)+.38*sin(5*a+1.3))*(.6+r*.4)+.09;
 if(r>1)continue;
 let z=sqrt(1-r*r),noise=rng()-.5,diff=max(0,-.46*x-.49*y+.7*z),shine=0,base=.44+.5*diff,mark=0;
 if(metal){base=.85-.075*x-.12*y+.12*sin(3*x+y);let edge=m===13?U(.012,.055,.13):.021;
 if(m===12){let theta=n===112?0:v*pi/4,p=x*cos(theta)+y*sin(theta),q=y*cos(theta)-x*sin(theta);
 base=.64+.39*gauss(p+.24,.32)+.12*gauss(p-.68,.1)+.06*cos(4*p);
 mark=11*sin(q*1150)+9*sin(q*504+sin(p*9)*.06)+11*sin(q*346)+noise*10;shine=.15*gauss(p+.38,.6)}
 else if(m===14){let f=n===112?1:v;base=.67+.43*gauss(x+.4+y*.26,.36+.15*f);mark=noise*(19+21*f)+f*4*sin(73*x+14*sin(y*27))}
 else if(m===15){base=.6+.43*sin(x*5+y*1.25)+.18*sin(2+x*9);shine=.57*gauss(x+.53+y*.34,.15)+.33*gauss(x-.66+y*.34,.11)}
 else mark=noise*15;
 if(r>1-edge){base=.48+.42*cos(a*3+1)+.16*cos(a*7);shine=gauss(sin(a+.82),.36)*.93+.15*(1-r)/edge;mark=0}
 }else if(m===7){let f=U(.02,.04,.12),F=f+(1-f)*pow(1-z,5);base=.08+.08*diff;shine=F*(.74+.18*cos(a*3+.4));tone=[106,186,230]}
 else if(m===19){let w=U(.27,.54,.95),u=y*z*2+w*(.4*sin(5*x+1.4*y)+.21*sin(6*y+x*4))+.1*x;base=.065+.12*(1-y);shine=.8*gauss(u+.53,.19)+.42*gauss(u-.75,.34)+.62*gauss(u-.2,.039)+.7*pow(1-z,3);tone=[154,189,212]}
 else if(m===16){let g=U(.32,.125,.05);shine=U(.14,.44,.85)*(gauss(max(0,abs(x+.46)-.055),g)*gauss(max(0,abs(y+.48)-.13),g)+.57*gauss(max(0,abs(x+.26)-.047),g*.85)*gauss(max(0,abs(y+.51)-.12),g));base+=.1*(1-z);mark=noise*4}
 else {let f=v;shine=(m===119?U(.8,.36,.18):.12)*gauss(hypot(x+.44,y+.39),.14+f*.13);mark=noise*(4+f*15)*z;if(m===119&&v===2)mark+=5*sin(44*x+5*sin(34*y))*diff}
 let idx=(j*N+i)*4;for(let k=0;k<3;k++)d[idx+k]=tone[k]*base+shine*(k===2?255:235)+mark;d[idx+3]=255*clamp((1-r)*280)
 }
 let off=document.createElement('canvas');off.width=off.height=N;off.getContext('2d').putImageData(img,0,0);ctx.drawImage(off,157.5,36,285,285);
 if(m===7){label('F₀ = '+U('0.02','0.04','0.12'),24,36,milk);line(300,178,300,40,'#ffffff40')}
 return
}
if(n===17||n===18){
 function still(){rect(0,0,600,360,'#e9dfcd');rect(0,231,600,130,'#bcbead');for(let i=24;i<250;i+=18)rect(i,51,9,230,navy);circ(376,167,131,shade(340,48,412,298,'#fb9c4b','#bc321f'));rect(497,181,70,109,'#dbb45e')}
 still();let z=document.createElement('canvas');z.width=c.width;z.height=c.height;z.getContext('2d').drawImage(c,0,0);
 ctx.save();ctx.beginPath();ctx.roundRect(109,21,382,318,13);ctx.clip();let k=c.width/600;
 if(n===17){let spacing=U(12,24,43);for(let a=109;a<492;a++){let f=((a-109)%spacing)/spacing;let xx=a+(f-.5)*spacing*1.78;
 ctx.drawImage(z,xx*k,0,k+1,z.height,a,0,1.2,360);rect(a,0,1.1,360,'rgba(255,255,255,'+(.08+.46*exp(-((f-.13)**2)*220))+')');if(f>.86)rect(a,0,1,360,'#08273b39')}}
 else {ctx.filter='blur('+U(4,12,29)*k+'px)';ctx.drawImage(z,0,0,600,360);ctx.filter='none';rect(0,0,600,360,'#ffffff34');grain(45000,.12)}
 ctx.restore();rect(109,21,382,318,'#ffffffd0',13,2);return
}
if([22,24].includes(n)){
 rect(0,0,600,360,shade(0,0,0,330,'#102337','#182133','#061422'));for(let i=0;i<16;i++)rect(i*42,55+rng()*100,42,330,'#0d1825');
 ctx.globalCompositeOperation='screen';for(let i=0;i<36;i++){
 let x=rng()*610,y=105+rng()*208,r=(7+rng()*25)*(n===22?1:.28),col=[gold,'#5ca2b8','#e25837','#ffe8b4'][i%4];ctx.globalAlpha=.2+rng()*.5;
 if(n===22&&v){let a=v===1?6:8;shape(Array.from({length:a},(_,k)=>[x+cos(TAU*k/a)*r,y+sin(TAU*k/a)*r]),col)}
 else circ(x,y,r,col);circ(x,y,r*1.4,halo(x,y,r*1.4,col+'62',col+'00'))}
 ctx.globalAlpha=1;if(n===24){let x=336,y=176;circ(x,y,108,halo(x,y,108,'#ffffff','#4395dd55','#16599c00'));if(v){let w=U(0,130,331);for(let h of [3,9,20])circ(x,y,w,shade(x-w,0,x+w,0,'#124eef00','#37b1ff76','#124eef00'),h)}circ(x,y,11,'white')}
 ctx.globalCompositeOperation='source-over';if(n===22){rect(69,30,8,340,'#0b131b');rect(46,31,54,72,'#090d18',4);rect(53,42,40,49,'#ffde9c',2);line(73,43,73,92,ink,3)}return
}
if([25,26,27,114].includes(n)){
 let z=n===26?U(1.7,4,11):n===27?(v===2?3:3+6*t):n===114?5:U(6,2.4,2.4),f=n===114?U(24,50,85)/50:n===27?(v===0?3:3+6*t)*.19:z*.19;
 let proj=(x,y,d)=>{let p=310*f/(z+d),X=x*p,Y=y*p,a=n===25&&v===2?1-.0000019*(X*X+Y*Y):1;return [300+X*a,174+Y*a]};
 rect(0,0,600,360,shade(0,0,0,360,'#8ab0b5','#f8ebcb','#e9d6ae'));rect(0,174,600,190,'#d2bea0');
 let poly=(a,col)=>{let pts=[];for(let i=0;i<a.length;i++){let b=a[i],q=a[(i+1)%a.length];for(let j=0;j<12;j++)pts.push(proj(...b.map((w,k)=>mix(w,q[k],j/12))))}shape(pts,col)};
 for(let j=0;j<=12;j++){let p=proj(-5,2,j),w=proj(5,2,j);line(...p,...w,'#b9a487')}
 for(let i=-4;i<=4;i++)line(...proj(i,2,0),...proj(i,2,14),'#ad997e');
 let [x,y]=proj(0,2,12),s=(y-174)/2;rect(300-5*s,y-6*s,s*10,6*s,'#ae5f42');rect(300-s,y-3.5*s,s*2,3.5*s,navy,[s,s,0,0]);
 for(let j=6;j>=0;j--)for(let a of [-1,1]){
 let d=j*1.8,h=a*2.56,w=a*3.43;
 poly([[h,-2,d],[h,-2,d+.8],[h,2,d+.8],[h,2,d]],'#866452');
 poly([[h,-2,d],[w,-2,d],[w,2,d],[h,2,d]],j===0?rust:j%2?'#f1dec0':'#ebe1ca');
 poly([[h-a*.14,-2.18,d],[w+a*.14,-2.18,d],[w+a*.14,-1.94,d],[h-a*.14,-1.94,d]],'#876652')}
 if(n===27||n===26){let h=proj(0,2,0)[1]-174;line(36,174-h,36,174+h,ink,2);for(let y of [174-h,174+h])line(28,y,44,y,ink,2)}
 grain(14000,.055);return
}
if([9,33,36,49,50].includes(n)){
 let y=n===50?360*U(.5,.618,2/3):218,sea=n===36?U('#6a8281','#266b70','#004751'):navy,hot=n===33?U('#ec3469','#ef7944','#efc442'):n===36?U('#e1b56c','#ff904a','#ff6919'):'#ed8746';
 rect(0,0,600,y,shade(0,0,0,y,'#83a5b6','#f4d8a2'));circ(395,y-87,53,hot);
 for(let j=0;j<3;j++){let a=[[0,y]];for(let x=0;x<=600;x+=3)a.push([x,y-104+j*40+34*sin(x/110+j*.4)+10*sin(x/22)+rng()*4]);a.push([600,y]);shape(a,[n===36?U('#8c9999','#6a9b9b','#3c9f9e'):'#899896','#456370',sea][j])}
 rect(0,y,600,360-y,sea);for(let i=0;i<180;i++){let h=rng()*(360-y);rect(396+(rng()-.5)*(62+h*.7),y+h,rng()*22,1.5,hot+'89')}
 if(n===49){shape([[0,352],[0,20],[113,12],[201,55],[234,123],[246,208],[290,276],[465,302],[600,345],[600,360]],'#252d2f');shape([[0,20],[113,12],[201,55],[234,123],[246,208],[290,276],[204,239],[155,92]],'#563a32');if(v===1){circ(344,258,4,milk);rect(339,263,10,14,'#ff9c3c');for(let i of [-1,1]){line(344,277,344+i*4,286,milk,3);line(344,264,344+i*9,275,'#ff9c3c',3)}}if(v===2){rect(340,250,5,37,milk);shape([[308,268],[342,193],[374,268]],'#a4bf74')}}
 else {shape([[0,y+22],[205,y-20],[316,y+11],[0,390]],'#172633');let col=n===9?U('#faf2d0','#6f6455','#121923'):'#f3e6c6';
 shape([[158,y],[169,y-123],[197,y-123],[209,y]],col);shape([[181,y-123],[198,y-123],[209,y],[183,y]],n===9&&v===2?'#121923':'#364145');rect(163,y-147,40,27,ink);rect(156,y-124,54,5,ink);shape([[153,y-147],[183,y-166],[212,y-147]],ink);if(n!==9||v<2)rect(169,y-143,25,15,gold)}
 if(n===50){line(0,y,600,y,'#fff',1.8);label(U('50%','61.8%','66.7%'),500,y-10,milk)}
 grain(25000);return
}
if([35,48,111,113,116,117,120,16].includes(n)){
 let k=n===35?U(['#de6851','#13655c','#f1c163'],['#b99287','#758b82','#d1bd94'],['#a69a95','#7a817d','#c3bcab']):[rust,teal,blue];
 rect(0,0,600,360,shade(0,0,525,356,'#ece7d9','#c9c4b3'));rect(0,232,600,128,'#c4b294');
 if(n===117){for(let j=0;j<3;j++){let x=j*193+17;rect(x,42,179,264,v>0?milk:[gray,'#bed2cb','#bea398'][j]);let y=v===2?257:[259,204,236][j];jar(x+90,y,(v===2?1:[.9,.68,1.06][j]),v?k[0]:k[j]);label('0'+(j+1),x+12,286)}}
 else if(n===113){for(let [x,y,r] of [[224,191,93],[392,233,58]]){let a=U(-.5,0,.5);foot(x-a*r*1.5,y+r-2,r*1.26,20);circ(x,y,r,halo(x+a*r,y-r*.5,r*1.7,'#fff6db','#dfaa76','#73432d','#342b26'))}}
 else if(n===35||n===120){for(let j=0;j<3;j++)jar(135+j*163,276,[.83,1.36,1][j],n===35?k[j]:j===v?rust:'#acaa9c')}
 else {jar(300,n===48?180+U(.8,1.6,2.6)*71:281,n===48?U(.8,1.6,2.6):1.4,n===48?teal:'#b55432');if(n===116&&v!==2){circ(145,250,45,teal);rect(443,190,86,80,navy)}if((n===111||n===116)&&!v){label('FRAME  08',36,58);label('1/125   F4',423,323)}if(n===111&&v<2)rect(20,20,560,320,milk,0,2)}
 grain(20000,.08);return
}
if(n===43){
 let b=Math.log((1+sqrt(5))/2)/(pi/2),P=a=>[361+235*exp(-b*a)*cos(a+pi),194+235*exp(-b*a)*sin(a+pi)];
 for(let j=0;j<21;j++){let a=j*.46,[x,y]=P(a);circ(x,y,36*exp(-b*a),j%2?navy:teal)}
 circ(361,194,7,rust);if(v){shape(Array.from({length:480},(_,i)=>P(i*.032)),rust,1.7);if(v===2){for(let i=0;i<6;i++){let [x,y]=P(i*pi/2);line(x,y,361,194,'#b37c49',1.4);circ(x,y,3,rust)}}}return
}
if(n===46){facade('#98b3b2','#e9d3ae');line(300,25,300,334,rust,1.8);return}
if(n>=91&&n<=100){
 const sky=shade(0,0,0,342,'#93b0ba','#e8e1ce');
 const box=(x,y,w,h,d,col,side,top)=>{rect(x,y,w,h,col);shape([[x+w,y],[x+w+d,y-d*.46],[x+w+d,y+h-d*.46],[x+w,y+h]],side);shape([[x,y],[x+d,y-d*.46],[x+w+d,y-d*.46],[x+w,y]],top)};
 if(n===91||n===94){rect(0,0,600,360,shade(0,12,510,356,'#d2ccbd','#a0998e'));grain(70000,.14);
 if(n===91&&v){for(let i=0;i<4;i++){for(let j=0;j<2;j++){rect(i*190-80,j*180,190,180,'#45443d66',0,2);if(v===2)for(let a of [25,155])for(let b of [25,165]){let x=i*190-80+b,y=j*180+a;circ(x,y+1,4,'#e7dac8');circ(x,y,4,'#524f49')}}}}
 if(n===94){if(v===1){rect(300,0,300,360,'#946343');for(let i=0;i<420;i++){let x=rng()*300+300;shape(Array.from({length:20},(_,j)=>[x+2*sin(x*.5+j*.6),j*20]),i%2?'#c990605c':'#4220123d',rng()*2)}}if(v===2)rect(300,0,300,360,shade(300,0,598,0,'#603b26','#f3c3a0','#b6754a','#6b3f2a'));rect(298,0,4,360,ink)}
 shape([[0,226],[585,0],[600,0],[600,360],[0,360]],'#0d172840');return}
 if(n===93||n===96){rect(0,0,600,360,sky);rect(0,288,600,72,'#beb8a9');shape([[160,290],[440,290],[590,239],[266,239]],'#58595170');
 if(n===93){box(205,141,155,153,85,'#655f56','#353c3a','#777366');box(122,79,U(254,313,383),96,62,'#ece3d1','#9f9c92',milk);rect(223,181,109,111,'#302b25')}
 else{box(255,57,111,237,73,'#ece2d0','#8e8e84',milk);box(U(28,55,149),139,v===2?308:180,78,v===2?48:20,'#c55130','#823826','#eb7443')}
 grain(18000);return}
 if(n===97){facade(sky,'#e7d6b6');if(v<2){for(let y of [83,114,243])line(44,y,556,y,'#89755f',4);rect(34,51,532,19,'#dbc39d');if(v===0)for(let i=0;i<20;i++){rect(44+26*i,67,12,13,'#ae926f');circ(57+25*i,99,6,'#b29878');rect(44+i*26,251,16,23,'#baa17a',2)}}return}
 if(n===92||n===98){rect(0,0,600,247,'#ded3bd');rect(0,247,600,113,shade(0,247,0,349,'#9b9488','#c1bba8'));
 for(let i=0;i<6;i++){let x=i*112-12;rect(x,0,61,247,shade(x,0,x+61,0,'#b3916e','#e9d9b6','#f5e7c9'));rect(x+61,0,51,247,navy);
 if(n===98&&v){ctx.globalAlpha=v===1?.35:.82;rect(x,247,61,126,shade(0,247,0,370,'#e2cfab','#dec69f22'));rect(x+61,247,51,126,shade(0,247,0,370,navy,'#37414411'));ctx.globalAlpha=1}}
 if(n===92)for(let j=-8;j<18;j++){let x=j*55,m=U(0,86,195);shape([[x,0],[x+29,0],[x+m+29,247],[x+m+72,360],[x+m+43,360],[x+m,247]],'#1c202758')}
 grain(9000);return}
 if(n===99){let w=U(21,83,172);rect(0,0,600,360,shade(0,53,0,360,['#978e82','#d3cebd','#ebe5d8'][v],'#948b7c'));shape([[0,0],[600,0],[491,71],[109,71]],'#655e55');shape([[300-w*1.3,7],[300+w*1.3,7],[300+w,59],[300-w,59]],'#fffff4');rect(0,0,600,360,halo(300,61,w+120,'#ffffeeb0','#ffffee00'));rect(175,266,250,94,paper);jar(300,263,1.1,navy);return}
 if(n===100){let y=229-U(0,40,140);rect(0,0,600,360,shade(0,0,0,y,'#d0cabe','#efece4'));rect(0,y,600,360-y,shade(0,y,0,270,'#efece4','#d4cfc5','#ded9cf'));if(!v)line(0,y,600,y,'#7b7670',2);jar(300,294,1.36,'#914526');return}
}
if(n===31){
 let x=0;U([1/3,1/3,1/3],[.6,.3,.1],[.8,.15,.05]).forEach((p,i)=>{rect(x,0,p*600,360,[milk,navy,rust][i]);place(x+22,325,()=>label(round(p*100)+'%',0,0,i?milk:ink),-pi/2);x+=p*600});
 text('FORM',25,84,54,ink,900);label('04 / 07',30,112);return}
if(n===34){let angles=[220,40-U(15,30,50),40+U(15,30,50)],color=a=>'hsl('+a+',65%,51%)';
 for(let i=0;i<360;i++){let a=i*pi/180;line(164+105*cos(a),180+105*sin(a),164+141*cos(a),180+141*sin(a),color(i),3)}
 angles.forEach((a,j)=>{let x=164+123*cos(a*pi/180),y=180+123*sin(a*pi/180);line(164,180,x,y,ink,2);circ(x,y,10,ink);circ(x,y,7,milk);rect(344,32+[0,167,258][j],224,[167,91,38][j],color(a))});circ(164,180,6,ink);return}
if(n===39){for(let j=0;j<2;j++){let x=29+j*280;rect(x,40,260,240,'#afa79c');if(v){let w=v===1?18:4;for(let i=0;i<260;i+=w)rect(x+i,40,w*.29,240,j?'#da7150':'#267688')}label('#AFA79C',x+92,317)}return}
if(n===52){for(let i=0;i<2;i++){let x=33+i*278;text(i?'Notes':'Type',x,73,53,ink,700);for(let j=0;j<9;j++){let y=111+j*24+(i!==0&&v!==2?11:0);text(['The shape of the letter','changes as the space','around it grows. Each','line follows a rhythm.'][j%4],x,y,20,ink,400,'left','Georgia,serif')}}if(v)for(let y=111;y<324;y+=24)line(23,y,567,y,'#e25547ab',1);return}
if(n===53){let k=U(1.2,sqrt(2),1.618);for(let j=0;j<4;j++){let h=round(16*k**j),y=56+[0,55,124,228][j];label(h+' px',41,y,teal);text('Scale  0'+(j+1),173,y,h,ink,600);line(41,y+13,552,y+13,'#b7bbac')}return}
if(n===54){let a=U(400,600,900),font='Arial,sans-serif';text('oce',300,218,220,ink,a,'center',font);if(v===2){ctx.strokeStyle=ink;ctx.lineWidth=8;ctx.strokeText('oce',300,218)}text('ocean / cocoa / echo',300,302,25,ink,a,'center',font);line(181,154,181,71,rust,2);line(353,164,390,67,rust,2);text('字腔',163,54,18,rust);text('开口',376,54,18,rust);return}
if(n===55){rect(0,0,600,360,'#c7cdc8');rect(51,21,274,318,'#f9cd66');rect(51,200,274,139,rust);text('COAST',94,112,41,ink,800);label('VOL. 04',97,147);circ(227,239,62,milk);let d=U(36,12,0);ctx.setLineDash([7,4]);rect(51+d,21+d,274-2*d,318-2*d,navy,0,2);ctx.setLineDash([]);line(325-d,83,387,83,ink);text(U('版心','裁切线','出血边界'),400,90,22);return}
if(n===56||n===60||n===73){
 let k=U(2,3,4),x=n===73?26+540/k:274;rect(0,0,600,360,milk);
 if(n===73)for(let j=0;j<=k;j++)line(26+540*j/k,20,26+540*j/k,331,'#d6c7bb');
 let emphasis=j=>n===60&&v===j?rust:ink;
 text('08',25,100,79,emphasis(0),800);text('Open',x,91,62,emphasis(2),700,'left',n===56&&v===1?'Georgia,serif':'Arial,sans-serif');text('Studio',x,147,62,emphasis(2),700,'left',n===56&&v===1?'Georgia,serif':'Arial,sans-serif');
 circ(109,233,77,n===60?emphasis(1):rust);rect(94,155,29,156,milk);text('12.04 — 05.17',x,283,23,ink,500,'left',n===56&&v===2?'monospace':'Arial,sans-serif');text('Port / West',x,312,19);return}
if(n===71){rect(0,0,600,360,'#f0e7d5');rect(31,27,9,298,ink);text('Werk',62,85,61,ink,700);label('A  1927',65,318);rect(280,29,239,238,gold);if(v!==1)circ(385,178,124,rust);if(v!==0)rect(247,84,168,198,navy);place(240,283,()=>rect(0,-8,323,16,ink),-.6);grain(25000);return}
if(n===72){rect(0,0,600,360,shade(0,0,600,360,'#ece0c9','#c7baa3'));foot(307,272,183,22);
 let w=v*3;shape(Array.from({length:120},(_,i)=>{let a=i/119*pi;return[300+149*cos(a)+rng()*w,149+123*sin(a)**.72+rng()*w]}),shade(160,0,434,17,'#756451','#997f60','#665745','#342f27'));let pts=Array.from({length:140},(_,j)=>{let a=TAU*j/140;return[300+151*cos(a),149+22*sin(a)+w*.44*sin(5*a)+w*.5*cos(3*a)]});shape(pts,'#393124');shape([...pts,pts[0]],'#bfa084',5);grain(60000,.16);return}
if(n===74){rect(0,0,600,360,'#e1f145');if(v===2)rect(50,58,525,246,ink);rect(32,39,525,246,milk);rect(32,39,525,246,ink,0,v?10:1);text('LOUD',40,185,137,ink,1000);rect(32,202,525,v?9:1,ink);text('OPEN STAGE    21:00',50,258,36,ink,900);return}
if(n===75){rect(0,0,600,360,shade(0,0,512,290,'#fefefd','#c4c6c9'));foot(280,312,225,19);place(303,170,()=>{rect(-163,-89,330,205,shade(0,-85,0,103,'#7d838d','#292c30','#898d8e','#575e64'),29);rect(-170,-105,330,207,shade(-144,60,67,-55,'#6e767d','#e3e4e2','#969ea5'),26);rect(-169,-104,328,205,U('#fff','#fafafa','#fff'),26,v===1?5:1.8);if(v===2)rect(-164,-99,318,195,'#434951',22,1.7);rect(103,102,36,6,ink,3)},-.27);return}
if(n===76){rect(0,0,600,360,'#aeb8b2');foot(300,294,261,38);rect(53,65,494,241,'#4b4c47',16);rect(53,57,494,240,milk,16);for(let j=-10;j<=10;j++)for(let i=-10;i<=10;i++)if(i*i+j*j<108)circ(198+i*9,175+j*9,2.35,ink);
 circ(417,158,65,'#cfcfc3');circ(417,158,57,'#f4efe1');for(let i=0;i<36;i++)place(417,158,()=>line(0,-66,0,-71-(i%3?0:4),i===4&&v===2?rust:ink,i===4&&v===2?6:1),i*pi/18);line(417,158,447,121,v===2?rust:ink,3);circ(378,253,13,v===1?rust:ink);line(406,253,485,253,ink,2);return}
if(n===80){rect(0,0,600,360,'#0a1a22');let N=U(12,48,120);for(let i=0;i<=N;i++)place(300,188,()=>rect(-1,-141,i%4?1.5:3,i%4?10:24,i<.7*N?'#78f5dc':'#314956'),(i/N-.5)*4.8);text('72.6',300,209,72,'#adf9ec',400,'center','monospace');text('kWh',300,245,18,'#7cb5ad',500,'center');return}
if(n>=81&&n<=90){
 const mark=(x,y,r,col=rust,bg=milk)=>{circ(x,y,r,col);arrow(x,y,r/34,bg)};
 if(n===81){if(v===2)arrow(300,180,5.2,ink);else{let d=v?0:64;for(let a of [-1,1]){ctx.save();ctx.translate(0,180+a*d);ctx.scale(1,-a);shape([[138,0],[172,0],[172,39],[300,39],[300,86],[426,0],[462,0],[462,103],[138,103]],ink);ctx.restore()}}}
 if(n===83){mark(v===0?171:300,v===1?115:180,v===2?107:68);if(v!==2)text('PORT',v?300:370,v?270:209,77,ink,800,'center')}
 if(n===84){mark(300,180,125);if(v){for(let i=-6;i<=6;i++){let x=i*25;line(300+x,30,300+x,330,'#334d6399');line(150,180+x,450,180+x,'#334d6399')}if(v===2){circ(300,180,125,ink,125,1.6);line(144,180,456,180,ink,2);circ(300,180,4,ink);label('R',352,167)}}}
 if(n===85){let d=100*U(.25,.5,1);mark(259,180,50);ctx.setLineDash([6,4]);rect(209-d,130-d,100+2*d,100+2*d,teal,0,2);ctx.setLineDash([]);text('PORT',309+d,191,37,ink,700);line(309,147,309+d,147,ink,2);line(209,113,309,113,ink,1.5);label('1×',248,103)}
 if(n===86){let bg=v===2?ink:milk;rect(0,0,600,360,bg);[100,47,15].forEach((r,i)=>mark([150,362,490][i],180,r,U(rust,ink,milk),bg))}
 if(n===87){if(v===0)mark(300,180,114);else for(let i=-1;i<8;i++)for(let j=-1;j<6;j++)arrow(i*96+(v===1&&j%2?48:0)+19,j*76+26,1.46,j%2?rust:navy)}
 if(n===88){let a=TAU*t;circ(300,180,126,rust);place(300+(v===0?sin(a)*22:0),180,()=>arrow(0,0,3.25,milk),v===1?a:0,v===2?1+.21*sin(a):1)}
 if(n===89){let c=U('#CC4325','#214984','#146A53');[c,'#FAF6EB','#182529','#DDD9CB'].forEach((a,j)=>{let y=39+j*76;rect(33,y,116,65,a);label(a,168,y+39)});rect(306,38,260,289,milk,6);mark(436,156,74,c);text('PORT',436,286,59,ink,800,'center')}
 if(n===82||n===90){for(let j=0;j<3;j++) {let x=[24,219,421][j],y=[46,97,32][j],w=[172,182,150][j],h=[260,147,294][j],show=n===82?j<=v:true,unified=n===90&&v===2;
 let fg=n===90&&!v?[teal,rust,blue][j]:rust;
 rect(x,y,w,h,j===1?navy:milk,j===2?16:2);if(show)mark(x+w*.5,y+.39*h,unified?34:[55,24,36][j],fg,j===1?navy:milk);
 text('PORT',x+w/2,y+h*.82,unified?29:[37,22,29][j],j===1?milk:ink,unified?800:[800,400,600][j],'center',unified?'Arial':j===1?'serif':'Arial')}}
 return
}
if(n>=101&&n<=110){
 let a=[32,46,77,39,54,89,63];
 if(n===107){let k=U(16,32,64);for(let j=0;j<k;j++){let z=TAU*j/k,w=14+abs(45*sin(z*3)+23*cos(11*z)+17*sin(z*5));place(300,180,()=>rect(-77/k*1.4,-80-w,154/k*1.4,w,w>60?rust:navy),z)}circ(300,180,72,ink,72,1.5);text('0 ↻',300,189,25,ink,600,'center');return}
 if(n===108){for(let j=0;j<4;j++)for(let i=0;i<7;i++){let p=(i*3+j*5)%13-6,x=27+i*78,y=34+j*74;rect(x,y,75,71,milk);ctx.globalAlpha=v?abs(p)/6:(p+6)/12;rect(x,y,75,71,v&&p>0?rust:blue);ctx.globalAlpha=1;text((p>0&&v===2?'+':'')+p,x+36,y+43,22,(v?abs(p)>3:p>1)?milk:ink,600,'center')}return}
 let level=n===101?2-v:n===110?2-v:0;if(level===2){rect(31,41,532,261,'#cfcdc0');rect(31,41,532,261,ink,0,3)}
 for(let j=0;j<=10;j++){if(!j||level===2||level===1&&j%2===0)line(34,301-25*j,565,301-25*j,level===2?'#6f7169':'#adb3aa',1.2);if(level&&j%2===0)label(j*10,2,306-25*j,dim)}
 text('日访问量  /  人次',36,28,16,navy,600);
 if(n===109&&v===2){ctx.setLineDash([6,4]);line(35,126,557,126,rust,1.6);ctx.setLineDash([]);text('70',563,132,15,rust)}
 let pts=a.map((num,i)=>[70+74*i,301-num*2.5]);if(n===110)shape(pts,navy,3);
 a.forEach((num,i)=>{let [x,y]=pts[i],hi=n===109&&(v===1&&num===89||v===2&&num>70),col=hi?rust:n===109&&v?'#91a5a4':navy;
 if(n===110){circ(x,y,num===89?8:5,num===89?rust:navy);if(v<2||num===89)text(num,x,y-16,18,num===89?rust:ink,600,'center');if(!v)text('Day '+(i+1),x,61,12,ink,400,'center')}
 else {rect(x-20,y,40,301-y,col);
 if(n===102&&!v){shape([[x-20,y],[x-9,y-10],[x+31,y-10],[x+20,y]],blue);shape([[x+20,y],[x+31,y-10],[x+31,291],[x+20,301]],teal)}
 if(n===102&&v===1)for(let h=y+3;h<301;h+=6)rect(x-20,h,40,2,'#fff7e8aa');
 text(num,x,y-15,hi?22:17,hi?rust:ink,hi?800:500,'center')}
 text('周'+'一二三四五六日'[i],x,331,17,ink,500,'center')});return
}
if(n===40){
 rect(0,0,600,360,'#14191e');for(let j=0;j<3;j++){let x=27+123*j,y=33+51*j,d=31+U(0,16,33)*j;rect(x,y,300,175,'rgb('+d+','+(d+4)+','+(d+10)+')',13);
 text(['工作台','项目菜单','保存更改'][j],x+20,y+35,19,milk,600);for(let k=0;k<2;k++)rect(x+20,y+64+k*27,184-k*24,8,'#eef5fc44',5);if(j===2)rect(x+187,y+119,88,34,'#94cbba',7)}return
}
if(n===10){rect(0,0,600,240,shade(0,0,0,240,'#dedacf','#c2bcad'));rect(0,240,600,125,'#ede7d9');let a=U(0,.38,.83);
 ctx.globalAlpha=a;rect(0,190,600,95,shade(0,190,0,285,'#21180700','#37281cbb','#21180700'));ctx.globalAlpha=1;
 for(let [x,y,r] of [[236,160,116],[398,215,78]]){ctx.globalAlpha=a;foot(x,y+r,r*.93,r*.31);foot(x,y+r,r*.51,r*.11);ctx.globalAlpha=1;circ(x,y,r,halo(x-r*.4,y-r*.47,r*1.58,'#fffdf5','#ded9ca','#756c60'));ctx.globalAlpha=a;circ(x,y,r,shade(0,y+.53*r,0,y+r,'#17110d00','#15100ebd'));ctx.globalAlpha=1}return}
if(n===63||n===64){
 rect(0,0,600,360,'#e4eae4');rect(0,275,600,86,'#c7d6cb');line(0,275,600,275,teal,3);
 if(n===63){let x=105+340*st(t/.55),z=t-.55,w=U(0,28,56);
 let wave=j=>j*j*w*(z<0?-sin(pi*t/.55):sin(z*26)*exp(-z*6));rect(x-67,181,134,70,navy,10);
 for(let j of [-1,1]){circ(x+39*j,253,22,ink);circ(x+39*j,253,9,milk)}line(x,183,x,69,ink,5);let up=[],down=[];for(let i=0;i<=30;i++){let j=i/30;up.push([x-j*89+wave(j)*.35,69+wave(j)]);down.unshift([x-j*89+wave(j)*.35,108+wave(j)])}shape([...up,...down],rust);line(x,70,x,181,ink,4)}
 else {let p=st(t),x=56+488*p,y=242-142*sin(p*pi),speed=4*t*(1-t),scale=1+U(0,.65,1.28)*speed;
 ctx.setLineDash([5,6]);shape(Array.from({length:101},(_,j)=>[56+488*j/100,242-142*sin(j*pi/100)]),dim,2);ctx.setLineDash([]);foot(x,275,53,12);
 place(x,y,()=>{circ(0,0,32*scale,rust,32/scale);circ(14*scale,-5,3,ink)},atan2(-142*pi*cos(pi*p),488))}
 return
}
if(n===69){let a=t*U(.75,1,2)*TAU-pi/2;circ(300,180,126,'#c3c6b9',126,4);circ(300,54,10,ink,10,2);for(let i=0;i<20;i++){ctx.globalAlpha=1-i/20;circ(300+126*cos(a-i*.043),180+126*sin(a-i*.043),13-i*.54,teal)}ctx.globalAlpha=1;circ(300+126*cos(a),180+126*sin(a),16,rust);label(U('270°','360°','720°'),276,187);return}
if([65,66,67].includes(n)){
 let f=x=>{if(n===65)return v===0?x:v===1?st(x):x*x*x*(10-15*x+6*x*x);
 if(n===66){let a=U(.25,.55,.85),b=sqrt(1-a*a),t=12*x*1.6;return 1-exp(-a*t)*(cos(b*t)+a/b*sin(b*t))}
 let d=U(0,.08,.2);return x<.7?st(x/.7)*(1+d):1+d*(1-st((x-.7)/.3))};
 let X=50+495*t,Y=251-f(t)*130;for(let y of [121,251])line(50,y,545,y,'#a5aba1',1.5);
 for(let j=0;j<5;j++)line(50+j*123.75,49,50+j*123.75,251,'#cfd2c9');
 shape(Array.from({length:301},(_,i)=>[50+495*i/300,251-f(i/300)*130]),teal,3.5);
 line(X,251,X,Y,rust);circ(X,Y,8,rust);label('1',25,127);label('0',25,257);line(50,306,560,306,'#b2b4a7',4);line(385,280,385,334,ink,2);rect(30+f(t)*335,286,40,40,rust,10);return}
throw new Error('未知图例 '+n)
}
try{scene()}finally{ctx.restore()}
}
function labDemo(root,word,token){
 const n=word.num,live=[27,63,64,65,66,67,69,88].includes(n),start=({27:.74,63:.607,64:.43,65:.27,66:.2,67:.7,69:.73,88:.23})[n]||.5;
 let time=start,playing=false,then=0,id=0;
 root.innerHTML='<div class="lab'+(live?' isTime':'')+'"><canvas width="1200" height="720" aria-label="'+word.cn+' · 交互图例"></canvas><div class="rail">'+word.opt.map((s,i)=>'<button data-variant="'+i+'">'+s+'</button>').join('')+'<button class="pair" aria-label="重置参数">重置</button></div>'+(live?'<div class="scr"><button aria-label="播放或暂停">播放</button><input aria-label="动画进度" type="range" min="0" max="1000"><output></output></div>':'')+'</div>';
 const can=root.querySelector('canvas'),b=root.querySelector('.scr button'),range=root.querySelector('.scr input');
 function paint(){labScene(can,n,variant,time);if(live){range.value=Math.round(time*1000);b.textContent=playing?'暂停':'播放';root.querySelector('output').textContent=Math.round(time*100)+'%'}}
 function update(){promptText=word.optsP[variant];if(tokenValid())q('#ask').textContent=promptText;if(q('#live'))q('#live').textContent=word.lab+'　'+word.opt[variant];root.querySelectorAll('[data-variant]').forEach((u,i)=>u.setAttribute('aria-pressed',variant===i));paint()}
 function stop(){playing=false;cancelAnimationFrame(id)}
 function loop(now){if(token!==ver||!root.isConnected||!playing)return;if(then)time+=Math.min(45,now-then)/(n===66?1600:2400);then=now;if(time>=1){if([69,88].includes(n))time%=1;else{playing=false;time=1}}paint();if(playing)id=requestAnimationFrame(loop)}
 root.querySelectorAll('[data-variant]').forEach((u,i)=>u.onclick=()=>{variant=i;update()});root.querySelector('.pair').onclick=()=>{stop();time=start;variant=1;update()};
 if(live){range.oninput=()=>{stop();time=+range.value/1000;paint()};b.onclick=()=>{if(playing){stop();paint()}else{if(time>=.999)time=0;then=0;playing=true;id=requestAnimationFrame(loop)}}}
 update()
}

function demo(){
 const root=q('.show'),v=e,token=++ver;root.replaceChildren();root.dataset.id=e.id;
 if(v.type==='lab')labDemo(root,v,token);
 else if(v.type==='new')special(root,e.id,pack);
 else if(v.type==='art')drawArt(root,token);
 else{
  let f=document.createElement('iframe');f.title=e.cn+'互动演示';f.dataset.type=e.type;
  f.setAttribute('sandbox','allow-scripts');f.src='examples/'+e.id+'.html';root.append(f)
 }
}
