// Source of truth: career-ops/cv.md + config/profile.yml (copied, not linked).
// Only claims present in those files belong here. No invented metrics.

export const person = {
  name: 'Devansh Singh',
  first: 'DEVANSH',
  last: 'SINGH',
  role: 'Full Stack AI Engineer',
  location: 'Dublin, Ireland',
  email: 'devanshsingh.ireland@gmail.com',
  linkedin: 'https://www.linkedin.com/in/iamdevanshsingh/',
  github: 'https://github.com/ai-engineer-devansh-singh/',
  cv: '/DevanshSingh_Resume.pdf',
  headline:
    'I ship production LLM features, agentic platforms and the full-stack systems around them, from model to deployed product.',
  summary:
    '5+ years shipping production AI systems, mobile apps and cloud infrastructure. MSc in Artificial Intelligence, First Class Honours (1.1), National College of Ireland.',
};

export const proof = [
  { value: '1st', label: 'Citi Upstart Global', note: 'SENTINEL Protocol' },
  { value: '#31', label: 'ProductHunt', note: 'MyRadiq launch day' },
  { value: '500+', label: 'Employees using the RAG assistant', note: 'Deloitte USI' },
  { value: '1,000+', label: 'Daily transactions', note: 'AI marketplace, MadvIT' },
];

export interface Chapter {
  id: string;
  title: string;
  kicker: string;
  accent: string;
  glow: string;
  frames: number;
  blurb: string;
  body: string;
  stack: string[];
  link?: { href: string; label: string };
}

// The one pinned, scroll-scrubbed moment (generated with OpenMontage).
export const launch: Chapter = {
  id: 'myradiq',
  title: 'MyRadiq',
  kicker: '#31 on ProductHunt · Balderton Launched',
  accent: '#a48bff',
  glow: 'rgba(120, 90, 255, 0.36)',
  frames: 48,
  blurb: 'Product managers ask in plain language and get answers from development data.',
  body:
    'Founded and shipped on iOS and Android with React Native, from prototype to public release. LLM insight generation and vector retrieval mean answers come without an engineer in the loop. It launched at #31 on ProductHunt and earned a place in Balderton Launched, Balderton Capital’s founder cohort.',
  stack: ['Next.js', 'Node.js', 'React Native', 'MongoDB', 'PostgreSQL', 'Pinecone', 'Terraform'],
  link: { href: 'https://producthunt.com/posts/myradiq', label: 'View on ProductHunt' },
};

export interface Card {
  id: string;
  title: string;
  kicker: string;
  accent: string;
  body: string;
  stack: string[];
  link?: { href: string; label: string };
}

export const also: Card[] = [
  {
    id: 'copilot',
    title: 'BuildaCopilot',
    kicker: 'AI agent marketplace',
    accent: '#ffb23d',
    body: 'Build, publish and monetise LLM-powered copilots. 50+ secure APIs (JWT, OAuth 2.0, rate limiting, token-based metering), streaming chat with real-time agent orchestration and MCP-compliant tool interfaces, PayPal payments, Azure deployment.',
    stack: ['Next.js', 'Node.js', 'LangChain', 'Azure', 'Docker'],
    link: { href: 'https://buildacopilot.com', label: 'buildacopilot.com' },
  },
  {
    id: 'localllm',
    title: 'LocalLLMChat',
    kicker: 'On-device LLM + RAG',
    accent: '#5fd8ff',
    body: 'Private by construction: quantised inference (ONNX Runtime, int4/int8, GGUF) runs fully on the device, with on-device RAG over local documents. About 1.5 s median response across 3 test devices, via runtime tuning and speculative decoding.',
    stack: ['React Native', 'TypeScript', 'ONNX Runtime', 'SQLite vectors'],
    link: { href: 'https://github.com/ai-engineer-devansh-singh/localllmchat', label: 'Source on GitHub' },
  },
];

// "The hard call" lines are paraphrased from cv.md / article-digest.md only.
export const sentinelCopy = {
  kicker: '1st Prize, Citi Upstart Global',
  title: 'SENTINEL Protocol',
  body: 'Real-time sepsis detection where a council of four specialist agents (clinical rules, an XGBoost predictor, a TF-IDF narrative analyst and a carbon budget controller) is cross-examined by an orchestrator, with a clinician always in the loop.',
  hardCall:
    'Most cases don’t need a large model. Lightweight deterministic rules handle about 80% of routine cases and the large model only deliberates on the ambiguous ones, so alerts stay sub-second and the system keeps working if the AI is offline.',
  stack: ['Python', 'FastAPI', 'WebSocket', 'XGBoost', 'scikit-learn', 'xAI Grok'],
};

export const thesisCopy = {
  kicker: 'MSc thesis',
  title: 'Clinical QA for migraine',
  body: 'A question-answering system for migraine diagnosis and treatment, evaluated on a 150-question verified benchmark.',
  hardCall:
    'Generic RAG blurs clinical nuance. Whether a symptom is present, ruled out or only possible is encoded in the retrieval structure itself, not left to the language model to guess.',
  stack: ['Python', 'PyTorch', 'ClinicalBERT', 'GraphSAGE', 'Knowledge graphs'],
  steps: [
    { name: 'Assertion classifier', detail: 'Fine-tuned ClinicalBERT labels each statement: present, absent, possible, conditional or negated.' },
    { name: 'Temporal knowledge graph', detail: 'Built from ICHD-3: symptoms, diagnoses, treatments and contraindications, linked by precedes, co-occurs and excludes.' },
    { name: 'GraphSAGE retrieval', detail: 'Learned embeddings over the graph, so candidates are scored by graph proximity plus assertion and temporal relevance.' },
    { name: 'Dual-mode answer', detail: 'Extract an answer with a citation from graph evidence, or generate one grounded in retrieved context when the graph is not enough.' },
    { name: 'Clinical Reliability Score', detail: 'Judges correctness, clinical safety, source attribution and confidence calibration.' },
  ],
};

