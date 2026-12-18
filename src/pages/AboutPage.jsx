import { Link } from 'react-router-dom';
import { content } from '../data/content.js';

export default function AboutPage() {
  return (
    <section className="page-container narrative-page">
      <header className="page-header">
        <span className="page-kicker">{content.about.kicker}</span>
        <h1 className="page-title">{content.about.title}</h1>
        <p className="page-subtitle">{content.about.introduction}</p>
      </header>
      <div className="narrative-grid">
        <div className="narrative-statement">{content.about.perspective}</div>
        <div>
          <section className="narrative-block">
            <h2>{content.about.educationHeading}</h2>
            {content.experience.education.map((item) => (
              <div key={item.id}>
                <h3>{item.institution}</h3>
                <p>{item.degree}</p><p>{item.dates} · {item.location}</p>
              </div>
            ))}
          </section>
          <section className="narrative-block">
            <h2>{content.about.communityHeading}</h2>
            {content.experience.community.map((item) => (
              <div key={item.title}><h3>{item.title}</h3><p>{item.description}</p></div>
            ))}
          </section>
          <Link className="inline-link" to="/experiences">{content.nav.links[2].label} ↗</Link>
        </div>
      </div>
    </section>
  );
}
