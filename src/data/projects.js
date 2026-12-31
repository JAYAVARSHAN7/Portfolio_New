// One editable source for project stories, proof artifacts, and outbound links.
// [ADD: ...] marks details Jay should provide before replacing the placeholder.
const projectStories = [
  {
    id: 'nesavu-loom-os',
    name: 'Nesavu (Loom OS)', slug: 'nesavu',
    shareImage: 'journey/portrait.webp',
    year: '[ADD: project year]',
    problem: 'How can a weaver decide how much to make before festival orders arrive?',
    outcome: 'Nesavu uses seasonal demand to guide production planning. It also looks at payment history, fulfilment and quality to help assess buyer reliability.',
    role: '[EDIT: e.g. I designed the planning screen. Replace with your own contribution.]',
    keyDecision: '[ADD: one technical or product trade-off you made]',
    learned: '[ADD: one engineering lesson from this project]',
    tags: ['AI', 'Demand Intelligence', 'Handloom'],
    stack: ['[ADD: technologies used on Nesavu (Loom OS)]'],
    artifact: {
      type: 'image',
      src: '[ADD: screenshot or image path for Nesavu (Loom OS)]',
      alt: '[ADD: describe what the project image shows]',
      aspectRatio: '16 / 10',
    },
    links: {
      live: 'https://loom-os.vercel.app/',
      repository: 'https://github.com/JAYAVARSHAN7/LoomOS-PR',
    },
    recognition: 'Recognized by the Ministry of Textiles, Government of India · Silver Medalist, Handloom Hackathon at IIT Delhi.',
  },
  {
    id: 'emiq-emission-monitoring',
    name: 'EMIQ — Emission Monitoring Intelligence', slug: 'emiq',
    shareImage: 'journey/engineering-lab.webp',
    year: '[ADD: project year]',
    problem: 'How can an industrial team spot unusual emissions early and trace their source?',
    outcome: 'The prototype combined environmental readings into a monitoring workflow for spotting unusual emissions and understanding their source.',
    role: 'I worked on the data flow and product workflow that turned live readings into useful signals.',
    keyDecision: 'I used interrupts to process incoming readings as they arrived.',
    learned: '[EDIT: e.g. what changed after testing noisy sensors?]',
    tags: ['Environmental Data', 'Product Thinking', 'Monitoring'],
    stack: ['Data Workflows', 'Dashboards', 'Validation', 'Product Design'],
    artifact: {
      type: 'image',
      src: '[ADD: board, prototype, or project screenshot path for EMIQ]',
      alt: '[ADD: describe what the project image shows]',
      aspectRatio: '16 / 10',
    },
    links: {
      live: 'https://eco-emiq.vercel.app/',
      repository: 'https://github.com/JAYAVARSHAN7/eco-emiq-me',
    },
    recognition: '2nd Runner Up · Ecotronics, SRM Ramapuram.',
  },
  {
    id: 'flow-ops-website-automation',
    name: 'Flow OPS — Website Automation', slug: 'flow-ops',
    shareImage: 'flow-ops-workflow.png',
    year: '[ADD: project year]',
    problem: 'A new landing page often meant rebuilding sections the team had already designed.',
    outcome: 'The n8n workflow connects brief intake, page composition, quality checks, human review and saving the approved output.',
    role: 'I connected Zoho Writer through OAuth, extracted requirements from briefs and matched sections against a library of 630+ templates across 22 categories.',
    keyDecision: 'I kept browser review in the loop and added checks for failed sign-ins and confidential content.',
    learned: '[EDIT: e.g. what changed after the team reviewed a draft?]',
    tags: ['AI-Assisted Automation', 'Web', 'Developer Tools'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    artifact: {
      type: 'gallery',
      items: [
        { src: 'journey/brief-to-webpage-workflow.jpg', alt: 'n8n workflow from a writing brief through layout and brand data, AI page planning, quality checks, human review and final save.' },
      ],
      aspectRatio: '2 / 1',
    },
    links: {
      live: '',
      repository: 'https://github.com/JAYAVARSHAN7/Zoho_Website_Automation',
    },
    recognition: 'AI Automation Internship · Zoho',
  },
  {
    id: 'opportunityos',
    name: 'OpportunityOS', slug: 'opportunityos',
    shareImage: 'journey/opportunityos-thumbnail.png',
    year: 'In development',
    problem: 'Freshers can waste time on roles that do not match their eligibility, constraints or next step.',
    outcome: 'I’m exploring an eligibility-first product that helps a fresher understand opportunity fit, identify gaps and turn them into practical actions.',
    role: 'I’m shaping the product flow from a fresher profile through matching, preparation and application progress.',
    keyDecision: 'Keep uncertainty visible instead of presenting a confident match when the evidence is incomplete.',
    learned: 'Good career tooling should reduce confusion and make the next useful action obvious.',
    tags: ['AI Product', 'Career Tools', 'In development'],
    stack: ['Product Design', 'Matching Logic', 'Workflow UX'],
    artifact: {
      type: 'image',
      src: 'journey/opportunityos-thumbnail.png',
      alt: 'OpportunityOS workflow showing a fresher profile, eligibility engine, next-action plan and application tracker.',
      aspectRatio: '1672 / 941',
    },
    links: {
      live: '',
      repository: 'https://github.com/JAYAVARSHAN7/Oppurtunity_OS-',
    },
    recognition: 'Product in Making · In development',
  },
  {
    id: 'meeting-transcript-live-dashboard',
    name: 'Meeting Transcript → Live Dashboard for Zoho Analytics', slug: 'meeting-dashboard',
    shareImage: 'journey/meeting-dashboard-thumbnail.png',
    year: 'In development',
    problem: 'Approved requirements and meeting transcripts can leave metric definitions scattered across notes and documents.',
    outcome: 'I’m building a workflow that extracts requirements, maps metric definitions to authorized workspace data, prepares read-only queries and publishes a live dashboard for review.',
    role: 'I’m designing the product flow from transcript evidence and an approved PRD through metric mapping, validation and dashboard delivery.',
    keyDecision: 'Keep human approval in the loop: unresolved definitions stay visible for review instead of being silently guessed.',
    learned: 'A useful analytics product needs a clear chain from evidence to definition to query to visualization.',
    tags: ['AI Product', 'Analytics Delivery', 'In development'],
    stack: ['Python', 'LLM orchestration', 'Data pipelines', 'Dashboards'],
    artifact: {
      type: 'gallery',
      items: [
        { src: 'journey/requirements-to-dashboard-workflow.jpg', alt: 'n8n workflow from meeting notes through requirement discovery, analyst and client approval, safe query generation and daily dashboard refresh.' },
      ],
      aspectRatio: '16 / 9',
    },
    links: {
      live: '',
      repository: 'https://github.com/JAYAVARSHAN7/Zoho_PRD_Automation',
    },
    recognition: 'Current product build · In development',
  },
];

export function getProjectArtifactAlt(artifact, name) {
  return artifact?.alt || artifact?.items?.[0]?.alt || name;
}

export const projects = [
  ...projectStories.filter(project => project.slug === 'flow-ops'),
  ...projectStories.filter(project => project.slug !== 'flow-ops'),
];
