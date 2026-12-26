import OverviewPage from './pages/OverviewPage.jsx';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import ExperiencePage from './pages/ExperiencePage.jsx';
import RolesPage from './pages/RolesPage.jsx';
import SocialsPage from './pages/SocialsPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import OtherSidePage from './pages/OtherSidePage.jsx';
import SkillsProjectsPage from './pages/SkillsProjectsPage.jsx';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/overview" element={<OverviewPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/experiences" element={<ExperiencePage />} />
          <Route path="/skills-projects" element={<SkillsProjectsPage />} />
          <Route path="/other-side" element={<OtherSidePage />} />
          <Route path="/contact" element={<SocialsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/roles" element={<RolesPage />} />
          <Route path="/socials" element={<SocialsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
