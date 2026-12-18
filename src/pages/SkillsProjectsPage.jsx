import { content } from '../data/content.js';
import ProjectsPage from './ProjectsPage.jsx';
import RolesPage from './RolesPage.jsx';

export default function SkillsProjectsPage() {
  return (
    <div className="page-container">
      <header className="page-header">
        <span className="page-kicker">{content.skillsProjects.kicker}</span>
        <h1 className="page-title">{content.skillsProjects.title}</h1>
        <p className="page-subtitle">{content.skillsProjects.introduction}</p>
      </header>
      <ProjectsPage embedded />
      <RolesPage embedded />
    </div>
  );
}
