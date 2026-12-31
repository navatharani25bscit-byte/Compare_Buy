import 'package:flutter_test/flutter_test.dart';

import 'package:compare_buy/app.dart';
import 'package:compare_buy/models/comparison_record.dart';
import 'package:compare_buy/services/comparison_storage.dart';

class _InMemoryComparisonStorage extends ComparisonStorage {
  List<ComparisonRecord> saved = <ComparisonRecord>[];

  @override
  Future<List<ComparisonRecord>> loadRecords() async => List.of(saved);

  @override
  Future<void> saveRecords(List<ComparisonRecord> records) async {
    saved = List.of(records);
  }
}

void main() {
  test('ProductOption computes discount, tax, shipping, and unit cost', () {
    const option = ProductOption(
      name: 'Rice Bag',
      price: 1000,
      discountPercent: 10,
      taxPercent: 5,
      shippingCost: 55,
      quantity: 5,
      unit: 'kg',
    );

    expect(option.discountAmount, closeTo(100, 0.001));
    expect(option.discountedPrice, closeTo(900, 0.001));
    expect(option.taxAmount, closeTo(45, 0.001));
    expect(option.totalCost, closeTo(1000, 0.001));
    expect(option.effectiveUnitPrice, closeTo(200, 0.001));
  });

  test('ComparisonRecord serializes and recommends higher-value option', () {
    final sample = ComparisonRecord.sample();
    final encoded = ComparisonRecord.encodeList([sample]);
    final decoded = ComparisonRecord.decodeList(encoded);

    expect(decoded.length, 1);
    expect(decoded.first.title, sample.title);
    expect(decoded.first.optionA.hasInvoice, isTrue);
    expect(decoded.first.optionB.hasInvoice, isFalse);
    expect(decoded.first.scoreA, greaterThan(decoded.first.scoreB));
    expect(decoded.first.recommendedSide, 'A');
  });

  testWidgets('CompareBuy app shell renders navigation tabs', (tester) async {
    await tester.pumpWidget(CompareBuyApp(storage: _InMemoryComparisonStorage()));
    await tester.pumpAndSettle();

    expect(find.text('CompareBuy'), findsOneWidget);
    expect(find.text('Home'), findsOneWidget);
    expect(find.text('Compare'), findsOneWidget);
    expect(find.text('Records'), findsOneWidget);
    expect(find.text('Guide'), findsOneWidget);
  });
}
