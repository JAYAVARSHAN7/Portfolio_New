# Content Personalization Checklist (`TODO-CONTENT.md`)

All website text and links live in a single file: `src/data/content.js`.
Replace every placeholder below before sharing your portfolio with recruiters.

## 1. Identity & Global Site (`content.site`, `content.nav`)
- [ ] `site.name`: Replace `[Your Name]` with your full name.
- [ ] `site.wordmark`: Replace `[YOUR NAME]` with your short uppercase wordmark.
- [ ] `site.role`: Replace `[Target Role — e.g. Software Engineer]` with your target role.
- [ ] `site.tagline`: Replace `[One-line pitch...]` with your concise pitch.
- [ ] `site.pageTitleSuffix`: Replace `[Your Name]` for browser tab titles.
- [ ] `site.metaDescription`: Replace `[Your Name]` and `[Target Role]` for SEO meta tags.
- [ ] `site.email`: Replace `[you@example.com]` with your real contact email.
- [ ] `site.resumeUrl` & `public/resume.pdf`: Place your actual PDF resume at `public/resume.pdf`.
- [ ] `site.resumeFilename`: Replace `[Your_Name_Resume.pdf]` with your downloadable filename.

## 2. Visual Assets (`public/` & `src/styles/tokens.css`)
- [ ] `public/portrait.png`: Add a transparent PNG cut-out portrait photo (recommended ~900x1100px, compressed).
- [x] Open Graph preview: a generated `public/og-image.svg` is included; replace it with a personal share card if desired.
- [ ] `src/styles/tokens.css`: Review `--accent` (`#d8a45e`) and adjust if you prefer a different single accent color (keep >= 4.5:1 contrast).

## 3. Home Hero (`content.home`)
- [ ] `home.eyebrow`: Replace `[OPEN TO SOFTWARE ENGINEERING ROLES · 2026]` with your availability line.
- [ ] `home.heroLines`: Replace `['[FULL-STACK]', 'SYSTEMS', 'BUILDER']` (first line is outlined, remaining lines are solid).
- [ ] `home.portrait.alt` & `home.portrait.fallbackInitials`: Update with your name and initials.
- [ ] `home.valueStatements`: Replace the two short bottom-left value statements with your own.

## 4. Projects (`content.projects.items`)
- [ ] Replace all 4 placeholder projects with 3–5 real projects (`name`, `year`, `summary`, `outcome`, `role`, `tags`, `tech`, `liveUrl`, `repoUrl`).
- [ ] Optionally add project screenshot paths (`image: '/projects/...'`) or leave `null` for clean typographic cards.

## 5. Experience & Education (`content.experience`)
- [ ] Replace `entries` (`company`, `role`, `dates`, `location`, `highlights`) with your real work and internship history (newest first, verb-led bullets with metrics).
- [ ] Replace `education` (`institution`, `degree`, `dates`, `location`, `details`) with your real degree and academic details.

## 6. Roles & Responsibilities (`content.roles`)
- [ ] Customize `capabilities` blocks (`role`, `summary`, `owns`, `responsibilities`, `tools`, `impact`) to reflect the roles you can own.
- [ ] Update `skillGroups` (`Languages`, `Frontend`, `Backend`, `Tools`) to match your real stack (remove brackets).

## 7. Socials & Profiles (`content.socials`)
- [ ] Update `emailRow.handle` and `resumeRow.handle`.
- [ ] Update all URLs and handles in `profiles` (GitHub, LinkedIn, LeetCode, or remove/add platforms as needed).
# Content Personalization Checklist (`TODO-CONTENT.md`)

All website text and links live in a single file: `src/data/content.js`.
Replace every placeholder below before sharing your portfolio with recruiters.

## 1. Identity & Global Site (`content.site`, `content.nav`)
- [ ] `site.name`: Replace `[Your Name]` with your full name.
- [ ] `site.wordmark`: Replace `[YOUR NAME]` with your short uppercase wordmark.
- [ ] `site.role`: Replace `[Target Role — e.g. Software Engineer]` with your target role.
- [ ] `site.tagline`: Replace `[One-line pitch...]` with your concise pitch.
- [ ] `site.pageTitleSuffix`: Replace `[Your Name]` for browser tab titles.
- [ ] `site.metaDescription`: Replace `[Your Name]` and `[Target Role]` for SEO meta tags.
- [ ] `site.email`: Replace `[you@example.com]` with your real contact email.
- [ ] `site.resumeUrl` & `public/resume.pdf`: Place your actual PDF resume at `public/resume.pdf`.
- [ ] `site.resumeFilename`: Replace `[Your_Name_Resume.pdf]` with your downloadable filename.

## 2. Visual Assets (`public/` & `src/styles/tokens.css`)
- [ ] `public/portrait.png`: Add a transparent PNG cut-out portrait photo (recommended ~900x1100px, compressed).
- [ ] `public/og-image.png`: Replace the generated Open Graph preview image if you want a custom social share card (1200x630px).
- [ ] `src/styles/tokens.css`: Review `--accent` (`#d8a45e`) and adjust if you prefer a different single accent color (keep >= 4.5:1 contrast).

## 3. Home Hero (`content.home`)
- [ ] `home.eyebrow`: Replace `[OPEN TO SOFTWARE ENGINEERING ROLES · 2026]` with your availability line.
- [ ] `home.heroLines`: Replace `['[FULL-STACK]', 'SYSTEMS', 'BUILDER']` (first line is outlined, remaining lines are solid).
- [ ] `home.portrait.alt` & `home.portrait.fallbackInitials`: Update with your name and initials.
- [ ] `home.valueStatements`: Replace the two short bottom-left value statements with your own.

## 4. Projects (`content.projects.items`)
- [ ] Replace all 4 placeholder projects with 3–5 real projects (`name`, `year`, `summary`, `outcome`, `role`, `tags`, `tech`, `liveUrl`, `repoUrl`).
- [ ] Optionally add project screenshot paths (`image: '/projects/...'`) or leave `null` for clean typographic cards.

## 5. Experience & Education (`content.experience`)
- [ ] Replace `entries` (`company`, `role`, `dates`, `location`, `highlights`) with your real work and internship history (newest first, verb-led bullets with metrics).
- [ ] Replace `education` (`institution`, `degree`, `dates`, `location`, `details`) with your real degree and academic details.

## 6. Roles & Responsibilities (`content.roles`)
- [ ] Customize `capabilities` blocks (`role`, `summary`, `owns`, `responsibilities`, `tools`, `impact`) to reflect the roles you can own.
- [ ] Update `skillGroups` (`Languages`, `Frontend`, `Backend`, `Tools`) to match your real stack (remove brackets).

## 7. Socials & Profiles (`content.socials`)
- [ ] Update `emailRow.handle` and `resumeRow.handle`.
- [ ] Update all URLs and handles in `profiles` (GitHub, LinkedIn, LeetCode, or remove/add platforms as needed).
