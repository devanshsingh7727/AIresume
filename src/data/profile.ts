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
    'I’m an AI engineer in Dublin. I build AI products end to end: the app, the backend, the AI itself, and the servers it runs on.',
  summary:
    '5+ years shipping production AI systems, mobile apps and cloud infrastructure. MSc in Artificial Intelligence, First Class Honours (1.1), National College of Ireland.',
};

export const proof = [
  { value: '1st', label: 'Citi Upstart Global', note: 'SENTINEL Protocol' },
  { value: '#31', label: 'ProductHunt', note: 'Radiq launch day' },
  { value: '500+', label: 'Employees using the RAG assistant', note: 'Deloitte USI' },
  { value: '1,000+', label: 'Daily transactions', note: 'AI marketplace, MadvIT' },
];

export interface Item {
  title: string;
  meta: string;
  text: string;
  link?: { href: string; label: string };
}

export interface Layer {
  id: string;
  n: string;
  word: string;
  what: string; // plain-English label
  line: string;
  bg: string;
  ink: string;
  mute: string;
  object: string;
  alt: string;
  items: Item[];
}

// The concept: a descent through the stack. Every fact below comes from cv.md / profile.yml.
export const layers: Layer[] = [
  {
    id: 'interface',
    n: '01',
    word: 'INTERFACE',
    what: 'What you see',
    line: 'The part people see and touch.',
    bg: '#D5FF3F',
    ink: '#0B0B0B',
    mute: 'rgba(11,11,11,0.7)',
    object: 'interface',
    alt: 'A smartphone',
    items: [
      {
        title: 'Radiq',
        meta: '#31 on ProductHunt · Balderton Launched',
        text: 'A desktop app for macOS and Windows that watches how you work, spots the tasks you repeat, and offers to automate them. It runs on your machine, and nothing leaves unless you send it. I am the CTO.',
        link: { href: 'https://www.producthunt.com/products/radiq?launch=radiq', label: 'ProductHunt' },
      },
      {
        title: 'LocalLLMChat',
        meta: 'Runs on the phone',
        text: 'A quantised model and RAG run fully on-device, so the documents never leave it. About 1.5 s median response across 3 test devices.',
        link: { href: 'https://github.com/ai-engineer-devansh-singh/localllmchat', label: 'Source' },
      },
      {
        title: 'React Native on both stores',
        meta: 'ValueCoders',
        text: 'Bundle optimisation and Hermes tuning, aimed at low-end devices, cut end-user load times by 30%.',
      },
    ],
  },
  {
    id: 'services',
    n: '02',
    word: 'SERVICES',
    what: 'What it talks to',
    line: 'The part that talks to everything else.',
    bg: '#FFD21F',
    ink: '#0B0B0B',
    mute: 'rgba(11,11,11,0.72)',
    object: 'services',
    alt: 'A tangle of network cables',
    items: [
      {
        title: 'AI digital-asset marketplace',
        meta: '1,500+ users at launch · 1,000+ daily transactions',
        text: 'Owned the architecture end to end: Node.js and NestJS microservices on PostgreSQL and a Redis Cluster, with Kafka event streaming. Led a team of 6 (MadvIT).',
      },
      {
        title: 'Secure APIs at scale',
        meta: '10,000+ daily transactions · 50,000+ users',
        text: 'REST APIs with OAuth 2.0 / OIDC, SAML SSO and RBAC for enterprise authentication (ValueCoders).',
      },
      {
        title: 'BuildaCopilot',
        meta: '50+ secure APIs',
        text: 'An agent marketplace: JWT auth, rate limiting, token-based metering, MCP-compliant tool interfaces, PayPal payments, deployed on Azure.',
        link: { href: 'https://buildacopilot.com', label: 'buildacopilot.com' },
      },
    ],
  },
  {
    id: 'intelligence',
    n: '03',
    word: 'INTELLIGENCE',
    what: 'What decides',
    line: 'The part that makes the decisions.',
    bg: '#FF7A2F',
    ink: '#0B0B0B',
    mute: 'rgba(11,11,11,0.72)',
    object: 'intelligence',
    alt: 'A pocket-watch movement',
    items: [
      {
        title: 'Enterprise RAG assistant',
        meta: '500+ employees · hours to seconds',
        text: 'Policy retrieval with LangChain, GPT-4 and pgvector at Deloitte, with MLflow tracking retrieval quality.',
      },
      {
        title: 'LLM metadata pipeline',
        meta: 'Replaced 40% of manual onboarding',
        text: 'GPT-4 and LangChain in production at MadvIT, making seller listings 3× faster to create.',
      },
    ],
  },
  {
    id: 'evidence',
    n: '04',
    word: 'EVIDENCE',
    what: 'What proves it',
    line: 'The part that proves it works.',
    bg: '#2B3BFF',
    ink: '#FFFFFF',
    mute: 'rgba(255,255,255,0.78)',
    object: 'evidence',
    alt: 'A stethoscope',
    items: [
      {
        title: 'A/B-validated recommendations',
        meta: '+25% cross-sell · +18% retention',
        text: 'Recommendation and segmentation models for a global D2C commerce platform, shipped behind custom bucketing and feature flags (Deloitte).',
      },
    ],
  },
  {
    id: 'infra',
    n: '05',
    word: 'INFRA',
    what: 'What keeps it running',
    line: 'The part that keeps it running.',
    bg: '#0B0B0B',
    ink: '#F1EDE4',
    mute: 'rgba(241,237,228,0.74)',
    object: 'infra',
    alt: 'A shipping container',
    items: [
      {
        title: '72 hours, 12+ defects',
        meta: 'Top Quarterly Performance, Deloitte USI',
        text: 'Unblocked a major release during a critical framework migration, restored SEO-safe rendering and lifted Core Web Vitals by about 30%.',
      },
      {
        title: 'Terraform and Kubernetes',
        meta: 'CI/CD · multi-environment',
        text: 'Stabilised pipelines and containerised deployments at Deloitte. Terraform-managed environments and Prometheus and Grafana observability at Radiq.',
      },
      {
        title: 'Regulated by design',
        meta: 'HIPAA · AES-256 · TLS 1.3',
        text: 'Encryption at rest and in transit plus audit logging for clinical governance (Medinova AI).',
      },
    ],
  },
];

