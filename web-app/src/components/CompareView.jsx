import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  CheckCircle2,
  RotateCcw,
  Save,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES } from '../data/consumerRights.js';
import { CompareBuyLogo } from './CompareBuyLogo.jsx';
import {
  analyzeComparison,
  createEmptyComparison,
  createSampleRecords,
  formatINR,
} from '../utils/comparison.js';

function OptionFields({ side, label, value, onChange }) {
  const update = (field, nextVal) => {
    onChange({ ...value, [field]: nextVal });
  };

  return (
    <div className="card stack-md">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="badge badge-primary">{label}</span>
        <span className="card-muted" style={{ fontSize: '0.78rem' }}>
          Seller &amp; landed cost inputs
        </span>
      </div>

      <div className="form-grid">
        <div className="field full">
          <label htmlFor={`${side}-name`}>Product / Offer Name *</label>
          <input
            id={`${side}-name`}
            type="text"
            placeholder="e.g., AudioPeak ANC (Official Store)"
            value={value.name}
            onChange={(e) => update('name', e.target.value)}
            required
          />
        </div>

        <div className="field full">
          <label htmlFor={`${side}-seller`}>Seller / Platform</label>
          <input
            id={`${side}-seller`}
            type="text"
            placeholder="Store name or marketplace seller"
            value={value.seller}
            onChange={(e) => update('seller', e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={`${side}-price`}>List Price / MRP (₹) *</label>
          <input
            id={`${side}-price`}
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={value.price}
            onChange={(e) => update('price', e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor={`${side}-discount`}>Discount (%)</label>
          <input
            id={`${side}-discount`}
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={value.discountPercent}
            onChange={(e) => update('discountPercent', e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={`${side}-gst`}>GST / Tax (%)</label>
          <input
            id={`${side}-gst`}
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={value.gstPercent}
            onChange={(e) => update('gstPercent', e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={`${side}-shipping`}>Shipping / Handling (₹)</label>
          <input
            id={`${side}-shipping`}
            type="number"
            min="0"
            step="0.01"
            value={value.shippingCost}
            onChange={(e) => update('shippingCost', e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={`${side}-qty`}>Quantity</label>
          <input
            id={`${side}-qty`}
            type="number"
            min="0.01"
            step="0.01"
            value={value.quantity}
            onChange={(e) => update('quantity', e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={`${side}-unit`}>Unit (piece, kg, L)</label>
          <input
            id={`${side}-unit`}
            type="text"
            placeholder="piece"
            value={value.unit}
            onChange={(e) => update('unit', e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={`${side}-warranty`}>Warranty (months)</label>
          <input
            id={`${side}-warranty`}
            type="number"
            min="0"
            step="1"
            value={value.warrantyMonths}
            onChange={(e) => update('warrantyMonths', e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={`${side}-return`}>Return Window (days)</label>
          <input
            id={`${side}-return`}
            type="number"
            min="0"
            step="1"
            value={value.returnWindowDays}
            onChange={(e) => update('returnWindowDays', e.target.value)}
          />
        </div>

        <div className="field full">
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={Boolean(value.hasInvoice)}
              onChange={(e) => update('hasInvoice', e.target.checked)}
            />
            <span>Written GST invoice / digital bill provided by seller</span>
          </label>
        </div>
      </div>
    </div>
  );
}

export default function CompareView({ onSaveRecord, onNotify }) {
  const [draft, setDraft] = useState(createEmptyComparison);
  const [error, setError] = useState('');

  const analysis = useMemo(() => analyzeComparison(draft), [draft]);

  const handleLoadSample = () => {
    const sample = createSampleRecords()[0];
    setDraft({
      title: sample.title,
      category: sample.category,
      notes: sample.notes,
      optionA: { ...sample.optionA },
      optionB: { ...sample.optionB },
    });
    setError('');
    onNotify('Sample comparison loaded for preview.');
  };

  const handleSwap = () => {
    setDraft((prev) => ({
      ...prev,
      optionA: { ...prev.optionB },
      optionB: { ...prev.optionA },
    }));
  };

  const handleReset = () => {
    setDraft(createEmptyComparison());
    setError('');
  };

  const handleSave = (event) => {
    event.preventDefault();
    if (!draft.title.trim()) {
      setError('Please enter a comparison title before saving.');
      return;
    }
    if (!draft.optionA.name.trim() || !draft.optionB.name.trim()) {
      setError('Please enter product names for both Option A and Option B.');
      return;
    }
    const priceA = Number(draft.optionA.price);
    const priceB = Number(draft.optionB.price);
    if (!Number.isFinite(priceA) || priceA <= 0 || !Number.isFinite(priceB) || priceB <= 0) {
      setError('Please enter positive list prices for both options.');
      return;
    }

    setError('');
    const record = {
      id: `cmp-${Date.now()}`,
      title: draft.title.trim(),
      category: draft.category,
      notes: draft.notes.trim(),
      createdAt: new Date().toISOString(),
      optionA: {
        ...draft.optionA,
        name: draft.optionA.name.trim(),
        seller: draft.optionA.seller.trim(),
        price: priceA,
        discountPercent: Number(draft.optionA.discountPercent) || 0,
        gstPercent: Number(draft.optionA.gstPercent) || 0,
        shippingCost: Number(draft.optionA.shippingCost) || 0,
        quantity: Number(draft.optionA.quantity) || 1,
        unit: draft.optionA.unit.trim() || 'unit',
        warrantyMonths: Number(draft.optionA.warrantyMonths) || 0,
        returnWindowDays: Number(draft.optionA.returnWindowDays) || 0,
      },
      optionB: {
        ...draft.optionB,
        name: draft.optionB.name.trim(),
        seller: draft.optionB.seller.trim(),
        price: priceB,
        discountPercent: Number(draft.optionB.discountPercent) || 0,
        gstPercent: Number(draft.optionB.gstPercent) || 0,
        shippingCost: Number(draft.optionB.shippingCost) || 0,
        quantity: Number(draft.optionB.quantity) || 1,
        unit: draft.optionB.unit.trim() || 'unit',
        warrantyMonths: Number(draft.optionB.warrantyMonths) || 0,
        returnWindowDays: Number(draft.optionB.returnWindowDays) || 0,
      },
    };
    onSaveRecord(record);
    onNotify(`Saved "${record.title}" to Purchase Records.`);
  };

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Price Comparison Studio</h1>
          <p className="page-subtitle">
            Compare landed costs (INR), effective unit prices, warranty, return window, and GST
            invoice coverage side by side.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleLoadSample}>
            <Sparkles size={15} />
            <span>Load Sample</span>
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleSwap}>
            <ArrowLeftRight size={15} />
            <span>Swap A/B</span>
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleReset}>
            <RotateCcw size={15} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <form className="compare-layout" onSubmit={handleSave}>
        <div className="stack-md">
          <div className="card stack-md">
            <h2 className="card-title">Comparison Record Metadata</h2>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="cmp-title">Comparison Title *</label>
                <input
                  id="cmp-title"
                  type="text"
                  placeholder="e.g., 55-inch Smart TV or Groundnut Oil"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="cmp-category">Category</label>
                <select
                  id="cmp-category"
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                >
                  {CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field full">
                <label htmlFor="cmp-notes">Notes / Evidence Reminder (optional)</label>
                <textarea
                  id="cmp-notes"
                  rows={2}
                  placeholder="Screenshot date, offer validity, or authorized service center note"
                  value={draft.notes}
                  onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
                />
              </div>
            </div>
          </div>

          <OptionFields
            side="a"
            label="Option A"
            value={draft.optionA}
            onChange={(optionA) => setDraft({ ...draft, optionA })}
          />

          <OptionFields
            side="b"
            label="Option B"
            value={draft.optionB}
            onChange={(optionB) => setDraft({ ...draft, optionB })}
          />

          {error && (
            <div className="alert alert-danger" role="alert">
              <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{error}</span>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
            <button type="submit" className="btn btn-primary">
              <Save size={17} />
              <span>Save Purchase Record</span>
            </button>
          </div>
        </div>

        <aside className="sticky-panel stack-md">
          <div className="card stack-md">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 12,
              }}
            >
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'var(--primary)',
                    marginBottom: 4,
                  }}
                >
                  <CompareBuyLogo size={20} />
                  <span>Live Side-by-Side Result</span>
                </div>
                <h2 className="card-title">
                  {analysis.recommendedSide === 'Tie'
                    ? 'Options are evenly matched'
                    : `Option ${analysis.recommendedSide} recommended`}
                </h2>
              </div>
              <span className="badge badge-success">
                Gap {formatINR(analysis.priceDifference)}
              </span>
            </div>

            <p className="card-muted">{analysis.summaryReason}</p>

            <div className="stack-sm">
              <div className="score-block">
                <div className="score-header">
                  <span>A: {analysis.optionA.name || 'Option A'}</span>
                  <span>{analysis.scoreA.total.toFixed(1)} / 100</span>
                </div>
                <div className="score-track">
                  <div
                    className={`score-fill ${analysis.recommendedSide === 'B' ? 'secondary' : ''}`}
                    style={{ width: `${Math.min(100, analysis.scoreA.total)}%` }}
                  />
                </div>
              </div>

              <div className="score-block">
                <div className="score-header">
                  <span>B: {analysis.optionB.name || 'Option B'}</span>
                  <span>{analysis.scoreB.total.toFixed(1)} / 100</span>
                </div>
                <div className="score-track">
                  <div
                    className={`score-fill ${analysis.recommendedSide === 'A' ? 'secondary' : ''}`}
                    style={{ width: `${Math.min(100, analysis.scoreB.total)}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th className="num">Option A</th>
                    <th className="num">Option B</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>List price</td>
                    <td className="num">{formatINR(analysis.optionA.price)}</td>
                    <td className="num">{formatINR(analysis.optionB.price)}</td>
                  </tr>
                  <tr>
                    <td>Discount</td>
                    <td className="num">-{formatINR(analysis.optionA.discountAmount)}</td>
                    <td className="num">-{formatINR(analysis.optionB.discountAmount)}</td>
                  </tr>
                  <tr>
                    <td>GST</td>
                    <td className="num">+{formatINR(analysis.optionA.gstAmount)}</td>
                    <td className="num">+{formatINR(analysis.optionB.gstAmount)}</td>
                  </tr>
                  <tr>
                    <td>Shipping / fee</td>
                    <td className="num">+{formatINR(analysis.optionA.shippingCost)}</td>
                    <td className="num">+{formatINR(analysis.optionB.shippingCost)}</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Total landed cost</strong>
                    </td>
                    <td className="num">
                      <strong>{formatINR(analysis.optionA.totalCost)}</strong>
                    </td>
                    <td className="num">
                      <strong>{formatINR(analysis.optionB.totalCost)}</strong>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Effective unit cost</strong>
                    </td>
                    <td className="num">
                      <strong>
                        {formatINR(analysis.optionA.effectiveUnitPrice)}/{analysis.optionA.unit}
                      </strong>
                    </td>
                    <td className="num">
                      <strong>
                        {formatINR(analysis.optionB.effectiveUnitPrice)}/{analysis.optionB.unit}
                      </strong>
                    </td>
                  </tr>
                  <tr>
                    <td>Warranty</td>
                    <td className="num">{analysis.optionA.warrantyMonths} mo</td>
                    <td className="num">{analysis.optionB.warrantyMonths} mo</td>
                  </tr>
                  <tr>
                    <td>Return window</td>
                    <td className="num">{analysis.optionA.returnWindowDays} d</td>
                    <td className="num">{analysis.optionB.returnWindowDays} d</td>
                  </tr>
                  <tr>
                    <td>GST invoice</td>
                    <td className="num">{analysis.optionA.hasInvoice ? 'Yes' : 'No'}</td>
                    <td className="num">{analysis.optionB.hasInvoice ? 'Yes' : 'No'}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="card-muted" style={{ fontSize: '0.78rem' }}>
              Score weighting: 60 pts effective unit cost • 15 pts warranty (up to 36 mo) • 15 pts
              return window (up to 30 days) • 10 pts written GST invoice.
            </p>
          </div>

          {analysis.legalRisks.length > 0 ? (
            <div className="alert alert-warning">
              <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <div className="stack-sm" style={{ gap: 4 }}>
                <strong>Documentation &amp; Protection Flags</strong>
                {analysis.legalRisks.map((risk) => (
                  <span key={risk}>{risk}</span>
                ))}
              </div>
            </div>
          ) : (
            <div className="alert alert-info">
              <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                Both options include written invoice marking and return window details. Keep a
                dated screenshot of the listing before checkout.
              </span>
            </div>
          )}
        </aside>
      </form>
    </div>
  );
}
