const root=document.documentElement;
const toggle=document.getElementById('theme-toggle');
const stored=localStorage.getItem('theme'); if(stored) root.setAttribute('data-theme', stored);
toggle?.addEventListener('click',()=>{const next=root.getAttribute('data-theme')==='light'?'':'light'; if(next) root.setAttribute('data-theme', next); else root.removeAttribute('data-theme'); localStorage.setItem('theme', next); toggle.textContent=next?'☀️':'🌙';});
const nav=document.querySelector('.nav'); const navBtn=document.querySelector('.nav-toggle'); navBtn?.addEventListener('click',()=>{const ex=nav.getAttribute('aria-expanded')==='true'; nav.setAttribute('aria-expanded', String(!ex)); navBtn.setAttribute('aria-expanded', String(!ex));});
const io=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show'); io.unobserve(e.target);}})},{threshold:0.15}); document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.getElementById('year').textContent=new Date().getFullYear();
