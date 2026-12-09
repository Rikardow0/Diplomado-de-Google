import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateRoiScenario,
  evaluateWorkweekRisk,
  filterActionsByOkr,
  formatSpanishPercent,
  formatUsd,
  type ActionPlanItem,
} from './projectMetrics';

test('ROI conservative scenario matches document figures (0.5x salary, 180 retained)', () => {
  const result = calculateRoiScenario('conservador', 180);
  assert.equal(result.costPerExitUsd, 155413);
  assert.equal(result.breakEvenRetentions, 33);
  assert.equal(result.grossSavingsUsd, 27974340);
  assert.equal(result.netBenefitUsd, 22974340);
  assert.equal(result.benefitCostRatio, 5.59);
  assert.equal(result.roiPercent, 459.5);
  assert.equal(result.isProfitable, true);
});

test('ROI standard scenario matches document figures (1.0x salary, 180 retained)', () => {
  const result = calculateRoiScenario('estandar', 180);
  assert.equal(result.costPerExitUsd, 310826);
  assert.equal(result.breakEvenRetentions, 17);
  assert.equal(result.grossSavingsUsd, 55948680);
  assert.equal(result.netBenefitUsd, 50948680);
  assert.equal(result.benefitCostRatio, 11.19);
  assert.equal(result.roiPercent, 1019.0);
  assert.equal(result.isProfitable, true);
});

test('ROI break-even boundary flips profitability accurately', () => {
  const below = calculateRoiScenario('conservador', 32);
  const atBreakEven = calculateRoiScenario('conservador', 33);
  assert.equal(below.isProfitable, false);
  assert.equal(atBreakEven.isProfitable, true);
});

test('Workweek evaluation matches OMS/OIT and Pencavel thresholds', () => {
  const optimal = evaluateWorkweekRisk(40);
  assert.equal(optimal.tier, 'optimo');
  assert.equal(optimal.productivityIndex, 100);
  assert.equal(optimal.strokeRiskDeltaPercent, 0);

  const cap = evaluateWorkweekRisk(48);
  assert.equal(cap.tier, 'precaucion');

  const critical = evaluateWorkweekRisk(60);
  assert.equal(critical.tier, 'critico');
  assert.equal(critical.strokeRiskDeltaPercent, 35);
  assert.equal(critical.cardiacRiskDeltaPercent, 17);
  assert.ok(critical.productivityIndex < 65);
});

test('Action plan filtering by OKR works cleanly', () => {
  const sample: ActionPlanItem[] = [
    { id: '1', okr: 'OKR 1', title: 'A', mechanism: 'M', owner: 'O', window: 'Q1', deliverable: 'D' },
    { id: '2', okr: 'OKR 2', title: 'B', mechanism: 'M', owner: 'O', window: 'Q2', deliverable: 'D' },
    { id: '3', okr: 'OKR 3', title: 'C', mechanism: 'M', owner: 'O', window: 'Q3', deliverable: 'D' },
  ];
  assert.equal(filterActionsByOkr(sample, 'ALL').length, 3);
  assert.equal(filterActionsByOkr(sample, 'OKR 2').length, 1);
  assert.equal(filterActionsByOkr(sample, 'OKR 2')[0].id, '2');
});

test('formatUsd and formatSpanishPercent format numbers with Spanish separators', () => {
  assert.equal(formatUsd(50948680), 'USD 50,95 M');
  assert.equal(formatUsd(5000000), 'USD 5,00 M');
  assert.equal(formatSpanishPercent(1019.0), '1.019,0 %');
  assert.equal(formatSpanishPercent(459.5), '459,5 %');
});
