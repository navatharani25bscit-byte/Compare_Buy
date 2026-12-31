import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import DashboardView from './components/DashboardView.jsx';
import CompareView from './components/CompareView.jsx';
import RecordsView, { RecordDetailModal } from './components/RecordsView.jsx';
import RightsView from './components/RightsView.jsx';
import Footer from './components/Footer.jsx';
import { createSampleRecords } from './utils/comparison.js';

const STORAGE_KEYS = {
  records: 'comparebuy_web_records_v1',
  theme: 'comparebuy_web_theme_v1',
  checklist: 'comparebuy_web_checklist_v1',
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
  const [activeTab, setActiveTab] = useState('dashboard');
  const [records, setRecords] = useState(() => readStorage(STORAGE_KEYS.records, []));
  const [darkMode, setDarkMode] = useState(() => readStorage(STORAGE_KEYS.theme, false));
  const [checkedItems, setCheckedItems] = useState(() => readStorage(STORAGE_KEYS.checklist, []));
  const [selectedRecord, setSelectedRecord] = useState(null);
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

  const handleDeleteRecord = (id) => {
    setRecords((prev) => prev.filter((item) => item.id !== id));
    notify('Purchase record deleted.');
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

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
      />

      <main className="main-content">
        {activeTab === 'dashboard' && (
          <DashboardView
            records={records}
            onNavigate={setActiveTab}
            onLoadSamples={handleLoadSamples}
            onInspectRecord={setSelectedRecord}
          />
        )}
        {activeTab === 'compare' && (
          <CompareView onSaveRecord={handleSaveRecord} onNotify={notify} />
        )}
        {activeTab === 'records' && (
          <RecordsView
            records={records}
            onDeleteRecord={handleDeleteRecord}
            onInspectRecord={setSelectedRecord}
            onNavigateCompare={() => setActiveTab('compare')}
            onLoadSamples={handleLoadSamples}
            onNotify={notify}
          />
        )}
        {activeTab === 'rights' && (
          <RightsView checkedItems={checkedItems} onToggleCheck={handleToggleChecklist} />
        )}
      </main>

      <Footer onNavigate={setActiveTab} />

      <RecordDetailModal
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
        onDelete={handleDeleteRecord}
        onNotify={notify}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
