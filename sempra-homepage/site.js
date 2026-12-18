/* Sempra Solutions: shared site script (all pages). Page-specific scripts go in the page itself. */
const P={arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',check:'<path d="M20 6 9 17l-5-5"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',shield:'<path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/>',star:'<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',rocket:'<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0"/><path d="M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',zap:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',spark:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/>',trend:'<path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/>',heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',eyeoff:'<path d="M9.9 4.2A10.4 10.4 0 0 1 12 4c7 0 10 8 10 8a13 13 0 0 1-1.7 2.7"/><path d="M6.6 6.6A13.5 13.5 0 0 0 2 12s3 8 10 8a9.7 9.7 0 0 0 5.4-1.6"/><path d="m2 2 20 20"/>',swap:'<path d="m8 3-5 5 5 5"/><path d="M3 8h18"/><path d="m16 21 5-5-5-5"/><path d="M21 16H3"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',route:'<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',sparkles:'<path fill="currentColor" stroke="none" d="M10 2.5c.7 4.2 2.3 5.8 6.5 6.5-4.2.7-5.8 2.3-6.5 6.5-.7-4.2-2.3-5.8-6.5-6.5 4.2-.7 5.8-2.3 6.5-6.5z"/><path fill="currentColor" stroke="none" d="M18 13.5c.35 2.1 1.15 2.9 3.25 3.25-2.1.35-2.9 1.15-3.25 3.25-.35-2.1-1.15-2.9-3.25-3.25 2.1-.35 2.9-1.15 3.25-3.25z"/>',pricetag:'<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',plus:'<path d="M12 5v14M5 12h14"/>',brush:'<path d="m14.6 3.4 6 6L9 21H3v-6z"/>',camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',dumb:'<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',cup:'<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/>',scissor:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',home:'<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',roof:'<path d="M2 12 12 4l10 8"/><path d="M5 10v10h14V10"/>'};
const fill=r=>r.querySelectorAll('svg[data-i]').forEach(s=>{s.setAttribute('viewBox','0 0 24 24');s.innerHTML=P[s.dataset.i]||''});
function siteInit(){
document.querySelectorAll('[data-stars]').forEach(e=>e.innerHTML=('<svg class="i" data-i="star"></svg>').repeat(5));
/* split headings into words (word-by-word reveal) */
document.querySelectorAll('.sw').forEach(h=>{let k=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(t);return}const w=document.createElement('span');w.className='wd';const s=document.createElement('span');s.style.setProperty('--k',k++);s.textContent=t;w.append(s);f.append(w)});c.replaceWith(f)}else if(c.nodeType===1)walk(c)})};walk(h)});
/* one continuous gradient across the whole highlighted sentence */
function paintGrad(){document.querySelectorAll('.sw em').forEach(em=>{const words=[...em.querySelectorAll('.wd>span')];if(!words.length)return;
  const lefts=words.map(w=>w.parentNode.getBoundingClientRect().left),rights=words.map((w,i)=>lefts[i]+w.parentNode.offsetWidth);
  const x0=Math.min(...lefts),W=Math.max(1,Math.max(...rights)-x0);
  words.forEach((w,i)=>{w.style.backgroundSize=W+'px 100%';w.style.backgroundPosition=(x0-lefts[i])+'px 0'})})}
addEventListener('load',paintGrad);addEventListener('resize',paintGrad);if(document.fonts)document.fonts.ready.then(paintGrad);paintGrad();

document.querySelectorAll('.pv button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.pv button').forEach(x=>x.classList.toggle('on',x===b));document.body.classList.toggle('mob',b.dataset.v==='mob');window.scrollTo({top:0});setTimeout(()=>{if(typeof placeScreen==='function')placeScreen();paintGrad()},600)});
fill(document);
document.querySelectorAll('.stg').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--d',(i*.08)+'s')));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv,.sw,.flow,.reveal-img').forEach(e=>io.observe(e));
const nav=document.getElementById('nav'),prog=document.getElementById('prog'),pars=[...document.querySelectorAll('[data-par]')];
 let tick=false;
 function onS(){const h=document.documentElement,y=h.scrollTop,vh=innerHeight;if(prog)prog.style.transform='scaleX('+(y/(h.scrollHeight-h.clientHeight))+')';
  if(nav)nav.classList.toggle('scrolled',y>40);
  pars.forEach(el=>{const pr=el.parentElement.getBoundingClientRect();el.style.transform='translate3d(0,'+((pr.top+pr.height/2-vh/2)*-parseFloat(el.dataset.par))+'px,0)'});
  tick=false}
 addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onS)}},{passive:true});onS();
