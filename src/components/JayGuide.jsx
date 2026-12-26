import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './JayGuide.css';

const suggestions = [
  'What has Jay built?',
  'Tell me about Zoho',
  'Show me his leadership work',
  'What does he enjoy beyond engineering?',
  'How can I contact him?',
];

function answerFor(question) {
  const q = question.toLowerCase();
  if (/zoho|intern|automation/.test(q)) return {
    text: 'Jay’s Zoho experience includes AI-assisted website automation and reusable frontend workflows.',
    label: 'Open Zoho experience', to: '/experiences?focus=zoho-summer-intern',
  };
  if (/tedx|leadership|speaker|impact|podcast/.test(q)) return {
    text: 'Explore Jay’s speaker-relations work with TEDx Chennai Institute of Technology and his community leadership with IMPACT.',
    label: 'Open experience & leadership', to: '/experiences?focus=tedx-community',
  };
  if (/nesavu|loom|handloom/.test(q)) return {
    text: 'Nesavu (Loom OS) explores demand intelligence for the handloom sector and received Silver recognition at the IIT Delhi Handloom Hackathon.',
    label: 'Open Nesavu project', to: '/skills-projects?focus=nesavu-loom-os',
  };
  if (/emiq|climate|air quality|environment/.test(q)) return {
    text: 'EMIQ is Jay’s embedded air-quality monitoring project, combining sensing and software.',
    label: 'Open EMIQ project', to: '/skills-projects?focus=emiq-emission-monitoring',
  };
  if (/project|build|work|portfolio|code|github/.test(q)) return {
    text: 'Browse Jay’s selected work, including AI-assisted automation, handloom demand intelligence and environmental monitoring.',
    label: 'Explore selected work', to: '/skills-projects',
  };
  if (/skill|technology|tech stack|tool/.test(q)) return {
    text: 'Jay’s skills span software, AI and data, hardware and embedded systems, plus team and community work.',
    label: 'Explore skills & projects', to: '/skills-projects',
  };
  if (/about|journey|story|education|college|study/.test(q)) return {
    text: 'Follow Jay’s story from starting ECE at Chennai Institute of Technology to projects, community work and industry experience.',
    label: 'Read Jay’s story', to: '/about',
  };
  if (/beyond|hobby|interest|book|read|travel|photo|film|movie|fun/.test(q)) return {
    text: 'Away from engineering, Jay enjoys reading books, podcasts, travelling, photography and films.',
    label: 'Visit Beyond', to: '/other-side',
  };
  if (/contact|email|linkedin|instagram|substack|resume|cv|connect/.test(q)) return {
    text: 'Jay’s contact details, resume and social profiles are collected on the contact page.',
    label: 'Contact & profiles', to: '/contact',
  };
  if (/home|start|overview/.test(q)) return {
    text: 'The homepage gives a quick overview of Jay’s interests, affiliations and selected work.',
    label: 'Go to Home', to: '/',
  };
  return {
    text: 'I can point you to Jay’s projects, experience, story, interests or contact details. What would you like to explore?',
    label: 'Browse the portfolio', to: '/',
  };
}

export default function JayGuide() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const inputRef = useRef(null);
  const triggerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  function ask(text) {
    const clean = text.trim();
    if (!clean) return;
    setMessages((current) => [...current.slice(-5), { question: clean, ...answerFor(clean) }]);
    setQuestion('');
  }

  function go(to) {
    navigate(to);
    setOpen(false);
  }

  return (
    <aside className="jay-guide" aria-label="Jay’s portfolio guide">
      {open && <section id="jay-guide-panel" className="jay-guide__panel" role="dialog" aria-label="Ask about Jay">
        <header className="jay-guide__header">
          <span className="jay-guide__mark" aria-hidden="true">J.</span>
          <div><strong>Ask about Jay</strong><small>Portfolio guide</small></div>
          <button type="button" className="jay-guide__close" aria-label="Close guide" onClick={() => {
            setOpen(false);
            triggerRef.current?.focus();
          }}>×</button>
        </header>
        <div className="jay-guide__conversation" aria-live="polite">
          <p className="jay-guide__welcome">What would you like to know about Jay?</p>
          {messages.map((message, index) => <article className="jay-guide__exchange" key={`${message.question}-${index}`}>
            <p className="jay-guide__question">{message.question}</p>
            <p>{message.text}</p>
            <button type="button" className="jay-guide__destination" onClick={() => go(message.to)}>{message.label} <span aria-hidden="true">↗</span></button>
          </article>)}
          {!messages.length && <div className="jay-guide__suggestions">
            {suggestions.map((item) => <button type="button" key={item} onClick={() => ask(item)}>{item}</button>)}
          </div>}
        </div>
        <form className="jay-guide__form" onSubmit={(event) => { event.preventDefault(); ask(question); }}>
          <label className="visually-hidden" htmlFor="jay-guide-question">Ask a question about Jay</label>
          <input id="jay-guide-question" ref={inputRef} value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about projects, experience…" />
          <button type="submit" disabled={!question.trim()} aria-label="Send question">↗</button>
        </form>
      </section>}
      <button ref={triggerRef} type="button" className="jay-guide__trigger" aria-expanded={open} aria-haspopup="dialog"
        aria-controls={open ? 'jay-guide-panel' : undefined} onClick={() => setOpen((value) => !value)}>
        <span className="jay-guide__bubble">{open ? 'Close guide' : 'Ask about Jay'}</span>
        <span className="guide-bot" aria-hidden="true">
          <span className="guide-bot__antenna" />
          <span className="guide-bot__body" />
          <span className="guide-bot__hand" />
          <span className="guide-bot__head">
            <span className="guide-bot__visor">
              <span className="guide-bot__eye" />
              <span className="guide-bot__smile" />
              <span className="guide-bot__eye" />
            </span>
          </span>
        </span>
      </button>
    </aside>
  );
}
