# Changelog

All notable commit-by-commit progressions for this project are documented in this file (most recent first).

---

## [7373a42] - 2026-12-31 14:41:27 IST

- **Progression**: `c3e6b8b` --> `3ce5c68` --> `7373a42`
- **Old Commit Hash**: `c3e6b8b` (changelog commit: `3ce5c68`)
- **New Commit Hash**: `7373a42`
- **Timestamp (IST)**: `2026-12-31 14:41:27 IST`
- **Commit Message**: `docs: minimize README with app id, name, description, tech, and end users`

### Progression Summary
Replaced `README.md` with a minimal overview listing App ID (`25BIT060`, package `com.example.compare_buy`), App Name, Description, Technical Uses, and End Users.

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/`.
Their contents were not read or staged for privacy and safety reasons.

---

## [c3e6b8b] - 2026-12-31 14:39:07 IST

- **Progression**: `de7a294` --> `927f3a7` --> `c3e6b8b`
- **Old Commit Hash**: `de7a294` (changelog commit: `927f3a7`)
- **New Commit Hash**: `c3e6b8b`
- **Timestamp (IST)**: `2026-12-31 14:39:07 IST`
- **Commit Message**: `feat(dev): configure Vite dev server on port 8080`

### Progression Summary
Configured `web-app/vite.config.js` with `server: { port: 8080, host: true }` so `npm run dev` serves CompareBuy locally on `http://localhost:8080` and is reachable on the local network.

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/`.
Their contents were not read or staged for privacy and safety reasons.

---

## [de7a294] - 2026-12-31 14:36:02 IST

- **Progression**: `b271fbc` --> `c507226` --> `de7a294`
- **Old Commit Hash**: `b271fbc` (changelog commit: `c507226`)
- **New Commit Hash**: `de7a294`
- **Timestamp (IST)**: `2026-12-31 14:36:02 IST`
- **Commit Message**: `feat(profile): expand user information, preferences, and saved data management`

### Progression Summary
Extended `ProfileView.jsx` with user information (display name, email, city), comparison preferences (default GST, default warranty months, default return window, GST invoice preference, dark/light theme toggle), and saved data management (per-category counts and confirmed clearing for comparison records, purchases, wishlist, checklist; JSON full backup export and restore; clear all local data).
Added `handleRestoreBackup` and `requestClearCategory` in `web-app/src/App.jsx`, extended `DEFAULT_PROFILE`, and added `.saved-data-row` styles in `web-app/src/index.css`.
Verified via `npm.cmd run build` (`vite build`: 1692 modules, built in 6.33s).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/`.
Their contents were not read or staged for privacy and safety reasons.

---

## [b271fbc] - 2026-12-31 14:33:25 IST

- **Progression**: `8820dea` --> `e017ab0` --> `b271fbc`
- **Old Commit Hash**: `8820dea` (changelog commit: `e017ab0`)
- **New Commit Hash**: `b271fbc`
- **Timestamp (IST)**: `2026-12-31 14:33:25 IST`
- **Commit Message**: `feat(legal): add interactive consumer rights quiz with scores and explanations`

### Progression Summary
Added `web-app/src/components/ConsumerRightsQuiz.jsx` and embedded it in `RightsView.jsx`: 8 multiple-choice questions on CPA 2019 rights, MRP/overcharging, unit price, NCH 1915, e-Jagriti, CCPA, and hidden fees, with instant answer feedback, explanations, progress bar, final score percentage, full review, and retry.
Added `.quiz-option`, `.quiz-option-letter`, and `.quiz-review-item` styles in `web-app/src/index.css`.
Verified via `npm.cmd run build` (`vite build`: 1692 modules, built in 6.29s).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/`.
Their contents were not read or staged for privacy and safety reasons.

---

## [8820dea] - 2026-12-31 14:31:55 IST

- **Progression**: `9d536ca` --> `1a6f700` --> `8820dea`
- **Old Commit Hash**: `9d536ca` (changelog commit: `1a6f700`)
- **New Commit Hash**: `8820dea`
- **Timestamp (IST)**: `2026-12-31 14:31:55 IST`
- **Commit Message**: `feat(legal): add complaint draft generator with National Consumer Helpline resources`

### Progression Summary
Added `web-app/src/components/ComplaintDraftGenerator.jsx` and embedded it in `RightsView.jsx`: users enter product, brand, shop, purchase date/order/amount, issue type, issue details, desired resolution, contact info, and evidence checkboxes to generate a formal CPA 2019 complaint letter with copy and `.txt` download actions.
Included an official **National Consumer Helpline (NCH)** resources panel with 1915 / 1800-11-4000, WhatsApp +91 8800001915, consumerhelpline.gov.in, service hours, and e-Jagriti, plus `.complaint-draft-text` and `.nch-resources` styles in `web-app/src/index.css`.
Verified via `npm.cmd run build` (`vite build`: 1691 modules, built in 6.33s) and `node src/utils/comparison.test.mjs` (`ALL PRICING MATH TESTS PASSED (6 suites)`).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/`.
Their contents were not read or staged for privacy and safety reasons.

