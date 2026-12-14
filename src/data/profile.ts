export interface ProfileLink {
  label: string;
  href: string;
}

export interface Role {
  company: string;
  companyUrl?: string;
  summary: string;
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

export interface Profile {
  name: string;
  title: string;
  location: string;
  tagline: string;
  bio: string;
  links: ProfileLink[];
  focusAreas: string[];
  highlights: string[];
  roles: Role[];
  projects: Project[];
  skillGroups: SkillGroup[];
  quote: string;
}

export const profile: Profile = {
  name: 'Zahedul Alam',
  title: 'Lead Software Engineer',
  location: 'Dhaka, Bangladesh',
  tagline: 'I build scalable backend systems with Node.js, TypeScript, Python and AWS.',
  bio: 'I care most about event-driven and serverless architecture, infrastructure as code, and clean, testable code. I also mentor engineers and push for good engineering practice on every team I join.',
  links: [
    { label: 'GitHub', href: 'https://github.com/zahedul' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/zahedul-alam' },
    { label: 'Email', href: 'mailto:zalam015@gmail.com' },
  ],
  focusAreas: [
    'Leading platform and module development for advergaming, with a focus on high-performance backends',
    'Designing event-driven, serverless systems on AWS: Lambda, DynamoDB (single-table design), SQS, SNS',
    'Building APIs and data pipelines with NestJS, Django and FastAPI',
    'Integrating CRM and marketing platforms (HubSpot, Zoho and others) behind adapter and factory patterns',
  ],
  highlights: [
    "Designed and scaled Flarie's GameCenter competition modules, which handle millions of requests a day",
    'Built reward, leaderboard and player-interaction systems on DynamoDB and Lambda',
    'Led adapter-driven integrations with multiple CRM and marketing platforms',
    'Worked on live-streaming and VOD stacks used by BBC, DAZN and Sony',
  ],
  roles: [
    {
      company: 'Flarie',
      companyUrl: 'https://www.flarie.com',
      summary: 'Lead Software Engineer. Platform and module development for advergaming on serverless AWS.',
      isCurrent: true,
    },
    {
      company: 'Craftsmen (via M2A Media)',
      summary: 'Video streaming and VOD systems used by BBC, DAZN and Sony.',
      isCurrent: false,
    },
    {
      company: 'iDare',
      summary: 'Analytical engines for the petroleum industry with Python, Pandas and NumPy.',
      isCurrent: false,
    },
    {
      company: 'Portonics',
      summary: 'Payment gateway and subscription systems.',
      isCurrent: false,
    },
    {
      company: 'Inovio, Workspace, Bengal Solutions',
      summary: 'Led and delivered full-stack products for global clients.',
      isCurrent: false,
    },
  ],
  projects: [
    {
      name: 'Oxbench',
      href: 'https://github.com/zahedul/oxbench',
      description: 'A desktop workbench for developers: sixteen everyday tools in one fast, offline app for macOS, Windows and Linux.',
      stack: ['Rust'],
    },
    {
      name: 'DB Refresh',
      href: 'https://github.com/zahedul/db-refresh',
      description: 'A native macOS app that finds PostgreSQL dumps in Amazon S3 and restores them into local databases in one click.',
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
    { category: 'Frameworks', skills: ['NestJS', 'Express', 'Django', 'FastAPI'] },
    { category: 'Data', skills: ['DynamoDB', 'PostgreSQL', 'MySQL', 'MongoDB'] },
    {
      category: 'Cloud and DevOps',
      skills: ['AWS Lambda', 'SQS', 'SNS', 'Step Functions', 'Terraform', 'Docker', 'GitHub Actions', 'Jenkins'],
    },
    {
      category: 'Practices',
      skills: ['Event-driven design', 'Serverless', 'CI/CD', 'Clean architecture', 'Jest', 'Pytest'],
    },
  ],
  quote: 'Build things that scale. Solve problems that matter.',
};
