// ==========================================
// Datos de cursos y fragmentos interactivos
// ==========================================
const COURSES = [
  {
    id: 'java-cero',
    title: 'Java 21 Desde Cero: Fundamentos y POO',
    level: 'Principiante',
    rating: '4.9',
    duration: '24 horas',
    lessons: '68 lecciones',
    description:
      'Construye bases sólidas en Java moderno: tipos, control de flujo, orientación a objetos, excepciones y diseño limpio.',
    tags: ['Java 21', 'POO', 'SOLID', 'Maven'],
    syllabus: [
      '01. Instalación del JDK 21, IntelliJ IDEA y tu primer programa',
      '02. Variables, operadores, control de flujo y Records',
      '03. Programación Orientada a Objetos y principios SOLID',
      '04. Manejo profesional de excepciones y colecciones básicas',
      '05. Proyecto final: Sistema de gestión bancaria en consola'
    ]
  },
  {
    id: 'streams-colecciones',
    title: 'Colecciones, Genéricos y Streams API',
    level: 'Intermedio',
    rating: '4.9',
    duration: '18 horas',
    lessons: '52 lecciones',
    description:
      'Escribe código expresivo y conciso dominando programación funcional, Lambdas, Optional, Collectors y estructuras de datos.',
    tags: ['Streams', 'Lambdas', 'Generics', 'Optional'],
    syllabus: [
      '01. Arquitectura de Java Collections Framework y complejidad Big-O',
      '02. Genéricos avanzados, wildcards y diseño de APIs seguras',
      '03. Interfaces funcionales, Lambdas y referencias a métodos',
      '04. Pipelines complejos con Streams, Collectors y Parallel Streams',
      '05. Proyecto final: Motor de analítica de ventas en memoria'
    ]
  },
  {
    id: 'spring-boot',
    title: 'Spring Boot 3 & APIs REST Profesionales',
    level: 'Intermedio',
    rating: '5.0',
    duration: '36 horas',
    lessons: '96 lecciones',
    description:
      'Crea servicios backend robustos con Spring Web, Spring Data JPA, PostgreSQL, seguridad JWT y documentación OpenAPI.',
    tags: ['Spring Boot 3', 'JPA', 'JWT', 'PostgreSQL'],
    syllabus: [
      '01. Inyección de dependencias, IoC y arquitectura en capas',
      '02. Diseño RESTful, validaciones y manejo global de errores',
      '03. Persistencia con Hibernate, Spring Data JPA y migraciones Flyway',
      '04. Seguridad moderna con Spring Security 6, JWT y roles',
      '05. Proyecto final: API REST de plataforma e-commerce desplegada'
    ]
  },
  {
    id: 'testing-java',
    title: 'Testing Profesional con JUnit 5 y Mockito',
    level: 'Intermedio',
    rating: '4.8',
    duration: '16 horas',
    lessons: '44 lecciones',
    description:
      'Asegura la calidad de tu código con pruebas unitarias, TDD, mocks y pruebas de integración reales con Testcontainers.',
    tags: ['JUnit 5', 'Mockito', 'Testcontainers', 'TDD'],
    syllabus: [
      '01. Pirámide de pruebas y fundamentos de JUnit 5',
      '02. Dobles de prueba, stubs y verificación con Mockito',
      '03. Desarrollo guiado por pruebas (TDD) paso a paso',
      '04. Pruebas de integración con MockMvc y Testcontainers',
      '05. Cobertura de código e integración en pipelines CI/CD'
    ]
  },
  {
    id: 'microservicios',
    title: 'Arquitectura de Microservicios con Spring Cloud',
    level: 'Avanzado',
    rating: '4.9',
    duration: '40 horas',
    lessons: '110 lecciones',
    description:
      'Diseña sistemas distribuidos resilientes con API Gateway, Apache Kafka, Circuit Breaker, observabilidad y Docker.',
    tags: ['Spring Cloud', 'Kafka', 'Docker', 'Resilience4j'],
    syllabus: [
      '01. Domain-Driven Design (DDD) y delimitación de microservicios',
      '02. Comunicación síncrona, API Gateway y Service Discovery',
      '03. Arquitectura orientada a eventos con Apache Kafka',
      '04. Resiliencia con Resilience4j, trazabilidad y Prometheus',
      '05. Proyecto final: Plataforma distribuida contenerizada'
    ]
  },
  {
    id: 'concurrencia',
    title: 'Alto Rendimiento, Concurrencia y Virtual Threads',
    level: 'Avanzado',
    rating: '4.9',
    duration: '20 horas',
    lessons: '54 lecciones',
    description:
      'Exprime la JVM al máximo: Project Loom, Virtual Threads, CompletableFuture, profiling y afinación del Garbage Collector.',
    tags: ['Virtual Threads', 'JVM', 'Concurrencia', 'Profiling'],
    syllabus: [
      '01. Modelo de memoria de la JVM y sincronización segura',
      '02. Executors, CompletableFuture y Structured Concurrency',
      '03. Virtual Threads en Java 21 para alta concurrencia I/O',
      '04. Diagnóstico de cuellos de botella con JFR y VisualVM',
      '05. Optimización de memoria y Garbage Collectors modernos (ZGC/G1)'
    ]
  }
];

