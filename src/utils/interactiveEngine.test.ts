import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GAME_SCENARIOS,
  INITIAL_GAME_METRICS,
  applyGameChoice,
  evaluateGameOutcome,
  evaluateStrategyLevers,
  simulateInactionVsPlan,
  type ChoiceAlignment,
} from './interactiveEngine.ts';

test('simulateInactionVsPlan diverges to target SMART outcomes at month 12', () => {
  const m12 = simulateInactionVsPlan(12);
  assert.equal(m12.month, 12);
  assert.equal(m12.withPlan.turnoverPercent, 7.8);
  assert.equal(m12.withPlan.burnoutPercent, 33.0);
  assert.equal(m12.inaction.turnoverPercent, 16.4);
  assert.equal(m12.inaction.burnoutPercent, 52.5);
  assert.equal(m12.exitsAvoided, 180);
  assert.ok(m12.netSavingsUsd > 50_000_000);
});

test('simulateInactionVsPlan clamps out-of-range months safely', () => {
  assert.equal(simulateInactionVsPlan(0).month, 1);
  assert.equal(simulateInactionVsPlan(24).month, 12);
});

test('evaluateStrategyLevers reflects full plan vs no intervention accurately', () => {
  const none = evaluateStrategyLevers({
    star40h: false,
    leaderSupportIso: false,
    gradNoQuota: false,
  });
  assert.equal(none.activeCount, 0);
  assert.equal(none.exitsAvoided, 0);
  assert.equal(none.turnoverPercent, 16.4);

  const all = evaluateStrategyLevers({
    star40h: true,
    leaderSupportIso: true,
    gradNoQuota: true,
  });
  assert.equal(all.activeCount, 3);
  assert.equal(all.exitsAvoided, 180);
  assert.ok(all.turnoverPercent < 8.0);
  assert.equal(all.burnoutPercent, 33.0);
  assert.ok(all.fairnessPercent >= 75);
});

test('game engine rewards choosing the plan across all 4 quarters and penalizes inaction', () => {
  let planMetrics = INITIAL_GAME_METRICS;
  const planAlignments: ChoiceAlignment[] = [];
  for (const scenario of GAME_SCENARIOS) {
    const planChoice = scenario.choices.find((c) => c.alignment === 'plan');
    assert.ok(planChoice, `Missing plan choice in ${scenario.quarter}`);
    planMetrics = applyGameChoice(planMetrics, planChoice);
    planAlignments.push(planChoice.alignment);
  }
  const planOutcome = evaluateGameOutcome(planMetrics, planAlignments);
  assert.equal(planOutcome.tier, 'excelente');
  assert.equal(planOutcome.planChoicesCount, 4);
  assert.ok(planMetrics.savingsM > 45);

  let inactionMetrics = INITIAL_GAME_METRICS;
  const inactionAlignments: ChoiceAlignment[] = [];
  for (const scenario of GAME_SCENARIOS) {
    const inactionChoice = scenario.choices.find((c) => c.alignment === 'inaction');
    assert.ok(inactionChoice, `Missing inaction choice in ${scenario.quarter}`);
    inactionMetrics = applyGameChoice(inactionMetrics, inactionChoice);
    inactionAlignments.push(inactionChoice.alignment);
  }
  const inactionOutcome = evaluateGameOutcome(inactionMetrics, inactionAlignments);
  assert.equal(inactionOutcome.tier, 'critico');
  assert.ok(inactionMetrics.savingsM < 0);
});
