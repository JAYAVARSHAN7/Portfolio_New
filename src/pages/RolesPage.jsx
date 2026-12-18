import { content } from '../data/content.js';
import './Pages.css';

export default function RolesPage({ embedded = false }) {
  return (
    <section className={embedded ? 'embedded-section' : 'page-container'}>
      {embedded ? <h2 className="section-heading">Areas of practice</h2> : <header className="page-header">
        <span className="page-kicker">{content.roles.kicker}</span>
        <h1 className="page-title">{content.roles.title}</h1>
        <p className="page-subtitle">{content.roles.subtitle}</p>
      </header>}
      <div className="role-grid">
        {content.roles.capabilities.map((capability, index) => (
          <article className="role-card" key={capability.id}>
            <span className="role-card__index">0{index + 1}</span>
            <h2>{capability.role}</h2>
            <p className="role-card__summary">{capability.summary}</p>
            <div className="role-card__section">
              <h3>{content.roles.labels.owns}</h3>
              <p>{capability.owns}</p>
            </div>
            <div className="role-card__section">
              <h3>{content.roles.labels.responsibilities}</h3>
              <ul className="detail-list">
                {capability.responsibilities.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="role-card__section">
              <h3>{content.roles.labels.tools}</h3>
              <ul className="tech-list">
                {capability.tools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            </div>
            <div className="role-card__impact">
              <h3>{content.roles.labels.impact}</h3>
              <p>{capability.impact}</p>
            </div>
          </article>
        ))}
      </div>
      <section className="skills-section" aria-labelledby="skills-heading">
        <h2 className="section-heading" id="skills-heading">{content.roles.skillsHeading}</h2>
        <div className="skills-grid">
          {content.roles.skillGroups.map((group) => (
            <div className="skill-group" key={group.area}>
              <h3>{group.area}</h3>
              <ul className="tech-list">
                {group.items.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}
