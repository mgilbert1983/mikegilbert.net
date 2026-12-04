const b=document.querySelector('.mt'),n=document.getElementById('nav');
b.onclick=()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)};
const f=document.getElementById('cf');
if(f)f.onsubmit=async e=>{e.preventDefault();const s=document.getElementById('st');
if(/YOUR_FORM_ID/.test(f.action)){/* no form service connected yet: hand the message to the visitor's email app */
const d=new FormData(f),g=k=>(d.get(k)||'').toString().trim(),i=d.getAll('interests').join(', ');
const body=(i?'Interested in: '+i+'\n':'')+(g('company')?'Studio / company: '+g('company')+'\n':'')+'\n'+g('message')+'\n\n'+g('name')+'\n'+g('email');
location.href='mailto:mgilbert1983@gmail.com?subject='+encodeURIComponent(g('_subject')||'Website enquiry from '+g('name'))+'&body='+encodeURIComponent(body);
s.textContent='Opening your email app\u2026 If nothing happens, email mgilbert1983@gmail.com.';return}
s.textContent='Sending...';
try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
if(r.ok){f.reset();s.textContent='Message sent. Thank you.'}else throw 0}catch(_){s.textContent='Message failed. Please email me directly.'}};
/* extras: video rollovers, lightbox, scroll reveal */
{
const q=s=>document.querySelectorAll(s);
if(matchMedia('(hover:hover)').matches){
document.addEventListener('mouseover',e=>{const a=e.target.closest&&e.target.closest('.ro[data-v]');if(!a||a.bad)return;let v=a.v;if(!v){v=a.v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.preload='none';v.onerror=()=>{a.bad=1;v.remove()};v.onplaying=()=>v.classList.add('p');v.src=a.dataset.v;a.append(v)}v.play().catch(()=>{})});
document.addEventListener('mouseout',e=>{const a=e.target.closest&&e.target.closest('.ro[data-v]');if(a&&a.v&&!a.contains(e.relatedTarget))a.v.pause()});}
let o,im,c,i,last;const L=()=>[...q('[data-lb]')];
const go=d=>{const g=L();i=(i+d+g.length)%g.length;im.src=g[i].src||g[i].currentSrc;im.alt=g[i].alt;c.textContent=(i+1)+' / '+g.length};
const cl=()=>{o.remove();document.body.classList.remove('lbo');last&&last.focus()};
const op=n=>{last=document.activeElement;if(!o){o=document.createElement('div');o.id='lb';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Image viewer');
o.innerHTML='<img alt=""><button class="x" aria-label="Close">&#10005;</button><button class="pv" aria-label="Previous image">&#8249;</button><button class="nx" aria-label="Next image">&#8250;</button><div class="c"></div>';im=o.firstChild;c=o.lastChild;
o.onclick=e=>{const b=e.target.closest('button');if(b)b.className=='x'?cl():go(b.className=='pv'?-1:1);else if(e.target!==im)cl()};
let x0;o.ontouchstart=e=>{x0=e.touches.length==1?e.touches[0].clientX:null};
o.ontouchend=e=>{if(x0==null||(window.visualViewport&&visualViewport.scale>1.05))return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)go(d<0?1:-1)}}
i=n;document.body.append(o);document.body.classList.add('lbo');go(0);o.querySelector('.x').focus()};
document.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('[data-lb]');if(g)op(L().indexOf(g))});
document.addEventListener('keydown',e=>{const g=e.target.closest&&e.target.closest('[data-lb]');if(g&&e.key=='Enter')return op(L().indexOf(g));if(!o||!o.isConnected)return;
if(e.key=='Escape')cl();if(e.key=='ArrowRight')go(1);if(e.key=='ArrowLeft')go(-1);
if(e.key=='Tab'){const b=[...o.querySelectorAll('button')],f=b.indexOf(document.activeElement);e.preventDefault();b[(f+(e.shiftKey?-1:1)+b.length)%b.length].focus()}});
if(document.body.classList.contains('proj')&&'IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
q('main>*:nth-child(n+3):not(footer)').forEach(e=>{e.classList.add('rv');io.observe(e)})}
}

/* Footer copyright: always shows the current year, so it rolls over on January 1st by itself. */
(function(){var y=String(new Date().getFullYear());
  document.querySelectorAll(".rs-footer-copyright").forEach(function(p){
    p.textContent=p.textContent.replace(/\b(19|20)\d{2}\b/,y);});})();

/* Footer signature: stays blank until the visitor reaches the very bottom of the page, then
   writes itself once and stays on the finished signature. */
(function(){
  var imgs=[].slice.call(document.querySelectorAll(".rs-footer-logo img"));
  if(!imgs.length)return;
  var me=document.currentScript&&document.currentScript.src||location.href;
  var once=new URL("../img/mike-signature-once.webp",me).href;
  var end=new URL("../img/mike-signature-end.webp",me).href;
  var blank="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='360' height='170'/%3E";
  imgs.forEach(function(i){i.removeAttribute("loading");i.width=360;i.height=170;});
  if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){imgs.forEach(function(i){i.src=end;});return;}
  imgs.forEach(function(i){i.src=blank;});
  try{fetch(once).catch(function(){});}catch(e){}   /* warm the cache so it starts instantly */
  var done=false;
  function check(){
    if(done)return;
    var d=document.documentElement;
    if(window.scrollY+window.innerHeight>=d.scrollHeight-4){
      done=true;window.removeEventListener("scroll",check);window.removeEventListener("resize",check);
      imgs.forEach(function(i){i.src=once;});
    }
  }
  window.addEventListener("scroll",check,{passive:true});window.addEventListener("resize",check);
  window.addEventListener("load",check);check();
})();

/* Logo rows: take each logo's balance (--r) from the library list, so a replaced logo stays balanced on every page. */
(function(){
  var imgs=[].slice.call(document.querySelectorAll(".co.logos img.lg"));
  if(!imgs.length||!window.fetch)return;
  var me=document.currentScript&&document.currentScript.src||location.href;
  fetch(new URL("../logos/logos.json",me).href).then(function(r){return r.ok?r.json():null}).then(function(m){
    if(!m)return;
    imgs.forEach(function(i){var f=i.getAttribute("src").split("/").pop().split("?")[0];
      for(var k in m)if(m[k].file===f){i.style.setProperty("--r",m[k].scale);i.width=m[k].width;i.height=m[k].height;break}});
  }).catch(function(){});
})();
