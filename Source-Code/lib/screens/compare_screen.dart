import 'package:material_ui/material_ui.dart';

import '../models/comparison_record.dart';
import '../widgets/comparison_result_card.dart';

class CompareScreen extends StatefulWidget {
  const CompareScreen({super.key, required this.onSaveRecord});

  final Future<void> Function(ComparisonRecord record) onSaveRecord;

  @override
  State<CompareScreen> createState() => _CompareScreenState();
}

class _OptionControllers {
  final name = TextEditingController();
  final seller = TextEditingController();
  final price = TextEditingController();
  final quantity = TextEditingController(text: '1');
  final unit = TextEditingController(text: 'unit');
  final shipping = TextEditingController(text: '0');
  final tax = TextEditingController(text: '0');
  final discount = TextEditingController(text: '0');
  final warranty = TextEditingController(text: '0');
  final returnDays = TextEditingController(text: '7');
  bool hasInvoice = true;

  void applyOption(ProductOption option) {
    name.text = option.name;
    seller.text = option.seller;
    price.text = option.price.toStringAsFixed(0);
    quantity.text = option.quantity.toString();
    unit.text = option.unit;
    shipping.text = option.shippingCost.toStringAsFixed(0);
    tax.text = option.taxPercent.toStringAsFixed(0);
    discount.text = option.discountPercent.toStringAsFixed(0);
    warranty.text = option.warrantyMonths.toString();
    returnDays.text = option.returnWindowDays.toString();
    hasInvoice = option.hasInvoice;
  }

  void clear() {
    name.clear();
    seller.clear();
    price.clear();
    quantity.text = '1';
    unit.text = 'unit';
    shipping.text = '0';
    tax.text = '0';
    discount.text = '0';
    warranty.text = '0';
    returnDays.text = '7';
    hasInvoice = true;
  }

  ProductOption toOption(String fallbackName) {
    return ProductOption(
      name: name.text.trim().isEmpty ? fallbackName : name.text.trim(),
      seller: seller.text.trim(),
      price: double.tryParse(price.text.trim()) ?? 0,
      quantity: double.tryParse(quantity.text.trim()) ?? 1,
      unit: unit.text.trim().isEmpty ? 'unit' : unit.text.trim(),
      shippingCost: double.tryParse(shipping.text.trim()) ?? 0,
      taxPercent: double.tryParse(tax.text.trim()) ?? 0,
      discountPercent: double.tryParse(discount.text.trim()) ?? 0,
      warrantyMonths: int.tryParse(warranty.text.trim()) ?? 0,
      returnWindowDays: int.tryParse(returnDays.text.trim()) ?? 0,
      hasInvoice: hasInvoice,
    );
  }

  void dispose() {
    name.dispose();
    seller.dispose();
    price.dispose();
    quantity.dispose();
    unit.dispose();
    shipping.dispose();
    tax.dispose();
    discount.dispose();
    warranty.dispose();
    returnDays.dispose();
  }
}

class _CompareScreenState extends State<CompareScreen> {
  final _formKey = GlobalKey<FormState>();
  final _titleController = TextEditingController();
  final _notesController = TextEditingController();
  final _optionA = _OptionControllers();
  final _optionB = _OptionControllers();
  String _selectedCategory = ComparisonRecord.categories.first;
  ComparisonRecord? _calculated;
  bool _saving = false;

  @override
  void dispose() {
    _titleController.dispose();
    _notesController.dispose();
    _optionA.dispose();
    _optionB.dispose();
    super.dispose();
  }

  void _loadSample() {
    final sample = ComparisonRecord.sample();
    setState(() {
      _titleController.text = sample.title;
      _notesController.text = sample.notes;
      _selectedCategory = sample.category;
      _optionA.applyOption(sample.optionA);
      _optionB.applyOption(sample.optionB);
      _calculated = sample;
    });
  }

  void _clearAll() {
    setState(() {
      _titleController.clear();
      _notesController.clear();
      _selectedCategory = ComparisonRecord.categories.first;
      _optionA.clear();
      _optionB.clear();
      _calculated = null;
    });
  }

