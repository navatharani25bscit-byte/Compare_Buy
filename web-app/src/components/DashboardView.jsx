import {
  ArrowLeftRight,
  FolderOpen,
  IndianRupee,
  ReceiptText,
  Scale,
  ShieldCheck,
  TrendingUp,
  ChevronRight,
  PhoneCall,
} from 'lucide-react';
import { analyzeComparison, formatDate, formatINR } from '../utils/comparison.js';

export default function DashboardView({
  records,
  onNavigate,
  onLoadSamples,
  onInspectRecord,
}) {
  const analyzed = records.map((record) => ({
    record,
    analysis: analyzeComparison(record),
  }));

  const totalIdentifiedSavings = analyzed.reduce(
    (sum, item) => sum + item.analysis.priceDifference,
    0,
  );
  const invoicesDocumented = analyzed.filter(
    (item) => item.analysis.optionA.hasInvoice || item.analysis.optionB.hasInvoice,
  ).length;
  const avgBestScore =
    analyzed.length > 0
      ? analyzed.reduce(
          (sum, item) =>
            sum + Math.max(item.analysis.scoreA.total, item.analysis.scoreB.total),
          0,
        ) / analyzed.length
      : 0;

  const recent = analyzed.slice(0, 4);

  return (
    <div className="container">
      <section className="hero">
        <div>
          <div className="hero-badge">
            <Scale size={14} />
            <span>Consumer Protection Act, 2019</span>
          </div>
          <h1>Compare real costs, keep proof, know your rights.</h1>
          <p>
            Lack of accessible awareness about consumer purchase comparison records leads to
            hidden charges and poor buying decisions. Compare landed prices in INR side by side,
            save verifiable records offline, and follow lawful next steps under Indian consumer
            law.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-light"
              onClick={() => onNavigate('compare')}
            >
              <ArrowLeftRight size={17} />
              <span>Start Price Comparison</span>
            </button>
            <button
              type="button"
              className="btn btn-ghost-light"
              onClick={() => onNavigate('rights')}
            >
              <ShieldCheck size={17} />
              <span>Explore Indian Rights</span>
            </button>
          </div>
        </div>

        <aside className="hero-helpline" aria-label="National Consumer Helpline">
          <div className="hero-helpline-label">
            <PhoneCall size={13} style={{ display: 'inline', marginRight: 6 }} />
            National Consumer Helpline (India)
          </div>
          <div className="hero-helpline-number">1915</div>
          <p style={{ fontSize: '0.86rem', color: 'rgba(255,255,255,0.86)' }}>
            Toll-free pre-litigation support (8 AM–8 PM, except national holidays). WhatsApp:
            +91 8800001915 or file formally via{' '}
            <a
              href="https://e-jagriti.gov.in"
              target="_blank"
              rel="noreferrer"
              style={{ color: '#bae6fd', fontWeight: 600 }}
            >
              e-jagriti.gov.in
            </a>
            .
          </p>
        </aside>
      </section>

      <section className="stats-grid" aria-label="Comparison metrics">
        <div className="card stat-card">
          <div className="stat-icon">
            <FolderOpen size={19} />
          </div>
          <div className="stat-value">{records.length}</div>
          <div className="stat-label">Saved purchase records</div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon">
            <IndianRupee size={19} />
          </div>
          <div className="stat-value">{formatINR(totalIdentifiedSavings)}</div>
          <div className="stat-label">Total price gap identified</div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon">
            <ReceiptText size={19} />
          </div>
          <div className="stat-value">
            {invoicesDocumented} / {records.length || 0}
          </div>
          <div className="stat-label">Records with GST invoice noted</div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon">
            <TrendingUp size={19} />
          </div>
          <div className="stat-value">
            {records.length > 0 ? `${avgBestScore.toFixed(1)}` : '—'}
          </div>
          <div className="stat-label">Avg. top value score (/100)</div>
        </div>
      </section>

      <section className="two-col" style={{ marginBottom: 24 }}>
        <div className="card stack-sm">
          <div className="badge badge-primary" style={{ alignSelf: 'flex-start' }}>
            Problem &amp; Solution
          </div>
          <h2 className="card-title">Why comparison records matter</h2>
          <p className="card-muted" style={{ lineHeight: 1.6 }}>
            Shoppers often rely on headline discounts instead of final landed cost (after GST,
            shipping, and pack size) or overlook missing invoices and short return windows.
            CompareBuy logs both options transparently so you have a clear comparison trail and
            know which statutory steps apply if a seller falls short.
          </p>
        </div>

        <div className="card stack-sm">
          <div className="badge badge-success" style={{ alignSelf: 'flex-start' }}>
            Application Outcome
          </div>
          <h2 className="card-title">Private, offline-first buyer log</h2>
          <p className="card-muted" style={{ lineHeight: 1.6 }}>
            All purchase comparison records and your pre-purchase legal readiness checklist stay
            in your browser&apos;s local storage. Export records anytime to CSV or JSON as
            backup documentation for personal budgeting or grievance submission.
          </p>
        </div>
      </section>

      <section className="card">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div>
            <h2 className="card-title">Recent Purchase Records</h2>
            <p className="card-muted">Click any record to inspect its full breakdown.</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {records.length === 0 && (
              <button type="button" className="btn btn-secondary btn-sm" onClick={onLoadSamples}>
                Load Sample Data
              </button>
            )}
            {records.length > 0 && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onNavigate('records')}
              >
                <span>View All</span>
                <ChevronRight size={15} />
              </button>
            )}
          </div>
        </div>

        {recent.length === 0 ? (
          <div className="empty-state">
            <Scale size={36} color="var(--text-muted)" />
            <h3 className="card-title">No comparison records saved yet</h3>
            <p className="card-muted">
              Compare two product options side by side or load realistic sample records to explore.
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onNavigate('compare')}
              >
                New Comparison
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={onLoadSamples}>
                Load Samples
              </button>
            </div>
          </div>
        ) : (
          <div className="record-list">
            {recent.map(({ record, analysis }) => (
              <div key={record.id} className="record-item">
                <div className="record-main">
                  <div className="record-title">{record.title}</div>
                  <div className="record-meta">
                    <span>{record.category}</span>
                    <span>{formatDate(record.createdAt)}</span>
                    <span>Gap: {formatINR(analysis.priceDifference)}</span>
                    <span>{analysis.summaryReason}</span>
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
                    Inspect
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
