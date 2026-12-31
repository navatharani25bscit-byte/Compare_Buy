import { useEffect, useState } from 'react';
import { AlertCircle, Calculator, Plus, RotateCcw, Save } from 'lucide-react';
import { CATEGORIES } from '../data/consumerRights.js';
import { formatINR } from '../utils/comparison.js';

function getTodayIsoDate() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
}

function createInitialValues() {
  return {
    productName: '',
    brand: '',
    category: CATEGORIES[0],
    quantity: '1',
    shop: '',
    date: getTodayIsoDate(),
    price: '',
    discountPercent: '0',
    taxPercent: '18',
    hasInvoice: true,
    notes: '',
  };
}

function calculatePurchaseBreakdown(values) {
  const qty = Number(values.quantity) > 0 ? Number(values.quantity) : 0;
  const unitPrice = Number(values.price) > 0 ? Number(values.price) : 0;
  const discountPct = Math.min(100, Math.max(0, Number(values.discountPercent) || 0));
  const taxPct = Math.min(100, Math.max(0, Number(values.taxPercent) || 0));

  const subtotal = qty * unitPrice;
  const discountAmount = subtotal * (discountPct / 100);
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = taxableAmount * (taxPct / 100);
  const finalAmount = taxableAmount + taxAmount;
  const effectiveUnitCost = qty > 0 ? finalAmount / qty : 0;

  return {
    qty,
    unitPrice,
    discountPct,
    taxPct,
    subtotal,
    discountAmount,
    taxableAmount,
    taxAmount,
    finalAmount,
    effectiveUnitCost,
  };
}

function validatePurchase(values) {
  const errors = {};
  const today = getTodayIsoDate();

  if (!values.productName.trim() || values.productName.trim().length < 2) {
    errors.productName = 'Enter a product name (at least 2 characters).';
  }
  if (!values.brand.trim() || values.brand.trim().length < 2) {
    errors.brand = 'Enter a brand name (at least 2 characters).';
  }
  if (!values.category || !CATEGORIES.includes(values.category)) {
    errors.category = 'Select a valid category.';
  }

  const qty = Number(values.quantity);
  if (!values.quantity.toString().trim() || !Number.isFinite(qty) || qty <= 0) {
    errors.quantity = 'Enter a valid quantity greater than 0.';
  } else if (qty > 10000) {
    errors.quantity = 'Quantity seems unusually high (max 10,000).';
  }

  if (!values.shop.trim() || values.shop.trim().length < 2) {
    errors.shop = 'Enter the shop, store, or platform name.';
  }

  if (!values.date) {
    errors.date = 'Select the purchase date.';
  } else if (values.date > today) {
    errors.date = 'Purchase date cannot be in the future.';
  }

  const price = Number(values.price);
  if (!values.price.toString().trim() || !Number.isFinite(price) || price <= 0) {
    errors.price = 'Enter a valid price greater than ₹0.';
  } else if (price > 100000000) {
    errors.price = 'Price exceeds allowed range.';
  }

  const discountRaw = values.discountPercent.toString().trim();
  if (discountRaw !== '') {
    const discount = Number(discountRaw);
    if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
      errors.discountPercent = 'Discount must be between 0% and 100%.';
    }
  }

  const taxRaw = values.taxPercent.toString().trim();
  if (taxRaw !== '') {
    const tax = Number(taxRaw);
    if (!Number.isFinite(tax) || tax < 0 || tax > 100) {
      errors.taxPercent = 'Tax / GST must be between 0% and 100%.';
    }
  }

  return errors;
}

function toFormValues(initialPurchase) {
  if (!initialPurchase) return createInitialValues();
  return {
    productName: initialPurchase.productName ?? '',
    brand: initialPurchase.brand ?? '',
    category: initialPurchase.category || CATEGORIES[0],
    quantity: String(initialPurchase.quantity ?? '1'),
    shop: initialPurchase.shop ?? '',
    date: initialPurchase.date || getTodayIsoDate(),
    price: initialPurchase.price != null ? String(initialPurchase.price) : '',
    discountPercent:
      initialPurchase.discountPercent != null ? String(initialPurchase.discountPercent) : '0',
    taxPercent: initialPurchase.taxPercent != null ? String(initialPurchase.taxPercent) : '0',
    hasInvoice: Boolean(initialPurchase.hasInvoice),
    notes: initialPurchase.notes ?? '',
  };
}

