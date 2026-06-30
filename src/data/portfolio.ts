export type DestinationId =
  | 'overview'
  | 'core'
  | 'ai'
  | 'cloud'
  | 'software'
  | 'analytics'
  | 'research'
  | 'resume'
  | 'launch';

export type Vec3 = [number, number, number];

export interface Destination {
  id: DestinationId;
  label: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  position: Vec3;
  camera: Vec3;
  lookAt: Vec3;
  radius: number;
  color: string;
  accent: string;
  tags: string[];
  highlights: string[];
  body: string;
  planetStyle?: 'sun' | 'mercury' | 'earth' | 'mars' | 'jupiter' | 'moon' | 'saturn' | 'uranus' | 'venus';
}

export interface Project {
  id: string;
  destination: DestinationId;
  title: string;
  summary: string;
  stack: string[];
  features: string[];
  challenge: string;
  github: string;
  demo: string;
}

export const profile = {
  name: 'Jack Thompson',
  roles: 'AI Product Engineer | Cloud Developer | Data Platform Builder',
  heroRoles: 'AI Product Engineer - Cloud Developer - Data Platform Builder',
  location: 'Remote / Global',
  availability: 'Available for product, platform, and AI work',
  intro:
    'I design useful software systems across AI products, cloud platforms, analytics, and full-stack engineering.',
  email: 'hello@example.dev',
  github: 'https://github.com/example-user',
  linkedin: 'https://www.linkedin.com/in/example-user',
  resumeUrl: '/resume-placeholder.pdf',
};

