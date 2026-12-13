const WORK_PROJECTS = [
  {
    id: "tiletalk",
    category: "ai",
    wide: true,
    title: "TileTalk (T-I-L-E-T-A-L-K) — Call Scoring, Analytics & Chatbot",
    org: "Webority Technologies • Major Tile Brand (like Kajaria)",
    badge: "Python + React + OpenAI/Gemini",
    outcomePill: "100% Automated SOP Scoring",
    realUsers: "Regional sales managers, call-center QA leads & support supervisors",
    problem:
      "Hundreds of daily CRM sales & support calls sat unreviewed; managers had no fast way to audit SOP adherence or objections without listening to hours of audio.",
    approach:
      "Owned end-to-end from requirements and SOP design through Python + React.js delivery using LLM coding tools. Converted call recordings to strict JSON, scored every SOP parameter automatically, and added an analytics dashboard + chatbot powered by OpenAI and Gemini 3.5 Flash / 3.0 Flash Lite fallback.",
    stack: ["Python", "React.js", "OpenAI", "Gemini 3.5 Flash", "Gemini 3.0 Flash Lite", "JSON Scoring", "Built with LLM Tools"],
    businessImpact:
      "Replaced random manual listening with 100% automated SOP scoring across every call—surfacing deal blockers without adding QA headcount.",
    humanImpact:
      "Managers spend time coaching reps with objective data instead of scrubbing through raw audio files."
  },
  {
    id: "healthcare-rcm",
    category: "dotnet",
    wide: false,
    title: "US Healthcare Revenue Cycle Management (RCM)",
    org: "Webority Technologies • US Healthcare",
    badge: ".NET + React + Azure AI Foundry",
    outcomePill: "~30% Triage Cut",
    realUsers: "US medical billing specialists & denial ops teams",
    problem:
      "Fragmented EHR/EMR records and manual claim sorting caused avoidable payer denials and delayed reimbursements.",
    approach:
      "Served as Business & Technical BA alongside engineering—translating clinical/billing flows into EHR integrations, claim validation rules, and priority queues powered by Azure AI Foundry and Semantic Kernel agents.",
    stack: [".NET", "React.js", "Azure AI Foundry", "Semantic Kernel", "SQL", "Power BI", "LLM Tools"],
    businessImpact:
      "Contributed to ~30% less manual triage and ~20% faster releases, accelerating claim reimbursement cycles.",
    humanImpact:
      "Billing staff fix claim errors before submission instead of chasing rejections for weeks."
  },
  {
    id: "qr-label-studio",
    category: "automation",
    wide: false,
    title: "QR Label Studio — Bulk URL-to-QR Automation",
    org: "End-to-End Python Automation",
    badge: "Python Automation",
    outcomePill: "Zero Manual Formatting",
    realUsers: "Non-technical packaging, SKU & marketing ops staff",
    problem:
      "Staff spent hours manually shortening product URLs and creating branded QR codes one by one.",
    approach:
      "Built end-to-end in Python using LLM coding tools (pure deterministic automation—no runtime AI agents). Upload a URL file -> URL shortening APIs -> bulk QR code generation -> instant local download.",
    stack: ["Python", "URL Shortener API", "QR Libraries", "Bulk Export", "Built with LLM Tools"],
    businessImpact:
      "Replaced repetitive manual effort with one-upload automation—saving hours per batch with zero copy-paste errors.",
    humanImpact:
      "Ops staff finish bulk QR packaging jobs independently in seconds."
  },
  {
    id: "survey-illustrator",
    category: "dotnet",
    wide: false,
    title: "AI Survey-to-Adobe Illustrator Pipeline",
    org: "Webority Technologies (In Progress)",
    badge: ".NET + Craft Card + MS AI",
    outcomePill: "Automated .ai Output",
    realUsers: "Graphic designers, survey coordinators & end clients",
    problem:
      "Designers manually copied text, URLs, and uploaded images from multi-section surveys into Adobe Illustrator files by hand.",
    approach:
      "Building an automated pipeline on .NET + React.js using the latest Microsoft AI framework and the open-source Craft Card library to map survey payloads and images directly into ready Adobe Illustrator files.",
    stack: [".NET", "React.js", "Craft Card Library", "Microsoft AI Framework", "Built with LLM Tools"],
    businessImpact:
      "Targets near-complete elimination of manual designer layout hours per survey while preventing formatting errors.",
    humanImpact:
      "Frees designers from copy-paste formatting so clients receive deliverables far faster."
  },
  {
    id: "voice-web-chatbot",
    category: "ai",
    wide: false,
    title: "Multilingual Real-Time Voice & Web Chatbot",
    org: "Webority Technologies",
    badge: "Python + STT/TTS + Custom RAG",
    outcomePill: "Real-Time Multi-Language",
    realUsers: "Multi-language end callers, web users & support admins",
    problem:
      "Rigid phone IVR menus frustrated multi-language callers and drove up live-agent support costs.",
    approach:
      "Built end-to-end in Python using OpenAI API, real-time Speech-to-Text (STT), real-time Text-to-Speech (TTS), and a custom RAG engine built from scratch so replies stay grounded in verified client docs.",
    stack: ["Python", "OpenAI API", "Real-Time STT & TTS", "Custom RAG", "Built with LLM Tools"],
    businessImpact:
      "Automated first-line multi-language resolution across voice and chat, lowering live-agent escalation load.",
    humanImpact:
      "Callers get fast, natural answers in their own language instead of rigid phone trees."
  }
];

