import {createParticleField} from './particle-field.js';
const root=document.documentElement,reduced=matchMedia('(prefers-reduced-motion: reduce)');
const toggle=document.getElementById('motion-toggle'),label=document.getElementById('motion-label');
let userPaused=false;try{userPaused=localStorage.getItem('tapeguard-motion')==='paused';}catch{}
let field;try{field=createParticleField(document.getElementById('particle-field'));}catch{root.classList.add('particle-fallback');}
function setMotion(){const paused=userPaused||reduced.matches;root.classList.toggle('motion-paused',paused);toggle.setAttribute('aria-pressed',String(paused));label.textContent=reduced.matches?'Reduced motion':paused?'Resume motion':'Pause motion';field?.setPaused(paused);}
toggle.addEventListener('click',()=>{if(reduced.matches)return;userPaused=!userPaused;try{localStorage.setItem('tapeguard-motion',userPaused?'paused':'running');}catch{}setMotion();});
reduced.addEventListener('change',setMotion);setMotion();
if('IntersectionObserver' in window){root.classList.add('motion-ready');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.08,rootMargin:'0px 0px -15px 0px'});document.querySelectorAll('.reveal').forEach(section=>observer.observe(section));}
const links=[...document.querySelectorAll('#main-nav a')],overview=document.getElementById('overview'),source=document.getElementById('source-story'),check=document.getElementById('check'),closing=document.getElementById('closing');
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));let updateFrame=0;
function update(){updateFrame=0;const height=innerHeight,max=root.scrollHeight-height;root.style.setProperty('--scroll-progress',String(max>0?scrollY/max:0));root.classList.toggle('has-scrolled',scrollY>30);
 const overviewTop=overview.getBoundingClientRect().top+scrollY,sourceTop=source.getBoundingClientRect().top+scrollY,checkTop=check.getBoundingClientRect().top+scrollY,closingTop=closing.getBoundingClientRect().top+scrollY;
 let scene=clamp(scrollY/overviewTop);if(scrollY>=overviewTop)scene=1+clamp((scrollY-overviewTop)/(sourceTop-overviewTop));
 let opacity=1;if(scrollY>sourceTop+height*.6)opacity=1-clamp((scrollY-sourceTop-height*.6)/(height*.6))*.88;
 if(scrollY>closingTop-height*.6){const progress=clamp((scrollY-closingTop+height*.6)/height);scene=2+progress;opacity=.12+.88*progress;}
 root.style.setProperty('--scene-opacity',String(opacity));field?.setScene(scene,innerWidth<760);
 let active=links[0];for(const link of links){const target=document.querySelector(link.getAttribute('href'));if(target.getBoundingClientRect().top<=height*.4)active=link;link.classList.remove('active');link.removeAttribute('aria-current');}active.classList.add('active');active.setAttribute('aria-current','location');
}
addEventListener('scroll',()=>{if(!updateFrame)updateFrame=requestAnimationFrame(update);},{passive:true});addEventListener('resize',update,{passive:true});update();
const menu=document.getElementById('menu-toggle'),nav=document.getElementById('main-nav');function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});nav.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('is-open')){closeMenu();menu.focus();}});
document.querySelectorAll('.question-list details').forEach(details=>details.addEventListener('toggle',()=>{if(details.open)document.querySelectorAll('.question-list details').forEach(other=>{if(other!==details)other.open=false;});}));
document.addEventListener('visibilitychange',()=>field?.setVisible(!document.hidden));
addEventListener('pagehide',event=>{if(event.persisted)field?.setVisible(false);else field?.dispose();});
addEventListener('pageshow',event=>{if(event.persisted){field?.setVisible(!document.hidden);update();}});
