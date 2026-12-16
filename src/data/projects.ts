export type Involvement = 'built' | 'contributed' | 'understood' | 'exploration';

export const involvementLabels: Record<Involvement, { label: string; note: string }> = {
  built: { label: 'Hands-on: built & maintained', note: 'I develop and maintain this area day to day.' },
  contributed: { label: 'Contributed', note: 'I worked on parts of this alongside the team.' },
  understood: { label: 'Workflow I understand', note: 'I know how it works and have debugged it, but I did not build it.' },
  exploration: { label: 'Exploration', note: 'Experiments and practice, not a shipped product feature.' },
};

export interface Layer {
  label: string;
  tone: 'ui' | 'svc' | 'bus' | 'data';
  nodes: string[];
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  involvement: Involvement;
  summary: string;
  transferable: string;
  problem: string;
  challenges: string[];
  role: string[];
  stack: string[];
  workflow: string[];
  layers: Layer[];
  solved: { challenge: string; approach: string }[];
  decisions: string[];
  value: string[];
}

const clientLayer: Layer = { label: 'Client', tone: 'ui', nodes: ['Angular application', 'Reusable clinical components'] };

export const projects: Project[] = [
  {
    slug: 'ot-management',
    title: 'Operation Theatre Management',
    tagline: 'One connected flow for a surgical case, from booking to billing.',
    involvement: 'built',
    summary:
      'The operation theatre module of a hospital management system: how a surgical case is booked, prepared, performed and billed, seen by every role involved.',
    transferable:
      'Designing one consistent flow across scheduling, records and billing applies to any multi-role business process, such as logistics, banking or e-commerce operations.',
    problem:
      'A surgical case involves surgeons, anaesthetists, nurses, OT coordinators and billing staff. When scheduling, pre-operative checks, consent, intra-operative records and billing sit in separate tools, people re-enter data, status is unclear, and delays show up late.',
    challenges: [
      'Several roles need different views of the same case.',
      'Case status has to stay consistent across scheduling, clinical and billing areas.',
      'Forms and checklists vary by procedure and specialty.',
    ],
    role: [
      'Develop and maintain OT screens in Angular and the Spring Boot APIs behind them.',
      'Analyse and fix defects in OT flows, including production issues.',
      'Work with QA, product and senior developers from requirement to release.',
    ],
    stack: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'MongoDB', 'Kafka'],
    workflow: ['Case request', 'OT scheduling', 'Pre-op preparation', 'Surgery and anesthesia record', 'Orders and billing', 'Transfer to ward'],
    layers: [
      clientLayer,
      { label: 'Services', tone: 'svc', nodes: ['Clinical service', 'Appointment service', 'User management', 'File management'] },
      { label: 'Events', tone: 'bus', nodes: ['Kafka topics for schedule and clinical status'] },
      { label: 'Data', tone: 'data', nodes: ['PostgreSQL', 'MongoDB'] },
    ],
    solved: [
      {
        challenge: 'Roles need different views of one case.',
        approach: 'Shared clinical APIs with role-appropriate screens built from reusable Angular components.',
      },
      {
        challenge: 'Status drifting between modules.',
        approach: 'Treat status changes as events that other services react to, and trace mismatches back to the owning service.',
      },
      {
        challenge: 'Procedure-specific forms.',
        approach: 'Render fields dynamically from structure instead of hard-coding every variant.',
      },
    ],
    decisions: [
      'Put business rules in the service layer so every client gets the same behaviour.',
      'Prefer reusable components over copy-pasted screens for repeated clinical forms.',
      'Investigate defects at the owning layer before changing the UI.',
    ],
    value: [
      'Staff work from one record of the case instead of re-entering it.',
      'Everyone can see where a case stands in the pathway.',
      'Defects are fixed where they originate, which reduces repeat issues.',
    ],
  },
  {
    slug: 'anesthesia-pac',
    title: 'Anesthesia Management and PAC Workflow',
    tagline: 'Pre-anaesthesia checkup and anesthesia documentation in one place.',
    involvement: 'built',
    summary:
      'Screens and services that capture the pre-anaesthesia checkup (PAC) and the anesthesia record for a surgical patient.',
    transferable:
      'Long, rule-heavy forms with dependent fields and server-side validation appear in insurance, onboarding, compliance and any data-entry-heavy product.',
    problem:
      'Before surgery an anaesthetist reviews history, examination and risk, and decides fitness. The assessment is detailed, rule-heavy and needed again during the case. If it is hard to capture or find, doctors lose time and information goes missing.',
    challenges: [
      'Long clinical forms with many dependent fields.',
      'Data entered at PAC has to be available later in the case.',
      'Doctors need fast entry that does not allow invalid combinations.',
    ],
    role: [
      'Work on the anesthesia and PAC Angular components and their APIs.',
      'Fix rendering, state and data-binding defects in complex forms.',
      'Trace anesthesia data problems across UI, API and storage.',
    ],
    stack: ['Angular', 'TypeScript', 'Spring Boot', 'MongoDB', 'PostgreSQL'],
    workflow: ['Patient listed for surgery', 'PAC assessment', 'Fitness decision', 'Anesthesia plan', 'Intra-operative record', 'Handover to recovery'],
    layers: [
      clientLayer,
      { label: 'Services', tone: 'svc', nodes: ['Clinical service', 'User management'] },
      { label: 'Data', tone: 'data', nodes: ['Clinical documents', 'Relational master data'] },
    ],
    solved: [
      {
        challenge: 'Fields that depend on other fields.',
        approach: 'Drive visibility and validation from form state so invalid combinations cannot be saved.',
      },
      {
        challenge: 'Screens that stop updating correctly.',
        approach: 'Isolate the state and change-detection cause in the component, then fix it once in the shared piece.',
      },
      {
        challenge: 'Saved data that does not match what is shown.',
        approach: 'Follow one field from component to API to stored document to find where the mapping breaks.',
      },
    ],
    decisions: [
      'Validate on the server as well as in the form.',
      'Keep assessment sections as separate components so each can be fixed and tested alone.',
      'Fix mapping problems at the source instead of adding UI workarounds.',
    ],
    value: [
      'Doctors capture the assessment in a structured way.',
      'Information from PAC is available to the team later in the case.',
      'Fewer data mismatches between what was entered and what is shown.',
    ],
  },
  {
    slug: 'ot-scheduling',
    title: 'OT Scheduling, Appointments and Emergency OT',
    tagline: 'Booking theatre time, including cases that cannot wait.',
    involvement: 'contributed',
    summary:
      'Calendar-based OT scheduling linked to the appointment service, with a path for emergency cases that must be scheduled outside the normal plan.',
    transferable:
      'Calendar views, resource booking and keeping a schedule consistent with another system apply to any booking, field-service or planning product.',
    problem:
      'Theatre time, surgeons, anaesthetists and equipment are limited. Planned lists change daily and emergencies arrive without notice. Coordinators need a clear calendar, and the clinical record must agree with it.',
    challenges: [
      'A calendar that stays readable with many cases and resources.',
      'Schedule and clinical status held in different services.',
      'Emergency cases that bypass the normal planning steps.',
    ],
    role: [
      'Contributed to scheduling screens and the integration between clinical and appointment services.',
      'Analysed and fixed issues where schedule status and clinical status disagreed.',
      'Worked with the team on the emergency OT flow.',
    ],
    stack: ['Angular', 'Spring Boot', 'Kafka', 'PostgreSQL', 'MongoDB'],
    workflow: ['Booking request', 'Resource and slot check', 'Schedule confirmed', 'Status updates', 'Emergency case added', 'Case completed'],
    layers: [
      { label: 'Client', tone: 'ui', nodes: ['Scheduling calendar', 'Emergency OT screen'] },
      { label: 'Services', tone: 'svc', nodes: ['Appointment service', 'Clinical service'] },
      { label: 'Events', tone: 'bus', nodes: ['Schedule status updates over Kafka'] },
      { label: 'Data', tone: 'data', nodes: ['PostgreSQL', 'MongoDB'] },
    ],
    solved: [
      {
        challenge: 'Schedule and clinical status disagree.',
        approach: 'Follow the status update event from producer to consumer and find where it is dropped or mapped wrongly.',
      },
      {
        challenge: 'Crowded calendar views.',
        approach: 'Show the information a coordinator needs first and load detail on demand.',
      },
      {
        challenge: 'Emergency cases.',
        approach: 'Provide an explicit emergency path that still creates the same records as a planned case.',
      },
    ],
    decisions: [
      'One owner for schedule status, with other services reacting to its events.',
      'Emergency cases use the same data model as planned cases so downstream steps still work.',
      'Make asynchronous failures visible in logs so they can be traced.',
    ],
    value: [
      'Coordinators see one consistent schedule.',
      'Emergency cases are handled in the system instead of outside it.',
      'Status problems can be traced to a specific service and event.',
    ],
  },
  {
    slug: 'consent-documents',
    title: 'Patient Consent and Clinical Documents',
    tagline: 'Consent forms, uploads, PDFs and printing for clinical records.',
    involvement: 'contributed',
    summary:
      'Capturing patient consent and handling clinical documents: generating, printing, uploading and retrieving them.',
    transferable:
      'Generating documents, printing, file upload and linking files to the right record are common to HR, finance, legal and customer-service systems.',
    problem:
      'Surgery and anesthesia need documented patient consent, and many clinical documents have to be printed, signed, scanned and kept with the record. Paper and scattered files are slow to find and easy to lose.',
    challenges: [
      'Consent content that varies by procedure.',
      'PDF generation and printing that must look right.',
      'Uploaded files that must stay linked to the right patient and case.',
    ],
    role: [
      'Contributed to consent and document screens in Angular.',
      'Worked on PDF generation, printing and file upload behaviour.',
      'Debugged document retrieval and display issues.',
    ],
    stack: ['Angular', 'TypeScript', 'Spring Boot', 'MongoDB', 'File management service'],
    workflow: ['Consent form prepared', 'Patient and doctor review', 'Print or sign', 'Upload scanned copy', 'Stored with the record', 'Retrieved when needed'],
    layers: [
      { label: 'Client', tone: 'ui', nodes: ['Consent forms', 'Print / PDF view', 'Upload component'] },
      { label: 'Services', tone: 'svc', nodes: ['Clinical service', 'File management service'] },
      { label: 'Data', tone: 'data', nodes: ['Document metadata', 'File storage'] },
    ],
    solved: [
      {
        challenge: 'Printouts that differ from the screen.',
        approach: 'Use a dedicated print layout instead of printing the interactive page.',
      },
      {
        challenge: 'Files linked to the wrong record.',
        approach: 'Store clear identifiers with each file and verify them on retrieval.',
      },
      {
        challenge: 'Large or invalid uploads.',
        approach: 'Check type and size before upload and show clear errors.',
      },
    ],
    decisions: [
      'Keep file handling in a separate service from clinical data.',
      'Make print layouts their own components.',
      'Validate uploads on both the client and the server.',
    ],
    value: [
      'Consent is recorded with the patient record.',
      'Documents are easier to find and reprint.',
      'File problems are isolated to one service.',
    ],
  },
  {
    slug: 'microservices-kafka',
    title: 'Healthcare Microservices and Kafka Integration',
    tagline: 'Services that must stay in sync across a hospital system.',
    involvement: 'contributed',
    summary:
      'The set of services behind the application (clinical, appointment, inventory, notification, user management, file management) and the Kafka events that keep them consistent.',
    transferable:
      'Event-driven consistency and cross-service debugging apply to any system split into services, in any industry.',
    problem:
      'A hospital system is many services with their own data. A change in one place, such as a schedule status, has to reach the others reliably. When it does not, users see data that disagrees.',
    challenges: [
      'Data duplicated or derived across services.',
      'Asynchronous updates that fail silently.',
      'Issues that only appear when two services interact.',
    ],
    role: [
      'Work with services over REST and Kafka while building OT and anesthesia features.',
      'Debug problems that cross service boundaries.',
      'Read producer and consumer code to find where data is lost or changed.',
    ],
    stack: ['Spring Boot', 'Kafka', 'PostgreSQL', 'MongoDB', 'Flyway', 'REST'],
    workflow: ['Change made in one service', 'Event published', 'Consumer receives it', 'Consumer updates its data', 'Other screens show the new state'],
    layers: [
      { label: 'Client', tone: 'ui', nodes: ['Angular application'] },
      { label: 'Services', tone: 'svc', nodes: ['Clinical', 'Appointment', 'Inventory', 'Notification', 'User management', 'File management'] },
      { label: 'Events', tone: 'bus', nodes: ['Kafka'] },
      { label: 'Data', tone: 'data', nodes: ['PostgreSQL per service', 'MongoDB'] },
    ],
    solved: [
      {
        challenge: 'Mismatched data between services.',
        approach: 'Establish which service owns the data, then check the event payload and consumer mapping.',
      },
      {
        challenge: 'Silent failures.',
        approach: 'Read logs and data on both sides of the event to find where processing stops.',
      },
      {
        challenge: 'Schema changes across environments.',
        approach: 'Use Flyway migrations so database changes are versioned and repeatable.',
      },
    ],
    decisions: [
      'Each piece of data has one owning service.',
      'Use events for state changes that other services need to know about.',
      'Version database changes with migrations.',
    ],
    value: [
      'Services can change independently while staying consistent.',
      'Cross-service problems get a clear owner and cause.',
      'Database changes are traceable.',
    ],
  },
  {
    slug: 'ot-billing-orders',
    title: 'OT Billing and Clinical Orders',
    tagline: 'Charges and orders that follow the surgical case.',
    involvement: 'contributed',
    summary:
      'Clinical orders raised during an OT case and the billing that follows from them.',
    transferable:
      'Orders, charges and rules that must match what actually happened apply to retail, insurance, subscription and invoicing systems.',
    problem:
      'Procedures, consumables and services used in theatre have to be ordered and charged correctly. Missing or wrong charges cause revenue loss and patient queries, so billing must follow what actually happened.',
    challenges: [
      'Orders and charges depend on what was performed.',
      'Billing rules that must be applied consistently.',
      'Keeping orders, inventory and billing aligned.',
    ],
    role: [
      'Contributed to order and billing flows connected to OT cases.',
      'Fixed issues where a case, its orders and its charges did not match.',
      'Checked data in the database to confirm the cause of billing issues.',
    ],
    stack: ['Angular', 'Spring Boot', 'PostgreSQL', 'Inventory service'],
    workflow: ['Procedure scheduled', 'Orders raised', 'Items and services used', 'Charges generated', 'Billing reviewed'],
    layers: [
      { label: 'Client', tone: 'ui', nodes: ['Order screens', 'Billing screens'] },
      { label: 'Services', tone: 'svc', nodes: ['Clinical service', 'Inventory service', 'Billing logic'] },
      { label: 'Data', tone: 'data', nodes: ['PostgreSQL'] },
    ],
    solved: [
      {
        challenge: 'Charge does not match the case.',
        approach: 'Compare the case, order and charge records to find where they diverge.',
      },
      {
        challenge: 'Inconsistent rules.',
        approach: 'Keep billing rules in the service layer, not in the screens.',
      },
      {
        challenge: 'Slow list screens.',
        approach: 'Check the query and payload before changing the UI.',
      },
    ],
    decisions: [
      'Billing rules are enforced on the server.',
      'Diagnose with data first, then change code.',
      'Keep orders and charges traceable to the case.',
    ],
    value: [
      'Charges can be traced back to what was ordered and done.',
      'Rules apply the same way everywhere.',
      'Billing problems are diagnosed with evidence.',
    ],
  },
  {
    slug: 'ai-assisted-engineering',
    title: 'AI-Assisted Engineering Workflow',
    tagline: 'Using AI assistants to analyse code and plan changes, with human review.',
    involvement: 'exploration',
    summary:
      'My own practice of using AI assistants for code analysis, root-cause investigation and implementation planning on the hospital system.',
    transferable:
      'Using AI assistants to analyse code and plan changes, with human review, works on any codebase.',
    problem:
      'A large multi-service codebase takes time to learn. Finding the right file, service or event for a defect can take longer than fixing it.',
    challenges: [
      'Locating the right code in a large codebase quickly.',
      'Trusting AI output without verifying it.',
      'Keeping analysis repeatable between tasks.',
    ],
    role: [
      'Use AI assistants to read code and trace flows.',
      'Write analysis and implementation plans with AI help, then verify them against code and data.',
      'Try skill-based workflows and knowledge documents to give assistants better context.',
    ],
    stack: ['Claude and AI coding assistants', 'Markdown knowledge docs', 'Skill-based workflows'],
    workflow: ['Describe the issue', 'Locate relevant code', 'Analyse root cause', 'Write a plan', 'Human review', 'Implement and test'],
    layers: [
      { label: 'Input', tone: 'ui', nodes: ['Ticket or bug report'] },
      { label: 'Assistant', tone: 'svc', nodes: ['Code analysis', 'Plan drafting'] },
      { label: 'Context', tone: 'bus', nodes: ['Knowledge docs', 'Service map'] },
      { label: 'Human', tone: 'data', nodes: ['Review', 'Decide', 'Test'] },
    ],
    solved: [
      {
        challenge: 'Finding the right code.',
        approach: 'Give the assistant a map of services and integrations so it starts in the right place.',
      },
      {
        challenge: 'Unverified output.',
        approach: 'Check every claim against source code or data before acting.',
      },
      {
        challenge: 'Repeatability.',
        approach: 'Capture repeatable steps as reusable workflows.',
      },
    ],
    decisions: [
      'AI proposes, I decide.',
      'Plans are written down so they can be reviewed.',
      'Nothing is claimed as done without a test or evidence.',
    ],
    value: [
      'Faster orientation in unfamiliar code.',
      'Clearer plans and test cases.',
      'A realistic basis for applying AI in future products.',
    ],
  },
];
