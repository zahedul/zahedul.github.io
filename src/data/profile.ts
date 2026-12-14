export interface ProfileLink {
  label: string;
  href: string;
}

export interface Role {
  company: string;
  companyUrl?: string;
  title: string;
  period: string;
  summary?: string;
  achievements: string[];
  isCurrent: boolean;
}

export interface Project {
  name: string;
  href: string;
  description: string;
  stack: string[];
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

export interface Profile {
  name: string;
  headline: string;
  currentRole: string;
  location: string;
  tagline: string;
  bio: string;
  links: ProfileLink[];
  focusAreas: string[];
  highlights: string[];
  roles: Role[];
  projects: Project[];
  skillGroups: SkillGroup[];
  education: Education;
  quote: string;
}

export const profile: Profile = {
  name: 'Zahedul Alam',
  headline: 'Engineering Leader · Software Architect · Backend & Cloud',
  currentRole: 'Lead Software Engineer at Innospace Infotech',
  location: 'Dhaka, Bangladesh',
  tagline:
    'I design, build and modernize distributed systems and cloud-native platforms, and lead the teams that run them.',
  bio: '15+ years across backend engineering, architecture and delivery. I specialize in Node.js, NestJS, TypeScript, Python, PostgreSQL and AWS, with a focus on microservices, event-driven design, legacy modernization and practical uses of LLM APIs.',
  links: [
    { label: 'GitHub', href: 'https://github.com/zahedul' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/zahedul-alam' },
    { label: 'Email', href: 'mailto:z.alam015@gmail.com' },
  ],
  focusAreas: [
    'Leading a cross-functional team of 12–15 across backend, frontend, UI/UX, QA and project management',
    'Driving architecture for enterprise ERP platforms on Node.js, NestJS and PostgreSQL',
    'Modernizing legacy systems, including an Oracle-to-PostgreSQL migration, and tuning databases with 40M+ records',
    'Running AWS infrastructure (ECS, RDS, S3, CloudFront, ALB) with CI/CD on CodePipeline and GitHub Actions',
  ],
  highlights: [
    'Migrated 12+ microservices from Node.js 14 to 20, closing security vulnerabilities and making builds 20x faster',
    'Built 12+ CRM integrations (HubSpot, Salesforce, Zoho) on Strategy and Factory patterns, cutting each new integration to about two days',
    'Optimized backend services for a global live sports streaming platform (DAZN) serving millions of users',
    'Added a subscription model to the Portwallet payment gateway, growing recurring revenue by 20%',
    'Cut developer environment setup from 7 days to under an hour, and production crashes from 2–3 a week to zero',
  ],
  roles: [
    {
      company: 'Innospace Infotech',
      title: 'Lead Software Engineer',
      period: 'Nov 2025 – Present',
      summary: 'Technical leadership, architecture and delivery for enterprise ERP platforms.',
      achievements: [
        'Lead and mentor a cross-functional team of 12–15 professionals',
        'Guide backend architecture on Node.js, NestJS and PostgreSQL; contribute to an Oracle-to-PostgreSQL migration',
        'Design and run AWS infrastructure and CI/CD; optimize databases holding 40M+ records',
      ],
      isCurrent: true,
    },
    {
      company: 'Flarie',
      companyUrl: 'https://www.flarie.com',
      title: 'Lead Software Engineer',
      period: 'Jul 2023 – Sep 2025',
      summary: 'Backend leadership for a SaaS advergaming platform, working with international teams.',
      achievements: [
        'Led the Node.js 14 → 20 migration of 12+ microservices, with 20x faster builds',
        'Designed 12+ CRM integrations (HubSpot, Salesforce, Zoho); new integrations now take about two days',
        'Managed and mentored backend engineers',
      ],
      isCurrent: false,
    },
    {
      company: 'Craftsmen (M2A Media | DAZN)',
      title: 'Software Development Engineer II',
      period: 'Dec 2020 – Jun 2023',
      summary: 'Backend engineering for a global live sports streaming platform serving millions of users.',
      achievements: [
        'Optimized distributed microservices and API layers for high-concurrency live events',
        'Automated engineering workflows in Python, improving developer productivity by about 20%',
      ],
      isCurrent: false,
    },
    {
      company: 'iDare Bangladesh',
      title: 'Lead Application Engineer',
      period: 'May 2020 – Nov 2020',
      achievements: [
        'Led the iDare Engine on Python, Django, FastAPI, PostgreSQL and RabbitMQ',
        'Set up AWS infrastructure and Ansible deployments for the first production release',
      ],
      isCurrent: false,
    },
    {
      company: 'Portonics Technology Consultant',
      title: 'Senior Software Engineer',
      period: 'Mar 2019 – May 2020',
      achievements: ['Added subscriptions and merchant features to the Portwallet gateway, growing recurring revenue by 20%'],
      isCurrent: false,
    },
    {
      company: 'Inovio LLC',
      title: 'Senior Software Engineer',
      period: 'Oct 2015 – Feb 2019',
      achievements: [
        'Launched two food delivery platforms: Urbanchef (Dubai) and Akly (Qatar), with real-time ordering and tracking',
      ],
      isCurrent: false,
    },
    {
      company: 'Workspace Infotech',
      title: 'Senior Software Engineer',
      period: 'Jun 2013 – Jun 2015',
      achievements: [
        'Brought production crashes from 2–3 a week to zero with Sentry and memory-leak fixes',
        'Cut developer environment setup from 7 days to under an hour',
      ],
      isCurrent: false,
    },
    {
      company: 'Bengal Solutions Limited',
      title: 'Software Engineer',
      period: 'Jun 2011 – May 2013',
      achievements: [],
      isCurrent: false,
    },
  ],
  projects: [
    {
      name: 'Oxbench',
      href: 'https://github.com/zahedul/oxbench',
      description:
        'A desktop workbench for developers: sixteen everyday tools in one fast, offline app for macOS, Windows and Linux.',
      stack: ['Rust'],
    },
    {
      name: 'DB Refresh',
      href: 'https://github.com/zahedul/db-refresh',
      description:
        'A native macOS app that finds PostgreSQL dumps in Amazon S3 and restores them into local databases in one click.',
      stack: ['Rust', 'Dioxus', 'AWS SDK'],
    },
    {
      name: 'quick0',
      href: 'https://github.com/zahedul/quick0',
      description: 'Manage Auth0 users quickly.',
      stack: ['JavaScript'],
    },
    {
      name: 'leetcode-ts',
      href: 'https://github.com/zahedul/leetcode-ts',
      description: 'LeetCode solutions in TypeScript, with test cases.',
      stack: ['TypeScript'],
    },
  ],
  skillGroups: [
    { category: 'Languages', skills: ['TypeScript', 'JavaScript', 'Python', 'Rust', 'SQL'] },
    { category: 'Frameworks', skills: ['Node.js', 'NestJS', 'Express', 'Django', 'FastAPI'] },
    { category: 'Data', skills: ['PostgreSQL', 'MySQL', 'DynamoDB', 'MongoDB', 'Redis'] },
    {
      category: 'Cloud and DevOps',
      skills: ['AWS (ECS, EC2, Lambda, S3, RDS, SNS/SQS, CloudFront)', 'Docker', 'Terraform', 'GitHub Actions', 'Jenkins', 'Datadog'],
    },
    {
      category: 'Architecture',
      skills: ['Microservices', 'Event-driven systems', 'Distributed systems', 'System design', 'Performance optimization'],
    },
  ],
  education: {
    degree: 'B.Sc. in Computer Science and Engineering',
    institution: 'International Islamic University Chittagong',
    period: '2007 – 2011',
  },
  quote: 'Build things that scale. Solve problems that matter.',
};
