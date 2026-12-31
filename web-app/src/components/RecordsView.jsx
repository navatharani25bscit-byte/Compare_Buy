import { useMemo, useState } from 'react';
import {
  Copy,
  Download,
  FileJson,
  FolderOpen,
  Pencil,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/consumerRights.js';
import { CompareBuyLogo } from './CompareBuyLogo.jsx';
import PurchaseForm from './PurchaseForm.jsx';
import {
  analyzeComparison,
  buildPlainTextSummary,
  exportRecordsAsCsv,
  exportRecordsAsJson,
  formatDate,
  formatINR,
} from '../utils/comparison.js';

export function RecordDetailModal({ record, onClose, onDelete, onNotify }) {
  if (!record) return null;
  const analysis = analyzeComparison(record);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextSummary(record));
      onNotify('Comparison summary copied to clipboard.');
    } catch {
      onNotify('Unable to access clipboard in this browser context.');
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${record.title}`}
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
            <CompareBuyLogo size={38} className="cb-logo-shadow" />
            <div>
              <div className="badge badge-primary" style={{ marginBottom: 6 }}>
                {record.category}
              </div>
              <h2 className="page-title" style={{ fontSize: '1.35rem' }}>
                {record.title}
              </h2>
              <p className="card-muted">Saved on {formatDate(record.createdAt)}</p>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <div className="stack-md">
          <div className="alert alert-info">
            <div>
              <strong>Recommendation: </strong>
              {analysis.summaryReason} (Price gap: {formatINR(analysis.priceDifference)})
            </div>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Field</th>
                  <th className="num">Option A</th>
                  <th className="num">Option B</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Product</td>
                  <td className="num">{analysis.optionA.name}</td>
                  <td className="num">{analysis.optionB.name}</td>
                </tr>
                <tr>
                  <td>Seller</td>
                  <td className="num">{analysis.optionA.seller || '—'}</td>
                  <td className="num">{analysis.optionB.seller || '—'}</td>
                </tr>
                <tr>
                  <td>Total landed cost</td>
                  <td className="num">
                    <strong>{formatINR(analysis.optionA.totalCost)}</strong>
                  </td>
                  <td className="num">
                    <strong>{formatINR(analysis.optionB.totalCost)}</strong>
                  </td>
                </tr>
                <tr>
                  <td>Effective unit cost</td>
                  <td className="num">
                    {formatINR(analysis.optionA.effectiveUnitPrice)} / {analysis.optionA.unit}
                  </td>
                  <td className="num">
                    {formatINR(analysis.optionB.effectiveUnitPrice)} / {analysis.optionB.unit}
                  </td>
                </tr>
                <tr>
                  <td>Warranty</td>
                  <td className="num">{analysis.optionA.warrantyMonths} mo</td>
                  <td className="num">{analysis.optionB.warrantyMonths} mo</td>
                </tr>
                <tr>
                  <td>Return window</td>
                  <td className="num">{analysis.optionA.returnWindowDays} days</td>
                  <td className="num">{analysis.optionB.returnWindowDays} days</td>
                </tr>
                <tr>
                  <td>GST invoice</td>
                  <td className="num">{analysis.optionA.hasInvoice ? 'Yes' : 'No'}</td>
                  <td className="num">{analysis.optionB.hasInvoice ? 'Yes' : 'No'}</td>
                </tr>
                <tr>
                  <td>Value score</td>
                  <td className="num">{analysis.scoreA.total.toFixed(1)} / 100</td>
                  <td className="num">{analysis.scoreB.total.toFixed(1)} / 100</td>
                </tr>
              </tbody>
            </table>
          </div>

          {record.notes?.trim() && (
            <div className="card" style={{ padding: 14, background: 'var(--bg-subtle)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.84rem', marginBottom: 4 }}>Notes</div>
              <p className="card-muted">{record.notes}</p>
            </div>
          )}

          {analysis.legalRisks.length > 0 && (
            <div className="alert alert-warning">
              <div className="stack-sm" style={{ gap: 4 }}>
                <strong>Legal Readiness Warnings</strong>
                {analysis.legalRisks.map((risk) => (
                  <span key={risk}>{risk}</span>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopy}>
              <Copy size={15} />
              <span>Copy Text Summary</span>
            </button>
            <button
              type="button"
              className="btn btn-danger-soft btn-sm"
              onClick={() => {
                onDelete(record.id);
                onClose();
              }}
            >
              <Trash2 size={15} />
              <span>Delete Record</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RecordsView({
  records,
  purchases = [],
  onAddPurchase,
  onEditPurchase,
  onDeletePurchase,
  onDeleteRecord,
  onInspectRecord,
  onNavigateCompare,
  onLoadSamples,
  onNotify,
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [invoiceOnly, setInvoiceOnly] = useState(false);
  const [showForm, setShowForm] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return records.filter((record) => {
      if (category !== 'All' && record.category !== category) return false;
      if (invoiceOnly && !(record.optionA.hasInvoice && record.optionB.hasInvoice)) {
        return false;
      }
      if (!q) return true;
      return (
        record.title.toLowerCase().includes(q) ||
        record.optionA.name.toLowerCase().includes(q) ||
        record.optionB.name.toLowerCase().includes(q) ||
        (record.optionA.seller || '').toLowerCase().includes(q) ||
        (record.optionB.seller || '').toLowerCase().includes(q)
      );
    });
  }, [records, query, category, invoiceOnly]);

  const filteredPurchases = useMemo(() => {
    const q = query.trim().toLowerCase();
    return purchases.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (invoiceOnly && !item.hasInvoice) return false;
      if (!q) return true;
      return (
        item.productName.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.shop.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [purchases, query, category, invoiceOnly]);

  const totalPurchaseSpend = filteredPurchases.reduce(
    (sum, item) => sum + (Number(item.totalAmount) || Number(item.price) * Number(item.quantity)),
    0,
  );

  const handleExportCsv = () => {
    if (filtered.length === 0) return;
    exportRecordsAsCsv(filtered);
    onNotify(`Exported ${filtered.length} record(s) to CSV.`);
  };

  const handleExportJson = () => {
    if (filtered.length === 0) return;
    exportRecordsAsJson(filtered);
    onNotify(`Exported ${filtered.length} record(s) to JSON.`);
  };

  return (
    <div className="container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Purchase Records</h1>
          <p className="page-subtitle">
            Search, filter, inspect, and export your saved consumer comparison logs.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={filtered.length === 0}
            onClick={handleExportCsv}
          >
            <Download size={15} />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={filtered.length === 0}
            onClick={handleExportJson}
          >
            <FileJson size={15} />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => setShowForm((prev) => !prev)}
          >
            <Plus size={15} />
            <span>{showForm ? 'Hide Form' : 'Add Purchase'}</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onNavigateCompare}
          >
            <span>New Comparison</span>
          </button>
        </div>
      </div>

      {showForm && onAddPurchase && (
        <div style={{ marginBottom: 20 }}>
          <PurchaseForm
            onAddPurchase={onAddPurchase}
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      {purchases.length > 0 && (
        <div className="card stack-md" style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <ShoppingBag size={19} color="var(--primary)" />
              <div>
                <h2 className="card-title">Logged Purchases ({filteredPurchases.length})</h2>
                <p className="card-muted">Total shown: {formatINR(totalPurchaseSpend)}</p>
              </div>
            </div>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Product</th>
                  <th>Brand</th>
                  <th>Category</th>
                  <th>Shop</th>
                  <th className="num">Qty</th>
                  <th className="num">Unit Price</th>
                  <th className="num">Discount</th>
                  <th className="num">Tax / GST</th>
                  <th className="num">Final Total</th>
                  <th>Invoice</th>
                  <th className="num">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredPurchases.map((item) => (
                  <tr key={item.id}>
                    <td>{formatDate(item.date)}</td>
                    <td>
                      <strong>{item.productName}</strong>
                    </td>
                    <td>{item.brand}</td>
                    <td>{item.category}</td>
                    <td>{item.shop}</td>
                    <td className="num">{item.quantity}</td>
                    <td className="num">{formatINR(item.price)}</td>
                    <td className="num">
                      {item.discountPercent ? `${item.discountPercent}%` : '0%'}
                    </td>
                    <td className="num">
                      {item.taxPercent ? `${item.taxPercent}%` : '0%'}
                    </td>
                    <td className="num">
                      <strong>{formatINR(item.totalAmount)}</strong>
                    </td>
                    <td>
                      <span className={`badge ${item.hasInvoice ? 'badge-success' : 'badge-warning'}`}>
                        {item.hasInvoice ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td className="num">
                      <div style={{ display: 'inline-flex', gap: 6 }}>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          aria-label={`Edit ${item.productName}`}
                          onClick={() => onEditPurchase?.(item)}
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger-soft btn-sm"
                          aria-label={`Delete ${item.productName}`}
                          onClick={() => onDeletePurchase?.(item.id, item.productName)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="card stack-md">
        <div className="toolbar" style={{ marginBottom: 0 }}>
          <div className="search-box">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search by title, product name, or seller..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <label className="checkbox-row" style={{ background: 'var(--bg)' }}>
            <input
              type="checkbox"
              checked={invoiceOnly}
              onChange={(e) => setInvoiceOnly(e.target.checked)}
            />
            <span>Both have GST invoice</span>
          </label>
        </div>

        <div className="chip-row">
          {['All', ...CATEGORIES].map((item) => (
            <button
              key={item}
              type="button"
              className={`chip ${category === item ? 'active' : ''}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <FolderOpen size={40} color="var(--text-muted)" />
            <h3 className="card-title">
              {records.length === 0 ? 'No saved purchase records yet' : 'No matching records'}
            </h3>
            <p className="card-muted">
              {records.length === 0
                ? 'Start a price comparison or load sample records to see how documentation works.'
                : 'Try adjusting your search query or filters.'}
            </p>
            {records.length === 0 && (
              <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={onNavigateCompare}
                >
                  Create Comparison
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={onLoadSamples}>
                  Load Samples
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="record-list">
            {filtered.map((record) => {
              const analysis = analyzeComparison(record);
              return (
                <div key={record.id} className="record-item">
                  <div className="record-main">
                    <div className="record-title">{record.title}</div>
                    <div className="record-meta">
                      <span>{record.category}</span>
                      <span>{formatDate(record.createdAt)}</span>
                      <span>
                        A: {formatINR(analysis.optionA.totalCost)} vs B:{' '}
                        {formatINR(analysis.optionB.totalCost)}
                      </span>
                      <span>
                        Invoices: {analysis.optionA.hasInvoice ? 'A✓' : 'A✗'}{' '}
                        {analysis.optionB.hasInvoice ? 'B✓' : 'B✗'}
                      </span>
                    </div>
                  </div>
                  <div className="record-actions">
                    <span
                      className={`badge ${
                        analysis.recommendedSide === 'Tie' ? 'badge-primary' : 'badge-success'
                      }`}
                    >
                      {analysis.recommendedSide === 'Tie'
                        ? 'Tie'
                        : `Option ${analysis.recommendedSide}`}
                    </span>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onInspectRecord(record)}
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger-soft btn-sm"
                      aria-label={`Delete ${record.title}`}
                      onClick={() => onDeleteRecord(record.id, record.title)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
