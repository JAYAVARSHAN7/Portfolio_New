import { Link } from 'react-router-dom';
import { content } from '../data/content.js';
import { homepage } from '../data/homepage.js';

export default function HomeHighlights() {
  const { conversations } = content.home;
  return <>
    <section className="hp-section" aria-labelledby="hp-capabilities">
      <p className="hp-eyebrow">02 / Capabilities</p><h2 id="hp-capabilities">The tools behind the work.</h2>
      <div className="hp-capabilities">{homepage.capabilities.map(group => <article key={group.title}><h3>{group.title}</h3><p>{group.description}</p><ul>{group.tools.map(tool => <li key={tool}>{tool}</li>)}</ul></article>)}</div>
      <p className="hp-learning"><strong>Currently learning</strong><span>{homepage.learning}</span></p>
      <Link className="hp-link hp-skills-link" to="/roles#skills-heading">Explore all technical skills ↗</Link>
    </section>
    <section className="hp-section hp-personal" aria-labelledby="hp-personal-title">
      <figure><img src={import.meta.env.BASE_URL + 'journey/' + conversations.photo + '.webp'} width="1536" height="852" loading="lazy" decoding="async" alt="Interview at the IMPACT podcast microphones" /><figcaption>Conversations at IMPACT</figcaption></figure>
      <div><p className="hp-eyebrow">03 / Beyond the code</p><h2 id="hp-personal-title">Good work starts with listening.</h2><p>{conversations.intro}</p><Link className="hp-link" to="/experiences?focus=impact-community">Explore my journey ↗</Link></div>
    </section>
    <section className="hp-section hp-now" aria-labelledby="hp-now-title"><div><p className="hp-eyebrow">An ongoing journey</p><h2 id="hp-now-title">Now.</h2></div><dl>{homepage.now.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.text}</dd></div>)}</dl></section>
  </>;
}
