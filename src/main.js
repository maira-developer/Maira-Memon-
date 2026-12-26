(function(){
var d=document,b=d.body,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* loader */
function go(){var l=d.getElementById('loader');l.classList.add('done');b.classList.add('ready');setTimeout(function(){l.remove()},1300)}
/* don't wait for every asset: just let the 1.3s loader bar finish */
setTimeout(go,calm?0:Math.max(0,1300-performance.now()));
/* duplicate marquee */
var tr=d.getElementById('track');tr.innerHTML+=tr.innerHTML;
/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
d.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
/* counters */
if(!calm)d.querySelectorAll('[data-count]').forEach(function(el){el.textContent='0'});
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target,n=+el.dataset.count,s=performance.now();co.unobserve(el);
 (function f(t){var p=Math.min(1,(t-s)/1600);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+(p==1&&el.hasAttribute('data-plus')?'+':'');if(p<1)requestAnimationFrame(f)})(s)})},{threshold:.6});
if(!calm)d.querySelectorAll('[data-count]').forEach(function(el){co.observe(el)});
/* scroll: progress bar, timeline, active nav */
var bar=d.getElementById('bar'),tl=d.getElementById('tl');
function sc(){var h=d.documentElement,y=scrollY;bar.style.transform='scaleX('+(y/(h.scrollHeight-innerHeight||1))+')';
 var r=tl.getBoundingClientRect();tl.style.setProperty('--p',Math.max(0,Math.min(1,(innerHeight*.6-r.top)/r.height)));}
addEventListener('scroll',sc,{passive:true});sc();
if(fine&&!calm){
 /* cursor glow */
 var g=d.getElementById('glow');addEventListener('mousemove',function(e){g.style.opacity=1;g.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'});
 /* card tilt + spotlight */
 d.querySelectorAll('.card').forEach(function(c){
  c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');
   if(c.classList.contains('tilt')&&!c.classList.contains('feat')){c.style.setProperty('--ry',(x-.5)*7+'deg');c.style.setProperty('--rx',(.5-y)*7+'deg')}});
  c.addEventListener('mouseleave',function(){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});
 /* magnetic buttons */
 d.querySelectorAll('.mag').forEach(function(m){
  m.addEventListener('mousemove',function(e){var r=m.getBoundingClientRect();m.style.transform='translate('+(e.clientX-r.left-r.width/2)*.25+'px,'+(e.clientY-r.top-r.height/2)*.35+'px)'});
  m.addEventListener('mouseleave',function(){m.style.transform='';m.style.transition='transform .5s cubic-bezier(.2,.8,.2,1)'})});
}
/* hero parallax, role typing */
var hv=d.getElementById('hvis');
if(fine&&!calm)addEventListener('mousemove',function(e){hv.style.setProperty('--nx',e.clientX/innerWidth*2-1);hv.style.setProperty('--ny',e.clientY/innerHeight*2-1)},{passive:true});
var rl=d.getElementById('role'),roles=['Frontend developer','React builder','UI craftsperson','Motion enthusiast'],ri=0,ci=0,del=false;
if(!calm)(function ty(){var w=roles[ri];ci+=del?-1:1;rl.textContent=w.slice(0,ci);var t=del?32:75;
 if(!del&&ci===w.length){del=true;t=1700}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;t=350}setTimeout(ty,t)})();
/* cursor ring */
if(fine&&!calm){var ring=d.createElement('div'),lab=d.createElement('span'),rx=0,ry=0,tx=0,ty2=0;ring.className='ring-c';ring.appendChild(lab);b.appendChild(ring);
 addEventListener('mousemove',function(e){tx=e.clientX;ty2=e.clientY;ring.style.opacity=1});
 var raf=0;addEventListener('mousemove',function(){if(!raf)raf=requestAnimationFrame(lp)});
 function lp(){rx+=(tx-rx)*.2;ry+=(ty2-ry)*.2;ring.style.transform='translate('+rx+'px,'+ry+'px) translate(-50%,-50%)';raf=Math.abs(tx-rx)+Math.abs(ty2-ry)>.2?requestAnimationFrame(lp):0}
 d.addEventListener('mouseover',function(e){var c=e.target.closest('[data-cursor]'),t=e.target.closest('a,button,select,input,textarea,.card');ring.classList.toggle('big',!!t&&!c);ring.classList.toggle('lab',!!c);lab.textContent=c?c.dataset.cursor:''})}
d.querySelectorAll('.shot img').forEach(function(i){if(i.complete&&i.naturalWidth)i.parentNode.classList.add('hi')});
/* project filter + click-through */
var chips=[].slice.call(d.querySelectorAll('.chip')),projs=[].slice.call(d.querySelectorAll('.proj'));
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.classList.toggle('on',x===c);x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;
 projs.forEach(function(p){var ok=f==='all'||p.dataset.f.split(' ').indexOf(f)>-1;p.classList.toggle('hide',!ok);if(ok){p.classList.remove('in');setTimeout(function(){p.classList.add('in')},40)}})})});