const CODE_SNIPPETS = {
  java21: {
    code: `<span class="tok-com">// Java 21: Records + Pattern Matching + Virtual Threads</span>
<span class="tok-kw">record</span> <span class="tok-type">Estudiante</span>(<span class="tok-type">String</span> nombre, <span class="tok-type">String</span> nivel) {}

<span class="tok-kw">public class</span> <span class="tok-type">Main</span> {
  <span class="tok-kw">public static void</span> main(<span class="tok-type">String</span>[] args) {
    <span class="tok-kw">var</span> dev = <span class="tok-kw">new</span> <span class="tok-type">Estudiante</span>(<span class="tok-str">"Lucas"</span>, <span class="tok-str">"Backend Pro"</span>);

    <span class="tok-type">String</span> ruta = <span class="tok-kw">switch</span> (dev.nivel()) {
      <span class="tok-kw">case</span> <span class="tok-str">"Backend Pro"</span> -&gt; <span class="tok-str">"Spring Boot 3 + Microservicios"</span>;
      <span class="tok-kw">default</span> -&gt; <span class="tok-str">"Fundamentos de Java 21"</span>;
    };

    <span class="tok-type">System</span>.out.println(<span class="tok-str">"Hola "</span> + dev.nombre() + <span class="tok-str">" -&gt; "</span> + ruta);
  }
}`,
    output: `> javac Main.java && java Main\n✓ Compilado en 142ms\nHola Lucas -> Spring Boot 3 + Microservicios`
  },
  spring: {
    code: `<span class="tok-com">// Spring Boot 3: Endpoint REST limpio y tipado</span>
<span class="tok-ann">@RestController</span>
<span class="tok-ann">@RequestMapping</span>(<span class="tok-str">"/api/v1/cursos"</span>)
<span class="tok-kw">public class</span> <span class="tok-type">CourseAPI</span> {

  <span class="tok-ann">@GetMapping</span>(<span class="tok-str">"/destacado"</span>)
  <span class="tok-kw">public</span> <span class="tok-type">ResponseEntity</span>&lt;<span class="tok-type">Map</span>&lt;<span class="tok-type">String</span>, <span class="tok-type">Object</span>&gt;&gt; featured() {
    <span class="tok-kw">return</span> <span class="tok-type">ResponseEntity</span>.ok(<span class="tok-type">Map</span>.of(
      <span class="tok-str">"curso"</span>, <span class="tok-str">"Spring Boot 3 Profesional"</span>,
      <span class="tok-str">"rating"</span>, <span class="tok-num">5.0</span>,
      <span class="tok-str">"estado"</span>, <span class="tok-str">"INSCRIPCIONES_ABIERTAS"</span>
    ));
  }
}`,
    output: `> GET /api/v1/cursos/destacado [200 OK - 12ms]\n{\n  "curso": "Spring Boot 3 Profesional",\n  "rating": 5.0,\n  "estado": "INSCRIPCIONES_ABIERTAS"\n}`
  },
  streams: {
    code: `<span class="tok-com">// Streams API: Procesamiento funcional declarativo</span>
<span class="tok-kw">var</span> horas = <span class="tok-type">List</span>.of(<span class="tok-num">24</span>, <span class="tok-num">18</span>, <span class="tok-num">36</span>, <span class="tok-num">16</span>, <span class="tok-num">40</span>, <span class="tok-num">20</span>);

<span class="tok-kw">int</span> totalAvanzado = horas.stream()
    .filter(h -&gt; h &gt;= <span class="tok-num">20</span>)
    .mapToInt(<span class="tok-type">Integer</span>::intValue)
    .sum();

<span class="tok-type">System</span>.out.println(<span class="tok-str">"Horas de práctica intensiva: "</span> + totalAvanzado + <span class="tok-str">"h"</span>);`,
    output: `> java Analytics.java\n✓ Pipeline ejecutado en 4ms\nHoras de práctica intensiva: 120h`
  }
};

