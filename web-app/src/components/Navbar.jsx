import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  BarChart3,
  Heart,
  History,
  Home,
  LayoutDashboard,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sun,
  User,
  X,
} from 'lucide-react';
import { RED_FLAGS, STATUTORY_RIGHTS } from '../data/consumerRights.js';
import { CompareBuyWordmark } from './CompareBuyLogo.jsx';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home, keywords: 'welcome landing start' },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, keywords: 'overview summary kpi' },
  { id: 'purchases', label: 'Purchase', icon: ShoppingBag, keywords: 'add form log buy invoice' },
  { id: 'history', label: 'History', icon: History, keywords: 'saved records archive sort filter search' },
  { id: 'compare', label: 'Compare', icon: ArrowLeftRight, keywords: 'price calculator side by side gst' },
  { id: 'wishlist', label: 'Wishlist', icon: Heart, keywords: 'saved watch target budget' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, keywords: 'charts savings stats compliance' },
  { id: 'rights', label: 'Legal Awareness', icon: ShieldCheck, keywords: 'cpa 2019 indian consumer rights 1915 ejagriti' },
  { id: 'profile', label: 'Profile', icon: User, keywords: 'settings account backup privacy' },
];

export default function Navbar({
  activeTab,
  onChangeTab,
  darkMode,
  onToggleTheme,
  records = [],
  purchases = [],
  wishlist = [],
  onInspectRecord,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchWrapRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(event.target)) {
        setSearchFocused(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSearchFocused(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const results = [];

    for (const item of NAV_ITEMS) {
      if (
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
      ) {
        results.push({
          key: `nav-${item.id}`,
          group: 'Page',
          title: item.label,
          subtitle: `Go to ${item.label}`,
          onSelect: () => {
            onChangeTab(item.id);
            setMenuOpen(false);
          },
        });
      }
    }

    for (const p of purchases) {
      const hay = [p.productName, p.brand, p.category, p.shop, p.notes]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (hay.includes(q)) {
        results.push({
          key: `buy-${p.id}`,
          group: 'History',
          title: p.productName,
          subtitle: `${p.brand} · ${p.shop} · ${p.category}`,
          onSelect: () => {
            onChangeTab('history');
            setMenuOpen(false);
          },
        });
      }
    }

    for (const record of records) {
      const hay = [
        record.title,
        record.category,
        record.optionA?.name,
        record.optionB?.name,
        record.optionA?.seller,
        record.optionB?.seller,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (hay.includes(q)) {
        results.push({
          key: `rec-${record.id}`,
          group: 'Purchase',
          title: record.title,
          subtitle: `${record.category} · ${record.optionA?.name || 'A'} vs ${record.optionB?.name || 'B'}`,
          onSelect: () => {
            onInspectRecord?.(record);
            setMenuOpen(false);
          },
        });
      }
    }

    for (const item of wishlist) {
      const hay = [item.name, item.category, item.seller, item.notes]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (hay.includes(q)) {
        results.push({
          key: `wish-${item.id}`,
          group: 'Wishlist',
          title: item.name,
          subtitle: `${item.category}${item.seller ? ` · ${item.seller}` : ''}`,
          onSelect: () => {
            onChangeTab('wishlist');
            setMenuOpen(false);
          },
        });
      }
    }

    for (const right of STATUTORY_RIGHTS) {
      if (
        right.title.toLowerCase().includes(q) ||
        right.summary.toLowerCase().includes(q)
      ) {
        results.push({
          key: `right-${right.id}`,
          group: 'Legal',
          title: right.title,
          subtitle: 'Consumer Protection Act, 2019',
          onSelect: () => {
            onChangeTab('rights');
            setMenuOpen(false);
          },
        });
      }
    }

    for (const flag of RED_FLAGS) {
      if (
        flag.title.toLowerCase().includes(q) ||
        flag.detail.toLowerCase().includes(q)
      ) {
        results.push({
          key: `flag-${flag.title}`,
          group: 'Legal',
          title: flag.title,
          subtitle: 'Red flag & consumer awareness',
          onSelect: () => {
            onChangeTab('rights');
            setMenuOpen(false);
          },
        });
      }
    }

    return results.slice(0, 8);
  }, [query, purchases, records, wishlist, onChangeTab, onInspectRecord]);

  const selectResult = (result) => {
    result.onSelect();
    setQuery('');
    setSearchFocused(false);
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    if (searchResults.length > 0) {
      selectResult(searchResults[0]);
    } else if (query.trim()) {
      onChangeTab('purchases');
      setSearchFocused(false);
    }
  };

  const handleNavClick = (id) => {
    onChangeTab(id);
    setMenuOpen(false);
  };

  const showDropdown = searchFocused && query.trim().length > 0;

  return (
    <header className="navbar">
      {/* Tier 1: Brand + Working Global Search + Quick Actions */}
      <div className="container navbar-top">
        <button
          type="button"
          className="brand"
          onClick={() => handleNavClick('home')}
          aria-label="CompareBuy Legal Awareness Home"
        >
          <CompareBuyWordmark size={38} subtitle="Legal Awareness" />
        </button>

        <div className="nav-search-wrap" ref={searchWrapRef}>
          <form className="nav-search" role="search" onSubmit={handleSearchSubmit}>
            <Search size={17} className="nav-search-icon" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchFocused(true);
              }}
              placeholder="Search products, purchases, wishlist, or consumer rights..."
              aria-label="Search CompareBuy"
            />
            {query && (
              <button
                type="button"
                className="nav-search-clear"
                aria-label="Clear search"
                onClick={() => setQuery('')}
              >
                <X size={15} />
              </button>
            )}
          </form>

          {showDropdown && (
            <div className="search-dropdown" role="listbox" aria-label="Search results">
              {searchResults.length === 0 ? (
                <div className="search-empty">
                  No matches for &ldquo;{query.trim()}&rdquo;. Try searching &ldquo;GST&rdquo;,
                  &ldquo;headphones&rdquo;, &ldquo;warranty&rdquo;, or &ldquo;analytics&rdquo;.
                </div>
              ) : (
                searchResults.map((result) => (
                  <button
                    key={result.key}
                    type="button"
                    className="search-result-item"
                    role="option"
                    onClick={() => selectResult(result)}
                  >
                    <span className="badge badge-primary search-result-tag">{result.group}</span>
                    <span className="search-result-text">
                      <strong>{result.title}</strong>
                      <small>{result.subtitle}</small>
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className={`icon-btn nav-badge-btn ${activeTab === 'wishlist' ? 'is-active' : ''}`}
            onClick={() => handleNavClick('wishlist')}
            title="Wishlist"
            aria-label={`Wishlist (${wishlist.length} items)`}
          >
            <Heart size={18} />
            {wishlist.length > 0 && <span className="nav-count-dot">{wishlist.length}</span>}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className={`icon-btn nav-profile-btn ${activeTab === 'profile' ? 'is-active' : ''}`}
            onClick={() => handleNavClick('profile')}
            title="Profile"
            aria-label="Open profile"
          >
            <User size={18} />
          </button>

          <button
            type="button"
            className="icon-btn nav-menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Tier 2: Desktop Full Navigation Rail */}
      <nav className="navbar-rail" aria-label="Primary navigation">
        <div className="container nav-rail-inner">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`nav-rail-btn ${activeTab === id ? 'active' : ''}`}
              onClick={() => handleNavClick(id)}
              aria-current={activeTab === id ? 'page' : undefined}
            >
              <Icon size={16} />
              <span>{label}</span>
              {id === 'wishlist' && wishlist.length > 0 && (
                <span className="rail-pill">{wishlist.length}</span>
              )}
              {id === 'history' && purchases.length + records.length > 0 && (
                <span className="rail-pill">{purchases.length + records.length}</span>
              )}
              {id === 'purchases' && records.length > 0 && (
                <span className="rail-pill">{records.length}</span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile Collapsible Drawer */}
      {menuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          <div className="container mobile-drawer-grid">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                className={`mobile-drawer-btn ${activeTab === id ? 'active' : ''}`}
                onClick={() => handleNavClick(id)}
                aria-current={activeTab === id ? 'page' : undefined}
              >
                <Icon size={18} />
                <span>{label}</span>
                {id === 'wishlist' && wishlist.length > 0 && (
                  <span className="rail-pill">{wishlist.length}</span>
                )}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
