// Single source of truth for all portfolio content.
// Presentation components read from here — no hardcoded copy in JSX.

export const profile = {
  name: 'Krishna Singhal',
  identity: 'Software Engineer · Systems & Agentic AI',
  location: 'Phagwara, Punjab, India',
  email: 'krishnasinghal096@gmail.com',
  phone: '+91 6396097930',
  avatar: '/krishna-profile-picture.jpeg',
  links: {
    github: 'https://github.com/Krishnasinghal25',
    linkedin: 'https://www.linkedin.com/in/krishnasinghal25/',
    resume: '/resume.pdf',
    certificates:
      'https://drive.google.com/drive/folders/1EMMIp2d9TB1V3yu9BRXO8De4NxHTT_vl?usp=drive_link',
  },
  summary:
    'Computer Science undergraduate with 2+ years in object-oriented languages (C++, Java) and a solid foundation in data structures, algorithms, and operating systems. Comfortable across the full software development lifecycle — design, implementation, and testing — with project experience spanning algorithm simulation and cross-platform apps. Seeking a Software Engineering role to build reliable, high-quality, scalable software.',
};

// Headline stats for the cursor-mode hero.
export const stats = [
  { value: '2+', label: 'Years coding' },
  { value: '3', label: 'Shipped projects' },
  { value: '7.5', label: 'CGPA' },
  { value: '30+', label: 'Students mentored' },
];

// Nav sections for the scrolling cursor site.
export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'focus', label: 'Focus' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certs', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

// "What I do" — three focus pillars.
export const focus = [
  {
    icon: '⚙️',
    title: 'Systems & Algorithms',
    desc: 'OS concepts, data structures and clean OOP design — from CPU scheduling to efficient, testable code.',
    tags: ['C++', 'Java', 'DSA', 'Operating Systems'],
  },
  {
    icon: '📱',
    title: 'Application Development',
    desc: 'Cross-platform apps from requirements to release with scalable, reusable architecture.',
    tags: ['Flutter', 'Dart', 'State Mgmt'],
  },
  {
    icon: '🤖',
    title: 'Agentic AI',
    desc: 'Building autonomous, tool-using agents and multi-agent workflows with modern orchestration.',
    tags: ['LangGraph', 'AutoGen', 'MCP'],
  },
];

// Marquee ticker of technologies.
export const marquee = [
  'C++', 'Java', 'Python', 'JavaScript', 'SQL', 'Flutter', 'Dart',
  'Docker', 'Kubernetes', 'Git', 'LangGraph', 'AutoGen', 'MCP',
  'Power BI', 'Operating Systems', 'DBMS', 'Cloud',
];

// Currently focused on.
export const now = [
  'Deepening Agentic AI — agent orchestration, tool use & MCP',
  'Cloud Computing fundamentals (NPTEL)',
  'Strengthening DSA for interviews',
];

export const coursework = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Operating Systems',
  'DBMS',
  'Computer Networks',
  'Cloud Computing',
];

// The 5 orbiting nodes. `id` drives the panel that opens.
export const nodes = [
  { id: 'about', label: 'ABOUT', teaser: 'Who I am', angle: 270 },
  { id: 'projects', label: 'PROJECTS', teaser: '3 builds →', angle: 342 },
  { id: 'skills', label: 'SKILLS', teaser: 'The stack', angle: 54 },
  { id: 'experience', label: 'EXPERIENCE', teaser: 'CTO · CFO', angle: 126 },
  { id: 'contact', label: 'CONTACT', teaser: 'Say hi', angle: 198 },
];

export const education = [
  {
    degree: 'B.Tech, Computer Science & Engineering',
    school: 'Lovely Professional University, Phagwara',
    period: 'Aug 2023 – Present',
    detail: 'CGPA 7.50 · DSA, OOP, Operating Systems, DBMS, Computer Networks',
  },
  {
    degree: 'Senior Secondary (Class XII)',
    school: 'Saraf Public School, Khatima, Uttarakhand',
    period: '2022',
    detail: '79.60%',
  },
  {
    degree: 'Secondary (Class X)',
    school: 'Saraf Public School, Khatima, Uttarakhand',
    period: '2020',
    detail: '77.20%',
  },
];

export const projects = [
  {
    id: 'cpu-scheduler',
    title: 'CPU Scheduling Algorithm Simulator',
    category: 'Systems / Algorithms',
    stack: ['Java', 'OOP', 'Algorithms', 'Data Structures'],
    period: 'May 2025 – Jun 2025',
    role: 'Solo · Design & Implementation',
    hook: 'A modular simulator for FCFS, SJF, Priority & Round Robin.',
    viz: 'gantt',
    features: [
      'Four scheduling algorithms behind one clean interface',
      'Live Gantt chart + per-process metrics',
      'Benchmark mode comparing algorithms side by side',
    ],
    bullets: [
      'Engineered a modular CPU-scheduling simulator implementing FCFS, SJF, Priority, and Round Robin using object-oriented design.',
      'Benchmarked algorithms on avg waiting time, turnaround time, and CPU utilization to evaluate trade-offs.',
      'Applied queues, sorting, and scheduling to model OS process management.',
    ],
    highlight: '4 algorithms · benchmarked',
    link: '#',
  },
  {
    id: 'finance-app',
    title: 'Money & Finance Management App',
    category: 'Mobile / Cross-platform',
    stack: ['Flutter', 'Dart', 'State Mgmt'],
    period: 'Jun 2025 – Jul 2025',
    role: 'Solo · Requirements to Release',
    hook: 'Cross-platform tracking of income, expenses & budgets.',
    viz: 'donut',
    features: [
      'Track income, expenses & budgets across 10+ categories',
      'Real-time interactive spending charts',
      'Reusable widgets, single codebase for all platforms',
    ],
    bullets: [
      'Built a cross-platform finance app tracking income, expenses, and budgets across 10+ categories.',
      'Implemented efficient state management for real-time data and interactive spending charts.',
      'Designed reusable widgets and a scalable, platform-independent architecture.',
    ],
    highlight: '10+ categories · cross-platform',
    link: '#',
  },
  {
    id: 'employment-dashboard',
    title: 'Uttarakhand Employment Dashboard',
    category: 'Data / BI',
    stack: ['Power BI', 'SQL', 'DAX'],
    period: 'May 2025 – Jun 2025',
    role: 'Solo · Data Modeling & Viz',
    hook: 'District-level employment trends from public datasets.',
    viz: 'kpi',
    features: [
      'Interactive slicers, KPIs & drill-downs',
      '20+ DAX measures over government datasets',
      'Workforce, gender & sector insights for policy',
    ],
    bullets: [
      'Developed an interactive dashboard analyzing district-level employment trends from government datasets.',
      'Modeled data with 20+ DAX measures and dynamic slicers/KPIs surfacing workforce, gender, and sector insights.',
    ],
    highlight: '20+ DAX measures',
    link: '#',
  },
];

