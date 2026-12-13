const ICONS = {
  github: `<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`,
  arrow: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  zoom: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`,
  external: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`
};

function getTechIcon(tag) {
  const t = tag.toLowerCase();
  const solid = (path, color) =>
    `<svg class="t-ico" style="color:${color}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${path}</svg>`;
  const stroke = (body, color) =>
    `<svg class="t-ico" style="color:${color}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

  if (t.includes("python")) {
    return `<svg class="t-ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="#3776AB" d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8V6h4v.8H6.3S3 6.4 3 11s2.9 4.5 2.9 4.5h1.7v-2.1s-.1-2.9 2.8-2.9h4.8s2.7 0 2.7-2.6V4.7S18.3 2 11.9 2zm-1.6 1.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"/><path fill="#FFD43B" d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8V18h-4v-.8h5.8S21 17.6 21 13s-2.9-4.5-2.9-4.5h-1.7v2.1s.1 2.9-2.8 2.9H8.8s-2.7 0-2.7 2.6v3.2S5.7 22 12.1 22zm1.6-1.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"/></svg>`;
  }
  if (t.includes("react")) {
    return `<svg class="t-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="#0EA5E9"/><g fill="none" stroke="#0EA5E9" stroke-width="1.5"><ellipse cx="12" cy="12" rx="10" ry="4.1"/><ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(120 12 12)"/></g></svg>`;
  }
  if (t.includes(".net") || t.includes("microsoft")) {
    return `<svg class="t-ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4" fill="#512BD4"/><path d="M5.5 16V8h1.6l3.2 5.4V8h1.5v8h-1.6L7 10.6V16H5.5zm8.2 0V8h4.8v1.4h-3.2v1.9h2.9v1.3h-2.9v2h3.3V16h-4.9z" fill="#fff"/></svg>`;
  }
  if (t.includes("rust")) {
    return stroke(`<circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>`, "#ea580c");
  }
  if (t.includes("node")) {
    return solid(`<path d="M12 1.8L3 7v10l9 5.2 9-5.2V7l-9-5.2zm0 2.5l6.8 3.9v7.6L12 19.7l-6.8-3.9V8.2L12 4.3z"/><path d="M9.5 15.2V8.8l5 6.4V8.8" fill="none" stroke="currentColor" stroke-width="1.6"/>`, "#16a34a");
  }
  if (t.includes("openai")) {
    return solid(`<path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07zm-9.02 12.61a4.47 4.47 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .4-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.5 4.5zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06l-4.83 2.79a4.5 4.5 0 0 1-6.14-1.64zm-1.26-10.4a4.47 4.47 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79a4.5 4.5 0 0 1-1.65-6.11zm16.6 3.85-5.83-3.37 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.5 4.5 0 0 1-.68 8.12v-5.7a.79.79 0 0 0-.41-.68zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.4 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.68zM8.31 12.86 6.29 11.7a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08L8.7 5.46a.8.8 0 0 0-.39.68zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5z"/>`, "#10a37f");
  }
  if (t.includes("gemini") || t.includes("flux")) {
    return solid(`<path d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12c-6.1.7-9.8 4.4-10.5 10.5C11.3 16.4 7.6 12.7 1.5 12 7.6 11.3 11.3 7.6 12 1.5z"/>`, "#4f46e5");
  }
  if (t.includes("claude") || t.includes("llm")) {
    return solid(`<path d="M12 2l1.4 6.6L19.5 5l-3.6 5.6L22 12l-6.1 1.4L19.5 19l-6.1-3.6L12 22l-1.4-6.6L4.5 19l3.6-5.6L2 12l6.1-1.4L4.5 5l6.1 3.6z"/>`, "#d97706");
  }
  if (t.includes("azure")) {
    return solid(`<path d="M13.05 3.2L6.6 18.8h4.2l1.4-3.7h4.9l1.2 3.7H22L15.4 3.2h-2.35zm-.2 9.4 1.6-4.5 1.6 4.5h-3.2zM2 18.8h3.7l4.7-11.2L8.7 5.5 2 18.8z"/>`, "#0078d4");
  }
  if (t.includes("cloud")) {
    return solid(`<path d="M19.4 11.1A5.5 5.5 0 0 0 8.8 9.2 4.5 4.5 0 0 0 4.5 18h14.4a3.6 3.6 0 0 0 .5-6.9z"/>`, "#f38020");
  }
  if (t.includes("semantic") || t.includes("rag") || t.includes("json")) {
    return stroke(`<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.5"/><rect x="14" y="14" width="6.5" height="6.5" rx="1.5"/><path d="M10 6.8h5.2v7.2M14 17.2H8.8V10"/>`, "#8b5cf6");
  }
  if (t.includes("sql")) {
    return stroke(`<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>`, "#0284c7");
  }
  if (t.includes("power bi") || t.includes("analytics")) {
    return solid(`<rect x="15" y="3" width="5" height="18" rx="1.2"/><rect x="9.5" y="8" width="5" height="13" rx="1.2" opacity=".82"/><rect x="4" y="13" width="5" height="8" rx="1.2" opacity=".65"/>`, "#e0a100");
  }
  if (t.includes("playwright")) {
    return solid(`<path d="M2 5.5C5.2 3.8 8.8 3.8 11.5 5.5v8.2c-2.7 1.8-6.3 1.8-9.5 0V5.5zm4.5 4.1c1 0 1.8-.5 2-1.1h-4c.2.6 1 1.1 2 1.1zm6-3.1c2.7-1.7 6.3-1.7 9.5 0v8.2c-3.2 1.8-6.8 1.8-9.5 0V6.5zm4.8 4.1c1 0 1.8-.5 2-1.1h-4c.2.6 1 1.1 2 1.1z"/>`, "#2ead33");
  }
  if (t.includes("github")) {
    return solid(`<path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>`, "#2563eb");
  }
  if (t.includes("linkedin")) {
    return solid(`<path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>`, "#0a66c2");
  }
  if (t.includes("stt") || t.includes("tts") || t.includes("voice")) {
    return stroke(`<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>`, "#ec4899");
  }
  if (t.includes("chatbot")) {
    return stroke(`<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>`, "#0284c7");
  }
  if (t.includes("qr")) {
    return stroke(`<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3M20 14v6h-6"/>`, "#0f766e");
  }
  if (t.includes("craft card") || t.includes("illustrator")) {
    return `<svg class="t-ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4" fill="#330000"/><path d="M10.5 14.5H7.9l-.6 2H5.6L8.4 7.5h1.8l2.8 9h-1.8l-.7-2zm-2.2-1.4h1.8l-.9-3.2-.9 3.2zm7.9-4.1c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1zm-.8 3h1.6v4.5h-1.6V12z" fill="#FF9A00"/></svg>`;
  }
  if (t.includes("scheduler")) {
    return stroke(`<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>`, "#0078d4");
  }
  if (t.includes("url")) {
    return stroke(`<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>`, "#2563eb");
  }
  return stroke(`<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>`, "#64748b");
}

