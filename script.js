// Theme Switcher (Dark Green / Light Mint)
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');

function applyTheme(theme) {
  htmlEl.setAttribute('data-theme', theme);
  localStorage.setItem('nk_portfolio_theme', theme);
  if (theme === 'light') {
    themeIcon.textContent = '🌙';
    themeLabel.textContent = 'Dark Mode';
  } else {
    themeIcon.textContent = '☀️';
    themeLabel.textContent = 'Light Mode';
  }
}

const savedTheme = localStorage.getItem('nk_portfolio_theme') || 'dark';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// Mobile Navigation Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Skill Category Filter
const skillFilterBtns = document.querySelectorAll('#skillFilters .filter-btn');
const skillCards = document.querySelectorAll('#skillsGrid .skill-card');

skillFilterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    skillFilterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    skillCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Project Category Filter
const projectFilterBtns = document.querySelectorAll('#projectFilters .filter-btn');
const projectCards = document.querySelectorAll('#projectsGrid .project-card');
const flagshipCard = document.querySelector('.flagship-card');

projectFilterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    projectFilterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    if (flagshipCard) {
      if (filter === 'all' || filter === 'web') {
        flagshipCard.classList.remove('hidden');
      } else {
        flagshipCard.classList.add('hidden');
      }
    }

    projectCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Client-Side Contact Form Validation
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const subject = document.getElementById('senderSubject').value.trim();
  const message = document.getElementById('senderMessage').value.trim();

  document.getElementById('nameError').textContent = '';
  document.getElementById('emailError').textContent = '';
  document.getElementById('subjectError').textContent = '';
  document.getElementById('messageError').textContent = '';
  formFeedback.textContent = '';

  let valid = true;

  if (name.length < 2) {
    document.getElementById('nameError').textContent = 'Please enter your name (at least 2 characters).';
    valid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    document.getElementById('emailError').textContent = 'Please enter a valid email address.';
    valid = false;
  }

  if (subject.length < 3) {
    document.getElementById('subjectError').textContent = 'Please enter a short subject.';
    valid = false;
  }

  if (message.length < 10) {
    document.getElementById('messageError').textContent = 'Please enter a message of at least 10 characters.';
    valid = false;
  }

  if (valid) {
    formFeedback.innerHTML = `Thank you, ${name}! Your message is ready. <a href="mailto:kirukirujan357@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + message)}" class="inline-link">Click here to send directly via Email ↗</a>`;
    contactForm.reset();
  }
});