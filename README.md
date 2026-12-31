# CompareBuy (25BIT060)

> **Student Repository:** NAVATHARANI K R — `25BIT060`  
> **Domain:** CompareBuy (Consumer Purchase Comparison Records & Legal Awareness)  
> **Platforms:** Web (React + Vite) & Android/Web (Flutter)  
> **Package ID:** `com.example.compare_buy`  
> **Status:** Functional Prototype

---

## Description

Lack of accessible awareness about consumer purchase comparison records may lead to confusion or poor buying decisions.  
CompareBuy addresses this problem by helping everyday consumers record purchase options clearly before checking out.  
Users can enter relevant details for two options—including list price, discounts, tax/GST, shipping fees, quantity/unit, warranty duration, return window, seller name, and invoice availability.  
The app calculates total landed cost, effective unit price, and a transparent weighted value score side by side so choices are easier to understand.  
Every comparison can be saved offline on the device using `shared_preferences`, searched or filtered later, and copied as a plain-text summary.  
A built-in Consumer Guide provides clear educational content on hidden pricing traps, why documentation matters, and common lawful next steps if a dispute arises (educational guidance, not formal legal advice).  
The interface uses Material 3 with light and dark mode support for clean readability across screen sizes.

---

## Outcome

- **User Impact:** Helps consumers compare true landed cost, seller terms, and documentation side by side to make more informed purchasing decisions.
- **Functional Deliverable:** Four-screen Flutter app (`Home`, `Compare`, `Records`, `Guide`) with offline local persistence, live form validation, sample record loading, and copyable text summaries.
- **Quality & Testing:** Includes unit tests for pricing/scoring calculations and JSON serialization plus a widget test for navigation shell rendering.

---

## Technology Used

| Category | Technology / Tool |
|---|---|
| **Web Frontend** | React 19, Vite 7, `lucide-react`, responsive CSS design system |
| **Mobile Framework** | Flutter, Dart (`^3.14.3`), Material 3 (`material_ui: ^1.14.0`) |
| **Local Storage** | `localStorage` (web) & `shared_preferences: ^2.5.3` (Flutter) |
| **Testing & Build** | `vite build` (web), `flutter_test` & `flutter analyze` (Flutter) |
| **Version Control** | Git, GitHub (two-commit changelog progression workflow) |

---

## Key Features

- **Home Dashboard:** Displays saved record counts, total identified price gap, invoice-documented count, awareness summary, quick actions, and recent comparisons.
- **Side-by-Side Comparison Form:** Captures Option A and Option B details (price, discount %, tax %, shipping, quantity/unit, warranty months, return window days, and written invoice check) with validation.
- **Transparent Value Scoring:** Calculates total landed cost, effective unit cost, and a 100-point breakdown (60% effective unit cost, 15% warranty up to 36 months, 15% return window up to 30 days, 10% written invoice).
- **Saved Records & Search:** Stores comparison records offline, supports keyword search and category filters, displays full detail sheets, deletes records, and copies plain-text summaries to the clipboard.
- **Consumer Guide & Checklist:** Explains why comparison records matter, highlights hidden costs and red flags, outlines calm lawful next steps for disputes, and includes an interactive pre-purchase checklist.
- **Light & Dark Themes:** One-tap theme toggle in the Home header backed by a Material 3 teal palette.

---

## Project Structure

```text
.
├── web-app/            # CompareBuy — Legal Awareness (React + Vite)
│   ├── src/components/ # Dashboard, Compare Studio, Records Manager, Indian Rights Hub
│   ├── src/data/       # CPA 2019 rights, redressal steps, jurisdiction, portals
│   ├── src/utils/      # INR landed-cost math, scoring, CSV/JSON export
│   └── README.md
├── Source-Code/
│   ├── lib/
│   │   ├── main.dart
│   │   ├── app.dart
│   │   ├── models/comparison_record.dart
│   │   ├── services/comparison_storage.dart
│   │   ├── theme/app_theme.dart
│   │   ├── widgets/comparison_result_card.dart
│   │   └── screens/
│   │       ├── dashboard_screen.dart
│   │       ├── compare_screen.dart
│   │       ├── history_screen.dart
│   │       └── guide_screen.dart
│   ├── test/widget_test.dart
│   ├── android/
│   ├── web/
│   └── pubspec.yaml
├── apk/                # Release APK / AAB output location (not committed)
├── assets/screenshots/ # App screenshots
├── setup/              # Template setup scripts & workflow docs
├── CHANGELOG.md        # Commit-by-commit progression history
└── README.md           # Project overview & run instructions
```

---

## Getting Started (How to Run)

### Prerequisites
- Flutter SDK (matching Dart `^3.14.3`)
- Android Studio / Android SDK & JDK (for Android builds)
- Git

### Run React + Vite Web App
```bash
cd web-app
npm install
npm run dev
```

### Run Flutter App Locally
```bash
cd Source-Code
flutter pub get
flutter run -d chrome --web-port=8080
```

### Run Verification & Release Build
```bash
cd Source-Code
flutter analyze
flutter test
flutter build apk --release
```

---

## Testing & Verification

| Check | Command | Status |
|---|---|---|
| Web Production Build | `npm run build` (in `web-app/`) | PASS (`vite build` — 1677 modules, 5.22s) |
| Comparison Math Check | `node --input-type=module ...` | PASS (verified INR landed-cost, scoring & risk flags) |
| Static Analysis | `flutter analyze` | Pending local run (`flutter` not installed on authoring environment) |
| Unit & Widget Tests | `flutter test` | Pending local run (`flutter` not installed on authoring environment) |
| Release APK | `flutter build apk --release` | Pending local run |

---

## Limitations & Future Scope

- **Current Limitations:** Local on-device storage only; educational guidance is general information and not formal legal advice; no receipt image attachments or cloud sync yet.
- **Future Enhancements:** Photo/PDF invoice attachment storage, CSV/PDF export, multi-currency selector, and region-specific consumer helpline directories.

---

## Changelog

Every milestone is recorded in [CHANGELOG.md](CHANGELOG.md).
