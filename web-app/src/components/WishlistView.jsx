import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  Heart,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Search,
  Trash2,
} from 'lucide-react';
import { CATEGORIES } from '../data/consumerRights.js';
import { formatDate, formatINR, roundCurrency } from '../utils/comparison.js';

function createInitialForm() {
  return {
    name: '',
    brand: '',
    category: CATEGORIES[0],
    targetPrice: '',
    seller: '',
    priority: 'Medium',
    notes: '',
  };
}

function validateWishlist(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Enter a product name (at least 2 characters).';
  }
  if (!values.brand.trim() || values.brand.trim().length < 2) {
    errors.brand = 'Enter a brand name (at least 2 characters).';
  }
  const priceStr = values.targetPrice.toString().trim();
  if (priceStr !== '') {
    const price = Number(priceStr);
    if (!Number.isFinite(price) || price <= 0) {
      errors.targetPrice = 'Expected price must be greater than ₹0.';
    } else if (price > 100000000) {
      errors.targetPrice = 'Expected price exceeds allowed range.';
    }
  }
  return errors;
}

export default function WishlistView({
  items = [],
  onAddItem,
  onUpdateItem,
  onDeleteItem,
  onStartCompare,
}) {
  const [values, setValues] = useState(createInitialForm);
  const [editingId, setEditingId] = useState(null);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');

  const isEditing = editingId !== null;
  const errors = validateWishlist(values);
  const showError = (field) => (submitted || touched[field]) && errors[field];

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (priorityFilter !== 'All' && item.priority !== priorityFilter) return false;
      if (!q) return true;
      return [item.name, item.brand, item.category, item.seller, item.notes]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [items, search, priorityFilter]);

  const totalExpectedBudget = filteredItems.reduce(
    (sum, item) => sum + (Number(item.targetPrice) || 0),
    0,
  );
  const highPriorityCount = items.filter((item) => item.priority === 'High').length;

  const resetForm = () => {
    setValues(createInitialForm());
    setEditingId(null);
    setTouched({});
    setSubmitted(false);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setValues({
      name: item.name || '',
      brand: item.brand || '',
      category: item.category || CATEGORIES[0],
      targetPrice: item.targetPrice > 0 ? String(item.targetPrice) : '',
      seller: item.seller || '',
      priority: item.priority || 'Medium',
      notes: item.notes || '',
    });
    setTouched({});
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;

    const existing = isEditing ? items.find((item) => item.id === editingId) : null;
    const payload = {
      id: isEditing ? editingId : `wish-${Date.now()}`,
      name: values.name.trim(),
      brand: values.brand.trim(),
      category: values.category,
      targetPrice: values.targetPrice.toString().trim()
        ? roundCurrency(values.targetPrice)
        : 0,
      seller: values.seller.trim(),
      priority: values.priority,
      notes: values.notes.trim(),
      createdAt: existing?.createdAt || new Date().toISOString(),
      updatedAt: isEditing ? new Date().toISOString() : undefined,
    };

    if (isEditing && onUpdateItem) {
      onUpdateItem(payload);
    } else if (onAddItem) {
      onAddItem(payload);
    }
    resetForm();
  };

  return (
    <div className="container stack-lg">
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <span className="feature-eyebrow-tag" style={{ marginBottom: 6 }}>
            <Heart size={12} />
            <span>Price Watch &amp; Planned Buys</span>
          </span>
          <h1 className="page-title">Wishlist &amp; Price Watch</h1>
          <p className="page-subtitle">
            Add, edit, and remove products you plan to buy with brand, expected price (₹),
            priority, and personal notes.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span className="badge badge-primary">
            <Heart size={13} />
            <span>{items.length} saved</span>
          </span>
          <span className="badge badge-warning">
            <span>Budget: {formatINR(totalExpectedBudget)}</span>
          </span>
          {highPriorityCount > 0 && (
            <span className="badge badge-danger">
              <span>{highPriorityCount} high priority</span>
            </span>
          )}
        </div>
      </div>

      {/* Add / Edit Wishlist Form */}
      <form className="card stack-md purchase-form" onSubmit={handleSubmit} noValidate>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div>
            <span
              className={`badge ${isEditing ? 'badge-warning' : 'badge-primary'}`}
              style={{ marginBottom: 6 }}
            >
              {isEditing ? 'Editing Wishlist Product' : 'New Wishlist Item'}
            </span>
            <h2 className="card-title">
              {isEditing ? `Edit "${values.name || 'Product'}"` : 'Add Product to Wishlist'}
            </h2>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={resetForm}>
            <RotateCcw size={14} />
            <span>{isEditing ? 'Cancel Edit' : 'Reset'}</span>
          </button>
        </div>

        <div className="form-grid">
          <div className="field">
            <label htmlFor="wish-name">Product Name *</label>
            <input
              id="wish-name"
              type="text"
              placeholder="e.g., 1.5 Ton Inverter AC"
              className={showError('name') ? 'is-invalid' : ''}
              value={values.name}
              onChange={(e) => setValues({ ...values, name: e.target.value })}
              onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
              aria-invalid={Boolean(showError('name'))}
            />
            {showError('name') && (
              <span className="field-error">
                <AlertCircle size={13} /> {errors.name}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="wish-brand">Brand *</label>
            <input
              id="wish-brand"
              type="text"
              placeholder="e.g., LG, Daikin, Sony"
              className={showError('brand') ? 'is-invalid' : ''}
              value={values.brand}
              onChange={(e) => setValues({ ...values, brand: e.target.value })}
              onBlur={() => setTouched((prev) => ({ ...prev, brand: true }))}
              aria-invalid={Boolean(showError('brand'))}
            />
            {showError('brand') && (
              <span className="field-error">
                <AlertCircle size={13} /> {errors.brand}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="wish-target">Expected Price (₹)</label>
            <input
              id="wish-target"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g., 32500"
              className={showError('targetPrice') ? 'is-invalid' : ''}
              value={values.targetPrice}
              onChange={(e) => setValues({ ...values, targetPrice: e.target.value })}
              onBlur={() => setTouched((prev) => ({ ...prev, targetPrice: true }))}
              aria-invalid={Boolean(showError('targetPrice'))}
            />
            {showError('targetPrice') && (
              <span className="field-error">
                <AlertCircle size={13} /> {errors.targetPrice}
              </span>
            )}
          </div>

          <div className="field">
            <label htmlFor="wish-category">Category</label>
            <select
              id="wish-category"
              value={values.category}
              onChange={(e) => setValues({ ...values, category: e.target.value })}
            >
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="wish-seller">Preferred Shop / Store</label>
            <input
              id="wish-seller"
              type="text"
              placeholder="Official store or marketplace"
              value={values.seller}
              onChange={(e) => setValues({ ...values, seller: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="wish-priority">Priority</label>
            <select
              id="wish-priority"
              value={values.priority}
              onChange={(e) => setValues({ ...values, priority: e.target.value })}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div className="field full">
            <label htmlFor="wish-notes">Notes (warranty, festival sale, specs)</label>
            <textarea
              id="wish-notes"
              rows={2}
              placeholder="e.g., Check 10-year compressor warranty, GST invoice required before payment"
              value={values.notes}
              onChange={(e) => setValues({ ...values, notes: e.target.value })}
            />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          {isEditing && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={resetForm}>
              Cancel
            </button>
          )}
          <button type="submit" className="btn btn-primary btn-sm">
            {isEditing ? <Save size={15} /> : <Plus size={15} />}
            <span>{isEditing ? 'Update Wishlist Item' : 'Add to Wishlist'}</span>
          </button>
        </div>
      </form>

      {/* Wishlist Listing with Search & Priority Filter */}
      <section className="card stack-md">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div>
            <h2 className="card-title">Saved Wishlist Products ({filteredItems.length})</h2>
            <p className="card-muted">
              Total expected budget: <strong>{formatINR(totalExpectedBudget)}</strong>
            </p>
          </div>
        </div>

        <div className="toolbar" style={{ marginBottom: 0 }}>
          <div className="search-box">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search wishlist by product, brand, shop, or notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="chip-row">
            {['All', 'High', 'Medium', 'Low'].map((p) => (
              <button
                key={p}
                type="button"
                className={`chip ${priorityFilter === p ? 'active' : ''}`}
                onClick={() => setPriorityFilter(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="empty-state">
            <Heart size={38} color="var(--text-muted)" />
            <h3 className="card-title">
              {items.length === 0 ? 'Your wishlist is empty' : 'No matching wishlist items'}
            </h3>
            <p className="card-muted">
              {items.length === 0
                ? 'Add products with brand, expected price, and notes to plan smarter purchases.'
                : 'Try clearing your search or priority filter.'}
            </p>
          </div>
        ) : (
          <div className="history-cards-grid">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className={`card history-card stack-sm ${editingId === item.id ? 'is-editing' : ''}`}
              >
                <div className="history-card-top">
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                      <span
                        className={`badge ${
                          item.priority === 'High'
                            ? 'badge-danger'
                            : item.priority === 'Medium'
                              ? 'badge-warning'
                              : 'badge-primary'
                        }`}
                      >
                        {item.priority}
                      </span>
                      <span
                        className="badge"
                        style={{ background: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                      >
                        {item.category}
                      </span>
                    </div>
                    <h3 className="card-title history-card-title">{item.name}</h3>
                    <p className="card-muted" style={{ fontSize: '0.82rem' }}>
                      Brand: <strong>{item.brand || '—'}</strong>
                      {item.seller ? ` · ${item.seller}` : ''}
                    </p>
                  </div>
                  <div className="history-amount-box">
                    <small>Expected</small>
                    <strong>
                      {item.targetPrice > 0 ? formatINR(item.targetPrice) : 'Not set'}
                    </strong>
                  </div>
                </div>

                {item.notes && <p className="card-muted history-card-note">{item.notes}</p>}

                <div className="history-card-footer">
                  <span className="card-muted" style={{ fontSize: '0.76rem' }}>
                    {item.updatedAt
                      ? `Updated ${formatDate(item.updatedAt)}`
                      : `Added ${formatDate(item.createdAt)}`}
                  </span>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onStartCompare?.(item)}
                    >
                      <ArrowLeftRight size={14} />
                      <span>Compare</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      aria-label={`Edit ${item.name}`}
                      onClick={() => handleEdit(item)}
                    >
                      <Pencil size={14} />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger-soft btn-sm"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => onDeleteItem(item.id, item.name)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
