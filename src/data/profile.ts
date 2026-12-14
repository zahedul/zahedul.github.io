export interface ProfileLink {
  label: string;
  href: string;
  display: string;
}

export interface Metric {
  value: string;
  label: string;
  source: string;
}

export interface Role {
  company: string;
  companyUrl?: string;
  title: string;
  period: string;
  summary: string;
  achievements: string[];
  stack: string[];
  isCurrent: boolean;
}

export interface EarlierRole {
  company: string;
  title: string;
  period: string;
  note: string;
}

export interface Project {
  name: string;
  href: string;
  description: string;
  features: string[];
  stack: string[];
}

export interface MinorProject {
  name: string;
  href: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface Profile {
  name: string;
  headline: string;
  currentRole: string;
  location: string;
  siteUrl: string;
  avatarPath: string;
  tagline: string;
  about: string[];
  email: string;
  links: ProfileLink[];
  metrics: Metric[];
  roles: Role[];
  earlierRoles: EarlierRole[];
  projects: Project[];
  minorProjects: MinorProject[];
  skillGroups: SkillGroup[];
  education: Education;
  quote: string;
}

export const navItems: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'impact', label: 'Impact' },
  { id: 'experience', label: 'Experience' },
  { id: 'writing', label: 'Writing' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Stack' },
];

