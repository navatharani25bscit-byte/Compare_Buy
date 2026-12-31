import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

import '../models/comparison_record.dart';
import '../widgets/comparison_result_card.dart';

class HistoryScreen extends StatefulWidget {
  const HistoryScreen({
    super.key,
    required this.records,
    required this.onDeleteRecord,
    required this.onLoadSample,
    required this.onStartCompare,
  });

  final List<ComparisonRecord> records;
  final Future<void> Function(String id) onDeleteRecord;
  final VoidCallback onLoadSample;
  final VoidCallback onStartCompare;

  @override
  State<HistoryScreen> createState() => _HistoryScreenState();
}

class _HistoryScreenState extends State<HistoryScreen> {
  final _searchController = TextEditingController();
  String _selectedCategory = 'All';

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  List<ComparisonRecord> get _filteredRecords {
    final query = _searchController.text.trim().toLowerCase();
    return widget.records.where((record) {
      final matchesCategory =
          _selectedCategory == 'All' || record.category == _selectedCategory;
      if (!matchesCategory) return false;
      if (query.isEmpty) return true;
      return record.title.toLowerCase().contains(query) ||
          record.optionA.name.toLowerCase().contains(query) ||
          record.optionB.name.toLowerCase().contains(query) ||
          record.optionA.seller.toLowerCase().contains(query) ||
          record.optionB.seller.toLowerCase().contains(query);
    }).toList();
  }

