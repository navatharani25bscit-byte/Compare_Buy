import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  ClipboardCopy,
  Download,
  FileText,
  PhoneCall,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { formatINR } from '../utils/comparison.js';

const ISSUE_TYPES = [
  'Overcharging',
  'Defective Product',
  'Misleading Advertisement',
  'Incorrect Billing',
  'Unfair Trade Practice',
  'Delayed or Non-Delivery',
  'Warranty / Return Refusal',
  'Other Consumer Grievance',
];

const RESOLUTIONS = [
  'Full Refund',
  'Repair',
  'Replacement',
  'Corrected GST Invoice',
  'Refund of Excess Charged Amount',
  'Compensation for Loss',
];

const EVIDENCE_OPTIONS = [
  'GSTInvoice',
  'Order confirmation / listing screenshot',
  'Payment receipt / bank statement',
  'Delivery label / courier tracking',
  'Photos or unboxing video of defect',
  'Chat or email correspondence with seller',
];

const INITIAL_FORM = {
  product: '',
  brand: '',
  shop: '',
  purchaseDate: '',
  orderNumber: '',
  amountPaid: '',
  issueType: ISSUE_TYPES[0],
  issueDetails: '',
  resolution: RESOLUTIONS[0],
  consumerName: '',
  contact: '',
  evidence: [],
};

function formatDisplayDate(isoDate) {
  if (!isoDate) return 'Not specified';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });
}

function buildDraft(values) {
  const today = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  const amount = Number(values.amountPaid);
  const lines = [
    `Date: ${today}`,
    '',
    `To,`,
    `The Grievance Officer`,
    `${values.shop.trim() || '[Shop / Seller / Platform Name]'}`,
    '',
    `Subject: ${values.issueType} – Formal Consumer Complaint regarding ${
      values.product.trim() || '[Product / Service]'
    }`,
    '',
    'Dear Sir / Madam,',
    '',
    `I am writing to formally register a complaint under the Consumer Protection Act, 2019 regarding a purchase made from your establishment. The details are as follows:`,
    '',
    `1. Product / Service: ${values.product.trim() || '[Product / Service Name]'}${
      values.brand.trim() ? ` (Brand / Model: ${values.brand.trim()})` : ''
    }`,
    `2. Shop / Seller / Platform: ${values.shop.trim() || '[Shop / Seller Name]'}`,
    `3. Date of Purchase: ${formatDisplayDate(values.purchaseDate)}`,
    `4. Order / Invoice Number: ${values.orderNumber.trim() || '[Not provided]'}`,
    `5. Amount Paid: ${Number.isFinite(amount) && amount > 0 ? formatINR(amount) : '[Not specified]'}`,
    `6. Nature of Issue: ${values.issueType}`,
    '',
    'Description of the issue:',
    values.issueDetails.trim() || '[Describe what happened, when you noticed it, and communication so far]',
    '',
    `Supporting evidence enclosed: ${
      values.evidence.length > 0 ? values.evidence.join('; ') : '[List invoices, screenshots, photos, or chat records]'
    }`,
    '',
    `Requested resolution: ${values.resolution}. Kindly acknowledge this complaint in writing and resolve it within 15 days of receipt.`,
    '',
    'If the matter is not resolved satisfactorily, I will escalate this complaint to the National Consumer Helpline (1915 / consumerhelpline.gov.in) and, if necessary, file a formal complaint via e-Jagriti before the appropriate Consumer Commission under the Consumer Protection Act, 2019.',
    '',
    'Thank you.',
    '',
    values.consumerName.trim() || '[Your Name]',
    values.contact.trim() || '[Contact Number / Email]',
  ];
  return lines.join('\n');
}

