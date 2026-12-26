export const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || '';

export const WHATSAPP_NUMBER = '+92 326 9709369';
export const WHATSAPP_URL = 'https://wa.me/923269709369?text=Hi%20Fayaz%2C%20I%27d%20like%20to%20scope%20an%20AI%20system.';

export const PROFILE = {
  name: 'Muhammad Fayaz Khan',
  shortName: 'Fayaz Khan',
  role: 'AI Systems & Full-Stack Engineer',
  location: 'Islamabad, Pakistan · PKT (UTC+5)',
  overlap: 'Async-first · 4+ hrs daily overlap for US/EU teams',
  email: 'muhammadfayazkhan50@gmail.com',
  whatsapp: WHATSAPP_NUMBER,
  whatsappUrl: WHATSAPP_URL,
  github: 'https://github.com/mfayazkhan50-AI',
  linkedin: 'https://linkedin.com/in/mfayazkhan-ai',
  fiverr: 'https://www.fiverr.com/s/3AbrRYx',
  photo: '/images/fayaz-profile-cutout.webp',
  availability: 'Available for custom AI agent builds'
};

export const CREDIBILITY_STRIP = [
  { label: 'Hackathon', value: 'FortyGuard Full-Stack AI', note: 'End-to-end AI product build' },
  { label: 'Retrieval', value: 'Hybrid + RAGAS Evals', note: 'ChromaDB, BM25 & citations' },
  { label: 'Alignment', value: 'LoRA SFT -> DPO', note: 'Open-weight UrduGPT pipeline' },
  { label: 'Ownership', value: '100% Source Code', note: 'Direct engineer · zero lock-in' }
];

export const KINETIC_PHRASES = [
  'Custom Python AI Agents',
  'Production RAG Pipelines',
  'Autonomous LangGraph Systems',
  'FastAPI LLM Backends'
];

export const PIPELINE_NODES = [
  {
    id: 'trigger',
    title: 'Trigger / Query',
    engineerMeta: 'Pydantic v2 · FastAPI ingress',
    executiveMeta: 'Captures live user & webhook requests'
  },
  {
    id: 'router',
    title: 'LangGraph Router',
    engineerMeta: 'Stateful graph · scoped tools',
    executiveMeta: 'Eliminates brittle manual handoffs'
  },
  {
    id: 'rag',
    title: 'Hybrid RAG (ChromaDB + BM25)',
    engineerMeta: 'Dense + lexical · p95 < 420ms',
    executiveMeta: 'Finds exact policies, SKUs & clauses'
  },
  {
    id: 'eval',
    title: 'RAGAS Eval Gate (0.96 PASS)',
    engineerMeta: 'Faithfulness + context precision',
    executiveMeta: 'Blocks ungrounded answers automatically'
  },
  {
    id: 'output',
    title: 'Verified Output',
    engineerMeta: 'Typed JSON + inline citations',
    executiveMeta: 'Audit-ready actions & time saved'
  }
];

export const SHIPPING_STEPS = [
  {
    step: '01.',
    title: 'Architecture & Scope (24h)',
    detail: 'Clear deliverables, system diagram, and fixed timeline.'
  },
  {
    step: '02.',
    title: 'Iterative Build + RAGAS Evals',
    detail: 'Weekly demos with measurable retrieval & accuracy benchmarks.'
  },
  {
    step: '03.',
    title: 'Production Handover',
    detail: 'Full deployment, documentation, and 100% source-code ownership.'
  }
];

export const FAQ_ITEMS = [
  {
    q: 'Typical Project Timeline',
    a: 'Focused AI agents or RAG MVPs typically ship in 1–2 weeks; multi-workflow LangGraph systems with eval harnesses and Docker deployment usually take 2–4 weeks.'
  },
  {
    q: 'Data Privacy & On-Prem/Docker Deployment',
    a: 'Your documents, vectors, and API keys stay inside your VPC, Docker stack, or preferred LLM provider. Nothing is shared across clients or used for public training.'
  },
  {
    q: 'Source Code Ownership',
    a: '100%. You receive the full Python repository, environment templates, evaluation scripts, and runbooks with zero agency lock-in or recurring wrapper fees.'
  },
  {
    q: 'Post-Launch Support',
    a: 'Every handover includes a stabilization window for prompt/retrieval tuning, bug fixes, and async Slack/WhatsApp guidance—plus optional retainer monitoring.'
  }
];

export const PROJECTS = [
  {
    id: 'competitrack-ai',
    title: 'CompetiTrack AI',
    domain: 'Agentic AI',
    roi: '24/7 automated price & stock delta alerts',
    architectureNote: 'Stateful LangGraph loop + Playwright headless scraper + FastAPI trigger',
    summary: 'Monitors competitor storefronts and emits structured change alerts without manual spreadsheets.',
    thumbnail: '/images/competitrack-terminal.webp',
    stack: ['Python', 'LangGraph', 'Playwright', 'FastAPI'],
    demoUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7488268158206627841/',
    repoUrl: 'https://github.com/mfayazkhan50-AI/competitrack-ai'
  },
  {
    id: 'bizbrain',
    title: 'BizBrain',
    domain: 'RAG',
    roi: 'Citation-backed answers across SOPs & PDFs',
    architectureNote: 'ChromaDB + BM25 hybrid retrieval gated by RAGAS faithfulness checks',
    summary: 'Combines semantic and lexical search inside Docker so teams get verifiable answers fast.',
    thumbnail: '/images/bizbrain-chat.webp',
    stack: ['FastAPI', 'ChromaDB', 'BM25', 'RAGAS', 'Docker'],
    demoUrl: 'https://youtu.be/3Hel8uL5V04',
    repoUrl: 'https://github.com/mfayazkhan50-AI/BizBrain'
  },
  {
    id: 'clinicflow-ai',
    title: 'ClinicFlow AI',
    domain: 'Agentic AI',
    roi: 'After-hours intake & SQLite slot booking',
    architectureNote: 'Intent-routed LangGraph state + grounded clinic RAG + Pydantic DB writes',
    summary: 'Answers routine clinic FAQs and persists validated bookings into a staff dashboard.',
    thumbnail: '/images/clinicflow-dashboard.svg',
    darkFrame: true,
    stack: ['LangGraph', 'FastAPI', 'ChromaDB', 'SQLite'],
    demoData: true,
    repoUrl: 'https://github.com/mfayazkhan50-AI'
  },
  {
    id: 'urdugpt',
    title: 'UrduGPT',
    domain: 'LLM Fine-Tuning',
    roi: 'Natural Urdu instruction fluency on limited VRAM',
    architectureNote: 'Two-stage PEFT LoRA SFT followed by TRL Direct Preference Optimization',
    summary: 'Open-weight alignment workflow focused on Urdu instruction following and tone.',
    visual: 'urdu',
    stack: ['PyTorch', 'LoRA', 'SFT', 'DPO'],
    repoUrl: 'https://github.com/mfayazkhan50-AI/UrduGPT'
  }
];