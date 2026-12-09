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
  index: string;
  title: string;
  ghost: string;
  kicker: string;
  accent: string;
  glow: string;
  frames: number;
  blurb: string;
  points: string[];
  stack: string[];
  link?: { href: string; label: string };
}

export const chapters: Chapter[] = [
  {
    id: 'sentinel',
    index: '01',
    title: 'SENTINEL Protocol',
    ghost: 'SENTINEL',
    kicker: '1st Prize, Citi Upstart Global',
    accent: '#3dff9a',
    glow: 'rgba(25, 230, 140, 0.34)',
    frames: 48,
    blurb: 'Real-time multi-agent sepsis detection with a clinician always in the loop.',
    points: [
      'A deliberating council of four specialist agents (clinical rules, XGBoost predictor, TF-IDF narrative analyst, carbon budget controller) plus an orchestrator with 3-stage cross-examination.',
      'Colour-coded GREEN / YELLOW / RED alerts with per-agent reasoning, degrading safely to deterministic rules if the AI is offline.',
      'Tiered inference: 80% of routine cases handled by lightweight rules, large-model deliberation reserved for the ambiguous ones.',
    ],
    stack: ['Python', 'FastAPI', 'WebSocket', 'XGBoost', 'scikit-learn', 'xAI Grok'],
  },
  {
    id: 'myradiq',
    index: '02',
    title: 'MyRadiq',
    ghost: 'MYRADIQ',
    kicker: '#31 on ProductHunt · Balderton Launched',
    accent: '#a48bff',
    glow: 'rgba(120, 90, 255, 0.36)',
    frames: 48,
    blurb: 'AI product intelligence that improves PM and developer communication.',
    points: [
      'Founded and shipped it on iOS and Android with React Native, from prototype to public release.',
      'LLM insight generation and natural-language queries over development data with vector retrieval, so product managers get answers without engineering support.',
      'OAuth 2.0 / OIDC SSO, AES-256 at rest, TLS 1.3 in transit, Terraform-managed environments, Prometheus and Grafana observability.',
    ],
    stack: ['Next.js', 'Node.js', 'React Native', 'MongoDB', 'PostgreSQL', 'Pinecone', 'Terraform'],
    link: { href: 'https://producthunt.com/posts/myradiq', label: 'View on ProductHunt' },
  },
  {
    id: 'copilot',
    index: '03',
    title: 'BuildaCopilot',
    ghost: 'COPILOT',
    kicker: 'AI agent marketplace',
    accent: '#ffb23d',
    glow: 'rgba(255, 150, 20, 0.34)',
    frames: 48,
    blurb: 'Build, publish and monetise LLM-powered copilots.',
    points: [
      '50+ secure APIs with JWT, OAuth 2.0, rate limiting and token-based metering.',
      'Streaming chat with real-time agent orchestration and MCP-compliant tool interfaces.',
      'PayPal payments, Azure deployment, Terraform-managed Docker containers.',
    ],
    stack: ['Next.js', 'Node.js', 'MongoDB', 'LangChain', 'OpenAI API', 'Azure', 'Docker'],
    link: { href: 'https://buildacopilot.com', label: 'Visit buildacopilot.com' },
  },
  {
    id: 'localllm',
    index: '04',
    title: 'LocalLLMChat',
    ghost: 'LOCAL-LLM',
    kicker: 'On-device LLM + RAG',
    accent: '#5fd8ff',
    glow: 'rgba(60, 200, 255, 0.30)',
    frames: 48,
    blurb: 'Private by construction: the model and the documents never leave the phone.',
    points: [
      'Quantised inference (ONNX Runtime, int4/int8, GGUF) fully on-device for offline chat and document Q&A.',
      'On-device RAG with local embeddings, vector retrieval and multi-format ingestion.',
      '~1.5 s median response across 3 test devices via runtime tuning and speculative decoding.',
    ],
    stack: ['React Native', 'TypeScript', 'ONNX Runtime', 'SQLite vectors'],
    link: {
      href: 'https://github.com/ai-engineer-devansh-singh/localllmchat',
      label: 'Source on GitHub',
    },
  },
  {
    id: 'thesis',
    index: '05',
    title: 'Clinical QA for Migraine',
    ghost: 'THESIS',
    kicker: 'MSc thesis',
    accent: '#ff6ec7',
    glow: 'rgba(255, 70, 180, 0.32)',
    frames: 48,
    blurb: 'Retrieval that understands clinical nuance, not just keywords.',
    points: [
      'Fine-tuned ClinicalBERT assertion classifier, an ICHD-3 temporal knowledge graph and GraphSAGE learned retrieval.',
      'A 150-question verified benchmark and a Clinical Reliability Score covering correctness, clinical safety, source attribution and confidence calibration.',
    ],
    stack: ['Python', 'PyTorch', 'ClinicalBERT', 'GraphSAGE', 'Knowledge graphs'],
  },
];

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

export const marquee = [
  'LLMs', 'Multi-agent systems', 'RAG', 'React Native', 'Next.js', 'Kubernetes', 'Terraform', 'Knowledge graphs', 'On-device inference', 'Observability',
];
