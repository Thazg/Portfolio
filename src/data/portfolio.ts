import {
  Database,
  LineChart,
  Settings,
  Code2,
} from "lucide-react";

export type PortfolioProject = {
  title: string;
  ownership?: string;
  version?: string;
  hidden?: boolean;
  description: string;
  image?: string;
  imageAlt?: string;
  imageClassName?: string;
  tech: string[];
  highlights: string[];
  github?: string;
  demo?: string;
  demoLabel?: string;
  note?: string;
  metrics?: { value: string; label: string; context: string }[];
};

export const PORTFOLIO_DATA = {
  name: "Nguyen Tam Thang",
  displayName: "Tam Thang Nguyen",
  nativeName: "Nguyễn Tâm Thắng",
  role: "B.Sc. in Computer Science · HCMUT – VNU-HCM",
  headline: "AI Engineering | Retrieval & Recommendations",
  intro: {
    studyYear: "second-year",
    program: "Computer Science",
    university: "Ho Chi Minh City University of Technology (HCMUT) – VNU-HCM",
    universityUrl: "https://hcmut.edu.vn/",
    gpa: "4.0 / 4.0",
    lab: "AITech Lab",
    advisor: "Dr. Duc Dung Nguyen",
    researchFocus: "Hallucination in Vision–Language Models",
    engineeringExperience:
      "Alongside my research, I independently build RAG and recommendation systems, connecting retrieval and evaluation with backend APIs and usable web interfaces.",
  },
  research: {
    role: "Undergraduate Researcher",
    lab: "AITech Lab · HCMUT – VNU-HCM",
    advisor: "Dr. Duc Dung Nguyen",
    status: "Jan 2026 – Present",
    title: "Hallucination in Vision–Language Models",
    description:
      "I am investigating Textual Contrastive Decoding and Contrastive Decoding for mitigating hallucination in vision–language models, with an interest in how decoding choices affect the consistency of generated text with visual input.",
    methods: ["Textual Contrastive Decoding", "Contrastive Decoding"],
  },
  about: {
    bio: "I'm a Computer Science student at Ho Chi Minh City University of Technology (HCMUT – VNU-HCM), working toward a career in AI Engineering. I focus on how data, models, and software fit together in a usable system.",
    secondary:
      "I compare simple baselines before adding complexity, keep evaluation protocols explicit, and carry models through packaging, API serving, testing, and deployment. I care about reproducible results and explaining where a system still falls short.",
    focus: [
      {
        title: "Retrieval & recommendations",
        description: "Developing candidate retrieval, ranking, and grounded document search, with clear comparisons against simpler baselines.",
      },
      {
        title: "Evaluation & reproducibility",
        description: "Using temporal splits, explicit metrics, and versioned artifacts to make experiments repeatable and their limits visible.",
      },
      {
        title: "Serving & reliability",
        description: "Packaging model state, defining API contracts, and testing failure, recovery, and resource boundaries.",
      },
    ],
  },
  skills: [
    {
      category: "ML & Retrieval",
      icon: LineChart,
      items: ["RAG", "BM25", "Dense Embeddings", "RRF", "ItemKNN", "Implicit ALS", "Learning to Rank", "PyTorch"],
    },
    {
      category: "Data & Backend",
      icon: Database,
      items: ["Python", "NumPy", "Pandas", "FastAPI", "Pydantic", "REST APIs", "SSE", "Model Artifacts"],
    },
    {
      category: "Frontend",
      icon: Code2,
      items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Zustand", "Framer Motion"],
    },
    {
      category: "Quality & Delivery",
      icon: Settings,
      items: ["Temporal Evaluation", "Pytest", "Playwright", "GitHub Actions", "Docker", "Prometheus", "Vercel", "Render"],
    },
  ],
  certificates: [
    {
      name: "IELTS",
      score: "6.5",
      level: "CEFR B2",
      category: "English proficiency",
    },
  ],
  projects: [
    {
      title: "Enterprise Knowledge Intelligence Platform",
      ownership: "Personal Project",
      description:
        "An end-to-end RAG platform for document ingestion, hybrid retrieval, and source-cited answers.",
      metrics: [
        { value: "93%", label: "Hit@10", context: "93/100 queries; dense: 89/100" },
        { value: "0.7247", label: "Local MRR", context: "Dense baseline: 0.6644" },
      ],
      note: "Offline retrieval results on 100 frozen queries; these scores do not measure answer quality.",
      image: "/knowledge-intelligence-platform-art.png",
      imageAlt: "Editorial illustration of documents flowing through a retrieval index into a cited answer",
      imageClassName: "object-cover",
      tech: ["Python", "FastAPI", "Qdrant", "Docker", "RAG"],
      highlights: [
        "Built document ingestion, hybrid search, cited generation, and a FastAPI service.",
        "Benchmarked five retrieval strategies and selected Weighted RRF.",
        "Deployed with Docker and Qdrant Cloud; added readiness checks, timeouts, and CI.",
      ],
      github: "https://github.com/Thazg/knowledge-intelligence-platform",
      demo: "https://enterprisekip.vercel.app/",
      demoLabel: "Live Demo",
    },
    {
      title: "E-commerce Recommendation System",
      ownership: "Personal Project",
      metrics: [
        { value: "3.85% → 5.46%", label: "HR@20", context: "RRF vs. learned ranking; same candidate pool" },
        { value: "+41.7%", label: "Relative improvement", context: "+1.60 percentage points over RRF" },
      ],
      description:
        "A Retailrocket recommendation system combining candidate retrieval, learned ranking, and a local inference API.",
      image: "/ecommerce-recommendations-art.webp",
      imageAlt: "Concept illustration of a curated sneaker, blue headphones and a yellow lamp connected as product recommendations",
      imageClassName: "object-cover",
      tech: ["Python", "FastAPI", "ItemKNN", "Implicit ALS", "Learned Ranking"],
      highlights: [
        "Combined five retrieval sources with learned ranking and chronological evaluation.",
        "Packaged versioned model snapshots with warm/cold-start routing.",
        "Matched 101/101 reference outputs before and after API restart.",
      ],
      note: "Post-selection results on inspected folds 5–9, not blind validation. The shopping demo uses a separate browser policy; full-model inference runs locally.",
      github: "https://github.com/Thazg/ecommerce-recsys",
      demo: "https://shoprecome.vercel.app/",
      demoLabel: "Shopping Demo",
    },
    {
      title: "Nova RAG Workspace",
      ownership: "Personal Project",
      metrics: [
        { value: "83.33%", label: "Page Hit@5", context: "75/90 answerable; ablation: 73/90" },
        { value: "100", label: "Questions", context: "90 answerable + 10 unanswerable" },
      ],
      description:
        "A private document Q&A app with account-scoped search, streamed answers, and traceable sources.",
      image: "/nova-rag-workspace-art.webp",
      imageAlt: "Concept illustration of source documents and selected evidence passages connected to a cited answer",
      imageClassName: "object-cover",
      tech: ["Python", "FastAPI", "React", "BM25", "SSE"],
      highlights: [
        "Built PDF upload, per-user indexing, cited Q&A, and original-file downloads.",
        "Preserved partial answers when streaming is interrupted.",
        "Added API, retrieval, and Chromium end-to-end checks in CI.",
      ],
      note: "Offline retrieval on 10 PDFs, not answer accuracy. Answer/citation quality and multi-host staging remain unverified.",
      github: "https://github.com/Thazg/NovaRAGChatBot",
      demo: "https://novachatbot.vercel.app/",
    },
    {
      title: "Personal Portfolio",
      metrics: [
        { value: "4", label: "Projects", context: "Featured engineering work" },
        { value: "6", label: "Sections", context: "About, research, selected projects, education, certificates, skills" },
        { value: "3", label: "Viewports checked", context: "390, 768 and 1440 px" },
      ],
      description:
        "A responsive portfolio built to present engineering work clearly, with accessible navigation, purposeful motion, optimized media, and direct email and phone contact links.",
      image: "/portfolio-preview-white.webp",
      imageAlt: "Current portfolio introduction with the formal white-background portrait",
      imageClassName: "object-contain",
      tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion"],
      highlights: [
        "Responsive single-page information architecture",
        "Keyboard focus states and reduced-motion support",
        "Direct email and phone links in the navigation",
      ],
      github: "https://github.com/Thazg/Portfolio",
      demo: "https://nguyentamthang.vercel.app/",
    },
  ] as PortfolioProject[],
  education: [
    {
      university: "Ho Chi Minh City University of Technology (HCMUT) – VNU-HCM",
      country: "Vietnam",
      degree: "B.Sc. in Computer Science",
      duration: "2025 – 2029 (Expected)",
      gpa: "4.0 / 4.0",
      gpaTenPoint: "9.40 / 10.0",
      coursework: [
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        "Computer Graphics",
        "Linear Algebra",
        "Probability & Statistics",
        "Data Structures & Algorithms",
      ],
    },
  ],
  honors: [
    {
      duration: "2025 – 2026",
      title: "Academic Excellence Scholarship (2 Semesters)",
      institution: "Ho Chi Minh City University of Technology (HCMUT) – VNU-HCM",
      badge: "Merit Scholarship",
      scholarship: true,
    },
  ],
  contact: {
    email: "tamthang0512@gmail.com",
    phone: "(+84) 77 99 231 58",
    phoneHref: "tel:+84779923158",
  },
  socials: {
    github: "https://github.com/Thazg",
    linkedin: "https://www.linkedin.com/in/thangnguyen0512/",
    facebook: "https://www.facebook.com/ntt0512/",
  },
};
