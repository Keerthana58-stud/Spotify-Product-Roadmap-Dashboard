/* ===========================
   script.js — Spotify Roadmap
   =========================== */

// ====== SCROLL PROGRESS BAR ======
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = progress + '%';
});

// ====== STICKY NAV ======
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ====== ACTIVE NAV LINK ON SCROLL ======
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const observerOptions = {
  root: null,
  rootMargin: '-40% 0px -55% 0px',
  threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.classList.add('active');
        }
      });
    }
  });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

// ====== FADE IN ANIMATION ======
const fadeElements = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});

fadeElements.forEach(el => fadeObserver.observe(el));

// ====== MOSCOW FILTER ======
function filterMoscow(priority) {
  // Update button states
  document.querySelectorAll('.moscow-filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  const activeBtn = document.getElementById('filter-' + priority);
  if (activeBtn) activeBtn.classList.add('active');

  // Show / hide columns
  const cols = document.querySelectorAll('.moscow-col');
  cols.forEach(col => {
    if (priority === 'all') {
      col.classList.remove('hidden');
    } else {
      if (col.dataset.priority === priority) {
        col.classList.remove('hidden');
      } else {
        col.classList.add('hidden');
      }
    }
  });
}

// ====== KPI COUNTER ANIMATION ======
const kpiTargets = {
  'kpi-adoption':     { target: 70,   suffix: '%',  prefix: '',  decimals: 0,  duration: 1800 },
  'kpi-engagement':   { target: 25,   suffix: '%',  prefix: '+', decimals: 0,  duration: 1600 },
  'kpi-listening':    { target: 18,   suffix: '%',  prefix: '+', decimals: 0,  duration: 1400 },
  'kpi-satisfaction': { target: 4.7,  suffix: '/5', prefix: '',  decimals: 1,  duration: 2000 },
  'kpi-retention':    { target: 15,   suffix: '%',  prefix: '+', decimals: 0,  duration: 1500 }
};

function animateCounter(el, config) {
  const { target, suffix, prefix, decimals, duration } = config;
  const startTime = performance.now();
  const startValue = 0;

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const easedProgress = 1 - Math.pow(1 - progress, 3);
    const current = startValue + (target - startValue) * easedProgress;

    el.textContent = prefix + current.toFixed(decimals) + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = prefix + target.toFixed(decimals) + suffix;
    }
  }

  requestAnimationFrame(update);
}

// Trigger KPI animation when the section is visible
const kpiSection = document.getElementById('kpis');
let kpiAnimated = false;

const kpiObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !kpiAnimated) {
      kpiAnimated = true;
      Object.entries(kpiTargets).forEach(([id, config]) => {
        const el = document.getElementById(id);
        if (el) {
          // Small stagger
          setTimeout(() => animateCounter(el, config), Object.keys(kpiTargets).indexOf(id) * 150);
        }
      });
    }
  });
}, { threshold: 0.3 });

if (kpiSection) kpiObserver.observe(kpiSection);

// ====== SMOOTH SCROLL FOR HERO BUTTON ======
document.getElementById('explore-btn').addEventListener('click', function(e) {
  e.preventDefault();
  const target = document.getElementById('roadmap');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

// ====== SMOOTH SCROLL FOR ALL NAV LINKS ======
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// ====== CARD HOVER TILT EFFECT (mild) ======
const cards = document.querySelectorAll('.glass-card');

cards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 3;
    const rotateY = ((x - centerX) / centerX) * -3;

    card.style.transform = `translateY(-4px) perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ====== DEPENDENCY FLOW ANIMATION ======
const depNodes = document.querySelectorAll('.dep-box');
const depObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      depNodes.forEach((node, i) => {
        setTimeout(() => {
          node.style.opacity = '1';
          node.style.transform = 'translateX(0)';
        }, i * 180);
      });
    }
  });
}, { threshold: 0.2 });

// Initialize dep nodes hidden
depNodes.forEach(node => {
  node.style.opacity = '0';
  node.style.transform = 'translateX(-20px)';
  node.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

const depSection = document.getElementById('dependency');
if (depSection) depObserver.observe(depSection);

// ====== MILESTONE CARD ENTRANCE ======
const milestoneCards = document.querySelectorAll('.milestone-card');
const milestoneObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0) scale(1)';
    }
  });
}, { threshold: 0.15 });

milestoneCards.forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px) scale(0.97)';
  card.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`;
  milestoneObserver.observe(card);
});

// ====== SPRINT CARD PROGRESS BAR DELAY ======
document.querySelectorAll('.sprint-card').forEach((card, i) => {
  card.style.animationDelay = `${i * 0.1}s`;
});

console.log('%c🎵 Spotify Product Roadmap Dashboard', 'color: #1DB954; font-size: 16px; font-weight: bold;');
console.log('%cBuilt by Chenna Keerthana · SkillCraft Technology', 'color: #aaa; font-size: 12px;');
