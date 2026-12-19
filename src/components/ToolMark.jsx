export default function ToolMark({ name }) {
  const marks = {
    Python: <><path d="M12 2c-5 0-5 2-5 5v2h6v1H5c-4 0-4 8 0 8h2v-3c0-3 2-4 5-4h3c2 0 3-2 3-4V5c0-2-2-3-6-3Z" /><path d="M12 22c5 0 5-2 5-5v-2h-6v-1h8c4 0 4-8 0-8h-2v3c0 3-2 4-5 4H9c-2 0-3 2-3 4v2c0 2 2 3 6 3Z" opacity=".65" /><circle cx="10" cy="5" r="1" fill="white" /><circle cx="14" cy="19" r="1" fill="white" /></>,
    TensorFlow: <path d="M12 2 3 7v5l4-2v10l4 2V8l3-2v5l4-2V4l-6-2Zm2 11v7l4-2v-7l-4 2Z" />,
    Git: <><path d="m12 1 11 11-11 11L1 12 12 1Z" /><path d="m8 7 8 8M11 10v7" fill="none" stroke="white" strokeWidth="1.6" /><g fill="white"><circle cx="8" cy="7" r="1.7" /><circle cx="16" cy="15" r="1.7" /><circle cx="11" cy="17" r="1.7" /></g></>,
    JavaScript: <><rect x="2" y="2" width="20" height="20" rx="2" /><text x="5" y="18" fontSize="12" fontWeight="800" fill="white">JS</text></>,
    'Node.js': <><path d="m12 1 10 5.5v11L12 23 2 17.5v-11L12 1Z" fill="none" stroke="currentColor" strokeWidth="2" /><text x="5" y="16" fontSize="10" fontWeight="800">JS</text></>,
    ESP32: <><rect x="5" y="5" width="14" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M8 1v4m4-4v4m4-4v4M8 19v4m4-4v4m4-4v4M1 8h4m-4 4h4m-4 4h4m14-8h4m-4 4h4m-4 4h4" stroke="currentColor" strokeWidth="1.5" /><rect x="9" y="9" width="6" height="6" rx="1" /></>,
    STM32: <text x="1" y="16" fontSize="10" fontWeight="800" fontStyle="italic">ST</text>,
  };
  return <svg className="tool-mark" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">{marks[name]}</svg>;
}
