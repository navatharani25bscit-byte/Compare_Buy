import {
  AlertTriangle,
  ArrowLeftRight,
  BarChart3,
  CheckCircle2,
  FolderOpen,
  Heart,
  ReceiptText,
  Scale,
  Sparkles,
  TrendingDown,
  Wallet,
} from 'lucide-react';
import { analyzeComparison, formatDate, formatINR } from '../utils/comparison.js';
import { CategoryDonutChart, SpendComparisonBarChart } from './DashboardCharts.jsx';
import FeatureCards from './FeatureCards.jsx';

export default function OverviewDashboardView({
  profile,
  records,
  purchases = [],
  wishlist,
  onNavigate,
  onInspectRecord,
  onLoadSamples,
}) {
  const analyzed = records.map((record) => ({
    record,
    analysis: analyzeComparison(record),
  }));

  // Real saved-data aggregations (comparisons + logged purchases)
  const comparisonSpending = analyzed.reduce((sum, item) => {
    const rec = item.analysis.recommendedOption;
    const bestCost = rec
      ? rec.totalCost
      : Math.min(item.analysis.optionA.totalCost, item.analysis.optionB.totalCost);
    return sum + bestCost;
  }, 0);

  const loggedPurchaseSpend = purchases.reduce(
    (sum, item) =>
      sum + (Number(item.totalAmount) || Number(item.price) * Number(item.quantity) || 0),
    0,
  );

  const totalSpending = comparisonSpending + loggedPurchaseSpend;
  const totalSavedEntries = analyzed.length + purchases.length;
  const avgSpending = totalSavedEntries > 0 ? totalSpending / totalSavedEntries : 0;
  const totalSavingsGap =
    analyzed.reduce((sum, item) => sum + item.analysis.priceDifference, 0) +
    purchases.reduce((sum, item) => sum + (Number(item.discountAmount) || 0), 0);
  const higherBaseline = totalSpending + totalSavingsGap;
  const savingsPercent = higherBaseline > 0 ? (totalSavingsGap / higherBaseline) * 100 : 0;

  const totalOptions = analyzed.length * 2 + purchases.length;
  const invoicedOptions =
    analyzed.reduce(
      (sum, item) =>
        sum +
        (item.analysis.optionA.hasInvoice ? 1 : 0) +
        (item.analysis.optionB.hasInvoice ? 1 : 0),
      0,
    ) + purchases.filter((item) => Boolean(item.hasInvoice)).length;
  const warrantyOptions = analyzed.reduce(
    (sum, item) =>
      sum +
      (item.analysis.optionA.warrantyMonths > 0 ? 1 : 0) +
      (item.analysis.optionB.warrantyMonths > 0 ? 1 : 0),
    0,
  );
  const safeReturnOptions = analyzed.reduce(
    (sum, item) =>
      sum +
      (item.analysis.optionA.returnWindowDays >= 7 ? 1 : 0) +
      (item.analysis.optionB.returnWindowDays >= 7 ? 1 : 0),
    0,
  );

  const invoiceRate = totalOptions > 0 ? Math.round((invoicedOptions / totalOptions) * 100) : 0;
  const warrantyRate = totalOptions > 0 ? Math.round((warrantyOptions / totalOptions) * 100) : 0;
  const returnRate = totalOptions > 0 ? Math.round((safeReturnOptions / totalOptions) * 100) : 0;

  const invoicedRecordsCount = analyzed.filter(
    (item) => item.analysis.optionA.hasInvoice || item.analysis.optionB.hasInvoice,
  ).length;
  const totalRiskFlags = analyzed.reduce(
    (sum, item) => sum + item.analysis.legalRisks.length,
    0,
  );

  const categorySpendMap = new Map();
  for (const { record, analysis } of analyzed) {
    const rec = analysis.recommendedOption;
    const spend = rec
      ? rec.totalCost
      : Math.min(analysis.optionA.totalCost, analysis.optionB.totalCost);
    categorySpendMap.set(
      record.category,
      (categorySpendMap.get(record.category) || 0) + spend,
    );
  }
  for (const p of purchases) {
    const spend = Number(p.totalAmount) || Number(p.price) * Number(p.quantity) || 0;
    categorySpendMap.set(p.category, (categorySpendMap.get(p.category) || 0) + spend);
  }
  const categoryTotals = Array.from(categorySpendMap.entries())
    .map(([category, spend]) => ({ category, spend }))
    .sort((a, b) => b.spend - a.spend);

  const summaryCards = analyzed.slice(0, 4);

  return (
    <div className="container stack-lg">
      {/* Header */}
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <span className="feature-eyebrow-tag" style={{ marginBottom: 6 }}>
            <BarChart3 size={12} />
            <span>Live Saved Data</span>
          </span>
          <h1 className="page-title">
            Consumer Dashboard{profile?.name ? ` · ${profile.name}` : ''}
          </h1>
          <p className="page-subtitle">
            Real-time purchase statistics, total spending, comparison summaries, and legal
            readiness built strictly from your saved records.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {records.length === 0 && (
            <button type="button" className="btn btn-gold btn-sm" onClick={onLoadSamples}>
              <Sparkles size={15} />
              <span>Load Sample Data</span>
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

      {/* Executive KPI Cards */}
      <section className="stats-grid" style={{ marginBottom: 0 }} aria-label="Purchase statistics">
        <div className="card stat-card dash-kpi dash-kpi--teal">
          <div className="stat-icon">
            <Wallet size={20} />
          </div>
          <div className="stat-value">{totalSpending > 0 ? formatINR(totalSpending) : '₹0.00'}</div>
          <div className="stat-label">Total spending</div>
          <div className="kpi-meta">
            Avg. {totalSavedEntries > 0 ? formatINR(avgSpending) : '₹0'} per record
          </div>
        </div>

        <div className="card stat-card dash-kpi dash-kpi--gold">
          <div className="stat-icon" style={{ background: 'var(--gold-soft)', color: 'var(--gold)' }}>
            <TrendingDown size={20} />
          </div>
          <div className="stat-value">{formatINR(totalSavingsGap)}</div>
          <div className="stat-label">Price gap / savings tracked</div>
          <div className="kpi-meta">
            {records.length > 0 ? `${savingsPercent.toFixed(1)}% vs higher options` : 'No data yet'}
          </div>
        </div>

        <div className="card stat-card dash-kpi dash-kpi--indigo">
          <div className="stat-icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
            <FolderOpen size={20} />
          </div>
          <div className="stat-value">{totalSavedEntries}</div>
          <div className="stat-label">Saved purchase records</div>
          <div className="kpi-meta">
            {purchases.length} logged · {records.length} compared
          </div>
        </div>

        <div className="card stat-card dash-kpi dash-kpi--green">
          <div className="stat-icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
            <ReceiptText size={20} />
          </div>
          <div className="stat-value">{invoiceRate}%</div>
          <div className="stat-label">GST invoice documentation</div>
          <div className="kpi-meta">
            {totalRiskFlags} protection flag{totalRiskFlags === 1 ? '' : 's'} caught
          </div>
        </div>
      </section>

      {totalSavedEntries === 0 ? (
        <section className="card empty-state">
          <BarChart3 size={44} color="var(--primary)" />
          <h2 className="card-title" style={{ fontSize: '1.2rem' }}>
            Your dashboard charts populate from real saved data
          </h2>
          <p className="card-muted" style={{ maxWidth: '54ch' }}>
            Save a price comparison in Compare Studio or load sample records to instantly view
            Option A vs Option B cost charts, category spending breakdown, and documentation health.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
            <button type="button" className="btn btn-gold btn-sm" onClick={onLoadSamples}>
              <Sparkles size={15} />
              <span>Load Sample Records</span>
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onNavigate('compare')}
            >
              <ArrowLeftRight size={15} />
              <span>Start Comparing</span>
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* Charts Row */}
          <section className="dash-charts-grid">
            <div className="card stack-md">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                <div>
                  <h2 className="card-title">Option A vs Option B Landed Cost</h2>
                  <p className="card-muted">
                    Real total cost (INR) including discount, GST, and shipping.
                  </p>
                </div>
                <span className="badge badge-primary">Last {Math.min(6, analyzed.length)}</span>
              </div>
              <SpendComparisonBarChart items={analyzed} />
            </div>

            <div className="card stack-md">
              <div>
                <h2 className="card-title">Spending by Category</h2>
                <p className="card-muted">Based on recommended option totals.</p>
              </div>
              <CategoryDonutChart categoryTotals={categoryTotals} totalSpend={totalSpending} />
            </div>
          </section>

          {/* Documentation Health + Wishlist Quick Card */}
          <section className="two-col">
            <div className="card stack-md">
              <div>
                <h2 className="card-title">Consumer Protection &amp; Proof Health</h2>
                <p className="card-muted">
                  Share of saved purchase options ({totalOptions} total) with key safeguards.
                </p>
              </div>
              <div className="stack-sm">
                <div className="score-block">
                  <div className="score-header">
                    <span>Written GST invoice provided</span>
                    <strong>{invoiceRate}%</strong>
                  </div>
                  <div className="score-track">
                    <div className="score-fill" style={{ width: `${invoiceRate}%` }} />
                  </div>
                </div>
                <div className="score-block">
                  <div className="score-header">
                    <span>Warranty coverage listed (&gt; 0 mo)</span>
                    <strong>{warrantyRate}%</strong>
                  </div>
                  <div className="score-track">
                    <div
                      className="score-fill"
                      style={{ width: `${warrantyRate}%`, background: '#D99B26' }}
                    />
                  </div>
                </div>
                <div className="score-block">
                  <div className="score-header">
                    <span>Return window ≥ 7 days</span>
                    <strong>{returnRate}%</strong>
                  </div>
                  <div className="score-track">
                    <div
                      className="score-fill"
                      style={{ width: `${returnRate}%`, background: '#2563EB' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="card stack-md">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 className="card-title">Wishlist Price Watch</h2>
                  <p className="card-muted">Upcoming purchases ready to compare.</p>
                </div>
                <span className="badge badge-warning">
                  <Heart size={13} />
                  <span>{wishlist.length}</span>
                </span>
              </div>
              {wishlist.length === 0 ? (
                <div className="alert alert-info">
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    No items in your wishlist yet. Track upcoming buys so you never skip a price
                    comparison.
                  </span>
                </div>
              ) : (
                <div className="stack-sm">
                  {wishlist.slice(0, 3).map((item) => (
                    <div key={item.id} className="mini-wish-row">
                      <div>
                        <strong>{item.name}</strong>
                        <div className="card-muted" style={{ fontSize: '0.78rem' }}>
                          {item.category}
                          {item.targetPrice > 0 ? ` · Target ${formatINR(item.targetPrice)}` : ''}
                        </div>
                      </div>
                      <span className="badge badge-primary">{item.priority}</span>
                    </div>
                  ))}
                </div>
              )}
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ alignSelf: 'flex-start' }}
                onClick={() => onNavigate('wishlist')}
              >
                Open Wishlist
              </button>
            </div>
          </section>

          {/* Comparison Summaries Cards */}
          <section>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                marginBottom: 14,
                flexWrap: 'wrap',
              }}
            >
              <div>
                <h2 className="section-heading" style={{ marginBottom: 2 }}>
                  Comparison Summaries
                </h2>
                <p className="card-muted">
                  Side-by-side highlights from your saved purchase evaluations.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onNavigate('analytics')}
              >
                Open Full Analytics
              </button>
            </div>

            <div className="two-col">
              {summaryCards.map(({ record, analysis }) => (
                <article key={record.id} className="card summary-card stack-sm">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start' }}>
                    <div>
                      <span className="badge badge-primary" style={{ marginBottom: 6 }}>
                        {record.category}
                      </span>
                      <h3 className="card-title">{record.title}</h3>
                      <p className="card-muted" style={{ fontSize: '0.8rem' }}>
                        {formatDate(record.createdAt)}
                      </p>
                    </div>
                    <span
                      className={`badge ${
                        analysis.recommendedSide === 'Tie' ? 'badge-primary' : 'badge-success'
                      }`}
                    >
                      {analysis.recommendedSide === 'Tie'
                        ? 'Tie'
                        : `Best: Opt ${analysis.recommendedSide}`}
                    </span>
                  </div>

                  <div className="summary-ab-grid">
                    <div className={`summary-opt ${analysis.recommendedSide === 'A' ? 'is-winner' : ''}`}>
                      <small>Option A</small>
                      <strong>{formatINR(analysis.optionA.totalCost)}</strong>
                      <span>Score {analysis.scoreA.total.toFixed(1)}/100</span>
                    </div>
                    <div className={`summary-opt ${analysis.recommendedSide === 'B' ? 'is-winner' : ''}`}>
                      <small>Option B</small>
                      <strong>{formatINR(analysis.optionB.totalCost)}</strong>
                      <span>Score {analysis.scoreB.total.toFixed(1)}/100</span>
                    </div>
                  </div>

                  <p className="card-muted" style={{ fontSize: '0.84rem' }}>
                    {analysis.summaryReason}
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, paddingTop: 6, borderTop: '1px solid var(--border)' }}>
                    {analysis.legalRisks.length > 0 ? (
                      <span className="badge badge-warning">
                        <AlertTriangle size={12} />
                        <span>{analysis.legalRisks.length} risk flag(s)</span>
                      </span>
                    ) : (
                      <span className="badge badge-success">
                        <Scale size={12} />
                        <span>Docs OK</span>
                      </span>
                    )}
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onInspectRecord(record)}
                    >
                      Inspect Details
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Recent Purchases Table */}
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
                <h2 className="card-title">Recent Purchases</h2>
                <p className="card-muted">
                  Complete table of your latest saved comparisons ({records.length} total).
                </p>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onNavigate('purchases')}
              >
                Manage All Purchases
              </button>
            </div>

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Product</th>
                    <th>Category</th>
                    <th className="num">Best Spend</th>
                    <th className="num">Gap</th>
                    <th>Invoice</th>
                    <th>Winner</th>
                    <th className="num">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {analyzed.slice(0, 8).map(({ record, analysis }) => {
                    const bestSpend = analysis.recommendedOption
                      ? analysis.recommendedOption.totalCost
                      : Math.min(analysis.optionA.totalCost, analysis.optionB.totalCost);
                    return (
                      <tr key={record.id}>
                        <td>{formatDate(record.createdAt)}</td>
                        <td>
                          <strong>{record.title}</strong>
                        </td>
                        <td>{record.category}</td>
                        <td className="num">
                          <strong>{formatINR(bestSpend)}</strong>
                        </td>
                        <td className="num">{formatINR(analysis.priceDifference)}</td>
                        <td>
                          {analysis.optionA.hasInvoice && analysis.optionB.hasInvoice ? (
                            <span className="badge badge-success">Both</span>
                          ) : analysis.optionA.hasInvoice || analysis.optionB.hasInvoice ? (
                            <span className="badge badge-warning">Partial</span>
                          ) : (
                            <span className="badge badge-danger">None</span>
                          )}
                        </td>
                        <td>
                          <span
                            className={`badge ${
                              analysis.recommendedSide === 'Tie' ? 'badge-primary' : 'badge-success'
                            }`}
                          >
                            {analysis.recommendedSide === 'Tie'
                              ? 'Tie'
                              : `Opt ${analysis.recommendedSide}`}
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
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {/* Compact Feature Launchpad */}
      <FeatureCards
        recordsCount={records.length}
        wishlistCount={wishlist.length}
        invoiceRate={
          records.length > 0 ? Math.round((invoicedRecordsCount / records.length) * 100) : 0
        }
        onNavigate={onNavigate}
        title="Quick Feature Launchpad"
        subtitle="Jump directly to comparison tools, purchase records, or Indian consumer protection guides."
      />
    </div>
  );
}
