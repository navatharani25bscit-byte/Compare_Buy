import 'package:material_ui/material_ui.dart';

import '../models/comparison_record.dart';

class GuideScreen extends StatefulWidget {
  const GuideScreen({super.key});

  @override
  State<GuideScreen> createState() => _GuideScreenState();
}

class _GuideScreenState extends State<GuideScreen> {
  static const List<ConsumerGuideSection> _sections = [
    ConsumerGuideSection(
      title: 'Why keep comparison records?',
      subtitle: 'Prevent confusion, impulse buys, and missing proof later.',
      iconName: 'shield',
      points: [
        'Compare final landed cost instead of relying only on advertised discounts.',
        'Keep a dated log of seller name, advertised price, tax, shipping, and warranty.',
        'Records help you verify whether a delivered product matches the agreed offer.',
      ],
    ),
    ConsumerGuideSection(
      title: 'Hidden costs & red flags',
      subtitle: 'Watch for pricing patterns that distort true value.',
      iconName: 'warning',
      points: [
        'Low sticker prices offset by high delivery, handling, or convenience fees.',
        'Different pack sizes or units that hide a higher effective price per unit.',
        'Missing written invoice, vague warranty promises, or no clear return window.',
        'Pressure tactics such as unverified flash timers or unofficial payment links.',
      ],
    ),
    ConsumerGuideSection(
      title: 'Lawful next steps for disputes',
      subtitle: 'Calm, documented steps if a purchase goes wrong.',
      iconName: 'gavel',
      points: [
        '1. Preserve evidence: invoice/receipt, screenshots, comparison record, and messages.',
        '2. Contact the seller in writing first with your order ID and requested resolution.',
        '3. Escalate to the platform grievance officer, brand warranty desk, or payment provider.',
        '4. If unresolved, file a complaint with your national or local consumer helpline/commission.',
      ],
    ),
  ];

  static const List<String> _checklistItems = [
    'Compared total cost including tax and shipping',
    'Checked effective price per unit or pack size',
    'Confirmed warranty duration and service coverage',
    'Verified return, exchange, or refund window',
    'Ensured a written invoice or digital receipt is issued',
    'Saved a screenshot of the listing before checkout',
  ];

  final Set<int> _checked = <int>{};

  IconData _iconFor(String name) {
    return switch (name) {
      'shield' => Icons.shield_outlined,
      'warning' => Icons.report_problem_outlined,
      'gavel' => Icons.gavel_outlined,
      _ => Icons.info_outline,
    };
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;

    return Scaffold(
      appBar: AppBar(title: const Text('Consumer guide')),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 28),
        children: [
          Card(
            color: colors.secondaryContainer,
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Icon(Icons.lightbulb_outline, color: colors.onSecondaryContainer),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Text(
                      'Educational information only: this guide helps you organize purchase '
                      'comparison records and understand common lawful consumer steps. '
                      'It is not formal legal advice.',
                      style: theme.textTheme.bodySmall?.copyWith(
                        color: colors.onSecondaryContainer,
                        height: 1.4,
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 14),
          ..._sections.map(
            (section) => Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: Card(
                child: ExpansionTile(
                  initiallyExpanded: true,
                  leading: Icon(_iconFor(section.iconName), color: colors.primary),
                  title: Text(
                    section.title,
                    style: const TextStyle(fontWeight: FontWeight.w700),
                  ),
                  subtitle: Text(section.subtitle),
                  childrenPadding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                  children: section.points
                      .map(
                        (point) => Padding(
                          padding: const EdgeInsets.only(top: 8),
                          child: Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Icon(Icons.check_circle_outline, size: 18, color: colors.primary),
                              const SizedBox(width: 10),
                              Expanded(
                                child: Text(point, style: const TextStyle(height: 1.35)),
                              ),
                            ],
                          ),
                        ),
                      )
                      .toList(),
                ),
              ),
            ),
          ),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Icon(Icons.checklist_outlined, color: colors.primary),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          'Pre-purchase checklist',
                          style: theme.textTheme.titleMedium?.copyWith(
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ),
                      Text(
                        '${_checked.length}/${_checklistItems.length}',
                        style: theme.textTheme.labelMedium?.copyWith(
                          color: colors.primary,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  ...List.generate(_checklistItems.length, (index) {
                    return CheckboxListTile(
                      value: _checked.contains(index),
                      contentPadding: EdgeInsets.zero,
                      controlAffinity: ListTileControlAffinity.leading,
                      title: Text(_checklistItems[index]),
                      onChanged: (value) {
                        setState(() {
                          if (value ?? false) {
                            _checked.add(index);
                          } else {
                            _checked.remove(index);
                          }
                        });
                      },
                    );
                  }),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
