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
  title: 'Praveen Kumar Cirasani | Full-Stack Software Engineer, Healthcare Systems',
  description:
    'Full-stack software engineer building operation theatre and anesthesia workflows for hospital management systems with Angular, Spring Boot, PostgreSQL, MongoDB and Kafka. Bangalore, India.',
};

export const hero = {
  eyebrow: `Software Developer · ${profile.employer}`,
  headline: 'I build the software behind hospital operation theatres.',
  intro:
    'Full-stack engineer working across Angular, Spring Boot, PostgreSQL, MongoDB and Kafka on OT and anesthesia workflows: scheduling, pre-anaesthesia checks, consent, clinical orders and billing.',
  glance: [
    { label: 'Role', value: 'Full-Stack Software Developer' },
    { label: 'Domain', value: 'Hospital management: OT and anesthesia' },
    { label: 'Stack', value: 'Angular · Spring Boot · PostgreSQL · MongoDB · Kafka' },
    { label: 'Focus', value: 'Clinical workflows, integrations, root-cause debugging' },
  ],
  journeyTitle: 'A surgical case, end to end',
  journeySub: 'The workflows I work on',
  journey: [
    'OT scheduling',
    'Pre-anaesthesia checkup (PAC)',
    'Patient consent',
    'Anesthesia and clinical records',
    'Orders and OT billing',
    'Patient transfer to ward',
  ],
};

export const about = {
  paragraphs: [
    'I am a full-stack developer who works on enterprise hospital software, mostly the operation theatre (OT) and anesthesia modules. I work on the Angular screens that clinicians use and on the Spring Boot services and databases behind them.',
    'My day-to-day is the part of the job that is hard to see from outside: a form that must behave differently by procedure, a schedule that has to stay consistent with clinical status, a defect that only shows up when two services disagree. I like tracing those problems across UI, API, database and events until the cause is clear.',
    'Before software I worked in insurance operations for US clients, where one wrong rating input changes a quote. That job is where my habit of validating data and checking edge cases comes from.',
  ],
  philosophy: [
    {
      title: 'Learn the clinical workflow first',
      text: 'Code that ignores how an anaesthetist or OT nurse actually works gets bypassed. I read the workflow before I touch the component.',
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
      text: 'Clinical forms repeat. Small, predictable Angular components are cheaper to review, test and fix than clever ones.',
    },
  ],
  different: [
    'I understand hospital workflows, not just hospital screens: OT, anesthesia, consent, orders and billing.',
    'I work end to end: Angular, Spring Boot, SQL and NoSQL, and Kafka events, so I can follow a defect across all of them.',
    'I bring process discipline from insurance operations, where data accuracy is the job.',
    'I use AI assistants deliberately for analysis and planning, and I am clear about what is practice and what is experiment.',
  ],
  value: [
    'Ramp up quickly on complex, rule-heavy business applications.',
    'Own a module from requirement to production support.',
    'Debug across services instead of stopping at a team boundary.',
    'Write clear plans and test cases, not just code.',
  ],
};

export const capabilities = [
  {
    title: 'Problem-solving',
    text: 'I break a vague report ("the schedule shows the wrong status") into the smallest testable question, then confirm the cause before changing anything.',
  },
  {
    title: 'Debugging',
    text: 'Rendering and state issues in dynamic Angular forms, query behaviour in PostgreSQL and MongoDB, and production issues that need logs, data and code read together.',
  },
  {
    title: 'System integration',
    text: 'Clinical, appointment, user management, file and notification services that communicate over REST and Kafka events and must stay in sync.',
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
    title: 'End-to-end workflow delivery',
    text: 'From requirement analysis through UI, API, database change, testing and release, alongside QA, product and senior developers.',
  },
];
