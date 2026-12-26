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
const aliasTitles = { '/overview': 'Recruiter overview', '/projects': 'Selected Work', '/roles': 'Skills & Roles' };

function setMeta(selector, value) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute('content', value);
}

export default function useDocumentTitle() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const route = content.nav.links.find((item) => item.path === pathname);
    const focus = new URLSearchParams(search).get('focus');
    const project = content.projects.items.find(item => item.id === focus);
    const routeTitle = project?.name || route?.title || aliasTitles[pathname];
    const title = routeTitle && pathname !== '/'
      ? `${routeTitle} — ${content.site.pageTitleSuffix}`
      : `${content.site.pageTitleSuffix} — Software Engineering & AI Automation`;
    const description = project?.problem || routeDescriptions[pathname] || content.site.metaDescription;
    const image = new URL(project ? import.meta.env.BASE_URL + project.shareImage : content.site.ogImage, window.location.origin).href;

    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:image"]', image);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    setMeta('meta[name="twitter:image"]', image);
  }, [pathname, search]);
}
