const rawSiteUrl = import.meta.env.VITE_SITE_URL || 'https://mfayazkhan.vercel.app';
export const BOOKING_URL = import.meta.env.VITE_BOOKING_URL || '';
export const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || '';
export const WHATSAPP_URL = import.meta.env.VITE_WHATSAPP_URL || '';
export const SITE_URL = rawSiteUrl.endsWith('/') ? rawSiteUrl.slice(0, -1) : rawSiteUrl;

export const OS_META = {
  name: 'Fayaz Khan',
  version: 'AI Systems',
  runtime: 'Python 3.12 · LangGraph · FastAPI',
  node: 'ISB-PKT'
};

export const PROFILE = {
  name: 'Muhammad Fayaz Khan',
  shortName: 'Fayaz Khan',
  tagline: 'Python AI Agent Engineer',
  title: 'Custom Python AI Agent & RAG Systems Engineer',
  availability: 'Available for select projects',
  timezoneOverlap: 'Async-first workflow · 4+ hrs daily overlap for US/EU teams',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'muhammadfayazkhan50@gmail.com',
  whatsappUrl: WHATSAPP_URL,
  linkedin: 'https://linkedin.com/in/mfayazkhan-ai',
  github: 'https://github.com/mfayazkhan50-AI',
  location: 'Islamabad, Pakistan',
  timezone: 'PKT (UTC+5)',
  photo: '/images/fayaz-profile-cutout.webp',
  intro:
    'I engineer custom Python AI agents, evaluated RAG pipelines, and production FastAPI backends for SaaS founders and technical teams.',
  bio: [
    'I am Muhammad Fayaz Khan, an independent AI Systems Engineer based in Islamabad, Pakistan. I architect and ship custom Python AI agents, hybrid RAG knowledge assistants, and FastAPI backends using LangGraph, LangChain, and modern vector databases.',
    'Instead of fragile no-code glue, I build deterministic, code-first systems with explicit tool permissions, structured Pydantic outputs, RAGAS retrieval evaluation, and complete source-code handoff so you own every line running in production.',
    'Beyond agent engineering, my work spans open-source LLM fine-tuning (SFT + DPO with LoRA) such as UrduGPT, and I participated in the FortyGuard Full-Stack AI Development Hackathon.'
  ]
};

export const SEO_PAGES = {
  home: {
    title: 'Muhammad Fayaz Khan | Custom Python AI Agents & RAG Engineer',
    description:
      'Independent Python AI Systems Engineer building custom LangGraph agents, hybrid RAG systems, and FastAPI backends.'
  },
  services: {
    title: 'Services | Muhammad Fayaz Khan',
    description:
      'Custom Python AI agents, evaluated RAG knowledge assistants, and FastAPI LLM backend engineering.'
  },
  projects: {
    title: 'Projects & Architecture | Muhammad Fayaz Khan',
    description:
      'Inspect deployed AI agent workflows, hybrid RAG pipelines, and LLM fine-tuning architectures with demos and repositories.'
  },
  about: {
    title: 'About | Muhammad Fayaz Khan',
    description:
      'Engineering background, principles, and verifiable AI systems built by Muhammad Fayaz Khan.'
  },
  contact: {
    title: 'Scope Your Project | Muhammad Fayaz Khan',
    description:
      'Submit a 2-minute brief for a custom Python AI agent, RAG assistant, or FastAPI backend.'
  },
  notFound: {
    title: '404 Page Not Found | Muhammad Fayaz Khan',
    description: 'The requested route could not be found.'
  }
};

export const HOME_COPY = {
  heroBefore: 'I engineer ',
  heroHighlight: 'custom Python AI agents',
  heroAfter: ' that actually hold up in production.',
  heroSupporting:
    'Code-first LangGraph workflows, hybrid RAG pipelines with citations, and FastAPI backends — built directly by one engineer with 100% source-code ownership.',
  workCta: 'View Projects',
  servicesTitle: 'Focused AI engineering, built for production',
  servicesDescription:
    'No fragile no-code templates. Every engagement ships as clean Python architecture with explicit guardrails, tests, and full repository handoff.',
  whyEyebrow: 'WHY WORK WITH ME',
  whyTitle: 'Engineered for reliability, evals, and full ownership',
  processEyebrow: 'HOW I WORK',
  processTitle: 'From workflow spec to working Python code',
  aboutCardEyebrow: 'ABOUT ME',
  finalTitle: 'Have a workflow worth automating in Python?',
  finalDescription:
    'Share your use case, existing APIs, and constraints in a 2-minute brief — I will reply within 24 hours with honest technical feedback.'
};

