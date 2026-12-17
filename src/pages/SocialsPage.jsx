import { useState } from 'react';
import { content } from '../data/content.js';
import './Pages.css';

export default function SocialsPage() {
  const [copyStatus, setCopyStatus] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(content.site.email);
      setCopyStatus(content.socials.copiedFeedback);
    } catch {
      setCopyStatus(content.socials.copyErrorFeedback);
    }
  }

  return (
    <section className="page-container">
      <header className="page-header">
        <span className="page-kicker">{content.socials.kicker}</span>
        <h1 className="page-title">{content.socials.title}</h1>
        <p className="page-subtitle">{content.socials.subtitle}</p>
      </header>
      <div className="profile-list">
        <article className="profile-row">
          <div className="profile-row__identity">
            <span className="profile-row__platform">{content.socials.emailRow.platform}</span>
            <span className="profile-row__handle">{content.socials.emailRow.handle}</span>
          </div>
          <p>{content.socials.emailRow.reason}</p>
          <div className="profile-row__actions">
            {content.site.email.includes('[')
              ? <span className="profile-row__unavailable">{content.socials.emailMissingLabel}</span>
              : <a href={`mailto:${content.site.email}`}>{content.socials.emailActionLabel} ↗</a>}
            <button
              type="button"
              className="text-button"
              onClick={copyEmail}
              disabled={content.site.email.includes('[')}
            >
              {content.socials.copyButtonLabel}
            </button>
            <span className="copy-status" role="status" aria-live="polite">{copyStatus}</span>
          </div>
        </article>
        <article className="profile-row">
          <div className="profile-row__identity">
            <span className="profile-row__platform">{content.socials.phoneRow.platform}</span>
            <span className="profile-row__handle">{content.socials.phoneRow.handle}</span>
          </div>
          <p>{content.socials.phoneRow.reason}</p>
          <div className="profile-row__actions">
            <a href={content.socials.phoneRow.href}>{content.socials.phoneActionLabel} ↗</a>
          </div>
        </article>
        <article className="profile-row">
          <div className="profile-row__identity">
            <span className="profile-row__platform">{content.socials.resumeRow.platform}</span>
            <span className="profile-row__handle">{content.socials.resumeRow.handle}</span>
          </div>
          <p>{content.socials.resumeRow.reason}</p>
          <div className="profile-row__actions">
            {content.site.resumeFilename.includes('[')
              ? <span className="profile-row__unavailable">{content.socials.resumeMissingLabel}</span>
              : <a href={content.socials.resumeRow.href} download>{content.socials.downloadLabel} ↓</a>}
          </div>
        </article>
        {content.socials.profiles.map((profile) => (
          <article className="profile-row" key={profile.platform}>
            <div className="profile-row__identity">
              <span className="profile-row__platform">{profile.platform}</span>
              <span className="profile-row__handle">{profile.handle}</span>
            </div>
            <p>{profile.reason}</p>
            <div className="profile-row__actions">
              {!profile.href || profile.href.includes('[')
                ? <span className="profile-row__unavailable">{content.socials.profileMissingLabel}</span>
                : <a href={profile.href} target="_blank" rel="noopener noreferrer">{content.socials.openProfileLabel} ↗</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
