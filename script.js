'use strict';
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';nav.classList.toggle('open',!open);toggle.setAttribute('aria-expanded',String(!open));});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus();}});
const filters=[...document.querySelectorAll('[data-filter]')];
const projects=[...document.querySelectorAll('[data-category]')];
const result=document.getElementById('filter-result');
filters.forEach(button=>button.addEventListener('click',()=>{
  const value=button.dataset.filter;
  filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  let count=0;
  projects.forEach(project=>{const show=value==='all'||project.dataset.category.split(' ').includes(value);project.hidden=!show;if(show)count++;});
  result.textContent=count+' prosjekter vises';
}));
const box=document.getElementById('lightbox');
const boxImage=document.getElementById('lightbox-image');
const boxTitle=document.getElementById('lightbox-title');
const close=document.getElementById('close-dialog');
let lastButton=null;
document.querySelectorAll('.image-open').forEach(button=>button.addEventListener('click',()=>{
  if(typeof box.showModal!=='function'){window.open(button.dataset.image,'_blank','noopener');return;}
  lastButton=button;
  boxTitle.textContent=button.dataset.title;
  boxImage.src=button.dataset.image;
  boxImage.alt=button.querySelector('img').alt;
  box.showModal();close.focus();
}));
close.addEventListener('click',()=>box.close());
box.addEventListener('click',e=>{if(e.target===box)box.close();});
box.addEventListener('close',()=>{boxImage.removeAttribute('src');lastButton?.focus();});
if('IntersectionObserver' in window){
 const sections=[...document.querySelectorAll('main section[id]')];
 const links=[...nav.querySelectorAll('a')];
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){links.forEach(a=>{if(a.hash==='#'+e.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}}),{rootMargin:'-15% 0px -60% 0px'});
 sections.forEach(s=>observer.observe(s));
}
document.getElementById('year').textContent=new Date().getFullYear();