export const CREDIBILITY_HIGHLIGHTS = [
  {
    eyebrow: 'HACKATHON',
    value: 'FortyGuard Full-Stack AI',
    label: 'Full-Stack AI Development Hackathon participant'
  },
  {
    eyebrow: 'OPEN SOURCE',
    value: 'Public GitHub Repos',
    label: 'Inspectable LangGraph, RAG & LoRA codebases',
    href: 'https://github.com/mfayazkhan50-AI'
  },
  {
    eyebrow: 'EVALUATED RAG',
    value: 'Hybrid + RAGAS Evals',
    label: 'ChromaDB + BM25 retrieval with inline citations'
  },
  {
    eyebrow: 'OWNERSHIP',
    value: '100% Source Code',
    label: 'Direct engineer · Clean Git repo & Docker handoff'
  }
];

export const SANDBOX_SCENARIOS = [
  {
    id: 'competitrack',
    command: 'competitrack.run("--target=shopify-sku-402")',
    label: 'Price Monitor Agent',
    module: 'competitrack-ai',
    nodes: [
      { id: 'trigger', name: 'Scheduler', tech: 'FastAPI' },
      { id: 'scrape', name: 'Playwright', tech: 'Headless' },
      { id: 'graph', name: 'Delta Node', tech: 'LangGraph' },
      { id: 'alert', name: 'Alert Sink', tech: 'Webhook' }
    ],
    logs: [
      { step: 0, tag: 'BOOT', text: 'Initializing LangGraph state for sku_402...' },
      { step: 1, tag: 'TOOL', text: 'Playwright fetched DOM snapshot (412ms) -> price=$79.00, stock=true' },
      { step: 2, tag: 'DIFF', text: 'Detected -14.1% competitor price drop ($92.00 -> $79.00)' },
      { step: 3, tag: 'EMIT', text: 'Dispatched structured Pydantic alert to Slack & dashboard.' }
    ],
    result: {
      status: 'ALERT_TRIGGERED',
      delta: '-14.1%',
      latency: '1.18s',
      confidence: '1.00 deterministic'
    }
  },
  {
    id: 'bizbrain',
    command: 'bizbrain.rag_query("SLA refund policy enterprise")',
    label: 'Hybrid RAG Search',
    module: 'bizbrain-rag',
    nodes: [
      { id: 'ingest', name: 'Query Parse', tech: 'Pydantic' },
      { id: 'hybrid', name: 'Hybrid Index', tech: 'Chroma+BM25' },
      { id: 'eval', name: 'RAGAS Gate', tech: 'Faithfulness' },
      { id: 'cite', name: 'Cited Answer', tech: 'FastAPI' }
    ],
    logs: [
      { step: 0, tag: 'QUERY', text: 'Normalizing query + extracting exact keywords [SLA, refund]...' },
      { step: 1, tag: 'RETR', text: 'Merged top-k semantic (ChromaDB) + lexical (BM25) chunks -> 4 hits' },
      { step: 2, tag: 'EVAL', text: 'RAGAS faithfulness=0.96, context_precision=0.94 (PASS)' },
      { step: 3, tag: 'CITE', text: 'Grounded response generated with inline citations [Policy_v4.pdf p.12].' }
    ],
    result: {
      status: 'GROUNDED_OK',
      citations: '2 sources',
      latency: '0.84s',
      faithfulness: '0.96 RAGAS'
    }
  },
  {
    id: 'clinicflow',
    command: 'clinicflow.schedule("Dental consult Thu 3pm")',
    label: 'Clinic Intake Agent',
    module: 'clinicflow-ai',
    nodes: [
      { id: 'intent', name: 'Intent Router', tech: 'LangGraph' },
      { id: 'faq', name: 'Clinic RAG', tech: 'ChromaDB' },
      { id: 'slot', name: 'Slot Check', tech: 'SQLite' },
      { id: 'book', name: 'Confirm API', tech: 'FastAPI' }
    ],
    logs: [
      { step: 0, tag: 'ROUTE', text: 'Classified intent: appointment_booking (after-hours intake)' },
      { step: 1, tag: 'RAG', text: 'Attached prep checklist from clinic_faq.md (verified chunk)' },
      { step: 2, tag: 'DB', text: 'Verified Thu 15:00 PKT slot open in SQLite bookings table' },
      { step: 3, tag: 'WRITE', text: 'Logged booking #CF-209 and returned confirmation payload.' }
    ],
    result: {
      status: 'SLOT_RESERVED',
      bookingId: '#CF-209',
      latency: '0.67s',
      handoff: 'Dashboard synced'
    }
  }
];

