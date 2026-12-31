import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { content, experienceShowcase } from '../src/data/content.js';
import { getProjectArtifactAlt } from '../src/data/projects.js';
import { galleryItems } from '../src/data/gallery.js';
import { journeyImageSizes } from '../src/data/journeyImageSizes.js';
import { composePage, planBatch, sensorSeries } from '../src/data/examples.js';
import { POST } from '../api/portfolio-guide.js';

test('affiliations and featured work point to published entries', () => {
  const targets = {
    '/skills-projects': content.projects.items,
    '/experiences': [...experienceShowcase.work, ...experienceShowcase.leadership],
  };
  for (const item of content.home.affiliations) {
    const link = new URL(item.to, 'https://example.org');
    assert.ok(targets[link.pathname].some(entry => entry.id === link.searchParams.get('focus')), item.name);
    assert.ok(existsSync('public/affiliations/' + item.logo));
  }
  assert.ok(content.projects.items.some(p => p.id === content.home.featuredProjectId));
});

test('project identifiers are unique and social preview assets exist', () => {
  const projects = content.projects.items;
  for (const field of ['id', 'slug']) {
    assert.equal(new Set(projects.map(p => p[field])).size, projects.length);
    for (const item of projects) assert.match(item[field], /^[a-z0-9-]+$/);
  }
  for (const item of projects) assert.ok(existsSync('public/' + item.shareImage));
});

test('single-image workflow galleries keep a usable thumbnail description', () => {
  const project = content.projects.items.find(item => item.id === 'meeting-transcript-live-dashboard');
  assert.equal(project.artifact.items.length, 1);
  assert.equal(getProjectArtifactAlt(project.artifact, project.name), project.artifact.items[0].alt);
});

test('gallery assets, dimensions and résumé are available', () => {
  for (const { id, asset } of galleryItems.filter(item => item.id)) {
    assert.ok(existsSync('public/journey/' + (asset || `${id}.webp`)), id);
    assert.ok(journeyImageSizes[id]?.every(n => n > 0), id);
  }
  assert.ok(existsSync('public' + content.site.resumeUrl));
});

test('LinkedIn URL agrees with structured data', () => {
  const linkedin = content.socials.profiles.find(p => p.platform === 'LinkedIn');
  assert.ok(readFileSync('index.html', 'utf8').includes(linkedin.href));
});

test('brief preview validates missing and extra sections', () => {
  assert.equal(composePage(' Walk \n Meet at noon \n Join ').valid, true);
  assert.equal(composePage('Walk\n  \nJoin').valid, false);
  assert.equal(composePage('Walk\nWhere\nJoin\nExtra').valid, false);
});

test('planning handles surplus, shortage and exact demand', () => {
  assert.deepEqual(planBatch(60, 25), { make: 35, surplus: 0 });
  assert.deepEqual(planBatch(5, 25), { make: 0, surplus: 20 });
  assert.deepEqual(planBatch(0, 0), { make: 0, surplus: 0 });
});

test('simulated peak matches the control across its full range', () => {
  for (let peak = 30; peak <= 95; peak++) assert.equal(Math.max(...sensorSeries(peak)), peak);
});

test('guide fails closed without model configuration', async () => {
  const original = process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  try {
    assert.equal((await POST(new Request('https://example.org'))).status, 503);
  } finally {
    if (original !== undefined) process.env.OPENAI_API_KEY = original;
  }
});
