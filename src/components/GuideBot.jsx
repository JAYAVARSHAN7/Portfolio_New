import './JayGuide.css';

export default function GuideBot({ portrait = false, avatar = false, roaming = false }) {
  const style = roaming ? 'roaming' : portrait ? 'portrait' : avatar ? 'avatar' : '';
  return (
    <span className={`fox-mascot${style ? ` fox-mascot--${style}` : ''}`} aria-hidden="true">
      <img src={`${import.meta.env.BASE_URL}fox-mascot.png`} alt="" width="736" height="1308" decoding="async" />
    </span>
  );
}