export const DEPENDENCY_MANIFEST = [
  { group: 'agents', packages: ['langgraph = "^0.2"', 'langchain = "^0.3"', 'groq / openai / gemini', 'playwright = "^1.48"'] },
  { group: 'retrieval', packages: ['chromadb = "^0.5"', 'rank-bm25 = "^0.2"', 'ragas = "^0.2"', 'sentence-transformers'] },
  { group: 'backend', packages: ['fastapi = "^0.115"', 'pydantic = "^2.9"', 'uvicorn / httpx', 'docker + sqlite/pg'] },
  { group: 'fine-tuning', packages: ['torch = "^2.4"', 'transformers', 'peft (LoRA)', 'trl (SFT + DPO)'] }
];

export const SERVICES = [
  {
    id: 'custom-ai-agents',
    moduleCode: 'AI Agents · LangGraph',
    title: 'Custom Python AI Agents',
    outcome: 'Automate multi-step operations by connecting LLMs directly to your APIs, databases, and internal workflows.',
    audience: 'SaaS founders and ops teams graduating from brittle no-code zaps.',
    deliverables: [
      'Workflow state-graph spec & explicit tool-permission boundaries',
      'Stateful Python / LangGraph agent with retries and structured Pydantic schemas',
      'Scenario test suite, clean Git repository, and setup documentation'
    ],
    technology: ['Python', 'LangGraph', 'FastAPI', 'OpenAI / Gemini / Groq'],
    faqs: [
      {
        question: 'Can the agent safely execute actions in our existing tools?',
        answer: 'Yes. Every tool call uses typed schema validation, scoped credentials, and optional human-in-the-loop approval checkpoints.'
      },
      {
        question: 'Do we get 100% ownership of the source code?',
        answer: 'Yes. You receive the full Python repository, environment template, and README with zero platform lock-in.'
      }
    ]
  },
  {
    id: 'rag-document-search',
    moduleCode: 'Knowledge Search · RAGAS',
    title: 'Evaluated RAG Assistants',
    outcome: 'Turn internal PDFs, SOPs, and docs into grounded answers with verifiable inline source citations.',
    audience: 'Teams that require high retrieval accuracy across manuals, policies, or customer docs.',
    deliverables: [
      'Document ingestion, smart chunking, and hybrid search (Vector + BM25)',
      'Strict grounding prompts with page/document citations',
      'Quantitative retrieval audit using RAGAS faithfulness & precision metrics'
    ],
    technology: ['FastAPI', 'ChromaDB', 'BM25', 'LangChain', 'RAGAS'],
    faqs: [
      {
        question: 'How do you prevent hallucinations on business documents?',
        answer: 'Hybrid retrieval catches both semantic intent and exact terms, paired with strict citation rules and RAGAS test suites.'
      },
      {
        question: 'Where is our private data stored?',
        answer: 'Directly inside your own database, cloud account, or Docker environment — never shared across tenants.'
      }
    ]
  },
  {
    id: 'backend-api-development',
    moduleCode: 'Production APIs · Docker',
    title: 'AI Backend & API Engineering',
    outcome: 'Ship fast, async FastAPI microservices that cleanly expose AI pipelines to your web app or SaaS.',
    audience: 'Founders who need a reliable REST/webhook layer around LLMs and external data.',
    deliverables: [
      'Typed FastAPI endpoints with Pydantic models and OpenAPI/Swagger docs',
      'Async execution, timeout/retry handling, and structured logging',
      'Dockerized container setup and clean deployment handoff'
    ],
    technology: ['Python', 'FastAPI', 'Pydantic', 'Docker', 'REST APIs'],
    faqs: [
      {
        question: 'Can you plug this into our existing Node/Next.js or Django app?',
        answer: 'Yes. The AI layer runs as an isolated FastAPI service communicating via clean JSON REST endpoints or webhooks.'
      },
      {
        question: 'Can we start with a narrow MVP before scaling?',
        answer: 'Yes. Starting with one high-leverage workflow lets us verify accuracy and ROI quickly.'
      }
    ]
  }
];

