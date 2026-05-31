export const profile = {
  name: "Kenny Dee Amorgiente",
  fullName: "Kenny Dee A. Amorgiente",
  title: "Web Developer",
  email: "kennydee.amorgiente@foundationu.com",
  location: "Basay, Negros Oriental, Philippines",
  resume: "/documents/Kenny_Dee_Amorgiente_Resume.pdf",
  avatar: "/images/profile/MyProfile.png",
};

export const navItems = [
  { label: "About", target: "about" },
  { label: "Stack", target: "tech-stack" },
  { label: "Projects", target: "projects" },
  { label: "Education", target: "education" },
  { label: "Certs", target: "certifications" },
  { label: "Contact", target: "contact" },
];

export const socialLinks = [
  { platform: "GitHub", url: "https://github.com/kennydeeamorgiente-arch" },
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/kennydee-amorgiente-9b18953ba/",
  },
  {
    platform: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61579390121143",
  },
  { platform: "Instagram", url: "https://www.instagram.com/kendeezzzz" },
  { platform: "Email", url: "mailto:kennydee.amorgiente@foundationu.com" },
];

export const heroStats = [
  { value: "4", label: "Case Studies" },
  { value: "2026", label: "Graduated" },
  { value: "3", label: "Certifications" },
  { value: "2+", label: "Years Building" },
];

export const aboutParagraphs = [
  "I'm Kenny Dee Amorgiente, a Web Developer and fresh IT graduate from Foundation University, Dumaguete City - Batch 2026.",
  "I specialize in building real, production-ready web systems: payroll dashboards, ticketing platforms, campus event approval flows, and parking management tools. Not just demos - systems people depend on.",
  "My work lives between thoughtful backend logic and interfaces that feel fast and natural to use. I care about clean architecture, clear data flow, and UI that does not need a manual.",
  "Currently open to roles, internships, or project collaborations where both backend depth and frontend quality matter.",
];

export const quickFacts = [
  "Basay, Negros Oriental, Philippines",
  "BSIT - Foundation University, 2026",
  "Cum Laude + Dean's Lister 2023-2026",
  "Open to Work - Web Developer Roles",
];

export const valuePills = [
  "Clean Architecture",
  "Fast UI",
  "Real Workflows",
  "Reliable Systems",
  "Thoughtful APIs",
];

export const currently = [
  "Basay, Negros Oriental",
  "Fresh Grad - Batch 2026",
  "Open for opportunities",
  "Building new projects",
];

export const techMarquee = [
  "React",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Flutter",
  "Framer Motion",
  "GSAP",
  "Node.js",
  "CodeIgniter 4",
  "MySQL",
  "PostgreSQL",
  "REST APIs",
  "Vector Embeddings",
  "OpenAI",
  "ChatGPT",
  "Codex",
  "Ollama",
  "Git",
  "GitHub",
  "Vercel",
  "XAMPP",
  "Figma",
  "Gmail API",
  "OAuth 2.0",
  "Tailwind CSS",
  "PHP",
  "Bootstrap",
];

export const stackCategories = [
  {
    id: "01",
    label: "Frontend",
    skills: [
      "React",
      "JavaScript",
      "TypeScript",
      "jQuery",
      "AJAX",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Flutter",
      "Next.js",
      "React Native",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
    ],
  },
  {
    id: "02",
    label: "Backend",
    skills: ["Node.js", "PHP", "CodeIgniter 4", "REST APIs", "API Integration"],
  },
  {
    id: "03",
    label: "Database",
    skills: ["MySQL", "PostgreSQL", "Vector Embeddings"],
  },
  {
    id: "04",
    label: "AI Tools",
    skills: ["OpenAI", "ChatGPT", "Codex", "Ollama", "Prompt Engineering", "Vector Embeddings"],
  },
  {
    id: "05",
    label: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Vercel",
      "XAMPP",
      "OAuth 2.0",
      "Gmail API",
      "System Design",
      "Networking Fundamentals",
      "Figma",
      "WordPress",
    ],
  },
];

