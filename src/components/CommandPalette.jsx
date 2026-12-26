import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { content } from '../data/content.js';

export default function CommandPalette({ open, onOpen, onClose }) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const previousFocus = useRef(null);
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const commands = useMemo(() => [
    ...content.nav.links,
    { path: '/overview', label: 'At a glance · Recruiter overview' },
    { path: '/skills-projects?focus=skills-heading', label: 'Technical skills' },
    ...content.projects.items.map(({ id, name }) => ({ path: '/skills-projects?focus=' + id, label: name })),
  ], []);
  const results = commands.filter((command) => command.label.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    function shortcut(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (open) onClose();
        else onOpen();
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, [open, onOpen, onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) {
      previousFocus.current = document.activeElement;
      setQuery('');
      setActive(0);
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
      previousFocus.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (open) document.getElementById('command-option-' + active)?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  function select(command) {
    if (!command) return;
    onClose();
    navigate(command.path);
  }

  function handleKeys(event) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (results.length) setActive((value) => (value + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length);
    } else if (event.key === 'Enter' && event.target === inputRef.current) {
      event.preventDefault();
      select(results[active]);
    }
  }

  return (
    <dialog className="command-palette" ref={dialogRef} aria-labelledby="command-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }} onKeyDown={handleKeys}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="command-palette__header">
        <h2 id="command-title">Go to a page</h2>
        <button type="button" onClick={onClose} aria-label="Close command palette">Esc</button>
      </div>
      <input ref={inputRef} value={query} placeholder="Search pages…" aria-label="Search pages"
        role="combobox" aria-expanded="true" aria-controls="command-results"
        aria-activedescendant={results[active] ? `command-option-${active}` : undefined}
        onChange={(event) => { setQuery(event.target.value); setActive(0); }} />
      <div id="command-results" role="listbox" aria-label="Pages">
        {results.map((command, index) => (
          <div key={command.path} id={`command-option-${index}`} role="option" aria-selected={index === active}
            className={index === active ? 'is-selected' : ''} onMouseEnter={() => setActive(index)}
            onClick={() => select(command)}>{command.label}<span aria-hidden="true">↗</span></div>
        ))}
        {!results.length && <p>No matching pages.</p>}
      </div>
    </dialog>
  );
}
