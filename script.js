// Smooth nav toggling (mobile)
const menuToggle = document.getElementById('menuToggle');
const navList = document.querySelector('.nav-list');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    navList.classList.toggle('open');
  });
}

// Smooth scroll for nav links
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    navList.classList.remove('open');
    const href = link.getAttribute('href');
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// IntersectionObserver to reveal .slide elements with smooth animation
const slides = document.querySelectorAll('.slide');

const options = { threshold: 0.15 };
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, options);

slides.forEach(s => observer.observe(s));

// Modal preview logic (project preview)
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalClose = document.getElementById('modalClose');
const modalLive = document.getElementById('modalLive');

document.querySelectorAll('button[data-action="preview"]').forEach(btn => {
  btn.addEventListener('click', () => {
    const title = btn.dataset.title || 'Preview';
    const desc  = btn.dataset.desc || '';
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalLive.href = '#';
    modal.classList.add('show');
    modal.setAttribute('aria-hidden','false');
  });
});

modalClose.addEventListener('click', () => {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden','true');
});

// Close modal on overlay click
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden','true');
  }
});

// Basic keyboard accessibility for modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('show')) {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden','true');
  }
});