export const PROCESS_STEPS = [
  { code: 'STEP 01', title: 'Scope', description: 'Map exact inputs, API permissions, failure modes, and measurable acceptance tests before coding.' },
  { code: 'STEP 02', title: 'Architect & Code', description: 'Implement modular Python, LangGraph nodes, or hybrid RAG pipelines with typed schemas.' },
  { code: 'STEP 03', title: 'Evaluate', description: 'Stress-test tool calls, edge cases, and RAGAS retrieval metrics against realistic queries.' },
  { code: 'STEP 04', title: 'Handoff', description: 'Deliver clean source code, Docker/env setup guide, and a concise walkthrough.' }
];

export const WHY_WORK_WITH_ME = [
  {
    code: 'DIRECT',
    title: 'Direct engineer, zero outsourcing',
    description: 'You work directly with the person writing the Python, FastAPI, and LangGraph code from scoping to handoff.'
  },
  {
    code: 'EVALUATED',
    title: 'Measured RAG & agent reliability',
    description: 'Systems like BizBrain pair hybrid retrieval (ChromaDB + BM25) with RAGAS evaluation and verifiable source citations.'
  },
  {
    code: 'VERIFIABLE',
    title: 'Inspectable working systems',
    description: 'Featured projects include live video demos, interactive architecture breakdowns, and public GitHub repositories.'
  }
];

