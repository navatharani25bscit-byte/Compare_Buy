import assert from 'node:assert/strict';
import {
  analyzeComparison,
  calculateOptionMetrics,
  calculatePriceDifferences,
  calculatePurchaseBreakdown,
  createSampleRecords,
  roundCurrency,
} from './comparison.js';

// 1. Paise rounding avoids IEEE 754 drift
assert.equal(roundCurrency(0.1 + 0.2), 0.3);
assert.equal(roundCurrency(1.005), 1.01);
assert.equal(roundCurrency(199.994), 199.99);
assert.equal(roundCurrency(-10.005), -10.01);

// 2. Purchase breakdown: quantity * unit price -> discount -> taxable -> GST -> total & effective unit
const pb = calculatePurchaseBreakdown({
  quantity: 3,
  price: 199.99,
  discountPercent: 10,
  taxPercent: 18,
  shippingCost: 40,
});
assert.equal(pb.subtotal, 599.97);
assert.equal(pb.discountAmount, 60.0);
assert.equal(pb.taxableAmount, 539.97);
assert.equal(pb.taxAmount, 97.19);
assert.equal(pb.finalAmount, 677.16);
assert.equal(pb.effectiveUnitCost, 225.72);

// 3. Zero and 100% discount edge cases
const free = calculatePurchaseBreakdown({
  quantity: 2,
  price: 500,
  discountPercent: 100,
  taxPercent: 18,
  shippingCost: 50,
});
assert.equal(free.discountAmount, 1000);
assert.equal(free.taxableAmount, 0);
assert.equal(free.taxAmount, 0);
assert.equal(free.finalAmount, 50);
assert.equal(free.effectiveUnitCost, 25);

// 4. Option metrics: pack total vs per-unit price basis
const packOpt = calculateOptionMetrics({
  price: 980,
  priceBasis: 'total',
  discountPercent: 5,
  gstPercent: 5,
  shippingCost: 0,
  quantity: 5,
  unit: 'L',
});
assert.equal(packOpt.subtotal, 980);
assert.equal(packOpt.discountAmount, 49);
assert.equal(packOpt.taxableAmount, 931);
assert.equal(packOpt.gstAmount, 46.55);
assert.equal(packOpt.totalCost, 977.55);
assert.equal(packOpt.effectiveUnitPrice, 195.51);

const unitOpt = calculateOptionMetrics({
  price: 200,
  priceBasis: 'unit',
  discountPercent: 10,
  gstPercent: 5,
  shippingCost: 11,
  quantity: 5,
  unit: 'L',
});
assert.equal(unitOpt.subtotal, 1000);
assert.equal(unitOpt.discountAmount, 100);
assert.equal(unitOpt.taxableAmount, 900);
assert.equal(unitOpt.gstAmount, 45);
assert.equal(unitOpt.totalCost, 956);
assert.equal(unitOpt.effectiveUnitPrice, 191.2);

// 5. Price differences across 3 items
const diffs = calculatePriceDifferences([
  { totalCost: 977.55, effectiveUnitPrice: 195.51 },
  { totalCost: 460.38, effectiveUnitPrice: 230.19 },
  { totalCost: 956.0, effectiveUnitPrice: 191.2 },
]);
assert.equal(diffs.minTotal, 460.38);
assert.equal(diffs.maxTotal, 977.55);
assert.equal(diffs.totalSpread, 517.17);
assert.equal(diffs.minUnitPrice, 191.2);
assert.equal(diffs.unitSpread, 38.99);
assert.equal(diffs.perItem[0].diffFromLowestTotal, 517.17);
assert.equal(diffs.perItem[0].diffFromLowestUnit, 4.31);
assert.equal(diffs.perItem[1].isLowestTotal, true);
assert.equal(diffs.perItem[2].isLowestUnit, true);

// 6. Sample comparison records analyze consistently
const [headphones, oil] = createSampleRecords();
const hpRes = analyzeComparison(headphones);
assert.equal(hpRes.optionA.totalCost, 4777.94);
assert.equal(hpRes.optionB.totalCost, 4799.82);
assert.equal(hpRes.priceDifference, 21.88);
assert.equal(hpRes.unitPriceDifference, 21.88);
assert.equal(hpRes.percentDifference, 0.46);
assert.equal(hpRes.recommendedSide, 'A');

const oilRes = analyzeComparison(oil);
assert.equal(oilRes.optionA.effectiveUnitPrice, 195.51);
assert.equal(oilRes.optionB.effectiveUnitPrice, 230.19);
assert.equal(oilRes.unitPriceDifference, 34.68);
assert.equal(oilRes.recommendedSide, 'A');

console.log('ALL PRICING MATH TESTS PASSED (6 suites)');
