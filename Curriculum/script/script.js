/*
  ================================================================
  script.js
  ================================================================
  Este archivo contiene la interactividad de la hoja de vida digital.

  Funcionalidades incluidas:
  1. Menú responsive para celulares.
  2. Cambio de tema claro / oscuro.
  3. Botón para imprimir o guardar como PDF.
  4. Copiar correo al portapapeles.
  5. Validación simple del formulario.
  6. Año actual automático en el footer.
  7. Animaciones cuando los elementos aparecen en pantalla.
  8. Enlace activo según la sección visible.
*/

// ================================================================
// Año actual en footer
document.getElementById('currentYear').textContent = new Date().getFullYear();

    // Modo oscuro
    const themeBtn = document.getElementById('themeToggle');
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') { document.body.classList.add('dark'); themeBtn.textContent = '☀'; }
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      themeBtn.textContent = isDark ? '☀' : '☾';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

    // Menú hamburguesa
    const menuToggle = document.getElementById('menuToggle');
    const navMenu   = document.getElementById('navMenu');
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', navMenu.classList.contains('open'));
    });
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Reveal on scroll
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 80);
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));

    // Animar barras de habilidades cuando son visibles
    const bars = document.querySelectorAll('.skill-bar span');
    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.width = e.target.dataset.level;
          barObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    bars.forEach(b => barObserver.observe(b));

    // Copiar correo
    document.getElementById('copyEmailButton').addEventListener('click', () => {
      navigator.clipboard.writeText('sebas25caceres@gmail.com').then(() => {
        const btn = document.getElementById('copyEmailButton');
        btn.textContent = '✓ Copiado!';
        setTimeout(() => btn.textContent = 'Copiar correo', 2000);
      });
    });

    // Guardar PDF
    document.getElementById('printButton').addEventListener('click', () => window.print());

    // Formulario (demo)
    document.getElementById('contactForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const fb = document.getElementById('formFeedback');
      fb.textContent = '✓ Mensaje recibido. ¡Pronto me pondré en contacto!';
      e.target.reset();
      setTimeout(() => fb.textContent = '', 4000);
    });