import { Link } from 'react-router-dom';
import { content } from '../data/content.js';
import { homepage } from '../data/homepage.js';
import { journeyImageSizes } from '../data/journeyImageSizes.js';
import HomeHighlights from '../components/HomeHighlights.jsx';
import ProjectPreview from '../components/ProjectPreview.jsx';
import './HomePage.css';

export default function HomePage() {
  const { home, site, projects, about } = content;
  const featured = projects.items.find(({ id }) => id === home.featuredProjectId);
  const supporting = projects.items.filter(({ id }) => id !== home.featuredProjectId);
  const [width, height] = journeyImageSizes[about.portrait];
  const projectMedia = (project) => ({
    nesavu: { src: 'journey/iit-delhi-nesavu-team-wide.webp', alt: 'Nesavu team with medals outside IIT Delhi', width: 1600, height: 900, caption: 'Nesavu team · IIT Delhi', eyebrow: 'Team project · Handloom planning', detail: 'Our team explored seasonal demand and buyer reliability to support production planning.' },
    emiq: { src: 'journey/emiq-team-photo.png', alt: 'EMIQ team holding the Ecotronics second runner-up award', width: 1350, height: 1800, caption: 'EMIQ team · Ecotronics second runner-up', eyebrow: 'Product project · Environmental data' },
    opportunityos: { src: 'journey/opportunityos-thumbnail.png', alt: 'OpportunityOS eligibility-first role matching concept, in development', width: 1200, height: 675, caption: 'OpportunityOS · In development', eyebrow: 'Product project · Career tooling' },
    'meeting-dashboard': { src: 'journey/meeting-dashboard-thumbnail.png', alt: 'Meeting transcript and PRD flowing into a live Zoho Analytics dashboard', width: 1200, height: 675, caption: 'Meeting transcript → live dashboard', eyebrow: 'Product project · Analytics delivery' },
  })[project.slug] ?? { src: 'journey/emiq-team-photo.png', alt: project.name, width: 1350, height: 1800, caption: project.name, eyebrow: 'Product project' };
  function exploreWork() {
    const target = document.getElementById('work');
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }
  return (
    <div className="hp">
      <section className="hp-hero" aria-labelledby="home-title">
        <div>
          <p className="hp-eyebrow">{homepage.eyebrow}</p>
          <h1 id="home-title">{homepage.title}</h1>
          <p className="hp-introduction">{homepage.introduction}</p>
          <p className="hp-status">{homepage.status}</p>
          <div className="hp-actions">
            <button className="hp-button hp-button--primary" onClick={exploreWork}>Explore my work <span aria-hidden="true">↓</span></button>
            <a className="hp-button" href={site.resumeUrl} download={site.resumeFilename}>Download résumé <span aria-hidden="true">↓</span></a>
          </div>
          <Link className="hp-link" to="/overview">Recruiter overview <span aria-hidden="true">↗</span></Link>
          <nav className="hp-hero-socials" aria-label="Find me online">
            <a href="https://www.linkedin.com/in/jayavarshan-rd/" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 8.8H2.1V22h3.1V8.8ZM3.65 2A1.8 1.8 0 1 0 3.7 5.6a1.8 1.8 0 0 0-.05-3.6ZM22 14.4c0-4-2.1-5.9-4.9-5.9a4.2 4.2 0 0 0-3.8 2.1V8.8h-3V22h3.1v-6.5c0-1.7.3-3.4 2.5-3.4s2.2 2 2.2 3.5V22H22v-7.6Z" /></svg>
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href="https://github.com/JAYAVARSHAN7" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.3-5.1-5.5 0-1.2.4-2.1 1.2-2.9-.1-.3-.5-1.4.1-2.9 0 0 1-.3 3.1 1.1a10.8 10.8 0 0 1 5.6 0C17 5.2 18 5.5 18 5.5c.6 1.5.2 2.6.1 2.9.8.8 1.2 1.7 1.2 2.9 0 4.2-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3.1c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" /></svg>
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href={`mailto:${content.socials.emailRow.handle}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3z" /><path d="m3.5 6 8.5 7 8.5-7" /></svg>
              Email <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
        <figure className="hp-portrait">
          <img src={import.meta.env.BASE_URL + 'journey/' + about.portrait + '.webp'} alt={site.name + ' at the Zoho campus'} width={width} height={height} fetchpriority="high" decoding="async" />
          <figcaption>At Zoho · Building automation with teams</figcaption>
        </figure>
      </section>
      <section className="hp-proof" aria-labelledby="hp-proof-title">
        <h2 id="hp-proof-title" className="hp-eyebrow">Experience & recognition</h2>
        <div className="hp-proof-grid">
          {[...home.affiliations].sort((a, b) => ['zoho.svg', 'iit-delhi.svg', 'iit-bombay-emblem.png', 'tedx-chennai.png'].indexOf(a.logo) - ['zoho.svg', 'iit-delhi.svg', 'iit-bombay-emblem.png', 'tedx-chennai.png'].indexOf(b.logo)).map(item => (
            <Link key={item.name} to={item.to} className="hp-affiliation">
              <span className="hp-logo"><img src={import.meta.env.BASE_URL + 'affiliations/' + item.logo} alt="" width="100" height="44" decoding="async" /></span>
              <strong>{item.name === 'TEDxChennai Institute of Technology' ? 'TEDx CIT' : item.name}</strong>
              <span>{item.context} · {item.detail}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="hp-section" id="work" tabIndex={-1} aria-labelledby="selected-work">
        <div className="hp-section-heading"><div><p className="hp-eyebrow">01 / Selected work</p><h2 id="selected-work">Built around real problems.</h2></div><Link className="hp-link" to="/skills-projects">All projects ↗</Link></div>
        {featured && <article className="hp-featured">
          <div className="hp-featured-copy">
            <p className="hp-eyebrow">Zoho · AI automation internship</p>
            <h3>{featured.name}</h3>
            <p>{homepage.problem}</p>
            <p><strong>My contribution.</strong> {homepage.contribution}</p>
            <dl className="hp-evidence">{homepage.evidence.map(item => <div key={item.label}><dt>{item.value}</dt><dd>{item.label}</dd></div>)}</dl>
            <Link className="hp-button hp-button--primary" to={'/skills-projects?focus=' + featured.id}>Explore the case study ↗</Link>
          </div>
          <div className="hp-workflow"><ProjectPreview /><p>A brief → reusable sections → browser validation → review-ready page.</p></div>
        </article>}
        <div className="hp-project-grid">{supporting.map(project => { const media = projectMedia(project); return <article className="hp-project" key={project.id}>
          <figure className={project.slug === 'nesavu' ? '' : `hp-project-photo${project.slug === 'emiq' ? ' hp-project-photo--emiq' : ''}`}><img src={import.meta.env.BASE_URL + media.src} alt={media.alt} width={media.width} height={media.height} loading="lazy" decoding="async" /><figcaption>{media.caption}</figcaption></figure>
          <div className="hp-project-copy"><p className="hp-eyebrow">{media.eyebrow}</p><h3>{project.name}</h3><p>{project.problem}</p><p>{media.detail || project.role}</p><Link className="hp-link" to={'/skills-projects?focus=' + project.id}>Read the case study ↗</Link></div>
        </article>; })}</div>
      </section>
      <HomeHighlights />
    </div>
  );
}