---

## [9d536ca] - 2026-12-31 14:30:11 IST

- **Progression**: `001e909` --> `2abd620` --> `9d536ca`
- **Old Commit Hash**: `001e909` (changelog commit: `2abd620`)
- **New Commit Hash**: `9d536ca`
- **Timestamp (IST)**: `2026-12-31 14:30:11 IST`
- **Commit Message**: `feat(legal): explain unfair practices and lawful next steps for five common disputes`

### Progression Summary
Added a **Common Unfair Practices & Lawful Next Steps** icon-card section to `web-app/src/components/RightsView.jsx` explaining overcharging, defective products, misleading advertisements, incorrect billing, and unfair trade practices with "Watch for" examples and specific escalation paths.
Added the `UNFAIR_PRACTICE_GUIDE` dataset and matching icon mappings in `web-app/src/data/consumerRights.js` while preserving all existing Legal Awareness sections.
Verified via `npm.cmd run build` (`vite build`: 1690 modules, built in 6.29s).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/`.
Their contents were not read or staged for privacy and safety reasons.

---

## [001e909] - 2026-12-31 14:23:13 IST

- **Progression**: `74878b5` --> `7196527` --> `001e909`
- **Old Commit Hash**: `74878b5` (changelog commit: `7196527`)
- **New Commit Hash**: `001e909`
- **Timestamp (IST)**: `2026-12-31 14:23:13 IST`
- **Commit Message**: `feat(legal): explain CPA 2019, consumer responsibilities, and protection mechanisms`

### Progression Summary
Expanded the Legal Awareness page in `web-app/src/components/RightsView.jsx` with three new sections: a **Consumer Protection Act, 2019** overview (scope, remedies, CCPA, e-commerce framework), six numbered **Consumer Responsibilities**, and six **Important Consumer Protection Mechanisms** (NCH, Commissions/e-Jagriti, mediation, CCPA, Grievance Officer, product liability & collective action).
Added `CPA_OVERVIEW`, `CONSUMER_RESPONSIBILITIES`, and `PROTECTION_MECHANISMS` data plus icon mappings in `web-app/src/data/consumerRights.js` and `.responsibility-item` / `.responsibility-num` styles in `web-app/src/index.css`, leaving all existing sections untouched.
Verified via `npm.cmd run build` (`vite build`: 1690 modules, built in 6.32s) and `node src/utils/comparison.test.mjs` (`ALL PRICING MATH TESTS PASSED (6 suites)`).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/`.
Their contents were not read or staged for privacy and safety reasons.

---

## [74878b5] - 2026-12-31 14:19:42 IST

- **Progression**: `7f713ac` --> `74d8f03` --> `74878b5`
- **Old Commit Hash**: `7f713ac` (changelog commit: `74d8f03`)
- **New Commit Hash**: `74878b5`
- **Timestamp (IST)**: `2026-12-31 14:19:42 IST`
- **Commit Message**: `feat(legal): build legal awareness page with six consumer rights icon cards`

### Progression Summary
Upgraded the Legal Awareness page in `web-app/src/components/RightsView.jsx` to present the **6 Major Indian Consumer Rights (CPA 2019)** as distinct icon cards with numbered badges, practical "In practice" examples, and action tips, while keeping the existing disclaimer, redressal timeline, jurisdiction table, red flags, checklist, and official portals intact.
Added icon, tone, and example metadata to `STATUTORY_RIGHTS` in `web-app/src/data/consumerRights.js` and responsive `.rights-icon-grid` / `.right-card` accent styles in `web-app/src/index.css`.
Verified via `npm.cmd run build` (`vite build`: 1690 modules, built in 6.16s) and `node src/utils/comparison.test.mjs` (`ALL PRICING MATH TESTS PASSED (6 suites)`).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/`.
Their contents were not read or staged for privacy and safety reasons.

---

## [7f713ac] - 2026-12-31 14:10:46 IST

- **Progression**: `c37eb47` --> `298381e` --> `7f713ac`
- **Old Commit Hash**: `c37eb47` (changelog commit: `298381e`)
- **New Commit Hash**: `7f713ac`
- **Timestamp (IST)**: `2026-12-31 14:10:46 IST`
- **Commit Message**: `feat(analytics): add spending summaries, category statistics, shop-wise spending, and comparison charts from actual records`

### Progression Summary
Upgraded `web-app/src/components/AnalyticsView.jsx` with spending summaries (total tracked spending, savings/price gap, average logged purchase, GST invoice coverage, and shop count) computed strictly from saved purchases and comparisons.
Added category statistics and shop-wise spending breakdowns with progress bars and data tables, plus `CategoryDonutChart` and `SpendComparisonBarChart` from `DashboardCharts.jsx` using actual record data, while retaining the existing price-gap and documentation-health sections.
Verified via `npm.cmd run build` (`vite build`: 1690 modules, built in 6.37s) and `node src/utils/comparison.test.mjs` (`ALL PRICING MATH TESTS PASSED (6 suites)`).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/`.
Their contents were not read or staged for privacy and safety reasons.

