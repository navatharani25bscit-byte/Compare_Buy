import {
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  FolderOpen,
  IndianRupee,
  PhoneCall,
  ReceiptText,
  Scale,
  ShieldCheck,
  TrendingUp,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import heroShoppingArt from '../assets/hero-shopping.jpg';
import { CompareBuyLogo } from './CompareBuyLogo.jsx';
import FeatureCards from './FeatureCards.jsx';
import {
  CompareIllustration,
  ReceiptIllustration,
  ShieldRightsIllustration,
} from './ShoppingIllustrations.jsx';
import { analyzeComparison, formatDate, formatINR } from '../utils/comparison.js';

export default function DashboardView({
  records,
  wishlistCount = 0,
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
      {/* Premium Editorial Hero */}
      <section className="hero-premium">
        <div>
          <div className="hero-welcome-pill">
            <CompareBuyLogo size={20} />
            <span>Welcome to CompareBuy • Legal Awareness</span>
          </div>

          <h1>
            Shop Smarter. <span className="hero-highlight">Keep Proof.</span> Know Your Rights.
          </h1>

          <p className="hero-lead">
            Welcome to your personal consumer protection companion. Compare real landed costs in
            INR side by side, preserve organized purchase records with GST invoice status, and
            understand lawful next steps under India&apos;s Consumer Protection Act, 2019.
          </p>

          <div className="hero-cta-group">
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => onNavigate('compare')}
            >
              <ArrowLeftRight size={17} />
              <span>Compare Prices Now</span>
            </button>
            <button
              type="button"
              className="btn btn-light"
              onClick={() => onNavigate('purchases')}
            >
              <FolderOpen size={17} />
              <span>View Saved Records</span>
            </button>
            <button
              type="button"
              className="btn btn-ghost-light"
              onClick={() => onNavigate('rights')}
            >
              <ShieldCheck size={17} />
              <span>Indian Rights Guide</span>
            </button>
          </div>

          <div className="hero-trust-strip" aria-label="Platform highlights">
            <div className="trust-item">
              <span className="trust-value">CPA 2019</span>
              <span className="trust-label">Statutory awareness</span>
            </div>
            <div className="trust-item">
              <span className="trust-value">NCH 1915</span>
              <span className="trust-label">Official helpline ready</span>
            </div>
            <div className="trust-item">
              <span className="trust-value">100% Local</span>
              <span className="trust-label">Private offline records</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-art-frame">
            <img
              src={heroShoppingArt}
              alt="Illustration of smart shopping comparison cards, shopping bags, verified invoice receipt, and consumer protection shield"
              className="hero-art-img"
            />
            <div className="hero-float-chip hero-float-top">
              <CheckCircle2 size={15} color="#34D399" />
              <span>GST Invoice &amp; Return Check</span>
            </div>
            <div className="hero-float-chip hero-float-bottom">
              <Scale size={15} color="#F4B942" />
              <span>Side-by-Side Value Score</span>
            </div>
          </div>
        </div>
      </section>

      {/* Live Snapshot Metrics */}
      <section className="stats-grid" aria-label="Live comparison metrics">
        <div className="card stat-card">
          <div className="stat-icon">
            <FolderOpen size={19} />
          </div>
          <div className="stat-value">{records.length}</div>
          <div className="stat-label">Saved purchase records</div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--gold-soft)', color: 'var(--gold)' }}>
            <IndianRupee size={19} />
          </div>
          <div className="stat-value">{formatINR(totalIdentifiedSavings)}</div>
          <div className="stat-label">Total price gap identified</div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
            <ReceiptText size={19} />
          </div>
          <div className="stat-value">
            {invoicesDocumented} / {records.length || 0}
          </div>
          <div className="stat-label">Records with GST invoice</div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
            <TrendingUp size={19} />
          </div>
          <div className="stat-value">{records.length > 0 ? avgBestScore.toFixed(1) : '—'}</div>
          <div className="stat-label">Avg. top value score (/100)</div>
        </div>
      </section>

      {/* Animated Feature Cards */}
      <FeatureCards
        recordsCount={records.length}
        wishlistCount={wishlistCount}
        invoiceRate={
          records.length > 0 ? Math.round((invoicesDocumented / records.length) * 100) : 0
        }
        onNavigate={onNavigate}
      />

      {/* 3-Step Visual Journey with Custom Shopping Illustrations */}
      <section style={{ marginBottom: 8 }}>
        <div style={{ marginBottom: 14 }}>
          <h2 className="section-heading" style={{ marginBottom: 4 }}>
            How CompareBuy Protects Every Purchase
          </h2>
          <p className="card-muted">
            Three simple habits turn everyday shopping into clear, documented, lawful decisions.
          </p>
        </div>

        <div className="journey-grid">
          <article className="card journey-card">
            <CompareIllustration />
            <span className="badge badge-primary" style={{ alignSelf: 'flex-start' }}>
              Step 01 · Compare
            </span>
            <h3 className="card-title">Look Past Headline Discounts</h3>
            <p className="card-muted" style={{ flex: 1 }}>
              Factor in GST, shipping, pack sizes, warranty months, and return windows to reveal
              true landed and unit cost in INR.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ alignSelf: 'flex-start' }}
              onClick={() => onNavigate('compare')}
            >
              <span>Open Compare Studio</span>
              <ArrowRight size={14} />
            </button>
          </article>

          <article className="card journey-card">
            <ReceiptIllustration />
            <span className="badge badge-warning" style={{ alignSelf: 'flex-start' }}>
              Step 02 · Record
            </span>
            <h3 className="card-title">Save Proof &amp; Invoice Status</h3>
            <p className="card-muted" style={{ flex: 1 }}>
              Maintain searchable offline comparison records with seller details, notes, and CSV
              or JSON backup exports.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ alignSelf: 'flex-start' }}
              onClick={() => onNavigate('purchases')}
            >
              <span>Manage Records</span>
              <ArrowRight size={14} />
            </button>
          </article>

          <article className="card journey-card">
            <ShieldRightsIllustration />
            <span className="badge badge-success" style={{ alignSelf: 'flex-start' }}>
              Step 03 · Protect
            </span>
            <h3 className="card-title">Follow Lawful Next Steps</h3>
            <p className="card-muted" style={{ flex: 1 }}>
              Explore your 6 statutory rights, revised commission limits, red flags, and official
              filing portals if a purchase goes wrong.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ alignSelf: 'flex-start' }}
              onClick={() => onNavigate('rights')}
            >
              <span>Read Indian Rights</span>
              <ArrowRight size={14} />
            </button>
          </article>
        </div>
      </section>

      {/* Bento Highlight: Mission & Helpline */}
      <section className="bento-grid">
        <div className="card stack-sm" style={{ justifyContent: 'center' }}>
          <div className="badge badge-primary" style={{ alignSelf: 'flex-start' }}>
            Why We Built CompareBuy
          </div>
          <h2 className="card-title" style={{ fontSize: '1.22rem' }}>
            Turning hidden charges into transparent choices
          </h2>
          <p className="card-muted" style={{ lineHeight: 1.65 }}>
            Lack of accessible awareness about consumer purchase comparison records can cause
            confusion, surprise fees, and weak warranty claims. CompareBuy combines clear
            educational guidance with practical side-by-side record keeping so you can buy with
            confidence—entirely offline in your browser.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 6 }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onNavigate('compare')}
            >
              Start a Comparison
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onLoadSamples}
            >
              Try Sample Records
            </button>
          </div>
        </div>

        <aside className="helpline-banner" aria-label="National Consumer Helpline">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: 0.85 }}>
            <PhoneCall size={15} />
            <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              National Consumer Helpline · India
            </span>
          </div>
          <div className="helpline-big">1915</div>
          <p style={{ fontSize: '0.88rem', color: 'rgba(235, 245, 247, 0.88)', lineHeight: 1.5 }}>
            Toll-free pre-litigation mediation (8:00 AM–8:00 PM except national holidays).
            WhatsApp: <strong>+91 8800001915</strong>. Formal complaints can be filed online via{' '}
            <strong>e-Jagriti</strong>.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a
              href="https://consumerhelpline.gov.in"
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold btn-sm"
            >
              <span>NCH Portal</span>
              <ExternalLink size={13} />
            </a>
            <a
              href="https://e-jagriti.gov.in"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost-light btn-sm"
            >
              <span>e-Jagriti</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </aside>
      </section>

      {/* Recent Purchase Records */}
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
            <p className="card-muted">Pick up where you left off or inspect saved evidence.</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {records.length === 0 ? (
              <button type="button" className="btn btn-secondary btn-sm" onClick={onLoadSamples}>
                Load Sample Data
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onNavigate('purchases')}
              >
                <span>View All</span>
                <ChevronRight size={15} />
              </button>
            )}
          </div>
        </div>

        {recent.length === 0 ? (
          <div className="empty-state">
            <CompareBuyLogo size={48} className="cb-logo-shadow" />
            <h3 className="card-title">Your comparison log is ready</h3>
            <p className="card-muted">
              Add your first two product options or load realistic sample records to preview the
              dashboard metrics instantly.
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onNavigate('compare')}
              >
                Compare Prices Now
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
