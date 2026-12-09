/**
 * SUJI — Portfolio Data
 * Source of truth for portfolio profile, project, and experience content.
 * Technical skills are maintained centrally in skillsData.js.
 * Derived from actual repository data and backend profile.py.
 * No fabricated metrics, projects, or experience.
 */

export const personalInfo = {
  name: 'Suji',
  fullName: 'Sujita Patel',
  brand: 'SUJI',
  greeting: "> Hello, I'm SUJI_",
  headline: 'I build backend systems and practical AI products.',
  roles: ['Full Stack Developer', 'Backend Engineer', 'Applied AI Engineer', 'Frontend Developer', 'Python Developer', 'AI Application Developer'],
  description:
    'I build Python backends and AI-assisted product features, with hands-on work across APIs, PostgreSQL data models, authentication, and real-time workflows. Recent projects include a creator platform, a multi-tenant study-abroad system, and an AI-assisted intake experience.',
  availability: 'Seeking remote Backend & Applied AI roles',
  email: 'sujitapatel787@gmail.com',
  github: 'https://github.com/Sujitapatel11',
  githubUser: 'Sujitapatel11',
  linkedin: 'https://www.linkedin.com/in/suji57/',
  resume: '/resume.pdf',
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

/* Portfolio highlights — kept intentionally factual and modest */
export const stats = [
  { label: 'Featured builds', value: '05', icon: 'projects' },
  { label: 'Python backend frameworks', value: '02', icon: 'tech' },
  { label: 'Education', value: 'B.Tech CSE', icon: 'status' },
];

/* Projects — descriptions distinguish implementation from release readiness */
export const projects = [
  {
    id: 'soulcare',
    number: '01',
    group: 'social',
    name: 'SoulCare',
    contextLabel: 'Social entertainment & creator ecosystem',
    category: 'Social & Creator Platform',
    description:
      'A social entertainment and creator platform with a community and peer-support foundation. Its product direction brings together creator profiles and publishing, community feeds, peer connections, direct chat, synchronized SoulTube rooms, creator live sessions, and SoulWorld progression. Built as a React application on Django REST Framework, Channels, PostgreSQL, and Redis.',
    tech: ['React', 'Django', 'Django REST Framework', 'PostgreSQL', 'Redis', 'Django Channels'],
    github: 'https://github.com/Sujitapatel11/aiDepressionProject',
    isPrivateRepo: true,
    liveDemo: 'https://soul-care-one.vercel.app',
    status: 'in-development',
    statusLabel: 'Active development',
    caseStudy: {
      problem: 'A creator platform combines conventional resource APIs with live interactions such as messaging and synchronized watch rooms.',
      decision: 'Use Django REST Framework for resource workflows, Django Channels with Redis for real-time communication, and PostgreSQL for persistent application data. The product remains in active development; this architecture is not a claim of proven scale.',
    },
    featureGroups: [
      {
        title: 'Implemented in the repository',
        status: 'implemented',
        items: [
          'User identity, public profiles, creator profiles, publishing, and discovery foundations.',
          'Community feed, peer connections, direct messaging, and notification domains.',
          'SoulTube synchronized watch rooms with room chat and shared playback architecture.',
          'SoulWorld profile and progression endpoints, plus a sleep-tracking domain.',
        ],
      },
      {
        title: 'Partially implemented · release validation required',
        status: 'partial',
        items: [
          'Media upload and durable storage need complete end-to-end validation.',
          'Creator Live has backend and LiveKit components; production configuration and web experience still need verification.',
          'Creator revenue attribution, ledger, settlement, and withdrawal structures exist, but the revenue provider is not configured and payouts are not live.',
          'The source-audited documentation records a SoulTube queue-consistency test failure and outstanding production-readiness work.',
        ],
      },
      {
        title: 'Not shipped / release blockers',
        status: 'missing',
        items: [
          'Account deletion and user data export are not implemented as complete user-facing/API workflows in the audited repository.',
          'A native Android client is not present in the audited repository; treat it as future work, not a shipped app.',
          'The master product documentation does not mark SoulCare production-ready. Security, media, live-session, backup/restore, and end-to-end release checks remain.',
        ],
      },
      {
        title: 'Product boundary',
        status: 'retired',
        items: [
          'Journal and Insights APIs are retired in the audited main branch. Legacy code is not an active product capability; SoulCare is presented here as a social and creator platform, not a journaling app.',
        ],
      },
    ],
  },
  {
    id: 'urminexus',
    number: '02',
    group: 'education',
    name: 'UrmiNexus',
    contextLabel: 'AIEC · Initial consultancy tenant · Birgunj, Nepal',
    category: 'Multi-Tenant Study Abroad SaaS',
    description:
      'A multi-tenant study-abroad consultancy platform. AIEC (Aradhya International Education Consultancy) is the first tenant on UrmiNexus—not a separate product. The platform brings student intake, AI-assisted country and course recommendations, lead CRM, counselling operations, enrolment, applications, offers, and document workflows into one system.',
    tech: ['React', 'Tailwind CSS', 'Django', 'Django REST Framework', 'PostgreSQL', 'OpenAI API'],
    github: 'https://github.com/Sujitapatel11/aiec',
    isPrivateRepo: false,
    liveDemo: 'https://aiec-three.vercel.app',
    status: 'live-preview',
    statusLabel: 'AIEC tenant preview',
    caseStudy: {
      problem: 'A study-abroad consultancy needs a traceable path from student enquiry through counselling, enrolment, applications, and offers, while keeping tenant and staff ownership clear.',
      decision: 'Model consultancy and membership ownership in the Django/PostgreSQL backend, expose workflows through Django REST Framework, and keep AI recommendations backed by a rule-based fallback.',
    },
    featureGroups: [
      {
        title: 'Platform foundation',
        status: 'implemented',
        items: [
          'UrmiNexus is the multi-tenant SaaS layer; AIEC is its initial consultancy tenant.',
          'Consultancy and membership models establish tenant ownership and staff roles.',
          'React and Tailwind frontend with a Django REST Framework and PostgreSQL backend.',
        ],
      },
      {
        title: 'Repository-backed workflows',
        status: 'implemented',
        items: [
          'Multi-step student questionnaire and AI country/course recommendations with a rule-based fallback.',
          'Lead CRM with assignment, status tracking, and activity history.',
          'Student enrolment, student portal, and lead-to-student conversion.',
          'University applications, country workflows, offers, timelines, and document checklists.',
          'Counselling notes, follow-ups, tasks, appointments, and WhatsApp inquiry entry points.',
        ],
      },
      {
        title: 'Release note',
        status: 'partial',
        items: [
          'The linked site is a live preview. A preview URL alone does not prove every tenant workflow, permission boundary, or production integration has passed end-to-end verification.',
        ],
      },
    ],
  },
  {
    id: 'sujiportfolio',
    number: '03',
    group: 'engineering',
    name: 'SujiPortfolio',
    contextLabel: 'Personal engineering portfolio',
    category: 'Full-Stack Portfolio & AI Intake',
    description:
      'A backend-first engineering portfolio with a FastAPI service, AI-assisted client intake, a private admin workspace, and a responsive design system. The public site separates visitor-facing project information from owner-only operational tools.',
    tech: ['React', 'FastAPI', 'PostgreSQL', 'LangChain', 'Tailwind CSS'],
    github: 'https://github.com/Sujitapatel11/SujiPortfolio',
    isPrivateRepo: false,
    liveDemo: 'https://sujiportfolio.vercel.app',
    status: 'shipped',
    statusLabel: 'Live portfolio',
    caseStudy: {
      problem: 'The public portfolio needs to collect visitor enquiries without exposing private owner operations or privileged assistant tools.',
      decision: 'Separate public inquiry/chat capabilities from JWT-authenticated admin workflows, with FastAPI services and PostgreSQL persistence.',
    },
    featureGroups: [
      {
        title: 'Implemented in the repository',
        status: 'implemented',
        items: [
          'Conversational AI intake with profile-grounded retrieval and inquiry capture.',
          'Separate public and authenticated admin tool contexts.',
          'FastAPI backend, PostgreSQL persistence, and Alembic migrations.',
          'Responsive React portfolio with an accessible muted-purple design system.',
        ],
      },
    ],
  },
  {
    id: 'careeros',
    number: '04',
    group: 'engineering',
    name: 'CareerOS',
    repositoryName: 'ResumeRoast',
    contextLabel: 'AI-assisted career product · ResumeRoast GitHub repository',
    category: 'CareerTech & Resume Intelligence',
    description:
      'An ATS-focused resume analysis product intended to help job seekers identify resume weaknesses and improve application readiness. The linked ResumeRoast repository currently contains the FastAPI and PostgreSQL foundation, SQLModel data layer, Docker setup, and initial job APIs. Resume upload, parsing, ATS scoring, AI feedback, rewriting, authentication, and SaaS billing remain on the development roadmap.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'SQLModel', 'SQLAlchemy', 'Docker'],
    github: 'https://github.com/Sujitapatel11/ResumeRoast',
    isPrivateRepo: false,
    status: 'in-development',
    statusLabel: 'In development',
    featureGroups: [
      {
        title: 'Implemented foundation · repository README',
        status: 'implemented',
        items: [
          'FastAPI application setup, routing, health check, and dependency-injection basics.',
          'PostgreSQL integration with SQLModel, Pydantic models, and database sessions.',
          'Initial Create Job and Read Jobs API endpoints.',
          'Docker infrastructure and local development setup.',
        ],
      },
      {
        title: 'Planned · not yet shipped',
        status: 'planned',
        items: [
          'Resume upload, storage, parsing, and versioning.',
          'ATS scoring, AI resume feedback, suggestions, and resume rewriting.',
          'Authentication, JWT authorization, dashboard, subscription plans, and payments.',
        ],
      },
    ],
  },
  {
    id: 'habitflow',
    number: '05',
    group: 'engineering',
    name: 'HabitFlow',
    repositoryName: 'HabitFlow',
    contextLabel: 'Social habit-tracking product · HabitFlow GitHub repository',
    category: 'Community & Productivity Platform',
    description:
      'A social habit-tracking platform designed around daily consistency and community accountability. Its documented product scope includes habit streaks, completion analytics, goal-based groups, community activity, connections, leaderboards, AI-generated motivational messages, and optional WhatsApp reminders.',
    tech: ['Angular', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Socket.IO', 'Twilio'],
    github: 'https://github.com/Sujitapatel11/HabitFlow',
    isPrivateRepo: false,
    status: 'in-development',
    statusLabel: 'In development',
    featureGroups: [
      {
        title: 'Documented product scope',
        status: 'planned',
        items: [
          'Email and password authentication, daily habit tracking, streaks, and completion rates.',
          'Community feed activity when habits are completed, plus goal-based groups and live member activity.',
          'Find people with similar goals, send connection requests, and compare streaks on leaderboards.',
          'Dashboard analytics and AI-coach motivational messages based on progress.',
          'Optional WhatsApp reminders through Twilio.',
        ],
      },
      {
        title: 'Repository technology and release status',
        status: 'partial',
        items: [
          'README documents Angular 21, Node.js with Express 4, MongoDB Atlas with Mongoose, and Socket.IO client.',
          'The README describes Render and Netlify deployment steps; a verified public production URL is not currently listed.',
          'Feature descriptions are documented in the repository README; individual end-to-end implementation and production readiness are not independently verified here.',
        ],
      },
    ],
  },
];

/* Engineering Lab topics */
export const engineeringTopics = [
  { title: 'System Architecture', description: 'Microservices, event-driven patterns, and scalable system design for production workloads.', icon: 'architecture' },
  { title: 'Backend Engineering', description: 'Django and FastAPI backends with async support, ORM layers, and clean service separation.', icon: 'backend' },
  { title: 'API Development', description: 'RESTful API design with OpenAPI docs, versioning, rate limiting, and Pydantic validation.', icon: 'api' },
  { title: 'Database Design', description: 'Relational schema design, indexing strategies, migrations with Alembic, and query optimization.', icon: 'database' },
  { title: 'Authentication', description: 'JWT-based auth flows, OAuth2, session management, and role-based access control.', icon: 'auth' },
  { title: 'Performance Optimization', description: 'Query profiling, N+1 elimination, connection pooling, and async I/O for throughput.', icon: 'performance' },
  { title: 'Caching', description: 'Redis caching layers, cache invalidation strategies, and session storage for stateless APIs.', icon: 'cache' },
  { title: 'Real-Time Systems', description: 'WebSocket connections, event streaming, and push notifications for live user experiences.', icon: 'realtime' },
  { title: 'Docker & Deployment', description: 'Containerized services with Docker Compose, CI/CD pipelines, and Railway/Vercel deploys.', icon: 'docker' },
  { title: 'AI Integration', description: 'LangChain agent orchestration, RAG pipelines, tool-calling, and LLM API integration with fallback.', icon: 'ai' },
];

/* Skills — verified technical proficiencies */
/* Experience / Timeline — distinguish education from independent product work */
export const experience = [
  {
    type: 'work',
    title: 'Marketing Director',
    org: 'Aradhya International Education Consultancy (AIEC) · Birgunj, Nepal',
    period: 'Jun 2025 — Oct 2026',
    description: 'Led marketing initiatives for a study-abroad consultancy, supporting brand visibility and student-facing outreach. Listed as a completed role; specific campaign results and team scope are not quantified here.',
    current: false,
  },
  {
    type: 'education',
    title: 'B.Tech Computer Science and Engineering',
    org: 'Parul University',
    period: '2023 — 2026',
    description: 'Completed a B.Tech in Computer Science and Engineering. Focused independent work on Python backend development, data modelling, and applied AI products.',
    current: false,
  },
  {
    type: 'project',
    title: 'CareerOS · ResumeRoast',
    org: 'Independent product development · Public GitHub repository',
    period: 'In development',
    description: 'Built the initial Python/FastAPI backend foundation, PostgreSQL data layer with SQLModel, dependency-injection setup, initial Create Job and Read Jobs APIs, and Docker development setup. Resume upload, parsing, ATS scoring, AI feedback, rewriting, authentication, and billing are roadmap items—not shipped features.',
    current: true,
  },
  {
    type: 'project',
    title: 'HabitFlow',
    org: 'Independent product development · Public GitHub repository',
    period: 'In development',
    description: 'Developing the concept and documented architecture for a social habit-tracking product using Angular, TypeScript, Node.js, Express, MongoDB, and Socket.IO. The repository README describes streaks, groups, community activity, leaderboards, AI-coach messages, and optional WhatsApp reminders; those features are not claimed as production-verified.',
    current: true,
  },
];
