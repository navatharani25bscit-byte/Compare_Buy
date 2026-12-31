const CURRENCY_FORMATTER = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
});

export function formatINR(value) {
  const num = Number.isFinite(Number(value)) ? Number(value) : 0;
  return CURRENCY_FORMATTER.format(num);
}

export function formatDate(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Round a numeric value accurately to 2 decimal places (INR paise),
 * avoiding IEEE 754 drift (e.g. 1.005 -> 1.01, 0.1 + 0.2 -> 0.3).
 */
export function roundCurrency(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  const sign = num < 0 ? -1 : 1;
  const absScaled = Math.abs(num) * 100;
  return (sign * Math.round(absScaled + 1e-9)) / 100;
}

/**
 * Compute exact purchase totals from unit price, quantity, discount %, tax/GST %, and shipping.
 */
export function calculatePurchaseBreakdown({
  quantity = 1,
  price = 0,
  discountPercent = 0,
  taxPercent = 0,
  shippingCost = 0,
} = {}) {
  const qty = Number(quantity) > 0 ? Number(quantity) : 0;
  const unitPrice = Number(price) > 0 ? roundCurrency(price) : 0;
  const discountPct = Math.min(100, Math.max(0, Number(discountPercent) || 0));
  const taxPct = Math.min(100, Math.max(0, Number(taxPercent) || 0));
  const shipping = Math.max(0, roundCurrency(shippingCost));

  const subtotal = roundCurrency(qty * unitPrice);
  const discountAmount = roundCurrency(subtotal * (discountPct / 100));
  const taxableAmount = roundCurrency(Math.max(0, subtotal - discountAmount));
  const taxAmount = roundCurrency(taxableAmount * (taxPct / 100));
  const finalAmount = roundCurrency(taxableAmount + taxAmount + shipping);
  const effectiveUnitCost = qty > 0 ? roundCurrency(finalAmount / qty) : 0;

  return {
    qty,
    unitPrice,
    discountPct,
    taxPct,
    shippingCost: shipping,
    subtotal,
    discountAmount,
    taxableAmount,
    taxAmount,
    finalAmount,
    effectiveUnitCost,
  };
}

/**
 * Calculate accurate spreads and per-item differences from lowest total & unit price.
 */
export function calculatePriceDifferences(items = []) {
  const validTotals = items
    .map((item) => roundCurrency(item.totalCost))
    .filter((cost) => cost > 0);
  const validUnits = items
    .map((item) => roundCurrency(item.effectiveUnitPrice))
    .filter((cost) => cost > 0);

  const minTotal = validTotals.length > 0 ? Math.min(...validTotals) : null;
  const maxTotal = validTotals.length > 0 ? Math.max(...validTotals) : null;
  const totalSpread = minTotal !== null && maxTotal !== null ? roundCurrency(maxTotal - minTotal) : 0;

  const minUnitPrice = validUnits.length > 0 ? Math.min(...validUnits) : null;
  const maxUnitPrice = validUnits.length > 0 ? Math.max(...validUnits) : null;
  const unitSpread =
    minUnitPrice !== null && maxUnitPrice !== null
      ? roundCurrency(maxUnitPrice - minUnitPrice)
      : 0;

  const perItem = items.map((item) => {
    const total = roundCurrency(item.totalCost);
    const unit = roundCurrency(item.effectiveUnitPrice);
    const diffFromLowestTotal =
      minTotal !== null && total > 0 ? roundCurrency(Math.max(0, total - minTotal)) : 0;
    const diffFromLowestUnit =
      minUnitPrice !== null && unit > 0 ? roundCurrency(Math.max(0, unit - minUnitPrice)) : 0;
    const percentAboveLowestTotal =
      minTotal !== null && minTotal > 0 && total > 0
        ? roundCurrency(((total - minTotal) / minTotal) * 100)
        : 0;
    const savingsVsHighestTotal =
      maxTotal !== null && total > 0 ? roundCurrency(Math.max(0, maxTotal - total)) : 0;

    return {
      diffFromLowestTotal,
      diffFromLowestUnit,
      percentAboveLowestTotal,
      savingsVsHighestTotal,
      isLowestTotal: minTotal !== null && total > 0 && Math.abs(total - minTotal) < 0.005,
      isLowestUnit: minUnitPrice !== null && unit > 0 && Math.abs(unit - minUnitPrice) < 0.005,
    };
  });

  return {
    minTotal,
    maxTotal,
    totalSpread,
    minUnitPrice,
    maxUnitPrice,
    unitSpread,
    perItem,
  };
}

export function calculateOptionMetrics(option) {
  const price = Math.max(0, roundCurrency(option.price));
  const discountPercent = Math.min(100, Math.max(0, Number(option.discountPercent) || 0));
  const gstPercent = Math.min(100, Math.max(0, Number(option.gstPercent) || 0));
  const shippingCost = Math.max(0, roundCurrency(option.shippingCost));
  const quantity = Math.max(0.0001, Number(option.quantity) || 1);
  const warrantyMonths = Math.max(0, Math.floor(Number(option.warrantyMonths) || 0));
  const returnWindowDays = Math.max(0, Math.floor(Number(option.returnWindowDays) || 0));
  const hasInvoice = Boolean(option.hasInvoice);
  const priceBasis = option.priceBasis === 'unit' ? 'unit' : 'total';

  const subtotal = priceBasis === 'unit' ? roundCurrency(price * quantity) : price;
  const discountAmount = roundCurrency(subtotal * (discountPercent / 100));
  const discountedPrice = roundCurrency(Math.max(0, subtotal - discountAmount));
  const gstAmount = roundCurrency(discountedPrice * (gstPercent / 100));
  const totalCost = roundCurrency(discountedPrice + gstAmount + shippingCost);
  const effectiveUnitPrice = roundCurrency(totalCost / quantity);
  const listUnitPrice = roundCurrency(subtotal / quantity);

  return {
    ...option,
    price,
    priceBasis,
    subtotal,
    listUnitPrice,
    discountPercent,
    gstPercent,
    shippingCost,
    quantity,
    unit: (option.unit || 'unit').trim() || 'unit',
    warrantyMonths,
    returnWindowDays,
    hasInvoice,
    discountAmount,
    discountedPrice,
    taxableAmount: discountedPrice,
    gstAmount,
    taxAmount: gstAmount,
    totalCost,
    effectiveUnitPrice,
  };
}

function scoreOption(target, other) {
  let costScore = 60;
  if (target.effectiveUnitPrice <= 0 && other.effectiveUnitPrice <= 0) {
    costScore = 60;
  } else if (target.effectiveUnitPrice <= 0) {
    costScore = 60;
  } else if (other.effectiveUnitPrice <= 0) {
    costScore = 0;
  } else {
    const minUnit = Math.min(target.effectiveUnitPrice, other.effectiveUnitPrice);
    costScore = (minUnit / target.effectiveUnitPrice) * 60;
  }

  const warrantyScore = (Math.min(target.warrantyMonths, 36) / 36) * 15;
  const returnScore = (Math.min(target.returnWindowDays, 30) / 30) * 15;
  const invoiceScore = target.hasInvoice ? 10 : 0;

  return {
    total: costScore + warrantyScore + returnScore + invoiceScore,
    costScore,
    warrantyScore,
    returnScore,
    invoiceScore,
  };
}

export function analyzeComparison(record) {
  const a = calculateOptionMetrics(record.optionA);
  const b = calculateOptionMetrics(record.optionB);
  const scoreA = scoreOption(a, b);
  const scoreB = scoreOption(b, a);

  const priceDifference = roundCurrency(Math.abs(a.totalCost - b.totalCost));
  const unitPriceDifference = roundCurrency(Math.abs(a.effectiveUnitPrice - b.effectiveUnitPrice));
  const percentDifference =
    Math.min(a.totalCost, b.totalCost) > 0
      ? roundCurrency((priceDifference / Math.min(a.totalCost, b.totalCost)) * 100)
      : 0;
  const diff = scoreA.total - scoreB.total;

  let recommendedSide = 'Tie';
  if (Math.abs(diff) >= 0.5) {
    recommendedSide = diff > 0 ? 'A' : 'B';
  }

  let summaryReason =
    'Both options score evenly on effective unit cost, warranty, return window, and invoice coverage.';
  if (recommendedSide !== 'Tie') {
    const winner = recommendedSide === 'A' ? a : b;
    const other = recommendedSide === 'A' ? b : a;
    const reasons = [];
    if (winner.effectiveUnitPrice + 0.01 < other.effectiveUnitPrice) {
      reasons.push(`lower cost per ${winner.unit}`);
    }
    if (winner.warrantyMonths > other.warrantyMonths) {
      reasons.push('longer warranty');
    }
    if (winner.returnWindowDays > other.returnWindowDays) {
      reasons.push('better return window');
    }
    if (winner.hasInvoice && !other.hasInvoice) {
      reasons.push('GST invoice included');
    }
    summaryReason =
      reasons.length > 0
        ? `${winner.name || `Option ${recommendedSide}`} leads due to ${reasons.join(', ')}.`
        : `${winner.name || `Option ${recommendedSide}`} offers a stronger overall purchase record.`;
  }

  const legalRisks = [];
  if (!a.hasInvoice) legalRisks.push(`${a.name || 'Option A'}: no written GST invoice marked.`);
  if (!b.hasInvoice) legalRisks.push(`${b.name || 'Option B'}: no written GST invoice marked.`);
  if (a.returnWindowDays === 0) legalRisks.push(`${a.name || 'Option A'}: 0-day return window.`);
  if (b.returnWindowDays === 0) legalRisks.push(`${b.name || 'Option B'}: 0-day return window.`);
  if (a.warrantyMonths === 0 && b.warrantyMonths > 0) {
    legalRisks.push(`${a.name || 'Option A'}: no warranty listed compared to ${b.name || 'Option B'}.`);
  }
  if (b.warrantyMonths === 0 && a.warrantyMonths > 0) {
    legalRisks.push(`${b.name || 'Option B'}: no warranty listed compared to ${a.name || 'Option A'}.`);
  }

  return {
    optionA: a,
    optionB: b,
    scoreA,
    scoreB,
    priceDifference,
    unitPriceDifference,
    percentDifference,
    recommendedSide,
    recommendedOption: recommendedSide === 'A' ? a : recommendedSide === 'B' ? b : null,
    summaryReason,
    legalRisks,
  };
}

export function createEmptyComparison() {
  return {
    title: '',
    category: 'Electronics',
    notes: '',
    optionA: {
      name: '',
      seller: '',
      price: '',
      discountPercent: '0',
      gstPercent: '18',
      shippingCost: '0',
      quantity: '1',
      unit: 'piece',
      warrantyMonths: '12',
      returnWindowDays: '10',
      hasInvoice: true,
    },
    optionB: {
      name: '',
      seller: '',
      price: '',
      discountPercent: '0',
      gstPercent: '18',
      shippingCost: '0',
      quantity: '1',
      unit: 'piece',
      warrantyMonths: '6',
      returnWindowDays: '7',
      hasInvoice: true,
    },
  };
}

export function createSampleRecords() {
  const now = Date.now();
  return [
    {
      id: 'sample-headphones-01',
      title: 'Noise-Cancelling Headphones',
      category: 'Electronics',
      notes: 'Compare authorized retail store against steep online listing before sale ends.',
      createdAt: new Date(now - 86400000 * 2).toISOString(),
      optionA: {
        name: 'AudioPeak ANC (Official)',
        seller: 'Authorized Brand Store',
        price: 4499,
        discountPercent: 10,
        gstPercent: 18,
        shippingCost: 0,
        quantity: 1,
        unit: 'piece',
        warrantyMonths: 12,
        returnWindowDays: 14,
        hasInvoice: true,
      },
      optionB: {
        name: 'AudioPeak ANC (Listing)',
        seller: 'Unverified Marketplace Seller',
        price: 3899,
        discountPercent: 0,
        gstPercent: 18,
        shippingCost: 199,
        quantity: 1,
        unit: 'piece',
        warrantyMonths: 3,
        returnWindowDays: 0,
        hasInvoice: false,
      },
    },
    {
      id: 'sample-oil-02',
      title: 'Cold-Pressed Groundnut Oil (5L vs 2L)',
      category: 'Groceries & Essentials',
      notes: 'Pack-size comparison to check real cost per litre including delivery.',
      createdAt: new Date(now - 86400000 * 5).toISOString(),
      optionA: {
        name: 'PureHarvest Can (5 L)',
        seller: 'Local Co-op Mart',
        price: 980,
        discountPercent: 5,
        gstPercent: 5,
        shippingCost: 0,
        quantity: 5,
        unit: 'L',
        warrantyMonths: 0,
        returnWindowDays: 7,
        hasInvoice: true,
      },
      optionB: {
        name: 'FreshPress Pouch (2 L)',
        seller: 'Quick Delivery App',
        price: 430,
        discountPercent: 8,
        gstPercent: 5,
        shippingCost: 45,
        quantity: 2,
        unit: 'L',
        warrantyMonths: 0,
        returnWindowDays: 2,
        hasInvoice: true,
      },
    },
  ];
}

export function buildPlainTextSummary(record) {
  const result = analyzeComparison(record);
  const lines = [
    `CompareBuy — Purchase Comparison Record`,
    `Title: ${record.title}`,
    `Category: ${record.category}`,
    `Date: ${formatDate(record.createdAt)}`,
    ``,
    `Option A: ${result.optionA.name} (${result.optionA.seller || 'Seller not specified'})`,
    `  Total Landed: ${formatINR(result.optionA.totalCost)} | Per ${result.optionA.unit}: ${formatINR(result.optionA.effectiveUnitPrice)}`,
    `  Warranty: ${result.optionA.warrantyMonths} mo | Return: ${result.optionA.returnWindowDays} days | GST Invoice: ${result.optionA.hasInvoice ? 'Yes' : 'No'}`,
    `  Value Score: ${result.scoreA.total.toFixed(1)}/100`,
    ``,
    `Option B: ${result.optionB.name} (${result.optionB.seller || 'Seller not specified'})`,
    `  Total Landed: ${formatINR(result.optionB.totalCost)} | Per ${result.optionB.unit}: ${formatINR(result.optionB.effectiveUnitPrice)}`,
    `  Warranty: ${result.optionB.warrantyMonths} mo | Return: ${result.optionB.returnWindowDays} days | GST Invoice: ${result.optionB.hasInvoice ? 'Yes' : 'No'}`,
    `  Value Score: ${result.scoreB.total.toFixed(1)}/100`,
    ``,
    `Recommendation: ${result.summaryReason}`,
    `Price Difference: ${formatINR(result.priceDifference)}`,
  ];
  if (record.notes?.trim()) {
    lines.push(`Notes: ${record.notes.trim()}`);
  }
  return lines.join('\n');
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportRecordsAsCsv(records) {
  const header = [
    'Date',
    'Title',
    'Category',
    'Option A Name',
    'Option A Seller',
    'Option A Landed Cost (INR)',
    'Option A Unit Cost (INR)',
    'Option A Invoice',
    'Option A Score',
    'Option B Name',
    'Option B Seller',
    'Option B Landed Cost (INR)',
    'Option B Unit Cost (INR)',
    'Option B Invoice',
    'Option B Score',
    'Recommended',
    'Price Diff (INR)',
    'Notes',
  ];

  const rows = records.map((record) => {
    const r = analyzeComparison(record);
    return [
      formatDate(record.createdAt),
      record.title,
      record.category,
      r.optionA.name,
      r.optionA.seller,
      r.optionA.totalCost.toFixed(2),
      r.optionA.effectiveUnitPrice.toFixed(2),
      r.optionA.hasInvoice ? 'Yes' : 'No',
      r.scoreA.total.toFixed(1),
      r.optionB.name,
      r.optionB.seller,
      r.optionB.totalCost.toFixed(2),
      r.optionB.effectiveUnitPrice.toFixed(2),
      r.optionB.hasInvoice ? 'Yes' : 'No',
      r.scoreB.total.toFixed(1),
      r.recommendedSide,
      r.priceDifference.toFixed(2),
      record.notes || '',
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  const csvContent = [header.join(','), ...rows].join('\n');
  downloadFile(csvContent, 'comparebuy-purchase-records.csv', 'text/csv;charset=utf-8;');
}

export function exportRecordsAsJson(records) {
  downloadFile(
    JSON.stringify(records, null, 2),
    'comparebuy-purchase-records.json',
    'application/json;charset=utf-8;',
  );
}

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
