import { Project, Experience, Skill, Testimonial } from './types';

export const PERSONAL_INFO = {
  name: "Alex Thorne",
  title: "Senior Full-Stack Engineer & Architect",
  location: "San Francisco, California",
  email: "alex.thorne@dev.io",
  phone: "+1 (555) 349-8201",
  experienceYears: 8,
  completedProjects: 42,
  coffeeConsumed: "1,240+",
  clientsWorldwide: "15+",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  avatar: "/src/assets/images/developer_portrait_1782159284172.jpg",
  tagline: "Building high-performance, elegant systems that scale.",
  bio: "I am a design-driven software architect specializing in distributed Backends, blazing-fast Frontends, and high-fidelity interactive user experiences. With over 8 years of professional experience, I help modern systems scale efficiently while maintaining structural cleanliness and accessible design. I bridge the gap between complex engineering concepts and beautiful, intuitive user-facing interfaces."
};

export const SKILL_CATEGORIES = [
  { id: 'frontend', title: 'Frontend Development', icon: 'Layout' },
  { id: 'backend', title: 'Backend Development', icon: 'Server' },
  { id: 'database', title: 'Database & Cloud', icon: 'Database' },
  { id: 'design', title: 'UI/UX & Systems Design', icon: 'Compass' }
] as const;

export const SKILLS: Skill[] = [
  // Frontend
  { name: "React / Next.js", level: 95, category: "frontend", iconName: "React" },
  { name: "TypeScript", level: 92, category: "frontend", iconName: "Shield" },
  { name: "Tailwind CSS", level: 98, category: "frontend", iconName: "Wind" },
  { name: "Data Visualization (D3.js / Recharts)", level: 85, category: "frontend", iconName: "BarChart" },
  { name: "Framer Motion (Animations)", level: 88, category: "frontend", iconName: "Sparkles" },
  
  // Backend
  { name: "Node.js & Express", level: 90, category: "backend", iconName: "Cpu" },
  { name: "Golang (Go)", level: 80, category: "backend", iconName: "Terminal" },
  { name: "REST & GraphQL APIs", level: 94, category: "backend", iconName: "Globe" },
  { name: "Microservices", level: 85, category: "backend", iconName: "GitMerge" },
  
  // Database
  { name: "PostgreSQL", level: 89, category: "database", iconName: "DbTable" },
  { name: "Redis (Caching)", level: 85, category: "database", iconName: "Zap" },
  { name: "MongoDB", level: 82, category: "database", iconName: "Layers" },
  { name: "Docker & AWS/GCP", level: 80, category: "database", iconName: "Cloud" },
  
  // Design
  { name: "Figma (UI/UX)", level: 85, category: "design", iconName: "PenTool" },
  { name: "Responsive Layouts", level: 100, category: "design", iconName: "Smartphone" },
  { name: "Design Tokens & Systems", level: 90, category: "design", iconName: "Palette" },
  { name: "Accessibility (WCAG)", level: 86, category: "design", iconName: "UserCheck" }
];