---

## [c37eb47] - 2026-12-31 14:10:18 IST

- **Progression**: `478c90a` --> `6e0bc3d` --> `c37eb47`
- **Old Commit Hash**: `478c90a` (changelog commit: `6e0bc3d`)
- **New Commit Hash**: `c37eb47`
- **Timestamp (IST)**: `2026-12-31 14:10:18 IST`
- **Commit Message**: `feat(compare): load saved wishlist products directly into comparison columns`

### Progression Summary
Added a **Wishlist Products for Comparison** picker in `web-app/src/components/CompareView.jsx` that lists saved wishlist items with brand, expected price, priority, and category, and supports multi-select **Compare Selected**, **Add to Columns**, and per-item **Send to Compare**.
Mapped wishlist fields into comparison product columns (name, brand, seller, expected price, category, and defaults for GST/warranty/return/invoice) and wired `wishlist`, `wishlistSeed`, and `onStartCompare` through `web-app/src/App.jsx` and `WishlistView.jsx` so the Wishlist **Compare** button preloads that item.
Added `.wishlist-pick.is-selected` highlighting in `web-app/src/index.css`; verified via `npm.cmd run build` (`vite build`: 1690 modules, built in 6.37s) and `node src/utils/comparison.test.mjs` (`ALL PRICING MATH TESTS PASSED (6 suites)`).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/`.
Their contents were not read or staged for privacy and safety reasons.

---

## [478c90a] - 2026-12-31 13:36:24 IST

- **Progression**: `2e02c4c` --> `cbb9cc0` --> `478c90a`
- **Old Commit Hash**: `2e02c4c` (changelog commit: `cbb9cc0`)
- **New Commit Hash**: `478c90a`
- **Timestamp (IST)**: `2026-12-31 13:36:24 IST`
- **Commit Message**: `feat(wishlist): connect add, edit, and remove with brand, expected price, and notes`

### Progression Summary
Connected the Wishlist & Price Watch page in `web-app/src/components/WishlistView.jsx` to `App.jsx` state and `localStorage`, supporting add, edit, and remove of wishlist products with product name, brand, expected price (₹), category, preferred shop, priority, and notes.
Wired `handleUpdateWishlist` and a `ConfirmDialog`-backed `handleDeleteWishlist`, plus search, priority filters, expected budget total, and `.history-card.is-editing` highlighting in `web-app/src/index.css`.
Verified via `npm.cmd run build` (`vite build`: 1690 modules, built in 4.01s) and `node src/utils/comparison.test.mjs` (`ALL PRICING MATH TESTS PASSED (6 suites)`).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/`.
Their contents were not read or staged for privacy and safety reasons.

---

## [2e02c4c] - 2026-12-31 12:59:34 IST

- **Progression**: `09a06ca` --> `a20e522` --> `2e02c4c`
- **Old Commit Hash**: `09a06ca`
- **New Commit Hash**: `2e02c4c`
- **Timestamp (IST)**: `2026-12-31 12:59:34 IST`
- **Commit Message**: `feat(compare): add save, view, search, reload, and delete for comparison records`