const WORK_PROJECTS = [
  {
    id: "tiletalk",
    category: "ai",
    wide: true,
    title: "TileTalk (T-I-L-E-T-A-L-K) — Call Scoring, Analytics & Chatbot",
    org: "Webority Technologies • Major Tile Brand (like Kajaria)",
    badge: "Python + React + OpenAI/Gemini",
    outcomePill: "100% Automated Call Scoring",
    flowLabel: "Call Recording -> JSON -> SOP Scoring -> Dashboard",
    flow: ["CRM Call Audio", "Python Transcript -> JSON", "SOP Parameter Matcher", "OpenAI + Gemini 3.5 / 3.0", "Analytics Dashboard & Chatbot"],
    kpis: [
      { val: "100%", label: "Call Audit Coverage" },
      { val: "0", label: "Extra QA Staff Needed" },
      { val: "3.5 / 3.0", label: "Gemini Fallback Models" }
    ],
    realUsers: "Regional sales managers, call-center QA leads, and customer support supervisors reviewing rep performance",
    problem:
      "A major tile brand (like Kajaria) was getting hundreds of CRM sales and support calls daily, but managers had no way to check if reps followed calling SOPs, answered buyer questions properly, or handled objections without manually listening to hours of audio.",
    steps: [
      "Owned the project end-to-end from gathering requirements and writing SOPs through full coding using LLM tools.",
      "Turned raw call recordings into clean JSON, matched every calling SOP parameter against that JSON, and scored each call objectively.",
      "Built the Python backend, React.js analytics dashboard, and a dashboard chatbot using OpenAI with Gemini 3.5 Flash & 3.0 Flash Lite as fallback."
    ],
    stack: ["Python", "React.js", "OpenAI", "Gemini 3.5 Flash", "Gemini 3.0 Flash Lite", "JSON Scoring", "Built with LLM Tools"],
    businessImpact:
      "Replaced random manual call sampling with 100% automated SOP scoring across every call — helping managers spot sales leaks quickly without hiring extra QA staff.",
    humanImpact:
      "Managers spend their time coaching reps with clear facts instead of listening to long recordings, and reps get fair, data-backed feedback."
  },
  {
    id: "healthcare-rcm",
    category: "dotnet",
    wide: false,
    title: "US Healthcare Revenue Cycle Management (RCM)",
    org: "Webority Technologies • US Healthcare",
    badge: ".NET + React + Azure AI Foundry",
    outcomePill: "~30% Less Manual Triage",
    flowLabel: "EHR Data -> Claim Checks -> Priority Billing Queue",
    flow: ["EHR / EMR Feeds", ".NET Core APIs", "Azure AI Foundry", "Semantic Kernel", "Priority Billing Queue"],
    kpis: [
      { val: "~30%", label: "Manual Triage Cut" },
      { val: "~20%", label: "Faster Releases" },
      { val: "Pre-Submit", label: "Catch Errors Early" }
    ],
    realUsers: "US medical billing specialists, denial management teams, and RCM operations leads",
    problem:
      "US healthcare billing teams were losing time and money every week due to scattered EHR/EMR data, manual claim sorting, and avoidable payer denials that delayed payments.",
    steps: [
      "Worked as Business & Technical BA with engineers to map clinical-to-billing workflows and EHR/EMR API integration requirements.",
      "Designed claim check rules, denial root-cause logic, and priority work queues powered by Azure AI Foundry and Microsoft Semantic Kernel agents.",
      "Ran UAT testing and trained US billing teams using LLM tools across discovery, specs, and prototype checks."
    ],
    stack: [".NET", "React.js", "Azure AI Foundry", "Semantic Kernel", "SQL", "Power BI", "LLM Tools"],
    businessImpact:
      "Helped cut ~30% of manual triage work and speed up software releases by ~20%, letting billing teams catch claim issues before submission.",
    humanImpact:
      "Billing teams fix missing claim info right away instead of chasing rejected claims for weeks."
  },
  {
    id: "qr-label-studio",
    category: "automation",
    wide: false,
    title: "QR Label Studio — Bulk URL-to-QR Automation",
    org: "End-to-End Python Automation",
    badge: "Python Automation",
    outcomePill: "Zero Manual Formatting",
    flowLabel: "Upload URLs -> Shorten -> Bulk QR Download",
    flow: ["Upload URL File", "Python Backend", "Short-Link API", "Bulk QR Render", "Instant Local Download"],
    kpis: [
      { val: "1 Upload", label: "Whole Batch Done" },
      { val: "0", label: "Runtime AI Agents" },
      { val: "100%", label: "Manual Work Replaced" }
    ],
    realUsers: "Non-technical packaging, SKU operations, and marketing team members",
    problem:
      "Packaging and operations staff spent hours manually shortening long lists of product URLs and generating branded QR labels one by one, slowing down bulk campaigns.",
    steps: [
      "Talked directly with packaging and ops staff to remove repetitive manual formatting from daily campaigns.",
      "Built the entire workflow end-to-end in Python using LLM coding tools (pure deterministic code inside the running app — no AI agents at runtime).",
      "Users upload one file of URLs; Python hits the URL-shortening API, builds print-ready QR codes in bulk, and downloads them straight to their computer in seconds."
    ],
    stack: ["Python", "URL Shortener API", "QR Libraries", "Bulk Export", "Built with LLM Tools"],
    businessImpact:
      "Replaced slow manual copy-paste work with a single file upload — saving hours per batch with zero human formatting mistakes.",
    humanImpact:
      "Non-technical staff finish bulk packaging QR jobs on their own in seconds."
  },
  {
    id: "survey-illustrator",
    category: "dotnet",
    wide: false,
    title: "AI Survey-to-Adobe Illustrator Pipeline",
    org: "Webority Technologies (In Progress)",
    badge: ".NET + Craft Card + MS AI",
    outcomePill: "Ready-to-Use .ai Files",
    flowLabel: "Survey Submissions -> AI Mapping -> Ready .ai Output",
    flow: ["Survey URLs & Images", "Microsoft AI Framework", ".NET + React.js", "Craft Card Library", "Ready .ai File"],
    kpis: [
      { val: "Multi-Section", label: "Text + URLs + Images" },
      { val: "Craft Card", label: "Open-Source .ai Tool" },
      { val: ".NET + React", label: "Production Stack" }
    ],
    realUsers: "Graphic designers, survey coordinators, and end clients waiting for design files",
    problem:
      "Designers receive multi-section survey submissions packed with text details, URLs, and uploaded images that they currently copy, resize, and format into Adobe Illustrator files by hand.",
    steps: [
      "Building an AI automation pipeline on a .NET backend and React.js frontend using the latest Microsoft AI framework.",
      "Parses submitted survey text, URLs, and uploaded images across all survey sections and places every detail cleanly onto the layout template.",
      "Generates ready-to-open Adobe Illustrator files automatically via the open-source Craft Card library, built using LLM tools."
    ],
    stack: [".NET", "React.js", "Craft Card Library", "Microsoft AI Framework", "Built with LLM Tools"],
    businessImpact:
      "Aims to eliminate manual designer layout hours per survey and cut wait time from slow manual queues to automated file generation.",
    humanImpact:
      "Frees skilled designers from repetitive copy-paste formatting so clients receive deliverables much faster."
  },
  {
    id: "voice-web-chatbot",
    category: "ai",
    wide: false,
    title: "Multilingual Real-Time Voice & Web Chatbot",
    org: "Webority Technologies",
    badge: "Python + STT/TTS + Custom RAG",
    outcomePill: "Real-Time Multi-Language",
    flowLabel: "Voice / Chat -> Live STT -> Custom RAG -> Live TTS",
    flow: ["Live Audio / Chat", "Real-Time STT", "Custom Python RAG", "OpenAI LLM", "Real-Time TTS"],
    kpis: [
      { val: "Real-Time", label: "Live Voice & Chat" },
      { val: "Custom RAG", label: "Built From Scratch" },
      { val: "Python", label: "End-to-End Backend" }
    ],
    realUsers: "Multi-language callers, website visitors, and client support admins",
    problem:
      "Support teams faced heavy incoming calls and chats across multiple languages, where rigid press-1 phone menus frustrated customers and raised live-agent costs.",
    steps: [
      "Built the entire backend in Python from start to finish using the OpenAI API.",
      "Added real-time Speech-to-Text (STT) and Text-to-Speech (TTS) across multiple languages so callers can talk naturally.",
      "Built a custom RAG engine from scratch using LLM coding tools so every answer comes from verified client documents."
    ],
    stack: ["Python", "OpenAI API", "Real-Time STT & TTS", "Custom RAG", "Built with LLM Tools"],
    businessImpact:
      "Handled first-line multi-language customer queries automatically across voice and chat, lowering support team escalation load.",
    humanImpact:
      "Callers get quick, helpful answers in their own language instead of getting stuck in automated phone trees."
  }
];

