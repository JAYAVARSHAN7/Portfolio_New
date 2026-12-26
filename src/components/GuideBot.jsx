import './JayGuide.css';

export default function GuideBot() {
  return (
    <span className="guide-bot" aria-hidden="true">
      <span className="guide-bot__antenna" />
      <span className="guide-bot__body" />
      <span className="guide-bot__hand" />
      <span className="guide-bot__head">
        <span className="guide-bot__visor">
          <span className="guide-bot__eye" />
          <span className="guide-bot__smile" />
          <span className="guide-bot__eye" />
        </span>
      </span>
    </span>
  );
}
