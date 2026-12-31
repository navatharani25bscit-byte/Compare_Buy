# CompareBuy — Legal Awareness (React + Vite)

Responsive web application for **product price comparison**, **purchase record keeping**, and **Indian consumer rights awareness** grounded in the **Consumer Protection Act, 2019**.

## Features

- **Dashboard:** Executive summary of saved records, identified price gap (INR), GST invoice tracking, average value score, and National Consumer Helpline (`1915`) quick panel.
- **Price Comparison Studio:** Side-by-side Option A vs Option B comparison including MRP/list price, discount %, GST %, shipping/handling fees, quantity/unit price, warranty months, return window days, and GST invoice availability—with instant landed-cost calculation, transparent 100-point value scoring, legal risk flags, Swap A/B, and sample data.
- **Purchase Records Manager:** Searchable, filterable offline record store (`localStorage`) with full breakdown modal, copyable plain-text summary, **CSV export**, and **JSON backup export**.
- **Indian Consumer Rights Hub:**
  - All 6 statutory consumer rights under CPA, 2019
  - Step-by-step lawful redressal timeline (Evidence → Written Notice → NCH 1915 → e-Jagriti)
  - Pecuniary jurisdiction table under the 2021 revised rules (District up to ₹50L, State ₹50L–₹2Cr, National above ₹2Cr)
  - Common red flags accordion & official government portal links (`consumerhelpline.gov.in`, `e-jagriti.gov.in`, `consumeraffairs.gov.in`)
  - Interactive pre-purchase evidence checklist saved locally
- **Light & Dark Mode:** Responsive layout for desktop, tablet, and mobile devices.

## Run Locally

```bash
cd web-app
npm install
npm run dev
```

## Production Build

```bash
cd web-app
npm run build
npm run preview
```

> **Disclaimer:** Educational legal awareness tool only. Not a substitute for professional legal advice.