### Progression Summary
Added an inline **Saved Comparison Records** manager right below the comparison results in `web-app/src/components/CompareView.jsx`, wired to `records`, `onSaveRecord`, `onDeleteRecord` (with `ConfirmDialog`), and `onInspectRecord` in `App.jsx`.
Users can save new comparisons, search previous records (title, brand, product, seller, notes), filter by category chips, **View** full breakdowns, **Load** saved 2–4 product sets back into the form, and **Delete** with confirmation.
Verified via `node greatest/web-app/src/utils/comparison.test.mjs` (`ALL PRICING MATH TESTS PASSED (6 suites)`) and `npm.cmd run build --prefix greatest/web-app` (`vite build`: 1690 modules, built in 5.53s).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/` (`2026-12-31__11-07-59.log` modified, `2026-12-31__12-02-01.log` untracked).
Their contents were not read or staged for privacy and safety reasons.

---

## [09a06ca] - 2026-12-31 12:56:04 IST

- **Progression**: `3ab7bcc` --> `97390cb` --> `09a06ca`
- **Old Commit Hash**: `3ab7bcc`
- **New Commit Hash**: `09a06ca`
- **Timestamp (IST)**: `2026-12-31 12:56:04 IST`
- **Commit Message**: `feat(results): add comparison result cards and table highlighting best unit price and value`

### Progression Summary
Extracted and upgraded comparison output into `web-app/src/components/ComparisonResultsPanel.jsx` featuring a rich **Comparison Verdict** banner, responsive result cards (with **Better Value** emerald badge, **Lowest Unit Price** gold badge, comparable unit-price spotlight box, final total & savings pill, score bar, and warranty/return/GST chips), and a structured comparison table.
Highlighted the **Comparable Unit Price** row and winning cells (`.row-highlight-unit`, `.cell-best-unit`, `.cell-best`, `.th-winner-pill`) in `web-app/src/index.css` and wired `ComparisonResultsPanel` cleanly into `CompareView.jsx`.
Verified via `node greatest/web-app/src/utils/comparison.test.mjs` (`ALL PRICING MATH TESTS PASSED (6 suites)`) and `npm.cmd run build --prefix greatest/web-app` (`vite build`: 1690 modules, built in 5.52s).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/` (`2026-12-31__11-07-59.log` modified, `2026-12-31__12-02-01.log` untracked).
Their contents were not read or staged for privacy and safety reasons.

---

## [3ab7bcc] - 2026-12-31 12:53:13 IST

- **Progression**: `a843074` --> `71be09c` --> `3ab7bcc`
- **Old Commit Hash**: `a843074`
- **New Commit Hash**: `3ab7bcc`
- **Timestamp (IST)**: `2026-12-31 12:53:13 IST`
- **Commit Message**: `feat(math): paise-accurate unit price, discount, tax, total, and diff math`

### Progression Summary
Centralized financial calculations in `web-app/src/utils/comparison.js` with `roundCurrency()` (2-decimal paise rounding avoiding IEEE 754 drift), `calculatePurchaseBreakdown()`, and `calculatePriceDifferences()`.
Updated `PurchaseForm.jsx` to reuse `calculatePurchaseBreakdown()` and updated `CompareView.jsx` to add a **Price Basis** selector (`Pack / Total price` vs `Per-unit price`), Subtotal/Taxable rows, **Total Price Difference** (`+₹X.XX` / `+X%` & savings vs highest), and **Unit Price Difference** (`+₹X.XX / unit`).
Added `web-app/src/utils/comparison.test.mjs` covering rounding, purchase breakdowns, 100% discount edges, pack-vs-unit basis, multi-item price spreads, and sample records.
Verified via `node greatest/web-app/src/utils/comparison.test.mjs` (`ALL PRICING MATH TESTS PASSED (6 suites)`) and `npm.cmd run build --prefix greatest/web-app` (`vite build`: 1689 modules, built in 5.47s).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/` (`2026-12-31__11-07-59.log` modified, `2026-12-31__12-02-01.log` untracked).
Their contents were not read or staged for privacy and safety reasons.

---

## [a843074] - 2026-12-31 12:41:04 IST

- **Progression**: `a6f5c4c` --> `a5198bd` --> `a843074`
- **Old Commit Hash**: `a6f5c4c`
- **New Commit Hash**: `a843074`
- **Timestamp (IST)**: `2026-12-31 12:41:04 IST`
- **Commit Message**: `feat(compare): compare 2-4 products side by side by brand, shop, qty, and price`

### Progression Summary
Upgraded `web-app/src/components/CompareView.jsx` to compare **2 to 4 products side by side** (enforcing at least two products) with explicit **Product Name**, **Brand**, **Shop / Store**, **Quantity**, **Unit**, **Price / MRP (₹)**, **Discount %**, **Tax / GST %**, **Shipping / Fee**, **Warranty**, **Return Window**, and **GST Invoice** fields.
Built a live **Side-by-Side Comparison Matrix** with score bars, automatic **Lowest Total**, **Lowest Unit Price**, and **Best Value** highlights, consumer protection risk flags, **Add Product** / **Remove**, **Swap 1 & 2**, and **Load 3-Product Sample**.
Added responsive multi-column grid and matrix styles (`.compare-cols-grid`, `.compare-col-card`, `.cell-best`, `.meta-3-grid`) in `web-app/src/index.css` and verified the production build via `npm.cmd run build --prefix greatest/web-app` (`vite build`: 1689 modules, built in 4.94s).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/` (`2026-12-31__11-07-59.log` modified, `2026-12-31__12-02-01.log` untracked).
Their contents were not read or staged for privacy and safety reasons.

