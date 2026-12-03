export interface CraftPillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  accent: "purple" | "blue" | "cyan";
}

export type SkillCategory =
  | "Programming"
  | "AI & Machine Learning"
  | "Backend"
  | "Database & Infrastructure"
  | "Frontend";

export interface StackItem {
  id: string;
  name: string;
  category: SkillCategory;
  accent: "purple" | "blue" | "cyan";
}

export const PORTFOLIO_PROFILE = {
  name: "Keshav Chaudhary",
  monogram: "KC",
  role: "Software Engineer | AI/ML Developer | Full-Stack Developer",
  heroHeadline: "Building Intelligent Systems. Engineering the Future.",
  heroIntro:
    "I enjoy building intelligent systems, scalable backend architectures, and AI-powered applications that solve real-world problems.",
  education: {
    institution: "IIIT Lucknow",
    degree: "B.Tech Computer Science and Business",
    cgpa: "8.6",
  },
  inquiryEmail: "chaudharykeshav949@gmail.com" as string | undefined,
  resume: {
    /** Public URL path where the resume PDF is served */
    urlPath: "/resume/Keshav_Chaudhary_Resume.pdf",
    /** Relative path inside `public/` where your resume PDF should be placed */
    publicPath: "resume/Keshav_Chaudhary_Resume.pdf",
    /** Exact filename used when visitors download the PDF */
    downloadFilename: "Keshav_Chaudhary_Resume.pdf",
  },
  socialLinks: {
    github: "https://github.com/keshavchaudhary2006",
    linkedin: "https://linkedin.com/in/keshav-chaudhary-37a0b5329/",
  },
  navItems: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Skills", href: "#stack" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

export interface ExperienceResponsibility {
  id: string;
  index: string;
  title: string;
  summary: string;
  accent: "purple" | "cyan" | "blue";
}

export interface ExperienceEntry {
  id: string;
  company: string;
  logoPath: string;
  location: string;
  designation: string;
  primaryRole: string;
  secondaryRole: string;
  highlightStat: {
    target: number;
    suffix: string;
    label: string;
    detail: string;
  };
  responsibilities: ExperienceResponsibility[];
}

export const PROFESSIONAL_EXPERIENCE: ExperienceEntry[] = [
  {
    id: "mercor",
    company: "Mercor (Mercor.io Corporation)",
    logoPath: "/logos/mercor-logo.png",
    location: "Remote (San Francisco, CA)",
    designation: "Independent Contractor",
    primaryRole: "Writer 3 – Prompt Engineering & Multimodal AI Trainer",
    secondaryRole: "Odin Writer & AI Trainer (Independent Contractor)",
    highlightStat: {
      target: 200,
      suffix: "+",
      label: "Diagnosed Edge Cases",
      detail: "Production-style edge cases & algorithmic failures triaged",
    },
    responsibilities: [
      {
        id: "edge-cases",
        index: "01",
        title: "Edge-Case Triage & Validation Suites",
        summary:
          "Diagnosed 200+ production-style edge cases and algorithmic failures across AI systems, performing root-cause triage and authoring deterministic validation suites to ensure end-to-end reliability.",
        accent: "purple",
      },
      {
        id: "autoqc",
        index: "02",
        title: "AutoQC & JSON Validation Pipelines",
        summary:
          "Built automated quality-control (AutoQC) rule checks and structured JSON validation pipelines, catching schema and logic regressions prior to downstream model integration.",
        accent: "cyan",
      },
      {
        id: "prompts-rubrics",
        index: "03",
        title: "Frontier LLM Prompting & Evaluation Rubrics",
        summary:
          "Engineered unambiguous prompts and evaluation rubrics to stress-test frontier LLMs on multi-step reasoning, tool invocation, and adherence to strict system constraints.",
        accent: "blue",
      },
    ],
  },
];

export interface StatMetric {
  value: string;
  label: string;
  sublabel: string;
  accent: "purple" | "cyan" | "blue";
}

export interface JourneyNode {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  summary: string;
  tags: string[];
}

export const ABOUT_DATA = {
  headline: "Driven by curiosity, grounded in algorithms.",
  paragraphs: [
    "I am Keshav Chaudhary, a Computer Science and Business student at IIIT Lucknow.",
    "I am interested in software engineering, artificial intelligence, machine learning, backend development, and competitive programming.",
    "I enjoy solving complex problems and building practical applications using modern technologies.",
  ],
  stats: [
    {
      value: "8.6",
      label: "CGPA",
      sublabel: "IIIT Lucknow · B.Tech CSB",
      accent: "cyan",
    },
    {
      value: "1000+",
      label: "DSA Problems",
      sublabel: "Data Structures & Algorithms",
      accent: "purple",
    },
    {
      value: "Specialist",
      label: "Codeforces",
      sublabel: "Competitive Programming",
      accent: "blue",
    },
    {
      value: "3-Star",
      label: "CodeChef",
      sublabel: "Algorithmic Contests",
      accent: "cyan",
    },
  ] as StatMetric[],
  recognitions: [
    {
      title: "Flipkart GRiD 8.0",
      badge: "Semifinalist",
      detail: "National engineering & problem-solving challenge",
    },
    {
      title: "Amazon ML Summer School",
      badge: "Finalist",
      detail: "Selected for intensive machine learning curriculum",
    },
  ],
  journey: [
    {
      id: "academics",
      tag: "Foundation",
      title: "IIIT Lucknow — CS & Business",
      subtitle: "B.Tech Computer Science and Business · CGPA: 8.6",
      summary:
        "Combining core computer science fundamentals—algorithms, operating systems, databases, and software engineering—with analytical business perspective.",
      tags: ["Data Structures", "Algorithms", "Computer Science", "CGPA 8.6"],
    },
    {
      id: "cp",
      tag: "Problem Solving",
      title: "Competitive Programming",
      subtitle: "1000+ DSA Problems · Codeforces Specialist · CodeChef 3-Star",
      summary:
        "Consistent practice across graphs, dynamic programming, greedy strategies, and number theory—sharpening speed, edge-case rigor, and optimal complexity analysis.",
      tags: ["1000+ DSA", "Codeforces Specialist", "CodeChef 3-Star"],
    },
    {
      id: "competitions",
      tag: "National Stage",
      title: "Competitions & ML Programs",
      subtitle: "Flipkart GRiD 8.0 Semifinalist · Amazon ML Summer School Finalist",
      summary:
        "Applying algorithmic thinking and machine learning foundations in national-level engineering challenges and intensive ML cohorts.",
      tags: ["Flipkart GRiD 8.0", "Amazon ML Summer School", "AI / ML"],
    },
    {
      id: "engineering",
      tag: "Application",
      title: "Intelligent & Backend Systems",
      subtitle: "Software Engineering · AI/ML · Full-Stack & Backend",
      summary:
        "Translating theoretical rigor into practical, scalable backend architectures and AI-powered applications built with modern web technologies.",
      tags: ["Backend Systems", "AI/ML Apps", "Full-Stack"],
    },
  ] as JourneyNode[],
} as const;

export interface ArchitectureStage {
  id: string;
  label: string;
  tech: string;
  summary: string;
}

export interface FeaturedProject {
  id: string;
  name: string;
  fullName: string;
  category: string;
  description: string;
  overview: string;
  problemStatement: string;
  previewImage: string;
  previewAlt: string;
  accent: "purple" | "cyan" | "blue";
  accentHex: string;
  tech: string[];
  highlights: string[];
  implementationDetails: string[];
  challengesAndDecisions: Array<{
    challenge: string;
    decision: string;
  }>;
  architectureFlow: ArchitectureStage[];
  /** Leave undefined when repository is private or pending configuration. */
  githubUrl?: string;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "quantara-ai",
    name: "QUANTARA AI",
    fullName: "Financial Sentiment Alpha Engine",
    category: "AI / Quantitative NLP Pipeline",
    description:
      "An AI-powered financial sentiment analysis platform that processes financial news, SEC filings, and earnings transcripts to generate sentiment-based alpha signals.",
    overview:
      "Quantara AI ingests multi-source financial text—including news feeds, SEC filings, and earnings call transcripts—deduplicates records deterministically, scores domain-specific sentiment with FinBERT, applies time-decay weighting, and persists structured alpha signals and embeddings in PostgreSQL with pgvector.",
    problemStatement:
      "Financial text streams arrive continuously across redundant news feeds and dense filings. Extracting timely, non-duplicate sentiment signals requires separating ingestion from GPU/model inference while weighting fresher information more heavily than aging sentiment.",
    previewImage: "/previews/quantara-preview.svg",
    previewAlt: "Quantara AI financial sentiment pipeline architecture preview",
    accent: "purple",
    accentHex: "#FFD43B",
    tech: [
      "Python",
      "FastAPI",
      "Streamlit",
      "PyTorch",
      "FinBERT",
      "Redis",
      "Celery",
      "PostgreSQL",
      "pgvector",
    ],
    highlights: [
      "Financial data ingestion",
      "SHA-256 deduplication",
      "Redis Streams and Celery processing",
      "FinBERT sentiment analysis",
      "Time-decay sentiment scoring",
      "PostgreSQL and pgvector storage",
    ],
    implementationDetails: [
      "Ingests financial news, SEC filings, and earnings transcripts through Python & FastAPI services.",
      "Computes SHA-256 content hashes prior to queuing so duplicate articles and filings are filtered early.",
      "Dispatches ingestion events through Redis Streams into asynchronous Celery worker queues.",
      "Runs PyTorch + FinBERT inference to classify financial sentiment and computes time-decay weighted alpha scores.",
      "Stores structured signals alongside dense vector representations in PostgreSQL + pgvector, surfaced via Streamlit.",
    ],
    challengesAndDecisions: [
      {
        challenge: "Redundant articles across syndicated financial feeds skewing sentiment volume.",
        decision:
          "Applied deterministic SHA-256 hashing during ingestion so identical content is deduplicated before worker processing.",
      },
      {
        challenge: "Decoupling high-volume text ingestion from heavier FinBERT transformer inference.",
        decision:
          "Separated ingestion from inference using Redis Streams and Celery workers to keep API ingestion non-blocking.",
      },
      {
        challenge: "Preventing stale sentiment from dominating current alpha signal calculations.",
        decision:
          "Introduced time-decay sentiment scoring before persisting time-indexed signals and vectors in PostgreSQL and pgvector.",
      },
    ],
    architectureFlow: [
      {
        id: "financial-data",
        label: "Financial Data",
        tech: "News · SEC · Transcripts",
        summary: "Raw financial news articles, SEC filings, and earnings transcripts entering the platform.",
      },
      {
        id: "ingestion",
        label: "Ingestion",
        tech: "FastAPI + SHA-256",
        summary: "Normalizes incoming documents and performs SHA-256 deduplication to discard duplicate text.",
      },
      {
        id: "redis",
        label: "Redis",
        tech: "Redis Streams",
        summary: "Buffers deduplicated events in durable Redis Streams for asynchronous downstream consumption.",
      },
      {
        id: "celery",
        label: "Celery",
        tech: "Async Workers",
        summary: "Consumes queued text payloads and orchestrates distributed NLP inference jobs.",
      },
      {
        id: "finbert",
        label: "FinBERT",
        tech: "PyTorch + FinBERT",
        summary: "Evaluates domain-tuned financial sentiment polarities across processed text chunks.",
      },
      {
        id: "alpha-signal",
        label: "Alpha Signal",
        tech: "Time-Decay Scoring",
        summary: "Applies time-decay weighting to aggregate sentiment into actionable alpha signals.",
      },
      {
        id: "postgresql",
        label: "PostgreSQL",
        tech: "PostgreSQL + pgvector",
        summary: "Persists structured alpha signals and vector embeddings for querying and Streamlit visualization.",
      },
    ],
    githubUrl: undefined,
  },
  {
    id: "pulseroute",
    name: "PULSEROUTE",
    fullName: "Smart Traffic and Street Safety Management System",
    category: "Computer Vision & Smart Mobility",
    description:
      "A computer vision-based intelligent traffic management system designed to monitor vehicle density, optimize traffic signals, and detect emergency vehicles for priority routing.",
    overview:
      "PulseRoute processes live traffic camera feeds using YOLOv8 object detection and ByteTrack multi-object tracking to measure lane-level vehicle density, monitor queue buildup, detect emergency vehicles, and dynamically optimize intersection signal timing via backend services deployed on Azure.",
    problemStatement:
      "Static traffic signal timers cannot adapt to fluctuating lane congestion or clear intersections rapidly when emergency vehicles approach, leading to avoidable queue buildup and delayed response times.",
    previewImage: "/previews/pulseroute-preview.svg",
    previewAlt: "PulseRoute computer vision traffic density and emergency routing preview",
    accent: "cyan",
    accentHex: "#FFC857",
    tech: [
      "Python",
      "C++",
      "OpenCV",
      "YOLOv8",
      "ByteTrack",
      "Flask",
      "FastAPI",
      "Azure",
    ],
    highlights: [
      "Vehicle detection and tracking",
      "Traffic density analysis",
      "Queue monitoring",
      "Intelligent signal optimization",
      "Emergency vehicle detection",
    ],
    implementationDetails: [
      "Processes camera frames using OpenCV and C++/Python vision utilities for real-time frame handling.",
      "Detects vehicles and emergency vehicles per frame using YOLOv8 and assigns persistent tracking IDs with ByteTrack.",
      "Computes lane-wise traffic density and queue lengths from tracked bounding boxes.",
      "Computes adaptive signal timing and emergency priority overrides through FastAPI and Flask services.",
      "Streams intersection state and traffic metrics to a monitoring dashboard hosted on Azure.",
    ],
    challengesAndDecisions: [
      {
        challenge: "Avoiding double-counting vehicles across consecutive video frames.",
        decision:
          "Paired YOLOv8 per-frame detection with ByteTrack multi-object tracking to maintain consistent vehicle IDs across frames.",
      },
      {
        challenge: "Balancing normal lane congestion fairness against urgent emergency vehicle clearance.",
        decision:
          "Built explicit emergency vehicle detection triggers that elevate priority routing over standard queue-based optimization.",
      },
      {
        challenge: "Serving both inference endpoints and live operational telemetry cleanly.",
        decision:
          "Combined FastAPI and Flask backend services deployed on Azure to coordinate vision analysis and dashboard updates.",
      },
    ],
    architectureFlow: [
      {
        id: "cctv",
        label: "CCTV",
        tech: "OpenCV / Video Stream",
        summary: "Captures live intersection video feeds and preprocesses frames for inference.",
      },
      {
        id: "yolov8",
        label: "YOLOv8",
        tech: "Object Detection",
        summary: "Detects vehicles and identifies emergency vehicles within each video frame.",
      },
      {
        id: "bytetrack",
        label: "ByteTrack",
        tech: "Multi-Object Tracking",
        summary: "Associates detections across frames to track trajectories and prevent duplicate counts.",
      },
      {
        id: "traffic-analysis",
        label: "Traffic Analysis",
        tech: "Python / C++",
        summary: "Measures per-lane vehicle density, queue buildup, and emergency presence.",
      },
      {
        id: "signal-optimization",
        label: "Signal Optimization",
        tech: "FastAPI / Flask",
        summary: "Adjusts traffic signal phases dynamically and activates priority routing for emergency vehicles.",
      },
      {
        id: "dashboard",
        label: "Dashboard",
        tech: "Azure Hosted UI",
        summary: "Visualizes live lane density, queue state, and signal phase decisions for operators.",
      },
    ],
    githubUrl: undefined,
  },
  {
    id: "learnforge",
    name: "LEARNFORGE",
    fullName: "RAG & Multi-Agent AI Learning Platform",
    category: "RAG & Multi-Agent AI",
    description:
      "An AI-powered learning platform using Retrieval-Augmented Generation and multi-agent AI workflows.",
    overview:
      "LearnForge combines a FastAPI backend, LangChain multi-agent orchestration, ChromaDB vector storage, and OpenAI APIs inside a containerized Docker setup to retrieve relevant document context and deliver grounded, AI-powered answers.",
    problemStatement:
      "Generic LLM responses often lack alignment with a learner's specific study documents and struggle when complex questions require coordinated retrieval and reasoning steps.",
    previewImage: "/previews/learnforge-preview.svg",
    previewAlt: "LearnForge RAG and multi-agent AI learning architecture preview",
    accent: "blue",
    accentHex: "#F5B82E",
    tech: [
      "Python",
      "LangChain",
      "ChromaDB",
      "OpenAI APIs",
      "FastAPI",
      "Docker",
    ],
    highlights: [
      "Document-based knowledge retrieval",
      "RAG pipeline",
      "Vector database integration",
      "Multi-agent workflows",
      "AI-powered question answering",
    ],
    implementationDetails: [
      "Exposes query and document ingestion endpoints via FastAPI packaged inside Docker containers.",
      "Indexes source learning materials as embeddings inside ChromaDB for semantic similarity retrieval.",
      "Orchestrates retrieval and reasoning steps through LangChain multi-agent workflows.",
      "Injects retrieved document chunks as grounding context into OpenAI API calls to generate accurate answers.",
    ],
    challengesAndDecisions: [
      {
        challenge: "Grounding AI answers in user-supplied study documents instead of relying purely on parametric memory.",
        decision:
          "Integrated ChromaDB vector retrieval into a LangChain RAG pipeline so every response is anchored to relevant chunks.",
      },
      {
        challenge: "Handling multi-step learning queries that go beyond single-pass Q&A.",
        decision:
          "Structured LangChain multi-agent workflows to coordinate retrieval and response synthesis cleanly.",
      },
      {
        challenge: "Ensuring reproducible local and deployment environments across Python, vector store, and API dependencies.",
        decision:
          "Containerized the FastAPI service and pipeline dependencies using Docker.",
      },
    ],
    architectureFlow: [
      {
        id: "user-query",
        label: "User Query",
        tech: "Learner Input",
        summary: "Learner submits a question or study prompt to the platform.",
      },
      {
        id: "fastapi",
        label: "FastAPI",
        tech: "API Layer (Docker)",
        summary: "Validates incoming requests and routes queries into the containerized AI pipeline.",
      },
      {
        id: "langchain",
        label: "LangChain",
        tech: "Multi-Agent Orchestrator",
        summary: "Coordinates retrieval tasks and multi-agent reasoning steps.",
      },
      {
        id: "chromadb",
        label: "ChromaDB Retrieval",
        tech: "Vector Database",
        summary: "Performs semantic vector search over indexed learning documents.",
      },
      {
        id: "relevant-context",
        label: "Relevant Context",
        tech: "Grounded Chunks",
        summary: "Assembles the highest-relevance document passages for prompt grounding.",
      },
      {
        id: "llm",
        label: "LLM",
        tech: "OpenAI APIs",
        summary: "Synthesizes an explanation conditioned strictly on the retrieved context and query.",
      },
      {
        id: "ai-response",
        label: "AI Response",
        tech: "Structured Answer",
        summary: "Delivers the grounded learning response back to the user.",
      },
    ],
    githubUrl: "https://github.com/keshavchaudhary2006/learnforge",
  },
];

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  accent: "purple" | "cyan" | "blue";
  counter?: {
    target: number;
    decimals?: number;
    suffix?: string;
  };
  badgeText?: string;
}

