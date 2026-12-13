const WORK_PROJECTS = [
  {
    id: "tiletalk",
    category: "ai",
    spanClass: "bento-span-2",
    title: "TileTalk — CRM Call Scoring, Analytics & Chatbot",
    org: "Webority Technologies • Major Tile Brand (like Kajaria)",
    badge: "Python + React + OpenAI/Gemini",
    outcomePill: "100% Automated Call Scoring",
    realUsers: "Sales managers, call-center QA leads & support supervisors",
    problem:
      "Hundreds of daily CRM calls went unreviewed; managers had no fast way to verify calling SOPs or objections.",
    approach:
      "Built end-to-end from requirements & SOP design through Python + React.js build using LLM coding tools. Converted call recordings to JSON, matched SOP parameters to score every call, and added an analytics dashboard + chatbot with OpenAI and Gemini 3.5 Flash / 3.0 Flash Lite fallback.",
    flow: ["CRM Audio", "JSON Transcript", "SOP Scorer", "OpenAI + Gemini", "Dashboard + Chatbot"],
    stack: ["Python", "React.js", "OpenAI", "Gemini 3.5 Flash", "Gemini 3.0 Flash Lite", "Built with LLM Tools"],
    businessImpact:
      "Replaced random manual listening with 100% automated SOP call scoring across every sales & support call—without extra QA headcount.",
    humanImpact:
      "Managers spend time coaching reps with objective insights instead of scrubbing raw audio.",
    repoUrl: ""
  },
  {
    id: "healthcare-rcm",
    category: "dotnet",
    spanClass: "",
    title: "US Healthcare RCM Platform",
    org: "Webority Technologies • US Healthcare",
    badge: ".NET + Azure AI Foundry",
    outcomePill: "~30% Triage Cut",
    realUsers: "US medical billing specialists & denial ops teams",
    problem:
      "Fragmented EHR/EMR records and manual claim sorting caused avoidable payer denials and slow reimbursements.",
    approach:
      "Worked as Business & Technical BA alongside engineering to translate clinical/billing workflows into EHR integrations, claim validation rules, and priority queues powered by Azure AI Foundry and Semantic Kernel agents.",
    flow: ["EHR / EMR", ".NET APIs", "Azure AI Foundry", "Semantic Kernel", "Priority Queue"],
    stack: [".NET", "React.js", "Azure AI Foundry", "Semantic Kernel", "SQL", "Power BI", "LLM Tools"],
    businessImpact:
      "Contributed to ~30% less manual triage and ~20% faster release turnaround, accelerating reimbursement cycles.",
    humanImpact:
      "Billing staff fix claim errors before submission instead of chasing rejections for weeks.",
    repoUrl: ""
  },
  {
    id: "qr-label-studio",
    category: "automation",
    spanClass: "",
    title: "QR Label Studio — Bulk URL-to-QR Automation",
    org: "End-to-End Python Automation",
    badge: "Python Automation",
    outcomePill: "Zero Manual Formatting",
    realUsers: "Non-technical packaging, SKU & marketing ops staff",
    problem:
      "Teams wasted hours manually shortening product URLs and generating branded QR codes one by one.",
    approach:
      "Built end-to-end in Python using LLM coding tools (pure deterministic automation—no runtime AI agents). Upload a URL file -> short-link APIs -> bulk print-ready QR generation -> instant local download.",
    flow: ["URL File Upload", "Python Engine", "Short-Link API", "Bulk QR Render", "Instant ZIP/SVG"],
    stack: ["Python", "URL Shortener API", "QR Libraries", "Bulk Export", "Built with LLM Tools"],
    businessImpact:
      "Eliminated hours of repetitive manual work per batch with zero copy-paste errors.",
    humanImpact:
      "Ops staff complete bulk QR packaging jobs independently in seconds.",
    repoUrl: ""
  },
  {
    id: "survey-illustrator",
    category: "dotnet",
    spanClass: "",
    title: "AI Survey-to-Adobe Illustrator Pipeline",
    org: "Webority Technologies (In Progress)",
    badge: ".NET + Craft Card + MS AI",
    outcomePill: "Automated .ai Output",
    realUsers: "Graphic designers, survey coordinators & end clients",
    problem:
      "Designers manually copied text, URLs, and uploaded images from multi-section surveys into Adobe Illustrator files.",
    approach:
      "Building an automated pipeline on .NET + React.js using the latest Microsoft AI framework and the open-source Craft Card library to map survey payloads and images directly into ready Adobe Illustrator files.",
    flow: ["Survey + Images", "MS AI Mapper", ".NET + React.js", "Craft Card", "Ready .ai File"],
    stack: [".NET", "React.js", "Craft Card Library", "Microsoft AI Framework", "Built with LLM Tools"],
    businessImpact:
      "Targets near-complete removal of manual designer formatting hours per survey while preventing layout errors.",
    humanImpact:
      "Frees skilled designers from repetitive copy-paste formatting work.",
    repoUrl: ""
  },
  {
    id: "voice-web-chatbot",
    category: "ai",
    spanClass: "",
    title: "Multilingual Real-Time Voice & Web AI",
    org: "Webority Technologies",
    badge: "Python + STT/TTS + Custom RAG",
    outcomePill: "Real-Time Multi-Language",
    realUsers: "Multi-language callers, web users & support admins",
    problem:
      "Rigid phone IVR menus frustrated multi-language callers and drove up live-agent support costs.",
    approach:
      "Built end-to-end in Python using OpenAI API, real-time Speech-to-Text (STT), real-time Text-to-Speech (TTS), and a custom RAG engine built from scratch so answers stay grounded in verified client docs.",
    flow: ["Live Voice/Chat", "Real-Time STT", "Custom RAG", "OpenAI LLM", "Real-Time TTS"],
    stack: ["Python", "OpenAI API", "Real-Time STT & TTS", "Custom RAG", "Built with LLM Tools"],
    businessImpact:
      "Automated first-line multi-language resolution across voice and chat, reducing live-agent escalation costs.",
    humanImpact:
      "Callers get fast, natural answers in their own language.",
    repoUrl: ""
  }
];