export interface Role {
  when: string;
  org: string;
  place: string;
  title: string;
  points: string[];
}

export const experience: Role[] = [
  {
    when: 'Jun – Aug 2026',
    org: 'TwentyFour26',
    place: 'San Francisco, remote',
    title: 'AI Engineering Intern',
    points: [
      'Python pipelines turning CAD/STEP files into geometric features (holes, pockets, slots, faces, edges).',
      'Design-for-manufacturability checks that flag deep pockets, thin walls and inaccessible geometry; AI-assisted quotation prototypes.',
    ],
  },
  {
    when: 'Jan 2026 – now',
    org: 'MyRadiq',
    place: 'Remote',
    title: 'Founding Engineer',
    points: [
      'AI product intelligence platform on iOS, Android and web; #31 on ProductHunt, selected for Balderton Launched.',
      'Owned frontend, backend, AI integration and Terraform deployment pipelines.',
    ],
  },
  {
    when: 'Nov 2025 – Apr 2026',
    org: 'Medinova AI',
    place: 'Remote',
    title: 'Founding AI Engineer',
    points: [
      'Patient medical passport and AI-assisted booking with HIPAA-compliant handling and audit logging.',
      'React Native app with offline sync for intermittent connectivity; 3rd place at Citi Upstart Dragon’s Den.',
    ],
  },
  {
    when: 'Mar – Sep 2025',
    org: 'Deloitte USI',
    place: 'India',
    title: 'Consultant, Software Development',
    points: [
      'Enterprise RAG assistant (LangChain, GPT-4, pgvector) used by 500+ employees, cutting answer time from hours to seconds.',
      '12+ production-blocking defects resolved in 72 hours during a framework migration; Core Web Vitals up ~30%.',
      '+25% cross-sell conversions and +18% retention from A/B-validated recommendation models.',
    ],
  },
  {
    when: 'Jun 2024 – Feb 2025',
    org: 'MadvIT Solutions',
    place: 'Noida',
    title: 'Senior Software Engineer',
    points: [
      'AI digital-asset marketplace: 1,500+ users at launch, 1,000+ daily transactions on a Kafka-backed microservice backend.',
      'LLM metadata pipeline that replaced 40% of manual onboarding work; led a team of 3.',
    ],
  },
  {
    when: 'Jan 2021 – Jun 2024',
    org: 'ValueCoders',
    place: 'Gurgaon',
    title: 'Associate Software Developer',
    points: [
      'Secure REST APIs handling 10,000+ daily transactions for apps serving 50,000+ users.',
      'React Native apps on both stores; end-user load times reduced 30%.',
    ],
  },
];

export const skills: { group: string; items: string }[] = [
  { group: 'Languages', items: 'Python, TypeScript, JavaScript, SQL, Bash' },
  { group: 'GenAI & agents', items: 'OpenAI GPT-4, Anthropic Claude, Llama 3, LangChain, multi-agent orchestration, MCP, RAG, vLLM, ONNX Runtime, quantisation' },
  { group: 'ML', items: 'PyTorch, scikit-learn, XGBoost, TensorFlow, ClinicalBERT, GraphSAGE, knowledge graphs, fine-tuning' },
  { group: 'Retrieval & data', items: 'Pinecone, Qdrant, Weaviate, pgvector, Elasticsearch, Airflow, dbt, BigQuery, Kafka' },
  { group: 'Backend', items: 'Node.js, NestJS, FastAPI, GraphQL, gRPC, PostgreSQL, MongoDB, Redis, microservices' },
  { group: 'Frontend & mobile', items: 'React, Next.js, Angular, React Native, Expo, Core Web Vitals, offline sync' },
  { group: 'Cloud & MLOps', items: 'AWS, Azure, GCP, Docker, Kubernetes, Terraform, GitHub Actions, MLflow, Prometheus, Grafana' },
  { group: 'Security', items: 'OAuth 2.0, OIDC, SAML, JWT, RBAC, AES-256, TLS 1.3, GDPR, HIPAA' },
];

export const education = [
  { when: '2025 – 2026', what: 'MSc Artificial Intelligence', where: 'National College of Ireland, Dublin', note: 'First Class Honours (1.1)' },
  { when: '2021 – 2023', what: 'M.Tech Computer Science', where: 'Dronacharya College of Engineering', note: 'First Class Honours' },
  { when: '2017 – 2021', what: 'B.Tech Computer Science & IT', where: 'Dronacharya College of Engineering', note: 'First Class Honours' },
];

export const certifications = [
  'AWS Certified Cloud Practitioner',
  'Microsoft Azure AI Fundamentals (AI-900)',
  'Google Cloud Digital Leader',
  'McKinsey Forward Programme',
];

export const achievements = [
  '1st Prize, Citi Upstart Global: SENTINEL Protocol',
  '3rd Position, Citi Upstart Dragon’s Den: Medinova AI',
  'Selected for Balderton Launched (Balderton Capital)',
  '#31 on ProductHunt: MyRadiq launch day',
  'Top Quarterly Performance recognition, Deloitte USI',
  'Erasmus+ Blended Intensive Programme, ICAM Toulouse (Jun–Jul 2026)',
  'Published at ICSMDI 2023: blockchain and smart contracts review',
];
