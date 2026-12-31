import { Link } from 'react-router-dom';
import { content, experienceShowcase as story } from '../data/content.js';
import { journeyImageSizes } from '../data/journeyImageSizes.js';
import './ExperiencePage.css';

const linkedin = content.socials.profiles.find((profile) => profile.platform === 'LinkedIn')?.href;
const zohoData = story.work.find((item) => item.id === 'zoho-data-science-intern');
const zohoAutomation = story.work.find((item) => item.id === 'zoho-summer-intern');
const iitDelhi = story.work.find((item) => item.id === 'iit-delhi-project-intern');
const tedx = story.leadership.find((item) => item.id === 'tedx-community');
const impact = story.leadership.find((item) => item.id === 'impact-community');

const photoOrder = {
  'zoho-summer-intern': ['zoho-desk', 'zoho-final-day', 'zoho-portrait', 'zoho-final-day-wide', 'zoho-final-day-id'],
};

function orderPhotos(entry) {
  const priority = photoOrder[entry.id];
  if (!priority) return entry.photos ?? [];
  return [...(entry.photos ?? [])].sort((a, b) => priority.indexOf(a.id) - priority.indexOf(b.id));
}

const timeline = [
  {
    ...zohoData,
    impact: '[MISSING] Role-specific impact summary not supplied.',
    achievements: [],
    extra: 'The source notes: “I moved into data science at Zoho after my summer internship in AI automation.”',
  },
  {
    id: 'tedx-community',
    role: tedx.roles[0].role,
    company: tedx.company,
    dates: tedx.roles[0].dates,
    location: '[MISSING] Location not supplied.',
    impact: tedx.summary,
    achievements: tedx.highlights,
    skills: tedx.skills,
    photos: tedx.photos,
  },
  {
    id: 'impact-community',
    role: impact.roles[0].role,
    company: impact.company,
    dates: impact.roles[0].dates,
    location: '[MISSING] Location not supplied.',
    impact: impact.summary,
    achievements: [],
    skills: impact.skills,
    photos: impact.photos,
    extra: '[MISSING] Role-specific achievements were not supplied for this position.',
  },
  {
    ...zohoAutomation,
    impact: zohoAutomation.summary,
    achievements: zohoAutomation.highlights.slice(0, 3),
    extraHighlights: zohoAutomation.highlights.slice(3),
  },
  {
    id: 'tedx-speaker-relations-manager',
    role: tedx.roles[1].role,
    company: tedx.company,
    dates: tedx.roles[1].dates,
    location: '[MISSING] Location not supplied.',
    impact: '[MISSING] Role-specific impact summary not supplied.',
    achievements: [],
    skills: [],
    extra: '[MISSING] Role-specific achievements and skills were not supplied.',
  },
  {
    id: 'impact-podcaster',
    role: impact.roles[1].role,
    company: impact.company,
    dates: impact.roles[1].dates,
    location: '[MISSING] Location not supplied.',
    impact: impact.highlights[0],
    achievements: [],
    skills: ['Podcasting'],
    extra: '[MISSING] Additional role-specific details were not supplied.',
  },
  {
    ...iitDelhi,
    impact: iitDelhi.summary,
    achievements: iitDelhi.highlights,
  },
];

