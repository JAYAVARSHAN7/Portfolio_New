import { content } from '../data/content.js';

export default function OtherSidePage() {
  return (
    <section className="page-container narrative-page">
      <header className="page-header">
        <span className="page-kicker">{content.otherSide.kicker}</span>
        <h1 className="page-title">{content.otherSide.title}</h1>
        <p className="page-subtitle">{content.otherSide.introduction}</p>
      </header>
      <div className="narrative-grid">
        <section className="narrative-block">
          <h2>{content.otherSide.communityHeading}</h2>
          {content.experience.community.map((item) => (
            <div key={item.title} id={item.id} tabIndex={item.id ? -1 : undefined}><h3>{item.title}</h3><p>{item.description}</p></div>
          ))}
        </section>
        <section className="narrative-block">
          <h2>{content.otherSide.achievementsHeading}</h2>
          <ul className="detail-list">
            {content.experience.achievements.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      </div>
      {!content.otherSide.personalNote.includes('[EDIT:') && (
        <section className="narrative-block">
          <h2>{content.otherSide.personalHeading}</h2>
          <p>{content.otherSide.personalNote}</p>
        </section>
      )}
    </section>
  );
}