const PERSONAL_PROJECTS = [
  {
    id: "engo-studio",
    wide: true,
    title: "ENGO.STUDIO — AI-Native Operating System & Desktop IDE",
    org: "Personal R&D • Closed-Source Desktop OS (Walkthrough on Request)",
    badge: "OS + AI Terminal + Model Vault + Cloud",
    outcomePill: "Single .exe FDE OS",
    realUsers: "Forward deployed engineers, AI builders & technical PMs",
    problem:
      "Engineers lose momentum switching across separate terminals, model API vaults, cloud/GitHub configs, Agile boards, and client license controls.",
    approach:
      "Built end-to-end using LLM coding tools: wired a 4-way Windows ConPTY AI terminal, interactive Claude Code PTY CLI, encrypted Rust-memory Universal AI Model Vault (Claude, Gemini, OpenAI, local llama.cpp/vLLM), 6-crate Rust backend (Axum, WorkspaceSandbox, rust-embed), Agile/QA telemetry hub, and Cloudflare Workers + KV remote kill-switch inside one standalone .exe.",
    stack: ["Rust (Tokio, Axum, ConPTY)", "Node.js (xterm.js, node-pty)", "Claude Code PTY", "Cloudflare Workers & KV", "Built with LLM Tools"],
    businessImpact:
      "Unifies local execution, AI coding agents, token telemetry, and remote per-device access governance in one zero-install binary.",
    humanImpact:
      "Lets AI and developers collaborate inside one cohesive workspace without tool-switching friction.",
    gallery: [
      { label: "ConPTY & Linked Terminal", src: "assets/screenshots/engo_terminal.png" },
      { label: "Telemetry & Model Vault", src: "assets/screenshots/engo_telemetry.png" }
    ],
    links: []
  },
  {
    id: "linkedin-auto-poster",
    wide: false,
    title: "Autonomous LinkedIn Growth & Content Engine",
    org: "Personal R&D • Live Open-Source Repo",
    badge: "Python + GitHub Actions + Gemini",
    outcomePill: "$0/mo • 99.9% Autonomous",
    realUsers: "Founders, consultants & product/engineering leaders",
    problem:
      "Consistent LinkedIn posts and visual carousels cost $3k–$5k/mo via agencies or 15+ hrs/week manually.",
    approach:
      "Built end-to-end using LLM tools: twice-daily GitHub Actions pipeline pulling Google & Hacker News trends, 15-post memory deduplication, Gemini multi-model writer, 6-point Reflexion judge, 3-slide PDF carousels or FLUX studio visuals, and LinkedIn REST API publishing.",
    stack: ["Python 3.11+", "GitHub Actions", "Gemini API", "Pollinations FLUX", "LinkedIn REST APIs", "Built with LLM Tools"],
    businessImpact:
      "Runs at $0.00/month and 0 minutes/week of manual review, replacing agency retainers.",
    humanImpact:
      "Keeps LinkedIn consistently active with practitioner posts without writing burnout.",
    gallery: [
      { label: "3-Slide PDF Carousel", src: "assets/screenshots/linkedin_carousel_preview.png" },
      { label: "FLUX Studio Visual", src: "assets/screenshots/linkedin_flux_preview.png" }
    ],
    links: [
      { label: "GitHub Repo", url: "https://github.com/BA-AkshatJindal/linkedin-auto-poster" }
    ]
  },
  {
    id: "naukri-job-agents",
    wide: false,
    title: "Naukri / NaukriGulf Auto-Updater & Job-Apply Bots",
    org: "Personal R&D • Verified GitHub Repos",
    badge: "Playwright + Claude + Runners",
    outcomePill: "India + GCC Automation",
    realUsers: "Active job seekers targeting Indian & GCC/global roles",
    problem:
      "Profiles drop in recruiter rankings when stale, and manually refreshing portals + tailoring cover notes wastes hours daily.",
    approach:
      "Built end-to-end using LLM tools: Playwright bots with persistent browser profiles, exponential-backoff retries, self-hosted GitHub Actions runners, Windows Task Scheduler catch-up, desktop alerts, and Claude job scoring + tailored cover notes with manual confirm gates.",
    stack: ["Python", "Playwright", "Claude API", "GitHub Actions Runners", "Windows Task Scheduler", "Built with LLM Tools"],
    businessImpact:
      "Automates daily recruiter visibility refreshes across Indian and GCC/UAE portals.",
    humanImpact:
      "Saves hours weekly while keeping final submissions targeted and human-approved.",
    gallery: [],
    links: [
      { label: "Naukri Updater Repo", url: "https://github.com/BA-AkshatJindal/naukri-profile-updater" },
      { label: "NaukriGulf Repo", url: "https://github.com/BA-AkshatJindal/naukrigulf-profile-updater" }
    ]
  }
];

