(() => {
  // Menú móvil responsive
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Simulador de ejecución del snippet Java en el Hero
  const runCodeBtn = document.getElementById('run-code-btn');
  const codeOutputText = document.getElementById('code-output-text');

  if (runCodeBtn && codeOutputText) {
    runCodeBtn.addEventListener('click', () => {
      runCodeBtn.disabled = true;
      codeOutputText.textContent = 'Compilando con javac 21...';

      setTimeout(() => {
        codeOutputText.textContent = 'Listo para producción: Sofía | Listo para producción: Mateo';
        runCodeBtn.disabled = false;
      }, 550);
    });
  }

  // Acordeones para Temario y FAQ
  document.querySelectorAll('.accordion').forEach((accordion) => {
    const items = accordion.querySelectorAll('.accordion-item');

    items.forEach((item) => {
      const trigger = item.querySelector('.accordion-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        const wasOpen = item.classList.contains('is-open');

        items.forEach((other) => {
          other.classList.remove('is-open');
          const otherTrigger = other.querySelector('.accordion-trigger');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        });

        if (!wasOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  });

  // Preseleccionar plan desde las tarjetas de precios
  const planSelect = document.getElementById('plan-select');
  document.querySelectorAll('.select-plan').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosenPlan = btn.getAttribute('data-plan');
      if (planSelect && chosenPlan) {
        planSelect.value = chosenPlan;
      }
    });
  });

  // Validación y estado de carga en el formulario de inscripción
  const enrollForm = document.getElementById('enroll-form');
  const fullNameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('enroll-email');
  const enrollBtn = document.getElementById('enroll-btn');
  const feedbackEl = document.getElementById('enroll-feedback');

  if (enrollForm && fullNameInput && emailInput && enrollBtn && feedbackEl) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    enrollForm.addEventListener('submit', (event) => {
      event.preventDefault();
      feedbackEl.className = 'form-feedback';
      feedbackEl.textContent = '';

      const name = fullNameInput.value.trim();
      const email = emailInput.value.trim();

      if (name.length < 2) {
        feedbackEl.classList.add('is-error');
        feedbackEl.textContent = 'Por favor, ingresa tu nombre completo.';
        fullNameInput.focus();
        return;
      }

      if (!emailPattern.test(email)) {
        feedbackEl.classList.add('is-error');
        feedbackEl.textContent = 'Por favor, ingresa un correo electrónico válido.';
        emailInput.focus();
        return;
      }

      enrollBtn.disabled = true;
      enrollBtn.textContent = 'Procesando solicitud...';

      setTimeout(() => {
        enrollBtn.disabled = false;
        enrollBtn.textContent = 'Solicitar acceso al curso';
        feedbackEl.classList.add('is-success');
        feedbackEl.textContent = `¡Listo, ${name}! Enviamos los detalles del ${planSelect.value} a ${email}.`;
        enrollForm.reset();
      }, 1000);
    });
  }
})();