export const PROJECTS = [
  {
    id: 'competitrack-ai',
    moduleId: 'competitrack-ai',
    status: 'DEPLOYED DEMO',
    metric: 'Autonomous Delta Alerts',
    impactHighlight: 'Replaces repetitive manual competitor checks with automated 24/7 price & stock delta alerts.',
    title: 'CompetiTrack AI',
    featured: true,
    category: 'Agentic AI',
    tags: ['LangGraph Agent', 'Playwright', 'E-Commerce'],
    thumbnail: '/images/competitrack-terminal.webp',
    imageWidth: 1408,
    imageHeight: 768,
    stack: ['Python', 'LangGraph', 'Playwright', 'FastAPI', 'Streamlit', 'Groq'],
    summary: 'Autonomous monitoring agent that tracks competitor product pages and triggers structured alerts on price or stock changes.',
    problem: 'Manual competitor price and inventory checks across storefronts are slow, repetitive, and easy to miss during flash sales.',
    solution: 'Built a stateful LangGraph + Playwright scraping agent behind FastAPI that detects price/stock deltas and emits structured alerts.',
    demoUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7488268158206627841/',
    repoUrl: 'https://github.com/mfayazkhan50-AI/competitrack-ai',
    architecture: {
      overview: 'Stateful LangGraph monitoring loop decoupling headless browser scraping from LLM delta reasoning.',
      nodes: [
        { id: 'api', label: 'FastAPI Trigger', tech: 'FastAPI + Cron', role: 'Orchestration Entry', detail: 'Accepts target product URLs and threshold rules via typed Pydantic payloads, kicking off isolated monitoring runs.' },
        { id: 'browser', label: 'Playwright Worker', tech: 'Playwright Headless', role: 'Dynamic DOM Extraction', detail: 'Renders JavaScript-heavy storefronts cleanly to capture live price, discount, and stock-availability signals.' },
        { id: 'agent', label: 'LangGraph Delta Node', tech: 'LangGraph + Groq', role: 'Change Reasoning', detail: 'Compares fresh extractions against baseline state, filtering noise and formatting structured change summaries.' },
        { id: 'ui', label: 'Alert & Dashboard', tech: 'Streamlit UI', role: 'Operator Visibility', detail: 'Displays historical deltas, actionable competitor alerts, and run status in a clean monitoring interface.' }
      ]
    }
  },
  {
    id: 'bizbrain',
    moduleId: 'bizbrain-rag',
    status: 'RAGAS EVALUATED',
    metric: 'Hybrid Vector + BM25',
    impactHighlight: 'Turns dense internal PDFs & SOPs into instant, source-cited answers evaluated with RAGAS.',
    title: 'BizBrain',
    featured: true,
    category: 'RAG',
    tags: ['Hybrid RAG', 'RAGAS Eval', 'Docker'],
    thumbnail: '/images/bizbrain-chat.webp',
    imageWidth: 1408,
    imageHeight: 768,
    stack: ['FastAPI', 'ChromaDB', 'BM25', 'RAGAS', 'LangChain', 'Pydantic', 'Chainlit', 'Docker'],
    summary: 'Hybrid document-search assistant delivering grounded answers with inline source citations and RAGAS quality evaluation.',
    problem: 'Teams lose hours digging through internal PDFs and manuals, while pure vector search misses exact SKUs, clauses, and acronyms.',
    solution: 'Combined semantic embeddings (ChromaDB) with lexical BM25 retrieval inside a Dockerized FastAPI service audited via RAGAS.',
    demoUrl: 'https://youtu.be/3Hel8uL5V04',
    repoUrl: 'https://github.com/mfayazkhan50-AI/BizBrain',
    architecture: {
      overview: 'Dual-retrieval RAG architecture combining semantic similarity with exact keyword matching and automated RAGAS grading.',
      nodes: [
        { id: 'ingest', label: 'Doc Ingestion', tech: 'Recursive Chunker', role: 'Metadata Preservation', detail: 'Parses PDFs and manuals into overlapping chunks while preserving filename and page metadata for exact citations.' },
        { id: 'hybrid', label: 'Hybrid Retriever', tech: 'ChromaDB + BM25', role: 'Ensemble Search', detail: 'Runs vector similarity alongside BM25 lexical scoring so both conceptual queries and exact policy codes rank high.' },
        { id: 'eval', label: 'RAGAS Harness', tech: 'RAGAS Metrics', role: 'Quality Gate', detail: 'Evaluates faithfulness, answer relevancy, and context precision on benchmark questions to catch retrieval drift.' },
        { id: 'serve', label: 'FastAPI + Chainlit', tech: 'Docker Container', role: 'Cited Delivery', detail: 'Exposes a reproducible Dockerized API and chat frontend returning grounded answers with source references.' }
      ]
    }
  },
  {
    id: 'clinicflow-ai',
    moduleId: 'clinicflow-ai',
    status: 'FULL-STACK AGENT',
    metric: '24/7 Intake + SQLite',
    impactHighlight: 'Captures after-hours clinic inquiries automatically with validated SQLite appointment bookings.',
    title: 'ClinicFlow AI',
    featured: true,
    category: 'Agentic AI',
    tags: ['Booking Agent', 'Hybrid RAG', 'SQLite'],
    thumbnail: '/images/clinicflow-dashboard.svg',
    imageWidth: 1200,
    imageHeight: 675,
    stack: ['Python', 'FastAPI', 'LangGraph', 'ChromaDB', 'Hybrid Search', 'Groq', 'SQLite'],
    summary: 'Automated intake and FAQ agent that answers clinic questions and captures structured appointment bookings into a dashboard.',
    problem: 'Service businesses miss after-hours leads when no staff member is available to answer routine FAQs or log bookings.',
    solution: 'Engineered a LangGraph + hybrid RAG agent tied to SQLite and FastAPI to answer grounded FAQs and persist validated bookings.',
    demoData: true,
    architecture: {
      overview: 'Intent-routed conversational agent separating grounded knowledge lookup from structured database write tools.',
      nodes: [
        { id: 'router', label: 'Intent Router', tech: 'LangGraph State', role: 'Flow Control', detail: 'Distinguishes general clinic inquiries from appointment requests and maintains multi-turn intake state.' },
        { id: 'faq', label: 'Clinic Knowledge', tech: 'ChromaDB + BM25', role: 'Grounded FAQ', detail: 'Answers hours, services, and prep instructions strictly from verified clinic documentation.' },
        { id: 'tools', label: 'Booking Tool', tech: 'Pydantic + SQLite', role: 'Validated Writes', detail: 'Validates patient details and slot availability before writing confirmed booking rows into SQLite.' },
        { id: 'dash', label: 'Staff Dashboard', tech: 'FastAPI Backend', role: 'Operations View', detail: 'Surfaces captured bookings and conversation logs cleanly for front-desk staff follow-up.' }
      ]
    }
  },
  {
    id: 'urdugpt',
    moduleId: 'urdugpt-llm',
    status: 'OPEN SOURCE',
    metric: 'LoRA SFT + DPO',
    impactHighlight: 'Two-stage SFT + DPO alignment pipeline improving Urdu instruction fluency on constrained VRAM.',
    title: 'UrduGPT',
    featured: false,
    category: 'LLM Fine-Tuning',
    tags: ['Fine-Tuning', 'SFT + DPO', 'LoRA'],
    visualType: 'urdugpt-pipeline',
    stack: ['Python', 'PyTorch', 'Transformers', 'LoRA', 'TRL', 'DPO'],
    summary: 'Urdu instruction-following language model fine-tuned with LoRA supervised fine-tuning (SFT) and Direct Preference Optimization (DPO).',
    problem: 'General open-source LLMs frequently produce awkward phrasing or weak instruction adherence when responding in Urdu.',
    solution: 'Built a two-stage training pipeline applying parameter-efficient LoRA SFT followed by DPO preference alignment via Hugging Face TRL.',
    repoUrl: 'https://github.com/mfayazkhan50-AI/UrduGPT',
    architecture: {
      overview: 'Two-stage parameter-efficient alignment pipeline adapting an open-source base LLM for natural Urdu instruction following.',
      nodes: [
        { id: 'data', label: 'Urdu Corpus Prep', tech: 'Instruction + Pairs', role: 'Dataset Curation', detail: 'Formatted clean Urdu instruction-response samples for SFT and chosen/rejected preference pairs for DPO.' },
        { id: 'sft', label: 'Stage 1: LoRA SFT', tech: 'PyTorch + PEFT', role: 'Task Adaptation', detail: 'Trained low-rank adapters on top of frozen base weights to teach Urdu instruction format efficiently on limited VRAM.' },
        { id: 'dpo', label: 'Stage 2: DPO Align', tech: 'Hugging Face TRL', role: 'Preference Tuning', detail: 'Aligned tone, fluency, and helpfulness directly from preference pairs without needing a separate reward model.' },
        { id: 'eval', label: 'Inference Export', tech: 'Transformers', role: 'Reproducible Repo', detail: 'Published training notebooks, configs, and evaluation scripts openly on GitHub for reproducibility.' }
      ]
    }
  }
];