function buildInteractiveConsole(p) {
  if (p.id === "tiletalk") {
    return `
      <div class="mini-console">
        <div class="console-bar">
          <span>TileTalk Live SOP Scorer</span>
          <span>Gemini 3.5 Fallback Ready</span>
        </div>
        <div class="console-tabs" id="tiletalkCalls">
          <button class="c-tab active" type="button" data-call="104">Call #104 (Kajaria Dealer)</button>
          <button class="c-tab" type="button" data-call="118">Call #118 (Price Objection)</button>
        </div>
        <div class="wave-strip" aria-hidden="true">
          ${Array.from({ length: 18 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}
        </div>
        <pre class="console-readout" id="tiletalkOut">[SOP Score: 92/100] {"greeting": true, "sku": "Vitrified 600x1200", "intent": "positive"}</pre>
      </div>
    `;
  }
  if (p.id === "healthcare-rcm") {
    return `
      <div class="mini-console">
        <div class="console-bar"><span>.NET + Semantic Kernel Triage</span><span>Azure AI Foundry</span></div>
        <pre class="console-readout">[EHR Sync]   Claims Ingested -> 100% Validated
[AI Agent]   Denial Risk Flagged BEFORE Submission
[Outcome]    ~30% Manual Triage Eliminated</pre>
      </div>
    `;
  }
  if (p.id === "qr-label-studio") {
    return `
      <div class="mini-console">
        <div class="console-bar"><span>Python Bulk Engine (No AI Agents)</span><span>Instant Export</span></div>
        <div class="qr-flex">
          <svg class="qr-mini" viewBox="0 0 21 21" aria-label="QR Code sample">
            <rect width="21" height="21" fill="#fff"/>
            <path d="M1,1 h7 v7 h-7 z M2,2 v5 h5 v-5 z M3,3 h3 v3 h-3 z M13,1 h7 v7 h-7 z M14,2 v5 h5 v-5 z M15,3 h3 v3 h-3 z M1,13 h7 v7 h-7 z M2,14 v5 h5 v-5 z M3,15 h3 v3 h-3 z M9,2 h2 v2 h-2 z M10,6 h2 v3 h-2 z M9,10 h4 v2 h-4 z M14,11 h3 v2 h-3 z M11,14 h3 v3 h-3 z M16,15 h4 v4 h-4 z" fill="#18181b"/>
          </svg>
          <div>
            <div class="console-tabs" id="qrBatchTabs">
              <button class="c-tab active" type="button" data-batch="500">500 URLs</button>
              <button class="c-tab" type="button" data-batch="2500">2,500 URLs</button>
            </div>
            <pre class="console-readout" id="qrOut" style="margin-top:6px">500 URLs -> Shortened -> 500 QRs saved in 4.2s</pre>
          </div>
        </div>
      </div>
    `;
  }
  if (p.id === "survey-illustrator") {
    return `
      <div class="mini-console">
        <div class="console-bar"><span>.NET + Craft Card + MS AI</span><span>In Progress</span></div>
        <div class="console-tabs" id="surveyToggle">
          <button class="c-tab active" type="button" data-view="in">1. Raw Survey</button>
          <button class="c-tab" type="button" data-view="out">2. Ready .ai File</button>
        </div>
        <pre class="console-readout" id="surveyOut">{"sections": 4, "urls": 2, "images": ["spec.png", "site.png"]}</pre>
      </div>
    `;
  }
  return `
    <div class="mini-console">
      <div class="console-bar"><span>Python STT/TTS + Custom RAG</span><span>Multi-Language</span></div>
      <div class="console-tabs" id="langTabs">
        <button class="c-tab active" type="button" data-lang="en">English</button>
        <button class="c-tab" type="button" data-lang="hi">Hindi / Hinglish</button>
      </div>
      <pre class="console-readout" id="langOut">[STT] "Where is my warranty replacement?"
[RAG] Policy Doc #14 -> Ships in 48 hrs.</pre>
    </div>
  `;
}

