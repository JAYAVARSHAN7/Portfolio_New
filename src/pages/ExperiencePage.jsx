import { content } from '../data/content.js';
import './Pages.css';

export default function ExperiencePage() {
  return (
    <section className="page-container">
      <header className="page-header">
        <span className="page-kicker">{content.experience.kicker}</span>
        <h1 className="page-title">{content.experience.title}</h1>
        <p className="page-subtitle">{content.experience.subtitle}</p>
      </header>
      <section className="experience-section" aria-labelledby="work-heading">
        <h2 className="section-heading" id="work-heading">{content.experience.workHeading}</h2>
        <ol className="timeline">
          {content.experience.entries.map((entry) => (
            <li className="timeline__item" key={entry.id} id={entry.id} tabIndex={-1}>
              <div className="timeline__marker" aria-hidden="true" />
              <div className="timeline__heading">
                <div>
                  <h3>{entry.role}</h3>
                  <p className="timeline__company">{entry.company}</p>
                </div>
                <p className="timeline__date">{entry.dates}</p>
              </div>
              <p className="timeline__location">{entry.location}</p>
              <ul className="detail-list">
                {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>
      <section className="education-section" aria-labelledby="education-heading">
        <h2 className="section-heading" id="education-heading">{content.experience.educationHeading}</h2>
        <div className="education-grid">
          {content.experience.education.map((item) => (
            <article className="education-card" key={item.id}>
              <span className="education-card__date">{item.dates}</span>
              <h3>{item.institution}</h3>
              <p>{item.degree}</p>
              <p className="timeline__location">{item.location}</p>
              <ul className="detail-list">
                {item.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="experience-section" aria-labelledby="achievements-heading">
        <h2 className="section-heading" id="achievements-heading">{content.experience.achievementsHeading}</h2>
        <ul className="detail-list">
          {content.experience.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
        </ul>
      </section>
      <section className="experience-section" aria-labelledby="community-heading">
        <h2 className="section-heading" id="community-heading">{content.experience.communityHeading}</h2>
        <ul className="detail-list">
          {content.experience.community.map((item) => (
            <li key={item.title}><strong>{item.title}:</strong> {item.description}</li>
          ))}
        </ul>
      </section>
    </section>
  );
}