export default function PurchaseForm({
  onAddPurchase,
  onSavePurchase,
  initialPurchase = null,
  onCancel,
}) {
  const isEditing = Boolean(initialPurchase);
  const [values, setValues] = useState(() => toFormValues(initialPurchase));
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setValues(toFormValues(initialPurchase));
    setTouched({});
    setSubmitted(false);
  }, [initialPurchase]);

  const errors = validatePurchase(values);
  const showError = (field) => (submitted || touched[field]) && errors[field];

  const breakdown = calculatePurchaseBreakdown(values);

  const handleChange = (field, nextValue) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleReset = () => {
    setValues(toFormValues(initialPurchase));
    setTouched({});
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;

    const payload = {
      id: isEditing ? initialPurchase.id : `buy-${Date.now()}`,
      productName: values.productName.trim(),
      brand: values.brand.trim(),
      category: values.category,
      quantity: breakdown.qty,
      shop: values.shop.trim(),
      date: values.date,
      price: breakdown.unitPrice,
      discountPercent: breakdown.discountPct,
      discountAmount: breakdown.discountAmount,
      taxPercent: breakdown.taxPct,
      taxAmount: breakdown.taxAmount,
      subtotal: breakdown.subtotal,
      taxableAmount: breakdown.taxableAmount,
      totalAmount: breakdown.finalAmount,
      effectiveUnitCost: breakdown.effectiveUnitCost,
      hasInvoice: Boolean(values.hasInvoice),
      notes: values.notes.trim(),
      createdAt: isEditing ? initialPurchase.createdAt : new Date().toISOString(),
      updatedAt: isEditing ? new Date().toISOString() : undefined,
    };

    if (isEditing && onSavePurchase) {
      onSavePurchase(payload);
    } else if (onAddPurchase) {
      onAddPurchase(payload);
    }

    if (!isEditing) {
      handleReset();
    }
  };

  return (
    <form className="card stack-md purchase-form" onSubmit={handleSubmit} noValidate>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <span className={`badge ${isEditing ? 'badge-warning' : 'badge-primary'}`} style={{ marginBottom: 6 }}>
            {isEditing ? 'Edit Purchase Entry' : 'Add Purchase Entry'}
          </span>
          <h2 className="card-title">
            {isEditing ? `Update "${initialPurchase.productName}"` : 'Log a New Purchase'}
          </h2>
          <p className="card-muted">
            {isEditing
              ? 'Modify any field below — totals, dashboard charts, and analytics update immediately on save.'
              : 'Record product details with discount and tax (GST) to see the live final amount and calculation breakdown.'}
          </p>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleReset}>
          <RotateCcw size={14} />
          <span>Reset</span>
        </button>
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="pf-product">Product Name *</label>
          <input
            id="pf-product"
            type="text"
            placeholder="e.g., Wireless Earbuds"
            className={showError('productName') ? 'is-invalid' : ''}
            value={values.productName}
            onChange={(e) => handleChange('productName', e.target.value)}
            onBlur={() => handleBlur('productName')}
            aria-invalid={Boolean(showError('productName'))}
          />
          {showError('productName') && (
            <span className="field-error">
              <AlertCircle size={13} /> {errors.productName}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="pf-brand">Brand *</label>
          <input
            id="pf-brand"
            type="text"
            placeholder="e.g., Sony, Samsung, Prestige"
            className={showError('brand') ? 'is-invalid' : ''}
            value={values.brand}
            onChange={(e) => handleChange('brand', e.target.value)}
            onBlur={() => handleBlur('brand')}
            aria-invalid={Boolean(showError('brand'))}
          />
          {showError('brand') && (
            <span className="field-error">
              <AlertCircle size={13} /> {errors.brand}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="pf-category">Category *</label>
          <select
            id="pf-category"
            className={showError('category') ? 'is-invalid' : ''}
            value={values.category}
            onChange={(e) => handleChange('category', e.target.value)}
            onBlur={() => handleBlur('category')}
            aria-invalid={Boolean(showError('category'))}
          >
            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {showError('category') && (
            <span className="field-error">
              <AlertCircle size={13} /> {errors.category}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="pf-quantity">Quantity *</label>
          <input
            id="pf-quantity"
            type="number"
            min="0.01"
            step="1"
            placeholder="1"
            className={showError('quantity') ? 'is-invalid' : ''}
            value={values.quantity}
            onChange={(e) => handleChange('quantity', e.target.value)}
            onBlur={() => handleBlur('quantity')}
            aria-invalid={Boolean(showError('quantity'))}
          />
          {showError('quantity') && (
            <span className="field-error">
              <AlertCircle size={13} /> {errors.quantity}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="pf-shop">Shop / Store *</label>
          <input
            id="pf-shop"
            type="text"
            placeholder="e.g., Croma, RelMart, Amazon India"
            className={showError('shop') ? 'is-invalid' : ''}
            value={values.shop}
            onChange={(e) => handleChange('shop', e.target.value)}
            onBlur={() => handleBlur('shop')}
            aria-invalid={Boolean(showError('shop'))}
          />
          {showError('shop') && (
            <span className="field-error">
              <AlertCircle size={13} /> {errors.shop}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="pf-date">Purchase Date *</label>
          <input
            id="pf-date"
            type="date"
            max={getTodayIsoDate()}
            className={showError('date') ? 'is-invalid' : ''}
            value={values.date}
            onChange={(e) => handleChange('date', e.target.value)}
            onBlur={() => handleBlur('date')}
            aria-invalid={Boolean(showError('date'))}
          />
          {showError('date') && (
            <span className="field-error">
              <AlertCircle size={13} /> {errors.date}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="pf-price">Unit Price (₹) *</label>
          <input
            id="pf-price"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="e.g., 1999.00"
            className={showError('price') ? 'is-invalid' : ''}
            value={values.price}
            onChange={(e) => handleChange('price', e.target.value)}
            onBlur={() => handleBlur('price')}
            aria-invalid={Boolean(showError('price'))}
          />
          {showError('price') && (
            <span className="field-error">
              <AlertCircle size={13} /> {errors.price}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="pf-discount">Discount (%)</label>
          <input
            id="pf-discount"
            type="number"
            min="0"
            max="100"
            step="0.1"
            placeholder="0"
            className={showError('discountPercent') ? 'is-invalid' : ''}
            value={values.discountPercent}
            onChange={(e) => handleChange('discountPercent', e.target.value)}
            onBlur={() => handleBlur('discountPercent')}
            aria-invalid={Boolean(showError('discountPercent'))}
          />
          {showError('discountPercent') && (
            <span className="field-error">
              <AlertCircle size={13} /> {errors.discountPercent}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="pf-tax">Tax / GST (%)</label>
          <input
            id="pf-tax"
            type="number"
            min="0"
            max="100"
            step="0.1"
            placeholder="18"
            className={showError('taxPercent') ? 'is-invalid' : ''}
            value={values.taxPercent}
            onChange={(e) => handleChange('taxPercent', e.target.value)}
            onBlur={() => handleBlur('taxPercent')}
            aria-invalid={Boolean(showError('taxPercent'))}
          />
          {showError('taxPercent') && (
            <span className="field-error">
              <AlertCircle size={13} /> {errors.taxPercent}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor="pf-notes">Notes (optional)</label>
          <input
            id="pf-notes"
            type="text"
            placeholder="Order ID, warranty period, or bill reference"
            value={values.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
          />
        </div>

        <div className="field full">
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={values.hasInvoice}
              onChange={(e) => handleChange('hasInvoice', e.target.checked)}
            />
            <span>Written GST invoice / digital bill saved for this purchase</span>
          </label>
        </div>
      </div>

      {/* Live Calculation Breakdown */}
      <div className="calc-breakdown" aria-live="polite">
        <div className="calc-breakdown-head">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
            <Calculator size={17} color="var(--primary)" />
            <span>Calculation Breakdown</span>
          </span>
          <span className="badge badge-primary">Auto-calculated</span>
        </div>

        <div className="calc-rows">
          <div className="calc-row">
            <span>
              Subtotal ({breakdown.qty} × {formatINR(breakdown.unitPrice)})
            </span>
            <strong>{formatINR(breakdown.subtotal)}</strong>
          </div>
          <div className="calc-row is-discount">
            <span>Discount ({breakdown.discountPct.toFixed(1)}%)</span>
            <strong>−{formatINR(breakdown.discountAmount)}</strong>
          </div>
          <div className="calc-row">
            <span>Taxable Amount</span>
            <strong>{formatINR(breakdown.taxableAmount)}</strong>
          </div>
          <div className="calc-row is-tax">
            <span>Tax / GST ({breakdown.taxPct.toFixed(1)}%)</span>
            <strong>+{formatINR(breakdown.taxAmount)}</strong>
          </div>
          <div className="calc-row is-final">
            <span>
              Final Purchase Amount
              {breakdown.qty > 1 && (
                <small className="calc-unit-note">
                  {' '}
                  ({formatINR(breakdown.effectiveUnitCost)} / unit)
                </small>
              )}
            </span>
            <strong>{formatINR(breakdown.finalAmount)}</strong>
          </div>
        </div>
      </div>

      <div className="form-total-bar">
        <div>
          <span>
            Final Payable: <strong>{formatINR(breakdown.finalAmount)}</strong>
          </span>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {onCancel && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={onCancel}>
              Close
            </button>
          )}
          <button type="submit" className="btn btn-primary btn-sm">
            {isEditing ? <Save size={15} /> : <Plus size={15} />}
            <span>{isEditing ? 'Update Purchase' : 'Save Purchase'}</span>
          </button>
        </div>
      </div>
    </form>
  );
}
