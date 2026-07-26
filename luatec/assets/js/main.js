/* =========================================================
   LUATEC — main.js
   Interacciones: menú móvil, acordeón FAQ, filtro de catálogo,
   validación de formularios, contador HUD y revelado al scroll.
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Menú móvil ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navMobile = document.querySelector('.nav-mobile');

  if (navToggle && navMobile) {
    navToggle.addEventListener('click', function () {
      const isOpen = navMobile.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Cerrar el menú al elegir un link (mejor UX en mobile)
    navMobile.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMobile.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Año actual en el footer ---------- */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- Acordeón de preguntas frecuentes ---------- */
  const faqButtons = document.querySelectorAll('.faq__button');
  faqButtons.forEach(function (btn) {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;

    btn.addEventListener('click', function () {
      const expanded = btn.getAttribute('aria-expanded') === 'true';

      // Cierra los demás paneles del mismo grupo
      const group = btn.closest('.faq');
      if (group) {
        group.querySelectorAll('.faq__button').forEach(function (other) {
          if (other !== btn) {
            other.setAttribute('aria-expanded', 'false');
            const otherPanel = document.getElementById(other.getAttribute('aria-controls'));
            if (otherPanel) otherPanel.style.maxHeight = null;
          }
        });
      }

      btn.setAttribute('aria-expanded', String(!expanded));
      panel.style.maxHeight = !expanded ? panel.scrollHeight + 'px' : null;
    });
  });

  /* ---------- Filtro de catálogo de productos ---------- */
  const filterPills = document.querySelectorAll('.filter-pill');
  const productCards = document.querySelectorAll('[data-category]');

  filterPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      filterPills.forEach(function (p) { p.classList.remove('is-active'); p.setAttribute('aria-pressed', 'false'); });
      pill.classList.add('is-active');
      pill.setAttribute('aria-pressed', 'true');

      const target = pill.getAttribute('data-filter');

      productCards.forEach(function (card) {
        const cat = card.getAttribute('data-category');
        const show = target === 'todos' || cat === target;
        card.closest('.catalog__item').style.display = show ? '' : 'none';
      });
    });
  });

  /* ---------- Subida de archivo (drag & drop visual) ---------- */
  const fileDrop = document.querySelector('.file-drop');
  if (fileDrop) {
    const input = fileDrop.querySelector('input[type="file"]');
    const fileName = fileDrop.querySelector('.file-drop__name');

    ['dragenter', 'dragover'].forEach(function (evt) {
      fileDrop.addEventListener(evt, function (e) {
        e.preventDefault();
        fileDrop.classList.add('is-dragover');
      });
    });

    ['dragleave', 'drop'].forEach(function (evt) {
      fileDrop.addEventListener(evt, function (e) {
        e.preventDefault();
        fileDrop.classList.remove('is-dragover');
      });
    });

    fileDrop.addEventListener('drop', function (e) {
      if (e.dataTransfer.files.length && input) {
        input.files = e.dataTransfer.files;
        updateFileName();
      }
    });

    if (input) {
      input.addEventListener('change', updateFileName);
    }

    function updateFileName() {
      if (input && input.files.length && fileName) {
        fileName.textContent = input.files[0].name;
      }
    }
  }

  /* ---------- Validación simple + mensaje de estado (formularios) ---------- */
  const forms = document.querySelectorAll('.form-luatec');
  forms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const status = form.querySelector('.form-status');
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (status) {
        status.classList.add('is-visible');
        status.textContent = '¡Listo! Recibimos tu solicitud. Te vamos a contactar a la brevedad para avanzar con tu presupuesto.';
        status.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      form.reset();
    });
  });

  /* ---------- HUD del visual de impresión (contador de capas) ---------- */
  const hud = document.querySelector('.print-visual__hud');
  if (hud) {
    let layer = 0;
    const totalLayers = document.querySelectorAll('.print-visual__layer').length || 14;
    setInterval(function () {
      layer = (layer % totalLayers) + 1;
      hud.textContent = 'CAPA ' + String(layer).padStart(2, '0') + ' / ' + totalLayers;
    }, 185);
  }

  /* ---------- Revelado al hacer scroll (respaldo liviano sin dependencias) ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Sombra del header al hacer scroll ---------- */
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.style.boxShadow = window.scrollY > 12 ? '0 6px 18px rgba(10,38,71,0.08)' : 'none';
    }, { passive: true });
  }
})();