  ComparisonRecord _buildRecord() {
    return ComparisonRecord(
      id: DateTime.now().microsecondsSinceEpoch.toString(),
      title: _titleController.text.trim(),
      category: _selectedCategory,
      notes: _notesController.text.trim(),
      createdAt: DateTime.now(),
      optionA: _optionA.toOption('Option A'),
      optionB: _optionB.toOption('Option B'),
    );
  }

  void _calculate() {
    if (!(_formKey.currentState?.validate() ?? false)) return;
    setState(() {
      _calculated = _buildRecord();
    });
  }

  Future<void> _saveRecord() async {
    if (!(_formKey.currentState?.validate() ?? false)) return;
    final record = _buildRecord();
    setState(() {
      _calculated = record;
      _saving = true;
    });
    await widget.onSaveRecord(record);
    if (!mounted) return;
    setState(() {
      _saving = false;
    });
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text('Saved "${record.title}" to comparison records.')),
    );
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Scaffold(
      appBar: AppBar(
        title: const Text('Compare purchase'),
        actions: [
          TextButton.icon(
            onPressed: _loadSample,
            icon: const Icon(Icons.auto_fix_high_outlined, size: 18),
            label: const Text('Sample'),
          ),
          IconButton(
            tooltip: 'Clear form',
            onPressed: _clearAll,
            icon: const Icon(Icons.refresh_outlined),
          ),
        ],
      ),
      body: Form(
        key: _formKey,
        child: ListView(
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 32),
          children: [
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Purchase Record Details',
                      style: theme.textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w700),
                    ),
                    const SizedBox(height: 12),
                    TextFormField(
                      controller: _titleController,
                      decoration: const InputDecoration(
                        labelText: 'Product or service title',
                        hintText: 'e.g., Wireless Headphones, Cooking Oil 5L',
                      ),
                      validator: (value) {
                        if (value == null || value.trim().isEmpty) {
                          return 'Enter a title for this comparison record.';
                        }
                        return null;
                      },
                    ),
                    const SizedBox(height: 12),
                    Text('Category', style: theme.textTheme.labelLarge),
                    const SizedBox(height: 8),
                    Wrap(
                      spacing: 8,
                      runSpacing: 6,
                      children: ComparisonRecord.categories.map((category) {
                        return ChoiceChip(
                          label: Text(category),
                          selected: _selectedCategory == category,
                          onSelected: (_) => setState(() => _selectedCategory = category),
                        );
                      }).toList(),
                    ),
                    const SizedBox(height: 12),
                    TextFormField(
                      controller: _notesController,
                      maxLines: 2,
                      decoration: const InputDecoration(
                        labelText: 'Notes / evidence reminder (optional)',
                        hintText: 'Screenshot date, store offer, or warranty terms',
                      ),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 14),
            _OptionInputCard(
              badge: 'Option A',
              controllers: _optionA,
              onInvoiceChanged: (value) => setState(() => _optionA.hasInvoice = value),
            ),
            const SizedBox(height: 14),
            _OptionInputCard(
              badge: 'Option B',
              controllers: _optionB,
              onInvoiceChanged: (value) => setState(() => _optionB.hasInvoice = value),
            ),
            const SizedBox(height: 16),
            Row(
              children: [
                Expanded(
                  child: OutlinedButton.icon(
                    onPressed: _calculate,
                    icon: const Icon(Icons.calculate_outlined),
                    label: const Text('Calculate'),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: FilledButton.icon(
                    onPressed: _saving ? null : _saveRecord,
                    icon: const Icon(Icons.save_outlined),
                    label: Text(_saving ? 'Saving...' : 'Save record'),
                  ),
                ),
              ],
            ),
            if (_calculated != null) ...[
              const SizedBox(height: 18),
              ComparisonResultCard(record: _calculated!),
            ],
          ],
        ),
      ),
    );
  }
}

