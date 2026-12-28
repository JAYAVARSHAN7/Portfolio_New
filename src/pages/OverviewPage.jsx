import { Link } from 'react-router-dom';
import { content, experienceShowcase } from '../data/content.js';
import ProjectPreview from '../components/ProjectPreview.jsx';
import './OverviewPage.css';

export default function OverviewPage() {
  const { site, home, projects, experience, socials } = content;
  const education = experience.education[0];
  const featured = projects.items.find(item => item.slug === 'flow-ops');
  return <article className="recruiter-page">
    <header className="recruiter-hero">
      <div>
        <p className="recruiter-eyebrow">Recruiter overview / Product engineering</p>
        <h1>{site.name}</h1>
        <p className="recruiter-lead">Products with purpose.<br />Less repetitive work.</p>
        <p className="recruiter-intro">{home.introduction}</p>
        <div className="recruiter-actions">
          <a className="pill-button pill-button--dark" href={site.resumeUrl} download={site.resumeFilename}>Download Resume ↓</a>
          <a className="pill-button pill-button--light" href={'mailto:' + site.email}>Let’s talk ↗</a>
        </div>
      </div>
      <aside className="recruiter-profile">
        <p className="recruiter-eyebrow">At a glance</p>
        <h2>{experienceShowcase.status}</h2>
        <p>{education.degree}</p>
        <p>{education.institution}<br />{education.dates} · {education.location}</p>
        <p className="recruiter-availability">{home.availability}</p>
        <div className="recruiter-socials">{socials.profiles.filter(p => ['LinkedIn', 'GitHub'].includes(p.platform)).map(p => <a key={p.platform} href={p.href}>{p.platform} ↗</a>)}</div>
      </aside>
    </header>
    <section className="recruiter-metrics" aria-label="Work in numbers">
      {experienceShowcase.metrics.map(metric => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span><small>{metric.context}</small></div>)}
    </section>
    <section className="recruiter-section">
      <p className="recruiter-eyebrow">Selected work / Zoho</p>
      <h2>From a brief to a page. Built for a team.</h2>
      <div className="recruiter-feature">
        <ProjectPreview />
        <div><h3>{featured.name}</h3><p>{featured.problem}</p><p>{featured.role}</p><p className="recruiter-result">{featured.outcome}</p><Link className="pill-button pill-button--dark" to={'/skills-projects?focus=' + featured.id}>Explore the case study ↗</Link></div>
      </div>
      <div className="recruiter-grid">{projects.items.filter(item => item.id !== featured.id).map(item => <Link className="recruiter-card" key={item.id} to={'/skills-projects?focus=' + item.id}><p className="recruiter-eyebrow">{item.tags[0]}</p><h3>{item.name} ↗</h3><p>{item.problem}</p><p className="recruiter-result">{item.recognition}</p></Link>)}</div>
    </section>
    <section className="recruiter-section"><p className="recruiter-eyebrow">Experience</p><h2>Building alongside teams.</h2>
      <div className="recruiter-roles">{experienceShowcase.work.map(item => <Link className="recruiter-role" key={item.id} to={'/experiences?focus=' + item.id}><span>{item.dates}</span><div><h3>{item.role} · {item.company} ↗</h3><p>{item.summary}</p></div></Link>)}</div>
    </section>
    <section className="recruiter-section"><p className="recruiter-eyebrow">Beyond the code</p><h2>Technical depth. People skills.</h2><div className="recruiter-grid">
      {experienceShowcase.leadership.map(item => <Link className="recruiter-card" key={item.id} to={'/experiences?focus=' + item.id}><h3>{item.company} ↗</h3><p className="recruiter-result">{item.roles[0].role}</p><p>{item.summary}</p></Link>)}
    </div></section>
    <footer className="recruiter-footer"><h2>Let’s build something useful.</h2><a href={'mailto:' + site.email}>{site.email} ↗</a><button type="button" onClick={() => window.print()}>Print overview</button></footer>
  </article>;
}
