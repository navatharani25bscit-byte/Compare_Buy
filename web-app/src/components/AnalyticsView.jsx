import { BarChart3, CheckCircle2, IndianRupee, ReceiptText, TrendingUp } from 'lucide-react';
import { analyzeComparison, formatINR } from '../utils/comparison.js';

export default function AnalyticsView({
  records,
  purchases = [],
  wishlist,
  onLoadSamples,
  onNavigate,
}) {
  const analyzed = records.map((record) => ({
    record,
    analysis: analyzeComparison(record),
  }));

  const purchaseDiscountTotal = purchases.reduce(
    (sum, item) => sum + (Number(item.discountAmount) || 0),
    0,
  );
  const totalGap =
    analyzed.reduce((sum, item) => sum + item.analysis.priceDifference, 0) +
    purchaseDiscountTotal;
  const totalOptions = analyzed.length * 2 + purchases.length;
  const invoicedOptions =
    analyzed.reduce(
      (sum, item) =>
        sum +
        (item.analysis.optionA.hasInvoice ? 1 : 0) +
        (item.analysis.optionB.hasInvoice ? 1 : 0),
      0,
    ) + purchases.filter((item) => Boolean(item.hasInvoice)).length;
  const invoiceRate = totalOptions > 0 ? Math.round((invoicedOptions / totalOptions) * 100) : 0;
  const riskCount =
    analyzed.reduce((sum, item) => sum + item.analysis.legalRisks.length, 0) +
    purchases.filter((item) => !item.hasInvoice).length;

  const categoryMap = new Map();
  for (const { record, analysis } of analyzed) {
    const entry = categoryMap.get(record.category) || { count: 0, gap: 0, avgScoreSum: 0, scored: 0 };
    entry.count += 1;
    entry.gap += analysis.priceDifference;
    entry.avgScoreSum += Math.max(analysis.scoreA.total, analysis.scoreB.total);
    entry.scored += 1;
    categoryMap.set(record.category, entry);
  }
  for (const p of purchases) {
    const entry = categoryMap.get(p.category) || { count: 0, gap: 0, avgScoreSum: 0, scored: 0 };
    entry.count += 1;
    entry.gap += Number(p.discountAmount) || 0;
    categoryMap.set(p.category, entry);
  }
  const categoryStats = Array.from(categoryMap.entries())
    .map(([category, info]) => ({
      category,
      count: info.count,
      gap: info.gap,
      avgScore: info.scored > 0 ? info.avgScoreSum / info.scored : null,
    }))
    .sort((a, b) => b.gap - a.gap);

  const maxGap = categoryStats.reduce((max, item) => Math.max(max, item.gap), 1);

  return (
    <div className="container stack-lg">
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">Purchase Analytics</h1>
          <p className="page-subtitle">
            Understand savings opportunities, category patterns, and GST invoice compliance across
            your saved records.
          </p>
        </div>
        {records.length === 0 && (
          <button type="button" className="btn btn-primary btn-sm" onClick={onLoadSamples}>
            Load Sample Data
          </button>
        )}
      </div>

      <section className="stats-grid" style={{ marginBottom: 0 }}>
        <div className="card stat-card">
          <div className="stat-icon">
            <BarChart3 size={19} />
          </div>
          <div className="stat-value">{records.length + purchases.length}</div>
          <div className="stat-label">Total records tracked</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--gold-soft)', color: 'var(--gold)' }}>
            <IndianRupee size={19} />
          </div>
          <div className="stat-value">{formatINR(totalGap)}</div>
          <div className="stat-label">Cumulative price gap</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
            <ReceiptText size={19} />
          </div>
          <div className="stat-value">{invoiceRate}%</div>
          <div className="stat-label">GST invoice coverage</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}>
            <TrendingUp size={19} />
          </div>
          <div className="stat-value">{riskCount}</div>
          <div className="stat-label">Protection flags caught</div>
        </div>
      </section>

      {records.length === 0 && purchases.length === 0 ? (
        <div className="card empty-state">
          <BarChart3 size={40} color="var(--text-muted)" />
          <h2 className="card-title">No analytics data yet</h2>
          <p className="card-muted">
            Save a comparison or load sample data to visualize category gaps and invoice coverage.
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onNavigate('compare')}
            >
              Compare Prices
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={onLoadSamples}>
              Load Samples
            </button>
          </div>
        </div>
      ) : (
        <section className="two-col">
          <div className="card stack-md">
            <div>
              <h2 className="card-title">Price Gap by Category (INR)</h2>
              <p className="card-muted">Difference uncovered between Option A and Option B.</p>
            </div>
            <div className="stack-md">
              {categoryStats.map((item) => (
                <div key={item.category} className="score-block">
                  <div className="score-header">
                    <span>
                      {item.category} ({item.count})
                    </span>
                    <span>{formatINR(item.gap)}</span>
                  </div>
                  <div className="score-track">
                    <div
                      className="score-fill"
                      style={{ width: `${Math.max(8, (item.gap / maxGap) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card stack-md">
            <div>
              <h2 className="card-title">Documentation Health</h2>
              <p className="card-muted">
                Written GST invoices and clear return windows protect your statutory rights.
              </p>
            </div>
            <div className="score-block">
              <div className="score-header">
                <span>Options with GST invoice</span>
                <span>
                  {invoicedOptions} / {totalOptions} ({invoiceRate}%)
                </span>
              </div>
              <div className="score-track">
                <div className="score-fill" style={{ width: `${invoiceRate}%` }} />
              </div>
            </div>
            <div className="alert alert-info">
              <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                You also have <strong>{wishlist.length}</strong> product(s) tracked in your
                Wishlist ready for side-by-side evaluation before purchase.
              </span>
            </div>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th className="num">Records</th>
                    <th className="num">Avg Top Score</th>
                  </tr>
                </thead>
                <tbody>
                  {categoryStats.map((item) => (
                    <tr key={item.category}>
                      <td>{item.category}</td>
                      <td className="num">{item.count}</td>
                      <td className="num">
                        {item.avgScore != null ? `${item.avgScore.toFixed(1)} / 100` : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
