// Single source of truth for all portfolio copy and links.
// Replace bracketed placeholders ([...]) using TODO-CONTENT.md as your checklist.

export const content = {
  site: {
    name: '[Your Name]',
    wordmark: '[YOUR NAME]',
    role: '[Target Role — e.g. Software Engineer]',
    tagline:
      '[One-line pitch: I design and ship fast, reliable web applications from idea to production.]',
    pageTitleSuffix: '[Your Name]',
    metaDescription:
      'Portfolio of [Your Name], a [Target Role] building resilient web systems, clean interfaces, and measurable product outcomes.',
    ogImage: '/og-image.svg',
    email: '[you@example.com]',
    resumeUrl: '/resume.pdf',
    resumeFilename: '[Your_Name_Resume.pdf]',
    copyrightYear: '2026',
    footerNote: 'Edit src/data/content.js to customize every detail on this site.',
  },

  nav: {
    skipLabel: 'Skip to main content',
    contactEdgeLabel: 'Contact',
    menuOpenLabel: 'Open navigation menu',
    menuCloseLabel: 'Close navigation menu',
    links: [
      { path: '/', label: 'Home', title: 'Home' },
      { path: '/projects', label: 'Projects', title: 'Projects' },
      { path: '/experience', label: 'Experience', title: 'Experience' },
      { path: '/roles', label: 'Roles', title: 'Roles and Responsibilities' },
      { path: '/socials', label: 'Socials', title: 'Socials and Profiles' },
    ],
  },

  home: {
    eyebrow: '[OPEN TO SOFTWARE ENGINEERING ROLES · 2026]',
    // First line renders outlined; following lines render solid behind the portrait.
    heroLines: ['[FULL-STACK]', 'SYSTEMS', 'BUILDER'],
    portrait: {
      src: '/portrait.png',
      alt: 'Portrait of [Your Name]',
      fallbackInitials: '[YN]',
      fallbackCaption: 'Place cut-out PNG at public/portrait.png',
    },
    valueStatements: [
      {
        label: '01 / Architecture',
        text: '[Turns ambiguous product requirements into clean APIs, durable state, and crisp UI.]',
      },
      {
        label: '02 / Execution',
        text: '[Obsesses over 60fps interactions, accessibility, and measurable latency improvements.]',
      },
    ],
    primaryCta: {
      label: 'View projects',
      to: '/projects',
    },
    secondaryCta: {
      label: 'Download resume',
      href: '/resume.pdf',
    },
  },

  projects: {
    kicker: 'Selected Work',
    title: 'Projects',
    subtitle:
      '[3 to 5 production-minded builds showing the problem, what I owned, and one measurable outcome.]',
    allFilterLabel: 'All',
    liveLabel: 'Live',
    repoLabel: 'Repo',
    roleLabel: 'Role',
    outcomeLabel: 'Outcome',
    emptyMessage: 'No projects found for this filter.',
    techLabel: 'Technologies',
    items: [
      {
        id: 'telemetry-console',
        name: '[Telemetry Stream Console]',
        year: '2026',
        summary:
          '[Real-time observability dashboard ingesting structured application logs and latency percentiles with filterable time windows.]',
        outcome: '[Cut p95 query render time by 42% across 120k daily log events.]',
        role: '[Lead Frontend & API Engineer]',
        tags: ['Web', 'Data'],
        tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
        liveUrl: '[https://example.com/telemetry-demo]',
        repoUrl: '[https://github.com/username/telemetry-console]',
        image: null,
      },
      {
        id: 'task-queue-runner',
        name: '[Distributed Job Runner]',
        year: '2025',
        summary:
          '[Lightweight background worker queue with exponential backoff, dead-letter inspection, and idempotent job scheduling.]',
        outcome: '[Sustained 15,000+ jobs/minute in load tests with zero dropped retries.]',
        role: '[Sole Author]',
        tags: ['Systems', 'Backend'],
        tech: ['Go', 'Redis', 'Docker', 'GitHub Actions'],
        liveUrl: '',
        repoUrl: '[https://github.com/username/distributed-job-runner]',
        image: null,
      },
      {
        id: 'collab-markdown-studio',
        name: '[Collaborative Spec Editor]',
        year: '2025',
        summary:
          '[Browser-based technical document editor featuring conflict-free live cursors, offline caching, and keyboard-first commands.]',
        outcome: '[Supported 50+ concurrent editors at sub-80ms sync latency.]',
        role: '[Full-Stack Developer]',
        tags: ['Web'],
        tech: ['React', 'WebSockets', 'CRDT', 'CSS'],
        liveUrl: '[https://example.com/spec-editor]',
        repoUrl: '[https://github.com/username/collab-spec-editor]',
        image: null,
      },
      {
        id: 'transit-companion',
        name: '[Offline Transit Companion]',
        year: '2024',
        summary:
          '[Mobile-first route planner caching local schedules and live arrival deltas for low-connectivity commutes.]',
        outcome: '[Maintained 99.4% crash-free sessions across 800+ test rides.]',
        role: '[Mobile & Backend Developer]',
        tags: ['Mobile', 'Web'],
        tech: ['React Native', 'SQLite', 'Python', 'FastAPI'],
        liveUrl: '[https://example.com/transit-app]',
        repoUrl: '[https://github.com/username/transit-companion]',
        image: null,
      },
    ],
  },

  experience: {
    kicker: 'Timeline',
    title: 'Experience',
    subtitle:
      '[Where I have worked, shipped software, and studied — ordered newest first.]',
    workHeading: 'Work & Internships',
    educationHeading: 'Education',
    entries: [
      {
        id: 'exp-1',
        company: '[Company Name One]',
        role: '[Software Engineering Intern]',
        dates: '[May 2025 — Aug 2025]',
        location: '[City, Country · Hybrid]',
        highlights: [
          '[Built and shipped 4 customer-facing workflow views in React, cutting task completion time by 28%.]',
          '[Refactored 12 REST endpoints to use batched queries, reducing database CPU utilization by 35%.]',
          '[Wrote automated integration checks in CI that caught 9 regression bugs prior to release.]',
        ],
      },
      {
        id: 'exp-2',
        company: '[Company Name Two]',
        role: '[Frontend Developer Intern]',
        dates: '[Jan 2025 — Apr 2025]',
        location: '[Remote]',
        highlights: [
          '[Rebuilt the responsive navigation and search flow across 360px–1920px viewports with full keyboard support.]',
          '[Trimmed initial JavaScript bundle size by 31% by removing unused dependencies and lazy-loading routes.]',
          '[Partnered with 2 product designers to standardize reusable CSS design tokens.]',
        ],
      },
      {
        id: 'exp-3',
        company: '[University Systems Lab]',
        role: '[Undergraduate Research Assistant]',
        dates: '[Sep 2024 — Dec 2024]',
        location: '[Campus, City]',
        highlights: [
          '[Instrumented telemetry pipelines across 6 benchmark workloads to measure memory overhead.]',
          '[Authored Python analysis scripts processing 2M+ trace records per run in under 45 seconds.]',
        ],
      },
    ],
    education: [
      {
        id: 'edu-1',
        institution: '[University / Institute Name]',
        degree: '[B.S. / B.Tech in Computer Science & Engineering]',
        dates: '[2022 — 2026]',
        location: '[City, Country]',
        details: [
          '[GPA / Grade: X.XX / 4.00]',
          '[Core Coursework: Data Structures & Algorithms, Operating Systems, Database Internals, Computer Networks]',
          '[Activities: Engineering Club Lead / Hackathon Organizer]',
        ],
      },
    ],
  },

  roles: {
    kicker: 'Capabilities',
    title: 'Roles & Responsibilities',
    subtitle:
      '[How I operate on a team: the surfaces I can own end-to-end, daily habits, and engineering toolkit.]',
    labels: {
      owns: 'What I own',
      responsibilities: 'Day-to-day responsibilities',
      tools: 'Tools & workflow',
      impact: 'Typical impact',
    },
    capabilities: [
      {
        id: 'role-frontend',
        role: 'Frontend Engineer',
        summary:
          '[Translating product intent into accessible, zero-clutter interfaces that feel immediate on every screen size.]',
        owns: '[Component architecture, state boundaries, design-token CSS systems, and client-side performance budgets.]',
        responsibilities: [
          '[Implement semantic, keyboard-navigable views aligned to WCAG 2.1 AA contrast and focus standards.]',
          '[Profile rendering bottlenecks, bundle weight, and Core Web Vitals before features ship.]',
          '[Maintain predictable data-fetching states across loading, empty, and error boundaries.]',
        ],
        tools: ['React', 'TypeScript', 'Modern CSS', 'Vite', 'Lighthouse'],
        impact: '[Consistently delivers 90+ Lighthouse scores and clean, low-regression UI codebases.]',
      },
      {
        id: 'role-fullstack',
        role: 'Full-Stack Developer',
        summary:
          '[Owning vertical slices from database schema and API contracts through to deployed user workflows.]',
        owns: '[REST/RPC API design, relational data modeling, authentication flows, and CI/CD pipelines.]',
        responsibilities: [
          '[Design normalized schemas, indexed queries, and input validation at system boundaries.]',
          '[Instrument structured logging and error handling so production issues are diagnosable in minutes.]',
          '[Automate builds, tests, and static checks in GitHub Actions on every pull request.]',
        ],
        tools: ['Node.js', 'Python', 'PostgreSQL', 'Redis', 'Docker'],
        impact: '[Reduces handoff friction by taking features from RFC to monitored production independently.]',
      },
      {
        id: 'role-lead',
        role: 'Project & Technical Lead',
        summary:
          '[Unblocking teammates, scoping ambiguous goals into milestones, and keeping delivery quality high.]',
        owns: '[Technical scoping, architecture trade-offs, code review standards, and release readiness.]',
        responsibilities: [
          '[Break multi-week initiatives into small, testable pull requests with clear acceptance criteria.]',
          '[Run pragmatic code reviews focused on correctness, clarity, and edge-case safety.]',
          '[Write concise architecture notes and runbooks so new contributors onboard quickly.]',
        ],
        tools: ['Git', 'GitHub Actions', 'RFC Docs', 'Issue Triage'],
        impact: '[Keeps small engineering teams shipping on schedule without accumulating brittle shortcuts.]',
      },
    ],
    skillsHeading: 'Technical Overview',
    skillGroups: [
      {
        area: 'Languages',
        items: ['[JavaScript / TypeScript]', '[Python]', '[SQL]', '[HTML / CSS]'],
      },
      {
        area: 'Frontend',
        items: ['[React]', '[React Router]', '[Vite]', '[Responsive & Accessible UI]'],
      },
      {
        area: 'Backend',
        items: ['[Node.js / Express]', '[FastAPI]', '[PostgreSQL]', '[Redis]'],
      },
      {
        area: 'Tools',
        items: ['[Git & GitHub]', '[GitHub Actions]', '[Docker]', '[Linux / CLI]'],
      },
    ],
  },

  socials: {
    kicker: 'Profiles & Direct Contact',
    title: 'Socials & Profiles',
    subtitle:
      '[Review my commit history, problem-solving track record, or grab a copy of my resume.]',
    copyButtonLabel: 'Copy email',
    copiedFeedback: 'Copied to clipboard',
    copyErrorFeedback: 'Could not copy. Select the email address to copy it.',
    openProfileLabel: 'Visit',
    downloadLabel: 'Download PDF',
    emailActionLabel: 'Email',
    emailMissingLabel: 'Add your email in content.js',
    profileMissingLabel: 'Add your profile link in content.js',
    resumeMissingLabel: 'Add your resume PDF at public/resume.pdf',
    emailRow: {
      platform: 'Email',
      handle: '[you@example.com]',
      reason: 'Best channel for interview scheduling, engineering roles, and direct questions.',
    },
    resumeRow: {
      platform: 'Resume',
      handle: '[Your_Name_Resume.pdf]',
      reason: 'Printable one-page summary of experience, projects, and education.',
      href: '/resume.pdf',
    },
    profiles: [
      {
        platform: 'GitHub',
        handle: '[@your-github-handle]',
        reason: 'Open-source work, commit history, and project source repositories.',
        href: '[https://github.com/your-github-handle]',
      },
      {
        platform: 'LinkedIn',
        handle: '[in/your-linkedin-slug]',
        reason: 'Work timeline, peer recommendations, and career updates.',
        href: '[https://linkedin.com/in/your-linkedin-slug]',
      },
      {
        platform: 'LeetCode',
        handle: '[@your-leetcode-handle]',
        reason: 'Data structures, algorithms practice, and contest consistency.',
        href: '[https://leetcode.com/u/your-leetcode-handle]',
      },
      {
        platform: 'X / Portfolio Blog',
        handle: '[@your-other-handle]',
        reason: 'Short engineering notes, build logs, and design experiments.',
        href: '[https://example.com/your-profile]',
      },
    ],
  },
};
