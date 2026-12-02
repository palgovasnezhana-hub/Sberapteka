const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// Небольшой эффект глубины для летающих капсул на устройствах с указателем.
if (window.matchMedia('(pointer:fine)').matches) {
  const hero = document.querySelector('.hero');
  const pills = document.querySelectorAll('.hero-art .floating-pill');
  hero.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    pills.forEach((pill, index) => {
      const depth = (index + 1) * 5;
      pill.style.marginLeft = `${x * depth}px`;
      pill.style.marginTop = `${y * depth}px`;
    });
  });
  hero.addEventListener('pointerleave', () => pills.forEach((pill) => {
    pill.style.marginLeft = '0';
    pill.style.marginTop = '0';
  }));
}
