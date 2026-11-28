/* RUVAN fx layer: scroll-driven 3D, orbit, dashboard, growth */
(function(){'use strict';
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=t=>1-Math.pow(1-t,3);
let ticking=false;const jobs=[];
const run=()=>{ticking=false;jobs.forEach(j=>j())};
const req=()=>{if(!ticking){ticking=true;requestAnimationFrame(run)}};
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);

/* logo paths: normalise dash length */
$$('.rv path').forEach(p=>p.setAttribute('pathLength','1'));

/* progress bar */
const bar=$('.progress');
jobs.push(()=>{bar.style.transform='scaleX('+cl(scrollY/(document.documentElement.scrollHeight-innerHeight))+')'});

/* orbit follows pointer */
const scene=$('#oScene');
if(scene&&!RM){const hero=$('.hero');
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();
  scene.style.setProperty('--rx',(56-(e.clientY-r.top)/r.height*12+6).toFixed(1));
  scene.style.setProperty('--rz',(((e.clientX-r.left)/r.width-.5)*16).toFixed(1))});}

/* counters */
function count(el){const to=+el.dataset.count,pre=el.dataset.pre||'',suf=el.dataset.suf||'';
 if(RM){el.textContent=pre+to+suf;return}
 const t0=performance.now();(function f(t){const k=ease(cl((t-t0)/1400));el.textContent=pre+Math.round(to*k)+suf;if(k<1)requestAnimationFrame(f)})(t0)}
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){count(e.target);cio.unobserve(e.target)}}),{threshold:.5});
$$('[data-count]').forEach(el=>cio.observe(el));

/* approach: 3D stage carousel driven by scroll */
const ap=$('#approach'),ring=$('.steps',ap),lis=$$('li',ring);
lis.forEach((l,i)=>l.style.setProperty('--i',i));
const mq=matchMedia('(min-width:1025px) and (min-height:640px)');
const sync=()=>{ap.classList.toggle('is3d',mq.matches&&!RM);if(!ap.classList.contains('is3d')){ring.style.transform='';lis.forEach(l=>l.style.opacity='')}req()};
mq.addEventListener('change',sync);sync();
jobs.push(()=>{if(!ap.classList.contains('is3d'))return;
 const r=ap.getBoundingClientRect(),p=cl(-r.top/(r.height-innerHeight)),a=p*288;
 ring.style.transform='translateZ(-430px) rotateY('+-a+'deg)';
 lis.forEach((l,i)=>{const d=Math.abs(((i*72-a+540)%360)-180);/* d = angular distance from the front (0 = facing the viewer) */
  l.style.opacity=(.2+.8*Math.pow(cl(1-d/100),1.3)).toFixed(2);l.style.borderColor=d<20?'rgba(16,185,129,.9)':''})});

/* dashboard */
const dash=$('#dash'),dd={Revenue:[42,48,45,53,58,55,63,68,66,74,79,86],Orders:[310,342,330,388,410,402,455,481,470,520,548,590],Customers:[120,128,131,140,152,158,167,175,181,193,204,218]};
const bars=$('#bars'),line=$('#dLine'),tabs=$('#dTabs');
bars.innerHTML='<i></i>'.repeat(12);
function plot(k){const v=dd[k],mx=Math.max(...v),mn=Math.min(...v)*.8;
 $$('i',bars).forEach((b,i)=>{b.style.height=(v[i]/mx*92)+'%';b.style.transitionDelay=(i*45)+'ms';b.dataset.v=(k==='Revenue'?'₹'+v[i]+' L':v[i]);b.dataset.m='Month '+(i+1)});
 const pts=v.map((x,i)=>[i/11*240,100-(x-mn)/(mx-mn)*88-4]);
 line.setAttribute('d','M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L'));
 const L=line.getTotalLength?line.getTotalLength():400;line.style.transition='none';line.style.strokeDasharray=L;line.style.strokeDashoffset=L;
 line.getBoundingClientRect();line.style.transition='stroke-dashoffset 1.2s ease';line.style.strokeDashoffset=0;
 $$('button',tabs).forEach(b=>b.setAttribute('aria-pressed',b.textContent===k))}
Object.keys(dd).forEach(k=>{const b=document.createElement('button');b.type='button';b.textContent=k;b.onclick=()=>plot(k);tabs.append(b)});
let dshown=false;
jobs.push(()=>{const r=dash.getBoundingClientRect(),k=RM?1:ease(cl((innerHeight-r.top)/(innerHeight*.75)));
 dash.style.transform='rotateX('+(26*(1-k)).toFixed(1)+'deg) scale('+(.94+.06*k).toFixed(3)+')';
 if(!dshown&&k>.55){dshown=true;plot('Revenue')}});

/* growth curve */
const gp=$('#gPath'),ga=$('#gArea'),gm=$('#gMark'),gd=$$('.gdot'),gt=$$('.gtxt');
if(gp){const L=gp.getTotalLength();gp.style.strokeDasharray=L;
 gd.forEach((d,i)=>{const p=gp.getPointAtLength(L*i/4);d.setAttribute('cx',p.x);d.setAttribute('cy',p.y);gt[i].setAttribute('x',p.x);gt[i].setAttribute('y',p.y+(i?28:-14))});
 const gc=gp.closest('.g-chart');
 jobs.push(()=>{const r=gc.getBoundingClientRect(),k=RM?1:cl((innerHeight*.9-r.top)/(innerHeight*.7));
  gp.style.strokeDashoffset=L*(1-k);ga.style.opacity=k;
  const p=gp.getPointAtLength(L*k);gm.setAttribute('cx',p.x);gm.setAttribute('cy',p.y);
  gd.forEach((d,i)=>d.classList.toggle('on',k>=i/4-.001))})}
req();
})();