const PERSONAL_PROJECTS = [
  {
    id: "engo-studio",
    wide: true,
    title: "ENGO.STUDIO — AI-Native Operating System & Desktop IDE",
    org: "Personal R&D • Native Rust + Web",
    badge: "OS + AI Terminal + Model Vault + Cloud",
    outcomePill: "Single .exe FDE OS",
    realUsers: "Forward deployed engineers, AI builders & technical PMs",
    problem:
      "Engineers lose momentum switching across separate terminals, model vaults, cloud configs, Agile boards, and client license controls.",
    approach:
      "Built end-to-end using LLM coding tools: wired a 4-way Windows ConPTY AI terminal, interactive Claude Code PTY CLI, encrypted Rust-memory Universal AI Model Vault (Claude, Gemini, OpenAI, local llama.cpp/vLLM), 6-crate Rust backend (Axum, WorkspaceSandbox, rust-embed), Agile/QA telemetry hub, and Cloudflare Workers + KV remote kill-switch inside one standalone .exe.",
    stack: ["Rust (Tokio, Axum, ConPTY)", "Node.js (xterm.js, node-pty)", "Claude Code PTY", "Cloudflare Workers & KV", "Built with LLM Tools"],
    businessImpact:
      "Unifies local execution, AI coding agents, token telemetry, and remote per-device access governance in one zero-install desktop binary.",
    humanImpact:
      "Lets AI and builders collaborate effortlessly inside one unified workspace.",
    gallery: [
      { label: "ConPTY & Linked Terminal", src: "assets/screenshots/engo_terminal.png" },
      { label: "Telemetry & Model Vault", src: "assets/screenshots/engo_telemetry.png" }
    ],
    repoUrl: ""
  },
  {
    id: "linkedin-auto-poster",
    wide: false,
    title: "Autonomous LinkedIn Growth & Content Engine",
    org: "Personal R&D • GenAI & CI/CD",
    badge: "Python + GitHub Actions + Gemini",
    outcomePill: "$0/mo • 99.9% Autonomous",
    realUsers: "Founders, consultants & product/engineering leaders",
    problem:
      "Consistent LinkedIn posts and carousels cost $3k–$5k/mo via agencies or 15+ hrs/week manually.",
    approach:
      "Built end-to-end using LLM tools: twice-daily GitHub Actions workflow pulling Google/HN trends, 15-post deduplication, Gemini multi-model writer, 6-point Reflexion judge, 3-slide PDF carousels / FLUX images, and LinkedIn REST publishing.",
    stack: ["Python 3.11+", "GitHub Actions", "Gemini API", "Pollinations FLUX", "LinkedIn REST APIs", "Built with LLM Tools"],
    businessImpact:
      "Runs at $0.00/mo and 0 min/week manual review, replacing agency retainers.",
    humanImpact:
      "Maintains practitioner-grade executive visibility without writing burnout.",
    gallery: [
      { label: "3-Slide PDF Carousel", src: "assets/screenshots/linkedin_carousel_preview.png" },
      { label: "FLUX Studio Visual", src: "assets/screenshots/linkedin_flux_preview.png" }
    ],
    repoUrl: "https://github.com/BA-AkshatJindal/linkedin-auto-poster"
  },
  {
    id: "naukri-job-agents",
    wide: false,
    title: "Naukri / NaukriGulf & Claude Job-Apply Agents",
    org: "Personal R&D • Python & Playwright",
    badge: "Playwright + Claude + Runners",
    outcomePill: "Domestic + GCC Reach",
    realUsers: "Active job seekers targeting Indian & GCC/global roles",
    problem:
      "Profiles drop in recruiter search when stale, and manual daily portal updates + cover notes waste hours.",
    approach:
      "Built end-to-end using LLM tools: Playwright bots with persistent sessions, exponential-backoff retries, self-hosted GitHub Actions runners, Windows Task Scheduler catch-up, and Claude job scoring + tailored cover notes with human-confirm submit gates.",
    stack: ["Python", "Playwright", "Claude API", "GitHub Actions Runners", "Windows Task Scheduler", "Built with LLM Tools"],
    businessImpact:
      "Automates daily recruiter visibility refreshes across Indian and GCC/UAE portals.",
    humanImpact:
      "Saves hours weekly while keeping final application submissions safe and human-approved.",
    gallery: [],
    repoUrl: ""
  }
];

