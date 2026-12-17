document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initCodePlayground();
  initCourseFilters();
  initBillingToggle();
  initFaqAccordion();
  initEnrollmentModal();
  initNewsletterForm();
});

function initMobileNav() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initCodePlayground() {
  const codeDisplay = document.getElementById("codeDisplay");
  const terminalText = document.getElementById("terminalText");
  const runBtn = document.getElementById("runSnippetBtn");
  const tabs = document.querySelectorAll(".code-tab");

  if (!codeDisplay || !terminalText || !runBtn || tabs.length === 0) return;

  const snippets = {
    records: {
      html: `<span class="kw">public record</span> <span class="type">CursoJava</span>(<span class="type">String</span> titulo, <span class="kw">int</span> horas) {}

<span class="kw">void</span> main() {
    <span class="kw">var</span> ruta = <span class="type">List</span>.of(
        <span class="kw">new</span> <span class="type">CursoJava</span>(<span class="str">"Java 21 Core"</span>, 32),
        <span class="kw">new</span> <span class="type">CursoJava</span>(<span class="str">"Spring Boot 3"</span>, 48)
    );

    <span class="kw">int</span> total = ruta.stream().mapToInt(<span class="type">CursoJava</span>::horas).sum();
    <span class="type">System</span>.out.println(<span class="str">"Ruta completa: "</span> + total + <span class="str">"h prácticas"</span>);
}`,
      output: `$ javac --release 21 Records.java && java Records\n> Ruta completa: 80h prácticas\n[OK] Proceso finalizado en 42 ms`
    },
    threads: {
      html: `<span class="com">// Concurrencia masiva con Java 21 Virtual Threads</span>
<span class="kw">try</span> (<span class="kw">var</span> executor = <span class="type">Executors</span>.newVirtualThreadPerTaskExecutor()) {
    <span class="type">IntStream</span>.rangeClosed(1, 3).forEach(id ->
        executor.submit(() ->
            <span class="type">System</span>.out.println(<span class="str">"Procesando petición #"</span> + id)
        )
    );
}`,
      output: `$ java VirtualThreads.java\n> Procesando petición #1 (VirtualThread[#21])\n> Procesando petición #2 (VirtualThread[#22])\n> Procesando petición #3 (VirtualThread[#23])\n[OK] 3 tareas completadas sin bloqueo`
    },
    spring: {
      html: `<span class="ann">@RestController</span>
<span class="ann">@RequestMapping</span>(<span class="str">"/api/v1/cursos"</span>)
<span class="kw">public class</span> <span class="type">CourseApi</span> {

    <span class="ann">@GetMapping</span>(<span class="str">"/{slug}"</span>)
    <span class="kw">public</span> <span class="type">ResponseEntity</span>&lt;<span class="type">CourseDto</span>&gt; find(<span class="ann">@PathVariable</span> <span class="type">String</span> slug) {
        <span class="kw">return</span> <span class="type">ResponseEntity</span>.ok(service.getBySlug(slug));
    }
}`,
      output: `$ curl -s http://localhost:8080/api/v1/cursos/spring-boot-3\n200 OK\n{\n  "curso": "Spring Boot 3 & APIs REST",\n  "nivel": "Intermedio",\n  "javaVersion": "21 LTS"\n}`
    }
  };

  let activeKey = "records";

  const renderSnippet = (key) => {
    activeKey = key;
    codeDisplay.innerHTML = snippets[key].html;
    terminalText.textContent = 'Haz clic en "Ejecutar" para compilar y correr este ejemplo...';
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderSnippet(tab.dataset.snippet);
    });
  });

  runBtn.addEventListener("click", () => {
    terminalText.textContent = "Compilando con javac 21...";
    setTimeout(() => {
      terminalText.textContent = snippets[activeKey].output;
    }, 220);
  });

  renderSnippet(activeKey);
}

function initCourseFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const courseCards = document.querySelectorAll(".course-card");
  if (filterButtons.length === 0 || courseCards.length === 0) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;

      filterButtons.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");

      courseCards.forEach((card) => {
        const matches = selected === "all" || card.dataset.category === selected;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });
}

function initBillingToggle() {
  const billingButtons = document.querySelectorAll(".billing-btn");
  const amounts = document.querySelectorAll(".plan-price .amount");
  const periods = document.querySelectorAll(".plan-price .period");
  if (billingButtons.length === 0) return;

  billingButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.billing;

      billingButtons.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");

      amounts.forEach((el) => {
        el.textContent = mode === "annual" ? el.dataset.annual : el.dataset.monthly;
      });

      periods.forEach((el) => {
        el.textContent = mode === "annual" ? "/mes (facturado anual)" : "/mes";
      });
    });
  });
}

function initFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-question");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");

      faqItems.forEach((other) => {
        other.classList.remove("open");
        const otherBtn = other.querySelector(".faq-question");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });

      if (willOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
}

function initEnrollmentModal() {
  const modal = document.getElementById("enrollModal");
  const closeBtn = document.getElementById("closeModalBtn");
  const form = document.getElementById("enrollForm");
  const nameInput = document.getElementById("enrollName");
  const emailInput = document.getElementById("enrollEmail");
  const programSelect = document.getElementById("enrollProgram");
  const errorBox = document.getElementById("enrollError");

  if (!modal || !form || !programSelect) return;

  const openModal = (programName) => {
    if (programName) {
      const optionExists = Array.from(programSelect.options).some(
        (opt) => opt.value === programName
      );
      if (optionExists) {
        programSelect.value = programName;
      }
    }
    errorBox.textContent = "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (nameInput) nameInput.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.dataset.openModal);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const program = programSelect.value;

    if (name.length < 2) {
      errorBox.textContent = "Por favor, escribe tu nombre completo.";
      nameInput.focus();
      return;
    }

    if (!isValidEmail(email)) {
      errorBox.textContent = "Ingresa un correo electrónico válido.";
      emailInput.focus();
      return;
    }

    errorBox.textContent = "";
    form.reset();
    closeModal();
    showToast(`¡Solicitud recibida, ${name}! Te enviamos el acceso a "${program}" a ${email}.`);
  });
}

function initNewsletterForm() {
  const form = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("newsletterEmail");
  const hint = document.getElementById("newsletterHint");
  if (!form || !emailInput || !hint) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();

    if (!isValidEmail(email)) {
      hint.textContent = "Por favor ingresa un correo válido.";
      hint.style.color = "#dc2626";
      return;
    }

    hint.textContent = "¡Listo! Revisa tu bandeja para confirmar tu suscripción.";
    hint.style.color = "#059669";
    form.reset();
    showToast("Suscripción confirmada al boletín semanal de Java.");
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

let toastTimeoutId;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    toast.classList.remove("show");
  }, 4200);
}