class _OptionInputCard extends StatelessWidget {
  const _OptionInputCard({
    required this.badge,
    required this.controllers,
    required this.onInvoiceChanged,
  });

  final String badge;
  final _OptionControllers controllers;
  final ValueChanged<bool> onInvoiceChanged;

  String? _requiredPositiveNumber(String? value, String label) {
    final parsed = double.tryParse((value ?? '').trim());
    if (parsed == null || parsed <= 0) {
      return 'Enter valid $label';
    }
    return null;
  }

  String? _optionalNonNegative(String? value) {
    final text = (value ?? '').trim();
    if (text.isEmpty) return null;
    final parsed = double.tryParse(text);
    if (parsed == null || parsed < 0) {
      return 'Invalid';
    }
    return null;
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
              decoration: BoxDecoration(
                color: colors.primaryContainer,
                borderRadius: BorderRadius.circular(10),
              ),
              child: Text(
                badge,
                style: theme.textTheme.labelMedium?.copyWith(
                  color: colors.onPrimaryContainer,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ),
            const SizedBox(height: 12),
            TextFormField(
              controller: controllers.name,
              decoration: InputDecoration(
                labelText: '$badge product name',
                hintText: 'Brand, model, or pack size',
              ),
              validator: (value) {
                if (value == null || value.trim().isEmpty) {
                  return 'Enter a name for $badge.';
                }
                return null;
              },
            ),
            const SizedBox(height: 10),
            TextFormField(
              controller: controllers.seller,
              decoration: const InputDecoration(
                labelText: 'Seller / store (optional)',
              ),
            ),
            const SizedBox(height: 10),
            Row(
              children: [
                Expanded(
                  child: TextFormField(
                    controller: controllers.price,
                    keyboardType: const TextInputType.numberWithOptions(decimal: true),
                    decoration: const InputDecoration(labelText: 'List price'),
                    validator: (value) => _requiredPositiveNumber(value, 'price'),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: TextFormField(
                    controller: controllers.discount,
                    keyboardType: const TextInputType.numberWithOptions(decimal: true),
                    decoration: const InputDecoration(labelText: 'Discount %'),
                    validator: _optionalNonNegative,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 10),
            Row(
              children: [
                Expanded(
                  child: TextFormField(
                    controller: controllers.tax,
                    keyboardType: const TextInputType.numberWithOptions(decimal: true),
                    decoration: const InputDecoration(labelText: 'Tax / GST %'),
                    validator: _optionalNonNegative,
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: TextFormField(
                    controller: controllers.shipping,
                    keyboardType: const TextInputType.numberWithOptions(decimal: true),
                    decoration: const InputDecoration(labelText: 'Shipping / fee'),
                    validator: _optionalNonNegative,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 10),
            Row(
              children: [
                Expanded(
                  child: TextFormField(
                    controller: controllers.quantity,
                    keyboardType: const TextInputType.numberWithOptions(decimal: true),
                    decoration: const InputDecoration(labelText: 'Quantity'),
                    validator: (value) => _requiredPositiveNumber(value, 'qty'),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: TextFormField(
                    controller: controllers.unit,
                    decoration: const InputDecoration(labelText: 'Unit (kg, L, pc)'),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 10),
            Row(
              children: [
                Expanded(
                  child: TextFormField(
                    controller: controllers.warranty,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(labelText: 'Warranty (months)'),
                    validator: _optionalNonNegative,
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: TextFormField(
                    controller: controllers.returnDays,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(labelText: 'Return (days)'),
                    validator: _optionalNonNegative,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 6),
            CheckboxListTile(
              value: controllers.hasInvoice,
              contentPadding: EdgeInsets.zero,
              controlAffinity: ListTileControlAffinity.leading,
              title: const Text('Written invoice / bill provided'),
              subtitle: const Text('Helpful for warranty claims and lawful dispute resolution'),
              onChanged: (value) => onInvoiceChanged(value ?? false),
            ),
          ],
        ),
      ),
    );
  }
}