// Grouped skills with proficiency (0-100) for animated skill cards.
export const skills = [
  {
    group: 'Languages',
    icon: '⌘',
    items: [
      { name: 'C++', level: 88 },
      { name: 'Java', level: 90 },
      { name: 'C', level: 80 },
      { name: 'Python', level: 82 },
      { name: 'JavaScript', level: 78 },
      { name: 'SQL', level: 80 },
    ],
  },
  {
    group: 'Core CS',
    icon: '⚙',
    items: [
      { name: 'Data Structures & Algorithms', level: 88 },
      { name: 'OOP', level: 90 },
      { name: 'Operating Systems', level: 85 },
      { name: 'DBMS', level: 80 },
      { name: 'Computer Networks', level: 78 },
      { name: 'Cloud Computing', level: 75 },
    ],
  },
  {
    group: 'Tools & Platforms',
    icon: '🛠',
    items: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'Docker', level: 76 },
      { name: 'Kubernetes', level: 68 },
      { name: 'VS Code', level: 92 },
      { name: 'Power BI', level: 80 },
      { name: 'Excel', level: 82 },
    ],
  },
  {
    group: 'Frameworks & AI',
    icon: '🧠',
    items: [
      { name: 'Flutter / Dart', level: 82 },
      { name: 'Agentic AI', level: 80 },
      { name: 'LangGraph', level: 75 },
      { name: 'AutoGen', level: 72 },
      { name: 'MCP', level: 74 },
    ],
  },
];

// Engineering practices — shown as chips.
export const practices = [
  'Version Control',
  'Debugging',
  'Unit Testing',
  'Agile Collaboration',
  'Code Review',
  'Problem Solving',
];

export const experience = [
  {
    role: 'Chief Technical Officer',
    org: 'Microsoft Achievers Club',
    period: 'Sep 2024 – Present',
    metrics: [
      { value: 30, suffix: '+', label: 'members led' },
      { value: 8, suffix: '+', label: 'workshops delivered' },
    ],
    bullets: [
      'Lead end-to-end project development for a 30+ member student technical community.',
      'Delivered 8+ hands-on workshops, upskilling 30+ students in programming and modern tools.',
      'Mentor members through implementation, code reviews, and technical problem-solving.',
    ],
  },
  {
    role: 'Chief Financial Officer',
    org: 'Sanguine Club',
    period: 'Mar 2024 – Sep 2025',
    metrics: [
      { value: 10, suffix: '+', label: 'events managed' },
      { value: 20, suffix: '%', label: 'expenses reduced' },
    ],
    bullets: [
      'Managed budgets across 10+ events, reducing expenses by ~20% via structured monitoring.',
      'Prepared financial-performance reports supporting transparent, data-driven decisions.',
    ],
  },
];

export const certifications = [
  {
    name: 'AI Engineer, Agentic Track: Agent & MCP Course',
    by: 'Udemy',
    year: '2026',
    file: '/certs/agentic-ai.jpg',
    tag: 'Agentic AI',
  },
  {
    name: 'Cloud Computing',
    by: 'NPTEL',
    year: '2026',
    file: null,
    tag: 'Cloud',
    note: 'In progress',
  },
  {
    name: 'Master Generative AI & GenAI Tools',
    by: 'Udemy',
    year: '2025',
    file: '/certs/genai.jpg',
    tag: 'GenAI',
  },
  {
    name: 'Flutter & Dart — Cross-platform Development',
    by: 'Udemy',
    year: '2025',
    file: '/certs/flutter.pdf',
    tag: 'Mobile',
  },
  {
    name: 'Fundamentals of Network Communication',
    by: 'Coursera',
    year: '2024',
    file: '/certs/networks.pdf',
    tag: 'Networks',
  },
  {
    name: 'C++ Programming',
    by: 'Certification',
    year: '2024',
    file: '/certs/cpp.pdf',
    tag: 'C++',
  },
  {
    name: 'C++ & Data Structures',
    by: 'DevTown',
    year: '2024',
    file: '/certs/dsa-cpp.pdf',
    tag: 'DSA',
  },
  {
    name: 'Python for Beginners',
    by: 'Board Infinity',
    year: '2024',
    file: '/certs/python.pdf',
    tag: 'Python',
  },
];