function renderWorkCard(p) {
  return `
    <article class="project-card ${p.wide ? "work-wide" : ""} reveal" data-category="${p.category}">
      <div class="card-top-meta">
        <span class="tag-cobalt">${p.badge}</span>
        <span class="tag-outcome">${p.outcomePill}</span>
      </div>
      <h3>${p.title}</h3>
      ${buildInteractiveConsole(p)}
      <p class="fact-line"><strong>Real Users:</strong> ${p.realUsers}</p>
      <p class="fact-line"><strong>Problem:</strong> ${p.problem}</p>
      <p class="fact-line"><strong>Outcome:</strong> ${p.businessImpact}</p>
      <div class="stack-row">${p.stack.map((s) => `<span class="stack-pill">${s}</span>`).join("")}</div>
      <div class="card-actions">
        <button class="btn btn-gold btn-sm" type="button" data-open-modal="${p.id}">FULL CASE STUDY &rarr;</button>
      </div>
    </article>
  `;
}

function renderPersonalCard(p) {
  const hasGallery = p.gallery && p.gallery.length > 0;
  const visualHtml = hasGallery
    ? `
      <div class="gallery-wrap">
        <div class="console-tabs">
          ${p.gallery
            .map((g, i) => `<button class="c-tab ${i === 0 ? "active" : ""}" type="button" data-gallery-src="${g.src}">${g.label}</button>`)
            .join("")}
        </div>
        <img class="gallery-img" src="${p.gallery[0].src}" alt="${p.title} screenshot" loading="lazy" />
      </div>
    `
    : `
      <div class="mini-console">
        <div class="console-bar"><span>Playwright + Claude Agent Pipeline</span><span>Verified Repos</span></div>
        <pre class="console-readout">[Runner] Naukri + NaukriGulf Session: ACTIVE
[Claude] 18 roles scored -> 5 top matches (&gt;88% fit)
[Safety] Paused for 1-click human submit</pre>
      </div>
    `;

  const repoButtons = (p.links || [])
    .map((l) => `<a href="${l.url}" target="_blank" rel="noopener" class="btn btn-ivory btn-sm">${l.label} &nearr;</a>`)
    .join("");

  return `
    <article class="rd-card ${p.wide ? "rd-wide" : ""} reveal">
      <div class="card-top-meta">
        <span class="tag-cobalt">${p.badge}</span>
        <span class="tag-outcome">${p.outcomePill}</span>
      </div>
      <h3>${p.title}</h3>
      ${visualHtml}
      <p class="fact-line"><strong>Real Users:</strong> ${p.realUsers}</p>
      <p class="fact-line"><strong>Outcome:</strong> ${p.businessImpact}</p>
      <div class="stack-row">${p.stack.map((s) => `<span class="stack-pill">${s}</span>`).join("")}</div>
      <div class="card-actions">
        <button class="btn btn-gold btn-sm" type="button" data-open-modal="${p.id}">ARCHITECTURE &amp; DETAILS &rarr;</button>
        ${repoButtons}
      </div>
    </article>
  `;
}

function wireInteractiveConsoles() {
  const tileCalls = document.getElementById("tiletalkCalls");
  if (tileCalls) {
    tileCalls.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-call]");
      if (!btn) return;
      tileCalls.querySelectorAll(".c-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const is104 = btn.getAttribute("data-call") === "104";
      document.getElementById("tiletalkOut").textContent = is104
        ? `[SOP Score: 92/100] {"greeting": true, "sku": "Vitrified 600x1200", "intent": "positive"}`
        : `[SOP Score: 78/100] {"objection": "price_gap", "coach_flag": "missed_warranty_pitch"}`;
    });
  }

  const qrTabs = document.getElementById("qrBatchTabs");
  if (qrTabs) {
    qrTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-batch]");
      if (!btn) return;
      qrTabs.querySelectorAll(".c-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("qrOut").textContent =
        btn.getAttribute("data-batch") === "500"
          ? "500 URLs -> Shortened -> 500 QRs saved in 4.2s"
          : "2,500 URLs -> Shortened -> 2,500 QRs saved in 16.8s";
    });
  }

  const surveyToggle = document.getElementById("surveyToggle");
  if (surveyToggle) {
    surveyToggle.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-view]");
      if (!btn) return;
      surveyToggle.querySelectorAll(".c-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("surveyOut").textContent =
        btn.getAttribute("data-view") === "in"
          ? `{"sections": 4, "urls": 2, "images": ["spec.png", "site.png"]}`
          : `[Craft Card .ai Ready] 4 sections + 2 images aligned on vector artboard`;
    });
  }

  const langTabs = document.getElementById("langTabs");
  if (langTabs) {
    langTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lang]");
      if (!btn) return;
      langTabs.querySelectorAll(".c-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("langOut").textContent =
        btn.getAttribute("data-lang") === "en"
          ? `[STT] "Where is my warranty replacement?"\n[RAG] Policy Doc #14 -> Ships in 48 hrs.`
          : `[STT] "Mera warranty replacement kab aayega?"\n[RAG] Policy Doc #14 -> 48 ghante me dispatch hoga.`;
    });
  }
}

