// Verified project portfolio data — add screenshot image paths or repo/demo URLs anytime.
const WORK_PROJECTS = [
  {
    id: "tiletalk",
    category: "ai",
    title: "TileTalk (T-I-L-E-T-A-L-K) — Call Scoring, Analytics & Chatbot Platform",
    org: "Webority Technologies • Retail / Tile Brand (like Kajaria)",
    badge: "Work Project • Python + React + LLM",
    outcomePill: "100% Automated SOP Scoring",
    realUsers:
      "Regional sales managers, call-center QA leads, and customer support supervisors reviewing rep performance.",
    problem:
      "A major tile brand (like Kajaria) was generating hundreds of sales and support CRM calls every day, but managers had no way to audit whether reps followed calling SOPs, answered buyer questions properly, or handled objections without manually listening to hours of recordings.",
    approach:
      "Owned the project end-to-end from requirement gathering and documentation through full implementation using LLM coding tools. Defined multiple calling SOPs and scoring parameters, converted raw call transcripts into structured JSON, matched every SOP parameter against the JSON to score each call objectively, and built an analytics dashboard plus an interactive dashboard chatbot. Configured OpenAI alongside a Gemini 3.5 Flash and Gemini 3.0 Flash Lite fallback mechanism.",
    flow: ["CRM Call Audio", "Transcript -> JSON", "SOP Parameter Matcher", "OpenAI + Gemini 3.5/3.0", "Score Dashboard + Chatbot"],
    stack: ["Python (Backend)", "React.js (Frontend)", "OpenAI", "Gemini 3.5 Flash", "Gemini 3.0 Flash Lite (Fallback)", "JSON Scoring Engine", "Dashboard Chatbot", "Built with LLM Tools"],
    businessImpact:
      "Replaced slow random manual call sampling with 100% automated call scoring across every SOP parameter—exposing conversion leaks and coaching gaps immediately without adding QA headcount.",
    humanImpact:
      "Sales and QA managers spend time coaching teams with objective call data instead of scrubbing through hours of audio, while reps get fair, transparent feedback.",
    screenshot: "",
    repoUrl: "",
    demoUrl: ""
  },
  {
    id: "healthcare-rcm",
    category: "dotnet",
    title: "US Healthcare Revenue Cycle Management (RCM) Platform",
    org: "Webority Technologies • US Healthcare",
    badge: "Work Project • .NET + Azure AI Foundry",
    outcomePill: "~30% Triage Overhead Cut",
    realUsers:
      "US medical billing specialists, denial management teams, and RCM operations leads.",
    problem:
      "US healthcare billing teams lost revenue and hours every week to fragmented EHR/EMR data, manual claim sorting, and avoidable payer denials that delayed reimbursements.",
    approach:
      "Served as Business & Technical Business Analyst alongside the engineering team—translating clinical and billing workflows into functional specs, EHR/EMR integration requirements, claim validation rules, denial root-cause logic, and priority work-queue routing powered by Azure AI Foundry and Microsoft Semantic Kernel agents, supported with LLM tools throughout discovery and validation.",
    flow: ["EHR / EMR Feeds", ".NET Core APIs", "Azure AI Foundry", "Semantic Kernel Agents", "Priority Claim Queue"],
    stack: [".NET (Backend)", "React.js (Frontend)", "Azure AI Foundry", "Microsoft Semantic Kernel", "REST APIs", "SQL", "Power BI", "Jira", "Supported with LLM Tools"],
    businessImpact:
      "Contributed to ~30% reduction in manual triage overhead and ~20% faster release cycles, cutting wasted billing labor hours and reducing payment delays from preventable rejections.",
    humanImpact:
      "Billing staff catch and fix claim errors before payer submission instead of spending weeks fighting rejections.",
    screenshot: "",
    repoUrl: "",
    demoUrl: ""
  },
  {
    id: "qr-label-studio",
    category: "automation",
    title: "QR Label Studio — Bulk URL-to-QR Automation Platform",
    org: "End-to-End Python Automation",
    badge: "Work Project • Python Automation",
    outcomePill: "Zero Manual Bulk Formatting",
    realUsers:
      "Non-technical packaging, SKU operations, and marketing team members.",
    problem:
      "Packaging and operations staff spent hours manually converting lists of product and marketing URLs into shortened links and branded QR assets one by one, creating repetitive labor costs and slow turnaround on bulk campaigns.",
    approach:
      "Built end-to-end in Python using LLM coding tools to turn business logic directly into reliable automation (no AI agents inside the runtime app itself). Users upload a file of URLs; the system connects to URL-shortening APIs, automatically generates print-ready QR codes in bulk, and packages them for immediate download into the user's system in seconds.",
    flow: ["Upload URL File", "Python Automation Engine", "Short-Link API", "Bulk QR Render", "Instant Local Download"],
    stack: ["Python (End-to-End)", "URL Shortening APIs", "QR Generation Libraries", "Bulk File Processing", "Built with LLM Coding Tools"],
    businessImpact:
      "Replaced repetitive manual human effort with a single-upload automated workflow—saving hours per batch, cutting human copy-paste error to zero, and eliminating designer wait time.",
    humanImpact:
      "Non-technical packaging staff upload one file of URLs and download bulk QR assets independently in seconds.",
    screenshot: "",
    repoUrl: "",
    demoUrl: ""
  },
  {
    id: "survey-illustrator",
    category: "dotnet",
    title: "AI Survey-to-Adobe Illustrator Automation Pipeline",
    org: "Webority Technologies (In Progress)",
    badge: "Work Project • .NET + Craft Card + MS AI",
    outcomePill: "Automated .ai File Generation",
    realUsers:
      "Graphic designers, survey operations coordinators, and end clients awaiting print/design deliverables.",
    problem:
      "Operations and design teams receive complex multi-section survey submissions packed with text fields, URLs, and uploaded images that designers currently copy, resize, and format into Adobe Illustrator files by hand—causing severe bottlenecks and costly layout mistakes.",
    approach:
      "Building an AI-driven automation pipeline using the latest Microsoft AI / agentic framework on a .NET backend and React.js frontend. Parses multi-section survey payloads (text details, URLs, and images), maps every element to exact template coordinates, and programmatically builds ready-to-use Adobe Illustrator files using the open-source Craft Card library, accelerated with LLM coding tools.",
    flow: ["Survey URLs + Images", "Microsoft AI Mapper", ".NET + React.js", "Craft Card Library", "Ready Adobe Illustrator File"],
    stack: [".NET (Backend)", "React.js (Frontend)", "Craft Card (Open-Source Illustrator Library)", "Latest Microsoft AI Framework", "Built with LLM Tools"],
    businessImpact:
      "Targets near-complete elimination of manual designer formatting hours per survey submission—cutting turnaround from slow design queues to automated generation while preventing costly formatting rework.",
    humanImpact:
      "Frees skilled designers from repetitive copy-paste layout work so they can focus on creative quality while clients receive polished deliverables far faster.",
    screenshot: "",
    repoUrl: "",
    demoUrl: ""
  },
  {
    id: "voice-web-chatbot",
    category: "ai",
    title: "Multilingual Real-Time Voice & Web Conversational AI with Custom RAG",
    org: "Webority Technologies",
    badge: "Work Project • Python + Real-Time STT/TTS + RAG",
    outcomePill: "Real-Time Multi-Language RAG",
    realUsers:
      "Multi-language end customers calling or chatting, plus client support admins managing knowledge bases.",
    problem:
      "Support teams faced high inbound query volumes across multiple languages where rigid IVR phone menus frustrated callers and drove up live-agent support costs.",
    approach:
      "Built end-to-end in Python using the OpenAI API, real-time Speech-to-Text (STT), and real-time Text-to-Speech (TTS) across multi-language conversations, paired with a custom Retrieval-Augmented Generation (RAG) engine built from scratch so answers remain grounded in verified client documents. Used LLM tools to iterate on prompts, audit call transcripts, and ship end-to-end.",
    flow: ["Live Voice / Web Chat", "Real-Time STT", "Custom Python RAG", "OpenAI LLM", "Real-Time TTS Response"],
    stack: ["Python (End-to-End)", "OpenAI API", "Real-Time STT & TTS", "Custom RAG (From Scratch)", "Multi-Language Support", "Built with LLM Tools"],
    businessImpact:
      "Delivered natural, real-time multi-language voice and chat resolution grounded in company data—lowering live-agent escalation costs and wait times.",
    humanImpact:
      "Callers get fast, natural answers in their own language instead of fighting rigid phone trees.",
    screenshot: "",
    repoUrl: "",
    demoUrl: ""
  }
];

