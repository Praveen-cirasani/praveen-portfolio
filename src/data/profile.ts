export const profile = {
  name: 'Praveen Kumar Cirasani',
  firstName: 'Praveen',
  role: 'Full-Stack Software Engineer',
  employer: 'DWISE Healthcare IT Solutions',
  location: 'Bangalore, India',
  email: 'cirasanipraveenkumar@gmail.com',
  linkedin: 'https://www.linkedin.com/in/praveen037',
  github: 'https://github.com/Praveen-cirasani',
  resumeFile: 'Praveen_Cirasani_Resume.pdf',
  siteUrl: 'https://praveen-cirasani.github.io/praveen-portfolio/',
  title: 'Praveen Kumar Cirasani | Full-Stack Software Engineer',
  description:
    'Full-stack software engineer (Angular, Spring Boot, PostgreSQL, MongoDB, Kafka) who builds dependable, rule-heavy enterprise applications end to end. Currently working on healthcare software. Bangalore, India.',
};

export const hero = {
  eyebrow: 'Full-Stack Software Engineer · Bangalore, India',
  headline: 'I build dependable enterprise web applications, end to end.',
  intro:
    'Full-stack engineer working across Angular, Spring Boot, PostgreSQL, MongoDB and Kafka. I turn complex business rules into clear screens, solid APIs and data that stays consistent. Today that work is in healthcare software, and the skills carry to any domain.',
  glance: [
    { label: 'Role', value: 'Full-Stack Software Engineer' },
    { label: 'Currently', value: `Healthcare software at ${profile.employer}` },
    { label: 'Stack', value: 'Angular · Spring Boot · PostgreSQL · MongoDB · Kafka' },
    { label: 'Strengths', value: 'Complex workflows, integrations, root-cause debugging' },
  ],
  journeyTitle: 'From requirement to production',
  journeySub: 'How I take any feature through',
  journey: [
    'Understand the business need',
    'Design the API and data',
    'Build reusable UI components',
    'Integrate services and events',
    'Test, review and release',
    'Support it in production',
  ],
};

export const about = {
  title: 'A full-stack engineer who learns a domain quickly',
  paragraphs: [
    'I am a full-stack developer. I build the screens people use and the services and databases behind them, mainly with Angular, Spring Boot, PostgreSQL and MongoDB.',
    'I am strongest on applications full of business rules: many roles, many states, lots of validation, and several services that must agree with each other. I like tracing a problem across UI, API, database and events until the cause is clear.',
    'I have already learned two very different domains. Before software I worked in US insurance operations, where one wrong rating input changes a quote. Today I work on healthcare software, in operation theatre and anesthesia workflows. I treat a new domain as something to learn properly, then build in.',
  ],
  philosophy: [
    {
      title: 'Learn the business workflow first',
      text: 'Code that ignores how people actually work gets bypassed. I read the workflow before I touch the component.',
    },
    {
      title: 'Find the layer that owns the defect',
      text: 'A symptom in the UI often belongs to an API, a query or an event. I trace it down instead of patching where it shows.',
    },
    {
      title: 'The backend validates, the UI guides',
      text: 'Business rules belong in the service layer so every client gets the same behaviour. The UI makes the right action the easy one.',
    },
    {
      title: 'Keep reusable components plain',
      text: 'Forms and lists repeat. Small, predictable components are cheaper to review, test and fix than clever ones.',
    },
  ],
  different: [
    'I work end to end: Angular, Spring Boot, SQL and NoSQL, and Kafka events, so I can follow a defect across all of them.',
    'I have shipped in complex domains (healthcare, and insurance operations before that) and picked each one up on the job.',
    'I bring process discipline from insurance operations, where data accuracy is the job.',
    'I use AI assistants deliberately for analysis and planning, and I am clear about what is practice and what is experiment.',
  ],
  value: [
    'Ramp up quickly on complex, rule-heavy business applications in any industry.',
    'Own a feature from requirement to production support.',
    'Debug across services instead of stopping at a team boundary.',
    'Write clear plans and test cases, not just code.',
  ],
};

export const capabilities = [
  {
    title: 'Problem-solving',
    text: 'I break a vague report ("the status looks wrong") into the smallest testable question, then confirm the cause before changing anything.',
  },
  {
    title: 'Debugging',
    text: 'Rendering and state issues in dynamic Angular forms, query behaviour in PostgreSQL and MongoDB, and production issues that need logs, data and code read together.',
  },
  {
    title: 'System integration',
    text: 'Several services that communicate over REST and Kafka events and must stay in sync. I have worked with this in a multi-service healthcare platform.',
  },
  {
    title: 'Architecture understanding',
    text: 'Controller, service and repository layering, microservice boundaries, and where a rule should live so it is enforced once.',
  },
  {
    title: 'Performance tuning',
    text: 'Reading query plans, trimming payloads and fixing slow screens at the layer that causes the slowness. I do not quote percentages I cannot back up.',
  },
  {
    title: 'End-to-end delivery',
    text: 'From requirement analysis through UI, API, database change, testing and release, alongside QA, product and senior developers.',
  },
];
