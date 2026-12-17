import { content } from '../data/content.js';
import './Pages.css';

export default function HomePage() {
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="home-hero__copy">
        <p className="page-kicker">{content.home.eyebrow}</p>
        <h1 id="home-title" className="home-hero__title">
          {content.home.heroLines.map((line, index) => (
            <span
              className={index === 0 ? 'home-hero__line is-outline' : 'home-hero__line'}
              key={line}
            >
              {line}
            </span>
          ))}
        </h1>
        <p className="home-hero__tagline">{content.site.tagline}</p>
        <div className="home-hero__actions">
          <a className="button button--primary" href={`#${content.home.primaryCta.to}`}>
            {content.home.primaryCta.label}
            <span aria-hidden="true">↗</span>
          </a>
          {content.site.resumeFilename.includes('[') ? (
            <span className="button button--quiet is-disabled" aria-disabled="true">
              {content.home.secondaryCta.label}
              <span aria-hidden="true">↓</span>
            </span>
          ) : (
            <a className="button button--quiet" href={content.home.secondaryCta.href} download>
              {content.home.secondaryCta.label}
              <span aria-hidden="true">↓</span>
            </a>
          )}
        </div>
      </div>

      <div className="home-hero__portrait">
        <img
          src={content.home.portrait.src}
          alt={content.home.portrait.alt}
          onError={(event) => {
            event.currentTarget.hidden = true;
          }}
        />
        <span className="home-hero__initials" aria-hidden="true">
          {content.home.portrait.fallbackInitials}
        </span>
        <span className="home-hero__portrait-note">{content.home.portrait.fallbackCaption}</span>
      </div>

      <div className="home-hero__bottom">
        <div className="home-hero__values">
          {content.home.valueStatements.map((statement) => (
            <article className="home-hero__value" key={statement.label}>
              <span className="home-hero__value-label">{statement.label}</span>
              <p>{statement.text}</p>
            </article>
          ))}
        </div>
        <span className="home-hero__signature">{content.site.wordmark}</span>
      </div>
    </section>
  );
}
