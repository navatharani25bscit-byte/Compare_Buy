import { useId } from 'react';

export function CompareBuyLogo({ size = 40, className = '', title = 'CompareBuy logo' }) {
  const uid = useId().replace(/:/g, '');
  const tileId = `cb-tile-${uid}`;
  const goldId = `cb-gold-${uid}`;
  const bagId = `cb-bag-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id={tileId} x1="12" y1="8" x2="116" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0E7C8B" />
          <stop offset="55%" stopColor="#084452" />
          <stop offset="100%" stopColor="#0E2C4E" />
        </linearGradient>
        <linearGradient id={goldId} x1="40" y1="54" x2="90" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD470" />
          <stop offset="100%" stopColor="#E39D1E" />
        </linearGradient>
        <linearGradient id={bagId} x1="28" y1="42" x2="100" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E2F1F4" />
        </linearGradient>
      </defs>

      <rect x="4" y="4" width="120" height="120" rx="28" fill={`url(#${tileId})`} />
      <rect
        x="5"
        y="5"
        width="118"
        height="118"
        rx="27"
        stroke="#FFFFFF"
        strokeOpacity="0.16"
        strokeWidth="2"
      />

      <path
        d="M46 47V36C46 26.0589 54.0589 18 64 18C73.9411 18 82 26.0589 82 36V47"
        stroke={`url(#${goldId})`}
        strokeWidth="7"
        strokeLinecap="round"
      />

      <path
        d="M27.5 46C27.5 43.2386 29.7386 41 32.5 41H95.5C98.2614 41 100.5 43.2386 100.5 46L96.3 98.2C95.88 103.42 91.52 107.5 86.28 107.5H41.72C36.48 107.5 32.12 103.42 31.7 98.2L27.5 46Z"
        fill={`url(#${bagId})`}
      />

      <circle cx="46" cy="50.5" r="3.5" fill="#084452" fillOpacity="0.35" />
      <circle cx="82" cy="50.5" r="3.5" fill="#084452" fillOpacity="0.35" />

      <rect x="62.2" y="58" width="3.6" height="36" rx="1.8" fill="#084452" fillOpacity="0.18" />

      <path d="M43 68H83" stroke="#0B6370" strokeWidth="5.5" strokeLinecap="round" />
      <path
        d="M75 60L84 68L75 76"
        stroke="#0B6370"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path d="M85 84H45" stroke={`url(#${goldId})`} strokeWidth="5.5" strokeLinecap="round" />
      <path
        d="M53 76L44 84L53 92"
        stroke={`url(#${goldId})`}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CompareBuyWordmark({ size = 40, subtitle = 'Legal Awareness' }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 11 }}>
      <CompareBuyLogo size={size} className="cb-logo-shadow" />
      <span style={{ display: 'inline-flex', flexDirection: 'column', textAlign: 'left' }}>
        <span className="brand-title">CompareBuy</span>
        {subtitle && <span className="brand-subtitle">{subtitle}</span>}
      </span>
    </span>
  );
}
