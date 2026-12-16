{
const $=(q,c=document)=>c.querySelector(q),$$=(q,c=document)=>[...c.querySelectorAll(q)],root=document.documentElement;
const stil=matchMedia('(prefers-reduced-motion:reduce)').matches,tel=matchMedia('(max-width:760px)').matches,muis=matchMedia('(hover:hover)').matches;
const klaar=()=>root.classList.remove('wacht');

// ---- werkt altijd, ook zonder animatie ----
const burst=(x,y,n=16,kracht=1)=>{if(stil||!window.gsap)return;for(let i=0;i<n;i++){const d=document.createElement('i'),g=6+Math.random()*16*kracht,h=-Math.PI/2+(Math.random()-.5)*2.7,v=(110+Math.random()*250)*kracht;d.className='druppel';d.style.width=g+'px';d.style.height=g*1.15+'px';document.body.append(d);
 gsap.set(d,{x,y});gsap.to(d,{x:x+Math.cos(h)*v,duration:1.1,ease:'power2.out'});gsap.to(d,{y:y+Math.sin(h)*v,duration:.42,ease:'power2.out'});gsap.to(d,{y:y+260+Math.random()*340,duration:.8,delay:.42,ease:'power2.in'});gsap.to(d,{scale:0,duration:.3,delay:.9,onComplete:()=>d.remove()})}};
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const d=$(a.getAttribute('href'));if(!d)return;e.preventDefault();d.scrollIntoView({behavior:stil?'auto':'smooth'})}));
$$('main .knop').forEach(k=>k.addEventListener('click',e=>{const r=k.getBoundingClientRect();burst(e.clientX||r.left+r.width/2,e.clientY||r.top+r.height/2,14,.7)}));
$$('.keuze button').forEach((b,_,l)=>b.addEventListener('click',()=>l.forEach(x=>x.setAttribute('aria-pressed',x===b))));
$('#formulier').addEventListener('submit',e=>{e.preventDefault();const n=$('#naam'),m=$('#mail'),u=$('.klaar');
 const fout=[[n,!n.value.trim()],[m,!/^\S+@\S+\.\S+$/.test(m.value.trim())]].map(([v,f])=>(v.classList.toggle('mis',f),v.setAttribute('aria-invalid',f),f&&v)).filter(Boolean);u.hidden=false;
 if(fout.length){u.textContent=fout[0]===n?'Vul nog even je naam in.':'Vul nog even een geldig e-mailadres in.';fout[0].focus();if(window.gsap&&!stil)gsap.fromTo('.form',{x:-12},{x:0,duration:.6,ease:'elastic.out(1.4,.25)'});return}
 u.textContent=`Top, ${n.value.trim()}! Dit is nog een concept, dus er is niets verstuurd.`;const r=$('.form .knop').getBoundingClientRect();for(const f of [.2,.5,.8])burst(r.left+r.width*f,r.top,20,1.5)});

if(!window.gsap||!window.ScrollTrigger||stil)klaar();else{
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});

