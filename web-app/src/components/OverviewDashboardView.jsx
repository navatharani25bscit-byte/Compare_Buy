import {
  ArrowLeftRight,
  BarChart3,
  FolderOpen,
  Heart,
  IndianRupee,
  ReceiptText,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { analyzeComparison, formatDate, formatINR } from '../utils/comparison.js';
import FeatureCards from './FeatureCards.jsx';

export default function OverviewDashboardView({
  profile,
  records,
  wishlist,
  onNavigate,
  onInspectRecord,
  onLoadSamples,
}) {
  const analyzed = records.map((record) => ({
    record,
    analysis: analyzeComparison(record),
  }));

  const totalGap = analyzed.reduce((sum, item) => sum + item.analysis.priceDifference, 0);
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

  return (
    <div className="container stack-lg">
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">
            Dashboard{profile?.name ? ` — ${profile.name}` : ''}
          </h1>
          <p className="page-subtitle">
            Quick overview of your comparisons, wishlist items, invoice coverage, and consumer
            readiness.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {records.length === 0 && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={onLoadSamples}>
              Load Samples
            </button>
          )}
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onNavigate('compare')}
          >
            <ArrowLeftRight size={15} />
            <span>New Comparison</span>
          </button>
        </div>
      </div>

      <section className="stats-grid" style={{ marginBottom: 0 }}>
        <div className="card stat-card">
          <div className="stat-icon">
            <FolderOpen size={19} />
          </div>
          <div className="stat-value">{records.length}</div>
          <div className="stat-label">Purchase records</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--gold-soft)', color: 'var(--gold)' }}>
            <IndianRupee size={19} />
          </div>
          <div className="stat-value">{formatINR(totalGap)}</div>
          <div className="stat-label">Price gap tracked</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
            <ReceiptText size={19} />
          </div>
          <div className="stat-value">
            {invoicesDocumented} / {records.length}
          </div>
          <div className="stat-label">With GST invoice</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
            <Heart size={19} />
          </div>
          <div className="stat-value">{wishlist.length}</div>
          <div className="stat-label">Wishlist items</div>
        </div>
      </section>

      <FeatureCards
        recordsCount={records.length}
        wishlistCount={wishlist.length}
        invoiceRate={
          records.length > 0 ? Math.round((invoicesDocumented / records.length) * 100) : 0
        }
        onNavigate={onNavigate}
        title="Quick Feature Launchpad"
        subtitle="Jump directly to comparison tools, purchase records, or Indian consumer protection guides."
      />

      <section className="three-col">
        <button
          type="button"
          className="card quick-tile"
          onClick={() => onNavigate('compare')}
        >
          <ArrowLeftRight size={20} color="var(--primary)" />
          <div>
            <strong>Compare Studio</strong>
            <p className="card-muted">Side-by-side landed cost &amp; score</p>
          </div>
        </button>
        <button
          type="button"
          className="card quick-tile"
          onClick={() => onNavigate('analytics')}
        >
          <BarChart3 size={20} color="var(--gold)" />
          <div>
            <strong>Analytics</strong>
            <p className="card-muted">Category savings &amp; compliance</p>
          </div>
        </button>
        <button
          type="button"
          className="card quick-tile"
          onClick={() => onNavigate('rights')}
        >
          <ShieldCheck size={20} color="var(--success)" />
          <div>
            <strong>Legal Awareness</strong>
            <p className="card-muted">CPA 2019 rights &amp; 1915 help</p>
          </div>
        </button>
      </section>

      <section className="card">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h2 className="card-title">Recent Comparisons Summary</h2>
            <p className="card-muted">
              Avg. top value score: {records.length > 0 ? `${avgBestScore.toFixed(1)} / 100` : '—'}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onNavigate('purchases')}
          >
            View All Purchases
          </button>
        </div>

        {analyzed.length === 0 ? (
          <div className="empty-state">
            <TrendingUp size={36} color="var(--text-muted)" />
            <p className="card-muted">No saved comparisons yet. Start one or load samples.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th className="num">Gap</th>
                  <th>Recommended</th>
                  <th className="num">Action</th>
                </tr>
              </thead>
              <tbody>
                {analyzed.slice(0, 6).map(({ record, analysis }) => (
                  <tr key={record.id}>
                    <td>
                      <strong>{record.title}</strong>
                    </td>
                    <td>{record.category}</td>
                    <td>{formatDate(record.createdAt)}</td>
                    <td className="num">{formatINR(analysis.priceDifference)}</td>
                    <td>
                      <span
                        className={`badge ${
                          analysis.recommendedSide === 'Tie' ? 'badge-primary' : 'badge-success'
                        }`}
                      >
                        {analysis.recommendedSide === 'Tie'
                          ? 'Tie'
                          : `Option ${analysis.recommendedSide}`}
                      </span>
                    </td>
                    <td className="num">
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onInspectRecord(record)}
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