/* hero aura: slow shapeshifting blobs drift right to left, leave the frame and come back as new shapes; shaded for a soft 3D look */
{const cv=document.getElementById('aura');if(cv){const ctx=cv.getContext('2d'),hero=cv.parentElement,K=.35,N=28;let W=0,H=0,run=true,last=0;
 const SM=matchMedia('(max-width:899px),(pointer:coarse)').matches,R=SM?.14:.2,FPS=SM?50:33;
 const PAL=[['#0B6574'],['#0F7A8B'],['#6BBFC9'],['#8FD3DC'],['#0B6574','#6BBFC9'],['#0F7A8B','#8FD3DC'],['#6BBFC9','#0B6574'],['#0B6574','#6BBFC9','#E58FA6'],['#0F7A8B','#8FD3DC','#F2B5C4'],['#E58FA6']];
 const mix=(h,t,a)=>{const n=parseInt(h.slice(1),16),c=[n>>16,n>>8&255,n&255];return 'rgb('+c.map(v=>Math.round(v+(t-v)*a)).join(',')+')'};
 let lw=0;const size=()=>{const w=hero.clientWidth;if(Math.abs(w-lw)<2&&W)return;lw=w;W=w*K;H=hero.clientHeight*K;cv.width=Math.round(W*R);cv.height=Math.round(H*R);ctx.setTransform(R,0,0,R,0,0)};size();addEventListener('resize',size);
 const rnd=(a,b)=>a+Math.random()*(b-a),M={x:-1e4,y:-1e4,on:0,k:0,sp:0,t:0};
 hero.addEventListener('mousemove',e=>{if(SM)return;const r=hero.getBoundingClientRect();const nx=(e.clientX-r.left)*K,ny=(e.clientY-r.top)*K,nt=performance.now(),dd=M.t?Math.hypot(nx-M.x,ny-M.y)/Math.max(8,nt-M.t)*1000:0;M.sp=Math.min(400,M.sp*.6+dd*.4);M.t=nt;M.x=nx;M.y=ny;M.on=1;});
 hero.addEventListener('mouseleave',()=>{M.on=0});
 const spawn=(b,first,i)=>{const pl=PAL[Math.floor(Math.random()*PAL.length)],c=pl[0],m=Math.min(W,H);
  Object.assign(b,{c,pl,hi:mix(c,255,.45),lo:mix(c,0,.55),r:rnd(.13,.3)*m,asp:rnd(.85,1.3),n:rnd(2,2.4),a2:rnd(.06,.18),a3:rnd(.03,.12),a4:rnd(0,.05),ph:rnd(0,6.3),p3:rnd(0,6.3),p4:rnd(0,6.3),p:rnd(0,9),dk:0,dkv:0,da:0,pvx:0,pvy:0,w2:0,v2:0,w3:0,v3:0,j2:0,j3:0,vy:rnd(-.4,.4),v:rnd(5,8)});
  if(first){b.x=(i+.5)/5*W*1.15-.08*W;b.y=[.3,.75,.22,.68,.4][i]*H}
  else{const ys=[.18,.35,.5,.65,.82];let best=.5,bd=-1;for(const y of ys){const dd=Math.min(...B.filter(o=>o!==b).map(o=>Math.hypot((o.x-W)/2,o.y-y*H)));if(dd>bd){bd=dd;best=y}}
   b.y=best*H;b.x=Math.max(W+b.r*2,...B.filter(o=>o!==b).map(o=>o.x+W*.3))}};
 const B=[];for(let i=0;i<(SM?3:5);i++){const b={};spawn(b,true,i);B.push(b)}
 const draw=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;ctx.clearRect(0,0,W,H);const T=t/1000;
  for(const b of B){b.x-=b.v*dt*(1+.3*Math.sin(T*.05+b.p));b.y+=(b.vy+Math.sin(T*.04+b.p)*1.5+(b.y<H*.12?4:b.y>H*.88?-4:0))*dt;if(b.x<-b.r*2.4)spawn(b);{const dx=b.x-M.x,dy=b.y-M.y,d=Math.hypot(dx,dy)||1,z=b.r*2.6,dz=b.r*2.4;if(M.k>.01&&d<z){const f=(1-d/z)*M.k*6*dt;b.pvx-=dx/d*f;b.pvy-=dy/d*f}
   const dmp=Math.exp(-dt*.7);b.pvx*=dmp;b.pvy*=dmp;b.x+=b.pvx*dt;b.y+=b.pvy*dt;
   const tk=d<dz?(1-d/dz)*M.k:0;b.dkv+=((tk-b.dk)*(tk>b.dk?14:1.8)-b.dkv*(tk>b.dk?5:1.3))*dt;b.dk+=b.dkv*dt;
   if(d<z&&M.k>.01){const im=Math.min(.5,M.sp*.003)*(1-d/z)*dt*1,aw=Math.atan2(-dy,-dx);b.v2+=im;b.v3+=im*.7;if(Math.abs(b.w2)<.02){b.j2=aw;b.j3=aw+.6}}
   b.v2+=(-.9*b.w2-.22*b.v2+(Math.random()-.5)*.012)*dt;b.w2+=b.v2*dt;b.v3+=(-1.8*b.w3-.3*b.v3+(Math.random()-.5)*.012)*dt;b.w3+=b.v3*dt;b.w2=Math.max(-.1,Math.min(.1,b.w2));b.w3=Math.max(-.06,Math.min(.06,b.w3));
   if(tk>.01){let ta=Math.atan2(-dy,-dx)-b.da;ta=Math.atan2(Math.sin(ta),Math.cos(ta));b.da+=ta*(1-Math.exp(-dt*3))}}}
  M.k+=((M.on?1:0)-M.k)*.04;M.sp*=Math.exp(-dt*3);

  for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],c=B[j],dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy)||1,mn=(a.r+c.r)*1.35;
   if(d<mn){const f=(mn-d)*.02;a.x-=dx/d*f;a.y-=dy/d*f;c.x+=dx/d*f;c.y+=dy/d*f}}
  for(const b of B){const s=T*.1+b.p,sx=b.asp*(1+.12*Math.sin(s*.55)),sy=(1/b.asp)*(1+.12*Math.cos(s*.41+1)),ro=b.p+Math.sin(s*.33)*1.1,cr=Math.cos(ro),sr=Math.sin(ro),dir=s*.6+Math.sin(s*.7)*2,pts=[];
   const near=B.filter(o=>o!==b).map(o=>{const d=Math.hypot(o.x-b.x,o.y-b.y),z=(b.r+o.r)*1.6;return d<z?{ang:Math.atan2(o.y-b.y,o.x-b.x),k:1-d/z}:null}).filter(Boolean);
   for(let k=0;k<N;k++){const ang=k/N*Math.PI*2;const nn=Math.max(2,b.n+Math.sin(s*.5)*.9),ca=Math.abs(Math.cos(ang)),sa=Math.abs(Math.sin(ang));let e=Math.pow(Math.pow(ca,nn)+Math.pow(sa,nn),-1/nn)*(1+b.a2*(1+.5*Math.sin(s*.4))*Math.cos(2*ang+b.ph+s*.3)+b.a3*(1+.5*Math.cos(s*.33))*Math.cos(3*ang+b.p3-s*.25)+b.a4*Math.cos(4*ang+b.p4+s*.2))+Math.pow(Math.max(0,Math.cos(ang-dir)),2)*.18;
    if(Math.abs(b.dk)>.002)e+=Math.pow(Math.max(0,Math.cos(ang+ro-b.da)),3)*b.dk*.2;e+=b.w2*Math.cos(2*(ang+ro-b.j2))+b.w3*Math.cos(3*(ang+ro-b.j3));
    for(const n of near)e+=Math.pow(Math.max(0,Math.cos(ang+ro-n.ang)),2)*n.k*.3;
    const lx=Math.cos(ang)*b.r*e*sx,ly=Math.sin(ang)*b.r*e*sy;pts.push([b.x+lx*cr-ly*sr,b.y+lx*sr+ly*cr])}
   ctx.beginPath();for(let k=0;k<=N;k++){const p=pts[k%N],q=pts[(k+1)%N],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;k?ctx.quadraticCurveTo(p[0],p[1],mx,my):ctx.moveTo(mx,my)}
   ctx.closePath();
   const g=ctx.createRadialGradient(b.x-b.r*(.3+.2*Math.sin(s*.45)),b.y-b.r*(.35+.2*Math.cos(s*.37)),b.r*.05,b.x,b.y,b.r*1.5);g.addColorStop(0,b.hi);g.addColorStop(.45,b.c);g.addColorStop(1,b.lo);
   if(b.pl.length>1){const ga=s*.3+b.p,lg=ctx.createLinearGradient(b.x-Math.cos(ga)*b.r*1.3,b.y-Math.sin(ga)*b.r*1.3,b.x+Math.cos(ga)*b.r*1.3,b.y+Math.sin(ga)*b.r*1.3);b.pl.forEach((c,q)=>lg.addColorStop(.1+.8*q/(b.pl.length-1),c));ctx.fillStyle=lg;ctx.fill();
    const g2=ctx.createRadialGradient(b.x-b.r*.35,b.y-b.r*.4,b.r*.05,b.x,b.y,b.r*1.5);g2.addColorStop(0,'rgba(255,255,255,.4)');g2.addColorStop(.45,'rgba(255,255,255,0)');g2.addColorStop(1,'rgba(0,0,0,.45)');ctx.fillStyle=g2;ctx.fill()}else{ctx.fillStyle=g;ctx.fill()}
   ctx.save();ctx.clip();ctx.lineWidth=b.r*.18;ctx.strokeStyle='rgba(255,255,255,.14)';ctx.translate(-b.r*.06,-b.r*.08);ctx.stroke();ctx.restore()}};


 const loop=t=>{if(!run)last=t;else if(t-last>=FPS)draw(t);requestAnimationFrame(loop)};
 if(SM){} // mobile shows a fixed background image instead (see header.hero css)
 else if(matchMedia('(prefers-reduced-motion:reduce)').matches)draw(0);else{new IntersectionObserver(e=>run=e[0].isIntersecting).observe(hero);requestAnimationFrame(loop)}}}

