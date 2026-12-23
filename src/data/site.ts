// All site content lives here; components only render it.
// Facts come from the CV. Update `updated` whenever the content changes.

/** A calendar month, e.g. "2026-12". */
export type Month = `${number}-${number}`;

export type LinkId = 'github' | 'linkedin' | 'x' | 'medium' | 'stackoverflow';

export interface SocialLink {
  id: LinkId;
  label: string;
  url: string;
}

export interface Role {
  title: string;
  company: string;
  start: Month;
  /** Left out for the current role. */
  end?: Month;
  summary: string;
}

export interface SkillGroup {
  area: string;
  skills: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  date: Month;
  url: string;
}

export interface Degree {
  degree: string;
  field: string;
  school: string;
  date: Month;
}

export interface Language {
  name: string;
  level: string;
}

export interface Site {
  updated: Month;
  profile: {
    name: string;
    title: string;
    headline: string;
    location: string;
    timezone: string;
    address: { locality: string; region: string; country: string };
    email: string;
    about: string[];
  };
  links: SocialLink[];
  roles: Role[];
  alsoWorkedWith: string[];
  skillGroups: SkillGroup[];
  certifications: Certification[];
  education: Degree[];
  languages: Language[];
}

export const site: Site = {
  updated: '2026-12',

  profile: {
    name: 'Ruslan Bredikhin',
    title: 'Senior Software Engineer',
    headline:
      '20+ years building web and mobile products, full-stack, with AI in the daily workflow and in the architecture.',
    location: 'Montreal, Quebec, Canada',
    timezone: 'Eastern Time',
    address: { locality: 'Montreal', region: 'Quebec', country: 'CA' },
    email: 'ruslan.bredikhin@gmail.com',
    about: [
      'Full-stack engineer with 20+ years of experience: APIs in Node.js, Ruby and PHP; React, React Native and TypeScript UIs; design systems shared by web and mobile. Integrates AI into daily workflows and long-term system architecture. Claude Certified Architect – Foundations (Anthropic, 2026). Remote, Eastern Time, Montreal, Quebec.',
      'Currently at Charles River Labs, working on authentication and authorization APIs and the UIs that support them. Before that, built design systems at Telus and Nutrien.',
    ],
  },

  links: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/bredikhin' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/ruslanbredikhin' },
    { id: 'x', label: 'X', url: 'https://x.com/russbredihin' },
    { id: 'medium', label: 'Medium', url: 'https://medium.com/@russbredihin' },
    {
      id: 'stackoverflow',
      label: 'Stack Overflow',
      url: 'https://stackoverflow.com/users/1330470/bredikhin',
    },
  ],

  // Current role first.
  roles: [
    {
      title: 'Senior Software Engineer',
      company: 'Charles River Labs',
      start: '2023-02',
      summary:
        'Authentication and authorization APIs with Node.js and graph databases, with supporting UIs in React and TypeScript. Adopted AI agents for coding, code review and testing.',
    },
    {
      title: 'Staff Software Engineer',
      company: 'Telus',
      start: '2021-10',
      end: '2023-02',
      summary:
        'Reusable design systems in TypeScript, React and React Native, shared by web and mobile applications.',
    },
    {
      title: 'Senior Software Developer',
      company: 'Nutrien',
      start: '2021-02',
      end: '2021-09',
      summary:
        'Architected and built a cross-platform design system in TypeScript, React and React Native.',
    },
    {
      title: 'Senior Fullstack Developer',
      company: 'Waggl Inc.',
      start: '2019-05',
      end: '2021-01',
      summary:
        'React frontend with Redux, MUI and Styled Components, integrated with a Ruby on Rails API backed by PostgreSQL.',
    },
    {
      title: 'Senior Fullstack Engineer',
      company: 'Clevertech',
      start: '2017-12',
      end: '2019-04',
      summary:
        'Distributed web and IoT solutions with Node.js, React, React Native, Ruby, PostgreSQL and Firebase.',
    },
    {
      title: 'Senior Software Developer',
      company: 'Lookbooks Media',
      start: '2014-07',
      end: '2017-11',
      summary:
        'RESTful APIs in PHP, Ruby and Node.js, and frontend features in JavaScript, Ember.js and React.',
    },
    {
      title: 'M2M Platform Architect',
      company: 'Innobec Technologies Inc.',
      start: '2013-10',
      end: '2014-07',
      summary:
        'Real-time locating system (RTLS) and RFID gateway in Node.js, with MongoDB as the primary storage engine.',
    },
    {
      title: 'Lead Developer',
      company: 'SSENSE',
      start: '2012-03',
      end: '2013-10',
      summary:
        'Coordinated and coached the development team, reviewed code, and designed the multistage deployment process for the company’s PHP/MySQL web applications.',
    },
    {
      title: 'Senior Web Developer',
      company: 'Atallah Group Inc. (DBA SSENSE)',
      start: '2010-10',
      end: '2012-03',
      summary:
        'Created and launched a flash sale platform with an integrated CMS and custom CRM in PHP and MySQL, in under two months with a team of three developers.',
    },
  ],

  // Not on the CV; carried over from the previous site.
  alsoWorkedWith: ['Automotive Data Solutions', 'Spiria', 'Estalio'],

  skillGroups: [
    {
      area: 'Backend',
      skills: ['Node.js', 'Ruby', 'Elixir', 'Python', 'Java', 'Go', 'PHP'],
    },
    {
      area: 'Frontend and mobile',
      skills: [
        'React',
        'React Native',
        'Redux',
        'GraphQL',
        'TypeScript',
        'Svelte',
        'Vue',
        'Angular',
      ],
    },
    {
      area: 'Data',
      skills: ['PostgreSQL', 'Elasticsearch', 'Kafka', 'Redis'],
    },
    {
      area: 'AI',
      skills: ['GenAI', 'LLM', 'MCP', 'prompt engineering', 'OpenAI and Claude APIs', 'LangChain'],
    },
    {
      area: 'AI coding tools',
      skills: [
        'Claude Code',
        'Codex',
        'Grok Build (Cursor)',
        'GitHub Copilot',
        'Gemini CLI',
        'Windsurf',
      ],
    },
    {
      area: 'Platform and tools',
      skills: ['Linux shell', 'Git', 'Vim', 'Docker', 'Kubernetes', 'AWS'],
    },
  ],

  certifications: [
    {
      name: 'Claude Certified Architect – Foundations',
      issuer: 'Anthropic',
      date: '2026-10',
      url: 'https://www.credly.com/badges/0be668f9-1214-4b75-a1af-642756dd729f',
    },
  ],

  education: [
    {
      degree: 'Master’s degree (Hons)',
      field: 'Applied Mathematics and Informatics',
      school: 'Moscow Power Engineering University',
      date: '2002-07',
    },
    {
      degree: 'Bachelor’s degree (Hons)',
      field: 'Applied Mathematics and Informatics',
      school: 'Moscow Power Engineering University',
      date: '2000-07',
    },
  ],

  languages: [
    { name: 'English', level: 'Native' },
    { name: 'French', level: 'Fluent' },
    { name: 'Spanish', level: 'Advanced' },
    { name: 'Portuguese', level: 'Intermediate' },
    { name: 'Italian', level: 'Intermediate' },
    { name: 'Russian', level: 'Native' },
  ],
};

/** "2026-12" -> "Dec 2026", or "December 2026" with `long`. */
export function formatMonth(month: Month, style: 'short' | 'long' = 'short'): string {
  return new Intl.DateTimeFormat('en-US', {
    month: style,
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${month}-01T00:00:00Z`));
}
