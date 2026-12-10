// Mobile navigation toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const siteHeader = document.getElementById('top');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Adapt sticky header theme when scrolling over cream sections
const creamSections = document.querySelectorAll('.section-cream');
const allSections = document.querySelectorAll('main > section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function updateHeaderAndActiveNav() {
  const scrollY = window.scrollY + 70;

  // Check if header sits over a cream section
  let overCream = false;
  creamSections.forEach((sec) => {
    const top = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    if (scrollY >= top && scrollY < bottom) {
      overCream = true;
    }
  });
  siteHeader?.classList.toggle('on-cream', overCream);

  // Highlight active nav link
  let currentId = '';
  allSections.forEach((sec) => {
    if (scrollY >= sec.offsetTop - 40) {
      currentId = sec.getAttribute('id') || '';
    }
  });

  navAnchors.forEach((a) => {
    const href = a.getAttribute('href') || '';
    a.classList.toggle('active', href === `#${currentId}`);
  });
}

window.addEventListener('scroll', updateHeaderAndActiveNav, { passive: true });
updateHeaderAndActiveNav();

// Subtle scroll-reveal animation for cards and skill groups
const revealTargets = document.querySelectorAll(
  '.cream-card, .skill-group, .id-card, .about-interests-box'
);

revealTargets.forEach((el) => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('visible'));
}
