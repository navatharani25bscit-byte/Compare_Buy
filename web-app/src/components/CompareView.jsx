import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  Award,
  Eye,
  FolderOpen,
  Heart,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { CATEGORIES } from '../data/consumerRights.js';
import {
  analyzeComparison,
  calculateOptionMetrics,
  calculatePriceDifferences,
  formatDate,
  formatINR,
} from '../utils/comparison.js';
import ComparisonResultsPanel from './ComparisonResultsPanel.jsx';

const MIN_PRODUCTS = 2;
const MAX_PRODUCTS = 4;

function createEmptyProduct(index) {
  return {
    id: `opt-${Date.now()}-${index}`,
    name: '',
    brand: '',
    seller: '',
    price: '',
    priceBasis: 'total',
    discountPercent: '0',
    gstPercent: '18',
    shippingCost: '0',
    quantity: '1',
    unit: 'piece',
    warrantyMonths: '12',
    returnWindowDays: '10',
    hasInvoice: true,
  };
}

function mapWishlistToProduct(item, index) {
  return {
    id: `wish-cmp-${item.id}-${Date.now()}-${index}`,
    name: item.name || '',
    brand: item.brand || '',
    seller: item.seller || 'Wishlist',
    price: item.targetPrice > 0 ? String(item.targetPrice) : '',
    priceBasis: 'total',
    discountPercent: '0',
    gstPercent: '18',
    shippingCost: '0',
    quantity: '1',
    unit: 'piece',
    warrantyMonths: '12',
    returnWindowDays: '10',
    hasInvoice: true,
  };
}

function createSampleComparison() {
  return {
    title: 'Stainless Steel Electric Kettle (1.5L)',
    category: 'Home Appliances',
    notes: 'Compare authorized retail vs online deals across brand, shop, quantity, and GST.',
    products: [
      {
        id: 'smp-1',
        name: 'RapidBoil 1.5L',
        brand: 'Prestige',
        seller: 'Authorized Brand Store',
        price: '1699',
        discountPercent: '10',
        gstPercent: '18',
        shippingCost: '0',
        quantity: '1',
        unit: 'piece',
        warrantyMonths: '12',
        returnWindowDays: '14',
        hasInvoice: true,
      },
      {
        id: 'smp-2',
        name: 'AquaHeat Pro 1.5L',
        brand: 'Bajaj',
        seller: 'City Electronics Mart',
        price: '1549',
        discountPercent: '5',
        gstPercent: '18',
        shippingCost: '99',
        quantity: '1',
        unit: 'piece',
        warrantyMonths: '12',
        returnWindowDays: '7',
        hasInvoice: true,
      },
      {
        id: 'smp-3',
        name: 'SwiftKettle 1.5L',
        brand: 'Generic',
        seller: 'Unverified Online Seller',
        price: '1299',
        discountPercent: '0',
        gstPercent: '18',
        shippingCost: '149',
        quantity: '1',
        unit: 'piece',
        warrantyMonths: '3',
        returnWindowDays: '0',
        hasInvoice: false,
      },
    ],
  };
}