export const destinations: Destination[] = [
  {
    id: 'overview',
    label: 'Solar System',
    eyebrow: 'Solar System Overview',
    title: "Jack's Technology Solar System",
    subtitle: 'Scroll from the Sun through each reusable technology planet',
    position: [0, 0, 0],
    camera: [-13.5, 10.8, 13.2],
    lookAt: [2.6, 0, 0],
    radius: 0,
    color: '#fff4bd',
    accent: '#60a5fa',
    tags: ['Scroll journey', 'Sun first', 'Planet by planet'],
    highlights: ['Solar-system style motion', 'One scroll brings you to the Sun', 'Each planet reveals a portfolio layer'],
    body:
      'Start outside the system and travel inward. The planets keep a calm orbital motion while the camera moves from the Sun to each technology world.',
  },
  {
    id: 'core',
    label: 'Sun',
    eyebrow: 'Landing',
    title: 'Jack Thompson',
    subtitle: 'AI Product Engineer - Cloud Developer - Data Platform Builder',
    position: [0, 0, 0],
    camera: [-4.6, 2.15, 10.5],
    lookAt: [0, 0, 0],
    radius: 1.25,
    color: '#fff4bd',
    accent: '#ff9f43',
    tags: ['AI', 'Product', 'Data', 'Cloud', 'Automation', 'React', 'Python', 'AWS'],
    highlights: ['Remote / Global', 'Reusable portfolio template', 'Cinematic technical storytelling'],
    body: profile.intro,
    planetStyle: 'sun',
  },
  {
    id: 'ai',
    label: 'AI Planet',
    eyebrow: 'LLMs and Machine Learning',
    title: 'AI Systems',
    subtitle: 'RAG workflows, agent tools, model evaluation, and vector search',
    position: [3.2, 0, 0],
    camera: [3.2, 1.55, 3.65],
    lookAt: [3.2, 0, 0],
    radius: 1.05,
    color: '#8a8178',
    accent: '#a78bfa',
    tags: ['RAG', 'LLMs', 'Agents', 'Vector search', 'Evaluation'],
    highlights: ['RAG Knowledge Assistant', 'Agent Evaluation Lab', 'Prompt quality checks'],
    body:
      'A Mercury-inspired AI world with retrieval paths, agent loops, and evaluation signals carved into the surface.',
    planetStyle: 'mercury',
  },
  {
    id: 'cloud',
    label: 'Cloud Planet',
    eyebrow: 'Cloud and Data Engineering',
    title: 'Cloud Pipelines',
    subtitle: 'Serverless jobs, data lakes, orchestration, and observability',
    position: [4.9, 0, 0],
    camera: [4.9, 1.45, 3.7],
    lookAt: [4.9, 0, 0],
    radius: 1.0,
    color: '#48d7e7',
    accent: '#38bdf8',
    tags: ['AWS', 'GCP', 'Airflow', 'dbt', 'BigQuery', 'S3'],
    highlights: ['Serverless Data Lake', 'Pipeline observability', 'Cost-aware cloud design'],
    body:
      'A Uranus-inspired cloud world where pipelines, storage layers, and analytics jobs are marked into the surface.',
    planetStyle: 'uranus',
  },
  {
    id: 'software',
    label: 'Software Planet',
    eyebrow: 'Product Engineering',
    title: 'Product Systems',
    subtitle: 'React, Next.js, APIs, databases, and service design',
    position: [6.6, 0, 0],
    camera: [6.6, 1.5, 3.85],
    lookAt: [6.6, 0, 0],
    radius: 1.08,
    color: '#b45309',
    accent: '#2dd4bf',
    tags: ['React', 'Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'REST'],
    highlights: ['SaaS Workflow Dashboard', 'Realtime Collaboration API', 'Automation Bot'],
    body:
      'A Mars-inspired software world where shipped apps, APIs, and service patterns are labelled on the terrain.',
    planetStyle: 'mars',
  },
  {
    id: 'analytics',
    label: 'Analytics Planet',
    eyebrow: 'Dashboards and Data',
    title: 'Insight Studio',
    subtitle: 'SQL, Python, BI dashboards, forecasting, and feature engineering',
    position: [8.4, 0, 0],
    camera: [8.4, 1.42, 3.7],
    lookAt: [8.4, 0, 0],
    radius: 0.95,
    color: '#f0d9a0',
    accent: '#f472b6',
    tags: ['SQL', 'Python', 'Power BI', 'Looker', 'Pandas'],
    highlights: ['Revenue Analytics Dashboard', 'Forecasting Notebook', 'KPI reporting'],
    body:
      'A Saturn-inspired analytics world with pale bands, reporting signals, and visualisation markers embedded into the planet.',
    planetStyle: 'saturn',
  },
  {
    id: 'research',
    label: 'Research Moon',
    eyebrow: 'Research Interests',
    title: 'Research Moon',
    subtitle: 'AI safety, distributed systems, computer vision, and human-centred tools',
    position: [9.9, 0, 0],
    camera: [9.9, 1.15, 2.6],
    lookAt: [9.9, 0, 0],
    radius: 0.55,
    color: '#6b7280',
    accent: '#e5e7eb',
    tags: ['AI safety', 'Computer vision', 'Distributed systems', 'UX research'],
    highlights: ['Agent Evaluation Notes', 'System design reading list', 'Prototype experiments'],
    body:
      'A quiet moon for deeper technical thinking, research threads, and paper-driven exploration.',
    planetStyle: 'moon',
  },
  {
    id: 'resume',
    label: 'Resume Ring Station',
    eyebrow: 'Experience and Education',
    title: 'Resume Station',
    subtitle: 'Resume, education, experience, projects, skills, and achievements',
    position: [11.1, 0, 0],
    camera: [11.1, 1.45, 3.5],
    lookAt: [11.1, 0, 0],
    radius: 0.9,
    color: '#d6a35d',
    accent: '#60a5fa',
    tags: ['Resume', 'Education', 'Experience', 'Projects', 'Skills'],
    highlights: ['Preview resume', 'Download resume', 'Career snapshot'],
    body:
      'A Saturn-inspired orbital station for the practical recruiting layer of the portfolio.',
    planetStyle: 'saturn',
  },
  {
    id: 'launch',
    label: 'Launch Station',
    eyebrow: 'Contact',
    title: 'Launch Planet',
    subtitle: 'Email, GitHub, LinkedIn, resume download, and contact links',
    position: [12.6, 0, 0],
    camera: [12.6, 1.3, 3.3],
    lookAt: [12.6, 0, 0],
    radius: 0.82,
    color: '#1d9a8a',
    accent: '#7dd3fc',
    tags: ['Email', 'GitHub', 'LinkedIn', 'Resume', 'Contact'],
    highlights: ['Ready for product, platform, AI, and data conversations.'],
    body:
      'An Earth-inspired launch point for conversations, opportunities, and practical next steps.',
    planetStyle: 'earth',
  },
];

export const projects: Project[] = [
  {
    id: 'rag-knowledge-assistant',
    destination: 'ai',
    title: 'RAG Knowledge Assistant',
    summary: 'Retrieval-augmented assistant for searching documents, citing sources, and answering team questions.',
    stack: ['Python', 'OpenAI API', 'LangChain', 'PostgreSQL', 'pgvector'],
    features: ['Document ingestion', 'Vector retrieval', 'Citation-aware answers'],
    challenge: 'Kept generated answers grounded by pairing retrieval scores with source snippets.',
    github: 'https://github.com/example-user/rag-knowledge-assistant',
    demo: 'Demo placeholder',
  },
  {
    id: 'serverless-data-lake',
    destination: 'cloud',
    title: 'Serverless Data Lake',
    summary: 'Cloud data pipeline that collects events, stores curated datasets, and exposes analytics-ready tables.',
    stack: ['AWS Lambda', 'S3', 'Glue', 'Athena', 'Terraform'],
    features: ['Event ingestion', 'Partitioned storage', 'Query-ready schemas'],
    challenge: 'Balanced simple operations with repeatable infrastructure and low-cost analytics.',
    github: 'https://github.com/example-user/serverless-data-lake',
    demo: 'Demo placeholder',
  },
  {
    id: 'saas-workflow-dashboard',
    destination: 'software',
    title: 'SaaS Workflow Dashboard',
    summary: 'Full-stack dashboard for teams to manage tasks, approvals, comments, and workflow states.',
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'JWT'],
    features: ['Auth flows', 'Role-based views', 'Workflow automation'],
    challenge: 'Made a dense productivity interface feel clear, fast, and easy to scan.',
    github: 'https://github.com/example-user/saas-workflow-dashboard',
    demo: 'Demo placeholder',
  },
  {
    id: 'revenue-analytics-dashboard',
    destination: 'analytics',
    title: 'Revenue Analytics Dashboard',
    summary: 'Executive dashboard for revenue trends, cohort health, and forecast scenarios.',
    stack: ['SQL', 'dbt', 'Looker', 'Python', 'Pandas'],
    features: ['Metric modelling', 'Cohort views', 'Forecast comparisons'],
    challenge: 'Turned raw business events into trusted metrics with transparent definitions.',
    github: 'https://github.com/example-user/revenue-analytics-dashboard',
    demo: 'Demo placeholder',
  },
  {
    id: 'forecasting-notebook',
    destination: 'analytics',
    title: 'Forecasting Notebook',
    summary: 'Reusable notebook for cleaning time-series data and comparing baseline forecasting models.',
    stack: ['Python', 'Pandas', 'Prophet', 'scikit-learn'],
    features: ['Feature preparation', 'Model evaluation', 'Forecast visualisation'],
    challenge: 'Converted noisy temporal signals into explainable model-ready datasets.',
    github: 'https://github.com/example-user/forecasting-notebook',
    demo: 'Demo placeholder',
  },
  {
    id: 'automation-bot',
    destination: 'software',
    title: 'Automation Bot',
    summary: 'Chat-first automation assistant that connects users to internal APIs and scheduled workflows.',
    stack: ['Node.js', 'Discord API', 'REST APIs', 'Redis'],
    features: ['Command design', 'API integration', 'Scheduled jobs'],
    challenge: 'Handled live API responses inside a compact conversational interaction model.',
    github: 'https://github.com/example-user/automation-bot',
    demo: 'Demo placeholder',
  },
  {
    id: 'collaboration-api',
    destination: 'software',
    title: 'Realtime Collaboration API',
    summary: 'API exploration for presence, comments, notifications, and shared workspace events.',
    stack: ['WebSockets', 'Node.js', 'PostgreSQL', 'Redis'],
    features: ['Presence tracking', 'Event streams', 'Notification delivery'],
    challenge: 'Kept real-time state consistent while preserving a simple HTTP API boundary.',
    github: 'https://github.com/example-user/collaboration-api',
    demo: 'Demo placeholder',
  },
];
