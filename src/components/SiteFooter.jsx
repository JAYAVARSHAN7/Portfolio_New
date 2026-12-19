import { useState } from 'react';
import { content } from '../data/content.js';
import BrandLogo from './BrandLogo.jsx';

export default function SiteFooter() {
  const [status, setStatus] = useState('');
  const profiles = content.socials.profiles.filter((profile) =>
    ['LinkedIn', 'GitHub', 'Instagram', 'Substack'].includes(profile.platform) && !profile.href.includes('[')
  );

  async function copyEmail() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(content.site.email);
      setStatus(content.footer.copied);
    } catch {
      const field = document.createElement('textarea');
      field.value = content.site.email;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      const previous = document.activeElement;
      document.body.appendChild(field);
      field.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch { /* Use the email link instead. */ }
      field.remove();
      previous?.focus();
      setStatus(copied ? content.footer.copied : content.footer.copyFailed);
    }
  }

  return (
    <footer className="site-footer">
      <div className="footer-contact">
        <h2>{content.footer.heading}</h2>
        <div className="footer-contact__actions">
          <button type="button" className="footer-action" onClick={copyEmail}>{content.footer.copyEmail} ↗</button>
          <a className="footer-email" href={`mailto:${content.site.email}`}>{content.site.email}</a>
        </div>
        <span className="footer-status" role="status">{status}</span>
        <div className="footer-profiles">
          {profiles.map((profile) => (
            <a key={profile.platform} href={profile.href} target="_blank" rel="noopener noreferrer">{profile.platform} ↗</a>
          ))}
          <a href={content.site.resumeUrl} download>{content.footer.resume} ↓</a>
        </div>
      </div>
      <div className="site-footer__inner">
        <div className="site-footer__left">
          <BrandLogo className="brand-logo--footer" loading="lazy" />
          <span className="site-footer__brand">{content.site.name}</span>
        </div>
        <div className="site-footer__right">
          <span>© {content.site.copyrightYear}</span>
        </div>
      </div>
    </footer>
  );
}
