const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('svg');
const sun = themeIcon.innerHTML;
const moon = '<path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z"/>';

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeIcon.innerHTML = theme === 'dark' ? sun : moon;
  themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
}

applyTheme(localStorage.getItem('theme') === 'light' ? 'light' : 'dark');
themeToggle.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  localStorage.setItem('theme', nextTheme);
});

const menuButton = document.getElementById('hamburger');
const menu = document.getElementById('navLinks');
const navLinks = Array.from(menu.querySelectorAll('a'));
const navSections = navLinks.map(link => document.querySelector(link.hash));
const backToTop = document.getElementById('backToTop');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});
matchMedia('(max-width: 940px)').addEventListener('change', () => setMenu(false));

function updateNavigation() {
  const activeSection = navSections.findLast(section => section.getBoundingClientRect().top <= 100);
  navLinks.forEach(link => {
    if (link.hash === '#' + activeSection?.id) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
  backToTop.hidden = window.scrollY <= 400;
}

window.addEventListener('scroll', updateNavigation, { passive: true });
updateNavigation();

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(candidate => {
      candidate.classList.toggle('active', candidate === button);
      candidate.setAttribute('aria-pressed', String(candidate === button));
    });
    projectCards.forEach(card => {
      card.hidden = filter !== 'all' && !card.dataset.tags.split(' ').includes(filter);
    });
  });
});

const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const subject = encodeURIComponent('Portfolio contact from ' + data.get('name'));
  const body = encodeURIComponent('Name: ' + data.get('name') + '\nEmail: ' + data.get('email') + '\n\n' + data.get('message'));
  window.location.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=charypavan685@gmail.com&su=' + subject + '&body=' + body;
});
