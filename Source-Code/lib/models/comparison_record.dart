import 'dart:convert';

class ProductOption {
  const ProductOption({
    required this.name,
    this.seller = '',
    required this.price,
    this.quantity = 1,
    this.unit = 'unit',
    this.shippingCost = 0,
    this.taxPercent = 0,
    this.discountPercent = 0,
    this.warrantyMonths = 0,
    this.returnWindowDays = 0,
    this.hasInvoice = true,
  });

  final String name;
  final String seller;
  final double price;
  final double quantity;
  final String unit;
  final double shippingCost;
  final double taxPercent;
  final double discountPercent;
  final int warrantyMonths;
  final int returnWindowDays;
  final bool hasInvoice;

  double get discountAmount => price * (discountPercent.clamp(0.0, 100.0) / 100.0);

  double get discountedPrice => (price - discountAmount).clamp(0.0, double.infinity);

  double get taxAmount => discountedPrice * (taxPercent.clamp(0.0, 100.0) / 100.0);

  double get totalCost => discountedPrice + taxAmount + shippingCost.clamp(0.0, double.infinity);

  double get effectiveUnitPrice => quantity > 0 ? totalCost / quantity : totalCost;

  Map<String, dynamic> toJson() {
    return {
      'name': name,
      'seller': seller,
      'price': price,
      'quantity': quantity,
      'unit': unit,
      'shippingCost': shippingCost,
      'taxPercent': taxPercent,
      'discountPercent': discountPercent,
      'warrantyMonths': warrantyMonths,
      'returnWindowDays': returnWindowDays,
      'hasInvoice': hasInvoice,
    };
  }

  factory ProductOption.fromJson(Map<String, dynamic> json) {
    return ProductOption(
      name: (json['name'] as String?)?.trim() ?? 'Option',
      seller: (json['seller'] as String?)?.trim() ?? '',
      price: (json['price'] as num?)?.toDouble() ?? 0,
      quantity: (json['quantity'] as num?)?.toDouble() ?? 1,
      unit: (json['unit'] as String?)?.trim().isNotEmpty == true
          ? (json['unit'] as String).trim()
          : 'unit',
      shippingCost: (json['shippingCost'] as num?)?.toDouble() ?? 0,
      taxPercent: (json['taxPercent'] as num?)?.toDouble() ?? 0,
      discountPercent: (json['discountPercent'] as num?)?.toDouble() ?? 0,
      warrantyMonths: (json['warrantyMonths'] as num?)?.toInt() ?? 0,
      returnWindowDays: (json['returnWindowDays'] as num?)?.toInt() ?? 0,
      hasInvoice: (json['hasInvoice'] as bool?) ?? true,
    );
  }
}

class ComparisonRecord {
  const ComparisonRecord({
    required this.id,
    required this.title,
    required this.category,
    this.notes = '',
    required this.createdAt,
    required this.optionA,
    required this.optionB,
  });

  final String id;
  final String title;
  final String category;
  final String notes;
  final DateTime createdAt;
  final ProductOption optionA;
  final ProductOption optionB;

  static const List<String> categories = [
    'Electronics',
    'Groceries',
    'Home & Kitchen',
    'Clothing',
    'Appliances',
    'Services',
    'Other',
  ];

  double get scoreA => _calculateScore(optionA, optionB);

  double get scoreB => _calculateScore(optionB, optionA);

  double get priceDifference => (optionA.totalCost - optionB.totalCost).abs();

  double get unitPriceDifference =>
      (optionA.effectiveUnitPrice - optionB.effectiveUnitPrice).abs();

  String get cheaperSide {
    final diff = optionA.effectiveUnitPrice - optionB.effectiveUnitPrice;
    if (diff.abs() < 0.01) return 'Tie';
    return diff < 0 ? 'A' : 'B';
  }

  String get recommendedSide {
    final diff = scoreA - scoreB;
    if (diff.abs() < 0.5) return 'Tie';
    return diff > 0 ? 'A' : 'B';
  }

  ProductOption? get recommendedOption {
    return switch (recommendedSide) {
      'A' => optionA,
      'B' => optionB,
      _ => null,
    };
  }

  String get summaryReason {
    final rec = recommendedSide;
    if (rec == 'Tie') {
      return 'Both options score evenly on unit cost, warranty, return window, and invoice coverage.';
    }
    final winner = rec == 'A' ? optionA : optionB;
    final other = rec == 'A' ? optionB : optionA;
    final reasons = <String>[];
    if (winner.effectiveUnitPrice + 0.01 < other.effectiveUnitPrice) {
      reasons.add('lower cost per ${winner.unit}');
    }
    if (winner.warrantyMonths > other.warrantyMonths) {
      reasons.add('longer warranty');
    }
    if (winner.returnWindowDays > other.returnWindowDays) {
      reasons.add('better return window');
    }
    if (winner.hasInvoice && !other.hasInvoice) {
      reasons.add('written invoice provided');
    }
    if (reasons.isEmpty) {
      return '${winner.name} offers a more balanced overall purchase record.';
    }
    return '${winner.name} leads due to ${reasons.join(', ')}.';
  }

