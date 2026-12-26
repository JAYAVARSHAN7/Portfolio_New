import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { content } from '../data/content.js';

const routeDescriptions = {
  '/': content.site.metaDescription,
  '/about': content.about.introduction,
  '/experiences': content.experience.subtitle,
  '/experience': content.experience.subtitle,
  '/skills-projects': content.skillsProjects.introduction,
  '/projects': content.projects.subtitle,
  '/other-side': content.otherSide.galleryIntro,
  '/contact': content.socials.subtitle,
  '/socials': content.socials.subtitle,
  '/roles': content.experience.subtitle,
};
const aliasTitles = { '/projects': 'Selected Work', '/roles': 'Skills & Roles' };

function setMeta(selector, value) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute('content', value);
}

export default function useDocumentTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const route = content.nav.links.find((item) => item.path === pathname);
    const routeTitle = route?.title || aliasTitles[pathname];
    const title = routeTitle && pathname !== '/'
      ? `${routeTitle} — ${content.site.pageTitleSuffix}`
      : `${content.site.pageTitleSuffix} — Personal Portfolio`;
    const description = routeDescriptions[pathname] || content.site.metaDescription;
    const image = new URL(content.site.ogImage, window.location.origin).href;

    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:image"]', image);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    setMeta('meta[name="twitter:image"]', image);
  }, [pathname]);
}
