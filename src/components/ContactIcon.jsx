export default function ContactIcon({ name, className = '' }) {
  const marks = {
    GitHub: <path fill="currentColor" stroke="none" d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.3.9.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.1v3.3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />,
    LinkedIn: <path fill="currentColor" stroke="none" d="M4.7 2.5A2.2 2.2 0 1 0 4.7 7a2.2 2.2 0 0 0 0-4.5ZM2.8 8.6h3.8v12.6H2.8V8.6Zm6.2 0h3.6v1.7h.1a4 4 0 0 1 3.6-2c3.9 0 4.6 2.5 4.6 5.8v7.1h-3.8v-6.3c0-1.5 0-3.5-2.1-3.5s-2.4 1.7-2.4 3.4v6.4H9V8.6Z" />,
    Instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.8" r=".9" fill="currentColor" stroke="none" /></>,
    Substack: <path fill="currentColor" stroke="none" d="M3 3h18v2H3V3Zm0 4h18v2H3V7Zm0 4h18v10l-9-4.8L3 21V11Z" />,
    Email: <><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="m3 7 9 7 9-7" /></>,
    Phone: <path d="M7.2 3.2 10 7.8 7.7 10a16 16 0 0 0 6.3 6.3l2.2-2.3 4.6 2.8-1.2 3c-.4.8-1.2 1.2-2.1 1.1C10.1 19.8 4.2 13.9 3.1 6.5c-.1-.9.3-1.7 1.1-2.1l3-1.2Z" />,
    Resume: <><path d="M6 2.5h8l5 5v14H6z" /><path d="M14 3v5h5M9 12h7M9 16h7" /></>,
    Copy: <><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></>,
    Code: <><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18" /></>,
  };
  return (
    <svg className={className} viewBox="0 0 24 24" width="24" height="24"
      fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {marks[name] || marks.Code}
    </svg>
  );
}
