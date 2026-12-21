import { content } from '../data/content.js';

// An illustrative rendering of the Flow OPS brief-to-page workflow.
export default function ProjectPreview() {
  const preview = content.home.flowPreview;
  return (
    <figure className="project-preview">
      <svg className="project-preview__art" viewBox="0 0 720 450" role="img" aria-labelledby="flow-preview-title flow-preview-desc">
        <title id="flow-preview-title">{preview.label}</title>
        <desc id="flow-preview-desc">Illustration of a Writer brief becoming a structured website page through extraction, matching, validation and rendering.</desc>
        <rect width="720" height="450" fill="#151619" />
        <g aria-hidden="true">
          <path d="M40 57H680 M40 379H680" stroke="#393a40" />
          <text x="40" y="39" fill="#b5b6bd" fontSize="13" letterSpacing="2">{preview.label.toUpperCase()}</text>
          <circle cx="674" cy="34" r="5" fill="#7181ff" />
          <g className="project-preview__brief">
            <rect x="40" y="97" width="241" height="242" rx="8" fill="#25272d" stroke="#474951" />
            <text x="58" y="130" fill="#f4f3ef" fontSize="18" fontWeight="700">{preview.brief}</text>
            <path d="M58 150H246 M58 166H213 M58 182H231" stroke="#777a85" strokeWidth="4" strokeLinecap="round" />
            <path d="M58 216H114 M58 235H159 M58 254H139 M58 273H152" stroke="#a4a6b0" strokeWidth="4" strokeLinecap="round" />
            <rect x="58" y="298" width="75" height="14" rx="3" fill="#5266ff" />
          </g>
          <g className="project-preview__page">
            <rect x="212" y="76" width="468" height="280" rx="9" fill="#f4f1ea" stroke="#a3a3a8" />
            <path d="M212 106H680" stroke="#c7c6c4" />
            <g fill="#797b83">
              <circle cx="227" cy="91" r="3" /><circle cx="237" cy="91" r="3" /><circle cx="247" cy="91" r="3" />
            </g>
            <rect x="320" y="85" width="247" height="12" rx="6" fill="#e0ddd7" />
            <path d="M237 130H260" stroke="#5266ff" strokeWidth="5" strokeLinecap="round" />
            <path d="M568 130H587 M596 130H615 M624 130H649" stroke="#9c9b98" strokeWidth="3" strokeLinecap="round" />
            <text x="237" y="191" fill="#17181b" fontSize="39" fontWeight="750" letterSpacing="-2">{preview.page.split(' ')[0]}</text>
            <text x="237" y="233" fill="#17181b" fontSize="39" fontWeight="750" letterSpacing="-2">{preview.page.split(' ').slice(1).join(' ')}</text>
            <path d="M239 254H397 M239 266H367" stroke="#aaa9a5" strokeWidth="4" strokeLinecap="round" />
            <rect x="237" y="286" width="96" height="25" rx="12.5" fill="#17181b" />
            <path d="M254 298H309" stroke="#f4f1ea" strokeWidth="3" strokeLinecap="round" />
            <g fill="none" stroke="#5266ff" strokeWidth="1.5">
              <rect x="464" y="159" width="165" height="150" rx="4" />
              <path d="M464 196H629 M464 233H629 M464 270H629 M505 159V309 M546 159V309 M587 159V309" opacity=".55" />
              <path d="M474 265L515 214L555 240L617 177" strokeWidth="3" strokeLinejoin="round" />
            </g>
          </g>
          {preview.stages.map((stage, index) => (
            <g key={stage} transform={`translate(${40 + index * 160} 410)`}>
              <circle cx="5" cy="0" r="4" fill="#7181ff" />
              <text x="17" y="5" fontSize="15" fill="#dedee3">{stage}</text>
            </g>
          ))}
          <path className="project-preview__progress" d="M40 379H680" stroke="#7181ff" strokeWidth="2" pathLength="100" />
        </g>
      </svg>
      <figcaption>{preview.caption}</figcaption>
    </figure>
  );
}
