import { Link } from 'react-router-dom';
import { content, experienceShowcase } from '../data/content.js';
import { journeyImageSizes } from '../data/journeyImageSizes.js';
import HomeHighlights, { Affiliations } from '../components/HomeHighlights.jsx';
import ProjectPreview from '../components/ProjectPreview.jsx';
import './Pages.css';
import './HomePage.css';

function Walkthrough() {
  const { sample, flowPreview } = content.home;
  return (
    <details>
      <summary>Try a sample brief · Simulation</summary>
      <p>{sample.brief}</p>
      {flowPreview.stages.map((stage, index) => (
        <details key={stage}>
          <summary>{index + 1}. {stage}</summary>
          <p>{sample.results[index]}</p>
        </details>
      ))}
    </details>
  );
}

function ProjectArt({ slug }) {
  const loom = slug === 'nesavu';
  return (
    <div className={loom ? 'weave' : 'signal'}>
      <svg viewBox="0 0 480 110" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          loom
            ? <path key={i} d={`M${i*36-100} 0l110 110m0 -110l-110 110`} />
            : <path key={i} d={`M0 55 Q90 ${i*8} 155 55 T245 55 L275 ${i*2} L300 100 L326 38 Q350 ${i*5} 480 55`} />
        ))}
      </svg>
      <span>{loom ? 'Weave' : 'Sensor signal'} · Illustration</span>
    </div>
  );
}

export default function HomePage() {
  const { home, site, projects, about } = content;
  const featured = projects.items.find(({ id }) => id === home.featuredProjectId);
  const supporting = projects.items.filter(({ id }) => id !== home.featuredProjectId);
  const [portraitWidth, portraitHeight] = journeyImageSizes[about.portrait];

  return (
    <div className="homepage">
      <section className="opening" aria-labelledby="home-title">
        <div>
          <p className="byline">{home.eyebrow}</p>
          <h1 id="home-title">{home.mission}</h1>
          <p>{home.heroCopy}</p>
          <p className="status">{experienceShowcase.status} · {home.internship}</p>
          <div className="actions">
            <button onClick={() => {
              const work = document.getElementById('work');
              work.focus({ preventScroll: true });
              work.scrollIntoView();
            }}>{home.primaryCta.label} ↓</button>
            <a href={site.resumeUrl} download={site.resumeFilename}>Download résumé ↓</a>
            <Link to="/overview">Recruiter overview →</Link>
          </div>
        </div>
        <figure>
          <img src={`${import.meta.env.BASE_URL}journey/${about.portrait}.webp`}
            alt={`Portrait of ${site.name}`} width={portraitWidth} height={portraitHeight} decoding="async" fetchPriority="high" />
          <figcaption>At Zoho · AI automation internship</figcaption>
        </figure>
      </section>

      <Affiliations />
      <section aria-labelledby="selected-work" id="work" tabIndex={-1}>
        <div className="work-title">
          <h2 id="selected-work">{home.workHeading}</h2>
          <Link to="/skills-projects">{home.workLink} ↗</Link>
        </div>
        {featured && (
          <article className="lead">
            <div>
              <h3>{featured.name}</h3>
              <p>{featured.problem}</p>
              <p>{home.featuredResult}</p>
              <strong>{featured.outcome}</strong>
              <Link to={`/skills-projects?focus=${featured.id}`}>{home.caseStudyLabel} →</Link>
            </div>
            <div><ProjectPreview /><Walkthrough /></div>
          </article>
        )}
        <div className="support">
          {supporting.map(({ name, slug, id }) => (
            <article key={id}>
              <ProjectArt slug={slug} />
              <h3>{name}</h3>
              <p>{home.summaries[slug]}</p>
              <Link to={`/skills-projects?focus=${id}`}>{home.caseStudyLabel} · {name.split(' ')[0]} →</Link>
            </article>
          ))}
        </div>
      </section>
      <HomeHighlights />
    </div>
  );
}
