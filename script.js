// Editable project data — drop screenshot paths into `screenshot`, and add `repoUrl` / `demoUrl` anytime.
const WORK_PROJECTS = [
  {
    id: "teletalk",
    title: "TeleTalk — CRM Call Recording, Transcription & AI Analytics Dashboard",
    org: "Webority Technologies",
    badge: "Work Project • End-to-End LLM",
    problem:
      "Sales and support managers had hundreds of CRM call recordings piling up with no practical way to check call quality, spot customer objections, or review rep performance without listening to hours of audio by hand.",
    approach:
      "Built TeleTalk end-to-end: connected CRM call audio recordings to an automated transcription pipeline, used OpenAI and LLM models to convert messy transcripts into strict JSON (topics, sentiment, objections, action items, compliance checks), and built a monitoring dashboard on top.",
    stack: ["OpenAI & LLM APIs", "Speech-to-Text", "JSON Schema", "CRM Integrations", "Python", "REST APIs", "Dashboard UI"],
    businessImpact:
      "Replaced slow manual call sampling with 100% automated call coverage so managers spot deal blockers and churn signals immediately without hiring extra QA staff.",
    humanImpact:
      "Team leads spend time coaching reps with clear call insights instead of scrubbing through hours of raw audio.",
    screenshot: "",
    screenshotLabel: "Drop sanitized TeleTalk dashboard screenshot into assets/screenshots/",
    repoUrl: "",
    demoUrl: ""
  },
  {
    id: "healthcare-rcm",
    title: "US Healthcare Revenue Cycle Management (RCM) Platform",
    org: "Webority Technologies",
    badge: "Work Project • Enterprise AI",
    problem:
      "US healthcare billing teams were losing time and money on manual claim sorting, disconnected EHR/EMR data, and avoidable payer denials that delayed cash collection.",
    approach:
      "Led discovery with clinical and billing leads, mapped the path from charge capture to reimbursement, wrote EHR/EMR REST API integration specs, and designed automated claim validation rules, denial root-cause logic, priority work queues, and RAG guideline lookup tools.",
    stack: ["REST APIs", "EHR/EMR Pipelines", "RAG / LLMs", "SQL", "Jira", "Confluence", "Power BI"],
    businessImpact:
      "Helped cut manual triage overhead by ~30% and speed up releases by ~20%, saving billing labor hours and reducing payment delays from preventable rejections.",
    humanImpact:
      "Billing staff catch and fix errors before claims go to payers instead of spending weeks chasing denials.",
    screenshot: "",
    screenshotLabel: "Drop sanitized EHR-to-RCM architecture diagram into assets/screenshots/",
    repoUrl: "",
    demoUrl: ""
  },
  {
    id: "qr-label-studio",
    title: "QR Label Studio — Custom Branding & Bulk Label Generator",
    org: "Full-Stack SaaS • FDE Ownership",
    badge: "Work Project • Full-Stack Build",
    problem:
      "Packaging and SKU operations teams spent hours manually formatting branded QR labels, often breaking scan reliability when adding logos or color gradients, with no role controls.",
    approach:
      "Gathered requirements directly from users, designed a 2-role RBAC permission system, and built the full-stack app: React.js UI (live preview, gradient picker, logo upload, Excel upload), Python QR rendering engine, Rebrandly short links, and bulk export to print-ready SVG and PDF (guiding Claude Code for ~90% of implementation while verifying 100% QR decode accuracy).",
    stack: ["Python (qrcode, Pillow)", "React.js", "Rebrandly API", "REST APIs", "Excel/SVG/PDF", "RBAC", "Claude Code"],
    businessImpact:
      "Kept QR decode accuracy at 100% across bulk branded exports, preventing expensive print reruns and removing hours of designer handoffs per SKU batch.",
    humanImpact:
      "Non-technical packaging staff upload one Excel sheet and export print-ready branded labels in minutes on their own.",
    screenshot: "",
    screenshotLabel: "Drop QR Label Studio UI screenshot into assets/screenshots/",
    repoUrl: "",
    demoUrl: ""
  },
  {
    id: "survey-illustrator",
    title: "AI Survey-to-Adobe Illustrator Automation Pipeline",
    org: "Webority Technologies (In Progress)",
    badge: "Work Project • AI Pipeline",
    problem:
      "Operations and design teams receive multi-section survey submissions packed with text answers, URLs, and uploaded images that currently have to be copied, resized, and placed into Adobe Illustrator files by hand.",
    approach:
      "Building an AI pipeline that ingests multi-section survey payloads (submitted fields, URLs, and images), uses trained/prompted AI mapping to normalize data into exact layout slots, and generates a formatted Adobe Illustrator file ready for output with every detail and image placed accurately.",
    stack: ["AI/LLM Mapping", "Python", "Image & URL Ingestion", "Adobe Illustrator Automation", "JSON Templates"],
    businessImpact:
      "Targets near-complete removal of manual designer layout time per survey submission, slashing turnaround time and preventing copy-paste formatting errors.",
    humanImpact:
      "Frees skilled designers from repetitive copy-paste layout work while clients receive polished deliverables much faster.",
    screenshot: "",
    screenshotLabel: "Drop anonymized survey-to-Illustrator workflow preview into assets/screenshots/",
    repoUrl: "",
    demoUrl: ""
  },
  {
    id: "voice-web-chatbot",
    title: "Multilingual Voice (IVR) & Web Conversational AI Chatbot",
    org: "Webority Technologies",
    badge: "Work Project • Voice + Chat AI",
    problem:
      "Support teams faced high call and chat volume across multiple languages and mixed-language callers, where rigid phone menus caused dropped calls and high live-agent costs.",
    approach:
      "Delivered an AI chatbot platform covering both voice/IVR and web chat with multi-language support and admin controls. Audited real call transcripts and audio logs to diagnose routing failures, tuned LLM prompts, and led tenant setup, API testing, and client admin training.",
    stack: ["LLM / Agentic Workflows", "Voice/IVR & Web Chat", "Prompt Tuning", "REST APIs", "Admin Console", "Call Log Auditing"],
    businessImpact:
      "Automated first-line support across voice and chat for multiple client tenants, lowering live-agent escalation load and onboarding time.",
    humanImpact:
      "Callers get natural answers in their own or mixed language without getting stuck in frustrating phone trees.",
    screenshot: "",
    screenshotLabel: "Drop anonymized voice/chat bot flow screenshot into assets/screenshots/",
    repoUrl: "",
    demoUrl: ""
  }
];