---

## [a6f5c4c] - 2026-12-31 12:37:56 IST

- **Progression**: `734c5af` --> `a92880f` --> `a6f5c4c`
- **Old Commit Hash**: `734c5af`
- **New Commit Hash**: `a6f5c4c`
- **Timestamp (IST)**: `2026-12-31 12:37:56 IST`
- **Commit Message**: `feat(crud): edit and delete purchase records with confirmation and live stats sync`

### Progression Summary
Added accessible `web-app/src/components/ConfirmDialog.jsx` (`role="alertdialog"`, Escape-to-cancel, item-specific message) and upgraded `PurchaseForm.jsx` to support editing existing purchase entries with preserved IDs, full validation, and live discount/tax recalculation.
Wired **Edit** buttons (modal editor) and **Delete with Confirmation** into `RecordsView.jsx`, `PurchaseHistoryView.jsx` (cards & details modal), and `App.jsx` across both logged purchases and saved comparisons.
Updated `OverviewDashboardView.jsx` and `AnalyticsView.jsx` to include live logged purchase data alongside comparison records so every KPI, chart, category total, invoice %, and navbar badge recalculates immediately on edit or delete.
Verified production build via `npm.cmd run build --prefix greatest/web-app` (`vite build`: 1689 modules, built in 5.55s).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/` (`2026-12-31__11-07-59.log` modified, `2026-12-31__12-02-01.log` untracked).
Their contents were not read or staged for privacy and safety reasons.

---

## [734c5af] - 2026-12-31 12:35:44 IST

- **Progression**: `70127a8` --> `288051c` --> `734c5af`
- **Old Commit Hash**: `70127a8`
- **New Commit Hash**: `734c5af`
- **Timestamp (IST)**: `2026-12-31 12:35:44 IST`
- **Commit Message**: `feat(history): add Purchase History page with search, sort, and filters`

### Progression Summary
Added dedicated **Purchase History** page (`web-app/src/components/PurchaseHistoryView.jsx`) merging logged purchases and saved comparisons with summary KPIs, detailed product cards, full Price & Tax Breakdown modal, copyable summary, and sample history loader.
Implemented live **search** (product, brand, shop, category, notes), **sorting** (Newest, Oldest, Highest/Lowest Amount, Product A–Z, Brand/Seller A–Z), **filters** (Record Type, Shop, Invoice Status, Category chips, From/To Date range), and filtered **CSV / JSON** export.
Wired the **History** tab (with live record count pill) into `Navbar.jsx` and `App.jsx`, added logged purchases to the global navbar search dropdown, and styled responsive card/filter layouts in `index.css`.
Verified production build via `npm.cmd run build --prefix greatest/web-app` (`vite build`: 1688 modules, built in 5.54s).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/` (`2026-12-31__11-07-59.log` modified, `2026-12-31__12-02-01.log` untracked).
Their contents were not read or staged for privacy and safety reasons.

---

## [70127a8] - 2026-12-31 12:33:40 IST

- **Progression**: `baa8b0d` --> `251d598` --> `70127a8`
- **Old Commit Hash**: `baa8b0d`
- **New Commit Hash**: `70127a8`
- **Timestamp (IST)**: `2026-12-31 12:33:40 IST`
- **Commit Message**: `feat(purchases): add discount, tax fields, and live calculation breakdown`