// "The key decision" lines are paraphrased from cv.md / article-digest.md only.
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
    org: 'Radiq',
    place: 'Remote',
    title: 'CTO',
    points: [
      'Desktop AI that spots the tasks you repeat and offers to automate them, running on your machine; #31 on ProductHunt, selected for Balderton Launched.',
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
      'LLM metadata pipeline that replaced 40% of manual onboarding work; led a team of 6.',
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
  '#31 on ProductHunt: Radiq launch day',
  'Top Quarterly Performance recognition, Deloitte USI',
  'Erasmus+ Blended Intensive Programme, ICAM Toulouse (Jun–Jul 2026)',
  'Published at ICSMDI 2023: blockchain and smart contracts review',
];

export interface Step {
  when: string;
  org: string;
  title: string;
  result: string;
  layers: number[]; // indexes into `layers` this role touched
  more: string[];
}

// The story, oldest first. `layers` colours each role by what it touched.
export const path: Step[] = [
  {
    when: '2021',
    org: 'ValueCoders',
    title: 'Associate Software Developer',
    result: 'Shipped apps and APIs for 50,000+ users and cut load times by 30%.',
    layers: [0, 1],
    more: [
      'Secure REST APIs handling 10,000+ daily transactions, with OAuth 2.0 / OIDC, SAML SSO and RBAC.',
      'React Native apps on the App Store and Play Store, tuned for low-end devices.',
      'GPT-powered chatbot and real-time translation across three production projects.',
    ],
  },
  {
    when: '2024',
    org: 'MadvIT Solutions',
    title: 'Senior Software Engineer',
    result: 'Led a team of 6 on an AI marketplace: 1,500+ users, 1,000+ daily transactions.',
    layers: [1, 2],
    more: [
      'Node.js / NestJS microservices on PostgreSQL and Redis Cluster, with Kafka event streaming.',
      'An LLM pipeline that replaced 40% of manual onboarding work.',
      'Airflow and dbt pipelines feeding a BigQuery analytics warehouse.',
    ],
  },
  {
    when: '2025',
    org: 'Deloitte USI',
    title: 'Consultant, Software Development',
    result: 'Built a RAG assistant used by 500+ colleagues, and fixed 12+ blocking bugs in 72 hours.',
    layers: [2, 3, 4],
    more: [
      'LangChain, GPT-4 and pgvector policy assistant: answers in seconds instead of hours.',
      '+25% cross-sell and +18% retention from A/B-validated recommendation models.',
      'Top Quarterly Performance recognition for the 72-hour defect sprint.',
    ],
  },
  {
    when: '2025',
    org: 'National College of Ireland, Dublin',
    title: 'MSc in Artificial Intelligence',
    result: 'First Class Honours (1.1). Thesis: clinical question answering for migraine.',
    layers: [2, 3],
    more: ['Modules include Machine Learning, Engineering & Evaluating AI, Intelligent Agents, and Data Governance & Ethics.'],
  },
  {
    when: 'Nov 2025',
    org: 'Medinova AI',
    title: 'Founding AI Engineer',
    result: 'A patient medical passport app with HIPAA-grade security. 3rd at Citi Upstart Dragon’s Den.',
    layers: [0, 4],
    more: [
      'React Native app with offline sync for clinics with unreliable connectivity.',
      'AES-256 at rest, TLS 1.3 in transit, and audit logging for clinical governance.',
    ],
  },
  {
    when: 'Jan 2026',
    org: 'Radiq',
    title: 'CTO',
    result: 'CTO of a desktop app that spots the tasks you repeat and offers to automate them. #31 on ProductHunt, selected for Balderton Launched.',
    layers: [0, 1, 2, 4],
    more: [
      'Runs on your machine on macOS and Windows: nothing leaves unless you send it, and uninstalling deletes everything.',
      'Owned frontend, backend, AI integration and Terraform deployment pipelines.',
      'OAuth 2.0 / OIDC SSO, AES-256 and TLS 1.3, with Prometheus and Grafana observability.',
    ],
  },
  {
    when: 'Jun 2026',
    org: 'TwentyFour26, San Francisco (remote)',
    title: 'AI Engineering Intern',
    result: 'AI that reads CAD files to check whether a part can actually be machined.',
    layers: [2, 3],
    more: [
      'Python pipelines extracting geometric features (holes, pockets, slots) from CAD/STEP files.',
      'Design-for-manufacturability checks that flag thin walls, deep pockets and inaccessible geometry.',
    ],
  },
];

export const lookingFor = 'AI/ML Engineer · Full Stack AI Engineer · GenAI Engineer';
