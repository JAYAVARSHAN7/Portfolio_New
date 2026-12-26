import { useState } from 'react';
import { briefs, composePage, planBatch, sensorSeries } from '../data/examples.js';

function BriefDemo() {
  const [draft, setDraft] = useState(Object.values(briefs[0]).join('\n'));
  const page = composePage(draft);
  return <>
    <h3>From brief to page</h3>
    <div className="demo-options">
      {briefs.map(item => <button key={item.event} type="button"
        onClick={() => setDraft(Object.values(item).join('\n'))}>{item.event}</button>)}
    </div>
    <label>Edit the title, description and button on separate lines
      <textarea rows={4} maxLength={180} value={draft} onChange={event => setDraft(event.target.value)} />
    </label>
    <div className="draft-preview">
      <strong>{page.title}</strong><p>{page.body}</p><span>{page.action}</span>
    </div>
    <p role="status">{page.valid ? 'Three sections matched. Ready for review.' : 'Use exactly three non-empty lines to complete the draft.'}</p>
    <small>This example maps lines to a template locally. It uses no Zoho data or AI service.</small>
  </>;
}

function SignalDemo() {
  const [peak, setPeak] = useState(78);
  const samples = sensorSeries(peak);
  return <>
    <h3>Spot a spike</h3>
    <svg viewBox="0 0 300 112" aria-hidden="true">
      <path d="M7 40H293" stroke="currentColor" strokeDasharray="4 4" />
      <polyline fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"
        points={samples.map((value, index) => [7 + index * 22, 100 - value].join(',')).join(' ')} />
      <circle cx="161" cy={100 - peak} r="5" fill="currentColor" />
    </svg>
    <label>Peak reading · {peak}
      <input type="range" min="30" max="95" value={peak} onChange={event => setPeak(Number(event.target.value))} />
    </label>
    <p role="status">{peak > 60 ? 'Spike detected. Check the sensor and the source.' : 'No reading above the example threshold.'}</p>
    <small>Simulated readings in arbitrary units. The dashed line at 60 is for illustration only.</small>
  </>;
}

function LoomDemo() {
  const [orders, setOrders] = useState(60);
  const [stock, setStock] = useState(25);
  const { make, surplus } = planBatch(orders, stock);
  return <>
    <h3>Plan a weaving batch</h3>
    <label>Expected demand · {orders} pieces
      <input type="range" min="0" max="100" value={orders} onChange={event => setOrders(Number(event.target.value))} />
    </label>
    <label>Already woven · {stock} pieces
      <input type="range" min="0" max="100" value={stock} onChange={event => setStock(Number(event.target.value))} />
    </label>
    <p role="status">{make ? 'Weave ' + make + ' more to meet expected demand.' : 'Stock covers demand with ' + surplus + ' left over.'}</p>
    <small>Sample quantities show how a forecast informs a decision. This calculator doesn’t predict sales.</small>
  </>;
}

const demos = { 'flow-ops': BriefDemo, emiq: SignalDemo, nesavu: LoomDemo };

export default function ProjectDemo({ slug }) {
  const Demo = demos[slug];
  if (!Demo) return null;
  return <section className={'project-demo demo-' + slug}>
    <small>Interactive example · Sample data</small>
    <Demo />
  </section>;
}