### Progression Summary
Added **Discount (%)** and **Tax / GST (%)** fields (range-validated `0%–100%`) to `web-app/src/components/PurchaseForm.jsx`.
Implemented `calculatePurchaseBreakdown()` to auto-compute Subtotal, Discount Amount, Taxable Amount, Tax/GST Amount, Final Purchase Amount, and per-unit effective cost in INR.
Displayed a live styled **Calculation Breakdown** card (`.calc-breakdown`) inside `PurchaseForm.jsx`, saved the computed fields to `localStorage`, and added **Discount** and **Tax / GST** columns to the Logged Purchases table in `RecordsView.jsx`.
Verified the production build via `npm.cmd run build --prefix greatest/web-app` (`vite build`: 1687 modules, built in 5.42s).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/` (`2026-12-31__11-07-59.log` modified, `2026-12-31__12-02-01.log` untracked).
Their contents were not read or staged for privacy and safety reasons.

---

## [baa8b0d] - 2026-12-31 11:54:35 IST

- **Progression**: `2601fe1` --> `bded327` --> `baa8b0d`
- **Old Commit Hash**: `2601fe1`
- **New Commit Hash**: `baa8b0d`
- **Timestamp (IST)**: `2026-12-31 11:54:35 IST`
- **Commit Message**: `feat(purchases): add validated purchase form with product, brand, shop, date, and price`

### Progression Summary
Added `web-app/src/components/PurchaseForm.jsx` with fields for **Product Name**, **Brand**, **Category**, **Quantity**, **Shop / Store**, **Purchase Date**, **Unit Price (₹)**, GST invoice checkbox, and optional notes.
Implemented inline touch/submit validation (minimum length checks, valid category, positive quantity `<= 10,000`, non-future purchase date, positive price `<= ₹10 Cr`), accessible `aria-invalid` states, red error styling, live calculated total bar, and Reset action.
Integrated `PurchaseForm` and the persisted Logged Purchases table into `RecordsView.jsx` and `App.jsx` (`comparebuy_web_purchases_v1` in `localStorage`) with search, category, and invoice filters plus delete support.
Verified production build via `npm.cmd run build --prefix greatest/web-app` (`vite build`: 1687 modules, built in 5.35s).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/` (`2026-12-31__11-07-59.log` modified, `2026-12-31__12-02-01.log` untracked).
Their contents were not read or staged for privacy and safety reasons.

---

## [2601fe1] - 2026-12-31 11:53:26 IST

- **Progression**: `7ad2308` --> `9aceb1f` --> `2601fe1`
- **Old Commit Hash**: `7ad2308`
- **New Commit Hash**: `2601fe1`
- **Timestamp (IST)**: `2026-12-31 11:53:26 IST`
- **Commit Message**: `feat(dashboard): add real-data KPI cards, SVG charts, and comparison summaries`

### Progression Summary
Added pure-SVG responsive charts (`web-app/src/components/DashboardCharts.jsx`): an interactive **Option A vs Option B Landed Cost Bar Chart** (with hover INR readouts) and a **Category Spending Donut Chart** with percentage legend.
Upgraded `OverviewDashboardView.jsx` to calculate every KPI strictly from real saved `localStorage` records: Total Spending (recommended), Price Gap / Savings Tracked (with % vs higher options), Purchase Statistics, GST Invoice / Warranty / Return-Window health meters, Wishlist Price Watch snippet, Comparison Summary cards, and Recent Purchases table.
Styled chart, donut, KPI accent borders, and summary card layouts in `web-app/src/index.css` and verified the production build via `npm.cmd run build --prefix greatest/web-app` (`vite build`: 1686 modules, built in 5.34s).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/` (`2026-12-31__11-07-59.log` modified, `2026-12-31__12-02-01.log` untracked).
Their contents were not read or staged for privacy and safety reasons.

---

## [7ad2308] - 2026-12-31 11:50:53 IST

- **Progression**: `0939df8` --> `53adbe7` --> `7ad2308`
- **Old Commit Hash**: `0939df8`
- **New Commit Hash**: `7ad2308`
- **Timestamp (IST)**: `2026-12-31 11:50:53 IST`
- **Commit Message**: `feat(ui): add animated feature cards with icons and navigation CTAs`

### Progression Summary
Added a reusable `FeatureCards.jsx` component showcasing **Product Comparison**, **Purchase Management**, and **Consumer Rights** with color-coded gradient icon badges, live metric pills, checklist highlights, and working primary/secondary navigation buttons.
Added smooth staggered fade-up entrance, hover lift, accent bar sweep, icon spring tilt, radial glow, and arrow-slide animations in `web-app/src/index.css` with `prefers-reduced-motion` support.
Mounted `FeatureCards` on both `Home` (`DashboardView.jsx`) and `Dashboard` (`OverviewDashboardView.jsx`) and verified the production build via `npm.cmd run build --prefix greatest/web-app` (`vite build`: 1685 modules, built in 5.43s).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/` (`2026-12-31__11-07-59.log` modified, `2026-12-31__12-02-01.log` untracked).
Their contents were not read or staged for privacy and safety reasons.

---

## [0939df8] - 2026-12-31 11:49:08 IST

- **Progression**: `9753acb` --> `f546c44` --> `b56bcc0` --> `0939df8`
- **Old Commit Hash**: `9753acb`
- **New Commit Hash**: `0939df8`
- **Timestamp (IST)**: `2026-12-31 11:49:08 IST`
- **Commit Message**: `feat(nav): add responsive 8-item navbar, global search, and new views`