// ==========================================
// Estado y utilidades UI
// ==========================================
let currentSnippet = 'java21';
let isAnnual = false;

const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 3400);
}

// ==========================================
// IDE Interactivo en Hero
// ==========================================
const codeDisplay = document.getElementById('codeDisplay');
const terminalOutput = document.getElementById('terminalOutput');
const ideTabs = document.querySelectorAll('.ide-tab');
const runCodeBtn = document.getElementById('runCodeBtn');

function renderSnippet(key) {
  currentSnippet = key;
  codeDisplay.innerHTML = CODE_SNIPPETS[key].code;
  terminalOutput.innerHTML =
    '<span class="term-muted">Haz clic en "Ejecutar" para compilar y correr el código...</span>';
  ideTabs.forEach((tab) => {
    const active = tab.dataset.snippet === key;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
}

ideTabs.forEach((tab) => {
  tab.addEventListener('click', () => renderSnippet(tab.dataset.snippet));
});

runCodeBtn.addEventListener('click', () => {
  terminalOutput.innerHTML = '<span class="term-muted">Compilando con OpenJDK 21...</span>';
  setTimeout(() => {
    terminalOutput.textContent = CODE_SNIPPETS[currentSnippet].output;
  }, 350);
});

renderSnippet('java21');

// ==========================================
// Render y filtro de cursos
// ==========================================
const coursesGrid = document.getElementById('coursesGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderCourses(filter = 'all') {
  const filtered =
    filter === 'all' ? COURSES : COURSES.filter((course) => course.level === filter);

  coursesGrid.innerHTML = filtered
    .map(
      (course) => `
      <article class="course-card">
        <div>
          <div class="course-top">
            <span class="level-badge level-${course.level}">${course.level}</span>
            <span class="course-rating">★ ${course.rating}</span>
          </div>
          <h3>${course.title}</h3>
          <p class="course-desc">${course.description}</p>
          <div class="course-tags">
            ${course.tags.map((tag) => `<span class="course-tag">${tag}</span>`).join('')}
          </div>
        </div>
        <div>
          <div class="course-meta">
            <span>⏱ ${course.duration}</span>
            <span>📚 ${course.lessons}</span>
          </div>
          <div class="course-actions">
            <button class="btn btn-secondary" data-syllabus="${course.id}">Ver temario</button>
            <button class="btn btn-primary" data-open-enroll="${course.title}">Inscribirme</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderCourses(btn.dataset.filter);
  });
});

renderCourses();

// ==========================================
// Toggle de facturación Mensual / Anual
// ==========================================
const billingSwitch = document.getElementById('billingSwitch');
const monthlyLabel = document.getElementById('monthlyLabel');
const annualLabel = document.getElementById('annualLabel');
const priceAmounts = document.querySelectorAll('.amount');

billingSwitch.addEventListener('click', () => {
  isAnnual = !isAnnual;
  billingSwitch.setAttribute('aria-checked', String(isAnnual));
  monthlyLabel.classList.toggle('active', !isAnnual);
  annualLabel.classList.toggle('active', isAnnual);

  priceAmounts.forEach((el) => {
    el.textContent = isAnnual ? el.dataset.annual : el.dataset.monthly;
  });
});

// ==========================================
// FAQ Acordeón
// ==========================================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const button = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');

  button.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    faqItems.forEach((other) => {
      other.classList.remove('open');
      other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      other.querySelector('.faq-answer').style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }
  });
});

// ==========================================
// Modales (Temario e Inscripción)
// ==========================================
const syllabusModal = document.getElementById('syllabusModal');
const enrollModal = document.getElementById('enrollModal');
const syllabusLevel = document.getElementById('syllabusLevel');
const syllabusTitle = document.getElementById('syllabusTitle');
const syllabusDesc = document.getElementById('syllabusDesc');
const syllabusMeta = document.getElementById('syllabusMeta');
const syllabusList = document.getElementById('syllabusList');
const syllabusEnrollBtn = document.getElementById('syllabusEnrollBtn');
const enrollPlanText = document.getElementById('enrollPlanText');

let selectedCourseTitle = 'Prueba Gratuita';

function openModal(modal) {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeAllModals() {
  [syllabusModal, enrollModal].forEach((modal) => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  });
  document.body.style.overflow = '';
}

function openSyllabus(courseId) {
  const course = COURSES.find((c) => c.id === courseId);
  if (!course) return;
  selectedCourseTitle = course.title;
  syllabusLevel.textContent = course.level;
  syllabusTitle.textContent = course.title;
  syllabusDesc.textContent = course.description;
  syllabusMeta.innerHTML = `<span>⏱ ${course.duration}</span><span>📚 ${course.lessons}</span><span>★ ${course.rating} valoración</span>`;
  syllabusList.innerHTML = course.syllabus.map((item) => `<li>${item}</li>`).join('');
  openModal(syllabusModal);
}

function openEnroll(planName) {
  selectedCourseTitle = planName;
  enrollPlanText.textContent = `Selección: ${planName}`;
  openModal(enrollModal);
}

// Delegación global de clicks para botones dinámicos y estáticos
document.addEventListener('click', (event) => {
  const syllabusBtn = event.target.closest('[data-syllabus]');
  if (syllabusBtn) {
    openSyllabus(syllabusBtn.dataset.syllabus);
    return;
  }

  const enrollBtn = event.target.closest('[data-open-enroll]');
  if (enrollBtn) {
    event.preventDefault();
    openEnroll(enrollBtn.dataset.openEnroll);
    return;
  }

  if (
    event.target.matches('[data-close-modal]') ||
    event.target.classList.contains('modal-backdrop')
  ) {
    closeAllModals();
  }
});

syllabusEnrollBtn.addEventListener('click', () => {
  closeAllModals();
  openEnroll(selectedCourseTitle);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeAllModals();
});

// ==========================================
// Formularios (Inscripción y Newsletter)
// ==========================================
const enrollForm = document.getElementById('enrollForm');
enrollForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('enrollName').value.trim();
  const email = document.getElementById('enrollEmail').value.trim();

  if (!name || !email.includes('@')) {
    showToast('Por favor completa tu nombre y un correo válido.');
    return;
  }

  closeAllModals();
  enrollForm.reset();
  showToast(`¡Bienvenido, ${name}! Enviamos tu acceso para "${selectedCourseTitle}".`);
});

const newsletterForm = document.getElementById('newsletterForm');
newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const emailInput = document.getElementById('newsletterEmail');
  const email = emailInput.value.trim();

  if (!email || !email.includes('@')) {
    showToast('Ingresa un correo electrónico válido para recibir la guía.');
    emailInput.focus();
    return;
  }

  emailInput.value = '';
  showToast('¡Listo! Revisa tu bandeja de entrada para descargar el Roadmap de Java 21.');
});

// ==========================================
// Menú móvil y animaciones al hacer scroll
// ==========================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => observer.observe(el));
