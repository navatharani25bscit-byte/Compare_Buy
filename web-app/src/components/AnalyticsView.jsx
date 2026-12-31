import {
  BarChart3,
  CheckCircle2,
  IndianRupee,
  ReceiptText,
  Store,
  Tag,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { analyzeComparison, formatINR } from '../utils/comparison.js';
import { CategoryDonutChart, SpendComparisonBarChart } from './DashboardCharts.jsx';

function purchaseSpend(purchase) {
  return Number(purchase.totalAmount) || Number(purchase.price) * Number(purchase.quantity) || 0;
}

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
  const purchaseSpendTotal = purchases.reduce((sum, item) => sum + purchaseSpend(item), 0);
  const comparisonBestSpend = analyzed.reduce((sum, item) => {
    const rec = item.analysis.recommendedOption;
    return (
      sum +
      (rec
        ? rec.totalCost
        : Math.min(item.analysis.optionA.totalCost, item.analysis.optionB.totalCost))
    );
  }, 0);
  const totalSpend = purchaseSpendTotal + comparisonBestSpend;
  const avgPurchaseValue = purchases.length > 0 ? purchaseSpendTotal / purchases.length : 0;
  const comparisonGap = analyzed.reduce((sum, item) => sum + item.analysis.priceDifference, 0);
  const totalGap = comparisonGap + purchaseDiscountTotal;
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
  const ensureCategory = (category) => {
    const key = category || 'Other';
    if (!categoryMap.has(key)) {
      categoryMap.set(key, {
        category: key,
        count: 0,
        spend: 0,
        discount: 0,
        gap: 0,
        avgScoreSum: 0,
        scored: 0,
      });
    }
    return categoryMap.get(key);
  };

  for (const { record, analysis } of analyzed) {
    const entry = ensureCategory(record.category);
    const rec = analysis.recommendedOption;
    entry.count += 1;
    entry.spend += rec
      ? rec.totalCost
      : Math.min(analysis.optionA.totalCost, analysis.optionB.totalCost);
    entry.gap += analysis.priceDifference;
    entry.avgScoreSum += Math.max(analysis.scoreA.total, analysis.scoreB.total);
    entry.scored += 1;
  }
  for (const p of purchases) {
    const entry = ensureCategory(p.category);
    entry.count += 1;
    entry.spend += purchaseSpend(p);
    entry.discount += Number(p.discountAmount) || 0;
    entry.gap += Number(p.discountAmount) || 0;
  }

  const categoryStats = Array.from(categoryMap.values())
    .map((info) => ({
      ...info,
      share: totalSpend > 0 ? (info.spend / totalSpend) * 100 : 0,
      avgScore: info.scored > 0 ? info.avgScoreSum / info.scored : null,
    }))
    .sort((a, b) => b.spend - a.spend);
  const categoryTotals = categoryStats
    .filter((item) => item.spend > 0)
    .map(({ category, spend }) => ({ category, spend }));
  const maxGap = categoryStats.reduce((max, item) => Math.max(max, item.gap), 1);
  const maxCategorySpend = categoryStats.reduce((max, item) => Math.max(max, item.spend), 1);

  const shopMap = new Map();
  const ensureShop = (shop) => {
    const key = shop && shop !== '—' ? shop : 'Unspecified Shop';
    if (!shopMap.has(key)) {
      shopMap.set(key, { shop: key, orders: 0, spend: 0, discount: 0, comparisonOptions: 0 });
    }
    return shopMap.get(key);
  };

  for (const p of purchases) {
    const entry = ensureShop(p.shop);
    entry.orders += 1;
    entry.spend += purchaseSpend(p);
    entry.discount += Number(p.discountAmount) || 0;
  }
  for (const { record } of analyzed) {
    const options =
      Array.isArray(record.options) && record.options.length > 0
        ? record.options
        : [record.optionA, record.optionB];
    for (const option of options.filter(Boolean)) {
      ensureShop(option.seller || option.shop).comparisonOptions += 1;
    }
  }

  const shopStats = Array.from(shopMap.values())
    .map((info) => ({
      ...info,
      avgOrder: info.orders > 0 ? info.spend / info.orders : 0,
      share: totalSpend > 0 ? (info.spend / totalSpend) * 100 : 0,
    }))
    .sort((a, b) => b.spend - a.spend || b.comparisonOptions - a.comparisonOptions);
  const maxShopSpend = shopStats.reduce((max, item) => Math.max(max, item.spend), 1);

  return (
    <div className="container stack-lg">
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <span className="feature-eyebrow-tag" style={{ marginBottom: 6 }}>
            <BarChart3 size={12} />
            <span>Actual Records Only</span>
          </span>
          <h1 className="page-title">Purchase Analytics</h1>
          <p className="page-subtitle">
            Spending summaries, category statistics, shop-wise spending, and comparison charts
            built strictly from your saved purchases and comparisons.
          </p>
        </div>
        {records.length === 0 && purchases.length === 0 && (
          <button type="button" className="btn btn-primary btn-sm" onClick={onLoadSamples}>
            Load Sample Data
          </button>
        )}
      </div>

      <section className="stats-grid" style={{ marginBottom: 0 }}>
        <div className="card stat-card">
          <div className="stat-icon">
            <Wallet size={19} />
          </div>
          <div className="stat-value">{formatINR(totalSpend)}</div>
          <div className="stat-label">Total tracked spending</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--gold-soft)', color: 'var(--gold)' }}>
            <IndianRupee size={19} />
          </div>
          <div className="stat-value">{formatINR(totalGap)}</div>
          <div className="stat-label">Total savings &amp; price gap</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
            <Tag size={19} />
          </div>
          <div className="stat-value">{formatINR(avgPurchaseValue)}</div>
          <div className="stat-label">Average logged purchase</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon">
            <BarChart3 size={19} />
          </div>
          <div className="stat-value">{records.length + purchases.length}</div>
          <div className="stat-label">Total records tracked</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--gold-soft)', color: 'var(--gold)' }}>
            <TrendingUp size={19} />
          </div>
          <div className="stat-value">{formatINR(comparisonGap)}</div>
          <div className="stat-label">Comparison price gap</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
            <ReceiptText size={19} />
          </div>
          <div className="stat-value">{invoiceRate}%</div>
          <div className="stat-label">GST invoice coverage</div>
        </div>
        <div className="card stat-card">
          <div className="stat-icon">
            <Store size={19} />
          </div>
          <div className="stat-value">{shopStats.filter((s) => s.orders > 0).length}</div>
          <div className="stat-label">Shops with logged spend</div>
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
            Save a comparison or a purchase, or load sample data to visualize spending, category
            statistics, and shop-wise patterns.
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
        <>
          <section className="two-col">
            <div className="card stack-md">
              <div>
                <h2 className="card-title">Spending by Category</h2>
                <p className="card-muted">
                  Share of actual spend across saved purchases and recommended comparison options.
                </p>
              </div>
              <CategoryDonutChart categoryTotals={categoryTotals} totalSpend={totalSpend} />
            </div>
            <div className="card stack-md">
              <div>
                <h2 className="card-title">Option A vs Option B Landed Cost</h2>
                <p className="card-muted">
                  Side-by-side comparison chart from your saved comparison records.
                </p>
              </div>
              <SpendComparisonBarChart items={analyzed} />
            </div>
          </section>

          <section className="two-col">
            <div className="card stack-md">
              <div>
                <h2 className="card-title">Price Gap by Category (INR)</h2>
                <p className="card-muted">
                  Difference uncovered between options and discounts captured on purchases.
                </p>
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

          <section className="card stack-md">
            <div>
              <h2 className="card-title">Category Statistics</h2>
              <p className="card-muted">
                Records, actual spend, share of total spending, discounts, and savings gap by
                category.
              </p>
            </div>
            <div className="stack-md">
              {categoryStats.map((item) => (
                <div key={item.category} className="score-block">
                  <div className="score-header">
                    <span>
                      {item.category} ({item.count} record{item.count === 1 ? '' : 's'})
                    </span>
                    <span>
                      {formatINR(item.spend)} · {item.share.toFixed(1)}%
                    </span>
                  </div>
                  <div className="score-track">
                    <div
                      className="score-fill"
                      style={{ width: `${Math.max(8, (item.spend / maxCategorySpend) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th className="num">Records</th>
                    <th className="num">Spend</th>
                    <th className="num">Share</th>
                    <th className="num">Discount</th>
                    <th className="num">Price Gap</th>
                  </tr>
                </thead>
                <tbody>
                  {categoryStats.map((item) => (
                    <tr key={item.category}>
                      <td>{item.category}</td>
                      <td className="num">{item.count}</td>
                      <td className="num">{formatINR(item.spend)}</td>
                      <td className="num">{item.share.toFixed(1)}%</td>
                      <td className="num">{formatINR(item.discount)}</td>
                      <td className="num">{formatINR(item.gap)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="card stack-md">
            <div>
              <h2 className="card-title">Shop-wise Spending</h2>
              <p className="card-muted">
                Aggregated from logged purchases by shop, including comparison sellers observed in
                saved records.
              </p>
            </div>
            <div className="stack-md">
              {shopStats.map((item) => (
                <div key={item.shop} className="score-block">
                  <div className="score-header">
                    <span>
                      {item.shop} · {item.orders} order{item.orders === 1 ? '' : 's'}
                      {item.comparisonOptions > 0
                        ? ` · ${item.comparisonOptions} compared option${item.comparisonOptions === 1 ? '' : 's'}`
                        : ''}
                    </span>
                    <span>
                      {formatINR(item.spend)} · {item.share.toFixed(1)}%
                    </span>
                  </div>
                  <div className="score-track">
                    <div
                      className="score-fill"
                      style={{ width: `${Math.max(6, (item.spend / maxShopSpend) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Shop / Seller</th>
                    <th className="num">Orders</th>
                    <th className="num">Spend</th>
                    <th className="num">Avg Order</th>
                    <th className="num">Discount</th>
                    <th className="num">Share</th>
                  </tr>
                </thead>
                <tbody>
                  {shopStats.map((item) => (
                    <tr key={item.shop}>
                      <td>{item.shop}</td>
                      <td className="num">{item.orders}</td>
                      <td className="num">{formatINR(item.spend)}</td>
                      <td className="num">{formatINR(item.avgOrder)}</td>
                      <td className="num">{formatINR(item.discount)}</td>
                      <td className="num">{item.share.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