export interface CodingProfile {
  id: "github" | "linkedin" | "codechef" | "codeforces" | "leetcode";
  platform: string;
  handle: string;
  subtitle: string;
  url: string;
  accent: "purple" | "cyan" | "blue";
}

export const ACHIEVEMENTS_LIST: AchievementItem[] = [
  {
    id: "flipkart-grid",
    index: "01",
    title: "Flipkart GRiD 8.0 Semifinalist",
    category: "National Engineering Challenge",
    description: "Advanced to the semifinals of Flipkart's flagship engineering and problem-solving competition.",
    accent: "purple",
    badgeText: "Semifinalist",
  },
  {
    id: "amazon-ml",
    index: "02",
    title: "Amazon ML Summer School Finalist",
    category: "Machine Learning Cohort",
    description: "Selected as a finalist for Amazon's intensive machine learning summer school program.",
    accent: "cyan",
    badgeText: "Finalist",
  },
  {
    id: "codeforces-specialist",
    index: "03",
    title: "Codeforces Specialist",
    category: "Competitive Programming",
    description: "Achieved Specialist rank on Codeforces through consistent algorithmic contest performance.",
    accent: "blue",
    badgeText: "Specialist",
  },
  {
    id: "codechef-3star",
    index: "04",
    title: "CodeChef 3-Star",
    category: "Competitive Programming",
    description: "Earned a 3-Star rating on CodeChef competing across rated algorithmic contests.",
    accent: "purple",
    counter: { target: 3, suffix: "-Star" },
  },
  {
    id: "dsa-1000",
    index: "05",
    title: "1000+ DSA Problems Solved",
    category: "Algorithms & Data Structures",
    description: "Solved over one thousand data structures and algorithms problems across coding platforms.",
    accent: "cyan",
    counter: { target: 1000, suffix: "+" },
  },
  {
    id: "iiit-lucknow",
    index: "06",
    title: "IIIT Lucknow · CGPA 8.6",
    category: "Academic Standing",
    description: "B.Tech Computer Science and Business student at IIIT Lucknow maintaining an 8.6 CGPA.",
    accent: "blue",
    counter: { target: 8.6, decimals: 1 },
  },
];

