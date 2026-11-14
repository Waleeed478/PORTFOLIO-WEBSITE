/**
 * All site copy lives here so content can be swapped without touching layout.
 * Body copy is the owner's own wording, verbatim. Anything marked
 * [PLACEHOLDER: …] is still needed.
 */

export const site = {
  name: 'Mohammed Waleed Hasan',
  eyebrow: 'AI / ML · Real estate automation',
  // Rendered as: "AI Automation Engineer — building systems for real estate"
  identity: {
    role: 'AI Automation Engineer',
    lead: 'building systems for',
    highlight: 'real estate',
  },
  heroCtas: {
    primary: { label: 'See the demo builds', href: '#proof' },
    secondary: { label: "Let's talk automation", href: '#contact' },
  },
};

/* ---------------------------------------------------------------- 02 Intro */
export const intro = {
  index: '02',
  eyebrow: 'Intro',
  // Split only so the second sentence can be emphasised — wording unchanged.
  lead:
    'Final-year B.Tech student in Artificial Intelligence and Machine Learning at ACE College of Engineering (Kerala Technological University) and a ',
  leadHighlight: 'freelance AI automation developer',
  leadEnd: ' based in Kerala, India.',
  statement:
    'I build production-grade RAG pipelines, enterprise n8n workflow architectures, and intelligent lead-qualification bots.',
  facts: [
    { label: 'Studying', value: 'B.Tech, Artificial Intelligence & Machine Learning — final year' },
    { label: 'College', value: 'ACE College of Engineering (Kerala Technological University)' },
    { label: 'Based in', value: 'Kerala, India' },
    { label: 'Working as', value: 'Freelance AI automation developer' },
  ],
};

/* ---------------------------------------------------------------- 03 Focus */
export const focusSection = {
  index: '03',
  eyebrow: 'Focus',
  title: 'Focus areas',
};

/** `icon` keys map to src/components/focus/focusIcons.js. Tags are taken from each description. */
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

/* --------------------------------------------------------------- 04 Skills */
/** status: 'building' → "Building with", 'learning' → "Learning". No percentages. */
export const SKILL_STATUS_LABEL = {
  building: 'Building with',
  learning: 'Learning',
};

export const skillsSection = {
  index: '04',
  eyebrow: 'Skills',
  title: 'What I build with — and what I’m learning.',
  lead: 'No proficiency bars. Hover or tap a tool to see where it sits right now.',
};

export const skills = [
  { id: 'n8n', name: 'n8n', status: 'building' },
  { id: 'docker', name: 'Docker', status: 'building' },
  { id: 'rag', name: 'RAG', status: 'learning' },
  { id: 'llms', name: 'LLMs', status: 'learning' },
  { id: 'fastapi', name: 'FastAPI', status: 'learning' },
  { id: 'sql', name: 'SQL', status: 'learning' },
];

/* ---------------------------------------------------------------- 05 Proof */
export const proofSection = {
  index: '05',
  eyebrow: 'Proof',
  title: 'Demo builds',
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

/* ------------------------------------------------------------- 06 Capstone */
export const capstone = {
  index: '06',
  eyebrow: 'Capstone',
  title: 'Automated Document Compliance Check Engine',
  role: 'Lead Developer / Creator',
  status: 'In progress (Final-year capstone)',
  abstract:
    'A system that extracts text and layout details from PDF research papers to verify formatting rules against IEEE standards using PyMuPDF, Nougat, Sentence-Transformers, and FAISS.',
  stack: ['PyMuPDF', 'Nougat', 'Sentence-Transformers', 'FAISS'],
};

/* -------------------------------------------------------------- 07 Contact */
export const contact = {
  index: '07',
  eyebrow: 'Contact',
  title: "Let's talk automation.",
  lead: 'Open to roles, freelance projects, and conversations about automation.',
  email: 'mohammedwaleed1786@gmail.com',
  cv: {
    // File lives in /public; `download` gives it a clean name on save.
    href: '/Mohammed waleed resume.pdf.pdf',
    downloadName: 'Mohammed-Waleed-Hasan-CV.pdf',
  },
  links: [
    // The URL supplied as "LinkedIn" is a GitHub profile, so it's shown as GitHub.
    { id: 'github', label: 'GitHub', href: 'https://github.com/Waleeed478' },
    { id: 'linkedin', label: 'LinkedIn', href: null, placeholder: '[PLACEHOLDER: LinkedIn profile URL]' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/wazzeee.ai/' },
  ],
};
