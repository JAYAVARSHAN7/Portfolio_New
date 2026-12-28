import { Link } from 'react-router-dom';
import { content } from '../data/content.js';

export function Affiliations() {
  return (
    <section className="proof" aria-labelledby="affiliations-heading">
      <h2 id="affiliations-heading">{content.home.affiliationsHeading}</h2>
      <div className="proof-grid">
        {content.home.affiliations.map((item) => (
          <Link className="proof-link" key={item.name} to={item.to}>
            <span className="proof-mark">
              <img src={`${import.meta.env.BASE_URL}affiliations/${item.logo}`} alt="" width="128" height="52" decoding="async" />
            </span>
            <span className="proof-copy">
              <span className="proof-name">{item.name}</span>
              <span className="proof-detail">{item.detail}</span>
              <span className="proof-context">{item.context}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function HomeHighlights() {
  const { conversations, capabilities, learning } = content.home;
  return (
    <>
      <section>
        <h2>Capabilities</h2>
        <div className="skills-grid">
          {capabilities.map(({ title, tools }) => (
            <div key={title}><h3>{title}</h3><p>{tools}</p></div>
          ))}
        </div>
        <p><strong>Currently learning</strong> · {learning}</p>
      </section>
      <section className="story" aria-labelledby="conversations-heading">
        <img src={import.meta.env.BASE_URL + 'journey/' + conversations.photo + '.webp'}
          width="1536" height="852" loading="lazy" decoding="async" alt="Interview at the IMPACT podcast microphones" />
        <div>
          <h2 id="conversations-heading">{conversations.title}</h2>
          <p>{conversations.intro}</p>
          <Link to="/experiences?focus=impact-community">Leadership experience →</Link>
        </div>
      </section>
      <section className="current" aria-labelledby="now-heading">
        <h2 id="now-heading">{content.home.nowHeading}</h2>
        <dl>
          {content.home.now.map((item) => (
            <div key={item.label}><dt>{item.label}</dt><dd>{item.text}</dd></div>
          ))}
        </dl>
      </section>
    </>
  );
}
