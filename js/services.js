const nav=document.getElementById('mn');
window.addEventListener('scroll',()=>nav.classList.toggle('sc',window.scrollY>40),{passive:true});
const hamburger=document.getElementById('hamburger');
const mobileMenu=document.getElementById('mobile-menu');
hamburger.addEventListener('click',()=>{const o=mobileMenu.classList.toggle('open');hamburger.classList.toggle('open',o);hamburger.setAttribute('aria-expanded',o);});
const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');obs.unobserve(e.target);}});},{threshold:0.08});
document.querySelectorAll('.rv').forEach(el=>obs.observe(el));
document.querySelectorAll('.faq-btn').forEach(btn=>{btn.addEventListener('click',()=>{const item=btn.closest('.faq-item');const o=item.classList.toggle('open');btn.setAttribute('aria-expanded',o);});});
