(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. Hero Specimen Snippets & Loom Simulator Data
  // ---------------------------------------------------------------------------
  const SPECIMENS = {
    threads: {
      codeHtml: `<span class="tok-kw">try</span> (<span class="tok-kw">var</span> pool = Executors.<span class="tok-fn">newVirtualThreadPerTaskExecutor</span>()) {
  <span class="tok-type">IntStream</span>.<span class="tok-fn">range</span>(<span class="tok-num">0</span>, <span class="tok-num">10_000</span>).<span class="tok-fn">forEach</span>(id -&gt;
    pool.<span class="tok-fn">submit</span>(() -&gt; {
      <span class="tok-type">Thread</span>.<span class="tok-fn">sleep</span>(<span class="tok-type">Duration</span>.<span class="tok-fn">ofMillis</span>(<span class="tok-num">80</span>));
      <span class="tok-kw">return</span> <span class="tok-str">"OK-"</span> + id;
    })
  );
}`,
      output: `$ java --source 21 VirtualThreads.java
[0.09s] 10,000 tareas despachadas sobre 8 carrier threads
[0.18s] Heap pico: 19.2 MB | Latencia p99: 84 ms
✓ Compilación y ejecución completadas (0 errores)`
    },
    records: {
      codeHtml: `<span class="tok-kw">sealed interface</span> <span class="tok-type">Pago</span> <span class="tok-kw">permits</span> <span class="tok-type">Tarjeta</span>, <span class="tok-type">Transferencia</span> {}
<span class="tok-kw">record</span> <span class="tok-type">Tarjeta</span>(<span class="tok-type">String</span> pan, <span class="tok-kw">double</span> monto) <span class="tok-kw">implements</span> <span class="tok-type">Pago</span> {}
<span class="tok-kw">record</span> <span class="tok-type">Transferencia</span>(<span class="tok-type">String</span> iban, <span class="tok-kw">double</span> monto) <span class="tok-kw">implements</span> <span class="tok-type">Pago</span> {}

<span class="tok-type">String</span> <span class="tok-fn">autorizar</span>(<span class="tok-type">Pago</span> p) {
  <span class="tok-kw">return switch</span> (p) {
    <span class="tok-kw">case</span> <span class="tok-type">Tarjeta</span>(<span class="tok-kw">var</span> pan, <span class="tok-kw">var</span> m) <span class="tok-kw">when</span> m &gt; <span class="tok-num">0</span> -&gt; <span class="tok-str">"Auth *"</span> + pan;
    <span class="tok-kw">case</span> <span class="tok-type">Transferencia</span>(<span class="tok-kw">var</span> i, <span class="tok-kw">var</span> m) -&gt; <span class="tok-str">"SEPA "</span> + i;
    <span class="tok-kw">default</span> -&gt; <span class="tok-kw">throw new</span> <span class="tok-type">IllegalArgumentException</span>();
  };
}`,
      output: `$ java --source 21 SealedPago.java
→ Switch exhaustivo verificado en tiempo de compilación
→ Auth *4242 | SEPA ES91...8812
✓ Cero NullPointerException en patrón de dominio`
    },
    hexagonal: {
      codeHtml: `<span class="tok-ann">@Service</span>
<span class="tok-kw">public class</span> <span class="tok-type">CreateOrderHandler</span> {
  <span class="tok-kw">private final</span> <span class="tok-type">OrderRepositoryPort</span> orders;
  <span class="tok-kw">private final</span> <span class="tok-type">EventBusPort</span> events;

  <span class="tok-kw">public</span> <span class="tok-type">OrderId</span> <span class="tok-fn">handle</span>(<span class="tok-type">CreateOrderCmd</span> cmd) {
    <span class="tok-kw">var</span> order = <span class="tok-type">Order</span>.<span class="tok-fn">create</span>(cmd.sku(), cmd.qty());
    orders.<span class="tok-fn">save</span>(order);
    events.<span class="tok-fn">publish</span>(order.<span class="tok-fn">pullDomainEvents</span>());
    <span class="tok-kw">return</span> order.<span class="tok-fn">id</span>();
  }
}`,
      output: `$ ./mvnw test -Dtest=CreateOrderHandlerTest
[INFO] Tests run: 14, Failures: 0, Skipped: 0 (0.31s)
✓ Dominio puro desacoplado de Spring y JPA`
    }
  };

  const LOOM_MODES = {
    platform: {
      threads: '200 hilos SO (pool saturado)',
      ram: '204 MB en stacks nativos',
      latency: '4,120 ms (cola bloqueada)',
      tone: 'warn'
    },
    virtual: {
      threads: '8 carrier threads (no bloqueante)',
      ram: '18.4 MB heap ligero',
      latency: '84 ms p99 constante',
      tone: 'good'
    }
  };

  // ---------------------------------------------------------------------------
  // 2. Java 8 vs Java 21 Code Morph Data
  // ---------------------------------------------------------------------------
  const MORPH_SCENARIOS = {
    dto: {
      filename: 'Factura.java',
      java8: {
        badge: 'Java 8 • 34 líneas',
        codeHtml: `<span class="tok-kw">public final class</span> <span class="tok-type">Factura</span> {
  <span class="tok-kw">private final</span> <span class="tok-type">String</span> numero;
  <span class="tok-kw">private final double</span> total;

  <span class="tok-kw">public</span> <span class="tok-fn">Factura</span>(<span class="tok-type">String</span> numero, <span class="tok-kw">double</span> total) {
    <span class="tok-kw">this</span>.numero = numero;
    <span class="tok-kw">this</span>.total = total;
  }

  <span class="tok-kw">public</span> <span class="tok-type">String</span> <span class="tok-fn">getNumero</span>() { <span class="tok-kw">return</span> numero; }
  <span class="tok-kw">public double</span> <span class="tok-fn">getTotal</span>() { <span class="tok-kw">return</span> total; }

  <span class="tok-ann">@Override</span>
  <span class="tok-kw">public boolean</span> <span class="tok-fn">equals</span>(<span class="tok-type">Object</span> o) { <span class="tok-com">/* 12 líneas más... */</span> }
  <span class="tok-ann">@Override</span>
  <span class="tok-kw">public int</span> <span class="tok-fn">hashCode</span>() { <span class="tok-kw">return</span> Objects.<span class="tok-fn">hash</span>(numero, total); }
}`,
        title: 'El costo oculto del código ceremonial',
        summary: 'En Java 8 necesitabas constructores, getters, equals, hashCode y toString manuales (o dependencias como Lombok) solo para transportar dos campos inmutables.',
        bullets: [
          'Mayor superficie para bugs al añadir nuevos campos',
          'Ruido visual que oculta las reglas de negocio reales',
          'Dependencia frecuente de anotaciones mágicas'
        ],
        deltaLabel: 'IMPACTO EN MANTENIMIENTO',
        deltaValue: '34 líneas de boilerplate repetitivo'
      },
      java21: {
        badge: 'Java 21 LTS • 5 líneas',
        codeHtml: `<span class="tok-kw">public record</span> <span class="tok-type">Factura</span>(<span class="tok-type">String</span> numero, <span class="tok-kw">double</span> total) {
  <span class="tok-kw">public</span> <span class="tok-fn">Factura</span> {
    <span class="tok-kw">if</span> (total &lt;= <span class="tok-num">0</span>) {
      <span class="tok-kw">throw new</span> <span class="tok-type">IllegalArgumentException</span>(<span class="tok-str">"Total inválido"</span>);
    }
  }
}`,
        title: 'Records nativos con invariantes de dominio',
        summary: 'Un Java Record genera automáticamente constructor canónico, accessors, equals, hashCode y toString, permitiéndote validar invariantes en el constructor compacto.',
        bullets: [
          'Inmutabilidad garantizada por la propia JVM',
          'Desestructuración directa en Pattern Matching',
          'Cero dependencias externas para DTOs y Value Objects'
        ],
        deltaLabel: 'REDUCCIÓN DE BOILERPLATE',
        deltaValue: '-85% de líneas manteniendo seguridad de tipos'
      }
    },
    switch: {
      filename: 'EstadoPedido.java',
      java8: {
        badge: 'Java 8 • 19 líneas',
        codeHtml: `<span class="tok-type">String</span> mensaje;
<span class="tok-kw">if</span> (evento <span class="tok-kw">instanceof</span> <span class="tok-type">Pagado</span>) {
  <span class="tok-type">Pagado</span> p = (<span class="tok-type">Pagado</span>) evento;
  mensaje = <span class="tok-str">"Cobrado: "</span> + p.<span class="tok-fn">getMonto</span>();
} <span class="tok-kw">else if</span> (evento <span class="tok-kw">instanceof</span> <span class="tok-type">Fallido</span>) {
  <span class="tok-type">Fallido</span> f = (<span class="tok-type">Fallido</span>) evento;
  mensaje = <span class="tok-str">"Error: "</span> + f.<span class="tok-fn">getMotivo</span>();
} <span class="tok-kw">else</span> {
  <span class="tok-kw">throw new</span> <span class="tok-type">IllegalStateException</span>(<span class="tok-str">"Desconocido"</span>);
}`,
        title: 'Cascadas if-else y casts inseguros',
        summary: 'Sin tipos sellados ni pattern matching, el compilador no podía avisarte si olvidabas cubrir un nuevo evento de dominio.',
        bullets: [
          'Casts manuales propensos a ClassCastException',
          'Errores descubiertos en runtime en lugar de compilación',
          'Difícil de leer cuando crecen los casos de negocio'
        ],
        deltaLabel: 'SEGURIDAD EN COMPILACIÓN',
        deltaValue: 'Sin verificación exhaustiva de variantes'
      },
      java21: {
        badge: 'Java 21 LTS • 5 líneas',
        codeHtml: `<span class="tok-type">String</span> mensaje = <span class="tok-kw">switch</span> (evento) {
  <span class="tok-kw">case</span> <span class="tok-type">Pagado</span>(<span class="tok-kw">var</span> monto) <span class="tok-kw">when</span> monto &gt; <span class="tok-num">0</span> -&gt; <span class="tok-str">"Cobrado: "</span> + monto;
  <span class="tok-kw">case</span> <span class="tok-type">Fallido</span>(<span class="tok-kw">var</span> motivo) -&gt; <span class="tok-str">"Error: "</span> + motivo;
  <span class="tok-kw">case</span> <span class="tok-type">Reembolsado</span> r -&gt; <span class="tok-str">"Devuelto #"</span> + r.<span class="tok-fn">id</span>();
};`,
        title: 'Pattern Matching exhaustivo y expresivo',
        summary: 'Combinando Sealed Interfaces con switch expressions, el compilador exige cubrir todos los subtipos posibles y extrae sus datos sin casts.',
        bullets: [
          'Guard clauses con when directamente en cada rama',
          'Si agregas un nuevo evento, javac te avisa al instante',
          'Expresividad funcional con tipado estricto'
        ],
        deltaLabel: 'SEGURIDAD EN COMPILACIÓN',
        deltaValue: '100% exhaustivo • Cero casts manuales'
      }
    },
    http: {
      filename: 'CatalogoClient.java',
      java8: {
        badge: 'Java 8 • Legacy I/O',
        codeHtml: `<span class="tok-type">URL</span> url = <span class="tok-kw">new</span> <span class="tok-type">URL</span>(<span class="tok-str">"https://api.tienda.dev/items"</span>);
<span class="tok-type">HttpURLConnection</span> con = (<span class="tok-type">HttpURLConnection</span>) url.<span class="tok-fn">openConnection</span>();
con.<span class="tok-fn">setRequestMethod</span>(<span class="tok-str">"GET"</span>);
<span class="tok-kw">try</span> (<span class="tok-kw">var</span> br = <span class="tok-kw">new</span> <span class="tok-type">BufferedReader</span>(
      <span class="tok-kw">new</span> <span class="tok-type">InputStreamReader</span>(con.<span class="tok-fn">getInputStream</span>()))) {
  <span class="tok-com">// Lectura bloqueante reteniendo 1 hilo del SO...</span>
}`,
        title: 'I/O imperativo acoplado a hilos pesados',
        summary: 'HttpURLConnection requería envolver streams manualmente y cada petición bloqueaba un hilo completo del sistema operativo (~1 MB de stack).',
        bullets: [
          'Sin soporte nativo limpio para HTTP/2 ni timeouts claros',
          'Alta contención de hilos bajo tráfico concurrente',
          'Código verboso solo para leer un JSON'
        ],
        deltaLabel: 'ESCALABILIDAD DE HILO',
        deltaValue: '~1 MB de stack por conexión activa'
      },
      java21: {
        badge: 'Java 21 LTS • HttpClient + Loom',
        codeHtml: `<span class="tok-kw">try</span> (<span class="tok-kw">var</span> exec = Executors.<span class="tok-fn">newVirtualThreadPerTaskExecutor</span>()) {
  <span class="tok-kw">var</span> client = HttpClient.<span class="tok-fn">newBuilder</span>().<span class="tok-fn">executor</span>(exec).<span class="tok-fn">build</span>();
  <span class="tok-kw">var</span> req = HttpRequest.<span class="tok-fn">newBuilder</span>(<span class="tok-type">URI</span>.<span class="tok-fn">create</span>(endpoint)).<span class="tok-fn">build</span>();
  <span class="tok-kw">var</span> res = client.<span class="tok-fn">send</span>(req, BodyHandlers.<span class="tok-fn">ofString</span>());
  <span class="tok-kw">return</span> res.<span class="tok-fn">body</span>();
}`,
        title: 'HttpClient nativo sobre Virtual Threads',
        summary: 'Código lineal y fácil de depurar que escala como programación reactiva gracias a que la JVM aparca el hilo virtual mientras espera la red.',
        bullets: [
          'Soporte HTTP/2 nativo incluido en el JDK estándar',
          'Miles de llamadas paralelas sin complejidad WebFlux',
          'Stacktraces claros y debugging tradicional en IntelliJ'
        ],
        deltaLabel: 'ESCALABILIDAD DE HILO',
        deltaValue: 'KB por hilo virtual • Hasta 10x más throughput'
      }
    }
  };

  // ---------------------------------------------------------------------------
  // 3. Courses Dossier Data (Exact module counts match displayed list)
  // ---------------------------------------------------------------------------
  const COURSES = [
    {
      id: 'java-cero',
      num: '01',
      category: 'fundamentos',
      level: 'Principiante',
      duration: '28 horas',
      rating: '4.9',
      title: 'Java 21 LTS desde Cero a POO Profesional',
      desc: 'Construye criterio sólido en tipos, colecciones, genéricos, Streams y programación orientada a objetos sin vicios heredados.',
      price: '$59',
      oldPrice: '$99',
      modules: [
        'Entorno profesional: JDK 21, IntelliJ IDEA y Maven',
        'Tipos, control de flujo y modelado algorítmico',
        'POO aplicada: composición, interfaces y polimorfismo',
        'Records, Sealed Classes y Pattern Matching moderno',
        'Collections, Generics y Stream API sin complejidad',
        'Proyecto CLI bancario con persistencia y tests JUnit 5'
      ]
    },
    {
      id: 'testing-java',
      num: '02',
      category: 'fundamentos',
      level: 'Profesional',
      duration: '16 horas',
      rating: '4.9',
      title: 'Testing Pragmático: JUnit 5, TDD & Testcontainers',
      desc: 'Aprende a escribir pruebas que realmente protegen tus despliegues sin acoplarse a detalles internos de implementación.',
      price: '$49',
      oldPrice: '$85',
      modules: [
        'Pirámide de testing moderna y aserciones AssertJ',
        'TDD guiado sobre reglas de negocio financieras',
        'Dobles de prueba con Mockito sin frágiles mocks excesivos',
        'Pruebas de integración reales con PostgreSQL en Testcontainers',
        'Mutation testing con PITest y pipeline en GitHub Actions'
      ]
    },
    {
      id: 'spring-boot-pro',
      num: '03',
      category: 'backend',
      level: 'Profesional',
      duration: '36 horas',
      rating: '5.0',
      title: 'Spring Boot 3, JPA & APIs REST Seguras',
      desc: 'Domina el estándar empresarial: diseño RESTful, PostgreSQL sin consultas N+1, migraciones Flyway y Spring Security 6 con JWT.',
      price: '$79',
      oldPrice: '$139',
      modules: [
        'IoC, perfiles, configuración tipada y observabilidad Actuator',
        'Diseño RESTful, validación y errores RFC 7807',
        'Spring Data JPA avanzado, índices y migraciones Flyway',
        'Spring Security 6 stateless, JWT y control por roles',
        'Integración completa con MockMvc y Testcontainers',
        'Proyecto final: Backend SaaS multiusuario en Docker'
      ]
    },
    {
      id: 'concurrencia-loom',
      num: '04',
      category: 'backend',
      level: 'Avanzado',
      duration: '18 horas',
      rating: '4.9',
      title: 'Concurrencia Moderna & Virtual Threads (Loom)',
      desc: 'Escala tus servicios a miles de peticiones concurrentes entendiendo el modelo de memoria JVM, CompletableFuture y Project Loom.',
      price: '$69',
      oldPrice: '$115',
      modules: [
        'Java Memory Model, visibilidad, locks y atomics',
        'Pipelines asíncronos limpios con CompletableFuture',
        'Virtual Threads vs Platform Threads en Spring Boot 3',
        'Structured Concurrency y Scoped Values en producción',
        'Benchmarking de latencia y heap con JMH y VisualVM'
      ]
    },
    {
      id: 'arquitectura-hexagonal',
      num: '05',
      category: 'arquitectura',
      level: 'Senior',
      duration: '24 horas',
      rating: '4.9',
      title: 'Arquitectura Hexagonal, DDD y Clean Code',
      desc: 'Desacopla el corazón de tu negocio de frameworks y bases de datos usando Ports & Adapters, Aggregates y reglas ArchUnit.',
      price: '$89',
      oldPrice: '$149',
      modules: [
        'SOLID y cohesión sin caer en sobreingeniería',
        'DDD táctico: Value Objects, Entities y Domain Events',
        'Ports & Adapters implementado sobre Spring Boot 3',
        'Mapeo limpio entre dominio puro y capa JPA',
        'Gobernanza automatizada de arquitectura con ArchUnit'
      ]
    },
    {
      id: 'microservicios-kafka',
      num: '06',
      category: 'arquitectura',
      level: 'Senior',
      duration: '40 horas',
      rating: '4.8',
      title: 'Microservicios Event-Driven con Kafka & K8s',
      desc: 'Diseña sistemas distribuidos tolerantes a fallos con Apache Kafka, patrón Transactional Outbox, OpenTelemetry y Kubernetes.',
      price: '$99',
      oldPrice: '$169',
      modules: [
        'Arquitecturas orientadas a eventos y contratos con Avro',
        'Apache Kafka: particiones, consumer groups e idempotencia',
        'Consistencia eventual con Outbox Pattern y Debezium',
        'Resiliencia con Resilience4j y trazas OpenTelemetry',
        'Contenedores ligeros y despliegue en Kubernetes con Helm'
      ]
    }
  ];

  // ---------------------------------------------------------------------------
  // 4. Roadmap Layers Data
  // ---------------------------------------------------------------------------
  const ROADMAP_STAGES = [
    {
      eyebrow: 'CAPA 01 // SEMANAS 1 – 4',
      title: 'Núcleo Java 21 LTS y POO Limpia',
      summary: 'Establece una base inquebrantable. Entenderás cómo piensa la JVM, cómo diseñar objetos inmutables y cómo probar tu código desde el primer día.',
      skills: [
        'Sintaxis moderna: Records, Sealed Types y var con criterio',
        'Composición sobre herencia e interfaces bien delimitadas',
        'Collections, Generics, Lambdas y Stream API legible',
        'Pruebas unitarias rápidas con JUnit 5 y AssertJ'
      ],
      artifactTitle: 'ARTEFACTO DE SALIDA',
      artifactName: 'Motor CLI de Facturación e Inventario con +85% de cobertura de tests'
    },
    {
      eyebrow: 'CAPA 02 // SEMANAS 5 – 8',
      title: 'Datos Relacionales, HTTP y Concurrencia Loom',
      summary: 'Da el salto hacia la ingeniería backend real: consultas SQL eficientes, manejo de fallos de red y procesamiento paralelo con Virtual Threads.',
      skills: [
        'Modelado PostgreSQL, índices compuestos y transacciones ACID',
        'HttpClient nativo con timeouts, retries y serialización JSON',
        'Virtual Threads y Structured Concurrency sin bloquear el SO',
        'Lectura de flamegraphs y profiling básico de memoria'
      ],
      artifactTitle: 'ARTEFACTO DE SALIDA',
      artifactName: 'Servicio concurrente de reservas con pool HikariCP y benchmark JMH'
    },
    {
      eyebrow: 'CAPA 03 // SEMANAS 9 – 14',
      title: 'Spring Boot 3, Seguridad y Contenedores',
      summary: 'Construye el stack que demandan las empresas tech: APIs REST robustas, autenticación JWT, migraciones seguras y tests con Docker.',
      skills: [
        'Spring Web, validación declarativa y respuestas RFC 7807',
        'Spring Data JPA evitando N+1 queries y migraciones Flyway',
        'Spring Security 6 con JWT, RBAC y buenas prácticas OWASP',
        'Suites de integración automáticas con Testcontainers'
      ],
      artifactTitle: 'ARTEFACTO DE SALIDA',
      artifactName: 'Pasarela de Pagos Idempotente documentada con OpenAPI y Docker Compose'
    },
    {
      eyebrow: 'CAPA 04 // SEMANAS 15 – 20',
      title: 'Arquitectura Hexagonal, Kafka y Cloud',
      summary: 'Prepárate para entrevistas de nivel senior y Tech Lead diseñando microservicios desacoplados, observables y preparados para producción.',
      skills: [
        'Arquitectura Hexagonal + DDD táctico validado con ArchUnit',
        'Apache Kafka, idempotencia de consumidores y patrón Outbox',
        'OpenTelemetry, métricas Prometheus y logs estructurados',
        'Pipelines CI/CD con GitHub Actions y manifiestos Kubernetes'
      ],
      artifactTitle: 'ARTEFACTO DE SALIDA',
      artifactName: 'Plataforma logística de 3 microservicios orientados a eventos'
    }
  ];

  // ---------------------------------------------------------------------------
  // 5. DOM References
  // ---------------------------------------------------------------------------
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  const codeDisplay = document.getElementById('codeDisplay');
  const terminalOutput = document.getElementById('terminalOutput');
  const runCodeBtn = document.getElementById('runCodeBtn');
  const specTabs = document.querySelectorAll('.spec-tab');
  const loomBtns = document.querySelectorAll('.loom-btn');
  const loomStats = document.getElementById('loomStats');

  const scenarioBtns = document.querySelectorAll('.scenario-btn');
  const eraBtns = document.querySelectorAll('.era-btn');
  const morphFilename = document.getElementById('morphFilename');
  const morphBadge = document.getElementById('morphBadge');
  const morphCode = document.getElementById('morphCode');
  const morphNotes = document.getElementById('morphNotes');

  const courseIndexList = document.getElementById('courseIndexList');
  const courseInspector = document.getElementById('courseInspector');
  const filterPills = document.querySelectorAll('.filter-pill');

  const layerCards = document.querySelectorAll('.layer-card');
  const roadmapDetail = document.getElementById('roadmapDetail');

  const courseModal = document.getElementById('courseModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  const leadForm = document.getElementById('leadForm');
  const emailInput = document.getElementById('emailInput');
  const formFeedback = document.getElementById('formFeedback');
  const toast = document.getElementById('toast');

  let activeSpecimen = 'threads';
  let activeScenario = 'dto';
  let activeEra = 'java21';
  let activeFilter = 'all';
  let selectedCourseId = COURSES[0].id;
  let toastTimer = null;

  // ---------------------------------------------------------------------------
  // 6. Utilities
  // ---------------------------------------------------------------------------
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3600);
  }

  // ---------------------------------------------------------------------------
  // 7. Navbar & Mobile Menu
  // ---------------------------------------------------------------------------
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 12);
  }, { passive: true });

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 8. Hero Specimen & Loom Concurrency Simulator
  // ---------------------------------------------------------------------------
  function renderSpecimen(key) {
    const item = SPECIMENS[key];
    if (!item || !codeDisplay || !terminalOutput) return;
    activeSpecimen = key;
    codeDisplay.innerHTML = item.codeHtml;
    terminalOutput.textContent = 'Pulsa "Compilar y ejecutar" para verificar salida en OpenJDK 21.';
  }

  function renderLoomMode(mode) {
    const data = LOOM_MODES[mode];
    if (!data || !loomStats) return;
    loomStats.innerHTML = `
      <div class="loom-stat-box">
        <span class="loom-stat-label">HILOS EN SO</span>
        <span class="loom-stat-val ${data.tone}">${data.threads}</span>
      </div>
      <div class="loom-stat-box">
        <span class="loom-stat-label">MEMORIA STACK</span>
        <span class="loom-stat-val ${data.tone}">${data.ram}</span>
      </div>
      <div class="loom-stat-box">
        <span class="loom-stat-label">LATENCIA P99</span>
        <span class="loom-stat-val ${data.tone}">${data.latency}</span>
      </div>
    `;
  }

  specTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      specTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderSpecimen(tab.dataset.snippet);
    });
  });

  loomBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      loomBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderLoomMode(btn.dataset.mode);
    });
  });

  if (runCodeBtn) {
    runCodeBtn.addEventListener('click', () => {
      const item = SPECIMENS[activeSpecimen];
      if (!item || !terminalOutput) return;
      terminalOutput.textContent = 'Compilando con javac 21.0.5...';
      setTimeout(() => {
        terminalOutput.textContent = item.output;
      }, 260);
    });
  }

  renderSpecimen('threads');
  renderLoomMode('virtual');

  // ---------------------------------------------------------------------------
  // 9. Section 01: Java 8 vs Java 21 Code Morph
  // ---------------------------------------------------------------------------
  function renderMorph() {
    const scenario = MORPH_SCENARIOS[activeScenario];
    if (!scenario) return;
    const view = scenario[activeEra];
    if (!view) return;

    if (morphFilename) morphFilename.textContent = scenario.filename;
    if (morphBadge) morphBadge.textContent = view.badge;
    if (morphCode) morphCode.innerHTML = view.codeHtml;
    if (morphNotes) {
      morphNotes.innerHTML = `
        <div>
          <h3>${view.title}</h3>
          <p>${view.summary}</p>
          <ul class="morph-bullets">
            ${view.bullets.map((b) => `<li>${b}</li>`).join('')}
          </ul>
        </div>
        <div class="morph-delta-box">
          <span>${view.deltaLabel}</span>
          <strong>${view.deltaValue}</strong>
        </div>
      `;
    }
  }

  scenarioBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      scenarioBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeScenario = btn.dataset.scenario;
      renderMorph();
    });
  });

  eraBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      eraBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeEra = btn.dataset.era;
      renderMorph();
    });
  });

  renderMorph();

  // ---------------------------------------------------------------------------
  // 10. Section 02: Master-Detail Course Dossier
  // ---------------------------------------------------------------------------
  function renderCourseInspector(course) {
    if (!course || !courseInspector) return;
    courseInspector.innerHTML = `
      <div class="inspector-top">
        <span class="level-stamp">EXPEDIENTE ${course.num} • ${course.level.toUpperCase()}</span>
        <span class="mono-tag">★ ${course.rating} • ${course.duration}</span>
      </div>
      <h3 class="inspector-title">${course.title}</h3>
      <p class="inspector-desc">${course.desc}</p>
      <div class="mono-tag" style="margin-bottom:8px; color:var(--copper);">TEMARIO (${course.modules.length} MÓDULOS)</div>
      <ul class="inspector-modules">
        ${course.modules.map((m, idx) => `<li><span>0${idx + 1}</span><div>${m}</div></li>`).join('')}
      </ul>
      <div class="inspector-actions">
        <div class="price-block">
          <span class="price-now">${course.price}</span>
          <span class="price-was">${course.oldPrice}</span>
        </div>
        <button type="button" class="btn btn-copper" id="enrollInspectorBtn">
          Reservar plaza en este curso
        </button>
      </div>
    `;

    const enrollBtn = document.getElementById('enrollInspectorBtn');
    if (enrollBtn) {
      enrollBtn.addEventListener('click', () => {
        showToast(`¡Plaza pre-reservada para "${course.title}"!`);
      });
    }
  }

  function renderCourseDossier() {
    if (!courseIndexList) return;
    const filtered = activeFilter === 'all'
      ? COURSES
      : COURSES.filter((c) => c.category === activeFilter);

    if (!filtered.some((c) => c.id === selectedCourseId) && filtered.length > 0) {
      selectedCourseId = filtered[0].id;
    }

    courseIndexList.innerHTML = filtered.map((course) => {
      const isActive = course.id === selectedCourseId;
      return `
        <button
          type="button"
          class="dossier-item ${isActive ? 'active' : ''}"
          role="option"
          aria-selected="${isActive}"
          data-course-id="${course.id}">
          <span class="dossier-num">${course.num}</span>
          <span>
            <span class="dossier-title">${course.title}</span>
            <span class="dossier-sub">${course.level} • ${course.duration} • ${course.modules.length} módulos</span>
          </span>
          <span class="dossier-price-tag">${course.price}</span>
        </button>
      `;
    }).join('');

    const activeCourse = filtered.find((c) => c.id === selectedCourseId) || filtered[0];
    renderCourseInspector(activeCourse);

    courseIndexList.querySelectorAll('.dossier-item').forEach((item) => {
      item.addEventListener('click', () => {
        selectedCourseId = item.dataset.courseId;
        renderCourseDossier();
        if (window.innerWidth <= 1020 && courseInspector) {
          courseInspector.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      activeFilter = pill.dataset.filter;
      renderCourseDossier();
    });
  });

  renderCourseDossier();

  // ---------------------------------------------------------------------------
  // 11. Section 03: Roadmap Blueprint Layers
  // ---------------------------------------------------------------------------
  function renderRoadmapStage(index) {
    const stage = ROADMAP_STAGES[index];
    if (!stage || !roadmapDetail) return;

    roadmapDetail.innerHTML = `
      <div>
        <span class="mono-tag index-copper">${stage.eyebrow}</span>
        <h3 style="font-size:1.5rem; margin:10px 0 10px;">${stage.title}</h3>
        <p style="color:var(--ink-muted); font-size:0.95rem;">${stage.summary}</p>
        <ul class="blueprint-skills">
          ${stage.skills.map((s) => `<li>${s}</li>`).join('')}
        </ul>
      </div>
      <div class="blueprint-artifact">
        <span>${stage.artifactTitle}</span>
        <strong style="font-size:1.06rem;">${stage.artifactName}</strong>
      </div>
    `;
  }

  layerCards.forEach((card) => {
    card.addEventListener('click', () => {
      layerCards.forEach((c) => {
        c.classList.remove('active');
        c.setAttribute('aria-selected', 'false');
      });
      card.classList.add('active');
      card.setAttribute('aria-selected', 'true');
      renderRoadmapStage(Number(card.dataset.stage));
    });
  });

  renderRoadmapStage(0);

  // ---------------------------------------------------------------------------
  // 12. FAQ Accordion & Modal Close
  // ---------------------------------------------------------------------------
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      const answer = btn.nextElementSibling;
      btn.setAttribute('aria-expanded', String(!open));
      if (answer) answer.hidden = open;
    });
  });

  function closeModal() {
    if (!courseModal) return;
    courseModal.hidden = true;
    courseModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (courseModal) {
    courseModal.addEventListener('click', (e) => {
      if (e.target === courseModal) closeModal();
    });
  }

  // ---------------------------------------------------------------------------
  // 13. Lead Dispatch Form
  // ---------------------------------------------------------------------------
  if (leadForm && emailInput && formFeedback) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      formFeedback.classList.remove('error', 'success');

      if (!valid) {
        formFeedback.textContent = 'Introduce un correo electrónico válido.';
        formFeedback.classList.add('error');
        emailInput.focus();
        return;
      }

      formFeedback.textContent = `¡Listo! Despacho enviado a ${email}.`;
      formFeedback.classList.add('success');
      emailInput.value = '';
      showToast('Acceso gratuito enviado a tu correo ☕');
    });
  }
})();
