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
        <div className="hp-project-grid">{supporting.map(project => <article className="hp-project" key={project.id}>
          {project.slug === 'nesavu' ? <figure><img src={import.meta.env.BASE_URL + 'journey/iit-delhi-nesavu-team-wide.webp'} alt="Nesavu team with medals outside IIT Delhi" width="1600" height="900" loading="lazy" decoding="async" /><figcaption>Nesavu team · IIT Delhi</figcaption></figure> : <figure className="hp-project-photo"><img src={import.meta.env.BASE_URL + 'journey/emiq-team-photo.png'} alt="EMIQ team holding the Ecotronics second runner-up award" width="1350" height="1800" loading="lazy" decoding="async" /><figcaption>EMIQ team · Ecotronics second runner-up</figcaption></figure>}
          <div className="hp-project-copy"><p className="hp-eyebrow">{project.slug === 'nesavu' ? 'Team project · Handloom planning' : 'Product project · Environmental data'}</p><h3>{project.name}</h3><p>{project.problem}</p><p>{project.slug === 'nesavu' ? 'Our team explored seasonal demand and buyer reliability to support production planning.' : project.role}</p><Link className="hp-link" to={'/skills-projects?focus=' + project.id}>Read the case study ↗</Link></div>
        </article>)}</div>
      </section>
      <HomeHighlights />
    </div>
  );
}