// ---- koppen in losse letters ----
const letters=h=>{h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());const doe=k=>{[...k.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const s=document.createElement('i');s.className='wd';s.style.fontStyle='inherit';s.setAttribute('aria-hidden','true');[...w].forEach(l=>{const i=document.createElement('i');i.className='lt';i.textContent=l;s.append(i)});f.append(s)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')doe(c)})};doe(h);return $$('.lt',h)};
const h1=letters($('h1'));

// ---- 1. opening: fles valt, sap spat open, fruit vliegt alle kanten op ----
const T=$('.toneel'),fles=$('.cf',T),sap=$('.cs',T),fruit=$$('.fr',T),vg=$$('.top>.vg'),en=$('h1 .k2');
const naarMidden=f=>{const w=T.querySelector('.combo').offsetWidth;return{x:w*.5-(f.offsetLeft+f.offsetWidth/2),y:w*.56-(f.offsetTop+f.offsetHeight/2)}};
const open=()=>{klaar();const L=.95,tl=gsap.timeline();
 tl.from('.kop0',{y:-90,opacity:0,duration:.8,ease:'back.out(1.6)'},0)
 .from(h1.filter(l=>!en.contains(l)),{yPercent:130,rotation:()=>gsap.utils.random(-28,28),opacity:0,duration:.8,stagger:.035,ease:'back.out(1.9)'},.2)
 .from(fles,{y:-1500,rotation:-38,duration:.62,ease:'power2.in'},L-.62)
 .to(fles,{scaleY:.93,scaleX:1.05,transformOrigin:'50% 100%',duration:.07},L).to(fles,{scaleY:1,scaleX:1,duration:.9,ease:'elastic.out(1.1,.32)'},L+.07)
 .from(sap,{scale:.08,opacity:0,rotation:-14,transformOrigin:'50% 62%',duration:1.1,ease:'elastic.out(1,.55)'},L-.02)
 .from(fruit,{x:i=>naarMidden(fruit[i]).x,y:i=>naarMidden(fruit[i]).y,scale:0,rotation:()=>gsap.utils.random(-420,420),duration:()=>gsap.utils.random(.9,1.4),ease:'back.out(1.5)',stagger:.018},L)
 .from(vg,{x:i=>i?-420:420,y:-520,scale:2.6,opacity:0,rotation:i=>i?150:-150,duration:1.25,ease:'power3.out'},L)
 .fromTo(T,{x:0},{keyframes:{x:[0,-13,11,-7,4,0],y:[0,9,-7,4,-2,0]},duration:.42,ease:'none'},L)
 .from(en,{scale:0,rotation:-220,duration:1.1,ease:'elastic.out(1,.5)'},L)
 .from('.kop p',{y:40,opacity:0,duration:.6,ease:'power3.out'},L+.12).from('.kop .knop',{y:70,scale:.6,opacity:0,duration:.8,stagger:.1,ease:'back.out(2)',clearProps:'opacity'},L+.2)
 .add(()=>{const r=fles.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height*.55,tel?12:22,tel?1:1.7)},L)};
Promise.race([Promise.all([fles,sap,...fruit].map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,2600))]).then(()=>window.poortOpen).then(()=>{ScrollTrigger.refresh();open()});

// ---- blokken komen een keer binnen, daarna staat alles stil ----
const kom=(q,van,o={})=>{const e=typeof q==='string'?$$(q):q;if(!e.length)return;gsap.from(e,{duration:.8,ease:'back.out(1.4)',...van,scrollTrigger:{trigger:o.bij||e[0],start:o.start||'top 86%',once:true}})};
$$('.s h2').forEach(h=>kom([h],{y:46,opacity:0,duration:.7,ease:'power3.out'},{start:'top 92%'}));
kom('.duo .kaart',{y:80,opacity:0,stagger:.12},{bij:'.duo'});
$$('.duo .kaart').forEach(k=>kom($$('.sch',k),{scale:0,rotation:i=>i?-160:160,duration:1,stagger:.12,delay:.2,ease:'back.out(2)'},{bij:k}));
$$('.lijstje').forEach(l=>{kom([l],{y:80,rotation:l.closest('.agenda')?4:-4,opacity:0,ease:'power3.out'},{start:'top 82%'});kom($$('.sch',l),{scale:0,rotation:150,delay:.35,stagger:.15,ease:'back.out(2.2)'},{bij:l,start:'top 82%'})});
kom('.bento .kaart',{y:70,scale:.8,opacity:0,stagger:.08},{bij:'.bento'});
const telop=(e,tot,dec,na)=>{const o={w:0};ScrollTrigger.create({trigger:e,start:'top 92%',once:true,onEnter:()=>gsap.to(o,{w:tot,duration:1.4,ease:'power3.out',delay:.25,onUpdate:()=>e.textContent=o.w.toFixed(dec).replace('.',',')+na})})};telop($('.b1 b'),14.9,1,'%');telop($('.b2 b'),700,0,'');