  void _showDetails(ComparisonRecord record) {
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      showDragHandle: true,
      builder: (context) {
        return DraggableScrollableSheet(
          expand: false,
          initialChildSize: 0.78,
          minChildSize: 0.45,
          maxChildSize: 0.95,
          builder: (context, scrollController) {
            return ListView(
              controller: scrollController,
              padding: const EdgeInsets.fromLTRB(16, 4, 16, 24),
              children: [
                Text(
                  record.title,
                  style: Theme.of(context).textTheme.titleLarge?.copyWith(
                        fontWeight: FontWeight.w800,
                      ),
                ),
                const SizedBox(height: 4),
                Text(
                  '${record.category} • Saved ${record.createdAt.toIso8601String().split('T').first}',
                  style: Theme.of(context).textTheme.bodySmall?.copyWith(
                        color: Theme.of(context).colorScheme.onSurfaceVariant,
                      ),
                ),
                const SizedBox(height: 14),
                ComparisonResultCard(record: record),
                if (record.notes.trim().isNotEmpty) ...[
                  const SizedBox(height: 12),
                  Card(
                    child: Padding(
                      padding: const EdgeInsets.all(14),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Notes',
                            style: Theme.of(context).textTheme.labelLarge,
                          ),
                          const SizedBox(height: 4),
                          Text(record.notes),
                        ],
                      ),
                    ),
                  ),
                ],
                const SizedBox(height: 14),
                Row(
                  children: [
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: () async {
                          await Clipboard.setData(
                            ClipboardData(text: record.toPlainTextSummary()),
                          );
                          if (!context.mounted) return;
                          ScaffoldMessenger.of(context).showSnackBar(
                            const SnackBar(content: Text('Summary copied to clipboard.')),
                          );
                        },
                        icon: const Icon(Icons.copy_outlined),
                        label: const Text('Copy summary'),
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: FilledButton.tonalIcon(
                        onPressed: () async {
                          Navigator.of(context).pop();
                          await widget.onDeleteRecord(record.id);
                        },
                        icon: const Icon(Icons.delete_outline),
                        label: const Text('Delete'),
                      ),
                    ),
                  ],
                ),
              ],
            );
          },
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    final filtered = _filteredRecords;
    final categories = ['All', ...ComparisonRecord.categories];

    return Scaffold(
      appBar: AppBar(title: const Text('Saved records')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 10, 16, 6),
            child: TextField(
              controller: _searchController,
              onChanged: (_) => setState(() {}),
              decoration: InputDecoration(
                prefixIcon: const Icon(Icons.search),
                hintText: 'Search by product or seller',
                suffixIcon: _searchController.text.isEmpty
                    ? null
                    : IconButton(
                        onPressed: () {
                          _searchController.clear();
                          setState(() {});
                        },
                        icon: const Icon(Icons.close),
                      ),
              ),
            ),
          ),
          SizedBox(
            height: 46,
            child: ListView.separated(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 16),
              itemCount: categories.length,
              separatorBuilder: (_, _) => const SizedBox(width: 8),
              itemBuilder: (context, index) {
                final category = categories[index];
                return FilterChip(
                  label: Text(category),
                  selected: _selectedCategory == category,
                  onSelected: (_) => setState(() => _selectedCategory = category),
                );
              },
            ),
          ),
          Expanded(
            child: filtered.isEmpty
                ? Center(
                    child: Padding(
                      padding: const EdgeInsets.all(24),
                      child: Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Icon(
                            Icons.inventory_2_outlined,
                            size: 44,
                            color: colors.onSurfaceVariant,
                          ),
                          const SizedBox(height: 12),
                          Text(
                            widget.records.isEmpty
                                ? 'No comparison records saved yet'
                                : 'No matching records',
                            style: theme.textTheme.titleMedium?.copyWith(
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                          const SizedBox(height: 6),
                          Text(
                            widget.records.isEmpty
                                ? 'Create a new comparison or load a sample record to get started.'
                                : 'Try clearing your search or selecting another category.',
                            textAlign: TextAlign.center,
                            style: theme.textTheme.bodySmall?.copyWith(
                              color: colors.onSurfaceVariant,
                            ),
                          ),
                          if (widget.records.isEmpty) ...[
                            const SizedBox(height: 14),
                            Wrap(
                              spacing: 10,
                              children: [
                                FilledButton.icon(
                                  onPressed: widget.onStartCompare,
                                  icon: const Icon(Icons.add),
                                  label: const Text('New comparison'),
                                ),
                                OutlinedButton.icon(
                                  onPressed: widget.onLoadSample,
                                  icon: const Icon(Icons.auto_fix_high_outlined),
                                  label: const Text('Sample'),
                                ),
                              ],
                            ),
                          ],
                        ],
                      ),
                    ),
                  )
                : ListView.separated(
                    padding: const EdgeInsets.fromLTRB(16, 10, 16, 24),
                    itemCount: filtered.length,
                    separatorBuilder: (_, _) => const SizedBox(height: 10),
                    itemBuilder: (context, index) {
                      final record = filtered[index];
                      return Card(
                        child: ListTile(
                          onTap: () => _showDetails(record),
                          leading: CircleAvatar(
                            backgroundColor: colors.primaryContainer,
                            foregroundColor: colors.onPrimaryContainer,
                            child: Text(
                              record.recommendedSide == 'Tie'
                                  ? '='
                                  : record.recommendedSide,
                              style: const TextStyle(fontWeight: FontWeight.w800),
                            ),
                          ),
                          title: Text(
                            record.title,
                            style: const TextStyle(fontWeight: FontWeight.w700),
                          ),
                          subtitle: Text(
                            '${record.optionA.name} (${record.optionA.totalCost.toStringAsFixed(0)}) '
                            'vs ${record.optionB.name} (${record.optionB.totalCost.toStringAsFixed(0)})\n'
                            '${record.category} • ${record.summaryReason}',
                            maxLines: 3,
                            overflow: TextOverflow.ellipsis,
                          ),
                          isThreeLine: true,
                          trailing: IconButton(
                            tooltip: 'Delete record',
                            icon: const Icon(Icons.delete_outline),
                            onPressed: () => widget.onDeleteRecord(record.id),
                          ),
                        ),
                      );
                    },
                  ),
          ),
        ],
      ),
    );
  }
}
