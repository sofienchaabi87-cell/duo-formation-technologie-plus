import React from 'react';

export const SeminarIllustration: React.FC = () => (
  <svg viewBox="0 0 280 120" fill="none" className="w-full h-28" aria-hidden="true">
    <rect x="4" y="4" width="272" height="112" rx="16" fill="#FFFFFF" stroke="#D1E7D5" strokeWidth="1.5" />
    <path d="M24 94 H256" stroke="#D1E7D5" strokeWidth="1.5" strokeLinecap="round" />
    {/* Écran de conférence */}
    <rect x="34" y="18" width="124" height="62" rx="10" fill="#073317" />
    <rect x="46" y="30" width="44" height="6" rx="3" fill="#8ED448" />
    <rect x="46" y="42" width="76" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.45" />
    <rect x="46" y="51" width="60" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.3" />
    {/* Graphique énergie */}
    <path d="M108 66 L122 52 L134 58 L146 38" stroke="#8ED448" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="146" cy="38" r="3.5" fill="#8ED448" />
    {/* Auditoire */}
    {[184, 210, 236].map((cx, i) => (
      <g key={cx}>
        <circle cx={cx} cy={52 + (i % 2) * 4} r="7" fill={i === 1 ? '#65B32E' : '#0B4619'} />
        <path
          d={`M${cx - 11} 84 C${cx - 11} 72, ${cx + 11} 72, ${cx + 11} 84`}
          fill={i === 1 ? '#65B32E' : '#0B4619'}
          fillOpacity={i === 1 ? 0.9 : 0.75}
        />
      </g>
    ))}
    <circle cx="248" cy="24" r="10" fill="#8ED448" fillOpacity="0.2" />
    <circle cx="248" cy="24" r="4" fill="#65B32E" />
  </svg>
);

export const TrainingIllustration: React.FC = () => (
  <svg viewBox="0 0 280 120" fill="none" className="w-full h-28" aria-hidden="true">
    <rect x="4" y="4" width="272" height="112" rx="16" fill="#FFFFFF" stroke="#D1E7D5" strokeWidth="1.5" />
    {/* Grille technique */}
    <path d="M26 30 H254 M26 60 H254 M26 90 H254" stroke="#E8F3EA" strokeWidth="1" strokeDasharray="4 4" />
    {/* Module diagnostic Inverter */}
    <rect x="26" y="22" width="108" height="76" rx="12" fill="#F2F8F3" stroke="#B7DEC0" strokeWidth="1.5" />
    <circle cx="54" cy="52" r="16" stroke="#0B4619" strokeWidth="3" strokeDasharray="72 24" />
    <circle cx="54" cy="52" r="6" fill="#65B32E" />
    <rect x="82" y="38" width="38" height="6" rx="3" fill="#0B4619" />
    <rect x="82" y="50" width="28" height="5" rx="2.5" fill="#65B32E" />
    <rect x="82" y="61" width="34" height="5" rx="2.5" fill="#9CA3AF" />
    <path d="M40 82 H120" stroke="#65B32E" strokeWidth="3" strokeLinecap="round" />
    {/* Blocs modules 2-5 jours */}
    <rect x="150" y="24" width="102" height="22" rx="8" fill="#073317" />
    <rect x="160" y="32" width="48" height="6" rx="3" fill="#8ED448" />
    <rect x="150" y="52" width="102" height="20" rx="8" fill="#E8F5E9" stroke="#B7DEC0" />
    <rect x="160" y="59" width="66" height="6" rx="3" fill="#0B4619" />
    <rect x="150" y="78" width="102" height="20" rx="8" fill="#E8F5E9" stroke="#B7DEC0" />
    <rect x="160" y="85" width="54" height="6" rx="3" fill="#65B32E" />
  </svg>
);

export const ConsultingIllustration: React.FC = () => (
  <svg viewBox="0 0 280 120" fill="none" className="w-full h-28" aria-hidden="true">
    <rect x="4" y="4" width="272" height="112" rx="16" fill="#FFFFFF" stroke="#D1E7D5" strokeWidth="1.5" />
    {/* Dossier TFP & Plan de formation */}
    <rect x="28" y="20" width="94" height="80" rx="12" fill="#073317" />
    <rect x="42" y="34" width="36" height="6" rx="3" fill="#8ED448" />
    <rect x="42" y="47" width="64" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.45" />
    <rect x="42" y="57" width="52" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.3" />
    <rect x="42" y="74" width="54" height="14" rx="7" fill="#65B32E" />
    <path d="M52 81 L56 85 L64 77" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    {/* Progression ROI / Compétences */}
    <rect x="140" y="20" width="112" height="80" rx="12" fill="#F2F8F3" stroke="#B7DEC0" strokeWidth="1.5" />
    <rect x="158" y="66" width="14" height="22" rx="4" fill="#B7DEC0" />
    <rect x="180" y="54" width="14" height="34" rx="4" fill="#65B32E" />
    <rect x="202" y="42" width="14" height="46" rx="4" fill="#0B4619" />
    <rect x="224" y="32" width="14" height="56" rx="4" fill="#8ED448" />
    <path d="M158 46 L186 38 L210 30 L232 24" stroke="#073317" strokeWidth="2" strokeDasharray="3 3" />
  </svg>
);