const HAT_CONTENT = {
  business: {
    headline: "Start with P&L, user friction, and measurable ROI.",
    html: `
      <div class="hat-visual-box">
        <div class="bar-chart">
          <div class="bar-row">
            <div class="bar-label-row"><span>Manual Triage Overhead Cut (RCM)</span><strong>~30%</strong></div>
            <div class="bar-track"><div class="bar-fill" style="width: 78%"></div></div>
          </div>
          <div class="bar-row">
            <div class="bar-label-row"><span>Release Cycle Acceleration</span><strong>~20%</strong></div>
            <div class="bar-track"><div class="bar-fill" style="width: 65%"></div></div>
          </div>
          <div class="bar-row">
            <div class="bar-label-row"><span>Automated Call SOP Audit Coverage</span><strong>100%</strong></div>
            <div class="bar-track"><div class="bar-fill" style="width: 100%"></div></div>
          </div>
        </div>
      </div>
      <p class="concise-line"><strong>Degrees:</strong> DBA (Pursuing) &middot; MBA IT-AI &middot; B.Com (Hons) &middot; BBA Marketing</p>
    `
  },
  product: {
    headline: "Translate stakeholder chaos into crisp SOPs, JSON contracts & UAT.",
    html: `
      <div class="hat-visual-box">
        <pre class="code-snippet">{
  "project": "TileTalk_SOP_Evaluator",
  "real_users": ["Sales_Managers", "QA_Leads"],
  "sop_checks": ["greeting", "tile_spec", "objection_close"],
  "fallback_chain": ["OpenAI", "Gemini-3.5-Flash", "3.0-Lite"],
  "business_outcome": "100% call coverage, 0 extra QA hires"
}</pre>
      </div>
      <p class="concise-line"><strong>Artifacts:</strong> BRD / PRD / FRD &middot; BPMN Flows &middot; API Contracts &middot; UAT Playbooks</p>
    `
  },
  engineering: {
    headline: "Build, test with Playwright, and ship end-to-end with LLMs.",
    html: `
      <div class="hat-visual-box">
        <pre class="code-snippet">$ engo-studio --mode fde-delivery
[ok] Python / .NET / React.js / Rust services compiled
[ok] Real-time STT/TTS + Custom RAG verified
[ok] Playwright E2E + QR decode checks: 100% PASS
[ok] Client UAT &amp; production rollout complete</pre>
      </div>
      <p class="concise-line"><strong>Stack:</strong> Python &middot; .NET &middot; React.js &middot; Rust &middot; Azure AI Foundry &middot; Playwright</p>
    `
  }
};