function ProductColumnCard({
  index,
  product,
  canRemove,
  isWinner,
  onChange,
  onRemove,
}) {
  const label = `Product ${index + 1}`;
  const update = (field, value) => onChange({ ...product, [field]: value });

  return (
    <article className={`card compare-col-card stack-md ${isWinner ? 'is-best' : ''}`}>
      <div className="compare-col-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span className="badge badge-primary">{label}</span>
          {isWinner && (
            <span className="badge badge-success">
              <Award size={12} />
              <span>Best Value</span>
            </span>
          )}
        </div>
        <button
          type="button"
          className="btn btn-danger-soft btn-sm"
          disabled={!canRemove}
          title={canRemove ? `Remove ${label}` : 'At least two products are required'}
          aria-label={`Remove ${label}`}
          onClick={onRemove}
        >
          <Trash2 size={14} />
        </button>
      </div>

      <div className="form-grid">
        <div className="field full">
          <label htmlFor={`${product.id}-name`}>Product Name *</label>
          <input
            id={`${product.id}-name`}
            type="text"
            placeholder="e.g., RapidBoil 1.5L Kettle"
            value={product.name}
            onChange={(e) => update('name', e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor={`${product.id}-brand`}>Brand *</label>
          <input
            id={`${product.id}-brand`}
            type="text"
            placeholder="e.g., Prestige, Bajaj"
            value={product.brand}
            onChange={(e) => update('brand', e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={`${product.id}-seller`}>Shop / Store *</label>
          <input
            id={`${product.id}-seller`}
            type="text"
            placeholder="e.g., Croma, Online Store"
            value={product.seller}
            onChange={(e) => update('seller', e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={`${product.id}-qty`}>Quantity *</label>
          <input
            id={`${product.id}-qty`}
            type="number"
            min="0.01"
            step="0.01"
            value={product.quantity}
            onChange={(e) => update('quantity', e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={`${product.id}-unit`}>Unit</label>
          <input
            id={`${product.id}-unit`}
            type="text"
            placeholder="piece, kg, L"
            value={product.unit}
            onChange={(e) => update('unit', e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={`${product.id}-price`}>
            {product.priceBasis === 'unit' ? 'Unit Price (₹) *' : 'Total Pack Price (₹) *'}
          </label>
          <input
            id={`${product.id}-price`}
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={product.price}
            onChange={(e) => update('price', e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor={`${product.id}-basis`}>Price Basis</label>
          <select
            id={`${product.id}-basis`}
            value={product.priceBasis || 'total'}
            onChange={(e) => update('priceBasis', e.target.value)}
          >
            <option value="total">Pack / Total price</option>
            <option value="unit">Per-unit price</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor={`${product.id}-discount`}>Discount (%)</label>
          <input
            id={`${product.id}-discount`}
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={product.discountPercent}
            onChange={(e) => update('discountPercent', e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={`${product.id}-gst`}>Tax / GST (%)</label>
          <input
            id={`${product.id}-gst`}
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={product.gstPercent}
            onChange={(e) => update('gstPercent', e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={`${product.id}-shipping`}>Shipping / Fee (₹)</label>
          <input
            id={`${product.id}-shipping`}
            type="number"
            min="0"
            step="0.01"
            value={product.shippingCost}
            onChange={(e) => update('shippingCost', e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={`${product.id}-warranty`}>Warranty (mo)</label>
          <input
            id={`${product.id}-warranty`}
            type="number"
            min="0"
            step="1"
            value={product.warrantyMonths}
            onChange={(e) => update('warrantyMonths', e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={`${product.id}-return`}>Return (days)</label>
          <input
            id={`${product.id}-return`}
            type="number"
            min="0"
            step="1"
            value={product.returnWindowDays}
            onChange={(e) => update('returnWindowDays', e.target.value)}
          />
        </div>

        <div className="field full">
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={Boolean(product.hasInvoice)}
              onChange={(e) => update('hasInvoice', e.target.checked)}
            />
            <span>Written GST invoice provided</span>
          </label>
        </div>
      </div>
    </article>
  );
}

export default function CompareView({
  records = [],
  wishlist = [],
  wishlistSeed = null,
  onClearWishlistSeed,
  onSaveRecord,
  onDeleteRecord,
  onInspectRecord,
  onNotify,
}) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [notes, setNotes] = useState('');
  const [products, setProducts] = useState(() => [
    createEmptyProduct(0),
    createEmptyProduct(1),
  ]);
  const [error, setError] = useState('');
  const [recordQuery, setRecordQuery] = useState('');
  const [recordCategory, setRecordCategory] = useState('All');
  const [selectedWishlistIds, setSelectedWishlistIds] = useState([]);

  const filteredSavedRecords = useMemo(() => {
    const q = recordQuery.trim().toLowerCase();
    return records.filter((record) => {
      if (recordCategory !== 'All' && record.category !== recordCategory) return false;
      if (!q) return true;
      const optionTexts = (
        Array.isArray(record.options) && record.options.length > 0
          ? record.options
          : [record.optionA, record.optionB]
      )
        .filter(Boolean)
        .flatMap((opt) => [opt.name, opt.productName, opt.brand, opt.seller]);
      return [record.title, record.category, record.notes, ...optionTexts]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [records, recordQuery, recordCategory]);

  const handleLoadSavedComparison = (record) => {
    const sourceOptions =
      Array.isArray(record.options) && record.options.length >= MIN_PRODUCTS
        ? record.options.slice(0, MAX_PRODUCTS)
        : [record.optionA, record.optionB].filter(Boolean);

    const mapped = sourceOptions.map((opt, idx) => ({
      id: `loaded-${Date.now()}-${idx}`,
      name: opt.productName || opt.name || `Product ${idx + 1}`,
      brand: opt.brand || '',
      seller: opt.seller || '',
      price: opt.price != null ? String(opt.price) : '',
      priceBasis: opt.priceBasis === 'unit' ? 'unit' : 'total',
      discountPercent: opt.discountPercent != null ? String(opt.discountPercent) : '0',
      gstPercent: opt.gstPercent != null ? String(opt.gstPercent) : '0',
      shippingCost: opt.shippingCost != null ? String(opt.shippingCost) : '0',
      quantity: opt.quantity != null ? String(opt.quantity) : '1',
      unit: opt.unit || 'piece',
      warrantyMonths: opt.warrantyMonths != null ? String(opt.warrantyMonths) : '0',
      returnWindowDays: opt.returnWindowDays != null ? String(opt.returnWindowDays) : '0',
      hasInvoice: Boolean(opt.hasInvoice),
    }));

    setTitle(record.title || '');
    setCategory(record.category || CATEGORIES[0]);
    setNotes(record.notes || '');
    setProducts(mapped.length >= MIN_PRODUCTS ? mapped : [createEmptyProduct(0), createEmptyProduct(1)]);
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    onNotify?.(`Loaded "${record.title}" into Compare Studio.`);
  };

  const handleLoadWishlistProducts = (items, mode = 'replace') => {
    const chosen = items.slice(0, MAX_PRODUCTS);
    if (chosen.length === 0) return;

    const mapped = chosen.map(mapWishlistToProduct);
    setProducts((prev) => {
      let nextProducts;
      if (mode === 'append') {
        const filled = prev.filter((p) => p.name.trim() || p.brand.trim() || Number(p.price) > 0);
        nextProducts = [...filled, ...mapped].slice(0, MAX_PRODUCTS);
      } else {
        nextProducts = mapped;
      }
      while (nextProducts.length < MIN_PRODUCTS) {
        nextProducts.push(createEmptyProduct(nextProducts.length));
      }
      return nextProducts;
    });
    setTitle((prev) =>
      prev.trim()
        ? prev
        : chosen.length > 1
          ? `${chosen[0].name} vs ${chosen[1].name}`
          : `${chosen[0].name} Comparison`,
    );
    if (chosen[0]?.category && category === CATEGORIES[0]) {
      setCategory(chosen[0].category);
    }
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    onNotify?.(
      mode === 'append'
        ? `Added ${mapped.length} wishlist product(s) to Compare Studio.`
        : `Loaded ${mapped.length} wishlist product(s) into Compare Studio.`,
    );
  };

  const toggleWishlistSelection = (id) => {
    setSelectedWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  useEffect(() => {
    if (!wishlistSeed || wishlistSeed.length === 0) return;
    handleLoadWishlistProducts(wishlistSeed, 'append');
    setSelectedWishlistIds(wishlistSeed.map((item) => item.id));
    onClearWishlistSeed?.();
  }, [wishlistSeed]);

  const evaluated = useMemo(() => {
    const metrics = products.map((p, idx) => ({
      index: idx,
      label: `Product ${idx + 1}`,
      raw: p,
      ...calculateOptionMetrics(p),
      brand: (p.brand || '').trim(),
      seller: (p.seller || '').trim(),
    }));

    const diffs = calculatePriceDifferences(metrics);
    const minTotal = diffs.minTotal;
    const minUnit = diffs.minUnitPrice;

    const scored = metrics.map((m, i) => {
      let costScore = 0;
      if (minUnit === null || m.effectiveUnitPrice <= 0) {
        costScore = 0;
      } else {
        costScore = (minUnit / m.effectiveUnitPrice) * 60;
      }
      const warrantyScore = (Math.min(m.warrantyMonths, 36) / 36) * 15;
      const returnScore = (Math.min(m.returnWindowDays, 30) / 30) * 15;
      const invoiceScore = m.hasInvoice ? 10 : 0;
      return {
        ...m,
        ...diffs.perItem[i],
        score: Math.round((costScore + warrantyScore + returnScore + invoiceScore) * 10) / 10,
      };
    });

    const hasAnyPrice = metrics.filter((m) => m.totalCost > 0).length >= 2;
    const maxScore = scored.reduce((max, s) => Math.max(max, s.score), -1);
    const winner =
      hasAnyPrice && maxScore > 0
        ? scored.find((s) => Math.abs(s.score - maxScore) < 0.0001)
        : null;

    const maxSpread = diffs.totalSpread;
    const unitSpread = diffs.unitSpread;

    const risks = [];
    for (const m of scored) {
      const displayName = m.name.trim() || m.label;
      if (!m.hasInvoice) risks.push(`${displayName}: no written GST invoice marked.`);
      if (m.returnWindowDays === 0) risks.push(`${displayName}: 0-day return window.`);
    }

    return { scored, winner, minTotal, minUnit, maxSpread, unitSpread, risks, hasAnyPrice };
  }, [products]);

  const handleProductChange = (idx, nextProduct) => {
    setProducts((prev) => prev.map((item, i) => (i === idx ? nextProduct : item)));
  };

  const handleAddProduct = () => {
    if (products.length >= MAX_PRODUCTS) return;
    setProducts((prev) => [...prev, createEmptyProduct(prev.length)]);
  };

  const handleRemoveProduct = (idx) => {
    if (products.length <= MIN_PRODUCTS) return;
    setProducts((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSwapFirstTwo = () => {
    setProducts((prev) => {
      if (prev.length < 2) return prev;
      const copy = [...prev];
      [copy[0], copy[1]] = [copy[1], copy[0]];
      return copy;
    });
  };

  const handleLoadSample = () => {
    const sample = createSampleComparison();
    setTitle(sample.title);
    setCategory(sample.category);
    setNotes(sample.notes);
    setProducts(sample.products);
    setError('');
    onNotify('Loaded 3-product sample comparison.');
  };

  const handleReset = () => {
    setTitle('');
    setCategory(CATEGORIES[0]);
    setNotes('');
    setProducts([createEmptyProduct(0), createEmptyProduct(1)]);
    setError('');
  };

  const handleSave = (event) => {
    event.preventDefault();
    if (!title.trim()) {
      setError('Enter a title for this product comparison.');
      return;
    }
    if (products.length < MIN_PRODUCTS) {
      setError('Add at least two products to compare side by side.');
      return;
    }
    for (let i = 0; i < products.length; i += 1) {
      const p = products[i];
      if (!p.name.trim()) {
        setError(`Enter a product name for Product ${i + 1}.`);
        return;
      }
      const priceNum = Number(p.price);
      if (!Number.isFinite(priceNum) || priceNum <= 0) {
        setError(`Enter a valid positive price for Product ${i + 1}.`);
        return;
      }
      const qtyNum = Number(p.quantity);
      if (!Number.isFinite(qtyNum) || qtyNum <= 0) {
        setError(`Enter a valid quantity (> 0) for Product ${i + 1}.`);
        return;
      }
    }

    setError('');
    const normalized = products.map((p, idx) => ({
      name: p.brand.trim() ? `${p.brand.trim()} ${p.name.trim()}` : p.name.trim() || `Product ${idx + 1}`,
      productName: p.name.trim(),
      brand: p.brand.trim(),
      seller: p.seller.trim(),
      price: Number(p.price),
      priceBasis: p.priceBasis === 'unit' ? 'unit' : 'total',
      discountPercent: Number(p.discountPercent) || 0,
      gstPercent: Number(p.gstPercent) || 0,
      shippingCost: Number(p.shippingCost) || 0,
      quantity: Number(p.quantity) || 1,
      unit: p.unit.trim() || 'unit',
      warrantyMonths: Number(p.warrantyMonths) || 0,
      returnWindowDays: Number(p.returnWindowDays) || 0,
      hasInvoice: Boolean(p.hasInvoice),
    }));

    // Pick top two (or first two) for compatibility with existing dashboards/exports,
    // while also saving the full multi-product list under `options`.
    const ranked = [...evaluated.scored].sort((a, b) => b.score - a.score);
    const optA = normalized[ranked[0]?.index ?? 0];
    const optB = normalized[ranked[1]?.index ?? 1];

    const record = {
      id: `cmp-${Date.now()}`,
      title: title.trim(),
      category,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
      optionA: optA,
      optionB: optB,
      options: normalized,
    };

    onSaveRecord(record);
    onNotify(`Saved comparison "${record.title}" (${normalized.length} products).`);
  };

  return (
    <div className="container stack-lg">
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <span className="feature-eyebrow-tag" style={{ marginBottom: 6 }}>
            <ArrowLeftRight size={12} />
            <span>Side-by-Side Evaluator (2–4 Products)</span>
          </span>
          <h1 className="page-title">Product Comparison</h1>
          <p className="page-subtitle">
            Compare at least two products side by side using brand, shop, quantity, price,
            discount, GST, warranty, return window, and invoice coverage.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button type="button" className="btn btn-gold btn-sm" onClick={handleLoadSample}>
            <Sparkles size={15} />
            <span>Load 3-Product Sample</span>
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleSwapFirstTwo}>
            <ArrowLeftRight size={15} />
            <span>Swap 1 &amp; 2</span>
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={products.length >= MAX_PRODUCTS}
            onClick={handleAddProduct}
          >
            <Plus size={15} />
            <span>Add Product ({products.length}/{MAX_PRODUCTS})</span>
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleReset}>
            <RotateCcw size={15} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <form className="stack-lg" onSubmit={handleSave}>
        {/* Comparison Metadata */}
        <section className="card stack-md">
          <h2 className="card-title">Comparison Details</h2>
          <div className="form-grid meta-3-grid">
            <div className="field">
              <label htmlFor="cmp-title">Comparison Title *</label>
              <input
                id="cmp-title"
                type="text"
                placeholder="e.g., 1.5L Electric Kettle Comparison"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="cmp-category">Category</label>
              <select
                id="cmp-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="cmp-notes">Notes (optional)</label>
              <input
                id="cmp-notes"
                type="text"
                placeholder="Offer validity or screenshot note"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* Wishlist Products — Compare Saved Items Directly */}
        <section className="card stack-md" aria-label="Compare saved wishlist products">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="stat-icon">
                <Heart size={19} />
              </div>
              <div>
                <h2 className="card-title">
                  Wishlist Products for Comparison ({wishlist.length})
                </h2>
                <p className="card-muted">
                  Select saved wishlist products to load their name, brand, and expected price
                  directly into the comparison columns.
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={selectedWishlistIds.length === 0}
                onClick={() =>
                  handleLoadWishlistProducts(
                    wishlist.filter((item) => selectedWishlistIds.includes(item.id)),
                    'replace',
                  )
                }
              >
                <ArrowLeftRight size={14} />
                <span>
                  Compare Selected ({Math.min(selectedWishlistIds.length, MAX_PRODUCTS)})
                </span>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={selectedWishlistIds.length === 0}
                onClick={() =>
                  handleLoadWishlistProducts(
                    wishlist.filter((item) => selectedWishlistIds.includes(item.id)),
                    'append',
                  )
                }
              >
                <Plus size={14} />
                <span>Add to Columns</span>
              </button>
            </div>
          </div>

          {wishlist.length === 0 ? (
            <div className="empty-state">
              <Heart size={38} color="var(--text-muted)" />
              <h3 className="card-title">No wishlist products yet</h3>
              <p className="card-muted">
                Add products with brand and expected price in the Wishlist tab to compare them
                directly here.
              </p>
            </div>
          ) : (
            <div className="history-cards-grid">
              {wishlist.map((item) => {
                const selected = selectedWishlistIds.includes(item.id);
                return (
                  <article
                    key={item.id}
                    className={`card history-card stack-sm wishlist-pick ${selected ? 'is-selected' : ''}`}
                  >
                    <label
                      className="checkbox-row"
                      style={{ alignItems: 'flex-start', gap: 10 }}
                    >
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleWishlistSelection(item.id)}
                        aria-label={`Select ${item.name} for comparison`}
                      />
                      <span style={{ flex: 1, minWidth: 0 }}>
                        <strong>{item.name}</strong>
                        <span
                          className="card-muted"
                          style={{ display: 'block', fontSize: '0.82rem' }}
                        >
                          {item.brand || '—'}
                          {item.seller ? ` · ${item.seller}` : ''}
                        </span>
                      </span>
                      <span className="badge badge-warning">
                        {item.targetPrice > 0 ? formatINR(item.targetPrice) : 'Price TBD'}
                      </span>
                    </label>
                    <div className="history-card-footer">
                      <span className="card-muted" style={{ fontSize: '0.76rem' }}>
                        {item.priority || 'Medium'} priority · {item.category || 'General'}
                      </span>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleLoadWishlistProducts([item], 'append')}
                      >
                        <Plus size={14} />
                        <span>Send to Compare</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Side-by-Side Product Cards */}
        <section
          className={`compare-cols-grid cols-${products.length}`}
          aria-label="Products to compare side by side"
        >
          {products.map((product, index) => (
            <ProductColumnCard
              key={product.id}
              index={index}
              product={product}
              canRemove={products.length > MIN_PRODUCTS}
              isWinner={Boolean(evaluated.winner && evaluated.winner.index === index)}
              onChange={(next) => handleProductChange(index, next)}
              onRemove={() => handleRemoveProduct(index)}
            />
          ))}
        </section>

        {error && (
          <div className="alert alert-danger" role="alert">
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{error}</span>
          </div>
        )}

        {/* Comparison Results Cards & Detailed Table */}
        <ComparisonResultsPanel evaluated={evaluated} />
      </form>

      {/* Saved Previous Comparison Records Manager */}
      <section className="card stack-md" aria-label="Saved product comparison records">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="stat-icon">
              <FolderOpen size={19} />
            </div>
            <div>
              <h2 className="card-title">
                Saved Comparison Records ({filteredSavedRecords.length})
              </h2>
              <p className="card-muted">
                View, search, reload side by side, or delete previous product comparisons.
              </p>
            </div>
          </div>
          <span className="badge badge-primary">{records.length} stored locally</span>
        </div>

        <div className="toolbar" style={{ marginBottom: 0 }}>
          <div className="search-box">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search saved comparisons by title, brand, shop, or notes..."
              value={recordQuery}
              onChange={(e) => setRecordQuery(e.target.value)}
              aria-label="Search saved comparison records"
            />
          </div>
          {(recordQuery || recordCategory !== 'All') && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setRecordQuery('');
                setRecordCategory('All');
              }}
            >
              Clear
            </button>
          )}
        </div>

        <div className="chip-row">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip ${recordCategory === cat ? 'active' : ''}`}
              onClick={() => setRecordCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {filteredSavedRecords.length === 0 ? (
          <div className="empty-state">
            <FolderOpen size={38} color="var(--text-muted)" />
            <h3 className="card-title">
              {records.length === 0
                ? 'No saved comparisons yet'
                : 'No comparisons match your search'}
            </h3>
            <p className="card-muted">
              {records.length === 0
                ? 'Complete the comparison above and click "Save Comparison" to keep a permanent record.'
                : 'Try clearing your search or choosing another category.'}
            </p>
          </div>
        ) : (
          <div className="record-list">
            {filteredSavedRecords.map((record) => {
              const analysis = analyzeComparison(record);
              const count =
                Array.isArray(record.options) && record.options.length > 0
                  ? record.options.length
                  : 2;
              return (
                <article key={record.id} className="record-item">
                  <div className="record-main">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                      <div className="record-title" style={{ marginBottom: 0 }}>
                        {record.title}
                      </div>
                      <span className="badge badge-primary">{record.category}</span>
                      <span
                        className="badge"
                        style={{ background: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                      >
                        {count} products
                      </span>
                    </div>
                    <div className="record-meta">
                      <span>{formatDate(record.createdAt)}</span>
                      <span>
                        A: {analysis.optionA.name} ({formatINR(analysis.optionA.totalCost)})
                      </span>
                      <span>
                        B: {analysis.optionB.name} ({formatINR(analysis.optionB.totalCost)})
                      </span>
                      <span>Spread: {formatINR(analysis.priceDifference)}</span>
                    </div>
                  </div>
                  <div className="record-actions" style={{ flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleLoadSavedComparison(record)}
                    >
                      <Upload size={14} />
                      <span>Load</span>
                    </button>
                    {onInspectRecord && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onInspectRecord(record)}
                      >
                        <Eye size={14} />
                        <span>View</span>
                      </button>
                    )}
                    {onDeleteRecord && (
                      <button
                        type="button"
                        className="btn btn-danger-soft btn-sm"
                        aria-label={`Delete ${record.title}`}
                        onClick={() => onDeleteRecord(record.id, record.title)}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