  double _calculateScore(ProductOption target, ProductOption other) {
    final targetUnit = target.effectiveUnitPrice;
    final otherUnit = other.effectiveUnitPrice;
    double costScore;
    if (targetUnit <= 0 && otherUnit <= 0) {
      costScore = 60;
    } else if (targetUnit <= 0) {
      costScore = 60;
    } else if (otherUnit <= 0) {
      costScore = 0;
    } else {
      final minUnit = targetUnit < otherUnit ? targetUnit : otherUnit;
      costScore = (minUnit / targetUnit) * 60;
    }

    final warrantyScore = (target.warrantyMonths.clamp(0, 36) / 36) * 15;
    final returnScore = (target.returnWindowDays.clamp(0, 30) / 30) * 15;
    final invoiceScore = target.hasInvoice ? 10.0 : 0.0;
    return costScore + warrantyScore + returnScore + invoiceScore;
  }

  String toPlainTextSummary() {
    final buffer = StringBuffer()
      ..writeln('CompareBuy Record: $title')
      ..writeln('Category: $category')
      ..writeln('Date: ${createdAt.toIso8601String().split('T').first}')
      ..writeln()
      ..writeln('Option A: ${optionA.name} (${optionA.seller.isEmpty ? 'Seller N/A' : optionA.seller})')
      ..writeln(
        '  Total: ${optionA.totalCost.toStringAsFixed(2)} | '
        'Per ${optionA.unit}: ${optionA.effectiveUnitPrice.toStringAsFixed(2)} | '
        'Warranty: ${optionA.warrantyMonths} mo | '
        'Return: ${optionA.returnWindowDays} d | '
        'Invoice: ${optionA.hasInvoice ? 'Yes' : 'No'} | '
        'Score: ${scoreA.toStringAsFixed(1)}/100',
      )
      ..writeln('Option B: ${optionB.name} (${optionB.seller.isEmpty ? 'Seller N/A' : optionB.seller})')
      ..writeln(
        '  Total: ${optionB.totalCost.toStringAsFixed(2)} | '
        'Per ${optionB.unit}: ${optionB.effectiveUnitPrice.toStringAsFixed(2)} | '
        'Warranty: ${optionB.warrantyMonths} mo | '
        'Return: ${optionB.returnWindowDays} d | '
        'Invoice: ${optionB.hasInvoice ? 'Yes' : 'No'} | '
        'Score: ${scoreB.toStringAsFixed(1)}/100',
      )
      ..writeln()
      ..writeln('Recommendation: $summaryReason');
    if (notes.trim().isNotEmpty) {
      buffer.writeln('Notes: ${notes.trim()}');
    }
    return buffer.toString();
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'category': category,
      'notes': notes,
      'createdAt': createdAt.toIso8601String(),
      'optionA': optionA.toJson(),
      'optionB': optionB.toJson(),
    };
  }

  factory ComparisonRecord.fromJson(Map<String, dynamic> json) {
    return ComparisonRecord(
      id: (json['id'] as String?) ?? DateTime.now().microsecondsSinceEpoch.toString(),
      title: (json['title'] as String?)?.trim() ?? 'Untitled comparison',
      category: (json['category'] as String?)?.trim() ?? 'Other',
      notes: (json['notes'] as String?)?.trim() ?? '',
      createdAt: DateTime.tryParse((json['createdAt'] as String?) ?? '') ?? DateTime.now(),
      optionA: ProductOption.fromJson((json['optionA'] as Map<String, dynamic>?) ?? const {}),
      optionB: ProductOption.fromJson((json['optionB'] as Map<String, dynamic>?) ?? const {}),
    );
  }

  static String encodeList(List<ComparisonRecord> records) {
    return jsonEncode(records.map((record) => record.toJson()).toList());
  }

  static List<ComparisonRecord> decodeList(String raw) {
    final decoded = jsonDecode(raw);
    if (decoded is! List) return const [];
    final results = <ComparisonRecord>[];
    for (final item in decoded) {
      if (item is Map<String, dynamic>) {
        results.add(ComparisonRecord.fromJson(item));
      } else if (item is Map) {
        results.add(ComparisonRecord.fromJson(Map<String, dynamic>.from(item)));
      }
    }
    return results;
  }

  static ComparisonRecord sample() {
    return ComparisonRecord(
      id: 'sample-headphones',
      title: 'Wireless Headphones',
      category: 'Electronics',
      notes: 'Compare official store warranty against discount marketplace listing.',
      createdAt: DateTime.now(),
      optionA: const ProductOption(
        name: 'SoundMax Pro (Store)',
        seller: 'Official Retail',
        price: 3499,
        discountPercent: 10,
        taxPercent: 18,
        shippingCost: 0,
        quantity: 1,
        unit: 'piece',
        warrantyMonths: 12,
        returnWindowDays: 14,
        hasInvoice: true,
      ),
      optionB: const ProductOption(
        name: 'SoundMax Pro (Listing)',
        seller: 'Unverified Seller',
        price: 2999,
        discountPercent: 0,
        taxPercent: 18,
        shippingCost: 199,
        quantity: 1,
        unit: 'piece',
        warrantyMonths: 3,
        returnWindowDays: 7,
        hasInvoice: false,
      ),
    );
  }
}

class ConsumerGuideSection {
  const ConsumerGuideSection({
    required this.title,
    required this.subtitle,
    required this.points,
    required this.iconName,
  });

  final String title;
  final String subtitle;
  final List<String> points;
  final String iconName;
}