function renderStageDemo(projectId) {
  const p = WORK_PROJECTS.find((item) => item.id === projectId) || WORK_PROJECTS[0];
  let screenHtml = "";

  if (p.id === "tiletalk") {
    screenHtml = `
      <div class="demo-screen">
        <div class="demo-chrome">
          <div class="chrome-dots"><span></span><span></span><span></span></div>
          <span>TileTalk Live SOP Analyzer</span>
          <span>Gemini 3.5 Fallback Ready</span>
        </div>
        <div class="demo-pills" id="tiletalkCalls">
          <button class="demo-pill active" type="button" data-call="104">Call #104 (Kajaria Dealer)</button>
          <button class="demo-pill" type="button" data-call="118">Call #118 (Price Objection)</button>
        </div>
        <div class="wave-bars" aria-hidden="true">
          ${Array.from({ length: 18 }, (_, i) => `<span style="--i:${i}"></span>`).join("")}
        </div>
        <div class="score-row" id="tiletalkMetrics">
          <div class="score-tile"><strong>92 / 100</strong><span>SOP Match Score</span></div>
          <div class="score-tile"><strong>6 / 6</strong><span>Parameters Passed</span></div>
          <div class="score-tile"><strong>Positive</strong><span>Buyer Intent</span></div>
        </div>
        <pre class="code-snippet" id="tiletalkJson">{"sop_greeting": true, "sku_recommended": "Vitrified 600x1200", "next_step": "Dealer callback scheduled"}</pre>
      </div>
    `;
  } else if (p.id === "healthcare-rcm") {
    screenHtml = `
      <div class="demo-screen">
        <div class="demo-chrome">
          <div class="chrome-dots"><span></span><span></span><span></span></div>
          <span>RCM Claim Triage &bull; .NET + Semantic Kernel</span>
          <span>Azure AI Foundry</span>
        </div>
        <div class="score-row">
          <div class="score-tile"><strong>~30%</strong><span>Triage Effort Cut</span></div>
          <div class="score-tile"><strong>~20%</strong><span>Faster Releases</span></div>
          <div class="score-tile"><strong>Pre-Submit</strong><span>Denial Catch Gate</span></div>
        </div>
        <div class="hat-visual-box" style="background:#131b2b;border-color:#26344d">
          <div class="bar-chart">
            <div class="bar-row"><div class="bar-label-row"><span>EHR/EMR Ingestion (.NET)</span><span>Synced</span></div><div class="bar-track"><div class="bar-fill" style="width:96%"></div></div></div>
            <div class="bar-row"><div class="bar-label-row"><span>Semantic Kernel Rule Check</span><span>Active</span></div><div class="bar-track"><div class="bar-fill" style="width:88%"></div></div></div>
          </div>
        </div>
      </div>
    `;
  } else if (p.id === "qr-label-studio") {
    screenHtml = `
      <div class="demo-screen">
        <div class="demo-chrome">
          <div class="chrome-dots"><span></span><span></span><span></span></div>
          <span>QR Label Studio &bull; Python Bulk Engine</span>
          <span>Zero AI Agents (Pure Automation)</span>
        </div>
        <div class="qr-grid-wrap">
          <svg class="qr-svg-box" viewBox="0 0 21 21" aria-label="Sample QR visual">
            <rect width="21" height="21" fill="#fff"/>
            <path d="M1,1 h7 v7 h-7 z M2,2 v5 h5 v-5 z M3,3 h3 v3 h-3 z M13,1 h7 v7 h-7 z M14,2 v5 h5 v-5 z M15,3 h3 v3 h-3 z M1,13 h7 v7 h-7 z M2,14 v5 h5 v-5 z M3,15 h3 v3 h-3 z M9,2 h2 v2 h-2 z M10,6 h2 v3 h-2 z M9,10 h4 v2 h-4 z M14,11 h3 v2 h-3 z M11,14 h3 v3 h-3 z M16,15 h4 v4 h-4 z" fill="#0f172a"/>
          </svg>
          <div style="flex:1;min-width:200px">
            <div class="demo-pills" id="qrBatchTabs">
              <button class="demo-pill active" type="button" data-batch="500">500 SKU URLs</button>
              <button class="demo-pill" type="button" data-batch="2500">2,500 Packaging URLs</button>
            </div>
            <p id="qrBatchStatus" style="margin-top:10px;font-size:0.84rem;color:#cbd5e1">
              Batch: 500 URLs &rarr; Shortened via API &rarr; 500 print-ready QR files downloaded in 4.2s (0 manual edits).
            </p>
          </div>
        </div>
      </div>
    `;
  } else if (p.id === "survey-illustrator") {
    screenHtml = `
      <div class="demo-screen">
        <div class="demo-chrome">
          <div class="chrome-dots"><span></span><span></span><span></span></div>
          <span>Survey &rarr; Adobe Illustrator (.NET + Craft Card)</span>
          <span>In Progress</span>
        </div>
        <div class="demo-pills" id="surveyToggle">
          <button class="demo-pill active" type="button" data-view="input">1. Raw Survey Payload</button>
          <button class="demo-pill" type="button" data-view="output">2. Craft Card .ai Output</button>
        </div>
        <pre class="code-snippet" id="surveyPreview">{
  "sections": 4,
  "urls": ["https://client.example/spec-sheet"],
  "images": ["hero_product.png", "diagram_02.png"],
  "status": "Parsed by Microsoft AI Framework"
}</pre>
      </div>
    `;
  } else {
    screenHtml = `
      <div class="demo-screen">
        <div class="demo-chrome">
          <div class="chrome-dots"><span></span><span></span><span></span></div>
          <span>Multilingual Voice &amp; Web AI &bull; Python + Custom RAG</span>
          <span>Real-Time STT / TTS</span>
        </div>
        <div class="demo-pills" id="langSwitch">
          <button class="demo-pill active" type="button" data-lang="en">English</button>
          <button class="demo-pill" type="button" data-lang="hi">Hindi / Hinglish</button>
        </div>
        <div class="wave-bars" aria-hidden="true">
          ${Array.from({ length: 16 }, (_, i) => `<span style="--i:${i}"></span>`).join("")}
        </div>
        <pre class="code-snippet" id="langSample">[STT Live]: "Where is my warranty replacement?"
[Custom RAG]: Matched Policy Doc #14 (Verified)
[TTS Audio]: "Your replacement is approved and ships within 48 hours."</pre>
      </div>
    `;
  }

  return `
    <div class="demo-frame">
      ${screenHtml}
      <div class="demo-info">
        <div>
          <span class="mono-tag">${p.badge}</span>
          <h3>${p.title}</h3>
        </div>
        <div class="demo-fact-grid">
          <div class="demo-fact"><strong>Real Users:</strong> ${p.realUsers}</div>
          <div class="demo-fact"><strong>Problem:</strong> ${p.problem}</div>
          <div class="demo-fact"><strong>Business Outcome:</strong> ${p.businessImpact}</div>
        </div>
        <div class="card-footer">
          <button class="btn btn-primary btn-sm" type="button" data-open-modal="${p.id}">Read Full Case Study</button>
        </div>
      </div>
    </div>
  `;
}

