import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import DashboardView from './components/DashboardView.jsx';
import OverviewDashboardView from './components/OverviewDashboardView.jsx';
import CompareView from './components/CompareView.jsx';
import RecordsView, { RecordDetailModal } from './components/RecordsView.jsx';
import PurchaseHistoryView, { createSamplePurchases } from './components/PurchaseHistoryView.jsx';
import PurchaseForm from './components/PurchaseForm.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import { X } from 'lucide-react';
import WishlistView from './components/WishlistView.jsx';
import AnalyticsView from './components/AnalyticsView.jsx';
import RightsView from './components/RightsView.jsx';
import ProfileView from './components/ProfileView.jsx';
import Footer from './components/Footer.jsx';
import { createSampleRecords } from './utils/comparison.js';

const STORAGE_KEYS = {
  records: 'comparebuy_web_records_v1',
  purchases: 'comparebuy_web_purchases_v1',
  wishlist: 'comparebuy_web_wishlist_v1',
  profile: 'comparebuy_web_profile_v1',
  theme: 'comparebuy_web_theme_v1',
  checklist: 'comparebuy_web_checklist_v1',
};

const DEFAULT_PROFILE = {
  name: 'Smart Consumer',
  email: '',
  city: 'India',
  defaultGst: 18,
  defaultWarrantyMonths: 12,
  defaultReturnDays: 10,
  requireInvoice: true,
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [records, setRecords] = useState(() => readStorage(STORAGE_KEYS.records, []));
  const [purchases, setPurchases] = useState(() => readStorage(STORAGE_KEYS.purchases, []));
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [profile, setProfile] = useState(() =>
    readStorage(STORAGE_KEYS.profile, DEFAULT_PROFILE),
  );
  const [darkMode, setDarkMode] = useState(() => readStorage(STORAGE_KEYS.theme, false));
  const [checkedItems, setCheckedItems] = useState(() => readStorage(STORAGE_KEYS.checklist, []));
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [editingPurchase, setEditingPurchase] = useState(null);
  const [compareWishlistSeed, setCompareWishlistSeed] = useState(null);
  const [confirmState, setConfirmState] = useState(null);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    try {
      localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(darkMode));
    } catch {
      // Ignore storage quota errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.records, JSON.stringify(records));
    } catch {
      // Ignore storage quota errors
    }
  }, [records]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.purchases, JSON.stringify(purchases));
    } catch {
      // Ignore storage quota errors
    }
  }, [purchases]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.checklist, JSON.stringify(checkedItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedItems]);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2800);
  };

  useEffect(() => {
    return () => window.clearTimeout(toastTimerRef.current);
  }, []);

  const handleSaveRecord = (record) => {
    setRecords((prev) => [record, ...prev.filter((item) => item.id !== record.id)]);
  };

  const handleDeleteRecord = (id, label) => {
    const title = label || records.find((item) => item.id === id)?.title || 'this comparison';
    setConfirmState({
      title: 'Delete Comparison Record?',
      message: `Are you sure you want to delete "${title}"? Dashboard spending, savings gaps, and analytics will update automatically.`,
      confirmLabel: 'Delete Comparison',
      onConfirm: () => {
        setRecords((prev) => prev.filter((item) => item.id !== id));
        setSelectedRecord((prev) => (prev?.id === id ? null : prev));
        setConfirmState(null);
        notify(`Deleted "${title}". Statistics updated.`);
      },
    });
  };

  const handleAddPurchase = (purchase) => {
    setPurchases((prev) => [purchase, ...prev]);
    notify(`Saved purchase "${purchase.productName}". Statistics updated.`);
  };

  const handleUpdatePurchase = (updated) => {
    setPurchases((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
    setEditingPurchase(null);
    notify(`Updated "${updated.productName}". Statistics recalculated.`);
  };

  const handleDeletePurchase = (id, label) => {
    const title =
      label || purchases.find((item) => item.id === id)?.productName || 'this purchase';
    setConfirmState({
      title: 'Delete Purchase Record?',
      message: `Are you sure you want to delete "${title}"? Total spending, discounts, tax totals, and charts will recalculate automatically.`,
      confirmLabel: 'Delete Purchase',
      onConfirm: () => {
        setPurchases((prev) => prev.filter((item) => item.id !== id));
        setEditingPurchase((prev) => (prev?.id === id ? null : prev));
        setConfirmState(null);
        notify(`Deleted "${title}". Statistics updated.`);
      },
    });
  };

  const handleAddWishlist = (item) => {
    setWishlist((prev) => [item, ...prev]);
    notify(`Added "${item.name}" to Wishlist.`);
  };

  const handleUpdateWishlist = (updated) => {
    setWishlist((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
    notify(`Updated "${updated.name}" in Wishlist.`);
  };

  const handleStartCompareFromWishlist = (item) => {
    setCompareWishlistSeed(item ? [item] : null);
    setActiveTab('compare');
  };

  const handleDeleteWishlist = (id, label) => {
    const title = label || wishlist.find((item) => item.id === id)?.name || 'this item';
    setConfirmState({
      title: 'Remove from Wishlist?',
      message: `Are you sure you want to remove "${title}" from your wishlist? Your expected budget and wishlist counts will update automatically.`,
      confirmLabel: 'Remove Item',
      onConfirm: () => {
        setWishlist((prev) => prev.filter((item) => item.id !== id));
        setConfirmState(null);
        notify(`Removed "${title}" from Wishlist.`);
      },
    });
  };

  const handleLoadSamplePurchases = () => {
    const samples = createSamplePurchases();
    setPurchases((prev) => {
      const existingIds = new Set(prev.map((item) => item.id));
      const fresh = samples.filter((item) => !existingIds.has(item.id));
      return [...fresh, ...prev];
    });
    notify('Loaded sample purchase history records.');
  };

  const handleLoadSamples = () => {
    const samples = createSampleRecords();
    setRecords((prev) => {
      const existingIds = new Set(prev.map((item) => item.id));
      const fresh = samples.filter((item) => !existingIds.has(item.id));
      return [...fresh, ...prev];
    });
    notify('Loaded sample comparison records.');
  };

  const handleToggleChecklist = (index) => {
    setCheckedItems((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index],
    );
  };

  const handleClearAllData = () => {
    setRecords([]);
    setPurchases([]);
    setWishlist([]);
    setCheckedItems([]);
    setProfile(DEFAULT_PROFILE);
    notify('All local CompareBuy data cleared.');
  };

  const requestClearCategory = (key, label) => {
    setConfirmState({
      title: `Clear ${label}?`,
      message: `This will permanently remove all locally saved ${label.toLowerCase()} from this device. Other saved data will remain untouched.`,
      confirmLabel: `Clear ${label}`,
      onConfirm: () => {
        if (key === 'records') setRecords([]);
        if (key === 'purchases') setPurchases([]);
        if (key === 'wishlist') setWishlist([]);
        if (key === 'checklist') setCheckedItems([]);
        setConfirmState(null);
        notify(`Cleared saved ${label.toLowerCase()}.`);
      },
    });
  };

  const handleRestoreBackup = (backup) => {
    if (Array.isArray(backup.records)) setRecords(backup.records);
    if (Array.isArray(backup.purchases)) setPurchases(backup.purchases);
    if (Array.isArray(backup.wishlist)) setWishlist(backup.wishlist);
    if (Array.isArray(backup.checkedItems)) setCheckedItems(backup.checkedItems);
    if (backup.profile && typeof backup.profile === 'object') {
      setProfile({ ...DEFAULT_PROFILE, ...backup.profile });
    }
    notify('CompareBuy backup restored from JSON.');
  };

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
        records={records}
        purchases={purchases}
        wishlist={wishlist}
        onInspectRecord={setSelectedRecord}
      />

      <main className="main-content">
        {activeTab === 'home' && (
          <DashboardView
            records={records}
            wishlistCount={wishlist.length}
            onNavigate={setActiveTab}
            onLoadSamples={handleLoadSamples}
            onInspectRecord={setSelectedRecord}
          />
        )}
        {activeTab === 'dashboard' && (
          <OverviewDashboardView
            profile={profile}
            records={records}
            purchases={purchases}
            wishlist={wishlist}
            onNavigate={setActiveTab}
            onInspectRecord={setSelectedRecord}
            onLoadSamples={handleLoadSamples}
          />
        )}
        {activeTab === 'purchases' && (
          <RecordsView
            records={records}
            purchases={purchases}
            onAddPurchase={handleAddPurchase}
            onEditPurchase={setEditingPurchase}
            onDeletePurchase={handleDeletePurchase}
            onDeleteRecord={handleDeleteRecord}
            onInspectRecord={setSelectedRecord}
            onNavigateCompare={() => setActiveTab('compare')}
            onLoadSamples={handleLoadSamples}
            onNotify={notify}
          />
        )}
        {activeTab === 'history' && (
          <PurchaseHistoryView
            purchases={purchases}
            records={records}
            onEditPurchase={setEditingPurchase}
            onDeletePurchase={handleDeletePurchase}
            onDeleteRecord={handleDeleteRecord}
            onInspectComparison={setSelectedRecord}
            onLoadSamplePurchases={handleLoadSamplePurchases}
            onNavigateAddPurchase={() => setActiveTab('purchases')}
            onNotify={notify}
          />
        )}
        {activeTab === 'compare' && (
          <CompareView
            records={records}
            wishlist={wishlist}
            wishlistSeed={compareWishlistSeed}
            onClearWishlistSeed={() => setCompareWishlistSeed(null)}
            onSaveRecord={handleSaveRecord}
            onDeleteRecord={handleDeleteRecord}
            onInspectRecord={setSelectedRecord}
            onNotify={notify}
          />
        )}
        {activeTab === 'wishlist' && (
          <WishlistView
            items={wishlist}
            onAddItem={handleAddWishlist}
            onUpdateItem={handleUpdateWishlist}
            onDeleteItem={handleDeleteWishlist}
            onStartCompare={handleStartCompareFromWishlist}
          />
        )}
        {activeTab === 'analytics' && (
          <AnalyticsView
            records={records}
            purchases={purchases}
            wishlist={wishlist}
            onLoadSamples={handleLoadSamples}
            onNavigate={setActiveTab}
          />
        )}
        {activeTab === 'rights' && (
          <RightsView checkedItems={checkedItems} onToggleCheck={handleToggleChecklist} />
        )}
        {activeTab === 'profile' && (
          <ProfileView
            profile={profile}
            onSaveProfile={handleSaveProfile}
            records={records}
            purchases={purchases}
            wishlist={wishlist}
            checkedItems={checkedItems}
            darkMode={darkMode}
            onToggleTheme={toggleTheme}
            onClearAllData={handleClearAllData}
            onClearCategory={requestClearCategory}
            onRestoreBackup={handleRestoreBackup}
            onNotify={notify}
          />
        )}
      </main>

      <Footer onNavigate={setActiveTab} />

      <RecordDetailModal
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
        onDelete={handleDeleteRecord}
        onNotify={notify}
      />

      {editingPurchase && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Edit ${editingPurchase.productName}`}
          onClick={() => setEditingPurchase(null)}
        >
          <div
            className="modal-panel"
            style={{ maxWidth: 820 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header" style={{ marginBottom: 12 }}>
              <h2 className="page-title" style={{ fontSize: '1.2rem' }}>
                Edit Purchase Record
              </h2>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close edit modal"
                onClick={() => setEditingPurchase(null)}
              >
                <X size={18} />
              </button>
            </div>
            <PurchaseForm
              initialPurchase={editingPurchase}
              onSavePurchase={handleUpdatePurchase}
              onCancel={() => setEditingPurchase(null)}
            />
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(confirmState)}
        title={confirmState?.title}
        message={confirmState?.message}
        confirmLabel={confirmState?.confirmLabel}
        onConfirm={confirmState?.onConfirm}
        onCancel={() => setConfirmState(null)}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
