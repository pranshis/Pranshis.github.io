const menu = document.querySelector('.menu-button');
const nav = document.getElementById('navigation');
function closeMenu(){ menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}
menu.addEventListener('click',()=>{const expanded=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!expanded));nav.classList.toggle('open',!expanded);});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
window.addEventListener('resize',()=>{if(window.innerWidth>740)closeMenu();});
document.querySelectorAll('[data-print]').forEach(button=>button.addEventListener('click',()=>{closeMenu();window.print();}));
const copyButton=document.getElementById('copy-link');
const status=document.getElementById('copy-status');
copyButton.addEventListener('click',async()=>{
  try{const url=window.location.origin+window.location.pathname;await navigator.clipboard.writeText(url);status.textContent='Portfolio link copied.';copyButton.textContent='Link copied';setTimeout(()=>{copyButton.textContent='Copy portfolio link';status.textContent='';},3000);}
  catch{status.textContent='Copy the website address from your browser address bar.';}
});
if('IntersectionObserver' in window){const links=[...nav.querySelectorAll('a')];const sections=links.map(link=>document.querySelector(link.hash)).filter(Boolean);const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>link.removeAttribute('aria-current'));links.find(link=>link.hash==='#'+entry.target.id)?.setAttribute('aria-current','location');}});},{rootMargin:'-20% 0px -55% 0px'});sections.forEach(section=>observer.observe(section));}
