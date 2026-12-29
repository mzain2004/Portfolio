export type ProjectStatus = "live" | "in-progress" | "finalist" | "archive";

export type Project = {
  title: string;
  description: string;
  stack: readonly string[];
  href?: string;
  liveUrl?: string;
  status: ProjectStatus;
  impact?: string;
};

export const content = {
  hero: {
    name: "Muhammad Zain",
    statement:
      "I do not build dashboards for alerts. I build autonomous systems that make defenders faster than adversaries.",
    role: "CEO and director of Cygnus Ventures, founder of PhishSlayer. Bahawalpur, Pakistan.",
  },

  about: {
    paragraphs: [
      "I'm Zain, CEO and director of Cygnus Ventures SMC Pvt Ltd and founder of PhishSlayer, a security operations platform for service providers and enterprise security teams.",
      "My path started with web development in 2022 and moved through full-stack engineering, cloud, CI/CD, DevSecOps and AI-assisted security workflows. Today I build security products that take load off analysts, automate complex investigations, and turn scattered signals into verdicts backed by evidence.",
    ],
  },

  phishSlayer: {
    title: "PhishSlayer",
    description:
      "An autonomous security operations centre for managed security providers and enterprise teams. AI agents take an alert from first triage to a verdict with the evidence attached. It is live, and I am still building it.",
    // The way an alert goes through the product, in this order
    steps: [
      { name: "Ingest", detail: "Email threads, endpoint alerts and identity signals from Microsoft Graph come in." },
      { name: "Enrich", detail: "Agents connect the indicators and work out the attack path." },
      { name: "Triage", detail: "Three levels: triage, identity investigation, then forensic reconstruction." },
      { name: "Respond", detail: "Actions such as quarantine wait for approval, and every tenant stays separate." },
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "LangGraph", "Wazuh", "Docker", "Azure"],
  },

  skills: {
    core: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Clerk", "Docker", "React"],
    cyberCloud: ["Microsoft Azure", "Wazuh", "LangGraph", "SOC Automation", "Multi-tenant Security", "DevSecOps"],
    systems: ["CI/CD", "GitHub Actions", "Cloud Deployment", "Network Design", "Cryptography"],
  },

  certifications: [
    {
      name: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
      issuer: "Oracle",
      issued: "Oct 2025",
      expires: "Oct 2027",
      status: "Active",
    },
    {
      name: "Microsoft Office Specialist: Word Associate (Office 2019)",
      issuer: "Microsoft",
      issued: "Mar 2025",
      status: "Verified",
    },
    {
      name: "Introduction to Software Engineering",
      issuer: "IBM",
      issued: "Mar 2025",
      credentialId: "QPG2QWS99M6X",
      status: "Verified",
      verifyUrl: "https://www.coursera.org/verify/QPG2QWS99M6X",
    },
  ],

  projects: {
    flagship: {
      title: "PhishSlayer",
      description:
        "Autonomous security operations platform whose agents triage, investigate and respond to threats.",
      stack: ["Next.js", "TypeScript", "Supabase", "AI Agents", "Azure"],
      href: "https://github.com/mzain2004/PhishSlayer",
      liveUrl: "https://phishslayer.tech",
      status: "live" as ProjectStatus,
    },
    security: [
      {
        title: "soc-autopilot-agent",
        description:
          "Built for the Global AI Hackathon's Autopilot Agent track (Qwen Cloud / Alibaba): an autonomous SOC operations agent extending PhishSlayer's L1/L2/L3 escalation architecture into a self-directing agent workflow with live MongoDB persistence.",
        stack: ["Python", "Qwen Cloud", "AI Agents", "MongoDB"],
        href: "https://github.com/mzain2004/soc-autopilot-agent",
        status: "in-progress" as ProjectStatus,
        impact: "Submitted to the Global AI Hackathon, July 2026",
      },
      {
        title: "Panacea",
        description:
          "Led a 5-person remote team to build a zero-trust network agent for hospital IIoT devices at RAISE Summit Hackathon 2026. Designed continuous device verification and micro-segmentation for clinical networks where legacy medical devices can't run traditional endpoint agents.",
        stack: ["Python", "Zero-Trust", "IIoT Security", "Network Agents"],
        href: "https://github.com/brian-mwirigi/Panecea",
        status: "finalist" as ProjectStatus,
        impact: "Finalist at the RAISE Summit Hackathon 2026, as lead security architect",
      },
      {
        title: "ABTechSolutions",
        description:
          "Enterprise network architecture project with segmentation, security-minded topology, and scalability planning.",
        stack: ["Network Design", "Security", "Infrastructure"],
        status: "archive" as ProjectStatus,
        impact: "Enterprise-grade network blueprint",
      },
      {
        title: "Pakistani Route Optimizer",
        description:
          "C++ algorithmic route optimization for ride-share mobility scenarios in Pakistan.",
        stack: ["C++", "Algorithms", "Optimization"],
        status: "archive" as ProjectStatus,
        impact: "Time and cost efficiency heuristics",
      },
      {
        title: "Scientific Calculator",
        description:
          "x86 assembly calculator demonstrating CPU-level logic, memory management, and control flow.",
        stack: ["x86 Assembly", "COAL", "Low-level"],
        status: "archive" as ProjectStatus,
        impact: "Systems-level arithmetic engine",
      },
      {
        title: "ReelSaver+",
        description:
          "Android utility for fast reel saving with performance-conscious mobile UX.",
        stack: ["Android", "Java/Kotlin", "Mobile UX"],
        status: "in-progress" as ProjectStatus,
      },
    ] satisfies Project[],
    early: [
      {
        title: "Spotify UI Clone",
        description: "A music player in the browser, styled after Spotify.",
        stack: ["HTML", "CSS"],
        href: "https://github.com/mzain2004/Spotify-UI-Clone",
        status: "archive" as ProjectStatus,
      },
      {
        title: "Dynamic News Portal",
        description: "A news page that reads the latest headlines from the GNews API.",
        stack: ["JavaScript", "GNews API"],
        href: "https://github.com/mzain2004/Dynamic-News-Portal",
        status: "archive" as ProjectStatus,
      },
      {
        title: "CRUD App PHP",
        description: "A small stock list with PHP and MySQL.",
        stack: ["PHP", "HTML", "CSS"],
        href: "https://github.com/mzain2004/CRUD-App-PHP",
        status: "archive" as ProjectStatus,
      },
    ] satisfies Project[],
  },

  experience: [
    {
      title: "Chief Executive Officer",
      organization: "Cygnus Ventures SMC Pvt Ltd",
      period: "Apr 2026 to Present",
      location: "Kahror Pakka, Punjab, Pakistan, remote",
      bullets: [
        "Incorporated and registered Cygnus Ventures SMC Pvt Ltd as a private limited cybersecurity company (SECP Corporate ID: 0333221, FBR taxpayer registered Bahawalpur RTO, PSEB registered: Z-25-19734/26).",
        "Building Cygnus Ventures as the company behind PhishSlayer, driving security product strategy and corporate operations.",
        "Focused on autonomous SOC intelligence, MSSP workflows, cloud security infrastructure, and enterprise security tooling."
      ],
    },
    {
      title: "Founder & Lead Engineer",
      organization: "PhishSlayer",
      period: "Feb 2026 to Present",
      location: "Bahawalpur, Punjab, Pakistan, remote",
      bullets: [
        "Architected and deployed an autonomous SOC intelligence platform for MSSPs and enterprise security teams, delivering evidence-backed verdicts to reduce analyst overload.",
        "Built a 3-layer SOC workflow (L1 triage, L2 identity investigation, L3 forensic reconstruction) using LangGraph multi-agent architecture.",
        "Implemented tenant-aware MSSP architecture, RBAC, credential isolation, and approval-based response actions."
      ],
    },
    {
      title: "Web Development Intern",
      organization: "Digital Empowerment Network",
      period: "Jul 2025 to Aug 2025",
      location: "Islamabad, Pakistan, remote",
      bullets: [
        "Acquired hands-on exposure to frontend/backend web development fundamentals in a remote team setting.",
        "Collaborated on practical project workflows, version control, and responsive user interfaces."
      ],
    },
    {
      title: "Web Developer / Security Builder",
      organization: "Self Taught",
      period: "2022 to 2025",
      location: "Remote",
      bullets: [
        "Built foundations in frontend development, backend APIs, Linux systems, and GitHub workflows.",
        "Developed 10+ projects across HTML, CSS, JavaScript, PHP, and React.",
        "Transitioned into cybersecurity product building after establishing core software engineering skills."
      ],
    },
  ],

  education: [
    {
      title: "BS Cyber Security",
      school: "Air University Multan Campus",
      date: "Feb 2025 to Jun 2028",
      description: "Studying BS Cyber Security at Air University Multan Campus until Jun 2028, building core cybersecurity concepts, programming, networking, and software engineering foundations while simultaneously pursuing company building and security product engineering.",
    },
    {
      title: "BS Data Science",
      school: "Air University Islamabad",
      date: "Sep 2024 to Feb 2025",
      description: "Studied early data science foundations before switching focus toward cybersecurity and security product development."
    },
    { title: "Intermediate ICS", school: "Punjab Group of Colleges", date: "2021 to 2023" },
  ],

  contact: {
    headline: "Let's build something",
    subline: "I'm open to advisory roles and serious conversations about security products.",
  },
} as const;
