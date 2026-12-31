import { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Calendar,
  Copy,
  Download,
  Eye,
  FileJson,
  Filter,
  History,
  Pencil,
  Plus,
  ReceiptText,
  RotateCcw,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/consumerRights.js';
import { analyzeComparison, formatDate, formatINR } from '../utils/comparison.js';
import { CompareBuyLogo } from './CompareBuyLogo.jsx';

const SORT_OPTIONS = [
  { value: 'date_desc', label: 'Newest First' },
  { value: 'date_asc', label: 'Oldest First' },
  { value: 'amount_desc', label: 'Highest Amount' },
  { value: 'amount_asc', label: 'Lowest Amount' },
  { value: 'name_asc', label: 'Product Name (A–Z)' },
  { value: 'brand_asc', label: 'Brand / Seller (A–Z)' },
];

export function createSamplePurchases() {
  return [
    {
      id: 'sample-buy-01',
      productName: 'Noise-Cancelling Headphones',
      brand: 'AudioPeak',
      category: 'Electronics',
      quantity: 1,
      shop: 'Authorized Brand Store',
      date: '2026-12-20',
      price: 4499,
      discountPercent: 10,
      discountAmount: 449.9,
      taxPercent: 18,
      taxableAmount: 4049.1,
      taxAmount: 728.84,
      subtotal: 4499,
      totalAmount: 4777.94,
      effectiveUnitCost: 4777.94,
      hasInvoice: true,
      notes: '12-month brand warranty card + GST invoice stored.',
      createdAt: '2026-12-20T10:15:00.000Z',
    },
    {
      id: 'sample-buy-02',
      productName: 'Cold-Pressed Groundnut Oil (5L)',
      brand: 'PureHarvest',
      category: 'Groceries & Essentials',
      quantity: 2,
      shop: 'Local Co-op Mart',
      date: '2026-12-14',
      price: 980,
      discountPercent: 5,
      discountAmount: 98,
      taxPercent: 5,
      taxableAmount: 1862,
      taxAmount: 93.1,
      subtotal: 1960,
      totalAmount: 1955.1,
      effectiveUnitCost: 977.55,
      hasInvoice: true,
      notes: 'Batch checked; printed bill kept for records.',
      createdAt: '2026-12-14T16:40:00.000Z',
    },
    {
      id: 'sample-buy-03',
      productName: 'Stainless Steel Electric Kettle',
      brand: 'BoilPro',
      category: 'Home Appliances',
      quantity: 1,
      shop: 'City Bazaar Outlet',
      date: '2026-12-08',
      price: 1599,
      discountPercent: 12,
      discountAmount: 191.88,
      taxPercent: 18,
      taxableAmount: 1407.12,
      taxAmount: 253.28,
      subtotal: 1599,
      totalAmount: 1660.4,
      effectiveUnitCost: 1660.4,
      hasInvoice: false,
      notes: 'No GST bill issued — keep payment SMS screenshot.',
      createdAt: '2026-12-08T12:10:00.000Z',
    },
  ];
}

function escapeCsv(value) {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function downloadBlob(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function normalizeHistoryItem(entry) {
  if (entry.type === 'purchase') {
    const p = entry.data;
    const qty = Number(p.quantity) || 1;
    const unitPrice = Number(p.price) || 0;
    const subtotal = Number.isFinite(Number(p.subtotal)) ? Number(p.subtotal) : qty * unitPrice;
    const discountPct = Number(p.discountPercent) || 0;
    const discountAmt = Number.isFinite(Number(p.discountAmount))
      ? Number(p.discountAmount)
      : subtotal * (discountPct / 100);
    const taxableAmt = Number.isFinite(Number(p.taxableAmount))
      ? Number(p.taxableAmount)
      : Math.max(0, subtotal - discountAmt);
    const taxPct = Number(p.taxPercent) || 0;
    const taxAmt = Number.isFinite(Number(p.taxAmount))
      ? Number(p.taxAmount)
      : taxableAmt * (taxPct / 100);
    const finalTotal = Number.isFinite(Number(p.totalAmount))
      ? Number(p.totalAmount)
      : taxableAmt + taxAmt;

    return {
      key: `purchase-${p.id}`,
      id: p.id,
      type: 'purchase',
      typeLabel: 'Purchase',
      title: p.productName || 'Untitled Purchase',
      brand: p.brand || '—',
      category: p.category || 'Other',
      shop: p.shop || '—',
      date: p.date || (p.createdAt ? p.createdAt.split('T')[0] : ''),
      timestamp: new Date(p.date || p.createdAt || Date.now()).getTime(),
      quantity: qty,
      unitPrice,
      subtotal,
      discountPercent: discountPct,
      discountAmount: discountAmt,
      taxPercent: taxPct,
      taxableAmount: taxableAmt,
      taxAmount: taxAmt,
      finalAmount: finalTotal,
      hasInvoice: Boolean(p.hasInvoice),
      notes: p.notes || '',
      raw: p,
    };
  }

  const r = entry.data;
  const analysis = analyzeComparison(r);
  const best = analysis.recommendedOption || analysis.optionA;
  const hasBothInvoices = analysis.optionA.hasInvoice && analysis.optionB.hasInvoice;
  const hasAnyInvoice = analysis.optionA.hasInvoice || analysis.optionB.hasInvoice;

  return {
    key: `comparison-${r.id}`,
    id: r.id,
    type: 'comparison',
    typeLabel: 'Comparison',
    title: r.title || 'Untitled Comparison',
    brand: best.name || 'Option A vs B',
    category: r.category || 'Other',
    shop: best.seller || analysis.optionA.seller || analysis.optionB.seller || '—',
    date: r.createdAt ? r.createdAt.split('T')[0] : '',
    timestamp: new Date(r.createdAt || Date.now()).getTime(),
    quantity: best.quantity || 1,
    unitPrice: best.price || 0,
    subtotal: best.price || 0,
    discountPercent: best.discountPercent || 0,
    discountAmount: best.discountAmount || 0,
    taxPercent: best.gstPercent || 0,
    taxableAmount: best.discountedPrice || 0,
    taxAmount: best.gstAmount || 0,
    finalAmount: best.totalCost || 0,
    hasInvoice: hasBothInvoices || hasAnyInvoice,
    invoiceBadge: hasBothInvoices ? 'Both GST' : hasAnyInvoice ? 'Partial GST' : 'No Invoice',
    notes: r.notes || analysis.summaryReason,
    priceGap: analysis.priceDifference,
    recommendedSide: analysis.recommendedSide,
    raw: r,
  };
}

function HistoryDetailModal({ item, onClose, onEdit, onDelete, onNotify }) {
  if (!item) return null;

  const handleCopy = async () => {
    const text = [
      `CompareBuy — Purchase History Record`,
      `Type: ${item.typeLabel}`,
      `Product: ${item.title}`,
      `Brand / Option: ${item.brand}`,
      `Category: ${item.category}`,
      `Shop / Seller: ${item.shop}`,
      `Date: ${formatDate(item.date)}`,
      `Quantity: ${item.quantity}`,
      `Unit Price: ${formatINR(item.unitPrice)}`,
      `Subtotal: ${formatINR(item.subtotal)}`,
      `Discount (${item.discountPercent.toFixed(1)}%): -${formatINR(item.discountAmount)}`,
      `Tax / GST (${item.taxPercent.toFixed(1)}%): +${formatINR(item.taxAmount)}`,
      `Final Amount: ${formatINR(item.finalAmount)}`,
      `Invoice: ${item.invoiceBadge || (item.hasInvoice ? 'GST Invoice Saved' : 'No Invoice')}`,
      item.notes ? `Notes: ${item.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      onNotify('Purchase history details copied.');
    } catch {
      onNotify('Unable to copy in this browser.');
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Purchase details for ${item.title}`}
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
            <CompareBuyLogo size={40} className="cb-logo-shadow" />
            <div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                <span className="badge badge-primary">{item.typeLabel}</span>
                <span className="badge badge-warning">{item.category}</span>
                <span
                  className={`badge ${item.hasInvoice ? 'badge-success' : 'badge-danger'}`}
                >
                  {item.invoiceBadge || (item.hasInvoice ? 'GST Invoice' : 'No Invoice')}
                </span>
              </div>
              <h2 className="page-title" style={{ fontSize: '1.35rem' }}>
                {item.title}
              </h2>
              <p className="card-muted">
                {item.brand} · {item.shop} · {formatDate(item.date)}
              </p>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close details">
            <X size={18} />
          </button>
        </div>

        <div className="stack-md">
          <div className="calc-breakdown">
            <div className="calc-breakdown-head">
              <strong>Price &amp; Tax Breakdown</strong>
              <span className="card-muted">Qty: {item.quantity}</span>
            </div>
            <div className="calc-rows">
              <div className="calc-row">
                <span>
                  Subtotal ({item.quantity} × {formatINR(item.unitPrice)})
                </span>
                <strong>{formatINR(item.subtotal)}</strong>
              </div>
              <div className="calc-row is-discount">
                <span>Discount ({item.discountPercent.toFixed(1)}%)</span>
                <strong>−{formatINR(item.discountAmount)}</strong>
              </div>
              <div className="calc-row">
                <span>Taxable Amount</span>
                <strong>{formatINR(item.taxableAmount)}</strong>
              </div>
              <div className="calc-row is-tax">
                <span>Tax / GST ({item.taxPercent.toFixed(1)}%)</span>
                <strong>+{formatINR(item.taxAmount)}</strong>
              </div>
              <div className="calc-row is-final">
                <span>Final Purchase Amount</span>
                <strong>{formatINR(item.finalAmount)}</strong>
              </div>
            </div>
          </div>

          {item.notes && (
            <div className="card" style={{ padding: 14, background: 'var(--bg-subtle)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.84rem', marginBottom: 4 }}>Notes</div>
              <p className="card-muted">{item.notes}</p>
            </div>
          )}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopy}>
              <Copy size={15} />
              <span>Copy Summary</span>
            </button>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {item.type === 'purchase' && onEdit && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    onClose();
                    onEdit(item.raw);
                  }}
                >
                  <Pencil size={14} />
                  <span>Edit Record</span>
                </button>
              )}
              <button
                type="button"
                className="btn btn-danger-soft btn-sm"
                onClick={() => {
                  onClose();
                  onDelete(item);
                }}
              >
                <Trash2 size={15} />
                <span>Delete Record</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PurchaseHistoryView({
  purchases = [],
  records = [],
  onEditPurchase,
  onDeletePurchase,
  onDeleteRecord,
  onInspectComparison,
  onLoadSamplePurchases,
  onNavigateAddPurchase,
  onNotify,
}) {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('date_desc');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [shopFilter, setShopFilter] = useState('All');
  const [invoiceFilter, setInvoiceFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  const allItems = useMemo(() => {
    const merged = [
      ...purchases.map((data) => normalizeHistoryItem({ type: 'purchase', data })),
      ...records.map((data) => normalizeHistoryItem({ type: 'comparison', data })),
    ];
    return merged;
  }, [purchases, records]);

  const uniqueShops = useMemo(() => {
    const set = new Set();
    for (const item of allItems) {
      if (item.shop && item.shop !== '—') set.add(item.shop);
    }
    return ['All', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [allItems]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = allItems.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
      if (shopFilter !== 'All' && item.shop !== shopFilter) return false;
      if (invoiceFilter === 'with' && !item.hasInvoice) return false;
      if (invoiceFilter === 'without' && item.hasInvoice) return false;
      if (dateFrom && item.date && item.date < dateFrom) return false;
      if (dateTo && item.date && item.date > dateTo) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.shop.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q)
      );
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      switch (sortBy) {
        case 'date_asc':
          return a.timestamp - b.timestamp;
        case 'amount_desc':
          return b.finalAmount - a.finalAmount;
        case 'amount_asc':
          return a.finalAmount - b.finalAmount;
        case 'name_asc':
          return a.title.localeCompare(b.title);
        case 'brand_asc':
          return a.brand.localeCompare(b.brand);
        case 'date_desc':
        default:
          return b.timestamp - a.timestamp;
      }
    });
    return sorted;
  }, [allItems, search, sortBy, typeFilter, categoryFilter, shopFilter, invoiceFilter, dateFrom, dateTo]);

  const totalSpentShown = filteredItems.reduce((sum, item) => sum + item.finalAmount, 0);
  const totalDiscountShown = filteredItems.reduce((sum, item) => sum + item.discountAmount, 0);
  const totalTaxShown = filteredItems.reduce((sum, item) => sum + item.taxAmount, 0);
  const invoicedCount = filteredItems.filter((item) => item.hasInvoice).length;

  const hasActiveFilters =
    search.trim() !== '' ||
    typeFilter !== 'all' ||
    categoryFilter !== 'All' ||
    shopFilter !== 'All' ||
    invoiceFilter !== 'all' ||
    dateFrom !== '' ||
    dateTo !== '' ||
    sortBy !== 'date_desc';

  const resetFilters = () => {
    setSearch('');
    setSortBy('date_desc');
    setTypeFilter('all');
    setCategoryFilter('All');
    setShopFilter('All');
    setInvoiceFilter('all');
    setDateFrom('');
    setDateTo('');
  };

  const handleDelete = (item) => {
    if (item.type === 'purchase') {
      onDeletePurchase?.(item.id, item.title);
    } else {
      onDeleteRecord?.(item.id, item.title);
    }
  };

  const handleExportCsv = () => {
    if (filteredItems.length === 0) return;
    const header = [
      'Type',
      'Date',
      'Product',
      'Brand/Option',
      'Category',
      'Shop/Seller',
      'Quantity',
      'Unit Price (INR)',
      'Subtotal (INR)',
      'Discount %',
      'Discount (INR)',
      'Tax %',
      'Tax (INR)',
      'Final Amount (INR)',
      'Invoice',
      'Notes',
    ];
    const rows = filteredItems.map((item) =>
      [
        item.typeLabel,
        item.date,
        item.title,
        item.brand,
        item.category,
        item.shop,
        item.quantity,
        item.unitPrice.toFixed(2),
        item.subtotal.toFixed(2),
        item.discountPercent.toFixed(1),
        item.discountAmount.toFixed(2),
        item.taxPercent.toFixed(1),
        item.taxAmount.toFixed(2),
        item.finalAmount.toFixed(2),
        item.hasInvoice ? 'Yes' : 'No',
        item.notes,
      ]
        .map(escapeCsv)
        .join(','),
    );
    downloadBlob([header.join(','), ...rows].join('\n'), 'comparebuy-purchase-history.csv', 'text/csv;charset=utf-8;');
    onNotify(`Exported ${filteredItems.length} history record(s) to CSV.`);
  };

  const handleExportJson = () => {
    if (filteredItems.length === 0) return;
    downloadBlob(
      JSON.stringify(filteredItems.map((item) => item.raw), null, 2),
      'comparebuy-purchase-history.json',
      'application/json;charset=utf-8;',
    );
    onNotify(`Exported ${filteredItems.length} history record(s) to JSON.`);
  };

  return (
    <div className="container stack-lg">
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <span className="feature-eyebrow-tag" style={{ marginBottom: 6 }}>
            <History size={12} />
            <span>Saved Records Archive</span>
          </span>
          <h1 className="page-title">Purchase History</h1>
          <p className="page-subtitle">
            Browse every logged purchase and saved comparison with product details, search,
            sorting, multi-criteria filters, and export tools.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {allItems.length === 0 && onLoadSamplePurchases && (
            <button type="button" className="btn btn-gold btn-sm" onClick={onLoadSamplePurchases}>
              <Sparkles size={15} />
              <span>Load Samples</span>
            </button>
          )}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={filteredItems.length === 0}
            onClick={handleExportCsv}
          >
            <Download size={15} />
            <span>CSV</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={filteredItems.length === 0}
            onClick={handleExportJson}
          >
            <FileJson size={15} />
            <span>JSON</span>
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={onNavigateAddPurchase}
          >
            <Plus size={15} />
            <span>Add Purchase</span>
          </button>
        </div>
      </div>

      {/* Live History Summary Stats */}
      <section className="stats-grid" style={{ marginBottom: 0 }}>
        <div className="card stat-card dash-kpi dash-kpi--teal">
          <div className="stat-icon">
            <ShoppingBag size={19} />
          </div>
          <div className="stat-value">{filteredItems.length}</div>
          <div className="stat-label">Matching records</div>
          <div className="kpi-meta">of {allItems.length} saved total</div>
        </div>
        <div className="card stat-card dash-kpi dash-kpi--indigo">
          <div className="stat-icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
            <Tag size={19} />
          </div>
          <div className="stat-value">{formatINR(totalSpentShown)}</div>
          <div className="stat-label">Final amount total</div>
          <div className="kpi-meta">incl. discounts &amp; tax</div>
        </div>
        <div className="card stat-card dash-kpi dash-kpi--green">
          <div className="stat-icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
            <ReceiptText size={19} />
          </div>
          <div className="stat-value">{formatINR(totalDiscountShown)}</div>
          <div className="stat-label">Discounts captured</div>
          <div className="kpi-meta">GST paid: {formatINR(totalTaxShown)}</div>
        </div>
        <div className="card stat-card dash-kpi dash-kpi--gold">
          <div className="stat-icon" style={{ background: 'var(--gold-soft)', color: 'var(--gold)' }}>
            <Store size={19} />
          </div>
          <div className="stat-value">
            {invoicedCount} / {filteredItems.length}
          </div>
          <div className="stat-label">With invoice proof</div>
          <div className="kpi-meta">{uniqueShops.length - 1} unique shop(s)</div>
        </div>
      </section>

      {/* Search, Sort & Filter Toolbar */}
      <section className="card stack-md">
        <div className="history-filter-head">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
            <Filter size={17} color="var(--primary)" />
            <span>Search, Sort &amp; Filter</span>
          </div>
          {hasActiveFilters && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={resetFilters}>
              <RotateCcw size={14} />
              <span>Clear Filters</span>
            </button>
          )}
        </div>

        <div className="history-controls-grid">
          <div className="search-box" style={{ minWidth: 0 }}>
            <Search size={17} />
            <input
              type="search"
              placeholder="Search product, brand, shop, category, or notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search purchase history"
            />
          </div>

          <div className="field">
            <label htmlFor="hist-sort" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <ArrowUpDown size={13} /> Sort By
            </label>
            <select
              id="hist-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="hist-type">Record Type</label>
            <select
              id="hist-type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="all">All Records</option>
              <option value="purchase">Logged Purchases</option>
              <option value="comparison">Comparisons</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="hist-shop">Shop / Seller</label>
            <select
              id="hist-shop"
              value={shopFilter}
              onChange={(e) => setShopFilter(e.target.value)}
            >
              {uniqueShops.map((shop) => (
                <option key={shop} value={shop}>
                  {shop}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="hist-invoice">Invoice Status</label>
            <select
              id="hist-invoice"
              value={invoiceFilter}
              onChange={(e) => setInvoiceFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="with">With Invoice</option>
              <option value="without">Without Invoice</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="hist-from" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Calendar size={13} /> From Date
            </label>
            <input
              id="hist-from"
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="hist-to" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Calendar size={13} /> To Date
            </label>
            <input
              id="hist-to"
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
            />
          </div>
        </div>

        <div className="chip-row">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`chip ${categoryFilter === cat ? 'active' : ''}`}
              onClick={() => setCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Results List */}
      <section className="history-cards-grid">
        {filteredItems.length === 0 ? (
          <div className="card empty-state" style={{ gridColumn: '1 / -1' }}>
            <History size={42} color="var(--text-muted)" />
            <h2 className="card-title">
              {allItems.length === 0 ? 'No purchase history yet' : 'No matching history records'}
            </h2>
            <p className="card-muted">
              {allItems.length === 0
                ? 'Log a purchase in the Purchase form or load sample entries to explore search, sort, and filters.'
                : 'Try clearing a filter or broadening your search term.'}
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
              {allItems.length === 0 ? (
                <>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={onNavigateAddPurchase}
                  >
                    <Plus size={15} />
                    <span>Log First Purchase</span>
                  </button>
                  {onLoadSamplePurchases && (
                    <button
                      type="button"
                      className="btn btn-gold btn-sm"
                      onClick={onLoadSamplePurchases}
                    >
                      <Sparkles size={15} />
                      <span>Load Sample History</span>
                    </button>
                  )}
                </>
              ) : (
                <button type="button" className="btn btn-secondary btn-sm" onClick={resetFilters}>
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        ) : (
          filteredItems.map((item) => (
            <article key={item.key} className="card history-card stack-sm">
              <div className="history-card-top">
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                    <span className={`badge ${item.type === 'purchase' ? 'badge-primary' : 'badge-warning'}`}>
                      {item.typeLabel}
                    </span>
                    <span className="badge badge-primary" style={{ background: 'var(--bg-subtle)', color: 'var(--text-muted)' }}>
                      {item.category}
                    </span>
                  </div>
                  <h3 className="card-title history-card-title">{item.title}</h3>
                  <p className="card-muted" style={{ fontSize: '0.82rem' }}>
                    {item.brand} · {item.shop}
                  </p>
                </div>
                <div className="history-amount-box">
                  <small>Final</small>
                  <strong>{formatINR(item.finalAmount)}</strong>
                </div>
              </div>

              <div className="history-meta-grid">
                <div>
                  <small>Date</small>
                  <span>{formatDate(item.date)}</span>
                </div>
                <div>
                  <small>Qty × Price</small>
                  <span>
                    {item.quantity} × {formatINR(item.unitPrice)}
                  </span>
                </div>
                <div>
                  <small>Discount</small>
                  <span style={{ color: 'var(--success)' }}>
                    {item.discountPercent.toFixed(1)}% (−{formatINR(item.discountAmount)})
                  </span>
                </div>
                <div>
                  <small>Tax / GST</small>
                  <span style={{ color: 'var(--warning)' }}>
                    {item.taxPercent.toFixed(1)}% (+{formatINR(item.taxAmount)})
                  </span>
                </div>
              </div>

              {item.notes && (
                <p className="card-muted history-card-note">{item.notes}</p>
              )}

              <div className="history-card-footer">
                <span className={`badge ${item.hasInvoice ? 'badge-success' : 'badge-danger'}`}>
                  {item.invoiceBadge || (item.hasInvoice ? 'GST Invoice' : 'No Invoice')}
                </span>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {item.type === 'purchase' && onEditPurchase && (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      aria-label={`Edit ${item.title}`}
                      onClick={() => onEditPurchase(item.raw)}
                    >
                      <Pencil size={14} />
                      <span>Edit</span>
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() =>
                      item.type === 'comparison' && onInspectComparison
                        ? onInspectComparison(item.raw)
                        : setSelectedItem(item)
                    }
                  >
                    <Eye size={14} />
                    <span>Details</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger-soft btn-sm"
                    aria-label={`Delete ${item.title}`}
                    onClick={() => handleDelete(item)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </section>

      <HistoryDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onEdit={onEditPurchase}
        onDelete={handleDelete}
        onNotify={onNotify}
      />
    </div>
  );
}