export default function ComplaintDraftGenerator() {
  const [values, setValues] = useState(INITIAL_FORM);
  const [generated, setGenerated] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const canGenerate = useMemo(
    () => Boolean(values.product.trim() && values.shop.trim() && values.issueDetails.trim()),
    [values],
  );

  const update = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setCopied(false);
  };

  const toggleEvidence = (item) => {
    setValues((prev) => ({
      ...prev,
      evidence: prev.evidence.includes(item)
        ? prev.evidence.filter((entry) => entry !== item)
        : [...prev.evidence, item],
    }));
  };

  const handleGenerate = (event) => {
    event.preventDefault();
    if (!canGenerate) {
      setError('Fill in the product, shop, and issue details before generating your draft.');
      return;
    }
    setError('');
    setGenerated(buildDraft(values));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!generated) return;
    try {
      await navigator.clipboard.writeText(generated);
      setCopied(true);
    } catch {
      setError('Clipboard unavailable. Select the text below and copy it manually.');
    }
  };

  const handleDownload = () => {
    if (!generated) return;
    const blob = new Blob([generated], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `comparebuy-complaint-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setValues(INITIAL_FORM);
    setGenerated('');
    setError('');
    setCopied(false);
  };

  return (
    <section className="card stack-md" aria-label="Complaint draft generator">
      <div>
        <span className="feature-eyebrow-tag" style={{ marginBottom: 6 }}>
          <FileText size={12} />
          <span>Ready-to-Send Complaint Letter</span>
        </span>
        <h2 className="section-heading" style={{ marginBottom: 4 }}>
          Complaint Draft Generator
        </h2>
        <p className="card-muted" style={{ marginBottom: 0 }}>
          Enter your product, shop, purchase, and issue details to draft a written complaint for the
          seller or Grievance Officer, with National Consumer Helpline escalation language included.
        </p>
      </div>

      <form className="stack-md" onSubmit={handleGenerate} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="cd-product">Product / Service Name *</label>
            <input
              id="cd-product"
              type="text"
              placeholder="e.g., 1.5 Ton Inverter AC"
              value={values.product}
              onChange={(e) => update('product', e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="cd-brand">Brand / Model</label>
            <input
              id="cd-brand"
              type="text"
              placeholder="e.g., LG TS-Q19HNZE"
              value={values.brand}
              onChange={(e) => update('brand', e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="cd-shop">Shop / Seller / Platform *</label>
            <input
              id="cd-shop"
              type="text"
              placeholder="e.g., Croma or Online Marketplace"
              value={values.shop}
              onChange={(e) => update('shop', e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="cd-date">Purchase Date</label>
            <input
              id="cd-date"
              type="date"
              value={values.purchaseDate}
              onChange={(e) => update('purchaseDate', e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="cd-order">Order / Invoice Number</label>
            <input
              id="cd-order"
              type="text"
              placeholder="e.g., INV-2026-1042"
              value={values.orderNumber}
              onChange={(e) => update('orderNumber', e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="cd-amount">Amount Paid (₹)</label>
            <input
              id="cd-amount"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g., 32500"
              value={values.amountPaid}
              onChange={(e) => update('amountPaid', e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="cd-issue-type">Issue Type</label>
            <select
              id="cd-issue-type"
              value={values.issueType}
              onChange={(e) => update('issueType', e.target.value)}
            >
              {ISSUE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="cd-resolution">Desired Resolution</label>
            <select
              id="cd-resolution"
              value={values.resolution}
              onChange={(e) => update('resolution', e.target.value)}
            >
              {RESOLUTIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="field full">
            <label htmlFor="cd-details">Issue Details *</label>
            <textarea
              id="cd-details"
              rows={4}
              placeholder="Describe what went wrong, the price or billing difference, and any prior communication with the seller..."
              value={values.issueDetails}
              onChange={(e) => update('issueDetails', e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="cd-name">Your Name</label>
            <input
              id="cd-name"
              type="text"
              placeholder="Full name"
              value={values.consumerName}
              onChange={(e) => update('consumerName', e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="cd-contact">Contact (Phone / Email)</label>
            <input
              id="cd-contact"
              type="text"
              placeholder="Phone number or email"
              value={values.contact}
              onChange={(e) => update('contact', e.target.value)}
            />
          </div>
        </div>

        <div className="stack-sm">
          <div className="card-muted" style={{ fontWeight: 600, fontSize: '0.86rem' }}>
            Evidence you have ready
          </div>
          <div className="two-col">
            {EVIDENCE_OPTIONS.map((item) => (
              <label key={item} className="checkbox-row">
                <input
                  type="checkbox"
                  checked={values.evidence.includes(item)}
                  onChange={() => toggleEvidence(item)}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>

        {error && (
          <div className="alert alert-danger" role="alert">
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{error}</span>
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="submit" className="btn btn-primary btn-sm" disabled={!canGenerate}>
            <Sparkles size={15} />
            <span>Generate Complaint Draft</span>
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleReset}>
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        </div>
      </form>

      {generated && (
        <div className="stack-md">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <h3 className="card-title" style={{ marginBottom: 0 }}>
              Your Complaint Draft
            </h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={handleCopy}>
                {copied ? <Check size={14} /> : <ClipboardCopy size={14} />}
                <span>{copied ? 'Copied' : 'Copy Draft'}</span>
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleDownload}>
                <Download size={14} />
                <span>Download .txt</span>
              </button>
            </div>
          </div>
          <pre className="complaint-draft-text">{generated}</pre>
        </div>
      )}

      <div className="nch-resources">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <div className="stat-icon">
            <PhoneCall size={18} />
          </div>
          <div>
            <h3 className="card-title" style={{ marginBottom: 2 }}>
              Official National Consumer Helpline (NCH) Resources
            </h3>
            <p className="card-muted" style={{ marginBottom: 0 }}>
              Free pre-litigation grievance registration and mediation by the Government of India.
            </p>
          </div>
        </div>
        <div className="nch-resource-grid">
          <div>
            <strong>Toll-free Helpline</strong>
            <span>1915 / 1800-11-4000</span>
          </div>
          <div>
            <strong>WhatsApp</strong>
            <span>+91 8800001915</span>
          </div>
          <div>
            <strong>Online Portal</strong>
            <a href="https://consumerhelpline.gov.in" target="_blank" rel="noreferrer">
              consumerhelpline.gov.in
            </a>
          </div>
          <div>
            <strong>Service Hours</strong>
            <span>8:00 AM – 8:00 PM (excluding national holidays)</span>
          </div>
          <div>
            <strong>Formal e-Filing</strong>
            <a href="https://e-jagriti.gov.in" target="_blank" rel="noreferrer">
              e-jagriti.gov.in
            </a>
          </div>
          <div>
            <strong>Keep Ready</strong>
            <span>Complaint draft, GST invoice, payment proof, and photos</span>
          </div>
        </div>
      </div>
    </section>
  );
}
