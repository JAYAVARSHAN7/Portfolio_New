import { Link } from 'react-router-dom';
import { useState } from 'react';
import BrandLogo from '../components/BrandLogo.jsx';
import ContactIcon from '../components/ContactIcon.jsx';
import { content } from '../data/content.js';
import './ContactPage.css';

export default function SocialsPage() {
  const [copyStatus, setCopyStatus] = useState('');
  const { socials, site } = content;
  const emailAvailable = !site.email.includes('[');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopyStatus(socials.copiedFeedback);
    } catch {
      setCopyStatus(socials.copyErrorFeedback);
    }
  }

  const linkedProfiles = socials.profiles.filter((profile) => profile.href && !profile.href.includes('['));
  const codingProfiles = socials.profiles.filter((profile) => !profile.href || profile.href.includes('['));

  return (
    <section className="contact-page">
      <header className="contact-hero">
        <div className="contact-hero__copy">
          <span className="contact-eyebrow">{socials.kicker}</span>
          <h1>{socials.heroTitle}</h1>
          <p>{socials.heroIntro}</p>
          <Link className="inline-link" to="/overview">Recruiter overview →</Link>
          {emailAvailable && (
            <div className="contact-hero__actions">
              <a className="contact-primary" href={`mailto:${site.email}`}>
                <ContactIcon name="Email" /> Email me <span aria-hidden="true">↗</span>
              </a>
              <button type="button" className="contact-secondary" onClick={copyEmail}>
                <ContactIcon name="Copy" /> {socials.copyButtonLabel}
              </button>
            </div>
          )}
          <span className="contact-feedback" role="status">{copyStatus}</span>
        </div>
        <div className="contact-id">
          <div className="contact-id__top"><span>{socials.identityLabel}</span><span aria-hidden="true">↗</span></div>
          <div className="contact-id__mark"><BrandLogo /></div>
          <div className="contact-id__bottom">
            <strong>{site.name}</strong>
            <span>{socials.phoneRow.reason}</span>
          </div>
        </div>
      </header>

      <section className="contact-section" aria-labelledby="direct-contact">
        <div className="contact-section__heading">
          <span className="contact-eyebrow">01 / {socials.contactHeading}</span>
          <h2 id="direct-contact">{socials.contactHeading}</h2>
        </div>
        <div className="contact-direct">
          {emailAvailable && (
            <a href={`mailto:${site.email}`}>
              <ContactIcon name="Email" /><span><small>{socials.emailRow.platform}</small><strong>{site.email}</strong></span><b aria-hidden="true">↗</b>
            </a>
          )}
          <a href={socials.phoneRow.href}>
            <ContactIcon name="Phone" /><span><small>{socials.phoneRow.platform}</small><strong>{socials.phoneRow.handle}</strong></span><b aria-hidden="true">↗</b>
          </a>
          {!site.resumeFilename.includes('[') && (
            <a href={socials.resumeRow.href} download>
              <ContactIcon name="Resume" /><span><small>{socials.resumeRow.platform}</small><strong>{socials.downloadLabel}</strong></span><b aria-hidden="true">↓</b>
            </a>
          )}
        </div>
      </section>

      <section className="contact-section" aria-labelledby="online-profiles">
        <div className="contact-section__heading">
          <span className="contact-eyebrow">02 / Profiles</span>
          <h2 id="online-profiles">{socials.profilesHeading}</h2>
          <p>{socials.profilesIntro}</p>
        </div>
        <div className="contact-profiles">
          {linkedProfiles.map((profile) => (
            <a className="contact-profile" key={profile.platform} href={profile.href} target="_blank" rel="noopener noreferrer">
              <span className="contact-profile__icon"><ContactIcon name={profile.platform} /></span>
              <span className="contact-profile__text"><strong>{profile.platform}</strong><small>{profile.handle}</small></span>
              <span className="contact-profile__arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        {codingProfiles.length > 0 && (
          <div className="contact-coding">
            <h3>Competitive programming</h3>
            {codingProfiles.map((profile) => (
              <p key={profile.platform}><strong>{profile.platform}</strong> — {profile.reason.split(' [EDIT:')[0]}</p>
            ))}
          </div>
        )}
      </section>
    </section>
  );
}
