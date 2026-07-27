// ============================================
// Shatabdy — Portfolio interactions
// ============================================

// ---- Mobile menu ----
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', isOpen);
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---- Scroll reveal (IntersectionObserver) ----
const revealEls = document.querySelectorAll('.reveal, .skill-col, .work-card');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealEls.forEach(el => revealObserver.observe(el));

// ---- Animated stat counters ----
const statNums = document.querySelectorAll('.stat__num');

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1200;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      countObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(el => countObserver.observe(el));

// ---- Depth gauge: scroll position as ocean depth ----
const depthFill = document.getElementById('depthFill');
const depthLabel = document.getElementById('depthLabel');
const MAX_DEPTH = 420; // meters, purely thematic scale

function updateDepthGauge() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

  if (depthFill) depthFill.style.height = `${progress * 100}%`;
  if (depthLabel) depthLabel.textContent = `${Math.round(progress * MAX_DEPTH)}m`;
}

let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateDepthGauge();
      ticking = false;
    });
    ticking = true;
  }
});
updateDepthGauge();

// ---- Nav background intensifies on scroll ----
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.style.background = 'rgba(6,24,38,.92)';
  } else {
    nav.style.background = '';
  }
});
