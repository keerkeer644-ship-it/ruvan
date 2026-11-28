/* RUVAN polish layer */
(function(){'use strict';
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

/* tech marquee: duplicate the list for a seamless loop */
const ul=$('.techbar ul');
if(ul&&!RM){const m=document.createElement('div');m.className='mask';ul.before(m);m.append(ul);
 [...ul.children].forEach(li=>{const c=li.cloneNode(true);c.setAttribute('aria-hidden','true');ul.append(c)})}

/* spotlight follows pointer */
$$('.card,.serve article,.trio article').forEach(c=>c.addEventListener('pointermove',e=>{
 const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));

/* heading underline */
const hb=$$('main h2');hb.forEach(h=>h.classList.add('bar'));
const hio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');hio.unobserve(e.target)}}),{threshold:.6});
hb.forEach(h=>hio.observe(h));

/* back to top */
const up=document.createElement('button');up.className='totop';up.type='button';up.setAttribute('aria-label','Back to top');up.textContent='↑';
up.onclick=()=>scrollTo({top:0,behavior:RM?'auto':'smooth'});document.body.append(up);

/* approach navigator */
const ap=$('#approach'),lis=$$('.steps li',ap),hint=$('.stage-hint',ap);
const nv=document.createElement('div');nv.className='a-nav';
nv.innerHTML=lis.map((_,i)=>`<button type="button" aria-label="Go to stage ${i+1}">0${i+1}</button>`).join('');
$('.stage',ap).after(nv);
const nb=$$('button',nv);
nb.forEach((b,i)=>b.onclick=()=>scrollTo({top:ap.offsetTop+(ap.offsetHeight-innerHeight)*i/4+2,behavior:'smooth'}));

/* scroll: hide nav on scroll down, show on up, active stage, back-to-top */
const hd=$('#nav');let ly=0,tick=false;
const names=['Discover','Strategise','Develop','Deliver','Evolve'];
function upd(){tick=false;const y=scrollY;
 if(y>ly+6&&y>160&&!hd.classList.contains('open'))hd.classList.add('hide');else if(y<ly-6||y<160)hd.classList.remove('hide');
 ly=y;up.classList.toggle('show',y>700);
 if(ap.classList.contains('is3d')){const r=ap.getBoundingClientRect(),i=Math.round(cl(-r.top/(r.height-innerHeight))*4);
  lis.forEach((l,k)=>l.classList.toggle('act',k===i));nb.forEach((b,k)=>b.classList.toggle('on',k===i));
  if(hint)hint.textContent='Stage '+(i+1)+' of 5: '+names[i]+'. Scroll or tap a number to move.'}}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();

addEventListener('DOMContentLoaded',()=>{
 /* staggered reveal; drop reveal transition once shown so hover tilt stays snappy */
 $$('.reveal').forEach(el=>{const i=[...el.parentNode.children].indexOf(el);el.style.setProperty('--d',(i%4*.09)+'s');
  el.addEventListener('transitionend',e=>{if(e.target===el&&e.propertyName==='opacity')el.classList.add('done')})});
 /* tabs: accessibility + arrow keys */
 const tb=$('#tabs'),body=$('#tabBody');if(body)body.setAttribute('role','tabpanel');
 if(tb)tb.addEventListener('keydown',e=>{const b=$$('button',tb),i=b.indexOf(document.activeElement);
  if(i<0||!/Arrow(Left|Right)/.test(e.key))return;e.preventDefault();
  const n=b[(i+(e.key==='ArrowRight'?1:-1)+b.length)%b.length];n.focus();n.click()})});
})();
