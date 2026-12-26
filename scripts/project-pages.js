import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { content } from '../src/data/content.js';

// Social crawlers need metadata before the React app starts.
const template = readFileSync('dist/index.html', 'utf8');
const root = new URL(template.match(/rel="canonical" href="([^"]+)"/)[1]);
const pages = [root.href];
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

for (const project of content.projects.items) {
  const directory = 'work/' + project.slug + '/';
  const url = new URL(directory, root).href;
  const image = new URL(project.shareImage, root).href;
  const title = escape(project.name + ' | ' + content.site.name);
  const description = escape(project.problem + ' ' + project.outcome);
  const html = template
    .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
    .replace(/(<meta (?:property|name)="(?:og:|twitter:)?(title|description|image|url)" content=")[^"]+"/g,
      (_, tag, key) => tag + ({ title, description, image, url })[key] + '"')
    .replace(/<link rel="canonical".*?>/, '<link rel="canonical" href="' + url + '" />')
    .replace('</head>', '<meta name="portfolio-project" content="' + project.id + '" /></head>')
    .replace('<div id="root"></div>', '<div id="root"><h1>' + title + '</h1><p>' + description + '</p></div>');
  mkdirSync('dist/' + directory, { recursive: true });
  writeFileSync('dist/' + directory + 'index.html', html);
  pages.push(url);
}

writeFileSync('dist/sitemap.xml', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  pages.map(url => '<url><loc>' + url + '</loc></url>').join('\n') + '</urlset>');
