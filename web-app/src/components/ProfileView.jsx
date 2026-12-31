import { useState } from 'react';
import { FileJson, Save, ShieldCheck, Trash2, User } from 'lucide-react';
import { exportRecordsAsJson } from '../utils/comparison.js';

export default function ProfileView({
  profile,
  onSaveProfile,
  records,
  wishlist,
  onClearAllData,
  onNotify,
}) {
  const [form, setForm] = useState(profile);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSaveProfile({
      name: form.name.trim() || 'Smart Consumer',
      email: form.email.trim(),
      city: form.city.trim(),
      defaultGst: Number(form.defaultGst) || 18,
    });
    onNotify('Profile preferences saved locally.');
  };

  const handleBackupAll = () => {
    exportRecordsAsJson({
      exportedAt: new Date().toISOString(),
      profile,
      records,
      wishlist,
    });
    onNotify('Full CompareBuy backup exported as JSON.');
  };

  const initials = (form.name || 'SC')
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  return (
    <div className="container stack-lg">
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">Consumer Profile &amp; Settings</h1>
          <p className="page-subtitle">
            Manage your local buyer profile, default comparison preferences, and offline data
            backups.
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
              <span>Wishlist: {wishlist.length}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 8 }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleBackupAll}>
                <FileJson size={15} />
                <span>Export Full Backup (JSON)</span>
              </button>
              <button type="button" className="btn btn-danger-soft btn-sm" onClick={onClearAllData}>
                <Trash2 size={15} />
                <span>Clear Local Data</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
