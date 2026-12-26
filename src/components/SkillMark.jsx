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
      {signalSkills.has(name) ? (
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
