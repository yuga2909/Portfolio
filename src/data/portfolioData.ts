export interface NavItem {
  label: string;
  href: string;
}

export type SkillCategory = 'Programming' | 'Database' | 'Tools' | 'Interests';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  description: string;
  iconKey:
    | 'python'
    | 'java'
    | 'html'
    | 'css'
    | 'javascript'
    | 'sql'
    | 'git'
    | 'github'
    | 'vscode'
    | 'ai'
    | 'ml'
    | 'datascience'
    | 'software';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  highlights: string[];
  githubUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: 'Internship' | 'Certification';
  summary: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  institution?: string;
  category: 'First Prize' | 'Leadership' | 'Hackathon & Event';
  featured: boolean;
}

export interface CodingProfileItem {
  id: 'github' | 'leetcode' | 'linkedin';
  platform: string;
  handle: string;
  url: string;
  focus: string;
  actionLabel: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Yugachandran R S',
  headline: 'Building Intelligent Solutions. Creating Digital Experiences.',
  subtitle: 'AI & ML Student | Aspiring Software Engineer | Developer',
  introduction:
    "I'm passionate about Artificial Intelligence, Machine Learning and Software Development. I enjoy turning ideas into practical solutions through technology, creativity and continuous learning.",
  typingRoles: [
    'AI & ML Enthusiast',
    'Python Developer',
    'Software Engineer',
    'Problem Solver',
  ],
  heroImage: '/src/assets/images/hero_neural_core_1796980417756.jpg',
  resumeUrl: '/Yugachandran_RS_Resume.pdf',
  resumeFilename: 'Yugachandran_RS_Resume.pdf',
  footerTagline: 'Building. Learning. Innovating.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS = {
  github: 'https://github.com/yuga2909/yuga2909',
  leetcode: 'https://leetcode.com/u/yuga2909',
  linkedin: 'https://www.linkedin.com/in/yugachandran-r-s-331987303',
} as const;

export const CONTACT_INFO = {
  phone: '+91 9003463789',
  phoneHref: 'tel:+919003463789',
  // Editable email placeholder: replace with your final contact email before publishing
  emailPlaceholder: 'your.email@example.com',
  isEmailPlaceholder: true,
  location: 'Coimbatore, Tamil Nadu, India',
} as const;

export const ABOUT_INFO = {
  college: 'VSB College of Engineering Technical Campus, Coimbatore',
  degree: 'B.E. Artificial Intelligence and Machine Learning',
  biography: [
    'I am currently pursuing a B.E. in Computer Science and Engineering (Artificial Intelligence and Machine Learning) at VSB College of Engineering Technical Campus, Coimbatore.',
    'With a strong foundation in Python, Java, SQL, and modern web technologies, I focus on applying machine learning models, intelligent systems, and clean software engineering practices to solve real-world challenges.',
    'Beyond coursework, I actively contribute to student entrepreneurship and technical communities as Secretary of E-Cell VSBCETC and coordinator for national-level technical symposiums.',
  ],
  education: [
    {
      label: 'Undergraduate Degree',
      title: 'B.E. CSE (AIML)',
      institution: 'VSB College of Engineering Technical Campus, Coimbatore',
      period: '2024–2028',
      score: 'CGPA: 8.6',
    },
    {
      label: 'Higher Secondary',
      title: 'Class XII (CBSE)',
      institution: 'Central Board of Secondary Education',
      period: 'Completed',
      score: '82%',
    },
  ],
};