export const PROJECTS: Project[] = [
  {
    id: "aether",
    title: "Aether Telemetry & Analytics",
    description: "Real-time streaming telemetry dashboard optimizing huge packets with custom canvas filters.",
    longDescription: "Aether is a mission-critical observability platform designed for real-time telemetry processing in smart manufacturing ecosystems. It ingests thousands of high-frequency events per second, visualizes network conditions via a high-performance custom D3.js engine, and decreases telemetry monitoring overhead noticeably. Built with Go microservices behind Gated REST channels, and powered by standard key-caching layers.",
    image: "aether_analytics",
    tags: ["React", "TypeScript", "D3.js", "Golang", "Redis"],
    liveUrl: "#demo-aether",
    githubUrl: "https://github.com",
    featured: true,
    metrics: { label: "Ingestion Latency", value: "< 14ms" }
  },
  {
    id: "nexus",
    title: "Nexus Collaborative Canvas",
    description: "High-fidelity design editor utilizing local caches and WebRTC for zero-delay collaboration.",
    longDescription: "Nexus is a lightweight design-to-spec workspace focusing on pixel precision and seamless multi-user collaboration. It incorporates standard canvas rendering pipelines with client-side CRDT (Conflict-free Replicated Data Types) syncing, enabling teams to co-develop site mockups, component compositions, and logical diagrams in real time without a dedicated persistent central controller.",
    image: "nexus_canvas",
    tags: ["React", "TypeScript", "Canvas API", "Tailwind CSS", "WebRTC"],
    liveUrl: "#demo-nexus",
    githubUrl: "https://github.com",
    featured: true,
    metrics: { label: "Collaborative Sync", value: "Realtime" }
  },
  {
    id: "solstice",
    title: "Solstice DB Explorer",
    description: "An elegant interactive schema visualization and query analyzer console for transactional datastores.",
    longDescription: "Solstice is an developer sandbox application for schema monitoring and query analysis across Postgres and key-value datastores. It maps relational keys, plots historical indexing sizes, aggregates querying speeds over timeseries grids using Recharts, and exposes custom execution trees. Designed specifically for system admins to visualize locks and index optimizations interactively.",
    image: "solstice_db",
    tags: ["React", "Node.js", "PostgreSQL", "Recharts", "Express"],
    liveUrl: "#demo-solstice",
    githubUrl: "https://github.com",
    featured: false,
    metrics: { label: "Query Speeds", value: "3x Faster" }
  },
  {
    id: "chroma",
    title: "Chroma UI Component System",
    description: "Enterprise component library and token parser featuring fluid responsive grids and high contrast.",
    longDescription: "Chroma is a visual construction kit designed for accessibility compliance (WCAG 2.1 AA) and customizable themes. It aggregates high-level composable elements styled purely with tailwind primitives, incorporates fluid typography scaling, and outputs standardized theme configurations dynamically. It features built-in screen reader announcements and interactive nested navigational layouts.",
    image: "chroma_ui",
    tags: ["React", "Tailwind CSS", "Framer Motion", "Figma", "Radix UI"],
    liveUrl: "#demo-chroma",
    githubUrl: "https://github.com",
    featured: false,
    metrics: { label: "Accessibility Score", value: "100%" }
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    role: "Lead Systems Architect & Engineer",
    company: "Novus Labs",
    companyUrl: "https://novuslabs.com",
    period: "2024 - Present",
    description: "Direct backend orchestration, core framework redesigns, and dynamic viewport layouts for global client suites.",
    points: [
      "Designed and deployed a serverless telemetry capture channel handling 1.5M daily active updates.",
      "Re-architected core frontend modules, improving PageSpeed performance scores from 64 to 98.",
      "Spearheaded cloud configuration migrations, slashing data payload cost by 26% using compressed indexing pools.",
      "Mentored a cross-functional team of 8 junior and mid-level developers on advanced TypeScript conventions and state hydration."
    ],
    tags: ["React", "Go", "Docker", "AWS", "System Performance"]
  },
  {
    id: "exp-2",
    role: "Senior Full-Stack Engineer",
    company: "Helix Grid Systems",
    companyUrl: "https://helixgrid.io",
    period: "2021 - 2024",
    description: "Delivering real-time data visualizers and building micro-frontend foundations for enterprise telemetry.",
    points: [
      "Created an asynchronous data loading pipeline reducing user interactive timeouts by 40%.",
      "Pioneered a company-wide shared design tokens repository using custom automated tailwind configuration trees.",
      "Collaborated on designing high-fidelity offline database utilities with local synchronization capabilities.",
      "Achieved 95%+ unit and integration test coverage across primary client dashboard views."
    ],
    tags: ["TypeScript", "Node.js", "PostgreSQL", "D3.js", "Jest"]
  },
  {
    id: "exp-3",
    role: "Full-Stack Web Developer",
    company: "Apex Digital Agency",
    companyUrl: "https://apexdigital.com",
    period: "2018 - 2021",
    description: "Creating client landing pages, cloud control panels, and modular customer-facing APIs.",
    points: [
      "Engineered 12 fully custom responsive customer portals, matching custom Figma mockups with absolute fidelity.",
      "Integrated secure multi-platform payment gateways processing over $400k in monthly checkout volumes.",
      "Built custom automated mailing microservices handling distributed templates for newsletter campaigns.",
      "Consulted with more than 30 business stakeholders on responsive interfaces and UX architecture."
    ],
    tags: ["React", "Express", "MongoDB", "Figma Integration", "SaaS"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Dr. Evelyn Vance",
    role: "VP of Engineering",
    company: "Novus Labs",
    content: "Alex is an outstanding technical strategist who understands the intersection of robust backend performance and meticulous frontend typography. He delivers well-commented, modular architecture that significantly reduces maintenance debt. He single-handedly saved several key timelines.",
    rating: 5,
    avatar: "EV"
  },
  {
    id: "test-2",
    name: "Marcus Brodie",
    role: "Senior Product Principal",
    company: "Helix Grid Labs",
    content: "Working alongside Alex was a masterclass in details. His commitment to design accuracy is unprecedented; our visual grids are flawless on every single viewport. He possesses a unique ability to talk database strategies and responsive CSS in the exact same minute.",
    rating: 5,
    avatar: "MB"
  },
  {
    id: "test-3",
    name: "Sarah Jenkins",
    role: "Founder & Creative Director",
    company: "Aether Creative Agency",
    content: "Alex built our custom web app with an exceptional responsive framework that looks brilliant across desktops and handheld devices alike. The performance speed and smooth transitions feel incredibly premium. High fidelity from concept to launch!",
    rating: 5,
    avatar: "SJ"
  }
];
