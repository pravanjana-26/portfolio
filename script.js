/* Mobile menu toggle */
const menuToggle = document.getElementById('menu-toggle');
const nav = document.querySelector('.nav');
menuToggle && menuToggle.addEventListener('click', ()=>{
  if(getComputedStyle(nav).display === 'flex') nav.style.display = '';
  else {
    nav.style.display = 'flex';
    nav.style.flexDirection = 'column';
    nav.style.gap = '12px';
    nav.style.padding = '12px';
    nav.style.background = 'rgba(13,15,18,0.95)';
    nav.style.position = 'absolute';
    nav.style.right = '20px';
    nav.style.top = '64px';
    nav.style.border = '1px solid rgba(255,255,255,0.03)';
    nav.style.borderRadius = '10px';
    nav.style.boxShadow = '0 10px 30px rgba(2,6,23,0.6)';
  }
});

/* Smooth scroll */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
      const targetSelector = this.getAttribute('href');
      if(!targetSelector || targetSelector === '#') return;
      const target = document.querySelector(targetSelector);
      if(!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 24;
      window.scrollTo({top, behavior:'smooth'});
  });
});

/* IntersectionObserver reveal */
const animateTargets = document.querySelectorAll('.section, .project-card, .timeline-item, .hero-text, .hero-photo');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0px)';
      entry.target.removeAttribute('data-animate');
    }
  });
},{threshold:0.12});

animateTargets.forEach(el=>{
  el.setAttribute('data-animate', '');
  io.observe(el);
});

/* subtle floating on hero photo */
const photo = document.querySelector('.profile-img');
if(photo){
  let dir = 1;
  setInterval(()=>{
    photo.style.transform = `translateY(${dir * 6}px) rotate(${dir * 0.4}deg)`;
    dir = -dir;
  }, 2800);
}
