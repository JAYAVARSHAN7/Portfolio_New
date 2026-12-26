import { useState } from 'react';
import { Link } from 'react-router-dom';
import { content } from '../data/content.js';
import GuideBot from './GuideBot.jsx';

const scenes = [
  {
    id: 'work', label: 'What I build', title: 'Ideas into prototypes.',
    description: 'Website automation, air quality monitoring, and tools for handloom planning.',
    link: '/skills-projects', action: 'See selected work',
  },
  {
    id: 'journey', label: 'My journey', title: 'From the lab to the stage.',
    description: 'Electronics at Chennai Institute of Technology, automation at Zoho, and speaker relations at TEDx.',
    link: '/about', action: 'Read my story',
  },
  {
    id: 'beyond', label: 'Life outside tech', title: 'Always looking closer.',
    description: content.about.beyondIntro,
    link: '/other-side', action: 'Explore Beyond',
  },
];

export default function HeroDashboard() {
  const [sceneId, setSceneId] = useState('work');
  const scene = scenes.find(({ id }) => id === sceneId);

  return (
    <section className="studio-stage" data-scene={scene.id} aria-label="Explore Jay’s portfolio">
      <div className="studio-stage__art" aria-hidden="true">
        <i className="studio-stage__spark studio-stage__spark--first">✦</i>
        <i className="studio-stage__spark studio-stage__spark--second">✧</i>
        <div className="studio-stage__character" key={scene.id}><GuideBot portrait /></div>
      </div>
      <div className="studio-stage__choices" role="group" aria-label="Choose a topic">
        {scenes.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={sceneId === id} onClick={() => setSceneId(id)}>
            {label}
          </button>
        ))}
      </div>
      <div className="studio-stage__reading">
        <div aria-live="polite">
          <h2>{scene.title}</h2>
          <p>{scene.description}</p>
        </div>
        <Link to={scene.link}>{scene.action} <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
