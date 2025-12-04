// ===========================
// Dark Mode: automático + toggle manual persistente
// ===========================
(function initDarkMode() {
  const html = document.documentElement;
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Si hay preferencia guardada, úsala; si no, respeta el sistema
  if (stored === 'dark' || (!stored && prefersDark)) {
    html.classList.add('dark');
  }
  
  // Toggle manual
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isDark = html.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      toggleBtn.setAttribute('aria-pressed', String(isDark));
    });
    
    // Estado inicial del botón
    toggleBtn.setAttribute('aria-pressed', String(html.classList.contains('dark')));
  }
  
  // Escuchar cambios del sistema (opcional, pero útil)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      if (e.matches) {
        html.classList.add('dark');
      } else {
        html.classList.remove('dark');
      }
    }
  });
})();

// ===========================
// Filtros del catálogo
// ===========================
(function initFilters() {
  const filterBar = document.querySelector('[role="toolbar"]');
  const cards = Array.from(document.querySelectorAll('#grid-juegos [data-platform]'));

  function applyFilter(value) {
    cards.forEach(card => {
      const platforms = (card.getAttribute('data-platform') || '').toLowerCase();
      const show = value === 'all'
        ? true
        : (platforms === 'multi' || platforms.split(',').map(s => s.trim()).includes(value));
      card.classList.toggle('hidden', !show);
    });
  }

  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      const value = btn.getAttribute('data-filter');

      // Actualizar aria-pressed
      filterBar.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');

      applyFilter(value);
    });
  }
})();

// ===========================
// Validación del formulario
// ===========================
(function initFormValidation() {
  const form = document.querySelector('form[novalidate]');
  if (!form) return;

  const emailInput = form.querySelector('input[type="email"]');
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validación nativa HTML5
    if (!form.checkValidity()) {
      // Enfocar el primer campo inválido
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) {
        firstInvalid.focus();
        firstInvalid.setAttribute('aria-invalid', 'true');
      }
      return;
    }
    
    // Si todo es válido, mostrar mensaje de éxito (o enviar)
    alert('¡Formulario enviado correctamente! (Demo)');
    form.reset();
    
    // Limpiar aria-invalid
    form.querySelectorAll('[aria-invalid]').forEach(input => {
      input.removeAttribute('aria-invalid');
    });
  });

  // Validación en tiempo real para email
  if (emailInput) {
    emailInput.addEventListener('blur', () => {
      const isValid = emailInput.checkValidity();
      emailInput.setAttribute('aria-invalid', String(!isValid));
    });
    
    emailInput.addEventListener('input', () => {
      if (emailInput.getAttribute('aria-invalid') === 'true' && emailInput.checkValidity()) {
        emailInput.removeAttribute('aria-invalid');
      }
    });
  }
})();

// ===========================
// Mejoras de accesibilidad
// ===========================
(function initAccessibility() {
  // Asegurar que los detalles/summary tengan foco visible
  document.querySelectorAll('details summary').forEach(summary => {
    summary.setAttribute('tabindex', '0');
    summary.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        summary.click();
      }
    });
  });
  
  // Mejorar navegación por teclado en la tabla
  document.querySelectorAll('.table-lite tbody tr[tabindex="0"]').forEach(row => {
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        // Aquí podrías abrir un modal o navegar a detalles
        console.log('Fila seleccionada:', row);
      }
    });
  });
})();

