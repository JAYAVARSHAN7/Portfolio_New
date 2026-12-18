export default function BrandLogo({ className = '' }) {
  return <img className={`brand-logo ${className}`.trim()} src="/brand-logo.png" alt="" width="640" height="339" />;
}
