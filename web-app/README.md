# CompareBuy — Legal Awareness (React + Vite)

Responsive web application for **product price comparison**, **purchase record keeping**, and **Indian consumer rights awareness** grounded in the **Consumer Protection Act, 2019**.

## Features

- **Premium Homepage & Dashboard:** Editorial hero section in midnight-teal and champagne-gold with welcome message, clear action buttons (`Compare Prices Now`, `View Saved Records`, `Indian Rights Guide`), bespoke shopping illustration (`src/assets/hero-shopping.jpg`), 3-step illustrated journey cards (`ShoppingIllustrations.jsx`), live KPI snapshot, mission bento card, National Consumer Helpline (`1915`) quick panel, and recent purchase records.
- **Product Comparison Page (2–4 Products Side by Side):** Dynamic multi-product comparison (`src/components/CompareView.jsx` + `src/components/ComparisonResultsPanel.jsx`) comparing at least two (up to four) products side by side across **Brand**, **Shop / Store**, **Quantity / Unit**, **Price Basis** (pack total vs per-unit), **Discount %**, **Tax / GST %**, **Shipping**, **Warranty**, **Return Window**, and **GST Invoice** status—rendering a verdict banner, attractive result cards, a detailed comparison table highlighting **Lowest Comparable Unit Price** (gold) and **Better Value** (emerald), and an inline **Saved Comparison Records** manager to save, search, view, reload, and delete previous comparisons with confirmation.
- **Purchase History Page:** Dedicated searchable archive (`src/components/PurchaseHistoryView.jsx`) combining logged purchases and saved comparisons with full product details, breakdown modal, **edit modal**, **delete confirmation dialog** (`ConfirmDialog.jsx`), sorting (newest/oldest, highest/lowest amount, product A–Z, brand A–Z), filters (type, shop, category, invoice status, date range), sample loader, and CSV/JSON export. Every edit or delete automatically recalculates Dashboard, History, Analytics, and Navbar statistics.
- **Purchase Entry Form & Records Manager:** Validated purchase entry form (`src/components/PurchaseForm.jsx` with **Product Name**, **Brand**, **Category**, **Quantity**, **Shop**, **Date**, **Unit Price**, **Discount %**, and **Tax / GST %** fields, inline validation, future-date prevention, auto-calculated **Subtotal → Discount → Taxable Amount → Tax/GST → Final Payable** breakdown, and GST invoice toggle) paired with a searchable, filterable offline record store (`localStorage`), logged purchases table, detail modal, copyable plain-text summary, **CSV export**, and **JSON backup export**.
- **Indian Consumer Rights Hub:**
  - All 6 statutory consumer rights under CPA, 2019
  - Step-by-step lawful redressal timeline (Evidence → Written Notice → NCH 1915 → e-Jagriti)
  - Pecuniary jurisdiction table under the 2021 revised rules (District up to ₹50L, State ₹50L–₹2Cr, National above ₹2Cr)
  - Common red flags accordion & official government portal links (`consumerhelpline.gov.in`, `e-jagriti.gov.in`, `consumeraffairs.gov.in`)
  - Interactive pre-purchase evidence checklist saved locally
- **Original Brand Logo:** Custom SVG shopping bag + price-comparison symbol (`public/comparebuy-logo.svg` and `src/components/CompareBuyLogo.jsx`) used across the navbar, footer, hero, comparison studio, records modal, rights badge, and browser favicon.
- **Responsive Navigation Bar & Global Search:** Two-tier navbar with the CompareBuy logo, working live search dropdown across pages/purchases/wishlist/legal rights (with clear & Escape support), menu icons for **Home**, **Dashboard**, **Purchase**, **Compare**, **Wishlist**, **Analytics**, **Legal Awareness**, and **Profile**, live count badges, and a mobile hamburger drawer.
- **Animated Feature Cards:** Interactive cards (`src/components/FeatureCards.jsx`) for **Product Comparison**, **Purchase Management**, and **Consumer Rights** with gradient icons, live stats, staggered entrance and hover animations (respecting `prefers-reduced-motion`), and working navigation buttons.
- **Dedicated Views:** Data-driven **Dashboard** (`OverviewDashboardView.jsx` + `DashboardCharts.jsx` with real-time total spending, savings tracked, grouped Option A vs Option B SVG bar chart, category spending donut chart, protection health meters, comparison summary cards, and recent purchases table), **Wishlist** price watch (`localStorage`), **Analytics** (category savings bars & GST invoice coverage), and **Profile** settings with full JSON backup export.
- **Light & Dark Mode:** Responsive layout for desktop, tablet, and mobile devices.

## Run Locally

```bash
cd web-app
npm install
npm run dev
```

## Verification

```bash
cd web-app
node src/utils/comparison.test.mjs
npm run build
```

## Production Build

```bash
cd web-app
npm run build
npm run preview
```

> **Disclaimer:** Educational legal awareness tool only. Not a substitute for professional legal advice.
