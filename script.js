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
    return `<svg class="t-ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="#3776AB" d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8V6h4v.8H6.3S3 6.4 3 11s2.9 4.5 2.9 4.5h1.7v-2.1s-.1-2.9 2.8-2.9h4.8s2.7 0 2.7-2.6V4.7S18.3 2 11.9 2zm-1.6 1.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"/><path fill="#FFD43B" d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8V18h-4v-.8h5.8S21 17.6 21 13s-2.9-4.5-2.9-4.5h-1.7v2.1s.1 2.9-2.8 2.9H8.8s-2.7 0-2.7 2.6v3.2S5.7 22 12.1 22zm1.6-1.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0-1.8z"/></svg>`;
  }
  if (t.includes("react")) {
    return `<svg class="t-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="#0EA5E9"/><g fill="none" stroke="#0EA5E9" stroke-width="1.5"><ellipse cx="12" cy="12" rx="10" ry="4.1"/><ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.1" transform="rotate(120 12 12)"/></g></svg>`;
  }
  if (t.includes(".net") || t.includes("microsoft foundry") || t.includes("microsoft")) {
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
    title: "TileTalk — Call Scoring, Analytics & Chatbot",
    org: "Webority Technologies • Indian Tile Manufacturer",
    badge: "Python + React + OpenAI / Gemini",
    outcomePill: "Automated SOP Scoring",
    flowLabel: "Call Recording -> JSON -> SOP Scoring -> Dashboard",
    flow: ["CRM Call Audio", "Python Transcript -> JSON", "SOP Parameter Matcher", "OpenAI + Gemini Fallback", "Analytics Dashboard & Chatbot"],
    kpis: [
      { val: "JSON Rules", label: "Multi-Parameter SOPs" },
      { val: "Fallback Chain", label: "OpenAI + Gemini" },
      { val: "Web UI", label: "Dashboard & Chatbot" }
    ],
    role: "Defined calling SOP schemas, built the Python transcript-to-JSON scoring pipeline with model fallback, and shipped the React.js dashboard and Q&A chatbot.",
    realUsers: "Regional sales managers, call-center QA leads, and customer support supervisors",
    problem:
      "An Indian tile manufacturer received daily CRM sales and support calls, but managers had to listen to recordings manually to check if reps followed calling SOPs and handled objections.",
    steps: [
      "Defined multi-parameter calling SOPs as structured JSON contracts with sales and QA stakeholders.",
      "Built the Python backend to turn call transcripts into validated JSON payloads scored against each SOP rule.",
      "Added OpenAI with a Gemini 3.5 Flash and Gemini 3.0 Flash-Lite fallback chain powering a React.js analytics dashboard and Q&A chatbot."
    ],
    stack: ["Python", "React.js", "OpenAI", "Gemini 3.5 Flash", "Gemini 3.0 Flash-Lite", "JSON Schema", "REST APIs"],
    businessImpact:
      "Replaced random manual call sampling with automated SOP scoring across recorded calls so managers can review coaching gaps faster.",
    humanImpact:
      "Managers spend more time coaching reps using structured call summaries instead of manually scanning long audio files."
  },
  {
    id: "healthcare-rcm",
    category: "dotnet",
    wide: false,
    title: "US Healthcare Revenue Cycle Management (RCM)",
    org: "Webority Technologies • US Healthcare",
    badge: ".NET + React + Microsoft Foundry",
    outcomePill: "Pre-Submit Claim Checks",
    flowLabel: "EHR Data -> Claim Checks -> Priority Billing Queue",
    flow: ["EHR / EMR Feeds", ".NET Core APIs", "Microsoft Foundry", "Semantic Kernel", "Priority Billing Queue"],
    kpis: [
      { val: "Pre-Submit", label: "Claim Validation" },
      { val: "REST + SQL", label: "EHR Data Rules" },
      { val: "Human Review", label: "Billing Sign-Off" }
    ],
    role: "Business & Technical Analyst — worked alongside .NET and React.js engineers to specify EHR API mappings, SQL claim-validation rules, Power BI reporting needs, and UAT.",
    realUsers: "US medical billing specialists, denial management teams, and RCM operations leads",
    problem:
      "Billing teams lost time weekly to fragmented EHR/EMR data, manual claim sorting, and avoidable payer denials that delayed reimbursement.",
    steps: [
      "Mapped field-level EHR/EMR REST API requirements alongside .NET and React.js engineers.",
      "Specified relational SQL claim validation rules, denial root-cause tags, Power BI reporting views, and priority work queues using Microsoft Foundry and Semantic Kernel.",
      "Defined how automated checks flag incomplete claims for billing specialists to verify and resolve before submission."
    ],
    stack: [".NET", "React.js", "Microsoft Foundry", "Semantic Kernel", "SQL", "Power BI", "REST APIs"],
    businessImpact:
      "Moved claim error checks upstream into pre-submission queues so billing teams catch missing codes before payer rejection.",
    humanImpact:
      "Billing specialists focus on reviewing flagged exceptions instead of chasing preventable denials for weeks."
  },
  {
    id: "qr-label-studio",
    category: "automation",
    wide: false,
    title: "QR Label Studio — Bulk URL-to-QR Automation",
    org: "Python Automation Build",
    badge: "Python Automation",
    outcomePill: "Deterministic Batch QR",
    flowLabel: "Upload URLs -> Shorten -> Bulk QR Download",
    flow: ["Upload URL File", "Python Backend", "Short-Link API", "Bulk QR Render", "ZIP Download"],
    kpis: [
      { val: "1 Upload", label: "Batch Input File" },
      { val: "No LLM", label: "Deterministic Rules" },
      { val: "ZIP Output", label: "Ready to Print" }
    ],
    role: "Built end-to-end in Python after gathering batch formatting requirements from packaging and operations staff.",
    realUsers: "Non-technical packaging, SKU operations, and marketing team members",
    problem:
      "Packaging and operations staff shortened long lists of product URLs and generated QR labels one by one by hand, slowing down bulk campaigns.",
    steps: [
      "Scoped the manual URL-shortening and label-formatting workflow with packaging and operations staff.",
      "Built a deterministic Python batch engine (no runtime LLM needed) that validates uploaded CSV/Excel URL sheets.",
      "Connects to a REST link-shortening API, renders print-ready QR codes in bulk, and exports downloadable ZIP archives."
    ],
    stack: ["Python", "URL Shortener API", "QR Libraries", "Pandas", "Bulk Archive Export"],
    businessImpact:
      "Replaced repetitive one-by-one link shortening and QR formatting with a single file upload and automated batch export.",
    humanImpact:
      "Non-technical staff run bulk packaging QR batches themselves without manual copy-paste prep."
  },
  {
    id: "survey-illustrator",
    category: "dotnet",
    wide: false,
    title: "Survey-to-Adobe Illustrator Pipeline",
    org: "Webority Technologies • In Progress (Prototype)",
    badge: ".NET + Craft Card (In Progress)",
    outcomePill: "In Progress — Prototype",
    flowLabel: "Survey Submissions -> Field Mapping -> .ai Output",
    flow: ["Survey URLs & Images", ".NET AI Integration", ".NET + React.js", "Craft Card Library", "Editable .ai File"],
    kpis: [
      { val: "Prototype", label: "Current Status" },
      { val: "Multi-Section", label: "Text, URLs & Images" },
      { val: "Craft Card", label: "Open-Source .ai Tool" }
    ],
    role: "Contributing business analysis, survey-to-template mapping rules, and prototype pipeline integration across .NET, React.js, and Craft Card.",
    realUsers: "Graphic designers, survey coordinators, and end clients waiting for formatted files",
    problem:
      "Designers receive multi-section survey submissions containing text, URLs, and uploaded images that they currently copy, resize, and place into Adobe Illustrator files manually.",
    steps: [
      "Prototyping a .NET backend and React.js frontend pipeline using .NET AI tooling and structured payload mapping.",
      "Parses multi-section survey responses (nested text, URLs, uploaded images) and maps elements onto fixed template coordinates.",
      "Uses the open-source Craft Card library to generate editable Adobe Illustrator (.ai) files for designer review."
    ],
    stack: [".NET", "React.js", "Craft Card Library", ".NET AI Integration", "REST APIs"],
    businessImpact:
      "Designed to reduce manual layout assembly per survey once complete, keeping template coordinates consistent for designers.",
    humanImpact:
      "Helps designers spend less time on repetitive copy-paste layout work and more time on final review."
  },
  {
    id: "voice-web-chatbot",
    category: "ai",
    wide: false,
    title: "Multilingual Real-Time Voice & Web Chatbot",
    org: "Webority Technologies",
    badge: "Python + STT/TTS + Custom RAG",
    outcomePill: "Multilingual Voice & Chat",
    flowLabel: "Voice / Chat -> Live STT -> Custom RAG -> Live TTS",
    flow: ["Live Audio / Chat", "Real-Time STT", "Custom Python RAG", "OpenAI LLM", "Real-Time TTS"],
    kpis: [
      { val: "Voice + Web", label: "Dual Channel" },
      { val: "Custom RAG", label: "Doc Retrieval" },
      { val: "Python", label: "Backend Runtime" }
    ],
    role: "Built the Python backend connecting real-time STT/TTS streams, document chunking/retrieval, and multi-turn OpenAI responses.",
    realUsers: "Multi-language callers, website visitors, and client support admins",
    problem:
      "Support teams received incoming calls and web chats across multiple languages, where rigid press-1 phone menus frustrated callers and increased live-agent load.",
    steps: [
      "Built the Python backend integrating the OpenAI API for multi-turn voice and web chat state.",
      "Connected real-time Speech-to-Text (STT) and Text-to-Speech (TTS) audio streams across multiple languages.",
      "Implemented a custom Retrieval-Augmented Generation (RAG) pipeline so answers pull directly from client documents."
    ],
    stack: ["Python", "OpenAI API", "Real-Time STT & TTS", "Custom RAG", "Vector Chunking"],
    businessImpact:
      "Supports first-line multilingual customer queries over voice and chat while keeping replies tied to client documentation.",
    humanImpact:
      "Callers get conversational help in their own language instead of navigating rigid automated phone menus."
  }
];

