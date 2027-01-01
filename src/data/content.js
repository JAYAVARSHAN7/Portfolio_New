import { projects } from './projects.js';

/*
 * Shared source of truth for portfolio copy, metadata, and navigation links.
 * Project stories and proof artifacts live in ./projects.js.
 * Use [EDIT: ...] for missing or author-supplied facts; never invent metrics,
 * clients, numbers, or claims. Search for "[EDIT:" to find every placeholder.
 */

const asset = (path) => `${import.meta.env?.BASE_URL ?? '/'}${path}`;

export const experienceShowcase = {
  title: 'Jayavarshan R D',
  eyebrow: 'Experience / Engineering & leadership',
  positioning: 'Software engineering & AI automation',
  intro: 'I’ve worked on website automation at Zoho, prototyped an emissions monitor and coordinated speaker relations at TEDx.',
  status: 'Data Science Intern @ Zoho',
  metrics: [
    { value: '100+', label: 'Page builds supported', context: 'Zoho' },
    { value: '630+', label: 'Templates indexed', context: '22 categories' },
    { value: '15', label: 'Speaker Relations team', context: 'TEDx Chennai Institute of Technology' },
    { value: '2+ yrs', label: 'Community leadership', context: 'IMPACT CIT' },
  ],
  work: [
    {
      id: 'zoho-data-science-intern', role: 'Data Science Intern', company: 'Zoho',
      dates: '2026 – Present', location: 'Chengalpattu, Tamil Nadu · On-site',
      summary: 'I moved into data science at Zoho after my summer internship in AI automation.',
      highlights: [], // [EDIT: e.g. I evaluated a model against a baseline. Include only work you can share.]
      skills: [],
    },
    {
      photos: [
        { id: 'zoho-portrait', caption: 'Outside the Zoho office' },
        { id: 'zoho-desk', caption: 'My summer internship desk' },
        { id: 'zoho-final-day', caption: 'The final day of my first Zoho internship' },
        { id: 'zoho-final-day-wide', caption: 'A last-day moment at Zoho' },
        { id: 'zoho-final-day-id', caption: 'Zoho summer intern ID, final day' },
      ],
      id: 'zoho-summer-intern', role: 'AI Automation Intern', company: 'Zoho',
      dates: 'Summer 2026', location: 'Chennai, Tamil Nadu · On-site',
      summary: 'Built a prompt-driven agent that turns Zoho Writer briefs into review-ready, multi-section web pages.',
      highlights: [
        'Designed a four-phase workflow for brief extraction, section matching, composition and browser-based review, with a six-step initialization sequence.',
        'Integrated Zoho Writer REST APIs and OAuth 2.0 with validation gates for authentication failures and confidential content.',
        'Used MCP browser automation to match relevant sections from team reference pages and 630+ live templates across 22 categories.',
        'Generated page-specific HTML, CSS and JavaScript with BEM naming and seven responsive breakpoints. The workflow supported 100+ pages and was used by a five-member frontend team and marketing.',
      ],
      skills: ['JavaScript', 'HTML5', 'CSS3', 'REST APIs', 'OAuth 2.0', 'AI Agents', 'MCP Browser Automation', 'BEM Methodology', 'Responsive Design'],
    },
    {
      photos: [
        { id: 'iit-delhi-lab-team', caption: 'The team at the IIT Delhi lab bench' },
        { id: 'iit-delhi-exhibition-team', caption: 'Our exhibition stand at IIT Delhi' },
      ],
      id: 'iit-delhi-project-intern', role: 'Changemakers 2.0 Intern', company: 'IIT Delhi',
      dates: '2025', location: 'Delhi, India · Hybrid',
      summary: 'Applied design thinking to environmental sustainability challenges.',
      highlights: [
        'Used empathy, ideation, prototyping and iterative testing to develop a response to a sustainability problem.',
        'Designed and prototyped an environmental data product for real-time emissions tracking, turning field readings into a clearer workflow for teams.',
      ],
      skills: ['Data Workflows', 'Prototyping', 'Product Thinking', 'Design Thinking'],
    },
  ],
  leadership: [
    {
      id: 'tedx-community', company: 'TEDxChennai Institute of Technology',
      photos: [
        { id: 'tedx-community-stage', file: 'tedx-community-stage.png', caption: 'TEDx Chennai Institute of Technology team after the event' },
        { id: 'tedx-speaker-relations-certificate', file: 'tedx-speaker-relations-certificate.png', caption: 'Certificate of appreciation for Speaker Relations Manager' },
      ],
      roles: [
        { role: 'Director of Speaker Relations', dates: 'Oct 2026 – Present' },
        { role: 'Speaker Relations Manager', dates: 'Dec 2025 – Oct 2026' },
      ],
      summary: 'Coordinated a 15-member Speaker Relations team across selection, onboarding and mainstage delivery.',
      highlights: ['Managed speaker requirements, logistics and communication with internal teams to support stage readiness.'],
      skills: ['Speaker Relations', 'Event Management', 'Team Management', 'Logistics Management', 'Leadership'],
    },
    {
      id: 'impact-community', company: 'IMPACT CIT',
      photos: [{ id: 'hapag-lloyd-community', caption: 'Hapag-Lloyd community interaction' }],
      roles: [
        { role: 'Corporate Relations and Industrial Affairs Lead', dates: 'May 2026 – Present' },
        { role: 'Podcaster', dates: 'Oct 2024 – May 2026' },
      ],
      summary: 'Led career-development initiatives and coordinated IMPACT’s participation in technology events and conferences.',
      highlights: ['Researched, hosted and produced interviews with HR leaders, recruiters and industry professionals on hiring and career growth.'],
      skills: ['Professional Networking', 'Podcasting', 'Team Management', 'Leadership'],
    },
  ],
    skillGroups: [
    { title: 'Languages & core', skills: ['Python', 'SQL', 'Java', 'JavaScript', 'HTML5', 'CSS3'] },
    { title: 'AI, data & APIs', skills: ['Machine Learning', 'AI Agents', 'REST APIs', 'OAuth 2.0', 'MCP Browser Automation', 'Dashboards'] },
    { title: 'AI tools & development', skills: ['Claude', 'Codex', 'Perplexity'] },
    { title: 'Product engineering', skills: ['BEM Methodology', 'Responsive Design', 'Design Thinking'] },
    { title: 'Leadership & community', skills: ['Leadership', 'Event Management', 'Team Management', 'Speaker Relations', 'Logistics Management', 'Professional Networking', 'Podcasting'] },
  ],
};