function initSite() {
  const workGrid = document.getElementById("workProjectsGrid");
  const personalGrid = document.getElementById("personalProjectsGrid");
  workGrid.innerHTML = WORK_PROJECTS.map(renderWorkCard).join("");
  personalGrid.innerHTML = PERSONAL_PROJECTS.map(renderPersonalCard).join("");
  wireInteractiveConsoles();

  // Gallery screenshot switcher
  personalGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-gallery-src]");
    if (!btn) return;
    const wrap = btn.closest(".gallery-wrap");
    wrap.querySelectorAll(".c-tab").forEach((t) => t.classList.remove("active"));
    btn.classList.add("active");
    wrap.querySelector(".gallery-img").src = btn.getAttribute("data-gallery-src");
  });

  // Work filters
  const filterBar = document.getElementById("workFilterBar");
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    filterBar.querySelectorAll(".filter-chip").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.getAttribute("data-filter");
    workGrid.querySelectorAll(".project-card").forEach((card) => {
      card.style.display = f === "all" || card.getAttribute("data-category") === f ? "flex" : "none";
    });
  });

  // Modal
  const allProjects = [...WORK_PROJECTS, ...PERSONAL_PROJECTS];
  const modal = document.getElementById("projectModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");

  function openModal(id) {
    const p = allProjects.find((x) => x.id === id);
    if (!p) return;
    modalCategory.textContent = `${p.badge} • ${p.outcomePill}`;
    modalTitle.textContent = p.title;
    modalSubtitle.textContent = p.org;
    const repoLinks = (p.links || [])
      .map((l) => `<a href="${l.url}" target="_blank" rel="noopener" class="btn btn-cobalt btn-sm">${l.label} &nearr;</a>`)
      .join("");
    modalBody.innerHTML = `
      <div class="modal-section"><h4>Problem Statement</h4><p>${p.problem}</p></div>
      <div class="modal-section"><h4>Real Users</h4><p>${p.realUsers}</p></div>
      <div class="modal-section"><h4>Approach &amp; What I Built</h4><p>${p.approach}</p></div>
      <div class="modal-section"><h4>Business Impact</h4><p>${p.businessImpact}</p></div>
      <div class="modal-section"><h4>Human Impact</h4><p>${p.humanImpact}</p></div>
      <div class="modal-section">
        <h4>Verified Tech Stack</h4>
        <div class="stack-row" style="margin-top:8px">${p.stack.map((s) => `<span class="stack-pill">${s}</span>`).join("")}</div>
      </div>
      ${repoLinks ? `<div class="card-actions">${repoLinks}</div>` : ""}
    `;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-modal]");
    if (btn) openModal(btn.getAttribute("data-open-modal"));
    if (e.target === modal) closeModal();
  });
  closeModalBtn.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Scroll Reveal
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const saved = localStorage.getItem("aj_theme_v4") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  themeIcon.innerHTML = saved === "dark" ? "&#9788;" : "&#9790;";

  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("aj_theme_v4", next);
    themeIcon.innerHTML = next === "dark" ? "&#9788;" : "&#9790;";
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  mobileMenuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

  // Copy Email Buttons
  function wireCopy(btnId) {
    const el = document.getElementById(btnId);
    if (!el) return;
    const orig = el.textContent;
    el.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("akshat.jindal.business@gmail.com");
        el.textContent = "COPIED!";
        setTimeout(() => (el.textContent = orig), 2000);
      } catch {
        el.textContent = "akshat.jindal.business@gmail.com";
      }
    });
  }
  wireCopy("copyEmailTop");
  wireCopy("copyEmailBtn");

  document.getElementById("yearNow").textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", initSite);
