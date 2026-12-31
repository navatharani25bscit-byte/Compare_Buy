import 'package:material_ui/material_ui.dart';

import 'models/comparison_record.dart';
import 'screens/compare_screen.dart';
import 'screens/dashboard_screen.dart';
import 'screens/guide_screen.dart';
import 'screens/history_screen.dart';
import 'services/comparison_storage.dart';
import 'theme/app_theme.dart';

class CompareBuyApp extends StatefulWidget {
  const CompareBuyApp({super.key, this.storage});

  final ComparisonStorage? storage;

  @override
  State<CompareBuyApp> createState() => _CompareBuyAppState();
}

class _CompareBuyAppState extends State<CompareBuyApp> {
  late final ComparisonStorage _storage = widget.storage ?? ComparisonStorage();
  ThemeMode _themeMode = ThemeMode.light;
  int _selectedIndex = 0;
  List<ComparisonRecord> _records = <ComparisonRecord>[];

  @override
  void initState() {
    super.initState();
    _loadInitialRecords();
  }

  Future<void> _loadInitialRecords() async {
    final loaded = await _storage.loadRecords();
    if (!mounted) return;
    setState(() {
      _records = loaded;
    });
  }

  Future<void> _saveRecord(ComparisonRecord record) async {
    final updated = [record, ..._records.where((item) => item.id != record.id)];
    setState(() {
      _records = updated;
    });
    await _storage.saveRecords(updated);
  }

  Future<void> _deleteRecord(String id) async {
    final updated = _records.where((item) => item.id != id).toList();
    setState(() {
      _records = updated;
    });
    await _storage.saveRecords(updated);
  }

  Future<void> _loadSampleRecord() async {
    final sample = ComparisonRecord.sample();
    await _saveRecord(
      ComparisonRecord(
        id: DateTime.now().microsecondsSinceEpoch.toString(),
        title: sample.title,
        category: sample.category,
        notes: sample.notes,
        createdAt: DateTime.now(),
        optionA: sample.optionA,
        optionB: sample.optionB,
      ),
    );
  }

  void _toggleTheme() {
    setState(() {
      _themeMode = _themeMode == ThemeMode.dark ? ThemeMode.light : ThemeMode.dark;
    });
  }

  @override
  Widget build(BuildContext context) {
    final isDarkMode = _themeMode == ThemeMode.dark;
    final destinations = <Widget>[
      DashboardScreen(
        records: _records,
        isDarkMode: isDarkMode,
        onToggleTheme: _toggleTheme,
        onStartCompare: () => setState(() => _selectedIndex = 1),
        onOpenRecords: () => setState(() => _selectedIndex = 2),
        onOpenGuide: () => setState(() => _selectedIndex = 3),
        onLoadSample: _loadSampleRecord,
      ),
      CompareScreen(onSaveRecord: _saveRecord),
      HistoryScreen(
        records: _records,
        onDeleteRecord: _deleteRecord,
        onLoadSample: _loadSampleRecord,
        onStartCompare: () => setState(() => _selectedIndex = 1),
      ),
      const GuideScreen(),
    ];

    return MaterialApp(
      title: 'CompareBuy',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.light,
      darkTheme: AppTheme.dark,
      themeMode: _themeMode,
      home: Scaffold(
        body: IndexedStack(index: _selectedIndex, children: destinations),
        bottomNavigationBar: NavigationBar(
          selectedIndex: _selectedIndex,
          onDestinationSelected: (index) => setState(() => _selectedIndex = index),
          destinations: const [
            NavigationDestination(
              icon: Icon(Icons.home_outlined),
              selectedIcon: Icon(Icons.home),
              label: 'Home',
            ),
            NavigationDestination(
              icon: Icon(Icons.compare_arrows_outlined),
              selectedIcon: Icon(Icons.compare_arrows),
              label: 'Compare',
            ),
            NavigationDestination(
              icon: Icon(Icons.history_outlined),
              selectedIcon: Icon(Icons.history),
              label: 'Records',
            ),
            NavigationDestination(
              icon: Icon(Icons.menu_book_outlined),
              selectedIcon: Icon(Icons.menu_book),
              label: 'Guide',
            ),
          ],
        ),
      ),
    );
  }
}
