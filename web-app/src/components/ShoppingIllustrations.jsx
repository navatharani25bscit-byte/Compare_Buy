export function CompareIllustration() {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="spot-svg"
      aria-hidden="true"
    >
      <rect width="180" height="120" rx="16" fill="url(#cmpBg)" />
      <rect x="20" y="22" width="60" height="76" rx="10" fill="var(--bg-elevated)" stroke="#0C6B78" strokeOpacity="0.25" strokeWidth="2" />
      <rect x="30" y="34" width="26" height="6" rx="3" fill="#0C6B78" fillOpacity="0.28" />
      <rect x="30" y="47" width="40" height="8" rx="4" fill="#0C6B78" fillOpacity="0.85" />
      <rect x="30" y="62" width="32" height="5" rx="2.5" fill="#64748B" fillOpacity="0.35" />
      <rect x="30" y="73" width="38" height="5" rx="2.5" fill="#64748B" fillOpacity="0.25" />
      <circle cx="68" cy="84" r="6" fill="#10B981" />
      <path d="M65.5 84L67.3 85.8L70.8 82.2" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="100" y="22" width="60" height="76" rx="10" fill="var(--bg-elevated)" stroke="#D99B26" strokeOpacity="0.45" strokeWidth="2" />
      <rect x="110" y="34" width="26" height="6" rx="3" fill="#D99B26" fillOpacity="0.35" />
      <rect x="110" y="47" width="40" height="8" rx="4" fill="#D99B26" />
      <rect x="110" y="62" width="28" height="5" rx="2.5" fill="#64748B" fillOpacity="0.35" />
      <rect x="110" y="73" width="36" height="5" rx="2.5" fill="#64748B" fillOpacity="0.25" />
      <circle cx="148" cy="84" r="6" fill="#0C6B78" />
      <path d="M145.5 84L147.3 85.8L150.8 82.2" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

      <circle cx="90" cy="60" r="14" fill="#0B3B46" />
      <path d="M84 57H96M96 57L93 54M96 57L93 60M96 63H84M84 63L87 60M84 63L87 66" stroke="#F4B942" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="cmpBg" x1="0" y1="0" x2="180" y2="120" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0C6B78" stopOpacity="0.14" />
          <stop offset="1" stopColor="#D99B26" stopOpacity="0.16" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ReceiptIllustration() {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="spot-svg"
      aria-hidden="true"
    >
      <rect width="180" height="120" rx="16" fill="url(#recBg)" />
      <path d="M52 24C52 20.686 54.686 18 58 18H116C119.314 18 122 20.686 122 24V100L113 94L104 100L95 94L86 100L77 94L68 100L59 94L52 100V24Z" fill="var(--bg-elevated)" stroke="#0C6B78" strokeOpacity="0.28" strokeWidth="2" />
      <rect x="64" y="31" width="32" height="7" rx="3.5" fill="#0C6B78" />
      <rect x="64" y="47" width="46" height="5" rx="2.5" fill="#64748B" fillOpacity="0.35" />
      <rect x="64" y="59" width="38" height="5" rx="2.5" fill="#64748B" fillOpacity="0.25" />
      <rect x="64" y="71" width="44" height="5" rx="2.5" fill="#64748B" fillOpacity="0.25" />
      <rect x="64" y="82" width="22" height="6" rx="3" fill="#D99B26" />
      <circle cx="122" cy="76" r="17" fill="#0E7490" />
      <path d="M115.5 76L120 80.5L129 71.5" stroke="#F4B942" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="34" y="54" width="22" height="28" rx="5" fill="#F4B942" fillOpacity="0.9" />
      <path d="M40 54V50C40 47.239 42.239 45 45 45C47.761 45 50 47.239 50 50V54" stroke="#0B3B46" strokeWidth="2.2" strokeLinecap="round" />
      <defs>
        <linearGradient id="recBg" x1="0" y1="0" x2="180" y2="120" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0E7490" stopOpacity="0.16" />
          <stop offset="1" stopColor="#1E3A5F" stopOpacity="0.12" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ShieldRightsIllustration() {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="spot-svg"
      aria-hidden="true"
    >
      <rect width="180" height="120" rx="16" fill="url(#lawBg)" />
      <circle cx="90" cy="60" r="42" fill="#0C6B78" fillOpacity="0.12" />
      <path d="M90 19L122 32V57C122 77.5 108.5 94.5 90 101C71.5 94.5 58 77.5 58 57V32L90 19Z" fill="url(#shieldFill)" />
      <path d="M90 27L114 37V56C114 71.5 103.5 85 90 91C76.5 85 66 71.5 66 56V37L90 27Z" fill="#09343E" fillOpacity="0.28" />
      <path d="M90 42V73" stroke="#F4B942" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M76 50H104" stroke="#F4B942" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M79 50L74 62H84L79 50Z" fill="#F8FAFB" />
      <path d="M101 50L96 62H106L101 50Z" fill="#F8FAFB" />
      <rect x="82" y="72" width="16" height="4" rx="2" fill="#F4B942" />
      <circle cx="42" cy="40" r="6" fill="#F4B942" fillOpacity="0.85" />
      <circle cx="138" cy="82" r="5" fill="#128B9A" fillOpacity="0.8" />
      <defs>
        <linearGradient id="lawBg" x1="0" y1="0" x2="180" y2="120" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D99B26" stopOpacity="0.16" />
          <stop offset="1" stopColor="#0C6B78" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id="shieldFill" x1="58" y1="19" x2="122" y2="101" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0E6F7D" />
          <stop offset="1" stopColor="#123052" />
        </linearGradient>
      </defs>
    </svg>
  );
}