const PERSONAL_PROJECTS = [
  {
    id: "engo-studio",
    wide: true,
    title: "ENGO.STUDIO — Desktop AI Workspace & Web Showcase",
    org: "Personal R&D • Public Web Showcase & Launcher Repo",
    badge: "Desktop UI + AI Terminal + Cloud",
    outcomePill: "Unified AI Workspace",
    flowLabel: "Terminal, Model Vault, Sprint Telemetry & Web Showcase",
    flow: ["4-Split AI Terminal", "Claude Code CLI", "Encrypted Model Vault", "Workspace Sandbox", "Cloudflare Workers KV"],
    kpis: [
      { val: "4-Split", label: "Terminal Layout" },
      { val: "Web Repo", label: "Showcase & Launchers" },
      { val: "Cloudflare KV", label: "Remote Access Check" }
    ],
    role: "Independent creator — built the UI showcase, launcher scripts, and desktop workspace prototypes.",
    realUsers: "Builders and technical product managers working across terminals and AI tools",
    problem:
      "I wanted one workspace bringing together my AI terminal, API keys, sprint boards, and cloud access controls instead of juggling separate windows.",
    steps: [
      "Designed a unified interface combining a 4-split terminal layout (xterm.js / ConPTY concept), encrypted local API-key vault views, and sprint telemetry boards.",
      "Explored Cloudflare Workers + KV for remote per-device access controls alongside local launcher scripts.",
      "Note: The public GitHub repo currently hosts the web showcase, interactive demo UI, and CLI launcher scripts."
    ],
    stack: ["JavaScript", "HTML/CSS", "Node.js (xterm.js)", "Claude Code", "Cloudflare Workers & KV"],
    businessImpact:
      "Combines terminal views, model configuration, and sprint tracking into one consistent interface.",
    humanImpact:
      "Reduces context-switching between separate browser tabs, terminals, and config tools.",
    gallery: [
      { label: "ConPTY & Linked Terminal", src: "assets/screenshots/engo_terminal.png" },
      { label: "Telemetry & Sprint Boards", src: "assets/screenshots/engo_telemetry.png" },
      { label: "AI Model Vault & Cloud", src: "assets/screenshots/engo_vault.png" }
    ],
    links: [
      { label: "GitHub: engo.studio (Web & Showcase)", url: "https://github.com/BA-AkshatJindal/engo.studio" }
    ]
  },
  {
    id: "linkedin-auto-poster",
    wide: false,
    title: "Scheduled LinkedIn Content & Carousel Pipeline",
    org: "Personal R&D • Public GitHub Repo",
    badge: "Python + GitHub Actions + Gemini",
    outcomePill: "Automated Draft & Publish",
    flowLabel: "Trends -> Memory Check -> Gemini Draft & Judge -> LinkedIn",
    flow: ["Google & HN Trends", "15-Post Memory Check", "Gemini + 6-Pt Judge", "Carousel / FLUX Visual", "LinkedIn REST Publish"],
    kpis: [
      { val: "GitHub Actions", label: "Scheduled CI Run" },
      { val: "15 Posts", label: "Deduplication Window" },
      { val: "6-Point", label: "Automated Rubric" }
    ],
    role: "Independent creator — built the Python orchestrator, trend ingestion, fallback router, PDF/visual generator, and LinkedIn API integration.",
    realUsers: "Builders and practitioners sharing technical posts consistently",
    problem:
      "Maintaining a regular LinkedIn publishing cadence with original drafts, topic deduplication, and clean carousel visuals takes steady weekly effort.",
    steps: [
      "Built a scheduled Python workflow (post.py) on GitHub Actions that pulls Google and Hacker News trends and checks a 15-post history file to avoid repeats.",
      "Added a Gemini model fallback chain (Gemini 3.6 Flash, Gemini 3.5 Flash-Lite, Gemini 3.1 Pro, Gemini 2.5 Flash) and a 6-point self-review rubric.",
      "Generates 3-slide ReportLab PDF carousels or Pollinations FLUX visuals and publishes via the LinkedIn REST API."
    ],
    stack: ["Python 3.11+", "GitHub Actions", "Gemini 3.6 Flash", "Gemini 3.5 Flash-Lite", "Gemini 3.1 Pro", "Gemini 2.5 Flash", "Pollinations FLUX", "LinkedIn REST APIs", "ReportLab PDF"],
    businessImpact:
      "Automates trend sourcing, draft scoring, visual formatting, and scheduled API publishing end to end on GitHub Actions.",
    humanImpact:
      "Turns repetitive research and carousel layout work into a repeatable CI/CD workflow.",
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
    title: "Naukri / NaukriGulf Profile Refresher & Playwright Tools",
    org: "Personal R&D • Public GitHub Repos",
    badge: "Playwright + Claude + Schedulers",
    outcomePill: "Human-Confirm Gate",
    flowLabel: "Scheduled Refresh -> Claude JD Scoring -> Manual Submit",
    flow: ["GitHub Actions / Scheduler", "Playwright Persistent Auth", "Claude JD Scorer", "Retry & Desktop Alerts", "Manual Human Submit"],
    kpis: [
      { val: "2 Portals", label: "India + GCC / UAE" },
      { val: "Persistent", label: "Browser State" },
      { val: "Human Gate", label: "Manual Submit Check" }
    ],
    role: "Independent creator — built Playwright scripts, retry logic, scheduler setup, and JD-matching helpers with manual submission checks.",
    realUsers: "Job seekers tracking opportunities on Indian and GCC/UAE portals",
    problem:
      "Keeping job-portal profiles updated and reviewing role descriptions across multiple boards takes repetitive daily effort.",
    steps: [
      "Built modular Playwright scripts (update_profile.py, auto_apply.py, setup_scheduler.py) with persistent Chromium contexts and exponential backoff.",
      "Wired self-hosted GitHub Actions runners, Windows Task Scheduler catch-up, and desktop alerts for portal checks.",
      "Added Claude-assisted JD match scoring and salary filters while keeping a manual human-confirm step before any submission."
    ],
    stack: ["Python", "Playwright", "Claude API", "GitHub Actions Runners", "Windows Task Scheduler"],
    businessImpact:
      "Automates scheduled profile upkeep and JD filtering while preventing unattended application submissions.",
    humanImpact:
      "Cuts repetitive portal clicks and keeps a human review check in the loop for every role.",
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

function renderRepoControls(p) {
  return (p.links || [])
    .map(
      (l) => `
      <a href="${l.url}" target="_blank" rel="noopener" class="btn btn-dark-outline btn-sm">
        ${ICONS.github}
        <span>${l.label}</span>
        ${ICONS.external}
      </a>`
    )
    .join("");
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
      <p class="fact-line"><strong>My Role:</strong> ${p.role}</p>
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

  const repoControls = renderRepoControls(p);

  return `
    <article class="rd-card ${p.wide ? "rd-wide" : ""} reveal">
      <div class="card-top-meta">
        <span class="tag-cobalt">${p.badge}</span>
        <span class="tag-outcome">${p.outcomePill}</span>
      </div>
      <h3>${p.title}</h3>
      ${visualHtml}
      <p class="fact-line"><strong>My Role:</strong> ${p.role}</p>
      <p class="fact-line"><strong>Outcome:</strong> ${p.businessImpact}</p>
      <div class="stack-row">${p.stack.map((s) => `<span class="stack-pill">${getTechIcon(s)}<span>${s}</span></span>`).join("")}</div>
      <div class="card-actions">
        <button class="btn btn-primary btn-sm" type="button" data-open-modal="${p.id}">
          <span>Architecture &amp; Details</span>
          ${ICONS.arrow}
        </button>
        ${repoControls}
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
  const modal = document.getElementById("projectModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");

  let lastModalOpener = null;
  let lastLightboxOpener = null;

  function openLightbox(src, caption, opener) {
    lastLightboxOpener = opener || document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Full resolution project screenshot";
    lightboxCaption.textContent = caption || "";
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeLightboxBtn.focus();
  }

  function closeLightbox() {
    if (!lightboxModal.classList.contains("open")) return;
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
    if (!modal.classList.contains("open")) {
      document.body.style.overflow = "";
    }
    if (lastLightboxOpener && typeof lastLightboxOpener.focus === "function") {
      lastLightboxOpener.focus();
      lastLightboxOpener = null;
    }
  }

  document.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-gallery-src]");
    if (tab) {
      const wrap = tab.closest(".gallery-wrap");
      wrap.querySelectorAll(".c-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const img = wrap.querySelector(".gallery-img");
      const label = tab.getAttribute("data-gallery-label");
      img.src = tab.getAttribute("data-gallery-src");
      img.alt = label;
      img.setAttribute("data-zoom-img", label);
      return;
    }

    const zoomBtn = e.target.closest("[data-zoom-current]");
    if (zoomBtn) {
      const wrap = zoomBtn.closest(".gallery-wrap");
      const img = wrap.querySelector(".gallery-img");
      openLightbox(img.src, img.getAttribute("data-zoom-img"), zoomBtn);
      return;
    }

    const imgEl = e.target.closest("[data-zoom-img]");
    if (imgEl) {
      openLightbox(imgEl.src, imgEl.getAttribute("data-zoom-img"), imgEl);
    }
  });

  closeLightboxBtn.addEventListener("click", closeLightbox);
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // Case Study Modal
  const allProjects = [...WORK_PROJECTS, ...PERSONAL_PROJECTS];

  function openModal(id, opener) {
    const p = allProjects.find((x) => x.id === id);
    if (!p) return;
    lastModalOpener = opener || document.activeElement;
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

    const modalRepoControls = (p.links || [])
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
            ${modalRepoControls ? `<div class="card-actions" style="padding-top:0">${modalRepoControls}</div>` : ""}
          </div>
          <div class="modal-col">
            <div class="modal-box">
              <h4>My Role</h4>
              <p>${p.role}</p>
            </div>
            <div class="modal-two-col">
              <div class="modal-problem">
                <h4>Problem &amp; Context</h4>
                <p>${p.problem}</p>
              </div>
              <div class="modal-outcome">
                <h4>Outcome</h4>
                <p>${p.businessImpact}</p>
              </div>
            </div>
            <div class="modal-box">
              <h4>What Was Built</h4>
              <div class="step-list">${stepsHtml}</div>
            </div>
            <div class="modal-box">
              <h4>Users</h4>
              <p><strong>End Users:</strong> ${p.realUsers}<br/>${p.humanImpact}</p>
            </div>
            <div class="modal-box">
              <h4>Tech Stack</h4>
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
            <div class="modal-box">
              <h4>My Role</h4>
              <p>${p.role}</p>
            </div>
            <div class="modal-problem">
              <h4>Problem &amp; Context</h4>
              <p>${p.problem}</p>
            </div>
            <div class="modal-outcome">
              <h4>Outcome</h4>
              <p>${p.businessImpact}</p>
            </div>
          </div>
          <div class="modal-col">
            <div class="modal-box">
              <h4>What Was Built</h4>
              <div class="step-list">${stepsHtml}</div>
            </div>
            <div class="modal-box">
              <h4>Users</h4>
              <p><strong>End Users:</strong> ${p.realUsers}<br/>${p.humanImpact}</p>
            </div>
            <div class="modal-box">
              <h4>Tech Stack</h4>
              <div class="stack-row" style="margin-top:6px">${p.stack.map((s) => `<span class="stack-pill">${getTechIcon(s)}<span>${s}</span></span>`).join("")}</div>
            </div>
            ${modalRepoControls ? `<div class="card-actions" style="padding-top:0">${modalRepoControls}</div>` : ""}
          </div>
        </div>
      `;
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeModalBtn.focus();
  }

  function closeModal() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (!lightboxModal.classList.contains("open")) {
      document.body.style.overflow = "";
    }
    if (lastModalOpener && typeof lastModalOpener.focus === "function") {
      lastModalOpener.focus();
      lastModalOpener = null;
    }
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-modal]");
    if (btn) openModal(btn.getAttribute("data-open-modal"), btn);
    if (e.target === modal) closeModal();
  });
  closeModalBtn.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightboxModal.classList.contains("open")) {
        closeLightbox();
      } else {
        closeModal();
      }
    }
  });

  // Pause SVG animateMotion elements when reduced motion is requested
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".svg-motion-dot").forEach((dot) => dot.remove());
  }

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

  // Mobile Menu
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    })
  );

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

  document.getElementById("yearNow").textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", initSite);
