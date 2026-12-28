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
      live: '[ADD: Nesavu live demo URL, if available]',
      repository: '[ADD: Nesavu GitHub repository URL]',
    },
    recognition: 'Recognized by the Ministry of Textiles, Government of India; Silver Medalist, Handloom Hackathon at IIT Delhi.',
  },
  {
    id: 'emiq-emission-monitoring',
    name: 'EMIQ — Emission Monitoring Intelligence', slug: 'emiq',
    shareImage: 'journey/engineering-lab.webp',
    year: '[ADD: project year]',
    problem: 'How can an industrial team spot unusual emissions early and trace their source?',
    outcome: 'The STM32 prototype combined readings from multiple sensors for air quality monitoring in Delhi NCR. Its reported response time was under 10 ms.',
    role: 'I implemented the sensor acquisition pipeline on an STM32 microcontroller.',
    keyDecision: 'I used interrupts to process incoming readings as they arrived.',
    learned: '[EDIT: e.g. what changed after testing noisy sensors?]',
    tags: ['Embedded Systems', 'Air Quality', 'Monitoring'],
    stack: ['STM32', 'ADC', 'I2C', 'SPI', 'UART'],
    artifact: {
      type: 'image',
      src: '[ADD: board, prototype, or project screenshot path for EMIQ]',
      alt: '[ADD: describe what the project image shows]',
      aspectRatio: '16 / 10',
    },
    links: {
      live: '',
      repository: '[ADD: EMIQ GitHub repository URL]',
    },
    recognition: 'Winner, FOSSE Open Hardware Hackathon at IIT Bombay.',
  },
  {
    id: 'flow-ops-website-automation',
    name: 'Flow OPS — Website Automation', slug: 'flow-ops',
    shareImage: 'flow-ops-workflow.png',
    year: '[ADD: project year]',
    problem: 'A new landing page often meant rebuilding sections the team had already designed.',
    outcome: 'The workflow supported 100+ page builds for a five-person frontend team and marketing.',
    role: 'I connected Zoho Writer through OAuth, extracted requirements from briefs and matched sections against a library of 630+ templates across 22 categories.',
    keyDecision: 'I kept browser review in the loop and added checks for failed sign-ins and confidential content.',
    learned: '[EDIT: e.g. what changed after the team reviewed a draft?]',
    tags: ['AI-Assisted Automation', 'Web', 'Developer Tools'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    artifact: {
      type: 'image',
      src: 'flow-ops-workflow.png',
      alt: 'Flow OPS workflow visual showing brief extraction, matching, validation and page rendering.',
      aspectRatio: '6 / 5',
    },
    links: {
      live: '',
      repository: '[ADD: Flow OPS project or GitHub URL]',
    },
    recognition: 'AI Automation Internship · Zoho',
  },
];

export const projects = [
  ...projectStories.filter(project => project.slug === 'flow-ops'),
  ...projectStories.filter(project => project.slug !== 'flow-ops'),
];