// ---- het grote moment halverwege: shotjes tuimelen vanzelf op hun plek ----
{const w=innerWidth/2+(tel?200:420),y=tel?180:320;gsap.timeline({scrollTrigger:{trigger:'.paneel',start:tel?'top 62%':'top 55%',once:true},defaults:{duration:.95,ease:'back.out(1.1)'}})
.from('.n3',{y:tel?420:700,rotation:360,scale:.5},0).from('.n2',{x:-w,y:-y,rotation:'-=360'},.15).from('.n4',{x:w,y:-y,rotation:'+=360'},.25).from('.n1',{x:-w,y,rotation:'-=360'},.35).from('.n5',{x:w,y,rotation:'+=360'},.45)
.from('.pl',{scale:0,transformOrigin:'100% 55%',duration:.6,ease:'back.out(1.6)'},.95).from('.pr',{scale:0,transformOrigin:'0% 55%',duration:.6,ease:'back.out(1.6)'},.95).from('.kf1,.kf2',{scale:0,rotation:'+=180',duration:.6,ease:'back.out(2)'},1.1)}
$$('.mini').forEach(m=>{let bezig=false;m.addEventListener(muis?'pointerenter':'click',()=>{if(bezig)return;bezig=true;m.animate([{translate:'0 0',rotate:'0deg'},{translate:'0 -60px',rotate:'190deg',offset:.45,easing:'ease-in'},{translate:'0 0',rotate:'360deg'}],{duration:800,easing:'cubic-bezier(.3,.7,.4,1)'}).onfinish=()=>bezig=false})});

kom('.lijst .kaart',{x:tel?120:260,opacity:0,stagger:.12,ease:'back.out(1.2)'},{bij:'.lijst'});
gsap.timeline({scrollTrigger:{trigger:'.vraag',start:'top 62%',once:true}}).from('.vraag .cf',{y:tel?240:420,rotation:18,duration:.9,ease:'back.out(1.2)'},0).from('.vraag .cs',{scale:.1,opacity:0,transformOrigin:'50% 62%',duration:.9,ease:'back.out(1.5)'},.3).from('.vraag .fr',{x:(i,e)=>e.parentNode.offsetWidth*.5-e.offsetLeft,y:(i,e)=>e.parentNode.offsetWidth*.58-e.offsetTop,scale:0,rotation:i=>i%2?220:-220,duration:.9,ease:'back.out(1.4)',stagger:.02},.35);
kom('.form',{y:80,opacity:0,ease:'power3.out'},{bij:'.form'});
kom('.mk article',{y:80,scale:.6,opacity:0,stagger:.12},{bij:'.mk'});

// ---- muis: vakken kantelen een beetje ----
if(muis)$$('.duo .kaart,.bento .kaart').forEach(k=>{gsap.set(k,{transformPerspective:900});const rx=gsap.quickTo(k,'rotationX',{duration:.5,ease:'power3'}),ry=gsap.quickTo(k,'rotationY',{duration:.5,ease:'power3'});k.addEventListener('pointermove',e=>{const r=k.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*10);rx(-((e.clientY-r.top)/r.height-.5)*10)});k.addEventListener('pointerleave',()=>{rx(0);ry(0)})});

// lint: precies een herhaling opschuiven, zodat je de naad niet ziet
const lint=()=>{const s=$$('.band span'),p=s[2].offsetLeft-s[0].offsetLeft,B=$('.band div');B.style.setProperty('--stap',-p+'px');B.style.setProperty('--duur',p/(tel?55:85)+'s')};lint();
document.fonts?.ready.then(()=>{lint();ScrollTrigger.refresh()});addEventListener('load',()=>ScrollTrigger.refresh());
}
}