const PERSONAL_PROJECTS = [
  {
    id: "engo-studio",
    title: "ENGO.STUDIO — AI-Native Operating System & Desktop IDE",
    org: "Personal Learning & R&D • Native Rust + Web",
    badge: "Personal Project • OS + AI Terminal + Cloud",
    outcomePill: "Single .exe FDE OS",
    realUsers:
      "Forward deployed engineers, AI builders, and technical PMs who want terminal, models, cloud, and OS workspace controls unified.",
    problem:
      "Engineers and AI builders lose momentum jumping across separate terminal windows, model API vaults, cloud/GitHub configs, Agile sprint boards, and client license controls.",
    approach:
      "Built end-to-end using LLM coding tools as a unified desktop OS/IDE where the operating system, 4-way Windows ConPTY AI terminal, AI model vault, and cloud controls are wired together so AI agents work effortlessly inside any project: interactive Claude Code PTY CLI, encrypted Rust-memory Universal AI Model Vault (Claude, Gemini, OpenAI, local llama.cpp/vLLM), 6-crate Rust backend (Axum HTTP/WebSocket, WorkspaceSandbox path jailroot, rust-embed single-.exe bundling), Agile/QA telemetry boards, and a Cloudflare Workers + KV remote kill-switch.",
    flow: ["Windows ConPTY 4-Split", "Claude Code PTY CLI", "Encrypted Model Vault", "Rust Axum + Jailroot", "Cloudflare Kill-Switch"],
    stack: ["Rust (Tokio, Axum, ConPTY/portable-pty, rust-embed)", "Node.js (xterm.js, node-pty, WebSockets)", "Cloudflare Workers & KV", "Claude Code PTY", "HTML/CSS/JS", "Built with LLM Tools"],
    businessImpact:
      "Unifies local terminal execution, AI coding agents, sprint/QA tracking, and per-device cloud access governance inside one standalone .exe with strict localhost security.",
    humanImpact:
      "Lets AI and developers collaborate inside one cohesive workspace without juggling five disconnected tools or risking key leaks.",
    screenshot: "",
    repoUrl: "",
    demoUrl: ""
  },
  {
    id: "linkedin-auto-poster",
    title: "Autonomous LinkedIn Growth & Content Engine",
    org: "Personal Learning & R&D • GenAI & CI/CD",
    badge: "Personal Project • Live on GitHub",
    outcomePill: "$0/mo • 99.9% Autonomous",
    realUsers:
      "Founders, consultants, and product/engineering leaders building executive visibility without agencies.",
    problem:
      "Consistent LinkedIn publishing and visual carousels cost $3,000-$5,000/month via agencies or 15+ hours/week manually, while generic AI tools output low-credibility fluff.",
    approach:
      "Built end-to-end using LLM tools as a twice-daily GitHub Actions pipeline that pulls Google and Hacker News trends, avoids repeats via 15-post memory deduplication, drafts practitioner-style posts using Gemini fallback models, self-critiques with a 6-point Reflexion judge, renders 3-slide dark-mode PDF carousels or FLUX visuals, and publishes via LinkedIn REST APIs.",
    flow: ["Google & HN Trends", "15-Post Memory Check", "Gemini Writer + 6-Pt Judge", "PDF Carousel / FLUX", "LinkedIn REST Publish"],
    stack: ["Python 3.11+", "GitHub Actions", "Gemini API", "Pollinations.ai FLUX", "LinkedIn REST APIs", "ReportLab", "Built with LLM Tools"],
    businessImpact:
      "Operates at $0.00/month (100% free-tier stack) and 0 minutes/week of manual review (99.9% autonomous execution)—replacing expensive agency retainers.",
    humanImpact:
      "Keeps LinkedIn active with practitioner-grade posts and carousels without weekly writing burnout.",
    screenshot: "assets/screenshots/linkedin_carousel_preview.png",
    repoUrl: "https://github.com/BA-AkshatJindal/linkedin-auto-poster",
    demoUrl: ""
  },
  {
    id: "naukri-job-agents",
    title: "Naukri / NaukriGulf Auto-Updater & Claude Job-Apply Agents",
    org: "Personal Learning & R&D • Python & Playwright",
    badge: "Personal Project • Playwright + LLM",
    outcomePill: "Automated Domestic + GCC Reach",
    realUsers:
      "Active job seekers targeting domestic and GCC/international roles.",
    problem:
      "Job profiles drop in recruiter rankings when stale, and manually refreshing portals and tailoring cover notes across Indian and GCC boards eats hours every week.",
    approach:
      "Built end-to-end using LLM tools as a suite of Playwright bots (naukri-profile-updater, naukrigulf-profile-updater, job-apply-agent) featuring persistent browser sessions, exponential-backoff retries, self-hosted GitHub Actions runners, Windows Task Scheduler catch-up, desktop alerts, and Claude-assisted job scoring, salary gating, and tailored cover notes with safe human-confirm submit gates.",
    flow: ["GitHub Runner / Scheduler", "Playwright Persistent Auth", "Claude JD Scorer", "Retry + Alert Engine", "Human-Confirm Submit"],
    stack: ["Python", "Playwright", "Claude API", "GitHub Actions Runners", "Windows Task Scheduler", "YAML/JSON", "Built with LLM Tools"],
    businessImpact:
      "Eliminates repetitive daily portal maintenance across Indian and GCC/UAE job boards while keeping outreach targeted and deduplicated.",
    humanImpact:
      "Saves hours of repetitive portal upkeep every week while keeping final submission safe and human-approved.",
    screenshot: "",
    repoUrl: "",
    demoUrl: ""
  }
];

