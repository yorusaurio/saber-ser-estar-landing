const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');
const revealSections = document.querySelectorAll('.section-reveal');
const accordion = document.querySelector('[data-accordion]');
const contactForm = document.querySelector('.contact-form');

menuButton?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealSections.forEach((section) => observer.observe(section));

accordion?.querySelectorAll('.faq-item').forEach((button) => {
  button.addEventListener('click', () => {
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    accordion.querySelectorAll('.faq-item').forEach((item) => item.setAttribute('aria-expanded', 'false'));
    button.setAttribute('aria-expanded', String(!isExpanded));
  });
});

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = String(formData.get('name') || '').trim();
  const contact = String(formData.get('contact') || '').trim();
  const message = String(formData.get('message') || '').trim();

  if (!name || !contact || !message) {
    window.alert('Completa todos los campos para simular la solicitud de contacto.');
    return;
  }

  window.alert(`Gracias, ${name}. Recibimos tu solicitud y te contactaremos pronto.`);
  contactForm.reset();
});
