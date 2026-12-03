export const profile = {
  "name": "Juliane Lith Nicole Paulo",
  "email": "julianelithnicole@gmail.com",
  "linkedin": "https://www.linkedin.com/in/juliane-lith-nicole-paulo-69a42b378/?trk=PROFILE_DROP_DOWN",
  "github": "https://github.com/colelithpau",
  "about": "I’m Lith, a Computer Science with specialization in Cybersecurity and Forensics student at Asia Pacific College!"
};

export const items = [
  {
    "id": "cloudflare",
    "category": "experience",
    "title": "Cloudflare",
    "subtitle": "Software Engineer Intern · Streaming",
    "date": "May – Aug 2026",
    "year": "2026",
    "genres": [
      "Rust",
      "Go",
      "FFmpeg",
      "Workers",
      "R2",
      "Terraform",
      "VMAF"
    ],
    "description": "Making video streaming clearer, faster, and more efficient, from encode validation at the edge to zero-encode downloads.",
    "bullets": [
      "Achieved a 43% improvement in ML-driven visual VMAF scores with a Rust and Go comparison tool using custom FFmpeg C-bindings, delivering higher resolution video at lower bitrates.",
      "Prevented viewer-facing video defects across 100,000+ daily segments and cut encode validation latency by 38% with event-driven Workers and R2 telemetry across 335 edge locations.",
      "Reduced CPU usage by 99.9% and peak memory by 92.5% by packaging existing high-quality playback segments into MP4s without redundant source encoding.",
      "Decreased average video download generation time by 83% and internal data bandwidth by 57% while preserving the existing customer API."
    ]
  },
  {
    "id": "caci",
    "category": "experience",
    "title": "CACI International",
    "subtitle": "Software Engineer Intern",
    "date": "May – Aug 2025",
    "year": "2025",
    "genres": [
      "Java",
      "Spring Boot",
      "Vue.js",
      "Docker",
      "Grafana"
    ],
    "description": "Modernizing satellite antenna operations with faster APIs, live dashboards, and proactive monitoring.",
    "bullets": [
      "Increased API speed by 2x and cut load times by 40% by refactoring a Java, Spring Boot and Vue.js monolith into 8+ microservices.",
      "Improved failure diagnosis speed by 60% and reduced manual checks by 30% through Grafana dashboards and real-time log visualization.",
      "Reduced operator workload by 75% across 20+ antennas with a Dockerized command-and-control app, live dashboards, and angle calculations."
    ]
  },
  {
    "id": "fifth-third",
    "category": "experience",
    "title": "Fifth Third Bank",
    "subtitle": "Software Engineer Intern",
    "date": "Aug 2026 – Present",
    "year": "2026",
    "genres": [
      "Java",
      "Spring Boot",
      "OpenShift",
      "AWS",
      "Jenkins"
    ],
    "description": "Building secure backend services for an interactive loan assistance portal, helping retail clients manage payment plans with confidence.",
    "bullets": [
      "Engineering scalable, secure Spring Boot RESTful APIs in Java to support a new interactive loan assistance portal for retail clients and streamline payment plan modifications.",
      "Developing a resilient, containerized microservices architecture across OpenShift and AWS, with automated Jenkins CI/CD pipelines for reliable deployments and high availability."
    ]
  },
  {
    "id": "elite",
    "category": "experience",
    "title": "Elite Nails & Spa",
    "subtitle": "Full-Stack Developer",
    "date": "Jun 2024 – Jan 2025",
    "year": "2024–25",
    "genres": [
      "Full Stack",
      "Firebase",
      "Product Design"
    ],
    "description": "Building a responsive booking experience for a local business, from real-time scheduling to personalized notifications.",
    "bullets": [
      "Reduced double-bookings by 85% with a booking system supporting 6,000+ active users and 5,000+ appointments.",
      "Boosted repeat visits by 30% and achieved 97% customer satisfaction with Firebase real-time updates and personalized automated notifications."
    ]
  },
  {
    "id": "freelance",
    "category": "projects",
    "title": "Comic Platform",
    "subtitle": "Founder",
    "date": "Jun 2018 – Jan 2025",
    "year": "2018–25",
    "genres": [
      "React",
      "Node.js",
      "SEO",
      "Team Leadership"
    ],
    "description": "Building and scaling a comic platform, and learning to lead a team by shipping things people love.",
    "bullets": [
      "Reached 8M+ users on a comic platform built with React, Node.js, and modern full-stack tooling.",
      "Increased engagement by 150% while leading a 15-person cross-functional team to ship user-facing features, with SEO and targeted outreach."
    ]
  },
  {
    "id": "diary",
    "category": "projects",
    "title": "Dear Diary",
    "subtitle": "A journal that remembers",
    "date": "Feb 2026",
    "year": "2026",
    "genres": [
      "React",
      "Node.js",
      "Gemini",
      "RAG",
      "MongoDB",
      "ElevenLabs",
      "Google Cloud",
      "Supabase"
    ],
    "description": "A React and Node.js journaling app that identifies emotional manipulation patterns and connects current reflections with past entries.",
    "bullets": [
      "Won Best AI and Best ElevenLabs at WiNGHacks 2026.",
      "Generated emotion-aware audio responses from 99.9% of past entries through Semantic RAG, Gemini 2.5 Flash, MongoDB Vector Search, and 768-dimensional embeddings."
    ],
    "url": "https://github.com/lazysince87/dear-diary",
    "linkLabel": "View repository"
  },
  {
    "id": "thuyflow",
    "category": "projects",
    "title": "ThuyFlow",
    "subtitle": "Custom Agentic Workflow",
    "date": "Sep 2026 – Present",
    "year": "2026",
    "genres": [
      "Paseo",
      "Lavish",
      "AXI",
      "Tailscale",
      "Claude",
      "Codex"
    ],
    "description": "A spec-first agentic toolkit for building, reviewing, and verifying software.",
    "bullets": [
      "Increased merged PRs from 10 to 40 per week (4x) with a spec-first agentic toolkit running parallel Claude and Codex agents in Git worktrees via Paseo, gated by Lavish spec and mockup review.",
      "Automated end-to-end QA with verifier skills for API, browser, design, and performance checks, plus recipes and scripts that carry lessons into future agent sessions."
    ]
  },
  {
    "id": "kubecomic",
    "category": "projects",
    "title": "KubeComic",
    "subtitle": "Cloud-native comic delivery",
    "date": "Personal project",
    "year": "PROJECT",
    "genres": [
      "Node.js",
      "Express",
      "Docker",
      "Kubernetes",
      "Prometheus",
      "Grafana"
    ],
    "description": "A Dockerized Node.js API deployed to a local Kubernetes cluster, serving comic chapter metadata and exploring container orchestration.",
    "bullets": [
      "Built REST endpoints for chapter metadata and health checks with Node.js and Express.",
      "Deployed to Minikube with Kubernetes manifests and configurable replicas.",
      "Used Prometheus and Grafana for monitoring. This is a local infrastructure demonstration."
    ],
    "url": "https://github.com/lazysince87/kubecomic",
    "linkLabel": "View repository"
  },
  {
    "id": "brokebites",
    "category": "projects",
    "title": "BrokeBites",
    "subtitle": "Smart meals, student budgets",
    "date": "Team project",
    "year": "PROJECT",
    "genres": [
      "React Native",
      "Expo",
      "Spring Boot",
      "MongoDB",
      "Auth0"
    ],
    "description": "A mobile meal-planning project helping students discover recipes using ingredients they already have.",
    "bullets": [
      "Contributed as Full Stack Developer and AI Engineer, covering full-stack development, MongoDB schema design, and ingredient recognition work.",
      "Built a cross-platform React Native and Expo interface backed by Spring Boot and MongoDB.",
      "The project README lists ingredient input, authentication, and mobile UI as complete; AI recognition and recipe generation remain in progress."
    ],
    "url": "https://github.com/lazysince87/brokebites",
    "linkLabel": "View repository"
  },
  {
    "id": "advisor",
    "category": "projects",
    "title": "AI Advisor",
    "subtitle": "A multi-service AI project",
    "date": "Personal project",
    "year": "PROJECT",
    "genres": [
      "Go",
      "Python",
      "Docker",
      "RAG"
    ],
    "description": "An AI project organized around independently running gateway, retrieval, planning, and authentication services.",
    "bullets": [
      "Repository includes a Go API gateway, planner, and auth services, with a Python RAG service.",
      "Uses Docker Compose to run the backend services together and separate frontend setup."
    ],
    "url": "https://github.com/lazysince87/AI-Advisor",
    "linkLabel": "View repository"
  },
  {
    "id": "quant",
    "category": "leadership",
    "title": "UF Quant Club",
    "subtitle": "External Vice President",
    "date": "Aug 2026 – Present",
    "year": "2026",
    "genres": [
      "Leadership",
      "Partnerships",
      "Community"
    ],
    "description": "Connecting students with quantitative finance firms and building a community that learns together.",
    "bullets": [
      "Secured $3,500+ in sponsorships from firms including Jane Street, HRT, and SIG through targeted corporate outreach.",
      "Grew membership by 150% to 100+ members and a community of 600+ Discord students through career fairs, market making games, and quant workshops.",
      "Connected 100+ members to top quant firms, with alumni placing at Jump Trading, HRT, Susquehanna, Belvedere, DRW, and Voloridge."
    ]
  },
  {
    "id": "ta",
    "category": "leadership",
    "title": "University of Florida",
    "subtitle": "Teaching Assistant · Intro to SWE",
    "date": "Jan 2026 – Present",
    "year": "2026",
    "genres": [
      "Mentorship",
      "System Design",
      "Git",
      "Agile"
    ],
    "description": "Mentoring 35 students across 7 teams, helping them turn project ideas into reliable full-stack applications.",
    "bullets": [
      "Mentored 35 students across 7 project teams on Git workflows, testing strategies, and scalable system design.",
      "Cut debugging time by 60% per cycle through 30+ full-stack architecture and application reviews.",
      "Drove a 100% on-time completion rate across 14-week Agile cycles with code review standards and PR workflows."
    ]
  },
  {
    "id": "sase",
    "category": "leadership",
    "title": "UF SASE",
    "subtitle": "Webmaster",
    "date": "Jun 2025 – Jun 2026",
    "year": "2025–26",
    "genres": [
      "Leadership",
      "Full Stack",
      "Agile",
      "Community"
    ],
    "description": "Leading a development team and bringing the first SASE hackathon to life, with technology and community at the center.",
    "bullets": [
      "Secured 18 sponsors, raised $4,000+, and hosted 143+ hackers by leading the first SASE hackathon and coordinating 5 committees.",
      "Directed a 66-person development team to build and maintain ufsase.com and semester-long tech-for-good projects, managing Agile sprints and PR reviews across 3 repositories.",
      "Reached 60+ members per session through workshops on API integration, full-stack development, and industry best practices."
    ],
    "url": "https://ufsase.com",
    "linkLabel": "Visit UF SASE"
  },
  {
    "id": "education",
    "category": "education",
    "title": "University of Florida",
    "subtitle": "B.S. Computer Science",
    "date": "Graduating May 2027",
    "year": "2027",
    "genres": [
      "Computer Science",
      "Mathematics",
      "Digital Arts & Science",
      "AI"
    ],
    "description": "B.S. in Computer Science at the University of Florida. Minor in Mathematics & Digital Arts & Science, with a Certificate in AI. GPA: 3.97/4.0.",
    "bullets": [
      "Expected graduation: May 2027.",
      "Relevant coursework: Data Structures and Algorithms, Intro to Machine Learning, Computer Networks, Operating Systems, and Linear Algebra."
    ]
  }
];