function renderArchitectureVisual(project) {
  if (project.screenshot) {
    return `
      <div class="arch-visual">
        <div class="arch-caption">Verified Output Preview</div>
        <img src="${project.screenshot}" alt="${project.title} preview" loading="lazy" />
      </div>
    `;
  }

  const nodesHtml = project.flow
    .map((step, idx) => {
      const cls = idx === Math.floor(project.flow.length / 2) ? "arch-node arch-node-accent" : "arch-node";
      const arrow = idx < project.flow.length - 1 ? `<span class="arch-arrow">&rarr;</span>` : "";
      return `<span class="${cls}">${step}</span>${arrow}`;
    })
    .join("");

  return `
    <div class="arch-visual">
      <div class="arch-caption">System &amp; Data Flow Architecture</div>
      <div class="arch-flow">${nodesHtml}</div>
    </div>
  `;
}

function renderProjectCard(project) {
  const repoBtn = project.repoUrl
    ? `<a href="${project.repoUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">GitHub Code</a>`
    : `<button class="btn btn-outline btn-sm" type="button" data-open-modal="${project.id}">Architecture &amp; Stack</button>`;

  return `
    <article class="project-card" data-category="${project.category || "personal"}">
      <div class="project-card-header">
        <span class="project-tag">${project.badge}</span>
        <span class="project-outcome-pill">${project.outcomePill}</span>
      </div>
      <h3>${project.title}</h3>
      ${renderArchitectureVisual(project)}
      <div class="project-meta-block">
        <p><strong>Real Users:</strong> ${project.realUsers}</p>
        <p><strong>Problem:</strong> ${project.problem}</p>
        <p><strong>Business Outcome:</strong> ${project.businessImpact}</p>
      </div>
      <div class="chip-wrap">
        ${project.stack.slice(0, 6).map((item) => `<span class="chip">${item}</span>`).join("")}
      </div>
      <div class="project-actions">
        <button class="btn btn-primary btn-sm" type="button" data-open-modal="${project.id}">Read Full Case Study</button>
        ${repoBtn}
      </div>
    </article>
  `;
}