const PERSONAL_PROJECTS = [
  {
    id: "engo-studio",
    wide: true,
    title: "ENGO.STUDIO — AI-Native Operating System & Desktop IDE",
    org: "Personal R&D • Public GitHub Repo + Desktop OS",
    badge: "Rust + Web + AI Terminal + Cloud",
    outcomePill: "Single .exe AI Workspace",
    flowLabel: "OS, 4-Split ConPTY Terminal, AI Vault & Cloud Connected",
    flow: ["Windows ConPTY 4-Split", "Claude Code PTY CLI", "Encrypted Model Vault", "Rust Axum + Jailroot", "Cloudflare Kill-Switch"],
    kpis: [
      { val: "6 Crates", label: "Rust Backend" },
      { val: "4-Split", label: "Windows AI Terminal" },
      { val: "Cloudflare KV", label: "Remote Kill-Switch" }
    ],
    realUsers: "Forward deployed engineers, AI builders, and technical PMs",
    problem:
      "I wanted one desktop workspace where my operating system, AI terminal, API keys, cloud/GitHub setup, and sprint boards all work together instead of switching across five separate tools.",
    steps: [
      "Built a 6-crate Rust backend (Axum server, Windows ConPTY 4-way terminal, workspace path jailroot, single-.exe asset bundling) using LLM tools.",
      "Wired an interactive Claude Code terminal directly to an encrypted Model Vault (Claude, Gemini, OpenAI, local llama.cpp/vLLM) inside the OS.",
      "Added Agile/QA boards, token usage telemetry, and a Cloudflare Workers + KV remote kill-switch inside one standalone desktop app."
    ],
    stack: ["Rust (Tokio, Axum, ConPTY)", "Node.js (xterm.js, node-pty)", "Claude Code PTY", "Cloudflare Workers & KV", "Built with LLM Tools"],
    businessImpact:
      "Unifies local execution, AI coding agents, token telemetry, and remote per-device access governance in one zero-install binary.",
    humanImpact:
      "Lets AI and developers collaborate inside one cohesive workspace without tool-switching friction.",
    gallery: [
      { label: "ConPTY & Linked Terminal", src: "assets/screenshots/engo_terminal.png" },
      { label: "Telemetry & Sprint Boards", src: "assets/screenshots/engo_telemetry.png" },
      { label: "AI Model Vault & Cloud", src: "assets/screenshots/engo_vault.png" }
    ],
    links: [
      { label: "GitHub: engo.studio", url: "https://github.com/BA-AkshatJindal/engo.studio" }
    ]
  },
  {
    id: "linkedin-auto-poster",
    wide: false,
    title: "Autonomous LinkedIn Growth & Content Engine",
    org: "Personal R&D • Public Open-Source Repo",
    badge: "Python + GitHub Actions + Gemini",
    outcomePill: "$0/mo • 99.9% Autonomous",
    flowLabel: "Trends -> Memory Check -> Gemini Draft & Judge -> LinkedIn",
    flow: ["Google & HN Trends", "15-Post Memory Check", "Gemini + 6-Pt Judge", "Carousel / FLUX Visual", "LinkedIn REST Publish"],
    kpis: [
      { val: "$0.00/mo", label: "Free-Tier Stack" },
      { val: "0 min/wk", label: "Manual Review" },
      { val: "6-Point", label: "Self-Review Judge" }
    ],
    realUsers: "Founders, consultants, and product or engineering leaders",
    problem:
      "Keeping a LinkedIn profile active with real, practitioner-level posts and carousels costs $3,000–$5,000/month with agencies or takes 15+ hours a week manually.",
    steps: [
      "Built a twice-daily GitHub Actions pipeline end-to-end using LLM tools that pulls Google & Hacker News trends and avoids repeats with a 15-post memory log.",
      "Drafts natural, practitioner-toned posts with Gemini fallback models (2.5/2.0/1.5-Flash) and checks quality using a 6-point self-review judge.",
      "Generates 3-slide dark-mode PDF carousels or FLUX visuals and publishes straight through LinkedIn REST APIs."
    ],
    stack: ["Python 3.11+", "GitHub Actions", "Gemini API", "Pollinations FLUX", "LinkedIn REST APIs", "Built with LLM Tools"],
    businessImpact:
      "Runs at $0.00/month on free-tier infrastructure with 0 minutes/week of manual editing, replacing expensive agency retainers.",
    humanImpact:
      "Keeps LinkedIn consistently active without weekly writing burnout.",
    gallery: [
      { label: "3-Slide PDF Carousel", src: "assets/screenshots/linkedin_carousel_preview.png" },
      { label: "FLUX Studio Visual", src: "assets/screenshots/linkedin_flux_preview.png" }
    ],
    links: [
      { label: "GitHub: linkedin-auto-poster", url: "https://github.com/BA-AkshatJindal/linkedin-auto-poster" }
    ]
  },
  {
    id: "naukri-job-agents",
    wide: false,
    title: "Naukri / NaukriGulf Auto-Updater & Job-Apply Bots",
    org: "Personal R&D • Automation Repos",
    badge: "Playwright + Claude + Runners",
    outcomePill: "India + GCC Automation",
    flowLabel: "Scheduled Refresh -> Claude Job Scoring -> Safe Human Submit",
    flow: ["GitHub Actions / Scheduler", "Playwright Persistent Auth", "Claude JD Scorer", "Retry & Desktop Alerts", "1-Click Human Submit"],
    kpis: [
      { val: "2 Markets", label: "India + GCC / UAE" },
      { val: "Daily", label: "Auto Profile Refresh" },
      { val: "Human Gate", label: "Manual Submit Check" }
    ],
    realUsers: "Active job seekers applying to Indian and GCC/international roles",
    problem:
      "Profiles lose recruiter visibility when not updated daily, and manually refreshing job portals and tailoring cover notes wastes hours every week.",
    steps: [
      "Built Playwright bots end-to-end with LLM tools (naukri-profile-updater, naukrigulf-profile-updater) using saved browser profiles, retry backoff, and Windows Task Scheduler catch-up.",
      "Connected self-hosted GitHub Actions runners and desktop alerts so domestic and GCC/UAE profile updates never silently fail.",
      "Added Claude-assisted job matching, salary filters, and tailored cover notes with a safe human-confirm check before final submission."
    ],
    stack: ["Python", "Playwright", "Claude API", "GitHub Actions Runners", "Windows Task Scheduler", "Built with LLM Tools"],
    businessImpact:
      "Removes repetitive daily job portal upkeep across Indian and GCC/UAE portals while keeping outreach focused.",
    humanImpact:
      "Saves hours every week while ensuring every submitted application is manually confirmed.",
    gallery: [],
    links: [
      { label: "naukri-profile-updater", url: "https://github.com/BA-AkshatJindal/naukri-profile-updater" },
      { label: "naukrigulf-profile-updater", url: "https://github.com/BA-AkshatJindal/naukrigulf-profile-updater" }
    ]
  }
];

