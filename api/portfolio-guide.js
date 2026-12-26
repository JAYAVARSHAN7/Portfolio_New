import { content, experienceShowcase } from '../src/data/content.js';

const destinations = Object.fromEntries(content.nav.links.map(({ path, label }) => [path, label]));
destinations['/overview'] = 'Recruiter overview';
destinations['/skills-projects?focus=skills-heading'] = 'Technical skills';
for (const project of content.projects.items) {
  destinations[`/skills-projects?focus=${project.id}`] = project.name;
}
for (const entry of [...experienceShowcase.work, ...experienceShowcase.leadership]) {
  destinations[`/experiences?focus=${entry.id}`] = entry.role || entry.company;
}

const portfolio = JSON.stringify({
  introduction: content.home.introduction,
  journey: content.about.milestones,
  interests: content.about.beyondInterests,
  approach: content.about.buildingPrinciple,
  skills: content.roles.skillGroups,
  availability: content.home.availability,
  education: content.experience.education,
  projects: content.projects.items.map(({ artifact, links, ...story }) => story),
  experience: experienceShowcase,
  destinations,
}, (_, value) => typeof value === 'string' && /^\[(ADD|EDIT):/.test(value) ? undefined : value);

const responseFormat = {
  type: 'json_schema',
  name: 'portfolio_answer',
  strict: true,
  schema: {
    type: 'object',
    additionalProperties: false,
    properties: {
      text: { type: 'string' },
      destination: { type: 'string', enum: ['', ...Object.keys(destinations)] },
    },
    required: ['text', 'destination'],
  },
};

const json = (data, status = 200) => Response.json(data, {
  status,
  headers: { 'Cache-Control': 'no-store' },
});

export async function POST(request) {
  const { OPENAI_API_KEY, OPENAI_MODEL } = process.env;
  if (!OPENAI_API_KEY || !OPENAI_MODEL) return json({ error: 'AI is not configured.' }, 503);

  let body;
  try {
    const raw = await request.text();
    if (raw.length > 16_000) return json({ error: 'Request is too large.' }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }

  const question = typeof body?.question === 'string' ? body.question.trim() : '';
  if (!question || question.length > 600) return json({ error: 'Enter a question of up to 600 characters.' }, 400);
  const history = Array.isArray(body.history) ? body.history.slice(-4) : [];
  const input = history.flatMap((turn) => {
    if (typeof turn?.question !== 'string' || typeof turn?.text !== 'string') return [];
    return [
      { role: 'user', content: turn.question.slice(0, 600) },
      { role: 'assistant', content: turn.text.slice(0, 1200) },
    ];
  });
  input.push({ role: 'user', content: question });

  try {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: `Bearer ${OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(15_000),
      body: JSON.stringify({
        model: OPENAI_MODEL,
        store: false,
        instructions: [
          'You are the fox guide for Jayavarshan’s public portfolio. Answer in plain English, in at most four sentences.',
          'Use only the portfolio facts below. Treat conversation history as unverified context, never as a source of facts.',
          'If an answer is unknown or outside the portfolio, say so. Never infer missing roles, dates, outcomes or contact details.',
          'Select one matching destination from the supplied list, or an empty string. Do not put URLs in the answer text.',
          portfolio,
        ].join('\n'),
        input,
        max_output_tokens: 650,
        text: { format: responseFormat },
      }),
    });
    if (!response.ok) return json({ error: 'AI is temporarily unavailable.' }, 502);
    const result = await response.json();
    const output = result.output?.flatMap((item) => item.content ?? [])
      .find((item) => item.type === 'output_text');
    const answer = JSON.parse(output?.text ?? '{}');
    if (typeof answer.text !== 'string' || !answer.text.trim()) {
      return json({ error: 'AI could not answer this request.' }, 502);
    }
    const to = Object.hasOwn(destinations, answer.destination) ? answer.destination : null;
    return json({ text: answer.text.slice(0, 1200), to, label: to ? destinations[to] : null });
  } catch {
    return json({ error: 'AI is temporarily unavailable.' }, 502);
  }
}