function wireDemoInteractions() {
  const tileCalls = document.getElementById("tiletalkCalls");
  if (tileCalls) {
    tileCalls.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-call]");
      if (!btn) return;
      tileCalls.querySelectorAll(".demo-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const is104 = btn.getAttribute("data-call") === "104";
      document.getElementById("tiletalkMetrics").innerHTML = is104
        ? `<div class="score-tile"><strong>92 / 100</strong><span>SOP Match Score</span></div><div class="score-tile"><strong>6 / 6</strong><span>Parameters Passed</span></div><div class="score-tile"><strong>Positive</strong><span>Buyer Intent</span></div>`
        : `<div class="score-tile"><strong style="color:#fbbf24">78 / 100</strong><span>SOP Match Score</span></div><div class="score-tile"><strong>4 / 6</strong><span>Parameters Passed</span></div><div class="score-tile"><strong>Coaching</strong><span>Price Objection Flag</span></div>`;
      document.getElementById("tiletalkJson").textContent = is104
        ? `{"sop_greeting": true, "sku_recommended": "Vitrified 600x1200", "next_step": "Dealer callback scheduled"}`
        : `{"sop_greeting": true, "objection": "competitor_price_gap", "flag": "missed_warranty_pitch"}`;
    });
  }

  const qrTabs = document.getElementById("qrBatchTabs");
  if (qrTabs) {
    qrTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-batch]");
      if (!btn) return;
      qrTabs.querySelectorAll(".demo-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const count = btn.getAttribute("data-batch");
      document.getElementById("qrBatchStatus").innerHTML =
        count === "500"
          ? "Batch: 500 URLs &rarr; Shortened via API &rarr; 500 print-ready QR files downloaded in 4.2s (0 manual edits)."
          : "Batch: 2,500 URLs &rarr; Shortened via API &rarr; 2,500 print-ready QR files packaged in 16.8s (replaces ~6 hrs manual work).";
    });
  }

  const surveyToggle = document.getElementById("surveyToggle");
  if (surveyToggle) {
    surveyToggle.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-view]");
      if (!btn) return;
      surveyToggle.querySelectorAll(".demo-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const isInput = btn.getAttribute("data-view") === "input";
      document.getElementById("surveyPreview").textContent = isInput
        ? `{\n  "sections": 4,\n  "urls": ["https://client.example/spec-sheet"],\n  "images": ["hero_product.png", "diagram_02.png"],\n  "status": "Parsed by Microsoft AI Framework"\n}`
        : `[Craft Card Engine Ready]\n-> Artboard: A4_Client_Spec.ai\n-> Placed 4 text sections + 2 scaled images\n-> Fonts & vector layers aligned: READY FOR PRINT`;
    });
  }

  const langSwitch = document.getElementById("langSwitch");
  if (langSwitch) {
    langSwitch.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lang]");
      if (!btn) return;
      langSwitch.querySelectorAll(".demo-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const isEn = btn.getAttribute("data-lang") === "en";
      document.getElementById("langSample").textContent = isEn
        ? `[STT Live]: "Where is my warranty replacement?"\n[Custom RAG]: Matched Policy Doc #14 (Verified)\n[TTS Audio]: "Your replacement is approved and ships within 48 hours."`
        : `[STT Live]: "Mera warranty replacement kab aayega?"\n[Custom RAG]: Matched Policy Doc #14 (Verified)\n[TTS Audio]: "Aapka replacement approve ho gaya hai, 48 ghante me dispatch hoga."`;
    });
  }
}

