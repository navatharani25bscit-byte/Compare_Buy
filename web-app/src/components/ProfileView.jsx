import { useRef, useState } from 'react';
import {
  Database,
  Download,
  FileJson,
  Moon,
  RotateCcw,
  Save,
  ShieldCheck,
  Sun,
  Trash2,
  Upload,
  User,
} from 'lucide-react';
import { exportRecordsAsJson } from '../utils/comparison.js';

export default function ProfileView({
  profile,
  onSaveProfile,
  records,
  purchases = [],
  wishlist,
  checkedItems = [],
  darkMode,
  onToggleTheme,
  onClearAllData,
  onClearCategory,
  onRestoreBackup,
  onNotify,
}) {
  const [form, setForm] = useState(profile);
  const [importError, setImportError] = useState('');
  const fileInputRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSaveProfile({
      name: form.name.trim() || 'Smart Consumer',
      email: form.email.trim(),
      city: form.city.trim(),
      defaultGst: Number(form.defaultGst) || 18,
      defaultWarrantyMonths: Number(form.defaultWarrantyMonths) || 12,
      defaultReturnDays: Number(form.defaultReturnDays) || 10,
      requireInvoice: Boolean(form.requireInvoice),
    });
    onNotify('Profile preferences saved locally.');
  };

  const handleBackupAll = () => {
    exportRecordsAsJson({
      exportedAt: new Date().toISOString(),
      profile,
      records,
      purchases,
      wishlist,
      checkedItems,
    });
    onNotify('Full CompareBuy backup exported as JSON.');
  };

  const handleImportFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setImportError('');
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object') {
        throw new Error('Backup file must contain a JSON object.');
      }
      const hasKnownKeys = ['records', 'purchases', 'wishlist', 'checkedItems', 'profile'].some(
        (key) => key in parsed,
      );
      if (!hasKnownKeys) {
        throw new Error('No CompareBuy data found in this file.');
      }
      onRestoreBackup(parsed);
    } catch (error) {
      setImportError(error.message || 'Could not read the selected backup file.');
    } finally {
      event.target.value = '';
    }
  };

  const initials = (form.name || 'SC')
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  const savedCategories = [
    { key: 'records', label: 'Comparison Records', count: records.length },
    { key: 'purchases', label: 'Purchase History', count: purchases.length },
    { key: 'wishlist', label: 'Wishlist Items', count: wishlist.length },
    { key: 'checklist', label: 'Checklist Selections', count: checkedItems.length },
  ];

  return (
    <div className="container stack-lg">
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">Consumer Profile &amp; Settings</h1>
          <p className="page-subtitle">
            Manage your local buyer profile, comparison preferences, and saved data backups.
          </p>
        </div>
      </div>

      <div className="two-col">
        <form className="card stack-md" onSubmit={handleSubmit}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div className="profile-avatar">{initials || <User size={22} />}</div>
            <div>
              <h2 className="card-title">{form.name || 'Smart Consumer'}</h2>
              <p className="card-muted">{form.city || 'India'} · Stored offline on this device</p>
            </div>
          </div>

          <div>
            <h3 className="card-title" style={{ fontSize: '0.96rem', marginBottom: 8 }}>
              User Information
            </h3>
            <div className="form-grid">
              <div className="field full">
                <label htmlFor="prof-name">Display Name</label>
                <input
                  id="prof-name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="field full">
                <label htmlFor="prof-email">Email (for personal backup reference)</label>
                <input
                  id="prof-email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="prof-city">City / State</label>
                <input
                  id="prof-city"
                  type="text"
                  placeholder="e.g., Coimbatore, TN"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="card-title" style={{ fontSize: '0.96rem', marginBottom: 8 }}>
              Comparison Preferences
            </h3>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="prof-gst">Default GST (%)</label>
                <input
                  id="prof-gst"
                  type="number"
                  min="0"
                  max="100"
                  step="0.5"
                  value={form.defaultGst}
                  onChange={(e) => setForm({ ...form, defaultGst: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="prof-warranty">Default Warranty (months)</label>
                <input
                  id="prof-warranty"
                  type="number"
                  min="0"
                  max="120"
                  step="1"
                  value={form.defaultWarrantyMonths}
                  onChange={(e) => setForm({ ...form, defaultWarrantyMonths: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="prof-return">Default Return Window (days)</label>
                <input
                  id="prof-return"
                  type="number"
                  min="0"
                  max="365"
                  step="1"
                  value={form.defaultReturnDays}
                  onChange={(e) => setForm({ ...form, defaultReturnDays: e.target.value })}
                />
              </div>
              <div className="field" style={{ justifyContent: 'flex-end' }}>
                <label className="checkbox-row" htmlFor="prof-invoice">
                  <input
                    id="prof-invoice"
                    type="checkbox"
                    checked={Boolean(form.requireInvoice)}
                    onChange={(e) => setForm({ ...form, requireInvoice: e.target.checked })}
                  />
                  <span>Prefer sellers with written GST invoice</span>
                </label>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-primary btn-sm">
              <Save size={15} />
              <span>Save Profile</span>
            </button>
          </div>
        </form>

        <div className="stack-md">
          <div className="card stack-sm">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShieldCheck size={18} color="var(--primary)" />
              <h2 className="card-title">Privacy &amp; Data Control</h2>
            </div>
            <p className="card-muted" style={{ lineHeight: 1.6 }}>
              CompareBuy does not upload your purchase records, wishlist items, or profile to any
              external server. Everything stays in your browser&apos;s local storage.
            </p>
            <div className="record-meta" style={{ paddingTop: 4 }}>
              <span>Records: {records.length}</span>
              <span>Purchases: {purchases.length}</span>
              <span>Wishlist: {wishlist.length}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 8 }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleBackupAll}>
                <FileJson size={15} />
                <span>Export Full Backup (JSON)</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={15} />
                <span>Restore Backup</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                style={{ display: 'none' }}
                onChange={handleImportFile}
              />
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={onToggleTheme}
              >
                {darkMode ? <Sun size={15} /> : <Moon size={15} />}
                <span>{darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
              </button>
              <button type="button" className="btn btn-danger-soft btn-sm" onClick={onClearAllData}>
                <Trash2 size={15} />
                <span>Clear Local Data</span>
              </button>
            </div>
            {importError && <div className="alert alert-danger">{importError}</div>}
          </div>

          <div className="card stack-md">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Database size={18} color="var(--primary)" />
              <h2 className="card-title">Saved Data Management</h2>
            </div>
            <div className="stack-sm">
              {savedCategories.map((category) => (
                <div key={category.key} className="saved-data-row">
                  <div>
                    <strong>{category.label}</strong>
                    <span className="card-muted">{category.count} saved locally</span>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <span className="badge badge-primary">{category.count}</span>
                    <button
                      type="button"
                      className="btn btn-danger-soft btn-sm"
                      disabled={category.count === 0}
                      onClick={() => onClearCategory?.(category.key, category.label)}
                    >
                      <Trash2 size={13} />
                      <span>Clear</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <p className="card-muted" style={{ marginBottom: 0, fontSize: '0.82rem' }}>
              Use Export Full Backup before clearing or reinstalling, then Restore Backup to bring
              your information back on this device.
            </p>
          </div>

          <div className="card stack-sm">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <RotateCcw size={18} color="var(--primary)" />
              <h2 className="card-title">How Your Data Is Stored</h2>
            </div>
            <p className="card-muted" style={{ marginBottom: 0, lineHeight: 1.6 }}>
              Purchases, comparison records, wishlist items, checklist selections, and profile
              preferences are saved automatically to browser localStorage as you use CompareBuy.
              Your data persists across refreshes and browser restarts on this device.
            </p>
            <div className="record-meta" style={{ paddingTop: 4 }}>
              <span><Download size={12} /> JSON backup available</span>
              <span><Upload size={12} /> Restore supported</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
