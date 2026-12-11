
document.addEventListener('DOMContentLoaded',()=>{
 const mobile=document.querySelector('.unified-mobile');
 const links=document.querySelector('.unified-links');
 if(mobile&&links){mobile.addEventListener('click',()=>{const open=links.classList.toggle('mobile-open');mobile.setAttribute('aria-expanded',String(open));});}
 document.querySelectorAll('.unified-drop>button').forEach(btn=>btn.addEventListener('click',e=>{
  e.stopPropagation();const parent=btn.parentElement;const was=parent.classList.contains('open');
  document.querySelectorAll('.unified-drop.open').forEach(x=>{x.classList.remove('open');x.querySelector('button')?.setAttribute('aria-expanded','false');});
  if(!was){parent.classList.add('open');btn.setAttribute('aria-expanded','true');}
 }));
 document.addEventListener('click',e=>{if(!e.target.closest('.unified-drop'))document.querySelectorAll('.unified-drop.open').forEach(x=>{x.classList.remove('open');x.querySelector('button')?.setAttribute('aria-expanded','false');});});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.unified-drop.open').forEach(x=>x.classList.remove('open'));});
 const els=document.querySelectorAll('.reveal');
 if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}}),{threshold:.12});els.forEach(x=>io.observe(x));}else els.forEach(x=>x.classList.add('visible'));
});