function PhotoGallery({ photos, label }) {
  if (!photos?.length) return null;
  return (
    <div className="xp-gallery" role="group" aria-label={label}>
      {photos.map(({ id, file, caption }) => {
        const [width, height] = journeyImageSizes[id] ?? [1200, 800];
        return (
          <figure key={id}>
            <img
              src={`${import.meta.env.BASE_URL}journey/${file || `${id}.webp`}`}
              width={width}
              height={height}
              alt={caption}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{caption}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}

function RoleEntry({ entry, index }) {
  const photos = orderPhotos(entry);
  const [featuredPhoto, ...morePhotos] = photos;
  const extraHighlights = entry.extraHighlights ?? [];
  const hasDetails = Boolean(entry.extra || extraHighlights.length || morePhotos.length || featuredPhoto);

  return (
    <li className="xp-entry">
      <span className="xp-entry__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <p className="xp-entry__date">{entry.dates}</p>
      <article className={`xp-entry__content${featuredPhoto ? ' has-photo' : ''}`} id={entry.id} tabIndex={-1} aria-labelledby={`${entry.id}-title`}>
        <div className="xp-entry__heading">
          <div>
            <p className="xp-company">{entry.company}{entry.location && !entry.location.startsWith('[MISSING]') ? ` · ${entry.location}` : ''}</p>
            <h3 id={`${entry.id}-title`}>{entry.role}</h3>
          </div>
          {entry.location?.startsWith('[MISSING]') && <span className="xp-missing xp-entry__location">{entry.location}</span>}
        </div>
        <p className={`xp-entry__impact${entry.impact?.startsWith('[MISSING]') ? ' is-missing' : ''}`}>{entry.impact}</p>

        <div className="xp-entry__body">
          {entry.achievements?.length ? (
            <div className="xp-achievements">
              <p className="xp-label">Selected achievements</p>
              <ul>{entry.achievements.slice(0, 3).map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
            </div>
          ) : (
            <p className="xp-missing xp-entry__missing">[MISSING] Role-specific achievements not supplied.</p>
          )}
          <div className="xp-entry__skills">
            <p className="xp-label">Skills</p>
            {entry.skills?.length ? (
              <ul className="xp-tags" aria-label={`${entry.role} skills`}>
                {entry.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            ) : <p className="xp-missing">[MISSING] Role-specific skills not supplied.</p>}
          </div>
        </div>

        {featuredPhoto && (
          <figure className="xp-entry__photo">
            <img
              src={`${import.meta.env.BASE_URL}journey/${featuredPhoto.file || `${featuredPhoto.id}.webp`}`}
              width={journeyImageSizes[featuredPhoto.id]?.[0] ?? 1200}
              height={journeyImageSizes[featuredPhoto.id]?.[1] ?? 800}
              alt={featuredPhoto.caption}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{featuredPhoto.caption}</figcaption>
          </figure>
        )}

        {hasDetails && (
          <details className="xp-entry__details">
            <summary><span>More about this role</span><span className="xp-entry__toggle" aria-hidden="true">+</span></summary>
            <div className="xp-entry__detail-content">
              {entry.extra && <p className={entry.extra.startsWith('[MISSING]') ? 'xp-missing' : ''}>{entry.extra}</p>}
              {extraHighlights.length > 0 && (
                <div>
                  <p className="xp-label">Additional achievement</p>
                  <ul>{extraHighlights.map((line) => <li key={line}>{line}</li>)}</ul>
                </div>
              )}
              {morePhotos.length > 0 && <PhotoGallery photos={morePhotos} label={`${entry.company} additional photos`} />}
              {!entry.extra && !extraHighlights.length && !morePhotos.length && featuredPhoto && <p>Photos from this experience.</p>}
            </div>
          </details>
        )}
      </article>
    </li>
  );
}

export default function ExperiencePage() {
  return (
    <article className="xp-page">
      <header className="xp-hero">
        <div className="xp-hero__inner">
          <div className="xp-hero__copy">
            <p className="xp-kicker">Experience / Work &amp; leadership</p>
            <h1>Experience, in practice.</h1>
            <p className="xp-hero__intro">Data science, AI automation and environmental data work, alongside community leadership.</p>
            <div className="xp-actions">
              <Link to="/skills-projects" className="xp-button xp-button--primary">Explore selected work <span aria-hidden="true">↗</span></Link>
              {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer" className="xp-button">Connect on LinkedIn <span aria-hidden="true">↗</span></a>}
            </div>
          </div>
          <aside className="xp-snapshot" aria-labelledby="xp-snapshot-title">
            <p className="xp-label">At a glance</p>
            <h2 id="xp-snapshot-title">Current focus</h2>
            <p className="xp-snapshot__role">{story.status}</p>
            <dl>
              <div><dt>Focus</dt><dd>Data science · AI automation · environmental data</dd></div>
              <div><dt>Experience duration</dt><dd className="xp-missing">[MISSING] Total professional duration</dd></div>
              <div><dt>Community leadership</dt><dd>2+ years · IMPACT CIT</dd></div>
            </dl>
            <div className="xp-snapshot__skills">
              <p className="xp-label">Core skills</p>
              <ul className="xp-tags" aria-label="Core skills">
                {['Python', 'SQL', 'JavaScript', 'REST APIs', 'AI Agents', 'MCP Browser Automation'].map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          </aside>
        </div>
      </header>

      <div className="xp-main">
        <section className="xp-proof" aria-label="Experience highlights">
          {story.metrics.map((metric) => (
            <div className="xp-proof__item" key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
              <small>{metric.context}</small>
            </div>
          ))}
        </section>

        <section className="xp-section" id="xp-work" aria-labelledby="xp-work-title">
          <div className="xp-section__heading">
            <p className="xp-kicker">01 / Experience</p>
            <h2 id="xp-work-title">A timeline of the work.</h2>
            <p>Current roles first, followed by the work and teams that shaped the path here.</p>
          </div>
          <ol className="xp-timeline">
            {timeline.map((entry, index) => <RoleEntry key={entry.id} entry={entry} index={index} />)}
          </ol>
        </section>

        <section className="xp-support" aria-label="Education and recognition">
          <section className="xp-support__education" id="xp-education" aria-labelledby="xp-education-title">
            <p className="xp-kicker">02 / Foundation</p>
            <h2 id="xp-education-title">Education</h2>
            {content.experience.education.map((item) => (
              <article className="xp-education" key={item.id}>
                <p className="xp-education__meta">{item.institution} · {item.dates} · {item.location}</p>
                <h3>{item.degree}</h3>
                <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              </article>
            ))}
          </section>
          <section className="xp-support__recognition" id="xp-recognition" aria-labelledby="xp-recognition-title">
            <p className="xp-kicker">03 / Recognition</p>
            <h2 id="xp-recognition-title">Awards &amp; recognitions</h2>
            <ul className="xp-recognition-list">{content.experience.achievements.map((award) => <li key={award}>{award}</li>)}</ul>
            <PhotoGallery photos={content.experience.recognitionPhotos} label="Award and project photos" />
          </section>
        </section>

        <section className="xp-contact" id="xp-contact" aria-labelledby="xp-contact-title">
          <div>
            <p className="xp-kicker">04 / Next</p>
            <h2 id="xp-contact-title">Open to software engineering and product-building opportunities.</h2>
          </div>
          <div className="xp-actions">
            {linkedin && <a className="xp-button xp-button--primary" href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>}
            <a className="xp-button" href={`mailto:${content.site.email}`}>Email <span aria-hidden="true">↗</span></a>
            <a className="xp-button" href={content.site.resumeUrl} download>Résumé <span aria-hidden="true">↓</span></a>
          </div>
        </section>
      </div>
    </article>
  );
}
