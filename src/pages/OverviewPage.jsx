import { Link } from 'react-router-dom';
import { content, experienceShowcase } from '../data/content.js';

export default function OverviewPage() {
  const { site, home, projects, experience, socials } = content;
  const education = experience.education[0];
  return <article className="overview page-container">
    <header>
      <p className="page-kicker">{home.headlineLine}</p>
      <h1 className="page-title">{site.name}</h1>
      <p>{education.degree} · {education.institution} · {education.dates}</p>
      <p>{education.location} · {home.availability}</p>
      <div className="overview-links">
        <a href={'mailto:' + site.email}>{site.email}</a>
        {socials.profiles.filter(p => ['LinkedIn', 'GitHub'].includes(p.platform)).map(p =>
          <a key={p.platform} href={p.href}>{p.platform} ↗</a>)}
      </div>
      <div className="overview-actions">
        <a className="pill-button pill-button--dark" href={site.resumeUrl} download={site.resumeFilename}>Download résumé ↓</a>
        <button className="pill-button pill-button--light" type="button" onClick={() => window.print()}>Print overview</button>
      </div>
    </header>
    <h2>Experience</h2>
    {experienceShowcase.work.map(item =>
      <Link key={item.id} to={'/experiences?focus=' + item.id}><strong>{item.role} · {item.company}</strong><span>{item.dates}</span></Link>)}
    <h2>Selected work</h2>
    {projects.items.map(item =>
      <Link key={item.id} to={'/skills-projects?focus=' + item.id}><strong>{item.name}</strong>
        <span>{item.slug === 'flow-ops' ? item.outcome : item.recognition}</span></Link>)}
    <h2>Leadership</h2>
    {experienceShowcase.leadership.map(item =>
      <Link key={item.id} to={'/experiences?focus=' + item.id}><strong>{item.company}</strong><span>{item.roles[0].role}</span></Link>)}
  </article>;
}
