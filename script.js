const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-list a');
const themeToggle = document.querySelector('.theme-toggle');
const typingElement = document.querySelector('.typing');
const titles = [
  'Cybersecurity Enthusiast',
];
let titleIndex = 0;
let charIndex = 0;
let typingForward = true;

const openMenu = () => {
  navMenu.classList.add('open');
  document.body.classList.add('nav-open');
  navToggle.setAttribute('aria-expanded', 'true');
  navMenu.setAttribute('aria-hidden', 'false');
};

const closeMenu = () => {
  navMenu.classList.remove('open');
  document.body.classList.remove('nav-open');
  navToggle.setAttribute('aria-expanded', 'false');
  navMenu.setAttribute('aria-hidden', 'true');
};

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  const isOpen = navMenu.classList.contains('open');
  document.body.classList.toggle('nav-open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navMenu.setAttribute('aria-hidden', String(!isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => closeMenu());
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navMenu.classList.contains('open')) {
    closeMenu();
  }
});

function updateTyping() {
  const currentText = titles[titleIndex];
  const currentLength = charIndex;

  if (typingForward) {
    typingElement.textContent = currentText.slice(0, currentLength + 1);
    charIndex += 1;

    if (charIndex === currentText.length) {
      typingForward = false;
      setTimeout(updateTyping, 1500);
      return;
    }
  } else {
    typingElement.textContent = currentText.slice(0, currentLength - 1);
    charIndex -= 1;

    if (charIndex === 0) {
      typingForward = true;
      titleIndex = (titleIndex + 1) % titles.length;
    }
  }
  setTimeout(updateTyping, typingForward ? 100 : 70);
}

function scrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-card');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((element) => observer.observe(element));
}

function setTheme(theme) {
  document.body.classList.toggle('light', theme === 'light');
  themeToggle.textContent = theme === 'light' ? 'Light' : 'Dark';
  localStorage.setItem('portfolio-theme', theme);
}

themeToggle.addEventListener('click', () => {
  const isLight = document.body.classList.contains('light');
  setTheme(isLight ? 'dark' : 'light');
});

window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  setTheme(savedTheme);
  updateTyping();
  scrollReveal();
});

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    contactForm.reset();
    alert('Thank you! Your message has been sent.');
  });
}
