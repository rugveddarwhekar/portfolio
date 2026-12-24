const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

function setNavigation(open) {
  if (!navToggle || !navLinks) return;
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navLinks.classList.toggle('open', open);
  document.body.classList.toggle('nav-open', open);
}

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => setNavigation(navToggle.getAttribute('aria-expanded') !== 'true'));
  navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setNavigation(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || navToggle.getAttribute('aria-expanded') !== 'true') return;
    setNavigation(false);
    navToggle.focus();
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 720) setNavigation(false); });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