export const content = {
  site: {
    name: 'Jayavarshan R D',
    wordmark: 'Jayavarshan R D',
    role: 'Aspiring AI Product Engineer · Software & AI Automation',
    tagline: 'Software products, AI-assisted automation and data workflows at Chennai Institute of Technology.',
    pageTitleSuffix: 'Jayavarshan R D',
    metaDescription: 'Jayavarshan R D, aspiring AI product engineer and data science intern at Zoho. Explore software automation, product engineering and leadership.',
    ogImage: asset('og-image.svg'),
    email: 'jayavarshand@gmail.com',
    phone: '+91 8248711015',
    resumeUrl: asset('resume.pdf'),
    resumeFilename: 'CIT_JAYAVARSHAN_RD_ECE.pdf',
    copyrightYear: '2026',
    footerNote: 'AI product engineering · Chennai Institute of Technology',
  },

  nav: {
    skipLabel: 'Skip to main content',
    contactEdgeLabel: 'Contact',
    menuOpenLabel: 'Open navigation menu',
    menuCloseLabel: 'Close navigation menu',
    menuLabel: 'Menu',
    menuCloseText: 'Close',
    mobileMenuLabel: 'Navigation menu',
    primaryLabel: 'Primary',
    mobilePrimaryLabel: 'Mobile primary',
    links: [
      { path: '/', label: 'Home', title: 'Home' },
      { path: '/about', label: 'About', title: 'About me' },
      { path: '/experiences', label: 'Experience', title: 'Experiences' },
      { path: '/skills-projects', label: 'Selected Work', title: 'Skills and Projects' },
      { path: '/other-side', label: 'Beyond', title: 'Other side' },
      { path: '/contact', label: 'Contact and Profiles', title: 'Contact and Profiles' },
    ],
  },

  home: {
    availability: 'Open to internships & full-time roles',
    availabilityDate: '[EDIT: e.g. Available from January 2027]',
    building: 'AI for Professional Services in Zoho',
    heroCopy: 'At Zoho, I helped build an AI-driven workflow that turns business briefs into review-ready web pages. I’m building toward AI product engineering through reliable software and automation.',
    internship: 'Available for internships from March 2027',
    sample: {
      brief: 'Build a landing page for a Saturday pottery class with a booking button.',
      results: [
        'Found the event (pottery class), date (Saturday) and action (book a place).',
        'Matched an event header, a schedule section and a booking form.',
        'Checked that Saturday appears in the schedule and the button targets the form.',
        'Browser draft ready for review — Saturday pottery class · Book a place',
      ],
    },
    summaries: {
      nesavu: 'Our team used seasonal demand to help handloom weavers plan production before festival orders arrive.',
      emiq: 'Our prototype turns air-quality readings into an environmental monitoring product. I worked on the data flow and product workflow.',
    },
    mission: 'I build AI-powered tools that make work simpler.',
    highlights: ['Projects', 'Skills', 'Journey'],
    featuredProjectId: 'flow-ops-website-automation',
    featuredLabel: 'Featured build',
    featuredResult: 'I extracted requirements from briefs, matched sections against 630+ templates and added validation checks before browser review.',
    featuredMediaAlt: 'Illustration of a brief moving through matching and validation into a web page.',
    caseStudyLabel: 'View case study',
    affiliationsHeading: 'Selected Affiliations & Experiences',
    // Logo sources are the organisations’ own websites and the TEDx logo generator.
    affiliations: [
      { name: 'Zoho', detail: 'AI Automation', context: 'Internship', logo: 'zoho.svg', to: '/experiences?focus=zoho-summer-intern' },
      { name: 'IIT Delhi', detail: 'Innovation', context: 'Handloom Hackathon Silver Recognition', logo: 'iit-delhi.svg', to: '/skills-projects?focus=nesavu-loom-os' },
      { name: 'TEDxChennai Institute of Technology', detail: 'Speaker Relations', context: 'Leadership', logo: 'tedx-chennai.png', to: '/experiences?focus=tedx-community' },
      { name: 'IIT Bombay', detail: 'FOSSE Open Hardware Hackathon', context: 'Winner', logo: 'iit-bombay-emblem.png', to: '/skills-projects?focus=emiq-emission-monitoring' },
    ],
    flowPreview: {
      label: 'Flow OPS · Output study',
      brief: 'Writer brief',
      stages: ['Extract', 'Match', 'Validate', 'Render'],
      page: 'Website automation',
      caption: 'Illustrative output preview',
    },
    conversations: {
      title: 'Beyond the code',
      intro: 'At IMPACT, I interviewed recruiters and industry leaders about hiring and career growth. At TEDx, I worked behind the scenes, helping speakers get ready for the stage.',
      photo: 'conversation-one',
      video: '[EDIT: public link to a published interview]',
    },
    capabilities: [
      { title: 'AI workflows & automation', tools: 'Python, TensorFlow, MCP' },
      { title: 'Product engineering', tools: 'JavaScript, Node.js, HTML, CSS, Git' },
      { title: 'Data & backend systems', tools: 'SQL, REST APIs, dashboards, validation' },
    ],
    learning: 'Java, DSA, SQL and backend fundamentals',
    nowHeading: 'Now',
    now: [
      { label: 'Building', text: 'AI workflows for professional services at Zoho.' },
      { label: 'Learning', text: 'Electronics and communication engineering at Chennai Institute of Technology.' },
      { label: 'Planning', text: 'OpportunityOS is in the planning stage.' },
    ],
    headline: ['Curious by nature.', 'Driven to build.'],
    introduction: 'I’m building toward AI product engineering and love turning messy workflows into useful software. At Zoho, I’ve worked with multiple teams to automate repetitive tasks and give people more time for meaningful work.',
    edition: 'Personal portfolio',
    posterLabel: 'Jayavarshan R D / Portfolio',
    credibilityHeading: 'A glimpse into my world',
    credibility: [
      { name: 'Zoho', focus: 'AI Automation', to: '/experiences?focus=zoho-summer-intern' },
      { name: 'EMIQ', focus: 'Climate Technology', to: '/skills-projects?focus=emiq-emission-monitoring' },
      { name: 'IIT Delhi', focus: 'Innovation', to: '/experiences?focus=iit-delhi-project-intern' },
      { name: 'TEDx', focus: 'Leadership', to: '/experiences?focus=tedx-community' },
    ],
    workHeading: 'Selected work',
    workLink: 'See all projects',
    aboutHeading: 'The person behind the work',
    eyebrow: 'Jayavarshan R D · AI Product Engineering',
    heroLines: ['SOFTWARE', 'AI &', 'SYSTEMS'],
    portrait: {
      src: asset('portrait.png'),
      alt: 'Portrait of Jayavarshan R D',
      fallbackInitials: 'JRD',
      fallbackCaption: '[EDIT: add a cut-out portrait at public/portrait.png]',
    },
    valueStatements: [
      {
        label: '01 / Automation',
        text: 'Built AI-assisted workflows for website template creation and reusable frontend components at Zoho.',
      },
      {
        label: '02 / Environmental data',
        text: 'Built an environmental monitoring product that turns live readings into useful signals for decision-making.',
      },
    ],
    primaryCta: { label: 'Explore my work' },
    secondaryCta: { label: 'Discover My Journey', to: '/experiences' },
  },

  footer: {
    heading: 'Get in touch',
    copyEmail: 'Copy email',
    copied: 'Email copied',
    copyFailed: 'Could not copy. Use the email link instead.',
    resume: 'Resume',
  },

  about: {
    displayTitle: 'Curiosity, in and out of the lab.',
    displaySubtitle: 'I’m Jayavarshan R D. I study electronics and communication engineering and build software products, AI-assisted workflows and useful interfaces.',
    portrait: 'zoho-portrait',
    portraitCaption: 'Jayavarshan R D · Zoho campus',
    milestones: [
      {
        id: 'early-days', year: '09/2024', nav: 'The beginning', badge: 'College begins',
        title: 'My first day of college',
        paragraphs: [
          'My first day of college at Chennai Institute of Technology.',
        ],
        photo: 'orientation', caption: 'My first day of college · September 2024',
      },
      {
        id: '2025', year: '05/2025', nav: 'First builds', badge: 'Ideas & prototypes',
        title: 'Ideas leave the classroom',
        paragraphs: [
          'I participated in the IIT Delhi Changemaker Programme. I built my first project in June and later pitched a startup idea before the Ministry of Education.',
          'Working with other builders gave me a new appreciation for turning an idea into a prototype and communicating it clearly.',
        ],
        photo: 'iit-delhi-exhibition-stage', caption: 'On stage at the Changemakers exhibition, IIT Delhi',
      },
      {
        id: 'ecotronics', year: '02/2026', nav: 'Ecotronics', badge: 'Competition recognition',
        title: 'A podium finish at Ecotronics',
        paragraphs: [
          'We earned 2nd Runner Up at Ecotronics, SRM Ramapuram — a competition milestone in my journey of building products with a team.',
        ],
        photo: 'srm-hackathon-runner-up', caption: '2nd Runner Up at Ecotronics, SRM Ramapuram',
      },
      {
        id: 'stage', year: '02/2026', nav: 'On the team', badge: 'People & leadership',
        paragraphs: [
          'I took on the responsibility of Speaker Relations Manager and coordinated with speakers at TEDxChennai Institute of Technology.',
        ],
        title: 'The people behind the stage',
        photo: 'tedx-team', caption: 'The TEDx Chennai Institute of Technology team',
      },
      {
        id: 'nesavu', year: '2026', nav: 'Nesavu', badge: 'Product building',
        title: 'Building Nesavu with a team',
        paragraphs: [
          'At IIT Delhi, I worked with my team on Nesavu (Loom OS), a handloom production-planning project shaped around seasonal demand and buyer reliability.',
        ],
        photo: 'iit-delhi-nesavu-selfie', caption: 'At IIT Delhi while working on Nesavu',
        projectId: 'nesavu-loom-os',
      },
      {
        id: 'industry', year: '2026', nav: 'Industry', badge: 'AI & automation',
        title: 'From prototypes to Products',
        paragraphs: [
          'At Zoho, we built an AI-based automation system that helps teams within Zoho Analytics reduce repetitive work.',
        ],
        photo: 'zoho-final-day', caption: 'My final day at Zoho',
        projectLinks: [
          { id: 'flow-ops-website-automation', label: 'Website automation case study' },
          { id: 'meeting-transcript-live-dashboard', label: 'Zoho Analytics case study' },
        ],
      },
      {
        id: 'product-path', year: 'NOW', nav: 'Product build', badge: 'Product in development',
        title: 'A new path: working on a product',
        paragraphs: [
          'I’m working on OpportunityOS, a product in development for freshers navigating their first job search. I’m shaping the flow from a student profile to eligibility checks, next steps and application progress.',
        ],
        photo: 'working', caption: 'Working on a product at my laptop',
      },
    ],
    closingQuote: 'From software foundations to AI-assisted workflows, I’m learning how to build products that matter.',
    currentFocus: [
      { title: 'Aspiring AI Product Engineer', description: 'Focused on data structures, algorithms, reliable full-stack systems and useful product experiences.' },
    ],
    ctaHeading: 'You know my story. Now tell me yours.',
    ctaLabel: 'Send me a message',
    kicker: '01 / About me',
    title: 'Curious by nature. Built through experience.',
    introduction: 'I’m Jayavarshan R D, an Electronics & Communication Engineering student at Chennai Institute of Technology. This is the story of how building, leading and learning in public have shaped my journey.',
    yearLabel: 'Jump to a year',
    nowHeading: 'What I do now',
    awardsHeading: 'Awards & recognition',
    nowDescription: 'I’m studying Electronics & Communication Engineering while building toward AI product engineering. My internship at Zoho has given me experience with website automation and reusable frontend workflows.',
    communityNote: 'Through IMPACT, I’ve also represented my college at the Hapag-Lloyd Student Connect programme, where I learned about shipping and logistics technology.',
    perspective: 'My work focuses on software, AI-assisted automation and product thinking. I’ve also worked on environmental data projects and helped organize student and community events.',
    educationHeading: 'Education',
    buildingPrinciple: 'Start with the user problem.',
    buildingPrincipleDetail: 'Before choosing a tool or a solution, get clear on what someone is trying to do and where they need help.',
    beyondHeading: 'Away from the build.',
    beyondIntro: 'Books, podcasts, new places, photography and films keep me curious beyond engineering.',
    beyondInterests: ['Reading', 'Podcasts', 'Travel', 'Photography', 'Films'],
    humanLayer: [
      {
        id: 'why-software', label: 'Why software',
        body: 'I’m drawn to software because it lets me turn messy workflows into useful products that can reach people quickly. My degree gives me a systems foundation; my direction is AI product engineering.',
      },
      {
        id: 'how-i-build', label: 'How I build',
        body: 'I start with the user problem. [EDIT: add how you move from understanding that problem to a prototype, test, or design decision.]',
      },
      {
        id: 'off-the-clock', label: 'Off the clock',
        body: 'I read books, listen to podcasts, travel to new places, take photographs, and watch films for fun. [EDIT: add one small personal detail in your own voice.]',
      },
    ],
    communityHeading: 'Community involvement',
  },
  otherSide: {
    kicker: 'Beyond the desk',
    title: 'The other side.',
    introduction: 'Community work, events, and the challenges I’ve taken on beyond coursework.',
    communityHeading: 'Community & volunteering',
    achievementsHeading: 'Competitions & recognition',
    personalHeading: 'Interests beyond engineering',
    personalNote: '[EDIT: add your hobbies, interests, or a personal story]',
    journeyHeading: 'Curious by nature. Built through experience.',
    journeyIntro: 'A visual journal of the people, places and moments that have shaped my journey through engineering.',
    galleryHeading: 'Moments along the way',
    galleryIntro: 'A collection of campus days, team experiences, conversations and everyday discoveries.',
    chapters: [
      {
        id: 'beginning', period: 'September 2024', title: 'A question at orientation', photo: 'orientation',
        paragraphs: ['I started college on 9 September 2024. When we were asked about our dream company, I remember saying I wanted to be an analog engineer at Texas Instruments. That ambition was part of why I chose electronics and communication engineering.', 'Later that day, I saw a photo of myself speaking into the microphone on the college page. It is one of my clearest memories of the beginning.'],
      },
      {
        id: 'communities', period: 'October–November 2024', title: 'Finding my communities', photo: 'conversation-one',
        paragraphs: ['I joined the Coffee Houses Reading Club in October and IMPACT in November. The reading community gave me space for discussions, while IMPACT challenged me to keep showing up through difficult moments.', 'I began as a podcaster with IMPACT and later took on the Corporate Relations and Industrial Affairs Lead role.'],
      },
      {
        id: 'changemaker', period: '2025', title: 'From curiosity to building', photo: 'engineering-lab',
        paragraphs: ['In May, I took part in the IIT Delhi Changemaker Programme. In June, I built my first project. Later, I pitched a startup idea before the Ministry of Education.', 'These experiences gave me opportunities to take ideas outside the classroom and work alongside other people.'],
      },
      {
        id: 'tedx-community', period: 'January–February 2026', title: 'A team and a stage', photo: 'tedx-team',
        paragraphs: ['In January, my team reached the top seven at the Central India Hackathon. In February, I took on Speaker Relations Manager responsibilities for TEDxChennai Institute of Technology.', 'The work involved coordinating speaker logistics and supporting the team’s event flow.'],
      },
      {
        id: 'zoho', period: '2026', title: 'Learning in industry', photo: 'zoho-desk',
        paragraphs: ['At Zoho, I moved from AI automation into data science. My work has included AI-assisted website automation and reusable frontend workflows.'],
      },
      {
        id: 'beyond', period: 'Beyond the desk', title: 'The quieter moments', photo: 'campus',
        paragraphs: ['There is also a quieter side to the journey: campus walks, conversations over coffee and time spent noticing the places around me.'],
      },
    ],
    photos: [
      { id: 'orientation', title: 'Speaking at college orientation', category: 'Campus' },
      { id: 'portrait', title: 'A formal portrait', category: 'Life' },
      { id: 'tedx-team', title: 'TEDx Chennai Institute of Technology team', category: 'Leadership' },
      { id: 'tedx-event', title: 'Behind the scenes at TEDx', category: 'Leadership' },
      { id: 'lumos-team', title: 'IMPACT team at Lumos', category: 'Leadership' },
      { id: 'recognition', title: 'A certificate moment', category: 'Events' },
      { id: 'engineering-lab', title: 'A moment in the lab', category: 'Engineering' },
      { id: 'mock-parliament', title: 'Mock Parliament team', category: 'Events' },
      { id: 'gcc-summit', title: 'GCC Next Summit 24', category: 'Events' },
      { id: 'reading-community', title: 'A community gathering', category: 'Campus' },
      { id: 'zoho-desk', title: 'Zoho internship desk', category: 'Engineering' },
      { id: 'working', title: 'Working at my laptop', category: 'Engineering' },
      { id: 'conversation-one', title: 'An IMPACT conversation', category: 'Leadership' },
      { id: 'conversation-two', title: 'Another IMPACT conversation', category: 'Leadership' },
      { id: 'campus', title: 'A quiet campus moment', category: 'Life' },
      { id: 'campus-ride', title: 'Around campus', category: 'Life' },
      { id: 'campus-art', title: 'Campus artwork', category: 'Campus' },
      { id: 'coffee', title: 'A coffee break', category: 'Life' },
    ],
  },
  skillsProjects: {
    kicker: 'Practice & portfolio',
    title: 'Skills and Projects',
    introduction: 'AI product engineering, website automation, environmental data and handloom production planning.',
  },

  projects: {
    kicker: 'Selected Work',
    title: 'Projects',
    subtitle: 'AI-assisted demand intelligence, environmental data products, and website automation.',
    allFilterLabel: 'All',
    liveLabel: 'Project',
    repoLabel: 'GitHub profile',
    problemLabel: 'Problem',
    outcomeLabel: 'Outcome',
    roleLabel: 'Role',
    recognitionLabel: 'Recognition',
    emptyMessage: 'No projects found for this filter.',
    techLabel: 'Technologies and interfaces',
    items: projects,
  },

  experience: {
    kicker: 'Work & Education',
    title: 'Experience',
    subtitle: 'Internship work, engineering projects, and study at Chennai Institute of Technology.',
    workHeading: 'Internships',
    educationHeading: 'Education',
    entries: experienceShowcase.work,
    education: [
      {
        id: 'chennai-institute-of-technology',
        institution: 'Chennai Institute of Technology',
        degree: 'B.E. Electronics & Communication Engineering',
        dates: '2024–2028',
        location: 'Chennai, Tamil Nadu',
        details: [
          'CGPA: 8.26 / 10',
          'Relevant coursework: Embedded Systems, OS & Kernel, Computer Architecture, Machine Learning, Computer Networks.',
        ],
      },
    ],
    achievementsHeading: 'Achievements',
    achievements: [
      'Winner — FOSSE Open Hardware Hackathon, IIT Bombay (EMIQ).',
      'Silver Medalist — Handloom Hackathon, IIT Delhi (Loom OS).',
      '2nd Runner Up — Ecotronics, SRM Ramapuram.',
      'Top 10 — Technova, Techniche, IIT Guwahati.',
    ],
    recognitionPhotos: [
      { id: 'iit-delhi-nesavu-team-wide', caption: 'Nesavu team outside IIT Delhi' },
      { id: 'srm-hackathon-runner-up', caption: 'Second runner-up at the SRM Ramapuram hackathon' },
    ],
    communityHeading: 'Community & Volunteering',
    community: [
      {
        title: 'IMPACT Student Community',
        description: 'Corporate Relations and Industrial Affairs Lead; organized career-guidance events and worked in corporate relations.',
      },
      {
        id: 'tedx-community',
        title: 'TEDx Chennai Institute of Technology',
        description: 'Coordinated speaker logistics and worked with the team on event flow.',
      },
    ],
  },

  roles: {
    kicker: 'Technical Profile',
    title: 'Skills & Experience Areas',
    subtitle: 'AI product engineering, website automation and environmental data.',
    labels: {
      owns: 'Work context',
      responsibilities: 'Work described',
      tools: 'Tools & technologies',
      impact: 'Result',
    },
    capabilities: [
      {
        id: 'ai-assisted-web-automation',
        role: 'AI-Assisted Web Automation',
        summary: 'Turning Zoho Writer briefs into draft landing pages.',
        owns: 'AI-assisted workflows for template creation and frontend development.',
        responsibilities: [
          'Translated design requirements into reusable HTML, CSS, and JavaScript components.',
          'Built a structure-first workflow that converts Writer briefs into review-ready landing pages.',
          'Automated brief extraction, pattern matching, and validation with Node.js.',
        ],
        tools: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
        impact: 'The team could reuse sections across pages and spend less time rebuilding layouts.',
      },
      {
        id: 'embedded-monitoring',
        role: 'Environmental Data Product',
        summary: 'An environmental monitoring project that connected data collection with a usable product direction.',
        owns: 'Product thinking, data workflows and clear monitoring outputs for EMIQ.',
        responsibilities: [
          'Worked with the team to turn an environmental monitoring problem into a product prototype.',
          'Connected the project narrative, data needs and monitoring workflow for a competition presentation.',
          'Communicated the product direction and its potential impact clearly.',
        ],
        tools: ['Python', 'Data workflows', 'Product thinking', 'Visualization'],
        impact: 'The team won the FOSSE Open Hardware Hackathon at IIT Bombay.',
      },
      {
        id: 'sustainability-data',
        role: 'Sustainability Data Workflows',
        summary: 'Pollution-data interpretation and sustainable monitoring workflows during a project internship at IIT Delhi.',
        owns: 'Environmental assessment support using pollution datasets.',
        responsibilities: [
          'Processed and interpreted pollution datasets.',
          'Worked on software and data workflows at the intersection of sustainability and product development.',
        ],
        tools: ['Python', 'Pandas', 'NumPy', 'Plotly'],
        impact: 'I used pollution data to support environmental assessment.',
      },
    ],
    skillsHeading: 'Technical Skills',
    skillGroups: [
      { area: 'Programming', items: ['Python', 'C/C++', 'Java', 'TypeScript', 'JavaScript'] },
      { area: 'AI, ML & Data', items: ['Scikit-learn', 'TensorFlow', 'OpenCV', 'Pandas', 'NumPy', 'Plotly'] },
      { area: 'Backend & Data', items: ['MySQL', 'MongoDB', 'SQLite', 'Firebase', 'Node.js', 'Express.js', 'Flask', 'PyQt5', 'Postman API'] },
      { area: 'Cloud & DevOps', items: ['Git', 'GitHub', 'Docker', 'AWS', 'GitLab'] },
      { area: 'AI tools & automation', items: ['Claude', 'Codex', 'Perplexity', 'n8n', 'MCP Browser Automation'] },
    ],
  },

  socials: {
    heroTitle: 'Let’s connect.',
    heroIntro: 'Have a role, a project or an idea to discuss? Reach out through the channels below.',
    identityLabel: 'Contact card',
    contactHeading: 'Direct contact',
    profilesHeading: 'Find me online',
    profilesIntro: 'Professional work, code and a few personal corners of the internet.',
    kicker: 'Contact & Profiles',
    title: 'Contact & Profiles',
    subtitle: 'Email, CV, professional profiles, and competitive-programming details.',
    copyButtonLabel: 'Copy email',
    copiedFeedback: 'Copied to clipboard',
    copyErrorFeedback: 'Could not copy. Select the email address to copy it.',
    openProfileLabel: 'Open',
    downloadLabel: 'Download CV',
    emailActionLabel: 'Email',
    phoneActionLabel: 'Call',
    emailMissingLabel: 'Add your email in content.js',
    profileMissingLabel: 'Add the profile URL in content.js',
    resumeMissingLabel: 'Add the CV PDF at public/resume.pdf',
    emailRow: {
      platform: 'Email',
      handle: 'jayavarshand@gmail.com',
      reason: 'Email for professional and project inquiries.',
    },
    phoneRow: {
      platform: 'Phone',
      handle: '+91 8248711015',
      reason: 'Chennai, Tamil Nadu.',
      href: 'tel:+918248711015',
    },
    resumeRow: {
      platform: 'CV',
      handle: 'CIT_JAYAVARSHAN_RD_ECE.pdf',
      reason: 'Education, internship experience, projects, achievements, and skills.',
      href: asset('resume.pdf'),
    },
    profiles: [
      {
        platform: 'GitHub',
        handle: 'JAYAVARSHAN7',
        reason: 'Project source repositories.',
        href: 'https://github.com/JAYAVARSHAN7',
      },
      {
        platform: 'LinkedIn',
        handle: 'JayavarshanRD',
        reason: 'Professional profile.',
          href: 'https://www.linkedin.com/in/jayavarshan-rd/',
      },
      {
        platform: 'Instagram',
        handle: '__not__jayyy__',
        reason: 'Personal updates and moments.',
        href: 'https://www.instagram.com/__not__jayyy__/',
      },
      {
        platform: 'Substack',
        handle: 'jayyyd77',
        reason: 'Personal writing and notes.',
        href: 'https://substack.com/@jayyyd77',
      },
      {
        platform: 'LeetCode',
        handle: '[EDIT: LeetCode profile URL]',
        reason: '100 Days Badge, 300+ problems solved, top 35% globally, maximum rating 1460.',
        href: '[EDIT: LeetCode profile URL]',
      },
      {
        platform: 'CodeChef',
        handle: '[EDIT: CodeChef profile URL]',
        reason: '2-Star Coder, 200 problems solved, maximum rating 1537, best contest rank 257 in Division 4.',
        href: '[EDIT: CodeChef profile URL]',
      },
    ],
  },
};
