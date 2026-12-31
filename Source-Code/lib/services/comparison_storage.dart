import 'package:shared_preferences/shared_preferences.dart';

import '../models/comparison_record.dart';

class ComparisonStorage {
  static const String _storageKey = 'compare_buy_records_v1';

  Future<List<ComparisonRecord>> loadRecords() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final raw = prefs.getString(_storageKey);
      if (raw == null || raw.trim().isEmpty) {
        return <ComparisonRecord>[];
      }
      final records = ComparisonRecord.decodeList(raw);
      records.sort((a, b) => b.createdAt.compareTo(a.createdAt));
      return records;
    } catch (_) {
      return <ComparisonRecord>[];
    }
  }

  Future<void> saveRecords(List<ComparisonRecord> records) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_storageKey, ComparisonRecord.encodeList(records));
  }
}