export const CODING_PROFILES: CodingProfile[] = [
  {
    id: "github",
    platform: "GitHub",
    handle: "@keshavchaudhary2006",
    subtitle: "Open-source & engineering repositories",
    url: "https://github.com/keshavchaudhary2006",
    accent: "purple",
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    handle: "keshav-chaudhary",
    subtitle: "Professional profile & academic updates",
    url: "https://linkedin.com/in/keshav-chaudhary-37a0b5329/",
    accent: "blue",
  },
  {
    id: "codeforces",
    platform: "Codeforces",
    handle: "Keshav3335",
    subtitle: "Specialist · Competitive programming",
    url: "https://codeforces.com/profile/Keshav3335",
    accent: "cyan",
  },
  {
    id: "codechef",
    platform: "CodeChef",
    handle: "Keshav3335",
    subtitle: "3-Star · Rated algorithmic contests",
    url: "https://www.codechef.com/users/Keshav3335",
    accent: "purple",
  },
  {
    id: "leetcode",
    platform: "LeetCode",
    handle: "Keshav129374",
    subtitle: "DSA & algorithmic problem solving",
    url: "https://leetcode.com/u/Keshav129374/",
    accent: "cyan",
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    id: "ai-systems",
    index: "01",
    title: "Intelligent Systems & AI/ML",
    subtitle: "Applied Machine Learning & LLM Workflows",
    description:
      "Designing practical AI-powered applications that combine model inference, structured data pipelines, and responsive user interfaces.",
    highlights: [
      "End-to-end ML & inference integration",
      "Latency-aware streaming UX",
      "Reliable evaluation & fallback paths",
    ],
    accent: "purple",
  },
  {
    id: "backend",
    index: "02",
    title: "Scalable Backend Architectures",
    subtitle: "APIs, Data Modeling & Distributed Flow",
    description:
      "Building clean, resilient server architectures with strong type contracts, predictable state boundaries, and throughput-conscious design.",
    highlights: [
      "Modular service & API design",
      "Strict schema & input validation",
      "Performance-focused data pipelines",
    ],
    accent: "cyan",
  },
  {
    id: "fullstack",
    index: "03",
    title: "Full-Stack Web Engineering",
    subtitle: "Next.js, React & TypeScript",
    description:
      "Architecting maintainable full-stack applications with Server/Client boundaries, accessible UI primitives, and crisp visual hierarchy.",
    highlights: [
      "App Router & hybrid rendering",
      "Strictly typed domain models",
      "Responsive, accessible interfaces",
    ],
    accent: "blue",
  },
  {
    id: "webgl",
    index: "04",
    title: "Interactive 3D & Motion",
    subtitle: "Three.js, R3F, GSAP & Framer Motion",
    description:
      "Crafting fast-loading spatial experiences and purposeful motion systems that elevate product clarity without sacrificing frame pacing.",
    highlights: [
      "Procedural meshes & particle systems",
      "Pointer-reactive parallax & physics",
      "60fps GPU-friendly execution",
    ],
    accent: "purple",
  },
];

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  "Programming",
  "AI & Machine Learning",
  "Backend",
  "Database & Infrastructure",
  "Frontend",
] as const;