const PERSONAL_PROJECTS = [
  {
    id: "engo-studio",
    title: "ENGO.STUDIO — Forward Deployed Engineering OS & Desktop IDE",
    org: "Personal Learning & R&D • Native Rust + Web",
    badge: "Personal Project • Rust + Web",
    problem:
      "Built for forward deployed engineers, technical PMs, and solo AI builders who lose focus jumping between separate terminals, code editors, Agile/QA boards, and client license controls.",
    approach:
      "Built a standalone Windows desktop IDE from scratch using a 6-crate Rust backend (Axum HTTP/WebSocket server, portable-pty native Windows ConPTY terminal, workspace git/file sandbox, rust-embed asset bundling) connected to a web UI (xterm.js, sprint/PM boards, QA & compliance views), hardware-ID licensing, and a Cloudflare Workers + KV remote kill-switch.",
    stack: ["Rust (Tokio, Axum, ConPTY)", "rust-embed", "Node.js", "xterm.js", "Cloudflare Workers & KV", "HTML/CSS/JS"],
    businessImpact:
      "Packages a complete local IDE, terminal, Agile/QA workspace, and per-device remote access switchboard inside a single standalone .exe with strict localhost CORS security.",
    humanImpact:
      "Gives field engineers and builders one unified, zero-install desktop studio instead of juggling five disconnected tools.",
    screenshot: "",
    screenshotLabel: "Drop ENGO.STUDIO IDE & terminal screenshot into assets/screenshots/",
    repoUrl: "",
    demoUrl: ""
  },
  {
    id: "linkedin-auto-poster",
    title: "Autonomous LinkedIn Growth & Content Engine",
    org: "Personal Learning & R&D • GenAI & CI/CD",
    badge: "Personal Project • Live on GitHub",
    problem:
      "Built for founders, consultants, and product/engineering professionals who otherwise pay $3,000-$5,000/month to agencies or spend 15+ hours/week writing LinkedIn posts and making carousels.",
    approach:
      "Built a twice-daily GitHub Actions pipeline that pulls Google and Hacker News trends, avoids repeats via 15-post memory, writes practitioner-style posts using Gemini fallback models (2.5/2.0/1.5-Flash), checks quality with a 6-point self-review prompt, generates 3-slide dark-mode PDF carousels or FLUX visuals, and publishes via LinkedIn REST APIs.",
    stack: ["Python 3.11+", "GitHub Actions", "Gemini API", "Pollinations.ai FLUX", "LinkedIn REST APIs", "ReportLab"],
    businessImpact:
      "Runs at $0.00/month (100% free-tier stack) and 0 minutes/week manual review (99.9% autonomous execution).",
    humanImpact:
      "Keeps LinkedIn consistently active with practitioner-grade carousels and polls without agency spend or writing burnout.",
    screenshot: "assets/screenshots/linkedin_carousel_preview.png",
    screenshotLabel: "Generated 3-slide PDF carousel output",
    repoUrl: "https://github.com/BA-AkshatJindal/linkedin-auto-poster",
    demoUrl: ""
  },
  {
    id: "naukri-job-agents",
    title: "Naukri / NaukriGulf Auto-Updater & Claude Job-Apply Agents",
    org: "Personal Learning & R&D • Python & Playwright",
    badge: "Personal Project • Playwright + LLM",
    problem:
      "Built for job seekers targeting domestic and GCC/international roles whose profiles drop in recruiter rankings when stale and who spend hours daily refreshing portals and tailoring cover notes.",
    approach:
      "Engineered Playwright bots (naukri-profile-updater, naukrigulf-profile-updater, job-apply-agent) with saved browser profiles, exponential-backoff retries, self-hosted GitHub Actions runners, Windows Task Scheduler catch-up, desktop alerts, and Claude-assisted job scoring, salary filtering, and tailored cover notes with manual confirmation before submit.",
    stack: ["Python", "Playwright", "Claude API", "GitHub Actions Runners", "Windows Task Scheduler", "YAML/JSON"],
    businessImpact:
      "Removes repetitive daily portal maintenance across Indian and GCC/UAE markets while keeping applications relevant and deduplicated.",
    humanImpact:
      "Saves job seekers hours of repetitive clicking every week while keeping final submission safe and human-approved.",
    screenshot: "",
    screenshotLabel: "Drop CLI dry-run & GitHub Actions runner screenshot into assets/screenshots/",
    repoUrl: "",
    demoUrl: ""
  }
];

