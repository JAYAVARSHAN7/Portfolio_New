# SEO and routing notes

## Current setup

The portfolio uses React Router `HashRouter` and is hosted at the GitHub Pages project URL. This keeps existing `#/...` links working, but the hash route is client-side state rather than a separate server document. The app updates the browser title and description on route changes, while crawlers and social preview bots may still receive the shared `index.html` metadata. The sitemap therefore lists the production root only; it does not pretend the hash fragments are separate pages.

## When stronger per-page indexing is needed

1. Confirm the production host and domain before changing canonical URLs.
2. Keep the existing React pages and data. Define a route manifest with each page’s title, description, canonical path, and share image.
3. Choose a deployment path: static prerendering for each route (for example, evaluate `vite-ssg` and its maintenance cost) or a host with route rewrites and prerender support. GitHub Pages needs generated route files or an appropriate `404.html` fallback; Vercel rewrites are an option only if the site moves to Vercel.
4. Migrate `HashRouter` to `BrowserRouter` only after confirming all public links, refreshes, redirects, and hosting fallbacks.
5. Generate one canonical URL per real page, then update `sitemap.xml`, internal links, Open Graph URLs, and Search Console property settings together.
6. Test direct route loads, refreshes, keyboard navigation, metadata, and the generated HTML for every route before publishing.

Do not add a prerendering dependency until the deployment target and desired route structure are agreed.