export const SKILLS: SkillItem[] = [
  {
    name: 'Python',
    category: 'Programming',
    description: 'Primary language for machine learning workflows, data analysis, and scripting.',
    iconKey: 'python',
  },
  {
    name: 'Java',
    category: 'Programming',
    description: 'Object-oriented application development and core algorithmic problem solving.',
    iconKey: 'java',
  },
  {
    name: 'HTML',
    category: 'Programming',
    description: 'Semantic document structure and accessible web markup.',
    iconKey: 'html',
  },
  {
    name: 'CSS',
    category: 'Programming',
    description: 'Responsive layouts, modern styling architecture, and fluid visual interfaces.',
    iconKey: 'css',
  },
  {
    name: 'JavaScript',
    category: 'Programming',
    description: 'Interactive client-side logic and dynamic web experiences.',
    iconKey: 'javascript',
  },
  {
    name: 'SQL',
    category: 'Database',
    description: 'Relational data modelling, structured querying, and schema design.',
    iconKey: 'sql',
  },
  {
    name: 'Git',
    category: 'Tools',
    description: 'Distributed version control, branching workflows, and change tracking.',
    iconKey: 'git',
  },
  {
    name: 'GitHub',
    category: 'Tools',
    description: 'Collaborative code hosting, repository management, and project documentation.',
    iconKey: 'github',
  },
  {
    name: 'VS Code',
    category: 'Tools',
    description: 'Primary development environment for Python, Java, and web projects.',
    iconKey: 'vscode',
  },
  {
    name: 'Artificial Intelligence',
    category: 'Interests',
    description: 'Designing intelligent systems capable of reasoning and decision support.',
    iconKey: 'ai',
  },
  {
    name: 'Machine Learning',
    category: 'Interests',
    description: 'Building predictive models such as Random Forest for real-world datasets.',
    iconKey: 'ml',
  },
  {
    name: 'Data Science',
    category: 'Interests',
    description: 'Extracting operational insights and patterns from structured data.',
    iconKey: 'datascience',
  },
  {
    name: 'Software Engineering',
    category: 'Interests',
    description: 'Structured architecture, clean implementation, and reliable digital products.',
    iconKey: 'software',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'line-following-robot',
    title: 'Line Following Robot',
    category: 'Robotics & Embedded Systems',
    summary:
      'A sensor-based robot that follows predefined paths using a microcontroller, real-time motor control and path correction.',
    image: '/src/assets/images/project_line_robot_1796980418310.jpg',
    imageAlt: 'Abstract technical render of an autonomous sensor-guided line following robot',
    technologies: ['Microcontroller', 'Sensors', 'Real-Time Motor Control', 'Path Correction'],
    highlights: [
      'Reads continuous surface feedback from optical sensor arrays to detect path alignment.',
      'Executes real-time motor control adjustments through microcontroller logic for stable turns.',
      'Implements closed-loop path correction to maintain reliable trajectory tracking.',
    ],
    githubUrl: SOCIAL_LINKS.github,
  },
  {
    id: 'ai-blood-bank-network',
    title: 'AI Blood Bank Intelligence Network',
    category: 'AI & Healthcare Platform',
    summary:
      'A regional intelligent platform connecting hospitals, blood banks, collection centres and voluntary donors.',
    image: '/src/assets/images/project_blood_network_1796980421299.jpg',
    imageAlt: 'Abstract 3D network visualization of interconnected healthcare and blood bank nodes',
    technologies: ['Artificial Intelligence', 'Intelligent Coordination', 'Regional Platform'],
    highlights: [
      'Unifies hospitals, blood banks, collection centres, and voluntary donors in one regional network.',
      'Designed around intelligent coordination to streamline blood availability and matching workflows.',
      'Focuses on timely accessibility and structured communication across healthcare stakeholders.',
    ],
    githubUrl: SOCIAL_LINKS.github,
  },
  {
    id: 'kochi-metro-planning',
    title: 'Kochi Metro Train Planning System',
    category: 'Machine Learning & Transit Analytics',
    summary:
      'A passenger-demand prediction project using a Random Forest ML model to analyse operational requirements.',
    image: '/src/assets/images/project_metro_ml_1796980419084.jpg',
    imageAlt: 'Abstract architectural visualization of urban metro corridors and machine learning pathways',
    technologies: ['Random Forest ML', 'Passenger-Demand Prediction', 'Operational Analysis'],
    highlights: [
      'Applies a Random Forest machine learning model to forecast passenger demand patterns.',
      'Analyses operational requirements to support data-driven transit planning decisions.',
      'Bridges predictive modelling with practical urban rail scheduling insights.',
    ],
    githubUrl: SOCIAL_LINKS.github,
  },
];

export const INTERNSHIPS: ExperienceItem[] = [
  {
    id: 'edify-aiml',
    role: 'AIML Intern',
    organization: 'Edify Techno Solutions',
    type: 'Internship',
    summary:
      'Hands-on internship focused on Artificial Intelligence and Machine Learning concepts and practical model workflows.',
  },
  {
    id: 'codec-java',
    role: 'Java Developer',
    organization: 'Codec Technologies',
    type: 'Internship',
    summary:
      'Applied core Java programming principles and structured software development practices in an internship setting.',
  },
];

export const CERTIFICATIONS: ExperienceItem[] = [
  {
    id: 'infosys-python',
    role: 'Python Programming',
    organization: 'Infosys Springboard',
    type: 'Certification',
    summary:
      'Verified foundational proficiency in Python programming syntax, logic, and problem-solving patterns.',
  },
  {
    id: 'nptel-iot',
    role: 'Internet of Things',
    organization: 'NPTEL',
    type: 'Certification',
    summary:
      'Completed coursework covering connected devices, sensor interfacing, and IoT system architecture.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'cipher-conquest',
    title: '1st Prize — CipherConquest',
    event: "Kriya'26",
    institution: 'PSGITECH',
    category: 'First Prize',
    featured: true,
  },
  {
    id: 'design-dazzle',
    title: '1st Prize — DesignDazzle',
    event: "Kalam'25",
    institution: 'Dr. MGR University',
    category: 'First Prize',
    featured: true,
  },
  {
    id: 'ecell-secretary',
    title: 'Secretary',
    event: 'E-Cell VSBCETC',
    institution: 'VSB College of Engineering Technical Campus',
    category: 'Leadership',
    featured: false,
  },
  {
    id: 'coordinator-symposiums',
    title: 'Coordinator',
    event: "NEXUS'25 and INFOTRIX'25",
    institution: 'Technical Symposiums',
    category: 'Leadership',
    featured: false,
  },
  {
    id: 'inquery-xactitude',
    title: 'Participant — Inquery',
    event: "Xactitude'26",
    category: 'Hackathon & Event',
    featured: false,
  },
  {
    id: 'sih-internal',
    title: 'Internal Hackathon Participant',
    event: 'Smart India Hackathon (SIH) 2025 & 2026',
    category: 'Hackathon & Event',
    featured: false,
  },
];

export const CODING_PROFILES: CodingProfileItem[] = [
  {
    id: 'github',
    platform: 'GitHub',
    handle: 'yuga2909',
    url: SOCIAL_LINKS.github,
    focus: 'Source code repositories, academic builds, and project documentation.',
    actionLabel: 'Visit GitHub',
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    handle: 'u/yuga2909',
    url: SOCIAL_LINKS.leetcode,
    focus: 'Algorithmic problem solving, data structures, and coding practice.',
    actionLabel: 'Visit LeetCode',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    handle: 'yugachandran-r-s',
    url: SOCIAL_LINKS.linkedin,
    focus: 'Academic milestones, internships, certifications, and leadership updates.',
    actionLabel: 'Connect on LinkedIn',
  },
];
