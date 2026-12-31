import { useState } from 'react';
import { formatINR } from '../utils/comparison.js';

const CHART_PALETTE = [
  '#0B6370',
  '#D99B26',
  '#2563EB',
  '#0D9488',
  '#E06D53',
  '#6366F1',
  '#64748B',
];

export function SpendComparisonBarChart({ items }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const visible = items.slice(0, 6);

  if (visible.length === 0) return null;

  const maxCost = Math.max(
    ...visible.flatMap((d) => [d.analysis.optionA.totalCost, d.analysis.optionB.totalCost]),
    1,
  );

  const width = 560;
  const height = 240;
  const padLeft = 64;
  const padRight = 18;
  const padTop = 20;
  const padBottom = 50;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const groupW = plotW / visible.length;
  const barW = Math.min(26, Math.max(12, groupW * 0.28));
  const gap = 6;
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="chart-wrap">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="chart-svg"
        role="img"
        aria-label="Option A vs Option B landed cost bar chart"
      >
        {ticks.map((t) => {
          const y = padTop + plotH * (1 - t);
          return (
            <g key={t}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="var(--border)"
                strokeDasharray={t === 0 ? undefined : '4 4'}
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="var(--text-muted)"
              >
                ₹{Math.round(maxCost * t).toLocaleString('en-IN')}
              </text>
            </g>
          );
        })}

        {visible.map((item, idx) => {
          const cx = padLeft + groupW * idx + groupW / 2;
          const costA = item.analysis.optionA.totalCost;
          const costB = item.analysis.optionB.totalCost;
          const hA = Math.max(3, (costA / maxCost) * plotH);
          const hB = Math.max(3, (costB / maxCost) * plotH);
          const label =
            item.record.title.length > 11
              ? `${item.record.title.slice(0, 10)}…`
              : item.record.title;
          const isHovered = hoveredIdx === idx;

          return (
            <g
              key={item.record.id}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{ cursor: 'pointer' }}
            >
              {isHovered && (
                <rect
                  x={cx - barW - gap - 6}
                  y={padTop}
                  width={barW * 2 + gap + 12}
                  height={plotH}
                  rx="8"
                  fill="var(--primary-soft)"
                  opacity="0.55"
                />
              )}
              <rect
                x={cx - barW - gap / 2}
                y={padTop + plotH - hA}
                width={barW}
                height={hA}
                rx="5"
                fill="#0B6370"
                className="chart-bar"
              />
              <rect
                x={cx + gap / 2}
                y={padTop + plotH - hB}
                width={barW}
                height={hB}
                rx="5"
                fill="#D99B26"
                className="chart-bar"
              />
              <text
                x={cx}
                y={height - padBottom + 18}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight={isHovered ? '700' : '500'}
                fill={isHovered ? 'var(--text)' : 'var(--text-muted)'}
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="chart-footer-row">
        <div className="chart-legend">
          <span className="legend-item">
            <span className="legend-swatch" style={{ background: '#0B6370' }} />
            Option A
          </span>
          <span className="legend-item">
            <span className="legend-swatch" style={{ background: '#D99B26' }} />
            Option B
          </span>
        </div>
        {hoveredIdx !== null && visible[hoveredIdx] ? (
          <div className="chart-tooltip-inline">
            <strong>{visible[hoveredIdx].record.title}:</strong> A{' '}
            {formatINR(visible[hoveredIdx].analysis.optionA.totalCost)} vs B{' '}
            {formatINR(visible[hoveredIdx].analysis.optionB.totalCost)}
          </div>
        ) : (
          <div className="chart-tooltip-inline muted">Hover bars for exact INR amounts</div>
        )}
      </div>
    </div>
  );
}

export function CategoryDonutChart({ categoryTotals, totalSpend }) {
  if (categoryTotals.length === 0 || totalSpend <= 0) return null;

  const size = 180;
  const stroke = 24;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;
  const segments = categoryTotals.map((entry, idx) => {
    const ratio = entry.spend / totalSpend;
    const dash = ratio * circumference;
    const offset = -cumulativeOffset;
    cumulativeOffset += dash;
    return {
      ...entry,
      ratio,
      color: CHART_PALETTE[idx % CHART_PALETTE.length],
      dash,
      offset,
    };
  });

  return (
    <div className="donut-layout">
      <div className="donut-svg-wrap">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label="Category spending donut chart"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--bg-subtle)"
            strokeWidth={stroke}
          />
          <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
            {segments.map((seg) => (
              <circle
                key={seg.category}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={stroke}
                strokeDasharray={`${seg.dash} ${circumference - seg.dash}`}
                strokeDashoffset={seg.offset}
                className="donut-segment"
              />
            ))}
          </g>
        </svg>
        <div className="donut-center">
          <span className="donut-center-label">Total</span>
          <strong className="donut-center-value">{formatINR(totalSpend)}</strong>
        </div>
      </div>

      <div className="donut-legend">
        {segments.map((seg) => (
          <div key={seg.category} className="donut-legend-row">
            <span className="legend-swatch" style={{ background: seg.color }} />
            <span className="donut-legend-name">{seg.category}</span>
            <span className="donut-legend-val">
              {formatINR(seg.spend)}{' '}
              <small>({Math.round(seg.ratio * 100)}%)</small>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
