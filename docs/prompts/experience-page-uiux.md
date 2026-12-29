# Experience page — premium recruiter review brief

Upgrade only the Experience route into a fast, credible recruiter scan. Preserve all existing role facts, dates, metrics, skill labels, recognition, photos, shared tokens, and links. Do not change the Home, About, Selected Work, Beyond, or Contact routes.

## Product goals

- Make the first viewport communicate role direction, current Zoho context, and measurable proof before the reader reaches the timeline.
- Present technical work as evidence: role, context, contribution, outcome, tools, and supporting photos should be easy to scan without becoming a dense résumé wall.
- Make the section navigation feel like a real information architecture: visible active location, predictable anchor behavior, keyboard focus, and reduced-motion support.
- Keep leadership, education, skills, recognition, and contact as distinct recruiter questions with clear visual grouping.

## Engineering constraints

- Use existing React data and image assets. No new dependencies and no invented metrics.
- Scope styling to `ExperiencePage.css` and markup to `ExperiencePage.jsx`.
- Keep semantic landmarks, meaningful labels, visible focus states, responsive behavior, and the existing skill-filter interaction.
- Verify with `npm test`, `npm run build`, and `git diff --check`.
