import ProjectsPage from './ProjectsPage.jsx';
import RolesPage from './RolesPage.jsx';

export default function SkillsProjectsPage() {
  return (
    <div className="page-container work-page">
      <header className="page-header">
        <h1 className="page-title">Selected work</h1>
        <a className="inline-link" href="#/skills-projects?focus=skills-heading">Technical skills ↓</a>
      </header>
      <ProjectsPage embedded />
      <RolesPage embedded />
    </div>
  );
}
