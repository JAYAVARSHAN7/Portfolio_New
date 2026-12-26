import './JayGuide.css';

export default function GuideBot({ portrait = false, avatar = false }) {
  return (
    <span className={`fox-mascot${portrait ? ' fox-mascot--portrait' : ''}${avatar ? ' fox-mascot--avatar' : ''}`} aria-hidden="true">
      <img src={`${import.meta.env.BASE_URL}fox-mascot.png`} alt="" width="736" height="1308" decoding="async" />
    </span>
  );
}