projs.forEach(function(p){p.addEventListener('click',function(e){if(e.target.closest('a'))return;var a=p.querySelector('a.view');if(a)window.open(a.href,'_blank','noopener')})});
/* particle network */
var cv=d.getElementById('net'),cx=cv.getContext('2d'),pts=[],mx=-999,my=-999,W,H;
function rs(){var r=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0);pts=[];for(var i=0,n=Math.min(70,Math.round(W/20));i<n;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.32,vy:(Math.random()-.5)*.32})}
if(!calm){rs();var lw=W;addEventListener('resize',function(){if(innerWidth!==lw){lw=innerWidth;rs()}else{H=innerHeight;cv.height=H*Math.min(devicePixelRatio||1,1.5);cx.setTransform(cv.width/W,0,0,cv.width/W,0,0)}});addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY},{passive:true});
 /* touch screens: still until the first touch or scroll, to keep loading light */
 var live=fine;if(!live)['touchstart','scroll','pointerdown'].forEach(function(t){addEventListener(t,function(){if(!live){live=true;dr()}},{passive:true,once:true})});
 function dr(){cx.clearRect(0,0,W,H);for(var i=0;i<pts.length;i++){var p=pts[i],dx=p.x-mx,dy=p.y-my,dm=Math.sqrt(dx*dx+dy*dy);
  if(dm<130&&dm>0){p.x+=dx/dm*1.2;p.y+=dy/dm*1.2}p.x+=p.vx;p.y+=p.vy;if(p.x<0)p.x=W;if(p.x>W)p.x=0;if(p.y<0)p.y=H;if(p.y>H)p.y=0;
  cx.fillStyle='rgba(227,197,138,.55)';cx.beginPath();cx.arc(p.x,p.y,1.3,0,6.3);cx.fill();
  for(var j=i+1;j<pts.length;j++){var q=pts[j],a=p.x-q.x,c=p.y-q.y,dd=a*a+c*c;if(dd<16900){cx.strokeStyle='rgba(180,195,235,'+(1-Math.sqrt(dd)/130)*.16+')';cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}
  if(dm<170){cx.strokeStyle='rgba(227,197,138,'+(1-dm/170)*.4+')';cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(mx,my);cx.stroke()}}
  if(live)requestAnimationFrame(dr)}
 dr();addEventListener('resize',function(){if(!live)dr()})}
/* page router: each nav link opens its own page */
var pages=[].slice.call(d.querySelectorAll('.page')),navA=[].slice.call(d.querySelectorAll('.pill a.l')),wipe=d.getElementById('wipe'),cur=null,busy=false,next=null,
T={home:'Maira Memon · Frontend Developer',work:'Work · Maira Memon',about:'About · Maira Memon',experience:'Experience · Maira Memon',process:'Process · Maira Memon',contact:'Contact · Maira Memon'};
function show(k){pages.forEach(function(p){var on=p.dataset.page===k;if(on)p.querySelectorAll('.rv').forEach(function(el){el.classList.remove('in');io.observe(el)});p.classList.toggle('active',on)});
 navA.concat(d.querySelector('.pill .cta')).forEach(function(a){var on=a.getAttribute('href')==='#/'+k;a.classList.toggle('on',on&&a.classList.contains('l'));if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});d.title=T[k]||T.home;scrollTo(0,0);cur=k;sc()}
function focusPage(k){var h=d.querySelector('.page[data-page="'+k+'"] :is(h1,h2)');h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}
function route(){var k=location.hash.replace(/^#\/?/,'')||'home';if(!d.querySelector('.page[data-page="'+k+'"]'))k='home';if(k===cur&&!busy)return;
 var first=cur===null;next=k;
 if(first){show(k);return}
 if(calm){show(k);focusPage(k);return}
 if(busy)return;busy=true;
 wipe.style.transition='none';wipe.style.transform='translateY(100%)';void wipe.offsetHeight;
 wipe.style.transition='transform .55s cubic-bezier(.7,0,.2,1)';wipe.style.transform='none';
 setTimeout(function(){show(next);focusPage(next);wipe.style.transform='translateY(-100%)';setTimeout(function(){busy=false},600)},580)}
addEventListener('hashchange',route);route();
/* Web3Forms contact form */
d.getElementById('f').addEventListener('submit',async function(e){
 e.preventDefault();
 var f=e.target,n=d.getElementById('note'),btn=f.querySelector('[type="submit"]');
 var bad=[[f.name,!f.name.value.trim()],[f.email,!f.email.value.trim()||!f.email.validity.valid],[f.msg,!f.msg.value.trim()]].filter(function(x){x[0].setAttribute('aria-invalid',x[1]);return x[1]});
 if(bad.length){n.textContent='Please add your name, a valid email and a message.';bad[0][0].focus();return}
 if(!f.elements.access_key.value||f.elements.access_key.value==='YOUR_WEB3FORMS_ACCESS_KEY'){
  n.textContent='Please add your Web3Forms Access Key before sending.';return;
 }
 btn.disabled=true;btn.textContent='Sending...';n.textContent='';
 var data={access_key:f.elements.access_key.value,name:f.name.value.trim(),email:f.email.value.trim(),project_type:f.type.value,message:f.msg.value.trim(),subject:'New portfolio enquiry: '+f.type.value,from_name:'Maira Developer',replyto:f.email.value.trim()};
 try{
  var response=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)});
  var result=await response.json();
  if(response.ok&&result.success){n.textContent='Thank you! Your message has been sent successfully. I will get back to you soon.';f.reset();}
  else{n.textContent=result.message||'Sorry, your message could not be sent. Please try again or email me directly.';}
 }catch(err){n.textContent='Network error. Please try again or email me directly.';}
 finally{btn.disabled=false;btn.textContent='Send project enquiry';}
});
/* CV viewer */
var box=d.getElementById('cvbox');
d.querySelectorAll('[data-cv-view]').forEach(function(a){a.addEventListener('click',function(e){if(!box.showModal)return;e.preventDefault();box.showModal()})});
d.getElementById('cvclose').addEventListener('click',function(){box.close()});
box.addEventListener('click',function(e){if(e.target===box)box.close()});
d.querySelector('.skip').addEventListener('click',function(e){e.preventDefault();var m=d.getElementById('top');m.setAttribute('tabindex','-1');m.focus()});
})();
