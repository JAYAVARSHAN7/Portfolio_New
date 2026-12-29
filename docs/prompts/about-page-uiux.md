# About page — senior UI/UX + feature-engineering brief

Redesign only the portfolio About route as a recruiter-ready story page. Keep the existing facts, dates, milestone images, and shared design tokens intact; do not change other routes.

## Experience goals

- Make the first viewport answer: who is Jayavarshan, what does he build, and why should a recruiter keep reading?
- Turn the timeline into an intentional scan path from ECE student → IIT Delhi builder → Ecotronics recognition → TEDx speaker-relations lead → Zoho AI automation work.
- Preserve a strong editorial feel, but improve hierarchy, grouping, whitespace, responsive behavior, keyboard focus, and reduced-motion support.
- Surface recruiter-relevant signals early: ECE, Zoho, AI + hardware, current focus, education, recognition, and a clear contact CTA.

## Implementation constraints

- Use existing React components, content data, image assets, and CSS tokens. No new dependencies.
- Scope styling to `AboutPage.css` / About-page classes so Home, Experience, Work, Beyond, and Contact remain unchanged.
- Keep semantic headings, landmarks, meaningful image alt text, visible focus states, and mobile layouts.
- Verify with `npm test`, `npm run build`, and `git diff --check`.
