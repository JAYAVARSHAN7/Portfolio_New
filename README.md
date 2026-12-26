# Jayavarshan R D · Portfolio

[Live site](https://jayavarshan7.github.io/Portfolio_New/) · [Recruiter overview](https://jayavarshan7.github.io/Portfolio_New/#/overview)

React, Vite and HashRouter. Run npm ci on a fresh checkout, npm run dev for local development,
npm test for the Node checks and npm run build for the static site. Use npm run preview to check
the generated project URLs. GitHub Actions builds with the /Portfolio_New/ base path.

## Editing

- src/data/content.js contains experience, education, navigation, contact and home copy.
- src/data/projects.js contains case studies. Replace [EDIT: ...] and [ADD: ...] entries with confirmed details.
- src/data/gallery.js contains photos and field notes. Add WebP files to public/journey and dimensions to src/data/journeyImageSizes.js.
- src/data/examples.js contains simulated inputs for the interactive demos. Keep these separate from personal results.
- scripts/project-pages.js generates static project share pages and the production sitemap. Each share page opens its case study through the existing hash router.
- PORTFOLIO_GUIDE.md covers the optional server-backed guide. GitHub Pages uses local navigation.

## Release checks

Test the header at narrow widths, use Tab to open project disclosures and the guide, and verify the light and dark palettes. Check print preview on the overview. Never publish employer data or private API keys.



## Development workflow

```mermaid
flowchart TD
    A[Idea / Bug] --> B[GitHub Issue]
    B --> C[Feature Branch]
    C --> D[Development]
    D --> E[Automated Testing]
    E --> F[Pull Request]
    F --> G[Review]
    G --> H[Merge into main]
    H --> I[Automatic Deployment]
    I --> J[Live Verification]
```

[Original project notes](https://docs.google.com/document/d/1K0U-f45PwsulRPX7LKCTiT94drBAg0rtrLclx43eB-M/edit?tab=t.0)