function buildArchitectureFlow(p) {
  const stepsHtml = p.flow
    .map((node, i) => {
      const cls = i === Math.floor(p.flow.length / 2) ? "arch-step arch-core" : "arch-step";
      const arrow = i < p.flow.length - 1 ? `<span class="arch-arrow">&rarr;</span>` : "";
      return `<span class="${cls}">${node}</span>${arrow}`;
    })
    .join("");

  return `
    <div class="arch-strip">
      <div class="arch-label">${p.flowLabel}</div>
      <div class="arch-flow">${stepsHtml}</div>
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
      ${buildArchitectureFlow(p)}
      <p class="fact-line"><strong>Real Users:</strong> ${p.realUsers}</p>
      <p class="fact-line"><strong>Problem:</strong> ${p.problem}</p>
      <p class="fact-line"><strong>Outcome:</strong> ${p.businessImpact}</p>
      <div class="stack-row">${p.stack.map((s) => `<span class="stack-pill">${getTechIcon(s)}<span>${s}</span></span>`).join("")}</div>
      <div class="card-actions">
        <button class="btn btn-primary btn-sm" type="button" data-open-modal="${p.id}">
          <span>Open Case Study</span>
          ${ICONS.arrow}
        </button>
      </div>
    </article>
  `;
}

function renderPersonalCard(p) {
  const hasGallery = p.gallery && p.gallery.length > 0;
  const visualHtml = hasGallery
    ? `
      <div class="gallery-wrap">
        <div class="gallery-head">
          <div class="gallery-tabs">
            ${p.gallery
              .map((g, i) => `<button class="c-tab ${i === 0 ? "active" : ""}" type="button" data-gallery-src="${g.src}" data-gallery-label="${p.title} — ${g.label}">${g.label}</button>`)
              .join("")}
          </div>
          <button class="zoom-btn" type="button" data-zoom-current="${p.id}">
            ${ICONS.zoom}
            <span>Full View</span>
          </button>
        </div>
        <img class="gallery-img" src="${p.gallery[0].src}" alt="${p.title} — ${p.gallery[0].label}" data-zoom-img="${p.title} — ${p.gallery[0].label}" loading="lazy" />
      </div>
    `
    : buildArchitectureFlow(p);

  const repoButtons = (p.links || [])
    .map(
      (l) => `
      <a href="${l.url}" target="_blank" rel="noopener" class="btn btn-dark-outline btn-sm">
        ${ICONS.github}
        <span>${l.label}</span>
        ${ICONS.external}
      </a>`
    )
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
      <div class="stack-row">${p.stack.map((s) => `<span class="stack-pill">${getTechIcon(s)}<span>${s}</span></span>`).join("")}</div>
      <div class="card-actions">
        <button class="btn btn-primary btn-sm" type="button" data-open-modal="${p.id}">
          <span>Architecture &amp; Details</span>
          ${ICONS.arrow}
        </button>
        ${repoButtons}
      </div>
    </article>
  `;
}

function initSite() {
  const workGrid = document.getElementById("workProjectsGrid");
  const personalGrid = document.getElementById("personalProjectsGrid");
  workGrid.innerHTML = WORK_PROJECTS.map(renderWorkCard).join("");
  personalGrid.innerHTML = PERSONAL_PROJECTS.map(renderPersonalCard).join("");

  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeLightboxBtn = document.getElementById("closeLightboxBtn");

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxCaption.textContent = caption || "";
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
    if (!modal.classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  document.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-gallery-src]");
    if (tab) {
      const wrap = tab.closest(".gallery-wrap");
      wrap.querySelectorAll(".c-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const img = wrap.querySelector(".gallery-img");
      img.src = tab.getAttribute("data-gallery-src");
      img.setAttribute("data-zoom-img", tab.getAttribute("data-gallery-label"));
      return;
    }

    const zoomBtn = e.target.closest("[data-zoom-current]");
    if (zoomBtn) {
      const wrap = zoomBtn.closest(".gallery-wrap");
      const img = wrap.querySelector(".gallery-img");
      openLightbox(img.src, img.getAttribute("data-zoom-img"));
      return;
    }

    const imgEl = e.target.closest("[data-zoom-img]");
    if (imgEl) {
      openLightbox(imgEl.src, imgEl.getAttribute("data-zoom-img"));
    }
  });

  closeLightboxBtn.addEventListener("click", closeLightbox);
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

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

  // Executive Case Study Modal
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
    const hasMedia = p.gallery && p.gallery.length > 0;
    const dialog = modal.querySelector(".modal-dialog");
    dialog.classList.toggle("modal-has-media", Boolean(hasMedia));
    dialog.classList.toggle("modal-text-only", !hasMedia);

    modalCategory.textContent = `${p.badge} • ${p.outcomePill}`;
    modalTitle.textContent = p.title;
    modalSubtitle.textContent = p.org;

    const kpiHtml = (p.kpis || [])
      .map((k) => `<div class="modal-kpi"><strong>${k.val}</strong><span>${k.label}</span></div>`)
      .join("");

    const stepsHtml = (p.steps || [])
      .map((s, idx) => `<div class="step-row"><span class="step-num">0${idx + 1}</span><span>${s}</span></div>`)
      .join("");

    const repoLinks = (p.links || [])
      .map(
        (l) => `
        <a href="${l.url}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
          ${ICONS.github}
          <span>${l.label}</span>
          ${ICONS.external}
        </a>`
      )
      .join("");

    if (hasMedia) {
      const visualHtml = `
        <div class="gallery-wrap">
          <div class="gallery-head">
            <div class="gallery-tabs">
              ${p.gallery
                .map((g, i) => `<button class="c-tab ${i === 0 ? "active" : ""}" type="button" data-gallery-src="${g.src}" data-gallery-label="${p.title} — ${g.label}">${g.label}</button>`)
                .join("")}
            </div>
            <button class="zoom-btn" type="button" data-zoom-current="${p.id}">
              ${ICONS.zoom}
              <span>Full View</span>
            </button>
          </div>
          <img class="gallery-img" src="${p.gallery[0].src}" alt="${p.title} — ${p.gallery[0].label}" data-zoom-img="${p.title} — ${p.gallery[0].label}" />
        </div>
      `;

      modalBody.innerHTML = `
        <div class="modal-split modal-split-media">
          <div class="modal-col">
            ${visualHtml}
            <div class="modal-kpi-row">${kpiHtml}</div>
            ${repoLinks ? `<div class="card-actions" style="padding-top:0">${repoLinks}</div>` : ""}
          </div>
          <div class="modal-col">
            <div class="modal-two-col">
              <div class="modal-problem">
                <h4>Business Problem</h4>
                <p>${p.problem}</p>
              </div>
              <div class="modal-outcome">
                <h4>Business Outcome</h4>
                <p>${p.businessImpact}</p>
              </div>
            </div>
            <div class="modal-box">
              <h4>How I Built &amp; Delivered It</h4>
              <div class="step-list">${stepsHtml}</div>
            </div>
            <div class="modal-box">
              <h4>Real Users &amp; Human Impact</h4>
              <p><strong>Real Users:</strong> ${p.realUsers}<br/>${p.humanImpact}</p>
            </div>
            <div class="modal-box">
              <h4>Verified Tech Stack</h4>
              <div class="stack-row" style="margin-top:6px">${p.stack.map((s) => `<span class="stack-pill">${getTechIcon(s)}<span>${s}</span></span>`).join("")}</div>
            </div>
          </div>
        </div>
      `;
    } else {
      modalBody.innerHTML = `
        <div class="modal-split modal-split-balanced">
          <div class="modal-col">
            ${buildArchitectureFlow(p)}
            <div class="modal-kpi-row">${kpiHtml}</div>
            <div class="modal-problem">
              <h4>Business Problem</h4>
              <p>${p.problem}</p>
            </div>
            <div class="modal-outcome">
              <h4>Business Outcome</h4>
              <p>${p.businessImpact}</p>
            </div>
          </div>
          <div class="modal-col">
            <div class="modal-box">
              <h4>How I Built &amp; Delivered It</h4>
              <div class="step-list">${stepsHtml}</div>
            </div>
            <div class="modal-box">
              <h4>Real Users &amp; Human Impact</h4>
              <p><strong>Real Users:</strong> ${p.realUsers}<br/>${p.humanImpact}</p>
            </div>
            <div class="modal-box">
              <h4>Verified Tech Stack</h4>
              <div class="stack-row" style="margin-top:6px">${p.stack.map((s) => `<span class="stack-pill">${getTechIcon(s)}<span>${s}</span></span>`).join("")}</div>
            </div>
            ${repoLinks ? `<div class="card-actions" style="padding-top:0">${repoLinks}</div>` : ""}
          </div>
        </div>
      `;
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (!lightboxModal.classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-modal]");
    if (btn) openModal(btn.getAttribute("data-open-modal"));
    if (e.target === modal) closeModal();
  });
  closeModalBtn.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeLightbox();
    }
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
  const saved = localStorage.getItem("aj_theme_v8") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  themeIcon.innerHTML = saved === "dark" ? "&#9788;" : "&#9790;";

  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("aj_theme_v8", next);
    themeIcon.innerHTML = next === "dark" ? "&#9788;" : "&#9790;";
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  mobileMenuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

  function wireCopy(btnId) {
    const el = document.getElementById(btnId);
    if (!el) return;
    const span = el.querySelector("span") || el;
    const orig = span.textContent;
    el.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("akshat.jindal.business@gmail.com");
        span.textContent = "Copied!";
        setTimeout(() => (span.textContent = orig), 2000);
      } catch {
        span.textContent = "akshat.jindal.business@gmail.com";
      }
    });
  }
  wireCopy("copyEmailTop");
  wireCopy("copyEmailBtn");

  // Simultaneously open PDF in a new tab AND trigger automatic save-to-device download
  document.querySelectorAll("[data-download-pdf]").forEach((link) => {
    link.addEventListener("click", async (e) => {
      e.preventDefault();
      const url = link.getAttribute("href");
      const filename = link.getAttribute("data-download-pdf") || "document.pdf";
      window.open(url, "_blank", "noopener");
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("Download fetch failed");
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
      } catch {
        const fallback = document.createElement("a");
        fallback.href = url;
        fallback.download = filename;
        document.body.appendChild(fallback);
        fallback.click();
        fallback.remove();
      }
    });
  });

  document.getElementById("yearNow").textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", initSite);
