(() => {
    // 1. Ejemplos interactivos de código en el Hero
    const codeSnippets = {
        ai: {
            latency: "Startup: 42ms · RAG activo",
            code: `@RestController
@RequestMapping("/api/ai")
public class AssistantController {

  private final ChatClient chatClient;

  public AssistantController(ChatClient.Builder builder, VectorStore store) {
    this.chatClient = builder
        .defaultAdvisors(new QuestionAnswerAdvisor(store))
        .build();
  }

  @GetMapping("/ask")
  Flux<String> ask(@RequestParam String prompt) {
    return chatClient.prompt()
        .user(prompt)
        .stream()
        .content();
  }
}`
        },
        loom: {
            latency: "100k Virtual Threads · 38ms",
            code: `public List<OrderSummary> fetchDashboard(List<String> orderIds)
    throws InterruptedException {

  try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {
    var tasks = orderIds.stream()
        .map(id -> scope.fork(() -> orderClient.findById(id)))
        .toList();

    scope.join().throwIfFailed();

    return tasks.stream()
        .map(StructuredTaskScope.Subtask::get)
        .toList();
  }
}`
        },
        native: {
            latency: "GraalVM Native · 18MB RAM",
            code: `@Service
public class PaymentEventHandler {

  @KafkaListener(topics = "payments.completed")
  @RetryableTopic(attempts = "3", backoff = @Backoff(delay = 500))
  public void onPayment(PaymentEvent event) {
    switch (event) {
      case PaymentEvent.Approved(var id, var amount) ->
          ledgerService.record(id, amount);
      case PaymentEvent.Rejected(var id, var reason) ->
          alertService.notifyFailure(id, reason);
    }
  }
}`
        }
    };

    const codeDisplay = document.getElementById("codeDisplay");
    const codeLatency = document.getElementById("codeLatency");
    const codeTabs = document.querySelectorAll(".code-tab");

    function renderSnippet(key) {
        const snippet = codeSnippets[key];
        if (!snippet || !codeDisplay || !codeLatency) return;
        codeDisplay.textContent = snippet.code;
        codeLatency.textContent = snippet.latency;
    }

    codeTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            codeTabs.forEach((t) => {
                t.classList.remove("active");
                t.setAttribute("aria-selected", "false");
            });
            tab.classList.add("active");
            tab.setAttribute("aria-selected", "true");
            renderSnippet(tab.dataset.tab);
        });
    });

    renderSnippet("ai");

    // 2. Menú móvil
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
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

    // 3. Filtro de cursos
    const filterBtns = document.querySelectorAll(".filter-btn");
    const courseCards = document.querySelectorAll(".course-card");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.filter;
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            courseCards.forEach((card) => {
                const match = filter === "all" || card.dataset.category === filter;
                card.classList.toggle("hidden", !match);
            });
        });
    });

    // 4. Modal de temario
    const modal = document.getElementById("courseModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalModules = document.getElementById("modalModules");
    const modalClose = document.getElementById("modalClose");
    const modalEnrollBtn = document.getElementById("modalEnrollBtn");
    const openModalBtns = document.querySelectorAll(".open-modal-btn");

    function closeModal() {
        if (!modal) return;
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
    }

    openModalBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (!modal || !modalTitle || !modalModules) return;
            modalTitle.textContent = btn.dataset.course || "Temario del curso";
            const modules = (btn.dataset.modules || "").split("|").filter(Boolean);
            modalModules.innerHTML = "";
            modules.forEach((mod) => {
                const li = document.createElement("li");
                li.textContent = mod;
                modalModules.appendChild(li);
            });
            modal.classList.add("open");
            modal.setAttribute("aria-hidden", "false");
        });
    });

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalEnrollBtn) modalEnrollBtn.addEventListener("click", closeModal);

    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) closeModal();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
    });

    // 5. Acordeón FAQ
    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach((question) => {
        question.addEventListener("click", () => {
            const item = question.closest(".faq-item");
            const answer = item?.querySelector(".faq-answer");
            if (!item || !answer) return;

            const isOpen = item.classList.toggle("open");
            question.setAttribute("aria-expanded", String(isOpen));
            answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : null;
        });
    });

    // 6. Validación del formulario de registro
    const leadForm = document.getElementById("leadForm");
    const formFeedback = document.getElementById("formFeedback");

    if (leadForm && formFeedback) {
        leadForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("nameInput")?.value.trim() || "";
            const email = document.getElementById("emailInput")?.value.trim() || "";
            const track = document.getElementById("trackSelect")?.value || "Pro Pass";

            if (name.length < 2) {
                formFeedback.textContent = "Por favor, ingresa tu nombre completo.";
                formFeedback.className = "form-feedback err";
                return;
            }

            const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
            if (!emailValid) {
                formFeedback.textContent = "Ingresa un correo electrónico válido.";
                formFeedback.className = "form-feedback err";
                return;
            }

            formFeedback.textContent = `¡Listo, ${name}! Enviamos el temario de ${track} y tu acceso gratuito a ${email}.`;
            formFeedback.className = "form-feedback ok";
            leadForm.reset();
        });
    }
})();
