import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  Award,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { CATEGORIES } from '../data/consumerRights.js';
import {
  calculateOptionMetrics,
  calculatePriceDifferences,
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

export default function CompareView({ onSaveRecord, onNotify }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [notes, setNotes] = useState('');
  const [products, setProducts] = useState(() => [
    createEmptyProduct(0),
    createEmptyProduct(1),
  ]);
  const [error, setError] = useState('');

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
    </div>
  );
}
