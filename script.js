import { services } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  // --- TEMA (OSCURO/CLARO) ---
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;
  
  const applyTheme = (t) => {
    if (t === 'dark') {
      root.setAttribute('data-theme', 'dark');
      themeToggle.textContent = '☀️';
    } else {
      root.removeAttribute('data-theme');
      themeToggle.textContent = '🌙';
    }
  };

  themeToggle.addEventListener('click', () => {
    const isDark = root.hasAttribute('data-theme');
    const next = isDark ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    applyTheme(next);
  });
  applyTheme(localStorage.getItem('theme') || 'light');

  // --- MENÚ MÓVIL ---
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const mobileNav = document.getElementById('mobile-nav');

  const toggleMenu = (show) => {
    mobileNav.classList.toggle('open', show);
    menuToggle.classList.toggle('active', show);
  };

  menuToggle?.addEventListener('click', () => toggleMenu(true));
  menuClose?.addEventListener('click', () => toggleMenu(false));

  // Cerrar al hacer clic en un enlace
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // --- RENDERIZAR SERVICIOS ---
  const servicesContainer = document.getElementById('servicios-list');
  const serviceSelect = document.getElementById('service-select');

  const renderServices = () => {
    if (!servicesContainer) return;
    
    servicesContainer.innerHTML = services.map(s => `
      <div class="service-card">
        <div>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
          <p class="lead">${s.price}</p>
        </div>
        <div class="service-card-reserve">
          <button class="btn primary" onclick="prefillAndScrollToForm('${s.id}', '${s.title}')">Reservar</button>
        </div>
      </div>
    `).join('');

    if (serviceSelect) {
      serviceSelect.innerHTML = '<option value="">Selecciona un servicio</option>' + 
        services.map(s => `<option value="${s.id}">${s.title}</option>`).join('');
    }
  };

  // Función global para el rellenado (necesaria para el onclick)
  window.prefillAndScrollToForm = (id, title) => {
    if (serviceSelect) {
      serviceSelect.value = id;
      serviceSelect.dispatchEvent(new Event('change'));
    }
    
    const target = document.getElementById('contacto');
    target?.scrollIntoView({ behavior: 'smooth' });

    setTimeout(() => {
      const form = document.getElementById('contact-form');
      document.getElementById('name')?.focus();
      form.style.transform = 'scale(1.02)';
      setTimeout(() => form.style.transform = 'scale(1)', 300);
    }, 600);
  };

  // --- CARRUSELES ---
  // Hero
  const heroImages = document.querySelectorAll(".hero-carousel img");
  let heroIdx = 0;
  if (heroImages.length > 0) {
    setInterval(() => {
      heroImages[heroIdx].classList.remove("active");
      heroIdx = (heroIdx + 1) % heroImages.length;
      heroImages[heroIdx].classList.add("active");
    }, 3000);
  }

  // Testimonios
  const track = document.querySelector('.carousel-track');
  const dotsContainer = document.querySelector('.carousel-dots');
  if (track && dotsContainer) {
    const items = Array.from(track.children);
    items.forEach((_, i) => {
      const dot = document.createElement('button');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => moveCarousel(i));
      dotsContainer.appendChild(dot);
    });

    let currentIdx = 0;
    const moveCarousel = (idx) => {
      const width = items[0].offsetWidth + 16;
      track.style.transform = `translateX(${-width * idx}px)`;
      document.querySelectorAll('.carousel-dots button').forEach((d, i) => d.classList.toggle('active', i === idx));
      currentIdx = idx;
    };

    document.querySelector('.carousel-control.next')?.addEventListener('click', () => moveCarousel((currentIdx + 1) % items.length));
    document.querySelector('.carousel-control.prev')?.addEventListener('click', () => moveCarousel((currentIdx - 1 + items.length) % items.length));
  }

  // --- FORMULARIO ---
  window.handleBooking = (e) => {
    e.preventDefault();
    const successMsg = document.getElementById('form-success');
    successMsg.hidden = false;
    e.target.reset();
    setTimeout(() => { successMsg.hidden = true; }, 4000);
  };

  renderServices();
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