function initPortfolio() {
  const workGrid = document.getElementById("workProjectsGrid");
  const personalGrid = document.getElementById("personalProjectsGrid");
  workGrid.innerHTML = WORK_PROJECTS.map(renderProjectCard).join("");
  personalGrid.innerHTML = PERSONAL_PROJECTS.map(renderProjectCard).join("");

  // Work project filtering
  const filterBtns = document.querySelectorAll("#workFilterBar .filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      workGrid.querySelectorAll(".project-card").forEach((card) => {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.style.display = match ? "flex" : "none";
      });
    });
  });

  const allProjects = [...WORK_PROJECTS, ...PERSONAL_PROJECTS];
  const modal = document.getElementById("projectModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");

  function openProjectModal(id) {
    const p = allProjects.find((item) => item.id === id);
    if (!p) return;

    modalCategory.textContent = `${p.badge} • ${p.outcomePill}`;
    modalTitle.textContent = p.title;
    modalSubtitle.textContent = p.org;

    const linksHtml = `
      <div class="project-actions">
        ${p.repoUrl ? `<a href="${p.repoUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Open GitHub Repo</a>` : `<span class="chip">Code Walkthrough: Available on request</span>`}
        ${p.demoUrl ? `<a href="${p.demoUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">Live Demo</a>` : `<span class="chip">Additional Screenshots: Coming soon</span>`}
      </div>
    `;

    modalBody.innerHTML = `
      ${renderArchitectureVisual(p)}
      <div class="modal-section">
        <h4>Problem Statement</h4>
        <p>${p.problem}</p>
      </div>
      <div class="modal-section">
        <h4>Real Users</h4>
        <p>${p.realUsers}</p>
      </div>
      <div class="modal-section">
        <h4>Approach &amp; What I Built</h4>
        <p>${p.approach}</p>
      </div>
      <div class="modal-section">
        <h4>Business Impact</h4>
        <p>${p.businessImpact}</p>
      </div>
      <div class="modal-section">
        <h4>Human Impact</h4>
        <p>${p.humanImpact}</p>
      </div>
      <div class="modal-section">
        <h4>Verified Tech Stack</h4>
        <div class="chip-wrap" style="margin-top: 8px;">
          ${p.stack.map((tech) => `<span class="chip">${tech}</span>`).join("")}
        </div>
      </div>
      ${linksHtml}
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
    if (btn) {
      openProjectModal(btn.getAttribute("data-open-modal"));
    }
    if (e.target === modal) {
      closeModal();
    }
  });

  closeModalBtn.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Theme toggle (defaults to crisp daylight editorial light mode)
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const savedTheme = localStorage.getItem("aj_theme_v2") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  themeIcon.innerHTML = savedTheme === "dark" ? "&#9788;" : "&#9790;";

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("aj_theme_v2", next);
    themeIcon.innerHTML = next === "dark" ? "&#9788;" : "&#9790;";
  });

  // Mobile nav
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // Copy email
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("akshat.jindal.business@gmail.com");
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => (copyEmailBtn.textContent = "Copy Email"), 2000);
    } catch {
      copyEmailBtn.textContent = "akshat.jindal.business@gmail.com";
    }
  });

  document.getElementById("yearNow").textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", initPortfolio);
