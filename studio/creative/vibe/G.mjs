const pack={},mini=false,q=s=>document.querySelector(s);
 let e,variant,ver=0,promptText,rootMounted;
 function tokenValid(){return rootMounted===q('.show')&&q('#ask')}
 export function close(){ver++;if(typeof stopGame==='function')stopGame()}
 export function start(term){
 close();rootMounted=q('.show');e={...term};variant=e.id==='I32'?2:['I76','I77','I78','I79','I80','I81','I82','I83','I84','I98','I100'].includes(e.id)?0:1;
 promptText=e.optsP?.[variant]||e.prompt;q('#ask').textContent=promptText;demo()}
 ;
let stopGame=()=>{};
function paint(c,n,k,t,live=null){
const {sin:S,cos:C,PI,sqrt,round:r,floor:F,min,max,abs,exp,hypot}=Math,T=2*PI,P=(a,b,d)=>[a,b,d][k],sat=(x,a=0,b=1)=>max(a,min(x,b)),mix=(a,b,q)=>a+(b-a)*q,j=u=>4*sat(u)*(1-sat(u)),A=(m,f)=>Array.from({length:m},(_,i)=>f(i));
let seed=431,random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),B='#101a31',W='#fff8dd',G='#ffcf51',H='#fe7058',J='#6ae6c4',D='#39506b';
function save(f){c.save();f();c.restore()}
function at(x,y,a,s,f){save(()=>{c.translate(x,y);c.rotate(a);c.scale(s,s);f()})}
function fade(v,f){save(()=>{c.globalAlpha=sat(v);f()})}
function R(x,y,w,h,b){c.fillStyle=b;c.fillRect(r(x),r(y),r(w),r(h))}
function O(x,y,w,b,h=w){c.fillStyle=b;c.beginPath();c.ellipse(x,y,w,h,0,0,T);c.fill()}
function ring(x,y,z,b=W,w=3,f=1){if(f<=0)return;c.strokeStyle=b;c.lineWidth=w;c.beginPath();c.arc(x,y,z,-PI/2,T*f-PI/2);c.stroke()}
function poly(a,b=W,w=0,d=false){c.beginPath();for(let [x,y] of a)c.lineTo(x,y);if(w){c.strokeStyle=b;c.lineWidth=w;c.setLineDash(d?[9,7]:[]);c.stroke();c.setLineDash([])}else{c.fillStyle=b;c.fill()}}
function L(x,y,X,Y,b=W,w=3,d=false){poly([[x,y],[X,Y]],b,w,d)}
function box(x,y,w,h,b=W,d=false){poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],b,3,d)}
function arr(x,y,X,Y,b=G){L(x,y,X,Y,b,4);at(X,Y,Math.atan2(Y-y,X-x),1,()=>poly([[3,0],[-15,-8],[-15,8]],b))}
function txt(v,x,y,s=22,b=W){c.font='bold '+s+'px monospace, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=b;c.fillText(v,x,y)}
function tag(v,x=108,y=40,b=W){let w=max(145,String(v).length*13+28);R(x-w/2,y-19,w,38,B);txt(v,x,y,20,b)}
function gem(x,y,b=G,s=1){at(x,y,0,s,()=>{poly([[0,-22],[17,-3],[0,19],[-17,-3]],B);poly([[0,-18],[13,-3],[0,15],[-13,-3]],b);poly([[0,-18],[0,-3],[-13,-3]],W);poly([[0,15],[0,-3],[13,-3]],'#0005')})}
function hero(x,y,s=1,u=0,a=0){at(x,y,a,s,()=>{let v=r(7*u);R(-13-v,-13,11,13,B);R(5+v,-13,11,13,B);R(-16,-30,30,21,B);R(-12,-27,23,15,W);R(-27,-23,12,14,B);R(-24,-21,7,10,H);R(-20,-53,40,28,B);R(-15,-58,30,5,B);R(-16,-50,32,22,G);R(-12,-54,24,7,G);R(-12,-50,14,4,W);R(-6,-46,26,15,B);R(0,-43,4,7,J);R(12,-43,4,7,J);R(-18,-30,33,7,H);R(-29,-29,13,5,H);R(-38,-32-v/2,12,6,H);R(-25,-44,7,10,'#d68239');R(6+v,-21,10,8,B);R(8+v,-20,6,5,G)})}
function crate(x,y,s=1){at(x,y,0,s,()=>{R(-29,-58,58,58,B);R(-26,-55,52,52,'#ad5940');box(-21,-50,42,42,'#ffbe67');L(-20,-10,19,-49,G,6);R(-26,-55,52,5,'#ffdf8b')})}
function pine(x,y,h=100,b='#123440',v='#23565a'){R(x-h*.04,y-h*.38,h*.08,h*.38,b);A(10,i=>{let w=h*(.03+i*.023-i%4*.008);R(x-w,y-h+i*h*.081,w*2,h*.09,b);R(x-w,y-h+i*h*.081,w*.7,h*.09,v)})}
function sky(offset=0,speed=.22,fog=0){
 let [u,v,w,a,b,d]=[['#485bb1','#ec9292','#ffcb81','#98738c','#564e79','#243b52'],['#142442','#446cb0','#8edbdd','#3c6e94','#315373','#152844'],['#a95353','#f29154','#ffdc88','#ad5258','#693950','#2b2238'],['#227590','#69b9b5','#ffe3a0','#508b8d','#28696f','#16384a'],['#293462','#8967ac','#ffb39b','#695688','#383969','#19264e']][n===71?k:n<=20?(n>10?3:0):n<=40?4:n<=60?3:n<=80?1:n>=101?0:2];
 for(let i=0;i<36;i++){R(0,i*10,640,10,u);fade(i/17,()=>R(0,i*10,640,10,v));fade((i-8)/17,()=>R(0,i*10,640,10,w))}
 O(490,89,49,w);A(27,i=>R((i*97+30)%640,(i*i*3+12)%116,i%3?3:6,3,'#fffddd99'))
 for(let j=0;j<2;j++){for(let x=-10;x<655;x+=5){let v=x+offset*(j?.55:speed),y=193+j*42-abs(S(v*.012+j*2))*62+S(v*.041)*8+S(v*.009)*23;R(x,y,6,360-y,j?b:a)}fade(fog*(j?.34:.75),()=>R(0,0,640,360,'#e9f3ef'))}
 for(let i=-1;i<12;i++){let x=i*115+46-offset*.82;if(x>-55&&x<710)pine(x,297,68+abs(S(i*2.3+3))*100,d,b)}
 fade(fog*.22,()=>R(0,130,640,230,'#e9f3ef'));R(0,289,640,71,d)
}
function island(x,y,w,h=105){R(x,y,w,h,B);R(x,y,w,8,'#86d5a6');R(x,y+8,w,8,'#387874');A(F(w/18),i=>{R(x+i*18,y+16,11,3+abs(S(i*123))*14,'#235265');if(i%3===0)R(x+i*18,y-6,4,7,'#a3e6b1')})}
function field(){sky();island(0,284,640)}
function board(){R(0,0,640,360,B);A(24,i=>{L(i*30,0,i*30,360,'#223049',1);L(0,i*30,640,i*30,'#223049',1)})}
function flag(x,y,b=H){R(x-2,y-74,5,74,W);poly([[x+3,y-74],[x+42,y-63],[x+3,y-48]],b)}
function path(fn,lim=1,b='#fffaddcf'){poly(A(85,i=>fn(lim*i/84)),b,3,true)}
c.save();c.scale(c.canvas.width/640,c.canvas.height/360);c.clearRect(0,0,640,360);
if(n===0){sky();island(0,248,404);island(522,246,140);pine(61,248,188);pine(121,248,135);pine(607,246,155);hero(356,248,1.94,.8);gem(434,147,G,1.1);gem(484,129,G,1.1);gem(534,147,G,1.1);flag(556,246);path(u=>[387+156*u,246-67*j(u)]);}
else if(n>=101){
 sky();let early=n===102,hold=n===103,u=t*1.65,x=46+333*u,start=early?.60:hold?.34:.44,delay=live??(early?-90:hold?P(50,130,240):80),ok=hold||abs(delay)<=(early?P(0,120,200):P(0,100,180)),launch=early?start:start+delay/1e3;
 if(early){island(0,135,113);island(144,278,495);flag(580,278)}
 else if(hold){island(0,278,640);[106,158,211].forEach(y=>gem(294,y))}
 else{island(0,247,193);island(431,247,220);flag(565,247)}
 function jy(z){let d=z-launch;if(early&&z<start)return 135+143*sat((z-.2)/.4)**2;
 if(hold){let v=sat(z-start,0,delay/1000),s=max(0,z-start-v),h=690*v-610*v*v+.45*(690-1220*v)*s-610*s*s;return 278-max(0,h)}
 if(!early&&!ok)return 247+1170*max(0,z-start)**2;
 if(d<0)return early?278:247+1170*max(0,z-start)**2;
 let off=early?0:1170*(delay/1000)**2;return (early?278:247)+off*(1-sat(d/.8))-142*j(d/.8)}
 if(!hold){let a=46+333*start,z=early?P(0,120,200):P(0,100,180);R(28,307,240,28,B);R(36,318,z*.93,6,J);R(34+abs(delay)*.93,310,4,21,G);L(a,69,a,284,J,2,true);L(a,86,a+(early?-1:1)*z/3,86,J,7)}let tx=46+333*(start+(hold?0:delay/1000));path(a=>[46+333*a,jy(a)-4],1.65);L(tx,65,tx,316,G,2,true);O(tx,jy((tx-46)/333)-5,7,G);hero(x,jy(u),1.12,S(23*u));tag(hold?'按住 '+delay+' ms':(early?'提前 ':'离台后 ')+abs(delay)+' ms',127);tag(hold?'最高 '+r(278-min(...A(171,i=>jy(i/100))))+' px':ok?'起跳成功':'输入失效',520,321,ok?J:H)
}else if(n<=20){
 field();
 if(n===1){let w=P(24,44,72),x=min(112+500*t,446-w/2);island(446,114,194,171);hero(x,284,1.2);box(x-w/2,216,w,68,G);L(446,100,446,284,W,2,true);tag('W = '+w+' px')}
 if(n===2){let a=P(1,2,4),v=402/a,x=94+v*t;crate(x,284);arr(x+33,250,x+33+v/5,250);txt(a+' kg',x,190);tag(r(v*t)+' px')}
 if(n===3){let z=P(35,70,120),x=78+t*486,b=abs(x-320)<=z?J:H;O(320,246,z,b+'35');ring(320,246,z,b);R(311,106,18,123,B);O(320,106,20,B);O(320,106,13,b);hero(x,284)}
 if(n===4){hero(100,284);gem(335,194,G,1.8);island(429,190,161);box(298,151,74,86,k!==0?J:D,k===0);box(427,187,164,97,k!==1?J:D,k===1);L(197+409*t,84,197+409*t,292,W);tag(P('01','10','11'))}
 if(n===5){hero(90,240,1.35);island(0,240,133);let z=P(-.445,0,.445);A(3,i=>{let X=i===1?454:306,Y=185+(i-1)*83;crate(X,Y+29);if(i===k){let xx=X-29,yy=185+z*(xx-91);L(91,185,xx,yy,G,4);O(xx,yy,8,W)}})}
 if(n>=6&&n<=10){let u=t*1.7,a=P(.1,.5,1),g=P(180,360,720),d=min(u,300/g),x=0,y=284;
 if(n===6)x=64+280*(u<a?u*u/2/a:u-a/2);
 if(n===7){x=150+300*d-g*d*d/2;flag(150,284);tag(r(45000/g)+' px');L(x,292,x,316,G);L(150,305,x,305,G)}
 if(n===8){let pt=u=>[112+430*u-150*k*u*u,284-172*j(u)];path(pt);[x,y]=pt(t)}
 if(n===9){let z=P(80,180,300);x=126+z*sat((t-.3)*10);A(6,i=>fade(i/8,()=>hero(126+(x-126)*i/6,284)));arr(126,186,126+z,186)}
 if(n===10){let a=P(.1,.32,.7),s=u-.7;x=s<0?320+300*s:s<a?320+300*s-150*s*s/a:320+150*a-(s-a)*206;flag(320,284);L(320+150*a,132,320+150*a,284,G,3,true)}
 hero(x,y,1,S(u*29),n===10&&u>.7?-.14:.08);if(n===6||n===10)arr(x,195,x+(n===10&&u>.7?-70:70),195)}
 if(n>=11&&n<=15){let v=n===11?P(300,400,500):420,g=n===12?P(650,950,1450):900,extra=n===13?k+1:1;
 let fn=u=>{let z=u-v/g,h=z<=0?v*u-g*u*u/2:v*v/(2*g)-g*extra*z*z/2;if(n===14&&k){let d=u-P(0,.26,.62);if(d>=0){let a=u-d;h=v*a-g*a*a/2+380*d-g*d*d/2}}return[n===15?501-(k+1)*100*u:78+320*u,284-max(0,h)]};
 if(n===15)island(524,122,116,164);if(n===13)path(a=>[78+320*a,284-max(0,v*a-g*a*a/2)],1.5,'#ffab61');path(fn,1.5);let [x,y]=fn(t*1.5);hero(x,y,1,S(t*20));tag(r(284-y)+' px')}
 if(n===16){let a=P(.12,.3,.6)*950,z=min(2.9*t,300/a),x=90+300*z-a*z*z/2;crate(x,284);L(86,316,x,316,G);tag('μ = '+P(.12,.3,.6))}
 if(n===17){let e=P(.2,.6,.9),u=t*2.9,ht=184,h=ht*(1-u*u);if(u>1){u--;let z=e;for(let i=0;i<18&&z>.01;i++){if(u<=2*z){h=ht*z*z*j(u/(2*z));break}u-=2*z;z*=e}}O(94+t*448,262-max(0,h),22,G);L(52,262-ht*e*e,588,262-ht*e*e,W,2,true);tag((ht*e*e).toFixed(1)+' px')}
 if(n===18){island(174,179,308,21);let f=q=>P(284-211*j(q),63+221*q*q,179+105*sat((q-.35)*1.55)**2);path(q=>[130+380*q,f(q)]);let y=f(t);if(k===0&&t>.5)y=min(y,179);if(k===1)y=min(y,179);hero(130+380*t,y)}
 if(n===19){poly([[172,284],[480,92],[640,92],[640,284]],B);L(172,284,480,92,J,8);L(480,92,640,92,J,8);let x=min(k===0?172:553,65+t*480);hero(x,284-sat((x-172)/308)*192);txt('32°',380,223);tag(P(20,35,50)+'° · '+(k?'通过':'受阻'))}
 if(n===20){R(350,69,8,215,W);let a=P(1,9,36);A(a+1,i=>ring(110+i*432/a,196,13,'#fff8',2));let x=min(110+t*519,P(542,350,337));O(x,196,13,G);tag(x>363?'穿透':x>=337?'接触':'移动中')}
}
else if(n<=40){
 if(n<=26||n===30){let dx=t*(n===21?280:374),x=320+(n===24?240:dx),cam=[dx*k/2,max(0,dx-P(0,60,140)),dx+k*80,240*(1-exp(-t*1.6/P(.08,.3,.7))),dx,dx,0,0,0,min(dx,320-P(0,60,140))][n-21];
 sky(cam,n===26?P(0,.25,1):.25);
 save(()=>{if(n===25){c.translate(320,190);c.scale(P(.75,1,1.5),P(.75,1,1.5));c.translate(-320,-190)}island(-120,284,890);A(6,i=>{let xx=96+198*i-cam;pine(xx,284,98);R(xx-6,281,14,8,G)});if(n===30){R(960-cam,0,400,360,B);flag(911-cam,284)}hero(x-cam,284,1,S(t*39))});
 if(n===22)box(320-P(0,60,140),85,max(2,P(0,120,280)),211,G,true);
 if(n===24||n===23)L(320,31,320,329,W,2,true);if(n===21||n===26)tag('Δx '+r(cam)+' px')}
 if(n===27){sky();R(0,165,640,198,B);let f=320/Math.tan(P(45,70,105)*PI/360);for(let a=-4;a<5;a++)L(320+a*f*.56,360,320,165,D);for(let i=14;i>0;i--){let w=f/(2+i*1.25-t*1.25);L(0,165+w,640,165+w,D,1);for(let s of [-1,1]){let X=320+s*w*2;R(X-w*.09,165-w,w*.18,w*2,D);O(X,165-w,w*.12,G)}}}
 if(n===28){board();A(4,i=>{let y=k===2?164:290-i*53;L(64,y,575,y,D,2,true);crate(106+i*137,y,P(1/(1+i*.43),1,1)*1.43);if(k===2)crate(106+i*137,295,1.43/(1+i*.43))})}
 if(n===29){save(()=>{if(k!==2)c.filter='blur(5px)';sky()});island(0,284,640);save(()=>{if(k!==1)c.filter='blur(5px)';hero(326,284,2.35)});save(()=>{if(k!==0)c.filter='blur(7px)';A(24,i=>{let x=random()*640,y=260+random()*100;L(x,y,x+13,370,'#356a66',7);O(x,y,14,G)})})}
 if(n>=31&&n<=35){let time=t*1.5,age=time-.5,hold=n===31?P(0,.09,.22):0,u=max(0,age-hold),shake=n===32&&age>0?P(0,6,18)*exp(-age*5):0;
 field();save(()=>{c.translate(S(90*u)*shake,C(64*u)*shake);field();let y=age<0?92+192*(time/.5)**2:284-86*j(u/.68);
 if(n===31){crate(320,y);if(age>=0&&age<=hold)A(10,i=>L(320+45*C(i*.63),255+45*S(i*.63),320+76*C(i*.63),255+76*S(i*.63),G,5));tag(hold*1000+' ms')}
 if(n===32)hero(320,age<0?y:284,1.4);
 if(n===33){let z=1+k*.18*(exp(-18*abs(age))-.52*S(u*4.6)*exp(-u*3));O(320,y-45/z,45*z,G,45/z);O(334,y-53/z,5,B);O(306,y-53/z,5,B)}
 if(n===34){let x=t*510+78;A(P(1,4,8),i=>fade(.65-i*.076,()=>hero(x-i*31-31,264,1.45,1,.18)));hero(x,264,1.5,1,.18)}
 if(n===35){hero(320,age<0?y:284,1.45);if(age>=0)A(P(6,24,60),i=>{let x=320+(random()-.5)*u*700,y=282-random()*u*520+450*u*u;if(y<286)fade(1-u,()=>R(x,y,8,8,i%2?G:W))})}});
 if(n===32)for(let x of [32,608])for(let y of [28,330]){L(x,y,x+(x===32?27:-27),y);L(x,y,x,y+(y===28?27:-27))}if(n===31)R(22,323,t*596,6,G)}
 if(n>=36){field();let x=90+min(460,460*t*(n===36?P(.25,1,1.5):1)),u=t*1.5;
 if(n===36){hero(x,284,1.2,S(x*.1));ring(70,73,34,B,10);ring(70,73,34,G,10,t)}
 if(n===37){let a=P(0,.16,.36);hero(320,284-160*j((u-a)/.84),u<a?.79:1.25);if(a>0)R(251,309,138*sat(u/a),7,J);tag(a*1000+' ms')}
 if(n===38){hero(x,284);R(98,68,444,45,B);R(109,79,422*(1-.4*sat((u-.25-P(0,.3,.7))/.42)),23,H);R(109,79,422*(u>=.25?.6:1),23,J);tag(u<.25?'100':'60',320,137);tag(P(0,.3,.7)+' s',110,324)}
 if(n===39){hero(320,284);box(44,35,552,290,'#fffa',true);let a=P(-2.55,.015,.69),d=min(276/abs(C(a)),145/abs(S(a)));let X=320+d*C(a),Y=180+d*S(a);L(320,180,X,Y,W,2,true);at(X,Y,a,1,()=>poly([[17,0],[-14,-16],[-7,0],[-14,16]],G))}
 if(n===40){let q=[.18,.33,.63],w=P(0,.18,.4),p=[];q.forEach((s,i)=>{if(t<s)gem(90+s*460,216);else if(i&&s-q[i-1]<=w+.0001)p[p.length-1][1]+=10;else p.push([s,10])});hero(x,274,1.2);p.forEach(([s,v],i)=>txt('+'+v,90+s*460,180-(t-s)*88,26,G))}
 }
}
else if(n<=60){
 if(n<=45){sky();if(n===41){let g=P(20,40,80);for(let x=0;x<640;x+=g){let y=240-F(x/160)*40;for(let a=y;a<360;a+=g){R(x,a,g-2,g-2,a===y?'#55a489':B);R(x,a,g-2,6,a===y?J:D)}}hero(75,240)}
 if(n===42){board();for(let i=-1;i<=1;i++)for(let b=-1;b<=1;b++)R(269+i*106,129+b*106,102,102,'#27736d');if(k)A(k*2,i=>L(320,180,320+106*C(i*PI/2),180-106*S(i*PI/2),G,32));O(320,180,17,G)}
 if(n===43){island(0,238,162,122);island(478,238,162,122);if(!k)island(162,238,316,122);if(k===1)A(7,i=>island(162+i*45,238-min(i,6-i)*24,45,205));if(k===2){A(14,i=>R(162+i*23,238+22*S(i/13*PI),21,16,'#f1b064'));L(162,188,478,188,G)}hero(105,238);flag(556,238)}
 if(n===44){A(3,i=>{island(28+i*210,248-i*18,159,163);flag(134+i*210,248-i*18,i<=k?G:D)});hero(72+210*k,248-18*k+(t>.42&&t<.64?((t-.42)*5)**2*186:0))}
 if(n===45){let dx=k===1?0:155,dy=k===0?0:-76,s=-C(T*t),x=320+s*dx,y=211+s*dy;L(320-dx,211-dy,320+dx,211+dy,W,3,true);island(x-75,y,150,24);hero(x,y)}}
 if(n>=46&&n<=50){board();let N=17,px=u=>64+32*(u%N),py=u=>52+32*F(u/N),pt=u=>[px(u),py(u)],wall=new Set(),mud=new Set(),start=69,goal=83;
 A(9,i=>{if(n===46?k===0||abs(i-4)>=P(0,1,2):n===49?false:i>=2&&i<8)wall.add(i*N+8)});if(n===49)A(6,i=>mud.add(74+i));
 let d={[start]:0},par={},Q=[start],seen=new Set(),h=u=>n!==48||!k?0:k===1?abs(15-u%N)+abs(4-F(u/N)):hypot(15-u%N,4-F(u/N));
 while(Q.length){Q.sort((a,b)=>d[a]+h(a)-d[b]-h(b)||h(a)-h(b));let u=Q.shift();if(seen.has(u))continue;seen.add(u);if(u===goal&&n>=48)break;
 for(let v of [u+1,u-N,u-1,u+N]){if(v<0||v>=N*9||abs(v%N-u%N)>1||wall.has(v))continue;let z=d[u]+(mud.has(v)?P(1,3,8):1);if(z<(d[v]??1e6)){d[v]=z;par[v]=u;Q.push(v)}}}
 let route=[];for(let a=goal;a!==undefined&&seen.has(a);a=par[a])route.unshift(a);
 A(N*9,i=>{let on=seen.has(i)&&(n===47?d[i]<=P(4,9,18):true);R(px(i)-14,py(i)-14,28,28,wall.has(i)?'#8393a9':mud.has(i)?'#a56849':on&&n!==50?'#226968':'#24344f')});
 if(n>=48){if(n===50){poly(route.map(pt),D,4,true);if(k===1)route=route.filter((u,i,a)=>!i||i===a.length-1||u-a[i-1]!==a[i+1]-u);if(k===2)route=[start,7+N,9+N,goal]}
 poly(route.map(pt),G,4);route.forEach(u=>O(...pt(u),5,W));if(route.length)O(...pt(route[F((route.length-1)*t)]),10,H)}
 O(...pt(start),10,W);O(...pt(goal),10,G);
 if(n===48||n===49)txt(n===48?'VISITED '+seen.size+'   /   STEPS '+(route.length-1):'COST '+d[goal]+'   /   MUD × '+P(1,3,8),320,334,18,J)}
 if(n===51||n===52){field();let s=n===51?['巡逻','靠近','搜索']:['充电','采集','巡逻'];let x=P(135,320,505);
 if(n===52){tag('选择',320);A(3,i=>L(320,60,135+i*185,108,i===k?G:D))}else L(100,114,540,114,W);
 A(3,i=>{R(75+185*i,92,120,46,i===k?G:B);txt(s[i],135+i*185,116,22,i===k?B:W)});hero(x+(k===0&&n===52?0:k===1?120*(t-1):S(t*6.28)*66),284,1.2,S(t*21));if(n===52&&k===0)R(95,185,80*t,10,J);if(k===1)gem(355,253)}
 if(n===53){board();let a=P(15,40,75)*PI/180;poly([[183,180],...A(50,i=>[183+295*C(a*(i/24.5-1)),180+295*S(a*(i/24.5-1))])],'#1d766e');hero(180,210);let num=0;for(let q of [-.96,-.55,.08,.41,.82]){let d=abs(q)>.8?169:238;gem(183+C(q)*d,180+S(q)*d,abs(q)<a?G:D,.86);if(abs(q)<a)num++}tag('N = '+num)}
 if(n===54){field();hero(89,284,1.3);gem(534,117,G,1.5);if(k)island(310,k===1?208:96,64,201);L(103,232,534,117,W,2,true);L(103,232,k===2?310:534,k===2?177:117,k===2?H:J,4);if(k===2)O(310,177,9,G)}
 if(n===55){board();let d=P(80,110,160),x=56+t*115;ring(250,180,d,H,4);ring(250,180,80,J);hero(250,208);gem(250+x,180,x>d?D:G);tag(x>d?'已退出':'跟随中',504)}
 if(n>=56){board();if(n===56){let a=P([[88,180],[552,180],[88,180]],[[108,95],[485,95],[535,256],[108,256],[108,95]],[[82,270],[232,96],[417,265],[564,92]]);poly(a,J,3,true);a.forEach(q=>O(...q,8,G));let u=min(.99999,t)*(a.length-1),i=F(u);hero(...a[i].map((v,j)=>mix(v,a[i+1][j],u-i)))}
 if(n===57){let z=P(20,90,180),d=650*t,s=410-z;ring(470,180,z,J);flag(470,180);hero(60+(d<s?d:410-z*exp(-(d-s)/z)),187)}
 if(n>=58){let a=A(14,i=>{let q=T*i/14;return [320+(n===58?47:225)*C(q),180+(n===58?44:123)*S(q),S(i*4.66)*2]});let mean=Math.atan2(a.reduce((s,o)=>s+S(o[2]),0),a.reduce((s,o)=>s+C(o[2]),0));if(n===60)ring(320,180,9,H);a.forEach(([x,y,q],i)=>{let u=x,v=y;if(n===58){for(let [X,Y] of a){let d=hypot(X-x,Y-y),z=P(20,65,115);if(d&&d<z){u+=.32*t*(x-X)*(1-d/z);v+=.32*t*(y-Y)*(1-d/z)}}}if(n===60){u=mix(x,320,k*.45*t);v=mix(y,180,k*.45*t);q=Math.atan2(180-y,320-x)}if(n===59)q=mix(q,mean,k*.5*t);L(x,y,u,v,D,2);at(u,v,q,1,()=>poly([[13,0],[-8,8],[-4,0],[-8,-8]],i===0?G:J))})}}
}
else if(n<=80){
 if(n===61||n===63){board();let a=n===61?k:F(t*P(4,8,16))%4,count=n===61?3:4;let pose=(i,x,y,s)=>hero(x,y,n===61?s*[.73,1,.84][i]:s,[0,1,0,-1][i],i===1?.11:0);
 A(count,i=>{let x=320+(i-(count-1)/2)*111;box(x-49,24,98,90,i===a?G:D);pose(i,x,104,1.14)});pose(a,320,a===1&&n===61?270:321,2.88);if(n===63)tag('F '+F(t*P(4,8,16)),505,246)}
 if(n===62){board();let x=P(0,0,-58),y=P(0,-88,-174);fade(.23,()=>hero(320,287,3));at(320+x,287+y,.55,1,()=>hero(-x,-y,3));L(298+x,287+y,342+x,287+y,H,5);L(320+x,265+y,320+x,309+y,H,5)}
 if(n===64){field();hero(300,272,2.93,k/2*S(t*T*2+1.24),k*.13);R(177,311,272,8,D);R(177,311,k*136,8,G);O(177+k*136,315,10,W)}
 if(n===65){board();for(let i=-1-(k===2);i<=(k===0?0:k===2?2:1);i++)save(()=>{if(i!==0){c.filter=i<0?'hue-rotate(175deg)':'hue-rotate(290deg)';c.globalAlpha=abs(i)===1?.57:.28}hero(320+110*i,235+i*i*21,2.1,S(i*1.8+t*5),i*.13)})}
 if(n===66||n>=71&&n<=75){sky(0,.2,n===75?k*.48:0);island(0,284,640);hero(279,284,1.8);flag(419,284);
 if(n===66||n>=72&&n<=74){let w=c.canvas.width,h=c.canvas.height,p=c.getImageData(0,0,w,h),a=p.data,b=n===72?max(1,r(P(2,8,18)*w/640)):1,mask=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],lev=n===74?P(1,3,7):3;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=(y*w+x)*4,l=(F(y/b)*b*w+F(x/b)*b)*4,X=F(x*180/w),Y=F(y*180/w),err=!k?0:k===1?([0,2,3,1][X%2+Y%2*2]-1.5)/4:(mask[X%4+Y%4*4]-7.5)/16;
 if(n===66&&k===1)a[i]=a[i+1]=a[i+2]=a[i]*.213+a[i+1]*.715+a[i+2]*.072;
 else if(n===72){for(let j=0;j<3;j++)a[i+j]=a[l+j]}
 else if(n===73||n===74||n===66&&k===2){for(let j=0;j<3;j++)a[i+j]=r(a[i+j]*lev/255+(n===73?err:0))*255/lev}}
 c.putImageData(p,0,0)}}
 if(n===67||n===68){board();O(321,305,168,'#080e21',21);let lx=n===67?k-1:-.65;
 for(let y=-125;y<=125;y+=2)for(let x=-125;x<=125;x+=2){let a=x/125,b=y/125,z=1-a*a-b*b;if(z<0)continue;z=sqrt(z);if(n===68){a+=k*.25*S(x*.18)*C(y*.18);b+=k*.25*S(y*.18)*C(x*.18)}
 let v=sat((a*lx-b*.65+z*.65)/(hypot(lx,.65,.65)*hypot(a,b,z)));R(x+320,y+175,2,2,'rgb('+r(35+v*205)+','+r(49+v*139)+','+r(82+v*27)+')')}
 arr(320+lx*206,32,320+lx*133,82,G)}
 if(n===69||n===70){board();O(320,295,114,'#0a1324',20);save(()=>{if(n===70){c.shadowBlur=P(0,10,30)*c.canvas.width/640;c.shadowColor=J;A(3,()=>gem(320,169,J,4.3))}gem(320,169,n===69?P('#234158','#38b49f','#b0fff5'):J,4.3)})}
 if(n===76){board();let a=P(36,12,6),z=P(107,72,43);R(308,168,24,128,'#ae684f');let points=A(a,i=>[320+z*C(i/a*T-t*.09),158+z*S(i/a*T-t*.09)]);poly(points,'#226763');poly([...points,points[0]],J,3);points.forEach(v=>O(...v,4,G));tag('LOD '+k+' / '+a)}
 if(n===77){board();let x=24+164*k,cnt=0;for(let i=0;i<20;i++){let u=54+59*(i%10),y=172+115*F(i/10),b=u+17>=x&&u-17<=x+264;if(b)cnt++;fade(b?1:.19,()=>pine(u,y,82,'#287372',J))}box(x,62,264,243,G);tag(cnt+' / 20')}
 if(n===78){board();let h=P(18,42,76);poly([[240,180-h],[630,180-h*3.3],[630,180+h*3.3],[240,180+h]],'#2b3954');R(231,180-h,18,2*h,G);O(70,180,12,W);A(15,i=>{let x=340+116*(i%3),y=58+61*F(i/3);O(x,y,12,(abs(y-180)+13)*170/(x-83)<h?D:J)})}
 if(n===79){board();let ar=[1,1,0,0,0,1,0,0,1,1,1,0];if(k===2)ar.sort();let sum=0;A(12,i=>{let x=45+50*i;gem(x,156,ar[i]?G:J);if(!k||ar[i]!==ar[i-1]){sum++;L(x-24,114,x-24,211,D);txt(sum,x,214,19)}});txt('DRAW CALLS   '+sum,320,284,25)}
 if(n===80){board();A(22,i=>{let z=P(8,16,32)*(.78+random()*.41);R(54+i*24,305-z*6,17,z*6,z>16.67?H:J)});L(33,205,609,205,G,3,true);tag('16.67 ms',108,165);tag('FRAME  '+P(8,16,32)+' ms',500,40)}
}
else{
 board();
 if(n===81){sky();island(0,245,213,124);island(421,245,219,124);if(k)A(10,i=>R(213+i*21,245,20,20,'#ffc475'));if(!k)pine(75,245,143);hero(P(148,280,479),245);pine(572,245,150);A(3,i=>{R(34+194*i,289,178,46,i===k?G:B);txt(['采集','建造','拓展'][i],123+194*i,312,21,i===k?B:W)})}
 if(n===82){let d=P(2,5,8);A(10,i=>fade(i<10-d?1:.16,()=>crate(65+i*57,183,.8)));txt('10  −  '+d+'  =  '+(10-d),320,252,31,G)}
 if(n===83){let cap=P(3,6,12);A(4,i=>{let x=119+i*134;box(x-58,109,116,137,D);if(i*cap<12){O(x,166,25,H);R(x-1,129,5,18,J);txt('×'+cap,x,215,22)}})}
 if(n===84){let m=P(1,3,5);A(m,i=>{R(110,205-20*i,109,15,'#d98354');O(215,212-20*i,7,G)});txt(m,163,246);arr(275,180,360,180);fade(m<3?.15:1,()=>crate(458,222,1.6));txt(m<3?'材料不足':'剩余 '+(m-3),460,265,21,m<3?H:J)}
 if(n===85){let a=[[96,180],[301,94],[301,264],[515,94],[515,264]];for(let [i,j] of [[0,1],[0,2],[1,3],[2,4]])L(...a[i],...a[j],j===1&&k||j===3&&k===2?G:D,4);a.forEach((p,i)=>{let b=!i||i===1&&k||i===3&&k===2?G:D;O(...p,44,B);ring(...p,44,b);gem(...p,b)})}
 if(n===86){let d=2**k,a=sat(4*t/d);ring(320,180,109,D,15);ring(320,180,109,J,15,a);txt(a<1?(d*(1-a)).toFixed(1)+' s':'就绪',320,180,38,J);tag(d+' s')}
 if(n===87){let count=min(k+1,max(0,k-1)+F(t*2.5));A(k+1,i=>{let x=320+(i-k*.5)*142;ring(x,176,57,i<count?G:D,6);if(i<count)gem(x,176,G,1.4)});txt(count+' / '+(k+1),320,280,24)}
 if(n===88){let v=min(100,20+P(5,15,30)*6*t);R(80,157,480,44,D);R(80,157,4.8*v,44,J);txt(r(v)+' / 100',320,111,32);A(9,i=>R(128+i*48,157,2,44,B))}
 if(n===89){field();let lim=P(2,3,5),u=t*5;flag(557,284);hero(80+477*sat(min(u,lim)/3),284,1.2,S(u*21));tag(u>=min(3,lim)?lim>=3?'已抵达':'超时':(lim-u).toFixed(2)+' s');R(42,313,556*sat(1-u/lim),8,G)}
 if(n===90){let a=[0,135,385,895],num=0;L(68,177,590,177,D,7);a.forEach((v,i)=>{let on=v<=t*1000;if(on)num=i&&v-a[i-1]<=P(150,300,600)?num+1:1;O(74+v*.54,177,14,on?G:D);txt(v,74+v*.54,214,18)});txt('COMBO  ×'+num,320,92,36,G);L(74+510*t,132,74+510*t,261,J);tag(P(150,300,600)+' ms')}
 if(n===91){sky();seed=P(17,29,51);A(15,i=>{let x=23+i*41,y=255+random()*75;if(random()>.46)pine(x,y,52+random()*76);else gem(x,y,G,.65)});tag('SEED  '+P(17,29,51))}
 if(n===92){sky();let a=A(31,()=>random());for(let i=0;i<640;i+=4){let p=i*P(.006,.016,.042),l=F(p),u=p-l,y=291-143*mix(a[l],a[l+1],u*u*(3-2*u));R(i,y,4,200,B);R(i,y,4,7,J)}}
 if(n===93){let x=16,y=8;A(P(20,80,220),i=>{R(32+x*18,30+y*18,16,16,i%5?J:G);let z=F(random()*4);x=sat(x+[1,0,-1,0][z],0,31);y=sat(y+[0,1,0,-1][z],0,16)});O(40+x*18,38+y*18,10,H)}
 if(n===94){R(0,0,640,360,'#224e4c');let a=[],d=P(24,48,80);A(570,()=>{let x=24+random()*592,y=48+random()*293;if(a.every(z=>hypot(x-z[0],y-z[1])>=d))a.push([x,y])});a.forEach(([x,y])=>pine(x,y,32,B,J));tag('N = '+a.length)}
 if(n===95){sky();fade(.52,()=>R(0,0,640,360,B));A(3,z=>{if(t*3>=z){A(2*2**k,i=>{let x=570-157*(t*3-z)+C(i*2)*42,y=175+S(i*3+2*z+t*5)*86;O(x,y,13,'#ffe58830');O(x,y,5,G)});tag(z+' s',118+182*z,307)}})}
 if(n===96){let f=P(10,30,60),y=65,v=0,u=F(t*f)/f;A(r(f*u),()=>{v+=460/f;y+=v/f;O(380,y,4,J)});O(248,65+230*u*u,15,W);O(380,y,15,G);txt('解析',248,328,20);txt('模拟',380,328,20);tag('Δ '+(y-65-230*u*u).toFixed(1)+' px')}
 if(n===97){L(100,234,542,234,D,4,true);fade(.25,()=>{hero(100,228,2);hero(542,228,2)});hero(100+221*k,228,2);txt('α = '+(k*.5).toFixed(1),320,297,24,J)}
 if(n===98){let a=3*(k+1),count=t<.84?6:0;A(9,i=>{let x=80+60*i;box(x-26,133,52,84,i<a?J:D);if(i<count)gem(x,175,i<a?J:H)});txt('复用 '+min(a,count)+'    新增 '+max(0,count-a),320,263,23)}
 if(n===99){let a=min(8,F(t*4)*(2**k));A(8,i=>{let x=77+i*69;R(x-27,140,54,69,i<a?D:G);txt(i+1,x,175,23,B)});tag('待处理 '+(8-a),320,264)}
 if(n===100){let x=125,y=245,N=P(5,12,20);'RRUURRRDRDRRUUURRDDR'.split('').forEach((q,i)=>{let u=x+(q==='R'?30:0),v=y+(q==='U'?-30:q==='D'?30:0);L(x,y,u,v,i<N?J:D,5);if(i===N-1){hero(u,v);O(u,v,6,G)}x=u;y=v});tag('INPUT  '+N+' / 20')}
}
c.restore()
}
 function startGame(root,word){
 stopGame();
 const n=word.index,active=![5,28,29,39,41,42,43,46,47,53,54,61,62,66,67,68,69,70,71,72,73,74,75,77,78,79,80,81,82,83,84,85,91,92,93,94,97,100].includes(n);
 const times={1:.82,3:.48,7:.70,9:.39,10:.53,11:.30,12:.31,13:.45,14:.59,15:.36,17:.59,18:.61,20:.88,30:.96,31:.373,32:.359,33:.34,35:.502,37:.10,40:.84,44:.75,48:.8,49:.83,50:.92,59:.87,60:.66,88:.69,89:.65,90:.64,96:.95,98:.55,99:.53,101:.54,102:.54,103:.41};
 let pos=times[n]??.65,o=1,playing=false,last=0,raf=0,seen=true,jumpAt=n===102?90:80,hold=null;
 root.innerHTML='<div class="game"><canvas width="960" height="540" aria-label="'+word.cn+'参数实验"></canvas><div class="control"><div class="choice"><strong>'+word.lab+'</strong>'+word.opt.map((s,i)=>'<button data-v="'+i+'">'+s+'</button>').join('')+'</div>'+(n===101||n===102?'<div class="scrub"><label>'+(n===101?'离台后':'落地前')+'</label><input type="range" aria-label="按键时机" min="5" max="235" step="5" value="'+jumpAt+'"><output></output></div>':'')+(active?'<div class="time"><button class="play" aria-label="播放演示">▶ 播放</button><input aria-label="演示进度" min="0" max="1000" type="range"><button class="restart" aria-label="从头回放">↻ 重播</button></div>':'')+'</div></div>';
 const el=s=>root.querySelector(s),canvas=el('canvas'),c=canvas.getContext('2d',{willReadFrequently:n===66||(n>=72&&n<=74)});
 let io=new IntersectionObserver(es=>{seen=es[0].isIntersecting;if(!seen)halt()});io.observe(root);
 function draw(){paint(c,n,o,pos,n===101?jumpAt:n===102?-jumpAt:null);if(active)el('.time input').value=roundPos();if(el('output'))el('output').textContent=jumpAt+' ms'}
 function roundPos(){return Math.round(pos*1000)}
 function update(){root.querySelectorAll('[data-v]').forEach((b,i)=>b.setAttribute('aria-pressed',i===o));
 let line=word.baseNote??word.note;word.baseNote=line;if(n===101||n===102)line=line.replace(/\d+ ms/,jumpAt+' ms');
 promptText='在原项目中实现'+word.cn+'（'+word.en+'），'+word.lab+'设为'+word.opt[o]+'。'+line+'将“'+word.lab+'”提取为可调参数，保留其余场景设置。';
 if(n===101||n===102){word.note=line;if(q('#note'))q('#note').textContent=line;let info=root.parentElement.querySelector('.side p');if(!mini&&info)info.innerHTML='<b>图例</b>'+line}
 if(tokenValid())q('#ask').textContent=promptText;if(q('#live'))q('#live').textContent=word.lab+'　'+word.opt[o];draw()}
 function halt(){playing=false;cancelAnimationFrame(raf);if(active&&el('.play'))el('.play').textContent='▶ 播放'}
 function run(now){if(!playing||!root.isConnected)return;if(last===0)last=now;let dur=({86:4,87:2.5,88:6,89:5,90:1,95:3,96:1})[n]||2.4;pos=Math.min(1,pos+Math.min(65,now-last)/1000/dur);last=now;draw();if(pos>=1)halt();else raf=requestAnimationFrame(run)}
 function play(){halt();if(pos>=.998)pos=0;last=0;playing=true;el('.play').textContent='Ⅱ 暂停';raf=requestAnimationFrame(run)}
 root.querySelectorAll('[data-v]').forEach((b,i)=>b.onclick=()=>{halt();o=i;update()});
 if(active){el('.time input').oninput=ev=>{halt();pos=+ev.target.value/1000;draw()};el('.play').onclick=()=>playing?halt():play();el('.restart').onclick=()=>{pos=0;play()}}
 if(el('.scrub input'))el('.scrub input').oninput=ev=>{halt();jumpAt=+ev.target.value;update()};
 stopGame=()=>{io.disconnect();halt()};update()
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
 else if(v.type==='game')startGame(root,e);
 else if(v.type==='art')drawArt(root,token);
 else{
  let f=document.createElement('iframe');f.title=e.cn+'互动演示';f.dataset.type=e.type;
  f.setAttribute('sandbox','allow-scripts');f.src='examples/'+e.id+'.html';root.append(f)
 }
}
