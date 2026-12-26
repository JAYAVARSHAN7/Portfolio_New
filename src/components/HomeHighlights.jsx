import { Link } from 'react-router-dom';
import { content } from '../data/content.js';
import ToolMark from './ToolMark.jsx';

export default function HomeHighlights() {
  return (
    <>
      <section className="home-affiliations" aria-labelledby="affiliations-heading">
        <h2 id="affiliations-heading">{content.home.affiliationsHeading}</h2>
        <div className="home-affiliations__grid">
          {content.home.affiliations.map((item) => (
            <Link className="affiliation" key={item.name} to={item.to}>
              <span className="affiliation__mark">
                <img src={`${import.meta.env.BASE_URL}affiliations/${item.logo}`} alt="" loading="lazy" decoding="async" />
              </span>
              <span className="affiliation__copy">
                <span className="affiliation__name">{item.name}</span>
                <span className="affiliation__detail">{item.detail}</span>
                <span className="affiliation__context">{item.context}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="stack-section" aria-labelledby="stack-heading">
        <h2 id="stack-heading">{content.home.stackHeading}</h2>
        <ul className="home-tools">
          {content.home.stack.map((tool) => (
            <li key={tool.name} style={{ '--brand-color': tool.color }}>
              <span className="stack-mark"><ToolMark name={tool.name} /></span>{tool.name}
            </li>
          ))}
        </ul>
      </section>
      <section className="now-section" aria-labelledby="now-heading">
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