export const TECH_STACK: StackItem[] = [
  // PROGRAMMING
  { id: "python", name: "Python", category: "Programming", accent: "cyan" },
  { id: "cpp", name: "C++", category: "Programming", accent: "blue" },
  { id: "javascript", name: "JavaScript", category: "Programming", accent: "purple" },
  { id: "typescript", name: "TypeScript", category: "Programming", accent: "cyan" },

  // AI AND MACHINE LEARNING
  { id: "pytorch", name: "PyTorch", category: "AI & Machine Learning", accent: "purple" },
  { id: "finbert", name: "FinBERT", category: "AI & Machine Learning", accent: "cyan" },
  { id: "ml", name: "Machine Learning", category: "AI & Machine Learning", accent: "blue" },
  { id: "dl", name: "Deep Learning", category: "AI & Machine Learning", accent: "purple" },
  { id: "nlp", name: "NLP", category: "AI & Machine Learning", accent: "cyan" },
  { id: "cv", name: "Computer Vision", category: "AI & Machine Learning", accent: "blue" },

  // BACKEND
  { id: "fastapi", name: "FastAPI", category: "Backend", accent: "cyan" },
  { id: "flask", name: "Flask", category: "Backend", accent: "purple" },
  { id: "nodejs", name: "Node.js", category: "Backend", accent: "blue" },
  { id: "expressjs", name: "Express.js", category: "Backend", accent: "cyan" },
  { id: "rest-apis", name: "REST APIs", category: "Backend", accent: "purple" },

  // DATABASE AND INFRASTRUCTURE
  { id: "postgresql", name: "PostgreSQL", category: "Database & Infrastructure", accent: "blue" },
  { id: "redis", name: "Redis", category: "Database & Infrastructure", accent: "purple" },
  { id: "pgvector", name: "pgvector", category: "Database & Infrastructure", accent: "cyan" },
  { id: "chromadb", name: "ChromaDB", category: "Database & Infrastructure", accent: "purple" },
  { id: "docker", name: "Docker", category: "Database & Infrastructure", accent: "blue" },
  { id: "azure", name: "Azure", category: "Database & Infrastructure", accent: "cyan" },
  { id: "git", name: "Git", category: "Database & Infrastructure", accent: "purple" },
  { id: "github", name: "GitHub", category: "Database & Infrastructure", accent: "blue" },

  // FRONTEND
  { id: "react", name: "React", category: "Frontend", accent: "cyan" },
  { id: "nextjs", name: "Next.js", category: "Frontend", accent: "purple" },
  { id: "tailwind", name: "Tailwind CSS", category: "Frontend", accent: "blue" },
];
