/**
 * All site copy lives here so content can be swapped without touching layout.
 */

export const site = {
  name: 'Mohammed Waleed Hasan',
  // The hero sets the name in two weights: `first` always sits clear of the
  // photo, `last` is the big wordmark the photo overlaps.
  heroName: { first: 'Mohammed', last: 'Waleed Hasan' },
  // Rendered as: "AI Automation Engineer — building systems for real estate"
  identity: {
    role: 'AI Automation Engineer',
    lead: 'building systems for',
    highlight: 'real estate',
  },
  heroCtas: {
    primary: { label: 'See the demo builds', href: '#work' },
    secondary: { label: "Let's talk automation", href: '#contact' },
  },
  availability: { label: 'Available for', value: 'Freelance automation work', href: '#contact' },
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Focus', href: '#focus' },
    { label: 'Process', href: '#process' },
    { label: 'Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ],
};

/* ------------------------------------------------------------------- About */
export const intro = {
  title: 'About',
  lead: 'Final-year B.Tech AI & ML student and ',
  leadHighlight: 'freelance AI automation engineer',
  leadEnd: ' based in Kerala, India.',
  statement: 'I build n8n workflows, FastAPI backends, and RAG / LLM pipelines, with a focus on real estate automation.',
  facts: [
    { label: 'Studying', value: 'B.Tech, Artificial Intelligence & Machine Learning — final year' },
    { label: 'College', value: 'ACE College of Engineering (Kerala Technological University)' },
    { label: 'Based in', value: 'Kerala, India' },
    { label: 'Working as', value: 'Freelance AI automation engineer' },
  ],
};

/* ------------------------------------------------------------------- Focus */
export const focusSection = { title: 'Focus areas' };

/** `icon` keys map to ICONS in src/components/focus/FocusCard.jsx. Tags are taken from each description. */
export const focusAreas = [
  {
    id: 'automation',
    icon: 'workflow',
    title: 'AI Automation & n8n Workflows',
    description:
      'Building production-grade automated lead qualification and webhook integrations using n8n and Docker.',
    tags: ['n8n', 'Docker', 'Webhooks', 'Lead qualification'],
  },
  {
    id: 'rag',
    icon: 'search',
    title: 'RAG & Document Intelligence Engines',
    description: 'Designing retrieval-augmented generation systems grounded in custom knowledge bases.',
    tags: ['RAG', 'Knowledge bases'],
  },
  {
    id: 'backend',
    icon: 'server',
    title: 'Backend Engineering (Python, FastAPI, Docker)',
    description: 'Developing high-performance APIs and self-hosted server deployments with SSL.',
    tags: ['Python', 'FastAPI', 'Docker', 'SSL'],
  },
  {
    id: 'bots',
    icon: 'bot',
    title: 'Full-Stack Web & Conversational Bots',
    description: 'Crafting intelligent interactive bots across Telegram and web prototypes.',
    tags: ['Telegram', 'Web prototypes'],
  },
];

/* ----------------------------------------------------------------- Process */
export const processSection = { title: 'How I work' };

/** `icon` keys map to ICONS in src/sections/Process.jsx. */
export const processSteps = [
  {
    id: 'discover',
    icon: 'search',
    title: 'Discover',
    description: 'Walk through how the work happens today and find the steps worth automating.',
  },
  {
    id: 'design',
    icon: 'route',
    title: 'Design',
    description: 'Map the workflow, the data it touches, and what should happen when something fails.',
  },
  {
    id: 'automate',
    icon: 'workflow',
    title: 'Automate',
    description: 'Build it with n8n, Python and LLMs, then test it on realistic inputs.',
  },
  {
    id: 'deliver',
    icon: 'send',
    title: 'Deliver',
    description: 'Deploy, document and hand over, so you know how to run it.',
  },
];

/* --------------------------------------------------------------- Skills */
export const skillsSection = { title: 'What I build with' };

/** `id` maps to an icon in src/components/skills/skillIcons.jsx. */
export const skills = [
  { id: 'n8n', name: 'n8n' },
  { id: 'fastapi', name: 'FastAPI' },
  { id: 'rag', name: 'RAG' },
  { id: 'sql', name: 'SQL' },
  { id: 'docker', name: 'Docker' },
];

/* -------------------------------------------------------------------- Work */
export const proofSection = {
  title: 'Featured work',
  lead: 'Working prototypes built to show each pipeline end to end. These are demo builds — not client deliverables.',
};

/** `media` keys map to imported assets in src/components/proof/proofMedia.js. */
export const demos = [
  {
    id: 'lead-bot',
    kind: 'video',
    media: 'promo',
    title: 'n8n Multi-Channel Real Estate Lead Qualification Bot',
    description:
      'Automated lead qualification and vector search pipeline connecting Telegram/Instagram to n8n and Google Sheets.',
    meta: 'Video · 0:28',
  },
  {
    id: 'n8n-workflow',
    kind: 'image',
    media: 'n8nWorkflow',
    title: 'n8n workflow canvas',
    // Describes only what the screenshot shows.
    description:
      'Webhook → Google Sheets → Gemini LLM chain → “Is HOT lead?” check → Telegram alert → lead status update.',
    meta: 'Screenshot',
  },
  {
    id: 'rag-diagram',
    kind: 'image',
    media: 'ragArchitecture',
    title: 'RAG architecture',
    // Describes only what the diagram shows.
    description:
      'Documents are chunked and embedded into a FAISS vector database; retrieved context grounds the LLM (Gemini API) response.',
    meta: 'Diagram',
  },
];

export const capstone = {
  label: 'Final-year capstone',
  title: 'Automated Document Compliance Check Engine',
  role: 'Lead Developer / Creator',
  status: 'In progress (Final-year capstone)',
  abstract:
    'A system that extracts text and layout details from PDF research papers to verify formatting rules against IEEE standards using PyMuPDF, Nougat, Sentence-Transformers, and FAISS.',
  stack: ['PyMuPDF', 'Nougat', 'Sentence-Transformers', 'FAISS'],
};

/** Projects shown as a text card (no media). */
export const otherProjects = [
  {
    id: 'system-guardian',
    title: 'System Guardian',
    label: 'macOS app',
    description: 'A utility that runs locally on a Mac and keeps an eye on three things:',
    features: [
      'Live RAM usage',
      'Whether automations are still running, checked through connected URLs and API-key endpoints',
      'System vulnerabilities and threats',
    ],
    credit: 'Concept and design are mine, built with Claude.',
  },
];

/* -------------------------------------------------------------- Contact */
export const contact = {
  title: "Let's talk automation.",
  lead: 'Open to roles, freelance projects, and conversations about automation.',
  email: 'mohammedwaleed1786@gmail.com',
  cv: {
    // File lives in /public; `download` gives it a clean name on save.
    href: '/Mohammed waleed resume.pdf.pdf',
    downloadName: 'Mohammed-Waleed-Hasan-CV.pdf',
  },
  links: [
    { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/919037512005' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohammad-waleed-aba14832b' },
    { id: 'github', label: 'GitHub', href: 'https://github.com/Waleeed478' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/wazzeee.ai/' },
  ],
};
