export default function BrandLogo({ className = '', loading = 'eager' }) {
  return <img className={`brand-logo ${className}`.trim()} src={`${import.meta.env.BASE_URL}brand-logo.png`} alt="" width="640" height="339" loading={loading} decoding="async" />;
}
