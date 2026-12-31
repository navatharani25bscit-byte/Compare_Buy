import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Crown,
  ReceiptText,
  RotateCcw,
  Save,
  ShieldCheck,
  Store,
  Tag,
  TrendingDown,
} from 'lucide-react';
import { formatINR } from '../utils/comparison.js';

export default function ComparisonResultsPanel({ evaluated, onSaveClick }) {
  const { scored, winner, maxSpread, unitSpread, risks, hasAnyPrice } = evaluated;
  const lowestUnitItem =
    hasAnyPrice ? scored.find((item) => item.isLowestUnit) || null : null;
  const sameWinnerAndLowest =
    winner && lowestUnitItem && winner.index === lowestUnitItem.index;

  return (
    <section className="results-showcase stack-lg" aria-label="Comparison results">
      {/* Winner & Lowest Unit Price Highlight Banner */}
      <div className="results-banner">
        <div className="results-banner-main">
          <div className="results-banner-pill">
            <Award size={14} />
            <span>Comparison Verdict</span>
          </div>
          <h2 className="results-banner-title">
            {winner
              ? `${winner.name.trim() || winner.label} delivers better overall value`
              : 'Enter prices for at least two products to reveal the winner'}
          </h2>
          <p className="results-banner-sub">
            {winner
              ? sameWinnerAndLowest
                ? `It combines the lowest comparable unit price (${formatINR(winner.effectiveUnitPrice)}/${winner.unit}) with the top value score (${winner.score.toFixed(1)}/100). Total spread across options: ${formatINR(maxSpread)}.`
                : `Winner scores ${winner.score.toFixed(1)}/100 on total value, while ${lowestUnitItem?.name.trim() || lowestUnitItem?.label || 'another option'} has the lowest comparable unit price (${formatINR(lowestUnitItem?.effectiveUnitPrice || 0)}/${lowestUnitItem?.unit || 'unit'}).`
              : 'Unit prices, discounts, GST, shipping, warranty, return window, and invoice status are evaluated automatically.'}
          </p>
        </div>

        <div className="results-banner-stats">
          <div className="banner-stat-box">
            <small>Price Spread</small>
            <strong>{formatINR(maxSpread)}</strong>
          </div>
          <div className="banner-stat-box">
            <small>Unit Spread</small>
            <strong>{formatINR(unitSpread)}</strong>
          </div>
          <button type="submit" className="btn btn-gold btn-sm">
            <Save size={16} />
            <span>Save Comparison</span>
          </button>
        </div>
      </div>

      {/* Attractive Result Cards Grid */}
      <div className={`result-cards-grid cols-${scored.length}`}>
        {scored.map((item) => {
          const isBetterValue = Boolean(winner && winner.index === item.index);
          const isLowestUnit = Boolean(hasAnyPrice && item.isLowestUnit);
          const isLowestTotal = Boolean(hasAnyPrice && item.isLowestTotal);

          return (
            <article
              key={item.raw.id}
              className={`card result-card ${isBetterValue ? 'is-better-value' : ''} ${
                isLowestUnit ? 'is-lowest-unit' : ''
              }`}
            >
              <div className="result-card-badges">
                <span className="badge badge-primary" style={{ background: 'var(--bg-subtle)', color: 'var(--text-muted)' }}>
                  {item.label}
                </span>
                {isBetterValue && (
                  <span className="badge badge-better-value">
                    <Crown size={12} />
                    <span>Better Value</span>
                  </span>
                )}
                {isLowestUnit && (
                  <span className="badge badge-lowest-unit">
                    <TrendingDown size={12} />
                    <span>Lowest Unit Price</span>
                  </span>
                )}
              </div>

              <div>
                <h3 className="result-card-title">{item.name.trim() || item.label}</h3>
                <p className="result-card-sub">
                  <Tag size={13} /> {item.brand || 'Brand N/A'} · <Store size={13} />{' '}
                  {item.seller || 'Shop N/A'}
                </p>
              </div>

              {/* Hero Comparable Unit Price Box */}
              <div className={`unit-price-spotlight ${isLowestUnit ? 'is-winner' : ''}`}>
                <div>
                  <small>Comparable Unit Price</small>
                  <strong>
                    {formatINR(item.effectiveUnitPrice)}
                    <span> / {item.unit}</span>
                  </strong>
                </div>
                <div className="unit-price-diff">
                  {item.effectiveUnitPrice <= 0 ? (
                    '—'
                  ) : isLowestUnit ? (
                    <span className="tag-win">Best / {item.unit}</span>
                  ) : (
                    <span className="tag-more">+{formatINR(item.diffFromLowestUnit)}</span>
                  )}
                </div>
              </div>

              {/* Total Cost + Savings Line */}
              <div className="result-total-row">
                <div>
                  <small>Final Total ({item.quantity} {item.unit})</small>
                  <strong>{formatINR(item.totalCost)}</strong>
                </div>
                {item.totalCost > 0 && (
                  <span className={`badge ${isLowestTotal ? 'badge-success' : 'badge-warning'}`}>
                    {isLowestTotal
                      ? `Saves ${formatINR(item.savingsVsHighestTotal)}`
                      : `+${formatINR(item.diffFromLowestTotal)} (+${item.percentAboveLowestTotal}%)`}
                  </span>
                )}
              </div>

              {/* Value Score Progress Bar */}
              <div className="score-block">
                <div className="score-header">
                  <span>Overall Value Score</span>
                  <strong>{item.score.toFixed(1)} / 100</strong>
                </div>
                <div className="score-track">
                  <div
                    className={`score-fill ${isBetterValue ? '' : 'secondary'}`}
                    style={{
                      width: `${Math.min(100, item.score)}%`,
                      background: isBetterValue
                        ? 'linear-gradient(90deg, #0b6370, #10b981)'
                        : undefined,
                    }}
                  />
                </div>
              </div>

              {/* Quick Safeguards Chips */}
              <div className="result-chip-grid">
                <span className="mini-spec">
                  <ShieldCheck size={13} /> {item.warrantyMonths} mo
                </span>
                <span className="mini-spec">
                  <RotateCcw size={13} /> {item.returnWindowDays} d
                </span>
                <span className={`mini-spec ${item.hasInvoice ? 'ok' : 'warn'}`}>
                  <ReceiptText size={13} /> {item.hasInvoice ? 'GST Bill' : 'No Bill'}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {/* Detailed Side-by-Side Comparison Table */}
      <div className="card stack-md">
        <div>
          <h3 className="card-title">Detailed Side-by-Side Table</h3>
          <p className="card-muted">
            Green cells highlight the lowest comparable unit price, lowest total cost, and better
            overall value.
          </p>
        </div>

        <div className="table-wrap">
          <table className="data-table compare-matrix-table">
            <thead>
              <tr>
                <th>Attribute</th>
                {scored.map((item) => {
                  const isWin = winner && winner.index === item.index;
                  return (
                    <th key={item.raw.id} className={`num ${isWin ? 'col-winner' : ''}`}>
                      <div>{item.name.trim() || item.label}</div>
                      {isWin && <span className="th-winner-pill">★ Better Value</span>}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Brand</strong>
                </td>
                {scored.map((item) => (
                  <td key={item.raw.id} className="num">
                    {item.brand || '—'}
                  </td>
                ))}
              </tr>
              <tr>
                <td>
                  <strong>Shop / Store</strong>
                </td>
                {scored.map((item) => (
                  <td key={item.raw.id} className="num">
                    {item.seller || '—'}
                  </td>
                ))}
              </tr>
              <tr>
                <td>Quantity &amp; Unit</td>
                {scored.map((item) => (
                  <td key={item.raw.id} className="num">
                    {item.quantity} {item.unit}
                  </td>
                ))}
              </tr>
              <tr>
                <td>Subtotal (before disc.)</td>
                {scored.map((item) => (
                  <td key={item.raw.id} className="num">
                    {formatINR(item.subtotal)}
                    {item.priceBasis === 'unit' && (
                      <div className="card-muted" style={{ fontSize: '0.72rem' }}>
                        {item.quantity} × {formatINR(item.price)}
                      </div>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td>Discount</td>
                {scored.map((item) => (
                  <td key={item.raw.id} className="num" style={{ color: 'var(--success)' }}>
                    −{formatINR(item.discountAmount)} ({item.discountPercent}%)
                  </td>
                ))}
              </tr>
              <tr>
                <td>Taxable Amount</td>
                {scored.map((item) => (
                  <td key={item.raw.id} className="num">
                    {formatINR(item.taxableAmount)}
                  </td>
                ))}
              </tr>
              <tr>
                <td>Tax / GST</td>
                {scored.map((item) => (
                  <td key={item.raw.id} className="num" style={{ color: 'var(--warning)' }}>
                    +{formatINR(item.taxAmount)} ({item.gstPercent}%)
                  </td>
                ))}
              </tr>
              <tr>
                <td>Shipping / Fee</td>
                {scored.map((item) => (
                  <td key={item.raw.id} className="num">
                    +{formatINR(item.shippingCost)}
                  </td>
                ))}
              </tr>
              <tr>
                <td>
                  <strong>Final Total Cost</strong>
                </td>
                {scored.map((item) => (
                  <td
                    key={item.raw.id}
                    className={`num ${hasAnyPrice && item.isLowestTotal ? 'cell-best' : ''}`}
                  >
                    <strong>{formatINR(item.totalCost)}</strong>
                    {hasAnyPrice && item.isLowestTotal && (
                      <div className="cell-tag">Lowest Total</div>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td>Total Price Difference</td>
                {scored.map((item) => (
                  <td key={item.raw.id} className="num">
                    {item.totalCost <= 0 ? (
                      '—'
                    ) : item.isLowestTotal ? (
                      <span style={{ color: 'var(--success)', fontWeight: 700 }}>
                        Saves {formatINR(item.savingsVsHighestTotal)}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--danger)', fontWeight: 600 }}>
                        +{formatINR(item.diffFromLowestTotal)} (+{item.percentAboveLowestTotal}%)
                      </span>
                    )}
                  </td>
                ))}
              </tr>
              <tr className="row-highlight-unit">
                <td>
                  <strong>Comparable Unit Price</strong>
                </td>
                {scored.map((item) => (
                  <td
                    key={item.raw.id}
                    className={`num ${hasAnyPrice && item.isLowestUnit ? 'cell-best-unit' : ''}`}
                  >
                    <strong>
                      {formatINR(item.effectiveUnitPrice)} / {item.unit}
                    </strong>
                    {hasAnyPrice && item.isLowestUnit && (
                      <div className="cell-tag">Lowest Unit Price</div>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td>Unit Price Difference</td>
                {scored.map((item) => (
                  <td key={item.raw.id} className="num">
                    {item.effectiveUnitPrice <= 0 ? (
                      '—'
                    ) : item.isLowestUnit ? (
                      <span style={{ color: 'var(--success)', fontWeight: 700 }}>
                        Best / {item.unit}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--danger)', fontWeight: 600 }}>
                        +{formatINR(item.diffFromLowestUnit)} / {item.unit}
                      </span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td>Warranty</td>
                {scored.map((item) => (
                  <td key={item.raw.id} className="num">
                    {item.warrantyMonths} mo
                  </td>
                ))}
              </tr>
              <tr>
                <td>Return Window</td>
                {scored.map((item) => (
                  <td key={item.raw.id} className="num">
                    {item.returnWindowDays} days
                  </td>
                ))}
              </tr>
              <tr>
                <td>GST Invoice</td>
                {scored.map((item) => (
                  <td key={item.raw.id} className="num">
                    <span
                      className={`badge ${item.hasInvoice ? 'badge-success' : 'badge-danger'}`}
                    >
                      {item.hasInvoice ? 'Yes' : 'No'}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td>
                  <strong>Overall Value Score</strong>
                </td>
                {scored.map((item) => {
                  const isWin = winner && winner.index === item.index;
                  return (
                    <td key={item.raw.id} className={`num ${isWin ? 'cell-best' : ''}`}>
                      <strong>{item.score.toFixed(1)} / 100</strong>
                      {isWin && <div className="cell-tag">Better Value</div>}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>

        <p className="card-muted" style={{ fontSize: '0.78rem' }}>
          Value scoring: 60 pts lowest comparable unit price · 15 pts warranty (up to 36 mo) · 15
          pts return window (up to 30 days) · 10 pts written GST invoice.
        </p>

        {risks.length > 0 ? (
          <div className="alert alert-warning">
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <div className="stack-sm" style={{ gap: 4 }}>
              <strong>Consumer Protection Flags</strong>
              {risks.map((risk) => (
                <span key={risk}>{risk}</span>
              ))}
            </div>
          </div>
        ) : (
          <div className="alert alert-info">
            <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              All compared options list written GST invoices and return windows. Capture a dated
              screenshot of the winning offer before checkout.
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
