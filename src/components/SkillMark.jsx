const brands = {
  Python: 'python',
  'C/C++': 'cplusplus',
  Java: 'java',
  TypeScript: 'typescript',
  'Embedded C': 'embeddedc',
  JavaScript: 'javascript',
  'ARM Cortex M4': 'arm',
  ESP32: 'espressif',
  'ESP32-S3': 'espressif',
  'STM32-B': 'stmicroelectronics',
  STM32CubeIDE: 'stmicroelectronics',
  'Raspberry Pi': 'raspberrypi',
  'Scikit-learn': 'scikitlearn',
  TensorFlow: 'tensorflow',
  OpenCV: 'opencv',
  Pandas: 'pandas',
  NumPy: 'numpy',
  Plotly: 'plotly',
  MySQL: 'mysql',
  MongoDB: 'mongodb',
  SQLite: 'sqlite',
  Firebase: 'firebase',
  'Node.js': 'nodejs',
  'Express.js': 'express',
  Flask: 'flask',
  PyQt5: 'qt',
  'Postman API': 'postman',
  Git: 'git',
  GitHub: 'github',
  Docker: 'docker',
  AWS: 'amazonwebservices',
  GitLab: 'gitlab',
};

const signalSkills = new Set(['ADC', 'PWM', 'GCC-PHAT', 'SRP-PHAT']);
const interfaceSkills = new Set(['I2C', 'SPI', 'UART', 'GPIO', 'USB']);
const toolMarks = {
  Claude: <path d="M16 3v26M3 16h26M6.8 6.8l18.4 18.4M25.2 6.8 6.8 25.2M11 5.5l10 21M5.5 11l21 10M21 5.5l-10 21M26.5 11l-21 10" />,
  Codex: <><path d="m11 9-6 7 6 7M21 9l6 7-6 7M18.5 6l-5 20" /><circle cx="16" cy="16" r="13" opacity=".2" /></>,
  Perplexity: <><path d="M8 27V5h9a7 7 0 0 1 0 14h-9M21 5v22M6 9h20M6 23h20" /><circle cx="16" cy="16" r="12" opacity=".18" /></>,
  n8n: <><path d="M8 16h7m2 0h7M11 11l4 4m2 2 4 4M21 11l-4 4m-2 2-4 4" /><circle cx="6" cy="16" r="3" /><circle cx="26" cy="16" r="3" /><circle cx="16" cy="6" r="3" /><circle cx="16" cy="26" r="3" /></>,
  'MCP Browser Automation': <><rect x="4" y="5" width="24" height="22" rx="3" /><path d="M4 11h24M8 8h.1M11 8h.1M15 17h7M15 21h5M9 15l4 4-2 1 1 3-2 1-1-4-2 1z" /></>,
};

export default function SkillMark({ name }) {
  const brand = brands[name];
  if (brand) {
    return <span className="skill-mark skill-mark--brand" aria-hidden="true">
      <img src={`${import.meta.env.BASE_URL}skills/${brand}.svg`} alt="" width="36" height="36"
        loading="lazy" decoding="async" />
    </span>;
  }

  return <span className="skill-mark skill-mark--symbol" aria-hidden="true">
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {toolMarks[name] ? toolMarks[name] : signalSkills.has(name) ? (
        <path d="M3 17h5l3-9 5 16 4-14 4 7h5" />
      ) : interfaceSkills.has(name) ? (
        <><path d="M4 9h24M4 16h24M4 23h24" /><path d="M10 6v6m12 1v6m-8 1v6" /></>
      ) : (
        <><rect x="8" y="8" width="16" height="16" rx="2" /><rect x="12" y="12" width="8" height="8" rx="1" />
          <path d="M12 4v4m8-4v4m-8 16v4m8-4v4M4 12h4m-4 8h4m16-8h4m-4 8h4" /></>
      )}
    </svg>
  </span>;
}