{const f=document.querySelector('.ctf');if(f)f.addEventListener('submit',e=>{e.preventDefault();const n=f.querySelector('#c-naam'),m=f.querySelector('#c-mail');const bad=[[n,!n.value.trim()],[m,!/^\S+@\S+\.\S+$/.test(m.value.trim())]];bad.forEach(([el,b])=>el.classList.toggle('mis',b));const first=bad.find(x=>x[1]);if(first){first[0].focus();return}f.querySelector('.ctf-ok').hidden=false;f.querySelector('.btn').disabled=true})}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',siteInit);else siteInit();

/* mobile hamburger menu */
document.addEventListener('DOMContentLoaded',()=>{
  const nav=document.getElementById('nav'),bt=nav&&nav.querySelector('.burger');if(!bt)return;
  const set=o=>{nav.classList.toggle('open',o);bt.setAttribute('aria-expanded',o);bt.setAttribute('aria-label',o?'Menu sluiten':'Menu openen')};
  bt.addEventListener('click',e=>{e.stopPropagation();set(!nav.classList.contains('open'))});
  nav.querySelectorAll('.mmenu a').forEach(a=>a.addEventListener('click',()=>set(false)));
  document.addEventListener('click',e=>{if(!nav.contains(e.target))set(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
});
/* lock page scroll while the full-screen menu is open */
new MutationObserver(()=>{const n=document.getElementById('nav');if(n)document.documentElement.style.overflow=n.classList.contains('open')?'hidden':''}).observe(document.getElementById('nav')||document.body,{attributes:true,attributeFilter:['class']});

/* preview only: full-width bar with a drop-up list of pages that are not in the menu */
{const PG=[['demo.html','Gratis demo'],['bedankt.html','Bedankt'],['404.html','404'],['privacy.html','Privacy'],['contact.html','Contact'],['voorwaarden.html','Voorwaarden']];
 const addPg=()=>{const pv=document.querySelector('.pv');if(pv)pv.remove();
  const here=location.pathname.split('/').pop(),cur=PG.find(x=>x[0]===here);
  const bar=document.createElement('div');bar.className='pvbar';
  bar.innerHTML='<div class="pvbar-m" id="pvbarM" hidden>'+PG.map(([h,t])=>'<a href="'+h+'"'+(h===here?' class="on" aria-current="page"':'')+'>'+t+'</a>').join('')+'</div>'
   +'<button type="button" class="pvbar-b" aria-expanded="false" aria-controls="pvbarM"><span>Pagina\'s die niet in het menu staan'+(cur?' · <b>'+cur[1]+'</b>':'')+'</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg></button>';
  document.body.append(bar);document.body.classList.add('has-pvbar');
  const bt=bar.querySelector('.pvbar-b'),m=bar.querySelector('.pvbar-m');
  const set=o=>{m.hidden=!o;bt.setAttribute('aria-expanded',o);bar.classList.toggle('open',o)};
  bt.onclick=e=>{e.stopPropagation();set(m.hidden)};
  document.addEventListener('click',e=>{if(!bar.contains(e.target))set(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)})};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',addPg);else addPg()}
