import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { content, experienceShowcase as story } from '../data/content.js';
import { journeyImageSizes } from '../data/journeyImageSizes.js';
import './ExperiencePage.css';

const linkedin = content.socials.profiles.find((profile) => profile.platform === 'LinkedIn').href;

function goTo(id) {
  const target = document.getElementById(id);
  if (!target) return;
  target.focus({ preventScroll: true });
  target.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start',
  });
}

function PipelineGraphic() {
  return (
    <figure className="xp-system" aria-label="AI automation workflow from brief to review">
      <figcaption><span>Workflow architecture</span><span>FIG 01</span></figcaption>
      <svg viewBox="0 0 420 260" role="img" aria-label="Brief extraction, section matching, composition and review">
        <defs>
          <pattern id="xp-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--inverse-border)" strokeWidth=".7" />
          </pattern>
          <marker id="xp-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0 0 L6 3 L0 6" fill="var(--inverse-accent)" />
          </marker>
        </defs>
        <rect width="420" height="260" fill="url(#xp-grid)" />
        <g fill="none" stroke="var(--inverse-accent)" strokeWidth="1.5" markerEnd="url(#xp-arrow)">
          <path d="M183 75 H233" />
          <path d="M317 103 V154" />
          <path d="M237 184 H187" />
        </g>
        {[
          [20, 45, '01', 'Extract brief'], [237, 45, '02', 'Match sections'],
          [237, 155, '03', 'Compose page'], [20, 155, '04', 'Review'],
        ].map(([x, y, number, label]) => (
          <g key={number} transform={`translate(${x} ${y})`}>
            <rect className={`xp-node xp-node--${number}`} width="163" height="58" rx="7" fill="var(--inverse-surface)" stroke="var(--inverse-border)" />
            <text className={`xp-node-number xp-node-number--${number}`} x="12" y="20" fill="var(--inverse-accent)" fontSize="10" fontFamily="monospace">{number}</text>
            <text x="12" y="42" fill="var(--inverse-text)" fontSize="15" fontWeight="600">{label}</text>
          </g>
        ))}
      </svg>
      <p>Zoho Writer brief → review-ready page</p>
    </figure>
  );
}

function SkillTags({ skills, selected, onSelect }) {
  if (!skills.length) return null;
  return (
    <div className="xp-tags">
      {skills.map((skill) => (
        <button type="button" key={skill} aria-pressed={selected === skill} onClick={() => onSelect(skill)}>
          {skill}
        </button>
      ))}
    </div>
  );
}

function PhotoStrip({ photos }) {
  if (!photos?.length) return null;
  return <div className="xp-photos">
    {photos.map(({ id, file, caption }) => {
      const [width, height] = journeyImageSizes[id];
      return <figure key={id} style={{ flexGrow: width / height }}>
        <img src={import.meta.env.BASE_URL + 'journey/' + (file || `${id}.webp`)}
          width={width} height={height} alt={caption} loading="lazy" decoding="async" />
        <figcaption>{caption}</figcaption>
      </figure>;
    })}
  </div>;
}

