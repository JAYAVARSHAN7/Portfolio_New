import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import './styles/tokens.css';
import './styles/global.css';
import App from './App.jsx';
import './pages/Editorial.css';
import './pages/HomeExperience.css';
import './styles/theme.css';
import './styles/studio.css';
import './styles/portfolio.css';
import { applyTheme, readTheme } from './theme.js';

// Shared project URLs have static metadata and enter the existing hash router.
const entry = document.querySelector('meta[name="portfolio-project"]');
if (entry) {
  const route = location.hash || '#/skills-projects?focus=' + encodeURIComponent(entry.content);
  history.replaceState(null, '', import.meta.env.BASE_URL + route);
}

applyTheme(readTheme());

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
