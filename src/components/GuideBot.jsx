import './GuideBot.css';

export default function GuideBot({ portrait = false, avatar = false, roaming = false }) {
  const variant = roaming ? 'roaming' : portrait ? 'portrait' : avatar ? 'avatar' : '';
  return (
    <span className={`guide-robot${variant ? ` guide-robot--${variant}` : ''}`} aria-hidden="true">
      <span className="guide-robot__sprite">
        <span className="guide-robot__arm guide-robot__arm--left" />
        <span className="guide-robot__arm guide-robot__arm--right" />
        <span className="guide-robot__foot guide-robot__foot--left" />
        <span className="guide-robot__foot guide-robot__foot--right" />
        <span className="guide-robot__body"><span /></span>
        <span className="guide-robot__head">
          <span className="guide-robot__visor">
            <span className="guide-robot__chevron" />
            <span className="guide-robot__cursor" />
          </span>
        </span>
      </span>
    </span>
  );
}
