# Portfolio Website: Agent Build Instructions

You are building a personal portfolio website that a recruiter will open from a resume link. Read this whole file first, then work through the steps **in order**. Do not skip ahead. After each step, run the check, make a git commit with the given message, and print a one-line status before moving on.

## Goal

A fast, elegant, dark and cinematic portfolio with five pages:

1. **Home**
2. **Projects**
3. **Socials and Profiles**
4. **Experience**
5. **Roles and Responsibilities**

A recruiter should understand who I am, what I have built and what I can own within 60 seconds.

## Stack (do not change without asking)

- Vite + React, plain CSS (CSS variables, no UI kit)
- React Router with `HashRouter` (works on GitHub Pages without 404 fixes)
- Fonts via `@fontsource` packages, not a CDN: **Unbounded** (headings), **Inter** (body)
- Deploy to GitHub Pages with GitHub Actions

## Design direction

Take the mood of a premium dark editorial landing page:

- Near-black background, off-white text, **one** restrained accent color. Pick it once and keep it in `--accent`.
- Huge, wide, heavy display headlines. The first line of the hero headline is **outlined** (`-webkit-text-stroke`, transparent fill), the following lines are solid.
- Tiny, widely spaced, uppercase navigation. Small letter-spaced labels only where they carry meaning.
- A cut-out portrait that **overlaps** the headline, with the text sitting behind the subject.
- A vertical "Contact" link on the right edge, a short wordmark (my name) bottom-right, and two short value statements bottom-left.
- Generous empty space. Spend the boldness on the hero. Keep every other page quiet and readable.
- Motion: one page-load reveal on Home and subtle hover and route transitions. Respect `prefers-reduced-motion`.

Structure inspiration (study the layout ideas, do not copy any site):

- Brittany Chiang's portfolio: a calm sidebar and a clear reading order.
- Bruno Simon's portfolio: one memorable interactive idea.
- Lynn Fisher's site: personality in the small details.

## Rules

- All text content lives in **one file**: `src/data/content.js`. Components only read from it. I should be able to edit that single file to personalize the site.
- Never invent facts about me. Use obvious placeholders such as `[Your Name]` and list every one in `TODO-CONTENT.md`.
- No lorem ipsum. Write realistic, specific placeholder copy that shows the intended length and tone.
- Accessibility: semantic HTML, visible focus states, alt text, contrast of at least 4.5:1, full keyboard navigation.
- Responsive from 360px to 1920px. Test mobile first.
- Commit after every step. Keep commits small. Do not push broken builds.

---

## Step 0: Intake (ask once, then continue)

Ask me for the following in a single message. If I do not answer, continue with placeholders.

- Full name, target role and a one-line pitch
- Portrait photo (a transparent PNG cut-out is best) placed at `public/portrait.png`
- 3 to 5 projects: name, what it does, my role, tech, live link, repo link, one result or metric
- Work and internship history, and education
- Links: email, GitHub, LinkedIn, resume PDF, plus any other profiles (LeetCode, Behance and similar)
- Preferred accent color, or choose one yourself

**Check:** you have written down what is known and what is a placeholder.

## Step 1: Scaffold

- Create the Vite React app, install `react-router-dom` and the `@fontsource` packages.
- Set up folders: `src/components`, `src/pages`, `src/data`, `src/styles`.
- Create `src/styles/tokens.css` with color, spacing, type scale and font variables.
- Create `src/data/content.js` with the full content shape for all five pages.
- Create `TODO-CONTENT.md`.

**Check:** `npm run dev` runs with no errors.
**Commit:** `chore: scaffold vite react app and content model`

## Step 2: Layout shell

- Build `Layout` with the top nav (logo wordmark on the left, five links), the vertical Contact link on the right edge and a footer.
- Wire up `HashRouter` with five routes and a simple fade transition between them.
- Build a mobile menu (full-screen overlay, focus trapped, closes on route change).

**Check:** every route renders, the nav highlights the active page and the mobile menu works.
**Commit:** `feat: layout shell, routing and navigation`

## Step 3: Home page

- Hero with the outlined first line, solid lines below, and the portrait overlapping the text (text behind the subject using `z-index`).
- Two short value statements bottom-left, wordmark bottom-right, primary button "View projects" and a secondary link "Download resume".
- If `portrait.png` is missing, show a tasteful placeholder so nothing looks broken.
- A single load-in animation sequence.

**Check:** the hero fits one screen on desktop and mobile, with no text overlapping the face.
**Commit:** `feat: home page hero`

## Step 4: Projects page

- A list or grid of projects, each showing: name, one-line outcome, my role, tech chips, and Live and Repo links.
- Tag filter (for example Web, Data, Mobile) built from the data.
- Optional project image slot. If there is no image, use a clean typographic card, not an empty box.

**Check:** filters work, all links open in a new tab with `rel="noopener noreferrer"`.
**Commit:** `feat: projects page with filtering`

## Step 5: Experience page  

- A vertical timeline: company, role, dates, location, 2 to 4 bullet points per entry that start with a verb and include a number where possible.
- An Education block below it.
- A real timeline structure is fine here because the content is chronological.

**Check:** the order is newest first and the layout is readable on mobile.
**Commit:** `feat: experience and education timeline`

## Step 6: Roles and Responsibilities page

This page is different from Experience. Experience says **where and when**. This page says **what I own and how I work**.

- One block per role I can fill (for example Frontend Developer, Full-stack Developer, Team Lead).
- Each block has: what I own, my day-to-day responsibilities, tools I use and the impact I have had.
- A compact skills overview grouped by area (Languages, Frontend, Backend, Tools).

**Check:** no content is duplicated from the Experience page.
**Commit:** `feat: roles and responsibilities page`

## Step 7: Socials and Profiles page

- Large, clear link rows: GitHub, LinkedIn, email, LeetCode or similar, and resume download.
- Each row shows the platform, my handle and a one-line reason to visit (for example "Open-source work and commit history").
- A copy-email button with a small confirmation message.

**Check:** all links are correct and the resume download works.
**Commit:** `feat: socials and profiles page`

## Step 8: Polish and quality pass

- Add page titles, meta description, Open Graph image and a favicon.
- Verify responsive behavior at 360, 768, 1280 and 1920 px.
- Run Lighthouse. Target 90 or higher in Performance, Accessibility, Best Practices and SEO. Fix what is below that.
- Compress images and remove unused code and dependencies.
- Confirm reduced-motion works.

**Commit:** `chore: polish, accessibility and performance`

## Step 9: GitHub and deployment

- Set `base` in `vite.config.js` to `/<repo-name>/` (use `/` if the repo is named `<username>.github.io`).
- Add `.github/workflows/deploy.yml` that builds with Vite and deploys `dist` to GitHub Pages.
- Initialize git if needed, connect the remote I give you, push `main`, and enable Pages with the GitHub Actions source.
- Write a short project `README` replacement section at the top of this file: what the site is, how to run it, how to edit `content.js`, and the live URL.

**Check:** the live URL loads, every route works after a hard refresh, and assets load without 404 errors.
**Commit:** `ci: deploy to github pages`

## Definition of done

- All five pages are complete and consistent in style
- `content.js` is the only place I need to edit to personalize the site
- `TODO-CONTENT.md` lists every placeholder still left
- The site is live on GitHub Pages and scores 90+ on Lighthouse
- The git history has one clear commit per step

When finished, give me a short summary: the live link, what is still placeholder, and the three things I should personalize first.
#   P o r t f o l i o _ N e w 
 
 