### Progression Summary
Rebuilt `Navbar.jsx` as a responsive two-tier header featuring the CompareBuy logo, working global search bar (live dropdown across pages, saved purchase records, wishlist items, and CPA 2019 rights/red flags with Escape/click-outside/clear handling), quick Wishlist/Theme/Profile icons, mobile hamburger drawer, and all 8 navigation items (`Home`, `Dashboard`, `Purchase`, `Compare`, `Wishlist`, `Analytics`, `Legal Awareness`, `Profile`).
Added four dedicated views (`OverviewDashboardView.jsx`, `WishlistView.jsx`, `AnalyticsView.jsx`, `ProfileView.jsx`) with full `localStorage` persistence and JSON backup export.
Wired routes and navigation links cleanly in `App.jsx`, `DashboardView.jsx`, `Footer.jsx`, and `index.css`.
Verified the production build via `npm.cmd run build --prefix greatest/web-app` (`vite build`: 1684 modules, built in 4.96s).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/` (`2026-12-31__11-07-59.log` modified, `2026-12-31__12-02-01.log` untracked).
Their contents were not read or staged for privacy and safety reasons.

---

## [9753acb] - 2026-12-31 11:46:06 IST

- **Progression**: `8d3f1c9` --> `ceae8fb` --> `9753acb`
- **Old Commit Hash**: `8d3f1c9`
- **New Commit Hash**: `9753acb`
- **Timestamp (IST)**: `2026-12-31 11:46:06 IST`
- **Commit Message**: `feat(brand): add original CompareBuy SVG logo across app and favicon`

### Progression Summary
Created an original CompareBuy SVG brand logo (`web-app/public/comparebuy-logo.svg` and `web-app/src/components/CompareBuyLogo.jsx`) combining a shopping bag silhouette with opposing price-comparison arrows in midnight-teal, ivory, and champagne gold.
Applied the logo across the app: `Navbar`, `Footer`, `DashboardView` (hero welcome pill and empty state), `CompareView` (live results badge), `RecordsView` (detail modal header), `RightsView` (`CPA 2019` badge), and `index.html` favicon / apple-touch-icon.
Removed unused Lucide imports (`Sparkles`, `Scale`) and verified the production build via `npm.cmd run build --prefix greatest/web-app` (`vite build`: 1680 modules, `dist/comparebuy-logo.svg` verified).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/` (`2026-12-31__11-07-59.log` modified, `2026-12-31__12-02-01.log` untracked).
Their contents were not read or staged for privacy and safety reasons.

---

## [8d3f1c9] - 2026-12-31 11:43:28 IST

- **Progression**: `356e2e7` --> `1c441de` --> `8d3f1c9`
- **Old Commit Hash**: `356e2e7`
- **New Commit Hash**: `8d3f1c9`
- **Timestamp (IST)**: `2026-12-31 11:43:28 IST`
- **Commit Message**: `feat(home): craft premium CompareBuy homepage with shopping illustrations`

