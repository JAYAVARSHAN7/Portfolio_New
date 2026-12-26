import { Link } from 'react-router-dom';
import { content, experienceShowcase } from '../data/content.js';
import { journeyImageSizes } from '../data/journeyImageSizes.js';
import HomeHighlights from '../components/HomeHighlights.jsx';
import ProjectPreview from '../components/ProjectPreview.jsx';
import './Pages.css';

export default function HomePage() {
  const { home, site, projects, about } = content;
  const featured = projects.items.find(({ id }) => id === home.featuredProjectId);
  const supporting = projects.items.filter(({ id }) => id !== home.featuredProjectId);
  const [portraitWidth, portraitHeight] = journeyImageSizes[about.portrait];

  return (
    <div className="home-page">
      <section className="intro-hero" aria-labelledby="home-title">
        <div className="intro-hero__copy">
          <p className="intro-name">{site.name}</p>
          <h1 id="home-title">{home.mission}</h1>
          <p className="hero-subheading">{home.headlineLine}</p>
          <p className="intro-hero__description">{home.introduction}</p>
          <div className="intro-hero__actions">
            <Link className="pill-button pill-button--dark" to={home.primaryCta.to}>{home.primaryCta.label}</Link>
            <a className="pill-button pill-button--light" href={site.resumeUrl} download={site.resumeFilename}>
              Download résumé <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="intro-meta">
            <p className="availability-pill"><span aria-hidden="true" />{home.availability}</p>
            <Link to="/overview">Recruiter overview →</Link>
          </div>
        </div>
        <figure className="home-portrait">
          <img src={`${import.meta.env.BASE_URL}journey/${about.portrait}.webp`}
            alt={`Portrait of ${site.name}`} width={portraitWidth} height={portraitHeight} decoding="async" />
          <figcaption>{experienceShowcase.status}</figcaption>
        </figure>
      </section>

      <section className="home-work" aria-labelledby="selected-work" id="work">
        <div className="home-work__heading">
          <h2 id="selected-work">{home.workHeading}</h2>
          <Link className="inline-link" to="/skills-projects">{home.workLink} <span aria-hidden="true">↗</span></Link>
        </div>
        {featured && (
          <article className="home-featured-work">
            <ProjectPreview />
            <div className="home-featured-work__copy">
              <h3>{featured.name}</h3>
              <p>{home.featuredResult}</p>
              <Link className="pill-button pill-button--light" to={`/skills-projects?focus=${featured.id}`}>
                {home.caseStudyLabel} <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        )}
        <div className="home-work-list" aria-label="More selected projects">
          {supporting.map((project) => (
            <Link key={project.id} to={`/skills-projects?focus=${project.id}`}>
              <strong>{project.name}</strong><span>{project.tags[0]}</span><span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
      <HomeHighlights />
    </div>
  );
}
