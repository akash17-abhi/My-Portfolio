const progressBar = document.querySelector('.scroll-progress');
const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
const mobileLinks = Array.from(document.querySelectorAll('.mobile-menu a'));
const revealItems = Array.from(document.querySelectorAll('.reveal'));
const counters = Array.from(document.querySelectorAll('[data-count]'));
const themeToggle = document.querySelector('#theme-toggle');
const menuBtn = document.querySelector('.menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');
const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

function updateProgress() {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}

function setActiveLink() {
  const scrollY = window.scrollY + 120;
  const sections = document.querySelectorAll('section[id]');
  let currentId = 'home';
  sections.forEach((section) => {
    if (scrollY >= section.offsetTop) currentId = section.id;
  });
  [...navLinks, ...mobileLinks].forEach((link) => {
    const isActive = link.getAttribute('href') === `#${currentId}`;
    link.classList.toggle('active', isActive);
  });
}

function revealOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.animate(
          [
            { opacity: 0, transform: 'translateY(18px) scale(0.98)' },
            { opacity: 1, transform: 'translateY(0) scale(1)' }
          ],
          { duration: 700, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
      }
    });
  }, { threshold: 0.16 });
  revealItems.forEach((item) => observer.observe(item));
}

function animateCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count || 0);
      let current = 0;
      const step = Math.max(1, Math.round(target / 40));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = `${current}+`;
      }, 30);
      observer.unobserve(el);
    });
  }, { threshold: 0.7 });
  counters.forEach((counter) => observer.observe(counter));
}

function typeEffect() {
  const el = document.querySelector('#typed-text');
  const phrases = ['B.Tech CSE (AI & ML) Student', 'Aspiring AI Engineer', 'Full-Stack Web Developer', 'Python Developer', 'Problem Solver'];
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;
  function tick() {
    const phrase = phrases[phraseIndex];
    el.textContent = deleting ? phrase.slice(0, charIndex--) : phrase.slice(0, charIndex++);
    if (!deleting && charIndex === phrase.length + 1) {
      deleting = true;
      setTimeout(tick, 900);
      return;
    }
    if (deleting && charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
    setTimeout(tick, deleting ? 50 : 90);
  }
  tick();
}

menuBtn?.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

mobileLinks.forEach((link) => link.addEventListener('click', () => mobileMenu.classList.remove('open')));

themeToggle?.addEventListener('click', () => {
  document.documentElement.classList.toggle('light');
});

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.textContent = 'Thanks for reaching out. I will reply soon.';
  form.reset();
});

window.addEventListener('scroll', () => {
  updateProgress();
  setActiveLink();
});

window.addEventListener('load', () => {
  updateProgress();
  setActiveLink();
  revealOnScroll();
  animateCounters();
  typeEffect();
});