export const profile: Profile = {
  name: 'Zahedul Alam',
  headline: 'Engineering Leader · Software Architect',
  currentRole: 'Lead Software Engineer at Innospace Infotech',
  location: 'Dhaka, Bangladesh',
  siteUrl: 'https://zahedul.github.io',
  avatarPath: '/avatar.jpg',
  tagline:
    'I design, build and modernize backend systems and cloud platforms, and lead the teams that run them.',
  about: [
    'I have spent 15+ years building backend systems: food delivery platforms in Dubai and Qatar, a payment gateway in Bangladesh, a live sports streaming platform used by millions, and a SaaS advergaming platform at Flarie.',
    'Today I lead a cross-functional team of 12–15 at Innospace Infotech. I set technical direction for enterprise ERP platforms, guide the move from Oracle to PostgreSQL, and keep production fast and stable on AWS.',
    'I do my best work where architecture, data and people meet: untangling a legacy system, making a slow database fast, or turning one-off integrations into a pattern a team can repeat in days.',
    'Outside work I build small, sharp tools in Rust.',
  ],
  email: 'z.alam015@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/zahedul', display: 'github.com/zahedul' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/zahedul-alam',
      display: 'linkedin.com/in/zahedul-alam',
    },
    { label: 'Email', href: 'mailto:z.alam015@gmail.com', display: 'z.alam015@gmail.com' },
  ],
  metrics: [
    { value: '15+', label: 'years building backend systems', source: 'Since 2011' },
    { value: '12–15', label: 'people led across engineering, design, QA and PM', source: 'Innospace' },
    { value: '40M+', label: 'records in the databases I tune', source: 'Innospace' },
    { value: '20×', label: 'faster builds after moving 12+ microservices to Node.js 20', source: 'Flarie' },
    { value: '~2 days', label: 'to ship a new CRM integration, across 12+ built', source: 'Flarie' },
    { value: '7d → 1h', label: 'developer environment setup', source: 'Workspace Infotech' },
  ],
  roles: [
    {
      company: 'Innospace Infotech',
      title: 'Lead Software Engineer',
      period: 'Nov 2025 – Present',
      summary:
        'Lead a cross-functional team across backend, frontend, UI/UX, QA and project management, owning architecture and delivery for enterprise ERP platforms.',
      achievements: [
        'Set technical direction and backend architecture on Node.js, NestJS and PostgreSQL',
        'Drive legacy modernization, including an Oracle-to-PostgreSQL migration',
        'Tune database performance on datasets of 40M+ records',
        'Run AWS infrastructure (ECS, RDS, S3, CloudFront, ALB) and CI/CD on CodePipeline and GitHub Actions',
        'Mentor engineers and own production stability through monitoring and incident response',
      ],
      stack: ['Node.js', 'NestJS', 'PostgreSQL', 'AWS ECS', 'RDS', 'CloudFront'],
      isCurrent: true,
    },
    {
      company: 'Flarie',
      companyUrl: 'https://www.flarie.com',
      title: 'Lead Software Engineer',
      period: 'Jul 2023 – Sep 2025',
      summary:
        'Led backend engineering for a SaaS advergaming platform, managing backend engineers and working directly with international product and engineering teams.',
      achievements: [
        'Led the migration of 12+ microservices from Node.js 14 to 20, closing security vulnerabilities and making builds 20× faster',
        'Designed 12+ CRM integrations (HubSpot, Salesforce, Zoho) on Strategy and Factory patterns, cutting a new integration to about two days',
        'Reduced operational overhead for sales teams by about 5%',
      ],
      stack: ['Node.js', 'TypeScript', 'Microservices', 'AWS', 'HubSpot', 'Salesforce'],
      isCurrent: false,
    },
    {
      company: 'Craftsmen (M2A Media | DAZN)',
      title: 'Software Development Engineer II',
      period: 'Dec 2020 – Jun 2023',
      summary: 'Backend engineering for a global live sports streaming platform serving millions of users.',
      achievements: [
        'Optimized distributed microservices and API layers, improving performance by about 3%',
        'Kept systems reliable through high-concurrency live events alongside the architecture team',
        'Automated engineering workflows in Python, improving developer productivity by about 20%',
      ],
      stack: ['Python', 'AWS', 'Microservices', 'Live streaming'],
      isCurrent: false,
    },
    {
      company: 'iDare Bangladesh',
      title: 'Lead Application Engineer',
      period: 'May 2020 – Nov 2020',
      summary: 'Led development of the iDare Engine and took it to its first production release.',
      achievements: [
        'Built the engine on Python, Django, FastAPI, PostgreSQL and RabbitMQ',
        'Set up AWS infrastructure (EC2, Lambda, databases) and automated deployments with Ansible',
      ],
      stack: ['Python', 'Django', 'FastAPI', 'RabbitMQ', 'Ansible'],
      isCurrent: false,
    },
  ],
  earlierRoles: [
    {
      company: 'Portonics',
      title: 'Senior Software Engineer',
      period: '2019 – 2020',
      note: 'Added subscriptions to the Portwallet gateway: +20% recurring revenue',
    },
    {
      company: 'Inovio',
      title: 'Senior Software Engineer',
      period: '2015 – 2019',
      note: 'Launched Urbanchef (Dubai) and Akly (Qatar) with real-time ordering and tracking',
    },
    {
      company: 'Workspace Infotech',
      title: 'Senior Software Engineer',
      period: '2013 – 2015',
      note: 'Took production crashes from 2–3 a week to zero; setup from 7 days to under an hour',
    },
    {
      company: 'Bengal Solutions',
      title: 'Software Engineer',
      period: '2011 – 2013',
      note: 'Where it started',
    },
  ],
  projects: [
    {
      name: 'Oxbench',
      href: 'https://github.com/zahedul/oxbench',
      description: 'A native, offline workbench of sixteen everyday developer tools in one fast desktop app.',
      features: [
        'JSON viewer, JWT decoder, hash, key and password generators, text compare and more',
        'Encrypted vault (AES-256-GCM); no accounts, no telemetry, no network calls',
        'Keyboard first: ⌘K finds any tool; installers for macOS, Windows and Linux',
      ],
      stack: ['Rust', 'egui'],
    },
    {
      name: 'DB Refresh',
      href: 'https://github.com/zahedul/db-refresh',
      description: 'A macOS app that turns "refresh my local database from the latest S3 backup" into one button.',
      features: [
        'Parallel ranged S3 downloads, retried per part and pinned to the object ETag',
        'Passwords in the macOS Keychain behind Touch ID, never in scripts',
        'Restores in one transaction with a live, colour-coded log and a real cancel',
      ],
      stack: ['Rust', 'Dioxus', 'AWS SDK', 'PostgreSQL'],
    },
  ],
  minorProjects: [
    { name: 'quick0', href: 'https://github.com/zahedul/quick0', description: 'Manage Auth0 users quickly' },
    {
      name: 'leetcode-ts',
      href: 'https://github.com/zahedul/leetcode-ts',
      description: 'LeetCode solutions in TypeScript, with tests',
    },
  ],
  skillGroups: [
    { category: 'Languages', skills: ['TypeScript', 'JavaScript', 'Python', 'Rust', 'SQL'] },
    { category: 'Frameworks', skills: ['Node.js', 'NestJS', 'Express', 'Django', 'FastAPI'] },
    { category: 'Data', skills: ['PostgreSQL', 'MySQL', 'DynamoDB', 'MongoDB', 'Redis', 'RabbitMQ'] },
    {
      category: 'Cloud',
      skills: ['AWS ECS', 'EC2', 'Lambda', 'S3', 'RDS', 'SNS/SQS', 'CloudFront', 'Terraform', 'Docker'],
    },
    { category: 'Delivery', skills: ['GitHub Actions', 'CodePipeline', 'Jenkins', 'Datadog', 'Jira'] },
    {
      category: 'Architecture',
      skills: ['Microservices', 'Event-driven systems', 'Distributed systems', 'Legacy modernization', 'LLM APIs'],
    },
  ],
  education: {
    degree: 'B.Sc. in Computer Science and Engineering',
    institution: 'International Islamic University Chittagong',
    period: '2007 – 2011',
  },
  quote: 'Build things that scale. Solve problems that matter.',
};