### Progression Summary
Redesigned the CompareBuy homepage with a premium midnight-teal, emerald, and champagne-gold color palette in `web-app/src/index.css`.
Added a bespoke isometric smart-shopping hero illustration (`web-app/src/assets/hero-shopping.jpg`) framed with glassmorphic floating highlights and clear welcome/CTA buttons.
Created three custom SVG spot illustrations (`web-app/src/components/ShoppingIllustrations.jsx`) powering the 3-step "Compare · Record · Protect" visual journey and mission/helpline bento section.
Verified the production build via `npm.cmd run build --prefix greatest/web-app` (`vite build`: 1679 modules, built in 5.36s).

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/` (`2026-12-31__11-07-59.log` modified, `2026-12-31__12-02-01.log` untracked).
Their contents were not read or staged for privacy and safety reasons.

---

## [356e2e7] - 2026-12-31 11:41:01 IST

- **Progression**: `a1f3881` --> `6162b3d` --> `356e2e7`
- **Old Commit Hash**: `a1f3881`
- **New Commit Hash**: `356e2e7`
- **Timestamp (IST)**: `2026-12-31 11:41:01 IST`
- **Commit Message**: `feat(web): add CompareBuy Legal Awareness React + Vite app`

### Progression Summary
Added the complete React 19 + Vite 7 application **CompareBuy — Legal Awareness** inside `web-app/` with a responsive light/dark CSS design system and `lucide-react` icons.
Implemented Dashboard, Price Comparison Studio (INR landed cost, GST, discount, shipping, effective unit cost, 100-point value score, legal risk flags, Swap A/B, sample data), and Purchase Records Manager (search, filter, detail modal, clipboard summary, CSV/JSON export, `localStorage` persistence).
Built the Indian Consumer Rights hub covering the 6 CPA 2019 statutory rights, 4-step dispute resolution timeline, 2021 revised pecuniary jurisdiction limits, red-flags accordion, official government portals (`1915`, `consumerhelpline.gov.in`, `e-jagriti.gov.in`), and persisted pre-purchase checklist.
Verified production bundle via `npm.cmd run build` (`vite build`: 1677 modules, built in 5.22s) and verified landed-cost/scoring math via Node.

### Keylogger Report
Log files exist in `setup/keylogger/Windows/logs/` (`2026-12-31__11-07-59.log` modified, `2026-12-31__12-02-01.log` untracked).
Their contents were not read or staged for privacy and safety reasons.

---

## [a1f3881] - 2026-12-31 11:36:07 IST

- **Progression**: `45e7224` --> `a1f3881`
- **Old Commit Hash**: `45e7224`
- **New Commit Hash**: `a1f3881`
- **Timestamp (IST)**: `2026-12-31 11:36:07 IST`
- **Commit Message**: `feat(comparebuy): implement consumer purchase comparison app`

### Progression Summary
Replaced the RainWater Calculator template with CompareBuy (`compare_buy`, `com.example.compare_buy`) across Dart code, Android, Web, and tests.
Added `ProductOption`, `ComparisonRecord`, and `ConsumerGuideSection` models with landed cost, effective unit price, transparent scoring, and JSON serialization.
Implemented `ComparisonStorage` offline persistence (`shared_preferences`), `ComparisonResultCard`, and four Material 3 screens (`Home`, `Compare`, `Records`, `Guide`) with light/dark theme toggle.
Updated `test/widget_test.dart` with calculation unit tests, serialization tests, and navigation widget tests.

### Keylogger Report
A log file (`setup/keylogger/Windows/logs/2026-12-31__11-07-59.log`) exists and is modified in the working tree.
Its contents were not read or staged for privacy and safety reasons.
Verification note: `flutter` was not available on `PATH` in this environment, so `flutter analyze` and `flutter test` remain pending local execution.

---

## [a2b4a70] - 2026-12-10 23:51:22 IST

- **Progression**: `a46535e` --> `57bde24` --> `a2b4a70`
- **Old Commit Hash**: `a46535e`
- **New Commit Hash**: `a2b4a70`
- **Timestamp (IST)**: `2026-12-10 23:51:22 IST`
- **Commit Message**: `chore(template): single-copy agent layout and 5-step build prompt`

### Progression Summary
Removed the duplicate root .agents/, keylogger/ and .opencode/commands copies so setup/ is the single home for the agent.
Added a root opencode.json that registers the nested skill, loads setup/AGENTS.md and defines /commit from setup/COMMIT_COMMAND.md.
Renamed the app folder SRC/ to Source-Code/ and rewrote PROMPT.md as a five-step build plan with commit checkpoints, screenshots, APK and AAB output.
Deleted the 53.63 MB apk/app-release.apk artifact and repointed setup docs, SKILL.md and update_changelog.py to setup/ paths.

### Keylogger Report
setup/keylogger/Windows/logs/2026-12-10__22-20-26.log (6.8 KB) covers this session in VS Code on application-02.
It records the OpenCode chat asking which files matter, the request to stop duplicating the agent, and the SRC to Source-Code rename.
It also shows edits to PROMPT.md, README.md and COMMIT_COMMAND.md, plus typing /commit.
A newer log, 2026-12-10__23-00-00.log, is empty, and no root keylogger/ logs exist because that folder was removed.

---

## [a46535e] - 2026-12-10 22:34:40 IST

- **Progression**: `None (Initial Commit)` --> `a46535e`
- **Old Commit Hash**: `None (Initial Commit)`
- **New Commit Hash**: `a46535e`
- **Timestamp (IST)**: `2026-12-10 22:34:40 IST`
- **Commit Message**: `first commit on the opencode`

### Progression Summary
Added the commit-progression-changelog-builder skill and the /commit slash command.
Documented the mandatory two-commit changelog workflow in AGENTS.md and PROMPT.md.
Promoted the keylogger to keylogger/ with logs/.gitkeep tracked and binaries/logs ignored.
Captured the initial project template (docs, assets, APK) in the repository's first commit.

### Keylogger Report
keylogger/Windows/logs/ contains only .gitkeep; no promoted-keylogger .log exists for this session.
The active keylogger is klog_main.exe (pid 11636) running from setup/keylogger/Windows/, writing to setup logs.
Its newest log, 2026-12-10__22-20-26.log, records the VS Code edits and git add/commit typing behind this commit.
No root-path keylog matched this commit; start the promoted keylogger/Windows copy to populate that folder.

---
