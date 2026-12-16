import { content } from './data/content.js';

export default function App() {
  return (
    <main style={{ padding: 'var(--space-8) var(--gutter)' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', margin: 0 }}>{content.site.name}</h1>
      <p style={{ color: 'var(--text-muted)' }}>{content.site.role}</p>
    </main>
  );
}
