import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GuideBot from './GuideBot.jsx';
import './JayGuide.css';

const suggestions = [
  'What has Jay built?',
  'Tell me about Zoho',
  'Show me his leadership work',
  'What does he enjoy beyond engineering?',
  'How can I contact him?',
];

const guideEndpoint = import.meta.env.VITE_ENABLE_PORTFOLIO_AI === 'true' ? '/api/portfolio-guide' : '';

function answerFor(question) {
  const q = question.toLowerCase();
  if (/recruit|hiring|availability|at a glance/.test(q)) return {
    text: 'See Jay’s education, work, projects and contact details together.',
    label: 'View the printable overview', to: '/overview',
  };
  if (/flow ?ops|website automation|landing page/.test(q)) return {
    text: 'Jay built a workflow for turning Zoho Writer briefs into page drafts. Try the sample brief in the case study.',
    label: 'Explore Flow OPS', to: '/skills-projects?focus=flow-ops-website-automation',
  };
  if (/data science|current role/.test(q)) return {
    text: 'Jay is a data science intern at Zoho following a summer internship in AI automation.',
    label: 'View his role', to: '/experiences?focus=zoho-data-science-intern',
  };
  if (/notes|writing|article/.test(q)) return {
    text: 'Jay writes about college, podcasting and speaker relations in Field Notes.',
    label: 'Read Field Notes', to: '/other-side?focus=field-notes',
  };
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
    text: 'EMIQ is Jay’s environmental data product project, turning air-quality readings into useful software workflows.',
    label: 'Open EMIQ project', to: '/skills-projects?focus=emiq-emission-monitoring',
  };
  if (/project|build|work|portfolio|code|github/.test(q)) return {
    text: 'Browse Jay’s selected work, including AI-assisted automation, handloom demand intelligence and environmental monitoring.',
    label: 'Explore selected work', to: '/skills-projects',
  };
  if (/skill|technology|tech stack|tool/.test(q)) return {
    text: 'Jay’s skills span software, AI, data and product engineering, plus team and community work.',
    label: 'Explore technical skills', to: '/skills-projects?focus=skills-heading',
  };
  if (/about|journey|story|education|college|study/.test(q)) return {
    text: 'Follow Jay’s story from starting college at Chennai Institute of Technology to projects, community work and industry experience.',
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
  const [pending, setPending] = useState('');
  const [notice, setNotice] = useState('');
  const inputRef = useRef(null);
  const triggerRef = useRef(null);
  const conversationRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const conversation = conversationRef.current;
    if (conversation) conversation.scrollTop = conversation.scrollHeight;
  }, [messages, pending, open]);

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

  async function ask(text) {
    const clean = text.trim();
    if (!clean || pending) return;
    setQuestion('');
    setNotice('');
    if (!guideEndpoint) {
      setMessages((current) => [...current.slice(-5), { question: clean, ...answerFor(clean) }]);
      return;
    }

    setPending(clean);
    try {
      const history = messages.filter((message) => message.fromModel).slice(-4)
        .map(({ question, text }) => ({ question, text }));
      const response = await fetch(guideEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(18_000),
        body: JSON.stringify({ question: clean, history }),
      });
      if (!response.ok) throw new Error('Guide unavailable');
      const answer = await response.json();
      if (typeof answer.text !== 'string') throw new Error('Invalid guide answer');
      setMessages((current) => [...current.slice(-5), { question: clean, ...answer, fromModel: true }]);
    } catch {
      setNotice('AI is unavailable right now. Here’s a shortcut through the portfolio.');
      setMessages((current) => [...current.slice(-5), { question: clean, ...answerFor(clean) }]);
    } finally {
      setPending('');
    }
  }

  function go(to) {
    navigate(to);
    setOpen(false);
  }

  return (
    <aside onBlur={(event) => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false); }} className="jay-guide" data-state={pending ? 'thinking' : open ? 'listening' : 'idle'}
      aria-label="Jay’s portfolio guide">
      {open && <section id="jay-guide-panel" className="jay-guide__panel" role="dialog" aria-label="Ask about Jay">
        <header className="jay-guide__header">
          <GuideBot avatar />
          <div><strong>Ask about Jay</strong><small>{guideEndpoint ? 'AI portfolio guide' : 'Quick navigation'}</small></div>
          <button type="button" className="jay-guide__close" aria-label="Close guide" onClick={() => {
            setOpen(false);
            triggerRef.current?.focus();
          }}>×</button>
        </header>
        <div ref={conversationRef} className="jay-guide__conversation" aria-live="polite">
          <p className="jay-guide__welcome">What would you like to know about Jay?</p>
          {guideEndpoint && !messages.length && <p className="jay-guide__notice">Questions are sent to OpenAI to generate replies. Leave out private information.</p>}
          {messages.map((message, index) => <article className="jay-guide__exchange" key={`${message.question}-${index}`}>
            <p className="jay-guide__question">{message.question}</p>
            <p>{message.text}</p>
            {message.to && <button type="button" className="jay-guide__destination" onClick={() => go(message.to)}>{message.label} <span aria-hidden="true">↗</span></button>}
          </article>)}
          {pending && <p className="jay-guide__notice">Looking through Jay’s portfolio…</p>}
          {notice && <p className="jay-guide__notice">{notice}</p>}
          {!messages.length && !pending && <div className="jay-guide__suggestions">
            {suggestions.map((item) => <button type="button" key={item} onClick={() => ask(item)}>{item}</button>)}
          </div>}
        </div>
        <form className="jay-guide__form" onSubmit={(event) => { event.preventDefault(); ask(question); }}>
          <label className="visually-hidden" htmlFor="jay-guide-question">Ask a question about Jay</label>
          <input id="jay-guide-question" ref={inputRef} value={question} maxLength={600} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask about projects, experience…" />
          <button type="submit" disabled={!question.trim() || Boolean(pending)} aria-label="Send question">↗</button>
        </form>
      </section>}
      <button ref={triggerRef} type="button" className="jay-guide__trigger" aria-expanded={open} aria-haspopup="dialog"
        aria-label={open ? 'Close guide' : 'Ask about Jay'} aria-controls={open ? 'jay-guide-panel' : undefined}
        onClick={() => setOpen((value) => !value)}>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M6 18H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-5 4zM7 9h10M7 13h6" />
        </svg>
      </button>
    </aside>
  );
}