export default function ExperiencePage() {
  const [selectedSkill, setSelectedSkill] = useState('');
  const [activeSection, setActiveSection] = useState('xp-work');
  const related = selectedSkill
    ? [...story.work.map((item) => ({ id: item.id, label: `${item.role} · ${item.company}`, skills: item.skills })),
      ...story.leadership.map((item) => ({ id: item.id, label: item.company, skills: item.skills }))]
      .filter((item) => item.skills.includes(selectedSkill))
    : [];

  useEffect(() => {
    const sections = ['xp-work', 'xp-leadership', 'xp-skills', 'xp-education', 'xp-recognition', 'xp-contact']
      .map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-18% 0px -68% 0px', threshold: 0 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function showSkill(skill) {
    setSelectedSkill(skill);
    goTo('xp-skills');
  }

  return (
    <article className="xp-page">
      <div className="xp-hero">
        <div className="xp-hero__inner">
          <div className="xp-hero__copy">
            <p className="xp-kicker"><span />{story.eyebrow}</p>
            <h1>{story.title}</h1>
            <p className="xp-positioning">{story.positioning}</p>
            <p className="xp-hero__intro">{story.intro}</p>
            <p className="xp-status"><span />{story.status}</p>
            <ul className="xp-proof" aria-label="Recruiter highlights">
              <li><strong>100+</strong><span>pages supported</span></li>
              <li><strong>630+</strong><span>templates indexed</span></li>
              <li><strong>10 ms</strong><span>EMIQ response target</span></li>
            </ul>
            <div className="xp-actions">
              <Link to="/skills-projects" className="xp-button xp-button--primary">View work ↗</Link>
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="xp-button">Connect on LinkedIn ↗</a>
            </div>
          </div>
          <PipelineGraphic />
        </div>
      </div>
      <div className="xp-body">
        <nav className="xp-nav" aria-label="Experience sections">
          {[['xp-work', 'Engineering'], ['xp-leadership', 'Leadership'], ['xp-skills', 'Skills'], ['xp-education', 'Education'], ['xp-recognition', 'Recognition'], ['xp-contact', 'Contact']]
            .map(([id, label]) => <button type="button" key={id} aria-current={activeSection === id ? 'location' : undefined} onClick={() => goTo(id)}>{label} <span aria-hidden="true">↓</span></button>)}
        </nav>
        <section className="xp-metrics" aria-label="Experience highlights">
          {story.metrics.map((metric) => (
            <div key={metric.label}>
              <strong>{metric.value}</strong><span>{metric.label}</span><small>{metric.context}</small>
            </div>
          ))}
        </section>

        <section className="xp-section" id="xp-work" tabIndex={-1}>
          <p className="xp-kicker"><span />01 / Technical work</p>
          <h2>Engineering experience</h2>
          <p className="xp-section__lede">The work I’ve shipped, the systems I’ve learned from, and the decisions I can explain.</p>
          <ol className="xp-timeline">
            {story.work.map((item, index) => (
              <li key={item.id} id={item.id} tabIndex={-1} className="xp-entry">
                <span className="xp-entry__index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div className="xp-entry__date"><span />{item.dates}</div>
                <div className="xp-entry__body">
                  <p className="xp-company">{item.company} · {item.location}</p>
                  <h3>{item.role}</h3>
                  <p className="xp-summary">{item.summary}</p>
                  {item.highlights.length > 0 && <ul>{item.highlights.map((line) => <li key={line}>{line}</li>)}</ul>}
                  <PhotoStrip photos={item.photos} />
                  <SkillTags skills={item.skills} selected={selectedSkill} onSelect={showSkill} />
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="xp-section" id="xp-leadership" tabIndex={-1}>
          <p className="xp-kicker"><span />02 / Community</p>
          <h2>Leadership &amp; community</h2>
          <p className="xp-section__lede">The operating layer behind the work: communication, coordination, and making teams easier to work with.</p>
          <div className="xp-leadership-grid">
            {story.leadership.map((item) => (
              <article key={item.id} id={item.id} tabIndex={-1} className="xp-leadership-card">
                <h3>{item.company}</h3>
                <div className="xp-roles">{item.roles.map((role) => (
                  <p key={role.role}><strong>{role.role}</strong><small>{role.dates}</small></p>
                ))}</div>
                <p className="xp-summary">{item.summary}</p>
                {item.highlights.map((line) => <p key={line}>{line}</p>)}
                <PhotoStrip photos={item.photos} />
                <SkillTags skills={item.skills} selected={selectedSkill} onSelect={showSkill} />
              </article>
            ))}
          </div>
        </section>

        <section className="xp-section" id="xp-skills" tabIndex={-1}>
          <p className="xp-kicker"><span />03 / Toolkit</p>
          <h2>Skills by practice</h2>
          <p className="xp-section__lede">A practical toolkit, grouped by the kind of problem I’m trying to solve.</p>
          <div className="xp-skill-grid">
            {story.skillGroups.map((group) => (
              <div key={group.title}><h3>{group.title}</h3>
                <SkillTags skills={group.skills} selected={selectedSkill}
                  onSelect={(skill) => setSelectedSkill((current) => current === skill ? '' : skill)} />
              </div>
            ))}
          </div>
          {selectedSkill && <div className="xp-related" aria-live="polite">
            <div><strong>{selectedSkill}</strong><button type="button" onClick={() => setSelectedSkill('')}>Clear ×</button></div>
            {related.length ? related.map((item) => <button type="button" key={item.id} onClick={() => goTo(item.id)}>{item.label} ↗</button>)
              : <p>Listed in the toolkit. No specific role is linked yet.</p>}
          </div>}
        </section>

        <section className="xp-section xp-credentials" id="xp-education" tabIndex={-1}>
          <p className="xp-kicker"><span />04 / Education</p>
          <h2>Education</h2>
          <p className="xp-section__lede">The engineering foundation behind my software, data and product work.</p>
          <div className="xp-education-grid">
            {content.experience.education.map((item) => (
              <article className="xp-education-card" key={item.id}>
                <p className="xp-company">{item.institution} · {item.dates}</p>
                <h3>{item.degree}</h3>
                <p>{item.location}</p>
                <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
        <section className="xp-section xp-recognition" id="xp-recognition" tabIndex={-1}>
          <p className="xp-kicker"><span />05 / Recognition</p>
          <h2>Awards and Recognitions</h2>
          <p className="xp-section__lede">A few external signals that validate the way I build with teams.</p>
          <ul className="xp-recognition-list">{content.experience.achievements.map((award) => <li key={award}>{award}</li>)}</ul>
          <PhotoStrip photos={content.experience.recognitionPhotos} />
        </section>
        <section className="xp-contact" id="xp-contact" tabIndex={-1}>
          <h2>Open to software engineering &amp; product-building opportunities.</h2>
          <div className="xp-actions">
            <a className="xp-button xp-button--primary" href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="xp-button" href={`mailto:${content.site.email}`}>Email ↗</a>
            <a className="xp-button" href={content.site.resumeUrl} download>Resume ↓</a>
          </div>
        </section>
      </div>
    </article>
  );
}
