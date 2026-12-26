# Performance and Core Web Vitals checklist

## Before publishing

- Run `npm run build` and inspect the production preview at desktop and mobile widths.
- Keep explicit image dimensions or a fixed `aspect-ratio` wrapper so media does not move surrounding content as it loads.
- Keep below-the-fold images lazy and decoded asynchronously; reserve eager loading for the brand mark and genuinely above-the-fold media.
- Use `preload="none"` for optional clips. Keep clips muted, small, and non-blocking; respect reduced motion.
- Check mobile controls at 44 × 44 CSS pixels or larger and make sure fixed navigation or social UI does not cover page content.

## Measure after deployment

1. Open Chrome DevTools → Lighthouse, choose Mobile, and run Performance and Accessibility against the production URL.
2. Review LCP (main content appears promptly), INP (buttons and project drawers respond promptly), and CLS (content stays in place while media loads).
3. Recheck the production URL with [PageSpeed Insights](https://pagespeed.web.dev/); use its field data when available and lab data to locate specific issues.
4. If the site is later hosted on Vercel, evaluate Vercel Speed Insights for ongoing field measurements. It is not configured for the current GitHub Pages deployment.
5. Re-measure after changing hero media, fonts, animations, or the project artifact drawer.

Do not chase a perfect score at the cost of readable content or useful interactions. Core Web Vitals are experience guardrails, not a ranking guarantee.
