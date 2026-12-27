import {icon} from './icons.mjs'
let raf
export function close(){cancelAnimationFrame(raf)}
export function start(){
const host=document.querySelector('.show')
host.innerHTML='<div class="coast"><canvas aria-label="海岸灯塔与日照" width="1920" height="720"></canvas></div><div class="timeline"><button aria-label="播放昼夜变化" title="播放昼夜变化">'+icon('play',16)+'</button>'+icon('sun',20)+'<input aria-label="港口时间" type="range" min="360" max="1320" step="1" value="1050">'+icon('moon',19)+'<output></output></div>'
const el=s=>host.querySelector(s),can=el('canvas'),c=can.getContext('2d'),r=el('input'),out=el('output'),btn=el('button')
c.scale(2,2)
let seed=1;const rand=()=> (seed=seed*16807%2147483647)/2147483647,poly=(col,...p)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()},box=(col,...p)=>{c.fillStyle=col;c.fillRect(...p)},dot=(col,x,y,w,h=w)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()},line=(col,w,...p)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()},grad=(y,h,...cols)=>{let g=c.createLinearGradient(0,y,0,h);cols.forEach((s,i)=>g.addColorStop(i/(cols.length-1),s));return g},L=(a,b,t)=>a+(b-a)*t,cl=t=>Math.max(0,Math.min(1,t)),blend=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(L(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),cl(t))).toString(16).padStart(2,'0')).join('')
const grain=document.createElement('canvas');grain.width=520;grain.height=300;let g=grain.getContext('2d'),noise=g.createImageData(520,300);for(let i=0;i<noise.data.length;i+=4){let v=rand()>.5?255:0;noise.data.set([v,v,v,rand()*27],i)}g.putImageData(noise,0,0);let pattern=c.createPattern(grain,'repeat')
function paint(){
seed=153
let h=+r.value/60,dt=(h-6)/16,a=cl((h-13)/4.5)+cl((10-h)/4)*.75,n=cl((h-17.5)/2.7),col=(day,sun,night)=>blend(blend(day,sun,a),night,n),light=col('#fff9dc','#ffdfa2','#8e9cad'),deep=col('#164954','#143b44','#09162c'),sea=col('#48a5af','#63999a','#364873'),red=col('#df4428','#e35027','#6a3641'),snow=col('#fffbe2','#fff0cb','#8397b3')
out.textContent=String(Math.floor(h)).padStart(2,'0')+':'+String(+r.value%60).padStart(2,'0');r.setAttribute('aria-valuetext',out.textContent);r.style.setProperty('--amount',dt*100+'%')
const sx=80+dt*445,sy=207-157*Math.sin((h-5.55)*Math.PI/13.7)
box(grad(0,219,col('#5cafd3','#6498ab','#0c1935'),col('#afe3ec','#ffd19b','#29466b'),col('#fffad7','#ff985e','#75617e')),0,0,960,220)
let glow=c.createRadialGradient(sx,sy,7,sx,sy,255);glow.addColorStop(0,'#fff6bdcf');glow.addColorStop(1,'#ffe89800');c.globalAlpha=1-n;box(glow,0,0,960,218);dot('#fffbd8',sx,sy,32);c.globalAlpha=n;for(let j=0;j<103;j++)dot('#fffae9',rand()*960,rand()*180,rand()*.94);dot('#f8efd9',283,71,22);c.globalAlpha=1;seed=51
// Wind-swept streaks of cloud
for(const [x,y,w] of [[-20,57,210],[186,106,107],[505,88,125],[771,63,241],[777,118,150],[-25,130,145],[347,64,60],[275,141,80],[462,149,155]]){
 let pale=col('#fffcec','#ffedba','#587494');c.globalAlpha=.75-.45*n
 for(let j=0;j<23;j++){let u=rand(),z=(1-Math.abs(u-.47)*1.8);let v=w*(rand()*.22+.045);dot(pale,x+w*u,y-rand()*w*.072*z,v,rand()*w*.018*z+.55)}
 box(pale,x-w*.12,y,w*1.24,1);c.globalAlpha=1}
function ridge(points,color,base,jit){let p=[points[0],base];for(let i=0;i<points.length-2;i+=2)for(let x=points[i];x<points[i+2];x+=2)p.push(x,L(points[i+1],points[i+3],(x-points[i])/(points[i+2]-points[i]))+rand()*jit+Math.sin(x/9)*jit*.55);poly(color,...p,points.at(-2),points.at(-1),points.at(-2),base)}
ridge([0,125,46,147,115,143,196,178,272,168,380,208,520,181,549,183,612,153,665,170,802,126,960,143],col('#81b6c4','#be907d','#385476'),223,2.6)
ridge([0,141,82,156,124,173,155,168,235,192,267,192,355,214,459,206,540,188,609,177,683,195,779,157,960,122],col('#558ea4','#7a8184','#2b3f60'),222,3)
ridge([0,154,50,170,96,170,198,210,270,215,327,224,540,211,627,176,703,207,756,212,848,165,960,136],col('#33677c','#496875','#17354c'),221,2)
box(grad(218,360,col('#91cfd0','#eab883','#555779'),sea,deep),0,218,960,145)
for(let j=0;j<900;j++){let y=219+rand()*144,x=rand()*960,u=(y-217)/142,k=rand();box(k>.5?'#f6f7df35':'#213e5224',x,y,rand()*35+2,.4+u*1.2)}
c.globalAlpha=1-n;for(let j=0;j<190;j++){let y=rand()*142,x=sx+(rand()-.5)*(70+y)*(.25+rand());box('#ffeab69c',x,y+218,rand()*21,.6+rand()*1.25)}c.globalAlpha=1
function boat(x,y,z){c.save();c.translate(x,y);c.scale(z,z);poly(deep,-17,0,16,0,11,5,-10,5);poly(snow,-15,-2,1,-37,1,-2);poly(light,4,-29,15,-2,4,-2);line(deep,.7,2,-39,2,0);box('#f7e5ca88',-10,7,24,1);c.restore()}
boat(303,268,.84);boat(368,244,.39);boat(138,236,.28)
for(let i=0;i<8;i++){let x=165+rand()*182,y=53+rand()*73,z=rand()*5+3;line(deep,1.1,x-z,y-z*.23,x-z*.3,y,x,y+z*.34,x+z*.45,y-z*.16,x+z,y-z*.25)}
function pine(x,y,h,color){box(color,x-h*.018,y-h,h*.036,h);for(let i=0;i<10;i++){let v=i/10,b=h*(.02+v*.18),t=y-h+h*v*.84;poly(color,x,t-h*.09,x-b*(.75+rand()*.5),t+h*.15,x,t+h*.1,x+b,t+h*.14)}}
for(let i=0;i<110;i++){let x=720+rand()*250;pine(x,224,rand()*44+(x-720)*.27,deep)}
let cliff=col('#376361','#314f4b','#12243c'),grass=col('#9fbc63','#d99b47','#3a4653')
ridge([440,304,485,289,521,258,559,249,593,212,631,202,723,199,768,180,830,189,960,143],cliff,360,4)
poly(deep,431,305,506,290,544,287,565,259,624,248,649,229,717,203,747,218,794,199,871,245,960,171,960,360,735,360,649,326,585,324,533,308)
for(let i=0;i<85;i++){let x=488+rand()*456,y=Math.max(207,292-(x-488)*.45)+rand()*20,w=rand()*50+14;poly([deep,cliff,col('#5b8171','#9d714b','#2b3651')][i%3],x,y,x+w*.64,y-8,x+w,y,x+w*.75,y+rand()*20,x-10,y+12)}
poly(grass,515,261,600,211,635,201,760,184,888,205,746,213,646,214,617,224,571,249)
for(let j=0;j<25;j++){let x=750+rand()*188;pine(x,207,rand()*82+29,deep)}
function house(x,y,z){c.save();c.translate(x,y);c.scale(z,z);box(snow,0,-21,52,21);box(cliff,33,-21,19,21);poly(snow,0,-21,17,-36,33,-21);poly(red,17,-36,43,-36,56,-20,32,-20);box(deep,13,-13,7,13);box(n>.35?'#ffce68':deep,25,-14,5,6);box(red,36,-43,5,10);c.restore()}
house(713,196,1.08);house(607,208,.69)
c.save();c.translate(678,205)
poly(snow,-24,0,-13,-98,13,-98,24,0);poly(col('#afbfba','#c29573','#485472'),6,-96,13,-96,24,0,10,0)
poly(red,-17,-70,17,-70,20,-47,-20,-47);box(deep,-20,-103,40,6);box(deep,-12,-125,24,23);box(n>.2?'#fff593':light,-9,-122,18,16);line(deep,1.6,0,-125,0,-104);poly(red,-17,-125,0,-139,17,-125);line(deep,2,0,-145,0,-138);dot(deep,0,-145,2)
for(let i=-20;i<=20;i+=5)box(deep,i,-112,1,12);box(deep,-20,-112,41,1);box(deep,-7,-26,11,26);box(deep,-5,-89,6,10);box(deep,-5,-65,6,9)
c.globalAlpha=n;poly('#ffe5954d',-9,-117,-520,-93,-533,18,-10,-114);dot('#fff2a265',0,-114,22);c.restore()
for(let j=0;j<60;j++){let x=580+rand()*272;box(cliff,x,207+(640-x)*.1,rand()*16,.8)}
for(let j=0;j<24;j++){let x=rand()*200-30;pine(x,365,Math.max(41,197-x*.8)*(.55+rand()*.6),deep)}
ridge([0,265,65,296,143,309,256,361,520,368,685,310,767,252,844,209,960,169],col('#123c42','#102e34','#081429'),365,6)
for(let i=0;i<58;i++){let x=735+rand()*240;pine(x,377-(x-730)*.42,rand()*146+20,deep)}
for(let i=0;i<145;i++){let x=rand()*970,y=344+rand()*17;if(x<196||x>741)dot(i%3?grass:red,x,y,rand()*2+.6,1+rand()*2)}
box(pattern,0,0,960,360)
}
function stop(){close();raf=null;btn.innerHTML=icon('play',16);btn.setAttribute('aria-label','播放昼夜变化')}
r.oninput=()=>{stop();paint()};btn.onclick=()=>{if(raf){stop();return}btn.innerHTML=icon('pause',16);btn.setAttribute('aria-label','暂停');let t0=performance.now(),v=+r.value;function step(t){r.value=360+(v-360+Math.floor((t-t0)/21))%960;paint();raf=requestAnimationFrame(step)}raf=requestAnimationFrame(step)}
can.style.touchAction='pan-y';function slide(e){let b=can.getBoundingClientRect();r.value=360+960*cl((e.clientX-b.left)/b.width);r.oninput()}can.onpointerdown=e=>{can.setPointerCapture(e.pointerId);slide(e)};can.onpointermove=e=>{if(can.hasPointerCapture(e.pointerId))slide(e)};paint()
}