export const projects = [
  {
    id: "01",
    badge: "Relevant Experience",
    title: "PacBiz Ticketing System",
    role: "IT Intern - Admin Dashboard Developer",
    problem:
      "Manual handling and triaging of support requests caused bottlenecks and delayed response times.",
    solution:
      "Built admin-facing dashboard views for ticket status, queues, workload tracking, support visibility, and Gmail OAuth email intake.",
    outcome:
      "Helped the IT support team review incoming requests with clearer status, queue, and workload context.",
    details: [
      "Built admin-facing dashboard views for ticket status, queues, workload tracking, and support visibility.",
      "Supported Gmail OAuth/email intake so incoming requests could enter the admin workflow cleanly.",
      "Structured dashboard data and ticket records for faster triage and clearer monitoring.",
    ],
    stack: {
      frontend: ["Next.js", "React", "Tailwind CSS"],
      backend: ["Node.js", "API Routes", "WebSocket-ready workflows"],
      framework: ["Next.js App Router"],
      database: ["MySQL"],
      integrations: ["Gmail OAuth", "Email automation"],
    },
    image: "/images/projects/Pac-Biz-TechView.png",
    accentColor: "#AEB8FF",
  },
  {
    id: "02",
    badge: "Relevant Experience",
    title: "Pasok-Pay",
    role: "Part-Time Web Developer",
    problem:
      "A product distributor struggled with manual payroll calculations and inaccurate clock-in/out tracking.",
    solution:
      "Built a comprehensive dashboard and timekeeping system to automate attendance tracking and compute payroll instantly.",
    outcome:
      "Eliminated manual errors in payroll computation and gave management real-time visibility into attendance.",
    details: [
      "Designed and developed full timekeeping interface with clock-in/out flows.",
      "Built payroll computation engine with role-based access for admin and employee views.",
      "Integrated dashboard reporting for attendance trends and payroll summaries.",
    ],
    stack: {
      frontend: ["Next.js", "React", "Tailwind CSS"],
      backend: ["Node.js", "API Routes"],
      framework: ["Next.js App Router"],
      database: ["PostgreSQL"],
    },
    image: "/images/projects/Pasokpay-adminhrview.png",
    accentColor: "#B8D8C4",
  },
  {
    id: "03",
    badge: "Capstone Project",
    title: "TapPark",
    role: "Web Developer - Admin Dashboard",
    problem:
      "Inefficient campus parking management led to congestion and lack of visibility into available spaces.",
    solution:
      "Developed the admin-side dashboard for managing parking areas, sections, attendants, reports, logs, subscriptions, and feedback.",
    outcome:
      "Provided clear operational visibility into campus parking utilization, reducing manual coordination effort.",
    details: [
      "Built multi-section admin dashboard covering parking areas, attendant management, and live slot visibility.",
      "Implemented report generation, activity logs, subscription tracking, and feedback modules.",
      "Designed data flows between physical tap events and admin visibility layer.",
    ],
    stack: {
      frontend: ["PHP Views", "Bootstrap", "jQuery"],
      backend: ["PHP", "CodeIgniter 4"],
      database: ["MySQL"],
    },
    image: "/images/projects/Tappark-dashboard-Admin.png",
    accentColor: "#F2B6A0",
  },
  {
    id: "04",
    badge: "University Project",
    title: "FUSOMS",
    role: "Web Developer - Full System",
    problem:
      "Student organizations lacked a unified platform to propose, approve, and track campus events.",
    solution:
      "Created a role-based management system to digitize event approvals and streamline university activity management.",
    outcome:
      "Recognized with Special Recognition Award for excellence in design and implementation. Reduced event approval turnaround significantly.",
    details: [
      "Built multi-role system with appropriate access per student, officer, admin, and approver role.",
      "Designed end-to-end event proposal, review, approval, and tracking pipeline.",
      "Received Special Recognition Award at Foundation University for this platform.",
    ],
    stack: {
      frontend: ["PHP Views", "Bootstrap", "jQuery"],
      backend: ["PHP", "CodeIgniter 4"],
      database: ["MySQL"],
    },
    image: "/images/projects/FUSOMS-AdminView.png",
    accentColor: "#E6C7F2",
  },
];

export const education = [
  {
    period: "2022 - 2026",
    degree: "Bachelor of Science in Information Technology",
    institution: "Foundation University",
    location: "Dumaguete City, Philippines",
    honors: "Graduated Cum Laude",
    achievements: [
      "Cum Laude - Batch 2026",
      "Dean's Lister for consistent academic excellence, 2023-2026",
      "Special Recognition Award for excellence in design and implementation of the FUSOMS platform",
    ],
    accent: "#B8D8C4",
  },
  {
    period: "2019 - 2021",
    degree: "Senior High School",
    institution: "Saint Augustine Academy of Bayawan Incorporated",
    location: "Bayawan, Negros Oriental",
    honors: "Graduated With Honors",
    achievements: [
      "Graduated With Honors",
      "Built the foundation for later IT and software development training",
    ],
    accent: "#AEB8FF",
  },
];

export const certifications = [
  {
    date: "March 25, 2025",
    title: "IT Essentials",
    issuer: "Cisco Networking Academy",
    tags: ["Hardware", "Software", "Troubleshooting"],
    icon: "cpu",
    accent: "#F2B6A0",
  },
  {
    date: "March 25, 2025",
    title: "Cyber Threat Management",
    issuer: "Cisco Networking Academy",
    tags: ["Threats", "Security", "Risk"],
    icon: "shield",
    accent: "#AEB8FF",
  },
  {
    date: "December 08, 2024",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    tags: ["Cybersecurity", "Networking", "Safety"],
    icon: "lock",
    accent: "#B8D8C4",
  },
];

export const contactMethods = [
  {
    type: "Email",
    value: "kennydee.amorgiente@foundationu.com",
    href: "mailto:kennydee.amorgiente@foundationu.com",
  },
  {
    type: "GitHub",
    value: "kennydeeamorgiente-arch",
    href: "https://github.com/kennydeeamorgiente-arch",
  },
  {
    type: "LinkedIn",
    value: "Kenny Dee Amorgiente",
    href: "https://www.linkedin.com/in/kennydee-amorgiente-9b18953ba/",
  },
  {
    type: "Location",
    value: "Basay, Negros Oriental, Philippines",
    href: null,
  },
];
