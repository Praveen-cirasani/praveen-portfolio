export type Level = 'daily' | 'working' | 'exploring';

export const levels: Record<Level, { label: string; note: string }> = {
  daily: { label: 'Daily use', note: 'Used in my day-to-day work and listed on my resume' },
  working: { label: 'Working knowledge', note: 'Used on real tasks, but not my deepest area' },
  exploring: { label: 'Exploring', note: 'Learning and trying, not yet used in production work' },
};

export const skillGroups: { title: string; blurb: string; items: { name: string; level: Level }[] }[] = [
  {
    title: 'Frontend',
    blurb: 'Complex clinical forms, scheduling views and documents.',
    items: [
      { name: 'Angular', level: 'daily' },
      { name: 'TypeScript', level: 'daily' },
      { name: 'JavaScript', level: 'daily' },
      { name: 'HTML & CSS', level: 'daily' },
      { name: 'Reusable components', level: 'daily' },
      { name: 'Calendar / scheduling UI', level: 'working' },
      { name: 'PDF, print & file upload', level: 'working' },
    ],
  },
  {
    title: 'Backend',
    blurb: 'Business rules in a clean service layer.',
    items: [
      { name: 'Java', level: 'daily' },
      { name: 'Spring Boot', level: 'daily' },
      { name: 'REST APIs', level: 'daily' },
      { name: 'Service / repository layering', level: 'daily' },
      { name: 'Hibernate & JPA', level: 'working' },
      { name: 'Validation & exception handling', level: 'working' },
    ],
  },
  {
    title: 'Databases',
    blurb: 'Relational and document stores, tuned with intent.',
    items: [
      { name: 'PostgreSQL', level: 'daily' },
      { name: 'MongoDB', level: 'daily' },
      { name: 'SQL / NoSQL query tuning', level: 'daily' },
      { name: 'MySQL', level: 'working' },
      { name: 'Flyway migrations', level: 'working' },
    ],
  },
  {
    title: 'Architecture',
    blurb: 'How services fit together and where a rule belongs.',
    items: [
      { name: 'Microservices', level: 'working' },
      { name: 'Event-driven design', level: 'working' },
      { name: 'Cross-service debugging', level: 'working' },
      { name: 'Data consistency', level: 'working' },
    ],
  },
  {
    title: 'Integrations',
    blurb: 'Services that must agree with each other.',
    items: [
      { name: 'Kafka', level: 'working' },
      { name: 'Service-to-service REST', level: 'working' },
      { name: 'Appointment / scheduling integration', level: 'working' },
      { name: 'Clinical data synchronisation', level: 'working' },
    ],
  },
  {
    title: 'AI tools',
    blurb: 'Assistants for analysis and planning. See AI and Innovation.',
    items: [
      { name: 'Claude and AI coding assistants', level: 'working' },
      { name: 'AI-assisted code analysis & planning', level: 'working' },
      { name: 'Skill / agent-based workflows', level: 'exploring' },
      { name: 'Technical knowledge bases', level: 'exploring' },
    ],
  },
];

export const tooling = ['Git', 'JIRA', 'SDLC practices', 'Code reviews'];