export const skillGroups = [
  {
    "title": "Languages",
    "subtitle": "The dialogue",
    "skills": [
      "Python",
      "Java",
      "TypeScript",
      "JavaScript",
      "Swift",
      "C++",
      "Go",
      "Rust",
      "SQL"
    ]
  },
  {
    "title": "Frontend & backend",
    "subtitle": "The production",
    "skills": [
      "React",
      "Vue.js",
      "React Native",
      "Next.js",
      "Node.js",
      "Spring Boot",
      "Express",
      "Firebase",
      "Supabase",
      "MySQL"
    ]
  },
  {
    "title": "Infrastructure & tooling",
    "subtitle": "Behind the scenes",
    "skills": [
      "Kubernetes",
      "Docker",
      "Terraform",
      "AWS",
      "Linux",
      "Git",
      "FFmpeg",
      "VMAF",
      "Grafana",
      "Prometheus",
      "Kibana",
      "OpenShift",
      "Jenkins",
      "Cloudflare Workers"
    ]
  },
  {
    "title": "AI-Assisted Development",
    "skills": [
      "Agentic workflows",
      "Paseo",
      "AXI",
      "Tailscale",
      "Claude",
      "Codex",
      "Gemini API",
      "RAG",
      "MongoDB Vector Search"
    ]
  }
];
