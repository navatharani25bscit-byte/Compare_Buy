import 'package:material_ui/material_ui.dart';

import '../models/comparison_record.dart';

class ComparisonResultCard extends StatelessWidget {
  const ComparisonResultCard({
    super.key,
    required this.record,
    this.compact = false,
  });

  final ComparisonRecord record;
  final bool compact;

  String _money(double amount) => amount.toStringAsFixed(2);

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    final rec = record.recommendedSide;
    final scoreA = record.scoreA;
    final scoreB = record.scoreB;

    return Card(
      child: Padding(
        padding: EdgeInsets.all(compact ? 14 : 18),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Side-by-Side Result',
                        style: theme.textTheme.labelMedium?.copyWith(
                          color: colors.primary,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        rec == 'Tie'
                            ? 'Evenly matched options'
                            : 'Option $rec (${record.recommendedOption!.name}) recommended',
                        style: theme.textTheme.titleMedium?.copyWith(
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ],
                  ),
                ),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                  decoration: BoxDecoration(
                    color: colors.primaryContainer,
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Text(
                    rec == 'Tie' ? 'TIE' : 'Diff ${_money(record.priceDifference)}',
                    style: theme.textTheme.labelSmall?.copyWith(
                      color: colors.onPrimaryContainer,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 10),
            Text(
              record.summaryReason,
              style: theme.textTheme.bodyMedium?.copyWith(
                color: colors.onSurfaceVariant,
              ),
            ),
            const SizedBox(height: 16),
            _ScoreBar(
              label: 'A: ${record.optionA.name}',
              score: scoreA,
              isWinner: rec == 'A',
            ),
            const SizedBox(height: 10),
            _ScoreBar(
              label: 'B: ${record.optionB.name}',
              score: scoreB,
              isWinner: rec == 'B',
            ),
            if (!compact) ...[
              const SizedBox(height: 16),
              const Divider(height: 1),
              const SizedBox(height: 12),
              _MetricRow(
                label: 'Metric',
                valueA: 'Option A',
                valueB: 'Option B',
                isHeader: true,
              ),
              const SizedBox(height: 8),
              _MetricRow(
                label: 'Seller',
                valueA: record.optionA.seller.isEmpty ? '-' : record.optionA.seller,
                valueB: record.optionB.seller.isEmpty ? '-' : record.optionB.seller,
              ),
              _MetricRow(
                label: 'List price',
                valueA: _money(record.optionA.price),
                valueB: _money(record.optionB.price),
              ),
              _MetricRow(
                label: 'Discount',
                valueA: '-${_money(record.optionA.discountAmount)}',
                valueB: '-${_money(record.optionB.discountAmount)}',
              ),
              _MetricRow(
                label: 'Tax',
                valueA: '+${_money(record.optionA.taxAmount)}',
                valueB: '+${_money(record.optionB.taxAmount)}',
              ),
              _MetricRow(
                label: 'Shipping',
                valueA: '+${_money(record.optionA.shippingCost)}',
                valueB: '+${_money(record.optionB.shippingCost)}',
              ),
              const Divider(height: 16),
              _MetricRow(
                label: 'Total landed cost',
                valueA: _money(record.optionA.totalCost),
                valueB: _money(record.optionB.totalCost),
                emphasize: true,
              ),
              _MetricRow(
                label: 'Effective unit cost',
                valueA: '${_money(record.optionA.effectiveUnitPrice)} / ${record.optionA.unit}',
                valueB: '${_money(record.optionB.effectiveUnitPrice)} / ${record.optionB.unit}',
                emphasize: true,
              ),
              _MetricRow(
                label: 'Warranty',
                valueA: '${record.optionA.warrantyMonths} mo',
                valueB: '${record.optionB.warrantyMonths} mo',
              ),
              _MetricRow(
                label: 'Return window',
                valueA: '${record.optionA.returnWindowDays} days',
                valueB: '${record.optionB.returnWindowDays} days',
              ),
              _MetricRow(
                label: 'Written invoice',
                valueA: record.optionA.hasInvoice ? 'Yes' : 'No',
                valueB: record.optionB.hasInvoice ? 'Yes' : 'No',
              ),
              const SizedBox(height: 10),
              Text(
                'Score breakdown: 60% effective unit cost, 15% warranty (up to 36 mo), '
                '15% return window (up to 30 days), 10% written invoice.',
                style: theme.textTheme.bodySmall?.copyWith(
                  color: colors.onSurfaceVariant,
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}

class _ScoreBar extends StatelessWidget {
  const _ScoreBar({
    required this.label,
    required this.score,
    required this.isWinner,
  });

  final String label;
  final double score;
  final bool isWinner;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final progress = (score / 100).clamp(0.0, 1.0);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Expanded(
              child: Text(
                label,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: TextStyle(
                  fontWeight: isWinner ? FontWeight.w700 : FontWeight.w500,
                ),
              ),
            ),
            const SizedBox(width: 8),
            Text(
              '${score.toStringAsFixed(1)} / 100',
              style: TextStyle(
                fontWeight: FontWeight.w700,
                color: isWinner ? colors.primary : colors.onSurfaceVariant,
              ),
            ),
          ],
        ),
        const SizedBox(height: 6),
        ClipRRect(
          borderRadius: BorderRadius.circular(8),
          child: LinearProgressIndicator(
            value: progress,
            minHeight: 8,
            backgroundColor: colors.surfaceContainerHighest,
            valueColor: AlwaysStoppedAnimation<Color>(
              isWinner ? colors.primary : colors.secondary,
            ),
          ),
        ),
      ],
    );
  }
}

class _MetricRow extends StatelessWidget {
  const _MetricRow({
    required this.label,
    required this.valueA,
    required this.valueB,
    this.isHeader = false,
    this.emphasize = false,
  });

  final String label;
  final String valueA;
  final String valueB;
  final bool isHeader;
  final bool emphasize;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    final style = isHeader
        ? theme.textTheme.labelMedium?.copyWith(
            fontWeight: FontWeight.w700,
            color: colors.onSurfaceVariant,
          )
        : theme.textTheme.bodySmall?.copyWith(
            fontWeight: emphasize ? FontWeight.w700 : FontWeight.w400,
          );

    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            flex: 4,
            child: Text(
              label,
              style: isHeader
                  ? style
                  : style?.copyWith(
                      color: emphasize ? colors.onSurface : colors.onSurfaceVariant,
                    ),
            ),
          ),
          const SizedBox(width: 8),
          Expanded(
            flex: 3,
            child: Text(valueA, textAlign: TextAlign.right, style: style),
          ),
          const SizedBox(width: 8),
          Expanded(
            flex: 3,
            child: Text(valueB, textAlign: TextAlign.right, style: style),
          ),
        ],
      ),
    );
  }
}