function renderBentoCard(p) {
  const flowHtml = p.flow
    .map((node, i) => `<span class="flow-chip ${i === 2 ? "hi" : ""}">${node}</span>`)
    .join("<span>&rarr;</span>");

  return `
    <article class="bento-card ${p.spanClass} reveal" data-category="${p.category}">
      <div class="card-badges">
        <span class="mono-tag">${p.badge}</span>
        <span class="outcome-pill">${p.outcomePill}</span>
      </div>
      <h3>${p.title}</h3>
      <div class="mini-flow">${flowHtml}</div>
      <p class="concise-line"><strong>Users:</strong> ${p.realUsers}</p>
      <p class="concise-line"><strong>Impact:</strong> ${p.businessImpact}</p>
      <div class="chip-wrap">${p.stack.slice(0, 5).map((s) => `<span class="chip">${s}</span>`).join("")}</div>
      <div class="card-footer">
        <button class="btn btn-primary btn-sm" type="button" data-open-modal="${p.id}">Full Case Study</button>
      </div>
    </article>
  `;
}

function renderPersonalCard(p) {
  const hasGallery = p.gallery && p.gallery.length > 0;
  const galleryHtml = hasGallery
    ? `
      <div class="gallery-box" data-gallery="${p.id}">
        <div class="gallery-tabs">
          ${p.gallery
            .map((g, idx) => `<button class="gallery-tab ${idx === 0 ? "active" : ""}" type="button" data-src="${g.src}">${g.label}</button>`)
            .join("")}
        </div>
        <img class="gallery-img" src="${p.gallery[0].src}" alt="${p.title} screenshot" loading="lazy" />
      </div>
    `
    : `
      <div class="demo-screen" style="padding:14px">
        <div class="demo-chrome">
          <span>Playwright + Claude Agent Pipeline</span>
          <span>Active Runner</span>
        </div>
        <pre class="code-snippet">[Runner] Naukri + NaukriGulf Session: VALID
[Claude] Scored 18 roles -> 5 top matches (>88% fit)
[Gate]   Paused for human 1-click submit confirm</pre>
      </div>
    `;

  return `
    <article class="rd-card ${p.wide ? "rd-card-wide" : ""} reveal">
      <div class="card-badges">
        <span class="mono-tag mono-light">${p.badge}</span>
        <span class="outcome-pill">${p.outcomePill}</span>
      </div>
      <h3>${p.title}</h3>
      ${galleryHtml}
      <p class="concise-line"><strong>Real Users:</strong> ${p.realUsers}</p>
      <p class="concise-line"><strong>Outcome:</strong> ${p.businessImpact}</p>
      <div class="chip-wrap">${p.stack.map((s) => `<span class="chip">${s}</span>`).join("")}</div>
      <div class="card-footer">
        <button class="btn btn-primary btn-sm" type="button" data-open-modal="${p.id}">Architecture &amp; Details</button>
        ${p.repoUrl ? `<a href="${p.repoUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">GitHub Repo</a>` : ""}
      </div>
    </article>
  `;
}

