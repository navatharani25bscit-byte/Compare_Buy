import { CompareBuyLogo } from './CompareBuyLogo.jsx';

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <CompareBuyLogo size={26} />
          <span>
            <strong>CompareBuy — Legal Awareness</strong> · Offline-first consumer comparison &amp;
            CPA 2019 educational tool.
          </span>
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          <button
            type="button"
            onClick={() => onNavigate('compare')}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 600 }}
          >
            Compare
          </button>
          <button
            type="button"
            onClick={() => onNavigate('purchases')}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 600 }}
          >
            Purchase
          </button>
          <button
            type="button"
            onClick={() => onNavigate('rights')}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 600 }}
          >
            Legal Awareness
          </button>
        </div>
      </div>
    </footer>
  );
}
