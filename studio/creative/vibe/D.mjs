const pack={"assets": {"leaf": "assets/Dleaf.webp", "lane": "assets/Dlane.webp", "flower": "assets/Dflower.webp", "ceramic": "assets/Dceramic.webp", "tower": "assets/Dtower.webp", "arch": "assets/Darch.webp"}, "tower": "assets/tower.webp"},mini=false,q=s=>document.querySelector(s);
 let e,variant,ver=0,promptText,rootMounted;
 function tokenValid(){return rootMounted===q('.show')&&q('#ask')}
 export function close(){ver++;if(typeof stopGame==='function')stopGame()}
 export function start(term){
 close();rootMounted=q('.show');e={...term};variant=e.id==='I32'?2:['I76','I77','I78','I79','I80','I81','I82','I83','I84','I98','I100'].includes(e.id)?0:1;
 promptText=e.optsP?.[variant]||e.prompt;q('#ask').textContent=promptText;demo()}
 ;
const renderers=(()=>{
  const images={},loading={},painters=[poster,ui,slides,chart];
  let current,choice,cache,db=[],I=false,medium=-1,otherCanvas=null;
  const W=640,H=440,ink='#20221e',paper='#faf9f4',coal='#171a1b',red='#ef4724',blue='#2147cc',green='#116555',muted='#747870',gray='#e4e5e2',white='#fff',gold='#efad39',sky='#97c7fc',pink='#ffbcb0',C=[blue,red,green,gold],serif='Georgia,"Noto Serif CJK SC","Songti SC",serif',sans='Arial,"PingFang SC","Microsoft YaHei",sans-serif',mono='"Courier New",monospace';
let c,seed
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function rep(n,f){for(let i=0;i<n;i++)f(i)}
function save(f){c.save();f();c.restore()}
function path(x,y,w,h,r=0){c.beginPath();if(r&&c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)}
function R(x,y,w,h,color,r=0){path(x,y,w,h,r);c.fillStyle=color;c.fill()}
function bg(col=paper){R(0,0,W,H,col)}
function B(x,y,w,h,color,l=1,r=0){path(x,y,w,h,r);c.strokeStyle=color;c.lineWidth=l;c.stroke()}
function O(x,y,r,col,ry=r){c.beginPath();c.ellipse(x,y,r,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill()}
function L(x,y,X,Y,col=ink,l=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=l;c.strokeStyle=col;c.stroke()}
function P(a,col,line=0){c.beginPath();a.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(line){c.strokeStyle=col;c.lineWidth=line;c.stroke()}else{c.closePath();c.fillStyle=col;c.fill()}}
function T(str,x,y,s=22,color=ink,w=500,a='left',max=650,f=sans){c.fillStyle=color;c.textAlign=a;c.textBaseline='middle';c.font=w+' '+s+'px '+f;c.fillText(str,x,y,max)}
function M(t,x,y,s=20,color=ink,w=600,m=550,f=sans){T(t,x,y,s,color,w,'center',m,f)}
function cap(t,x,y,s=16,col=ink){T(t,x,y,s,col,600,'left',570,mono)}
function turn(x,y,angle,fn){save(()=>{c.translate(x,y);c.rotate(angle*Math.PI/180);fn()})}
function clip(x,y,w,h,fn,r=0){save(()=>{path(x,y,w,h,r);c.clip();fn()})}
function img(id,x=0,y=0,w=W,h=H,ax=.5,ay=.5,z=1,fx='none',fit='cover'){
let m=images[id];if(!m||!m.width)throw Error('asset '+id);
let k=(fit=='contain'?Math.min:Math.max)(w/m.width,h/m.height)*z,u=m.width*k,v=m.height*k;
clip(x,y,w,h,()=>{if(fx!=='none')c.filter=fx;if(fit=='fill')c.drawImage(m,x,y,w,h);else c.drawImage(m,x+(w-u)*ax,y+(h-v)*ay,u,v)})}
function grad(x,y,X,Y,a,b){let g=c.createLinearGradient(x,y,X,Y);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function grain(n=20000,p=.18,r=1.3){save(()=>{rep(n,()=>{c.globalAlpha=rand()*p;R(rand()*640,rand()*440,r,r,rand()>.5?white:'#000')})})}
function put(str,x,y,width,height,col=ink,stroke=false,wt=900){save(()=>{c.font=wt+' 100px Arial,sans-serif';let measure=c.measureText(str);c.translate(x,y);c.scale(width/measure.width,height/(measure.actualBoundingBoxAscent||71));c.textBaseline='alphabetic';c.textAlign='left';if(stroke){c.strokeStyle=col;c.lineWidth=1.2;c.strokeText(str,0,0)}else{c.fillStyle=col;c.fillText(str,0,0)}})}
function pixel(fn){const {width:w,height:h}=c.canvas;let im=c.getImageData(0,0,w,h),a=im.data;for(let i=0;i<a.length;i+=4)fn(a,i,(i/4%w)*640/w,Math.floor(i/4/w)*440/h);c.putImageData(im,0,0)}
function duotone(d,l){pixel((a,i)=>{let f=(a[i]*.299+a[i+1]*.587+a[i+2]*.114)/255;for(let k=0;k<3;k++)a[i+k]=d[k]+(l[k]-d[k])*f})}
function poster(n,j){
 const v=(a,b,d)=>[a,b,d][j];bg('#f3efe4');
 const footer=(txt='EXHIBITION     /     04.18 — 06.30',col=ink)=>{cap(txt,26,404,16,col);T('东岸美术馆',612,404,17,col,600,'right')};
 if(n<=1){
 bg('#f3eade');let width=n?v(580,580,580):v(315,600,780),base=n?160:185;
 put('BLOOM',(640-width)/2,base,width,n?128:149,'#221d16');
 let y=n?v(178,106,56):142;
 save(()=>{c.translate(358,y+137);c.rotate(-.22);c.scale(1.14,.94);
 for(let h=0;h<3;h++)rep(24,i=>turn(0,0,i*15+h*6,()=>{let r=(143-34*h)*(1+rand()*.18);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-22,-24,-49,-r,0,-r);c.bezierCurveTo(36,-r,35,-43,0,0);c.fillStyle=grad(0,0,0,-r,'#631507',i%2?'#ff4d0b':'#fb7113');c.fill();L(0,0,0,-r*.92,'#fa8d2766',1)}));O(0,0,36,'#361e09');rep(480,()=>{let a=rand()*6.28,r=rand()*36;O(Math.sin(a)*r,Math.cos(a)*r,rand()*2.3,rand()>.55?'#ffa11f':'#702900')})});grain(27000,.19);cap('FLORA',21,304);cap('04 / 18',21,325);T('春日花展',21,393,23,ink,800);T('2026',610,394,19,ink,700,'right');return}
 if(n===2){img('tower',0,0,W,H,.5,.46);R(0,0,W,H,'#17223145');[...'海上来信'].forEach((s,i)=>M(s,j===0?78+76*i:j===1?92:188-84*Math.floor(i/2),j===0?109:j===1?70+i*77:68+i%2*82,69,white,700,75,serif));cap('LETTERS FROM THE SEA',56,395,17,white)}
 if(n===3){bg();save(()=>{c.clearRect(0,0,W,H);put('SEA',14,340,612,260);c.globalCompositeOperation='source-in';img(v('tower','arch','leaf'))});save(()=>{c.globalCompositeOperation='destination-over';bg()});cap('OCEAN    /    STUDIES',30,42);footer()}
 if(n===4){img('leaf');R(0,0,W,H,'#091d1260');put('FIELD',23,237,590,161,paper,j===1);put('NOTES',23,361,590,107,paper,j>0);footer('BOTANICAL ARCHIVE',white)}
 if(n===5){bg('#eceae1');let k=2+j,w=576/k;O(451,227,164,red);rep(k+1,i=>L(32+i*w,26,32+i*w,409,'#24201777'));rep(5,i=>L(32,26+i*96,608,26+i*96,ink));T('Form',32,77,92,ink,800);T('Raum',32,171,92,ink,800);['空间','建筑展'].forEach((s,i)=>T(s,32+w*i,343,26,ink,800));cap('APR 18',32+w*(k-1),391)}
 if(n===6){O(v(150,460,615),169,185,red);T('平衡',29,321,68,ink,800);cap('EQUILIBRIUM',32,375,18)}
 if(n===7||n===8){let id=n===7?'ceramic':'tower',w=n===7?v(640,401,204):v(494,640,640),h=n===7?w*.69:v(260,330,440);img(id,(640-w)/2,n===7?(440-h)/2:j===0?52:0,w,h);T(n===7?'器物':'潮汐',24,54,34,n===8&&j?white:ink,700,'left',150,serif);footer('OBJECTS   /   VOL.  08',n===8&&j===2?white:ink)}
 if(n===9){bg('#192432');let x=v(156,320,484);O(x,194,103,'#f4d7ac');O(x+38,186,87,'#192432');M('月  相',x,332,36,paper,600,200,serif);M('10.17   LUNA',x,380,16,paper)}
 if(n===10){let k=3+j*2,h=395/k;rep(k,i=>put('ECHO',28,22+h*(i+1)-8,580,h*.83,i===Math.floor(k/2)?red:ink))}
 if(n===11){bg('#ffd441');['SOUND','IN','MOTION'].forEach((s,i)=>put(s,30+i*j*69,119+i*120,Math.min(570-138*j,s.length*89),94));footer('ELECTRONIC   /   LIVE')}
 if(n===12){bg('#151515');turn(320,200,v(0,-18,18),()=>{put('RHYTHM',-283,65,566,136,'#c6f639');[-95,89].forEach(y=>L(-450,y,450,y,'#c6f639',5))});footer('LIVE    /    21:00',white)}
 if(n===13){bg('#ec4c2b');let k=v(150,108,84);[...'LOOP'].forEach((s,i)=>M(s,320+(i-1.5)*k,222,176,ink,900,146));footer('LOOP   /   VINYL SET')}
 if(n===14){bg('#ece5d8');['STILL','LIFE'].forEach((s,i)=>put(s,35,169+179*i,565,137,ink,false,j===i||j===2?900:300));footer()}
 if(n===15){img('arch');duotone(v([16,34,101],[29,21,37],[13,55,46]),v([255,176,204],[255,127,28],[249,239,198]));R(21,21,172,68,paper);T('弧  ARC',38,56,27,ink,750)}
 if(n===16){img('flower');let {width:w,height:h}=c.canvas,a=c.getImageData(0,0,w,h).data;bg('#fff3d7');let d=v(5,11,20);for(let y=0;y<H;y+=d)for(let x=0;x<W;x+=d){let t=(Math.floor(y*h/H)*w+Math.floor(x*w/W))*4;O(x,y,d*(1-(a[t]+a[t+1]+a[t+2])/765)*.69,'#9d2d10')}R(19,18,162,55,ink);cap('FLEUR / 7',34,46,21,white)}
 if(n===17){let k=v(0,10,36);save(()=>{c.globalCompositeOperation='multiply';['#2ac3cc','#fc454d'].forEach((cl,i)=>{O(320+(i?1:-1)*k,174,142,cl);put('PRESS',102+i*k,393,433,81,cl)})});grain()}
 if(n===18){bg('#e95423');O(320,225,163,'#fdb941');P([[0,328],[317,99],[640,351],[640,440],[0,440]],'#212a34');grain(v(0,42000,64000),v(0,.27,.62),v(1,1.6,3));footer('SUNRISE     /     PRINTS',white)}
 if(n===19){['arch','flower','leaf'].forEach((id,i)=>turn(150+164*i,218+(i%2)*32,v(0,[3,-4,6][i],[-15,9,24][i]),()=>{R(-117,-139,234,278,white);img(id,-110,-132,220,264)}));T('SAMPLE',24,44,47,ink,900);footer()}
 if(n===20){v([0,1,2,3,4,5],[0,3,1,4,2,5],[0,3,4,1,5,2]).forEach((m,i)=>{let x=i%3*214,y=Math.floor(i/3)*220;if(m<3){R(x,y,215,220,[red,'#f3de9b',blue][m]);M('ART'[m],x+107,y+114,190,m===2?white:ink,900)}else img(['arch','flower','leaf'][m-3],x,y,215,220)})}
 if(n===21){bg('#213e95');clip(155,28,330,330,()=>img('arch',155,28,330,330),v(0,[165,165,0,0],165));M('MUSEUM    OF    SPACE',320,396,20,white)}
 if(n===22){img('flower',99,61,443,345);if(j!==1)cap('FLORAL    /    GALLERY         08.19',101,36);if(j!==0)turn(59,398,-90,()=>cap('STUDIO   /   BOTANICA    N° 06',0,0,17))}
 if(n===23){let w=v(256,384,512);bg('#ffdf30');R(0,0,w,H,blue);put('SUN',16,284,w-32,174,white);O((w+640)/2,220,(640-w)*.37,red)}
 if(n===24){bg(v('#f6ba82','#abcef2','#aab698'));img(v('flower','tower','leaf'),17,95,606,282);put('Habitat',15,79,355,64);T('VOL. 0'+(j+1),620,65,22,ink,700,'right');footer(v('BLOSSOMS','TIDES','LEAVES'))}
}
function ui(n,j){
let v=(a,b,d)=>[a,b,d][j],accent=n===10?v(blue,green,'#ac3724'):blue,dark=n===11&&j===2,fg=dark?white:ink,card=dark?'#292c30':n===11&&j===1?'#fffaeb':white,gr=dark?'#ced1cc':muted;
bg(dark?'#151717':n===11&&j===1?'#e3dac6':'#e9ecef')
function pill(x,y,w,s,active=true){R(x,y,w,52,active?accent:'#eceff4',9);M(s,x+w/2,y+26,20,active?white:ink)}
function frame(x=78,y=50,w=484,h=340,r=18){save(()=>{if((n===4&&j===2)||n===13){c.shadowColor='#1822394a';c.shadowBlur=[0,21,64][j];c.shadowOffsetY=[0,9,30][j]}R(x,y,w,h,card,r)});if(n===4&&j===1)B(x,y,w,h,'#9399a3',2,r)}
if(n!==20)frame(78,50,484,340,n===12?j*16:18);
let row=(s,x=111,y=94,k=27)=>T(s,x,y,k,fg,700,'left',418)
if(n===0){['秋日摄影展','10 月 18 日','西岸 · 2 号厅'].forEach((s,i)=>T(s,110,113+i*70,j===i?44:22,j===i?ink:muted,j===i?800:400));pill(110,302,416,'预约参观')}
if(n===1||n===2){let gap=n===1?v(4,8,12):v(5,18,35),y=86;['策展人导览','印刷工作坊'].forEach((s,i)=>{row(s,112,y,24);y+=28+(n===1?gap:5);T(['10:30  ·  一层展厅','14:00  ·  公共教室'][i],112,y,19,muted);y+=28+gap*2});pill(112,315,414,'查看全部场次',false)}
if(n===3){let h=v(40,56,76);row('今日活动');rep(Math.floor(246/h),i=>{let y=126+i*h;L(111,y,528,y,gray);T(['建筑导览','摄影讲座','展览开幕','出版交流','新书分享','夜场放映'][i],111,y+h/2,20);T((10+i)+':00',520,y+h/2,19,muted,500,'right')})}
if(n===4||n>=10&&n<=13||n===19){let sk=n===19, r=n===12?Math.max(0,j*16-12):12;if(sk&&j!==2)R(90,62,460,173,gray,r);else clip(90,62,460,173,()=>img('arch',90,62,460,173),r);if(sk&&j===0){R(110,264,189,26,gray,6);R(110,314,320,17,gray,6)}else{row('光的路径',110,274,29);T('建筑摄影展   ·   10 月 18 日',110,329,18,gr);if(n===10){pill(401,296,124,'预约');R(110,357,85,4,accent)}else T('展览',522,274,18,dark?sky:accent,500,'right')}}
let passage='午后的光穿过长廊，落在白墙与木椅之间。我们沿着缓缓转弯的楼梯走到二层，看见远处的海和一艘驶向港口的船。'
if(n===5){let k=v(1.125,1.25,1.414);row('建筑与光',112,118,20*k**3);row('展览手记',112,196,20*k**2);rep(3,i=>T(passage.slice(i*18,i*18+18),112,255+i*34,20))}
if(n===6||n===7){let l=n===6?v(12,18,24):19;row('展览手记');rep(Math.ceil(passage.length/l),i=>T(passage.slice(i*l,(i+1)*l),112,157+i*(n===7?v(23,31,38):33),n===6?17:20))}
if(n===8||n===24){row('票种',110,101,23);T('金额（元）',522,101,18,muted,500,'right');['成人票','学生票','家庭套票','团体特惠票'].forEach((s,i)=>{let y=163+59*i;L(110,y-30,526,y-30,gray);T(s,n===24&&j===1?186:110,y,20,ink,500,n===24&&j===1?'center':'left');T(['111.00','48.00','188.00','1,099.00'][i],j===2?522:n===24&&j===1?444:385,y,23,ink,500,j===2?'right':n===24&&j===1?'center':'left',149,n===8&&j===0?'Georgia':mono)})}
if(n===9){img('lane',95,66,450,120);let s='一条旧街的夏天：从拐角的咖啡馆走到树影下的白色美术馆';rep(j+1,i=>row(s.slice(i*11,(i+1)*11)+(i===j&&j<2?'…':''),113,226+i*40,28));T('阅读文章',114,358,18,blue)}
if(n===14){row('辅助文字');let k=v(180,118,57);T('门票可在入场当天使用。',110,170,24,'rgb('+[k,k,k].join(',')+')');let ratio=(1.05/(.05+((k/255+.055)/1.055)**2.4));T(ratio.toFixed(2)+' ∶ 1',110,253,43,ink,700);T(ratio>=4.5?'达到正文参考值':'低于正文参考值',110,331,20,ratio>=4.5?green:'#ad3e22')}
if(n===15){row('确认本次预约');T('10 月 18 日  ·  下午场  ·  2 人',111,164,21);L(111,218,526,218,gray);pill(111,281,193,'取消',j!==1);pill(321,281,202,'确认预约',j!==2)}
if(n===16||n===17){if(n===16){['姓名','联系邮箱','提交'].forEach((s,i)=>{let y=86+i*101;if(i===2)pill(113,y,410,s);else{B(113,y,410,52,'#adb6c5',2,9);T(s,129,y+26,19,muted)}if(j===i)B(106,y-7,424,66,'#1249b5',4,14)})}else{row('联系邮箱');let col=v(muted,'#b83823',green);B(110,142,414,62,col,2,10);T(v('请输入邮箱','lin@','lin@example.org'),128,173,21,j?ink:muted);T(v('用于接收入场凭证','请在 @ 后补上域名','✓ 邮箱格式正确'),111,235,19,col);pill(110,299,416,'下一步',j===2)}}
if(n===18){row('订单详情');R(390,77,136,44,v('#fff0c2','#d9f6e5','#edeff2'),22);M(v('◷ 待支付','✓ 已确认','× 已取消'),458,99,19,v('#785114',green,'#595959'));L(111,147,526,147,gray);row('海岸影展  ·  双人票',112,202,24);T('10 月 18 日   14:00',112,252,21,muted);row('¥ 128.00',112,321,32)}
if(n===20){let w=v(260,402,580),x=(640-w)/2;frame(x,54,w,332);let d=j===0?x+16:x+w*.45;img('arch',x+12,66,j?w*.37:w-24,j?308:140);T('建筑漫游',d,j?154:246,27,ink,700);T('10.18  ·  西岸',d,j?203:287,19,muted);pill(d,j?250:312,147,'查看场次')}
if(n===21){R(95,83,450,219,gray);img('flower',95,83,450,219,.5,.5,1,'none',v('contain','cover','fill'));cap(v('CONTAIN','COVER','FILL'),110,349)}
if(n===22){['展览','活动','商店'].forEach((s,i)=>{let x=117+i*143;if(i===1){if(j===0)R(x,132,102,5,blue);if(j===1)R(x,82,102,52,'#e7edff',26);if(j===2)R(x,85,5,47,blue)}M(s,x+51,109,22,i===1?blue:muted,i===1?700:400)});img('lane',106,158,428,201)}
if(n===23){M(v('☆','∅','×'),320,130,64,muted);M(v('还没有收藏','没有匹配的展览','网络连接中断'),320,214,24);pill(215,280,210,v('浏览展览','清除筛选','重新连接'))}
}
function slides(n,j){
bg('#e2e4e4');let v=(a,b,d)=>[a,b,d][j],dark=n===2||n===7&&j===2,fg=dark?white:ink;
R(8,44,624,351,dark?'#142e44':paper);let title=(s)=>T(s,42,97,32,fg,740,'left',555),small=(s,x,y)=>T(s,x,y,18,fg,500,'left',540);
let set=(s)=>s.split('/'), items=(s,fn)=>set(s).forEach((a,i)=>fn(a,i,i===j?blue:'#dce2e7'));
if(n===0){title(v('本周入馆情况','周末日均入馆量是工作日的两倍','周末增开一个入馆通道'));items('一/二/三/四/五/六/日',(s,i)=>{let h=[70,90,90,80,70,150,170][i],x=53+i*77;R(x,316-h,48,h,i>=5?blue:'#b7c1ce');M(s,x+24,337,16);M(h,x+24,299-h,17)});T('单位  人',539,369,14,muted)}
if(n===1||n===8){let x=n===1&&j===2?338:44,full=n===8||j===1;img('tower',full||j===2?8:304,44,full?624:296,351);if(full&&n===1)R(8,44,624,351,'#0c161873');if(n===8&&j)R(8,44,624,351,j===1?grad(8,0,580,0,'#070d19e0','#070d1900'):'#070d1999');T('海岸观察',x,198,54,full?white:ink,800);T('灯塔与潮间带  /  2026',x,265,21,full?white:ink)}
if(n===2){T('0'+(j+1),42,218,150,'#a8d1e7',400);T(v('实地调研','关键发现','行动建议'),270,224,48,white,700);L(44,326,593,326,white)}
if(n===3||n===12||n===20){title(['本周摘要','现场体验改进','排队时间过长'][[3,12,20].indexOf(n)]);items(n===3?'周末日均入馆 160 人/工作日日均 80 人，周末为其两倍/下周末试开第二通道':n===12?'入口难找        增设街角标识/等候过长        开放第二通道/错过讲解        提前推送提醒':'观察     入口平均等候 18 分钟/假设     核验速度限制了客流/试验     周六增设核验台',(s,i,col)=>{if(n===20&&i>j)return;let y=132+i*78;R(41,y,558,66,col);T(s,60,y+33,22,i===j?white:ink,i===j?700:400)})}
if(n===4){title('下一步');T(v('核对入馆记录','试开第二通道','复盘等待时间'),40,209,53,blue,750);small(v('运营组   ·   周五前提交清单','场务组   ·   周六上午到岗','数据组   ·   周一提交对照表'),44,321)}
if(n===5){let w=v(247,312,376);img('arch',w+8,44,624-w,351);T('天光入室',38,166,37,ink,750,'left',w-48);['让自然光沿拱顶进入，','墙面承担了反射。'].forEach((s,i)=>T(s,39,231+i*33,19,ink,400,'left',w-58))}
if(n===6){title('秋季特展');T(v('8,420','36','92%'),40,214,124,blue,750);small(v('累计访客  /  人次','导览场次  /  场','平均上座率'),46,302);T('10.01 — 10.31',46,357,17,muted)}
if(n===7){if(j===1)R(56,125,7,189,red);if(!j)T('“',39,167,102,red,600);['我在入口等了很久，','进来后反而舍不得走。'].forEach((s,i)=>T(s,91,164+i*59,36,fg,600,'left',510,serif));small('—   访客 A    /    访谈示例',91,312)}
if(n===9){img('tower',8,44,624,351,.5,.4);let x=v(434,542,302),y=v(172,204,311);L(194,125,x,y,white,2);O(x,y,6,white);R(45,100,155,50,ink);M(v('灯塔','水平线','水面倒影'),122,125,21,white)}
if(n===10){title('观展的三个阶段');items('到达/参观/离开',(s,i)=>{let x=j===1?40:40+i*189,y=j===1?133+i*75:155;R(x,y,j===1?560:177,j===1?67:186,j===2&&i===1?blue:'#e2e8ef');T(s,x+16,y+32,25,j===2&&i===1?white:ink,700);T(['入口标识','导览路线','返程指引'][i],j===1?358:x+16,j===1?y+32:y+123,19,j===2&&i===1?white:ink)})}
if(n===11){title('等候时间缩短了 10 分钟');[18,8].forEach((k,i)=>{let x=j===0?127+i*237:86,y=j===1?167+i*98:185+i*66;if(!j){R(x,318-k*9,145,k*9,i?blue:'#ccd2dc');M(k+' 分钟',x+72,296-k*9,19);M(i?'改造后':'改造前',x+72,343,18)}else{R(x,y,22*k,50,i?blue:'#ccd2dc');T((i?'改造后 ':'改造前 ')+k+' 分钟',x+12,y+25,18,i?white:ink)}});if(j===2)B(86,251,396,50,blue,2)}
if([13,14,15,19,22].includes(n)){let a={13:['入馆流程','预约/核验/入场','选择日期/出示票码/沿线入馆'],14:['延时开放的依据','需求/资源/验证','周末客流/值班人数/排队时长'],15:['展期安排','布展/开幕/闭幕','04.01/04.08/06.30'],19:['数字服务计划','现在/下一步/以后','上线预约/接入导览/开放档案'],22:['参观指标','到访/预约/复访','8,420/6,350/1,709']}[n];title(a[0]);if(n===14){L(320,124,320,151);L(130,151,510,151)}if(n===15)L(130,210,510,210,muted,3);items(a[1],(s,i,col)=>{let x=130+i*190;if(n===14)L(x,151,x,190);if(n===15){O(x,210,12,col);M(s,x,271,25);M(set(a[2])[i],x,164,24,i===j?blue:ink)}else{R(x-87,181,174,132,col);M((n===13?(i+1)+'  ':'')+s,x,218,22,i===j?white:ink);M(set(a[2])[i],x,271,n===22?32:21,i===j?white:ink)}})}
if(n===16){title('展览制作计划');R(233+144*j,136,72,228,'#dee6fa');rep(6,i=>M('W'+(i+1),196+72*i,156,17));items('策展/制作/布展',(s,i)=>{small(s,48,209+i*60);R(161+72*[0,1,4][i],193+i*60,72*[2,4,2][i],32,[green,blue,red][i],4)})}
if(n===17){title('成本与影响');L(101,235,555,235,muted);L(320,132,320,338,muted);M('影响高',320,121,15);M('成本高',579,256,15);M('成本低',66,256,15);M('影响低',320,355,15);items('加路标/扩场馆/换桌签',(s,i,col)=>{let x=[200,435,201][i],y=i===2?297:175;R(x-58,y-20,116,40,col,20);M(s,x,y,19,i===j?white:ink)})}
if(n===18){title('场地选择');['场地','租金 / 日','容量','步行'].forEach((s,i)=>small(s,45,156+i*56));[['A','2,000 元','80 人','15 分'],['B','5,000 元','240 人','10 分'],['C','3,500 元','120 人','3 分']].forEach((a,i)=>{if(j===i)R(157+149*i,134,135,224,blue);a.forEach((s,k)=>M(s,224+149*i,156+56*k,19,i===j?white:ink))})}
if(n===21){title('曲面细节');img('arch',40,145,301,205);let x=40+[0,100,200][j];B(x,197,101,101,red,4);clip(374,145,204,204,()=>img('arch',374-(x-40)*2.02,40,608,414));B(374,145,204,204,red,3)}
if(n===23){items('背景/发现/计划',(s,i)=>{T(s,43+98*i,89,20,j===i?blue:muted);if(j===i)R(43+i*98,110,52,4,blue)});T(v('秋季特展','周末客流集中','入口增设核验台'),44,221,43,ink,700);small(v('开放周期   10 月','周末日均客流是工作日的两倍','试行期   两周'),47,293)}
if(n===24){title(v('一层  /  采光','二层  /  器物','三层  /  植物'));img(v('arch','ceramic','leaf'),42,143,552,184);small('秋季馆刊',42,361);small('0'+(j+1),559,361)}
}
function chart(n,j){
 bg('#fcfbf8');const v=(a,b,d)=>[a,b,d][j],A=[42,75,54,29],D=[63,48,32,57],S=['东厅','西厅','南厅','北厅'],Y=[40,48,28,53,50,88,79],series=[Y,[66,41,55,72,67,49,54],[28,63,73,52,68,81,63]],sum=a=>a.reduce((x,y)=>x+y,0),label=(s)=>T(s,36,42,23,ink,700),dot=(x,y)=>O(x,y,7,blue),sky2='#cbd3e1',tag=(t,x,y,col=ink)=>M(t,x,y,17,col,500,167)
 if(n<4){label(['各展厅到访量  /  人','各展厅到访量  /  人','首期  ·  末期     /     人','预约人数  /  目标 '+v(50,70,90)+' 人'][n]);let order=[0,1,2,3];if(!n&&j)order.sort((a,b)=>(A[a]-A[b])*(j===1?-1:1));order.forEach((k,i)=>{let x=106,y=110+i*78,a=A[k]*4.7,b=D[k]*4.7;tag(S[k],62,y);if(n<2){let col=n===0||j===0||k===v(0,1,3)?blue:sky2;R(x,y-(n?2:18),a,n?4:36,col);if(n)O(x+a,y,10,col);tag(A[k],x+a+31,y)}if(n===2){if(j===1)L(x+a,y,x+b,y,muted,4);[a,b].forEach((w,i)=>{if(j===1||j===i*2){O(x+w,y,10,i?blue:red);tag(i?D[k]:A[k],x+w,y-23,i?blue:red)}})}if(n===3){[460,330,190].forEach((w,i)=>R(x,y-22,w,44,['#e9eceb','#d9dfe1','#bbc4ca'][i]));R(x,y-10,a,20,blue);R(x+v(50,70,90)*4.7,y-24,5,48,ink);tag(A[k],598,y)}});rep(6,i=>tag(i*20,106+i*94,393,muted))}
 if(n===4){label('展厅客流变化    /    人');A.forEach((a,i)=>{let y=430-4.3*a,e=430-4.3*D[i],col=i===j?blue:muted;L(174,y,465,e,col,j===i?5:2);tag(S[i]+'  '+a,111,y,col);tag(D[i]+'  '+S[i],532,e,col);O(174,y,6,col);O(465,e,6,col)});tag('上月',174,382);tag('本月',465,382)}
 if([5,6,9].includes(n)){label(n===9?'每日到访与 '+(j+2)+' 日均值  /  人':'每日到访   /   人');let pts=Y.map((a,i)=>[76+i*85,355-2.8*a]);rep(5,i=>{L(70,355-i*70,588,355-i*70,gray);tag(i*25,39,355-70*i,muted)});if(n===6&&j)P([[76,355],...pts,[586,355]],j===1?'#2147cc25':'#2147cca8');P(pts,n===9?'#adb6c3':blue,4);pts.forEach(([x,y],i)=>{let hi=n===5&&v(0,2,5)===i;O(x,y,hi?10:5,hi?red:blue);tag(Y[i],x,y-24,hi?red:ink);tag('一二三四五六日'[i],x,382)});if(n===9){let q=Y.slice(j+1).map((_,i)=>[pts[i+j+1][0],355-2.8*sum(Y.slice(i,i+j+2))/(j+2)]);P(q,red,5);q.forEach(([x,y])=>O(x,y,6,red));tag('红线为均值',527,42,red)}}
 if(n===7||n===8){label('展厅七日趋势   /   人');series.forEach((a,i)=>{let x=n===7?151:j===1?35+200*i:110,y=n===7?146+106*i:j===2?165+i*110:342,h=n===7||j===2?.87:2.46,w=n===7?51:j===1?27:76;let pts=a.map((r,k)=>[x+w*k,y-r*h]);P(pts,C[i],4);tag(S[i],j===1&&n===8?x+80:61,n===8&&j===1?381:n===8&&!j?145+i*39:y-42,C[i]);if(n===7){let k=j?a.indexOf((j===1?Math.max:Math.min)(...a)):6;O(...pts[k],8,C[i]);M(a[k],549,y-42,29)}})}
 if(n===10){label('预约来源');let a=-Math.PI/2;[55,30,15].forEach((u,i)=>{c.beginPath();c.arc(218,232,119,a+.016,a+=u*Math.PI/50);c.lineWidth=56;c.strokeStyle=j===i?C[i]:sky2;c.stroke();R(411,149+i*70,17,17,j===i?C[i]:sky2);T(['线上','现场','团体'][i]+'   '+u+'%',447,158+i*70,21)});M(v(55,30,15)+'%',218,230,46)}
 if(n===11){label('票种构成    /    %');['全票','学生','免票'].forEach((s,i)=>tag(s,200+135*i,88,i===j?blue:muted));[[45,35,20],[35,38,27],[50,30,20]].forEach((a,i)=>{let x=109,y=136+i*88;tag(['周五','周六','周日'][i],63,y+29);a.forEach((k,g)=>{R(x,y,4.9*k-2,58,g===j?blue:['#bec8db','#d2dded','#e8ebe9'][g]);tag(k,x+2.45*k,y+29,g===j?white:ink);x+=4.9*k})})}
 if(n===12){label('展览预算');let a=0;[40,20,25,15].forEach((k,i)=>{let [x,y,w,h]=j===2?[[0,0,336,210],[0,210,336,105],[336,0,224,196.875],[336,196.875,224,118.125]][i]:j===1?[0,3.15*a,560,3.15*k]:[5.6*a,0,5.6*k,315];R(x+40,84+y,w-2,h-2,C[i]);M(['场地','运输','制作','其他'][i]+' '+k+'%',40+x+w/2,84+y+h/2,19,i===3?ink:white,600,w-6);a+=k})}
 if(n===13){label('已完成登记');let num=v(28,63,92);rep(100,i=>R(45+i%10*32,86+32*Math.floor(i/10),27,27,i<num?green:gray,4));M(num+'%',486,225,61,green);tag('每格代表 1%',486,281)}
 if(n===14){label('两期到访量变化   /   人');let k=v(10,25,40);[[0,90],[90,120],[120,120-k],[120-k,135-k],[0,135-k]].forEach(([a,b],i)=>{let x=48+i*113,y=346-2.1*Math.max(a,b);R(x,y,86,2.1*Math.abs(a-b),!i||i===4?blue:a>b?red:green);tag((a&&b>a?'+':'')+(b-a),x+43,y-23);if(i<4)L(x+86,346-b*2.1,x+113,346-b*2.1,muted);tag(['上期','新客','流失','回访','本期'][i],x+43,374)})}
 if(n===15){let d=(j+1)*5,a=Array(60/d).fill(0);[3,6,12,13,14,14,16,17,19,19,19,20,21,22,23,24,25,25,27,28,32,34,35,36,42,46,50,58].forEach(k=>a[Math.floor(k/d)]++);label('参观时长   /   28 人');let w=531/a.length;let m=Math.max(...a);a.forEach((r,i)=>{let h=235*r/m;R(56+w*i,348-h,w-1,h,green);tag(r,56+w*(i+.5),329-h);tag(i*d,56+w*i,371)});tag(60,587,371);tag('分钟',320,408)}
 if(n===16){let high=v(38,55,88),a=[8,14,16,19,22,26,28,32,high];label('参观时长  /  分钟');let f=x=>58+5.7*x;let top=high>52.5?32:38;L(f(8),191,f(top),191,ink,3);[8,top].forEach(k=>L(f(k),166,f(k),216,ink,3));R(f(15),143,f(30)-f(15),96,sky);L(f(22),142,f(22),240,blue,5);if(j)O(f(high),191,7,red);a.forEach(x=>O(f(x),300,4,ink));rep(10,i=>tag(i*10,f(i*10),341));T('中位数 22       均值 '+(sum(a)/9).toFixed(1),56,389,20)}
 if(n===17||n===18){label(n===17?'到场人数':'展期（天）');L(77,87,77,346);L(77,346,592,346);if(n===17){rep(5,i=>{tag(i*25,44,346-62*i);tag(100+i*25,77+124*i,369)});rep(33,i=>{let u=rand(),a=[.1+.8*u,.5,.9-.8*u][j]+(rand()-.5)*(j===1?.85:.19);O(77+u*496,346-a*248,6,'#2147ccc2')})}else{rep(4,i=>{tag(10*i,49,346-i*80);tag(50*i,77+i*155,370)});[[150,226,1],[235,148,2],[386,239,4],[488,137,2**j]].forEach(([x,y,k],i)=>{O(x,y,24*Math.sqrt(k),i===3?red:blue);tag(k*100,x,y,white)});tag('圆内数字为人次',503,45)}tag(n===17?'预约人数':'面积（㎡）',333,409)}
 if(n===19){label('各时段客流   /   人');rep(7,i=>{tag('一二三四五六日'[i],139+70*i,95);rep(5,g=>{if(!i)tag(10+2*g+':00',63,148+56*g);let a=10+Math.floor(rand()*70)+(i>4?17:0);R(105+i*70,121+56*g,67,53,v('rgba(19,57,159,','rgba(144,54,8,','rgba(25,25,25,')+a/100+')');tag(a,139+70*i,148+56*g,a>56?white:ink)})})}
 if(n===20){label('线上预约   /   '+v('人数','占浏览人数','占上一步人数'));[1000,720,540,432].forEach((a,i)=>{let w=a*.51;R(320-w/2,90+i*79,w,72,blue);M(['浏览','填表','预约','入场'][i]+'   '+[a,a/10+'%',i?[0,72,75,80][i]+'%':'起点'][j],320,126+i*79,21,white)})}
 if(n===21){label('预约分流   /   人');let k=v(42,30,18),f=(a,b,w,col)=>{c.beginPath();c.moveTo(145,a+w);c.bezierCurveTo(330,a+w,315,b+w,495,b+w);c.lineWidth=w*2;c.strokeStyle=col;c.stroke()};f(96,96,k,'#2147ccad');f(96+2*k,182+2*k,60-k,'#2147ccad');f(302,96+2*k,10,'#008358b0');f(322,302,30,'#008358b0');[[130,96,120],[130,302,80],[494,96,2*k+20],[494,182+2*k,180-2*k]].forEach(([x,y,h],i)=>{R(x,y,16,h,ink);tag(['线上 60','现场 40','东厅 '+(k+10),'西厅 '+(90-k)][i],x<200?76:561,y+h/2)})}
 if(n===22){let a=[[195,123],[440,119],[338,345],[93,275],[551,286],[317,204]],e=[[0,1],[0,3],[0,5],[1,5],[1,4],[2,3],[2,5],[2,4]],hi=new Set([j]);label('联展合作');e.forEach(p=>{let h=p.includes(j);if(h)p.forEach(k=>hi.add(k));L(...a[p[0]],...a[p[1]],h?blue:gray,h?4:2)});a.forEach(([x,y],i)=>{O(x,y,43,i===j?blue:hi.has(i)?sky:gray);tag(['美术馆','书店','剧场','画室','工坊','学院'][i],x,y,i===j?white:ink)})}
 if(n===23){M('馆藏',320,60,27);rep(2,i=>{let x=173+i*294,col=!j||j===i+1?blue:gray;P([[320,88],[320,118],[x,118],[x,158]],col,3);R(x-75,159,150,58,col,6);M(i?'立体':'纸本',x,188,22,col===gray?ink:white);rep(2,k=>{let X=x+(k?70:-70);P([[x,218],[x,270],[X,270],[X,323]],col,3);M(['素描','版画','雕塑','陶器'][i*2+k],X,349,21)})})}
 if(n===24){let a=[[320,77],[501,326],[139,326]];a.forEach(([x,y],i)=>{let [X,Y]=a[(i+1)%3];turn(x,y,Math.atan2(Y-y,X-x)*180/Math.PI,()=>{let l=Math.hypot(Y-y,X-x)-55;L(50,0,l,0,muted,4);P([[l,0],[l-19,-10],[l-19,10]],muted)});O(x,y,50,i===j?blue:gray);M(['观察','调整','复测'][i],x,y,22,i===j?white:ink)});M(v('问题清单','修订方案','对照结果'),320,238,22)}
}

function item(){return db[current]}
function drawPreview(j){
 if(cache[j])return cache[j];
 let canvas=document.createElement('canvas');canvas.width=1280;canvas.height=880;c=canvas.getContext('2d',{willReadFrequently:true});c.scale(2,2);c.imageSmoothingQuality='high';seed=10123;save(()=>painters[item().g](current%25,j));cache[j]=canvas;return canvas
}

  return {prepare(e){return Promise.all(e.assets.map(m=>loading[m]||(loading[m]=new Promise((yes,no)=>{let img=new Image();img.onload=()=>{images[m]=img;yes()};img.onerror=no;img.src=pack.assets[m]}))))},draw(e,j){current=e.index-1;choice=j;cache={};db[current]=e;return drawPreview(j)}}
  })();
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