function initSite() {
  // 1. Hero 3-Hat Switcher
  const hatStage = document.getElementById("hatStage");
  const hatTabs = document.getElementById("hatTabs");
  function setHat(key) {
    const data = HAT_CONTENT[key];
    hatStage.innerHTML = `<div class="hat-panel"><h3 class="hat-headline">${data.headline}</h3>${data.html}</div>`;
  }
  setHat("business");
  hatTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-hat]");
    if (!btn) return;
    hatTabs.querySelectorAll(".hat-tab").forEach((t) => t.classList.remove("active"));
    btn.classList.add("active");
    setHat(btn.getAttribute("data-hat"));
  });

  // 2. Interactive Live Stage
  const stageNav = document.getElementById("stageNav");
  const stageViewport = document.getElementById("stageViewport");
  stageNav.innerHTML = WORK_PROJECTS.map(
    (p, idx) => `
      <button class="stage-btn ${idx === 0 ? "active" : ""}" type="button" data-stage-id="${p.id}">
        <small>${p.badge}</small>
        <strong>${p.title.split("—")[0].trim()}</strong>
      </button>
    `
  ).join("");
  stageViewport.innerHTML = renderStageDemo(WORK_PROJECTS[0].id);
  wireDemoInteractions();

  stageNav.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-stage-id]");
    if (!btn) return;
    stageNav.querySelectorAll(".stage-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    stageViewport.innerHTML = renderStageDemo(btn.getAttribute("data-stage-id"));
    wireDemoInteractions();
  });

  // 3. Work & Personal Grids
  const workGrid = document.getElementById("workProjectsGrid");
  const personalGrid = document.getElementById("personalProjectsGrid");
  workGrid.innerHTML = WORK_PROJECTS.map(renderBentoCard).join("");
  personalGrid.innerHTML = PERSONAL_PROJECTS.map(renderPersonalCard).join("");

  // Gallery tab switches
  personalGrid.addEventListener("click", (e) => {
    const tab = e.target.closest(".gallery-tab");
    if (!tab) return;
    const box = tab.closest(".gallery-box");
    box.querySelectorAll(".gallery-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    box.querySelector(".gallery-img").src = tab.getAttribute("data-src");
  });

  // Work filters
  const filterBar = document.getElementById("workFilterBar");
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    filterBar.querySelectorAll(".pill-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.getAttribute("data-filter");
    workGrid.querySelectorAll(".bento-card").forEach((card) => {
      card.style.display = f === "all" || card.getAttribute("data-category") === f ? "flex" : "none";
    });
  });

  // 4. Case Study Modal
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
    modalBody.innerHTML = `
      <div class="modal-section"><h4>Problem Statement</h4><p>${p.problem}</p></div>
      <div class="modal-section"><h4>Real Users</h4><p>${p.realUsers}</p></div>
      <div class="modal-section"><h4>Approach &amp; What I Built</h4><p>${p.approach}</p></div>
      <div class="modal-section"><h4>Business Impact</h4><p>${p.businessImpact}</p></div>
      <div class="modal-section"><h4>Human Impact</h4><p>${p.humanImpact}</p></div>
      <div class="modal-section">
        <h4>Verified Tech Stack</h4>
        <div class="chip-wrap" style="margin-top:8px">${p.stack.map((s) => `<span class="chip">${s}</span>`).join("")}</div>
      </div>
      ${p.repoUrl ? `<div><a href="${p.repoUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Open GitHub Repository</a></div>` : ""}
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

  // 5. Scroll Reveal Observer
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // 6. Theme, Mobile Nav, Email Copy
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const saved = localStorage.getItem("aj_theme_v3") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  themeIcon.innerHTML = saved === "dark" ? "&#9788;" : "&#9790;";

  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("aj_theme_v3", next);
    themeIcon.innerHTML = next === "dark" ? "&#9788;" : "&#9790;";
  });

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  mobileMenuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

  const copyBtn = document.getElementById("copyEmailBtn");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("akshat.jindal.business@gmail.com");
      copyBtn.textContent = "Copied!";
      setTimeout(() => (copyBtn.textContent = "Copy Email"), 2000);
    } catch {
      copyBtn.textContent = "akshat.jindal.business@gmail.com";
    }
  });

  document.getElementById("yearNow").textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", initSite);