export const COMMAND_QA = [
  {
    id: 'qa-ownership',
    question: 'Do clients get full source-code ownership?',
    answer: 'Yes — 100%. Every project ships as a clean Git repository with Python source code, .env.example, and setup docs. Zero vendor lock-in.'
  },
  {
    id: 'qa-rag',
    question: 'How do you minimize RAG hallucinations?',
    answer: 'I pair hybrid retrieval (ChromaDB semantic + BM25 exact match) with strict grounding prompts, inline source citations, and RAGAS faithfulness scoring.'
  },
  {
    id: 'qa-timezone',
    question: 'How do you collaborate with US & EU teams?',
    answer: 'Async-first with clear Git/Loom updates plus 4+ hours of daily overlap for US Eastern and European business hours.'
  },
  {
    id: 'qa-start',
    question: 'What happens after I click Scope Your Project?',
    answer: 'You fill out a quick 2-minute brief with your workflow and tools. I reply within 24 hours with honest technical feedback and proposed scope.'
  }
];

export const CONTACT_OPTIONS = {
  projectTypes: ['Custom AI Agent', 'RAG Knowledge Assistant', 'FastAPI / LLM Backend', 'Workflow Automation', 'Other'],
  budgets: ['<$500', '$500-$1.5k', '$1.5k-$5k', '$5k+', 'Not sure yet'],
  timelines: ['As soon as possible', 'Within 1 month', 'Within 1-3 months', 'Flexible']
};

export function getHomeProofItems() {
  return [
    { title: 'AI Agent Workflows', projects: PROJECTS.filter((project) => project.category === 'Agentic AI') },
    { title: 'RAG Knowledge Systems', projects: PROJECTS.filter((project) => project.category === 'RAG') },
    { title: 'LLM Fine-Tuning', projects: PROJECTS.filter((project) => project.category === 'LLM Fine-Tuning') }
  ].filter((item) => item.projects.length > 0);
}