function renderProjectCard(project) {
  const previewMarkup = project.screenshot
    ? `<img src="${project.screenshot}" alt="${project.title} preview" loading="lazy" />`
    : `<div class="preview-placeholder">[ Screenshot Slot ]<br />${project.screenshotLabel}</div>`;

  const repoBtn = project.repoUrl
    ? `<a href="${project.repoUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">GitHub Code</a>`
    : `<button class="btn btn-outline btn-sm" type="button" data-open-modal="${project.id}">Code / Architecture</button>`;

  return `
    <article class="project-card">
      <div class="project-top">
        <div>
          <span class="project-tag">${project.badge}</span>
        </div>
      </div>
      <h3>${project.title}</h3>
      <div class="project-preview">${previewMarkup}</div>
      <div class="project-summary-block">
        <p><strong>Problem:</strong> ${project.problem}</p>
        <p><strong>Business &amp; Human Impact:</strong> ${project.businessImpact}</p>
      </div>
      <div class="chip-wrap">
        ${project.stack.slice(0, 5).map((item) => `<span class="chip">${item}</span>`).join("")}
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

    modalCategory.textContent = p.badge;
    modalTitle.textContent = p.title;
    modalSubtitle.textContent = p.org;

    const imgHtml = p.screenshot
      ? `<div class="project-preview"><img src="${p.screenshot}" alt="${p.title}" /></div>`
      : `<div class="project-preview"><div class="preview-placeholder">[ Add Screenshot Later ]<br />${p.screenshotLabel}</div></div>`;

    const linksHtml = `
      <div class="project-actions">
        ${p.repoUrl ? `<a href="${p.repoUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Open GitHub Repo</a>` : `<span class="chip">GitHub Link: Ready to attach</span>`}
        ${p.demoUrl ? `<a href="${p.demoUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">Live Demo</a>` : `<span class="chip">Live URL / Walkthrough: Available on request</span>`}
      </div>
    `;

    modalBody.innerHTML = `
      ${imgHtml}
      <div class="modal-section">
        <h4>Problem Statement</h4>
        <p>${p.problem}</p>
      </div>
      <div class="modal-section">
        <h4>What I Built &amp; Approach</h4>
        <p>${p.approach}</p>
      </div>
      <div class="modal-section">
        <h4>Real Business Impact (Monetary &amp; Operational)</h4>
        <p>${p.businessImpact}</p>
      </div>
      <div class="modal-section">
        <h4>Human Impact</h4>
        <p>${p.humanImpact}</p>
      </div>
      <div class="modal-section">
        <h4>Tech Stack</h4>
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

  // Theme toggle
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const savedTheme = localStorage.getItem("aj_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  themeIcon.innerHTML = savedTheme === "dark" ? "&#9788;" : "&#9790;";

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("aj_theme", next);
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
