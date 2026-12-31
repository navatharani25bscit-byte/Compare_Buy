import {
  Scale,
  LayoutDashboard,
  ArrowLeftRight,
  FolderOpen,
  ShieldCheck,
  Sun,
  Moon,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', shortLabel: 'Home', icon: LayoutDashboard },
  { id: 'compare', label: 'Price Compare', shortLabel: 'Compare', icon: ArrowLeftRight },
  { id: 'records', label: 'Purchase Records', shortLabel: 'Records', icon: FolderOpen },
  { id: 'rights', label: 'Indian Rights', shortLabel: 'Rights', icon: ShieldCheck },
];

export default function Navbar({ activeTab, onChangeTab, darkMode, onToggleTheme }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          className="brand"
          onClick={() => onChangeTab('dashboard')}
          aria-label="CompareBuy Legal Awareness Home"
        >
          <div className="brand-mark">
            <Scale size={21} strokeWidth={2.2} />
          </div>
          <div>
            <div className="brand-title">CompareBuy</div>
            <div className="brand-subtitle">Legal Awareness</div>
          </div>
        </button>

        <nav className="nav-links" aria-label="Primary">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`nav-btn ${activeTab === id ? 'active' : ''}`}
              onClick={() => onChangeTab(id)}
            >
              <Icon size={17} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {NAV_ITEMS.map(({ id, shortLabel, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className={`nav-btn ${activeTab === id ? 'active' : ''}`}
            onClick={() => onChangeTab(id)}
          >
            <Icon size={18} />
            <span>{shortLabel}</span>
          </button>
        ))}
      </nav>
    </header>
  );
}
