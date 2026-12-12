export type RoiScenarioMode = 'conservador' | 'estandar';

export interface RoiCalculationResult {
  mode: RoiScenarioMode;
  medianSalaryUsd: number;
  replacementMultiplier: number;
  costPerExitUsd: number;
  investmentUsd: number;
  breakEvenRetentions: number;
  retainedEmployees: number;
  grossSavingsUsd: number;
  netBenefitUsd: number;
  benefitCostRatio: number;
  roiPercent: number;
  isProfitable: boolean;
}

export const MEDIAN_SALARY_USD = 310_826;
export const PLAN_INVESTMENT_USD = 5_000_000;
export const PILOT_COHORT_SIZE = 10_000;
export const CRITICAL_ROLES_COUNT = 3_000;

/**
 * Calculates financial return metrics for the 12-month Google LLC Talent Continuity Plan.
 * Mirrors Section 4.2 and Slide 20 of the project documentation.
 */
export function calculateRoiScenario(
  mode: RoiScenarioMode,
  retainedEmployees: number,
  investmentUsd: number = PLAN_INVESTMENT_USD,
  medianSalaryUsd: number = MEDIAN_SALARY_USD
): RoiCalculationResult {
  const safeRetained = Math.max(0, Math.round(retainedEmployees));
  const replacementMultiplier = mode === 'conservador' ? 0.5 : 1.0;
  const costPerExitUsd = Math.round(medianSalaryUsd * replacementMultiplier);
  const breakEvenRetentions = Math.ceil(investmentUsd / costPerExitUsd);
  const grossSavingsUsd = safeRetained * costPerExitUsd;
  const netBenefitUsd = grossSavingsUsd - investmentUsd;
  const benefitCostRatio = Number((grossSavingsUsd / investmentUsd).toFixed(2));
  const roiPercent = Number(((netBenefitUsd / investmentUsd) * 100).toFixed(1));

  return {
    mode,
    medianSalaryUsd,
    replacementMultiplier,
    costPerExitUsd,
    investmentUsd,
    breakEvenRetentions,
    retainedEmployees: safeRetained,
    grossSavingsUsd,
    netBenefitUsd,
    benefitCostRatio,
    roiPercent,
    isProfitable: netBenefitUsd >= 0,
  };
}

export type WorkweekRiskTier = 'optimo' | 'precaucion' | 'critico';

export interface WorkweekEvaluation {
  hours: number;
  tier: WorkweekRiskTier;
  tierLabel: string;
  productivityIndex: number;
  strokeRiskDeltaPercent: number;
  cardiacRiskDeltaPercent: number;
  complianceStatus: string;
  summary: string;
}

/**
 * Evaluates weekly hours against Pencavel (Stanford, 2015) productivity decay
 * and OMS/OIT (2021) cardiovascular/stroke risk thresholds.
 */
export function evaluateWorkweekRisk(rawHours: number): WorkweekEvaluation {
  const hours = Math.min(65, Math.max(35, Math.round(rawHours)));

  if (hours <= 40) {
    return {
      hours,
      tier: 'optimo',
      tierLabel: 'Horario saludable ideal',
      productivityIndex: 100,
      strokeRiskDeltaPercent: 0,
      cardiacRiskDeltaPercent: 0,
      complianceStatus: 'Cumple el trabajo por resultados (protocolo STAR) y la semana normal de 40 horas',
      summary:
        'La mente trabaja clara y con precisión, se descansa bien cada noche (mínimo 11 h) y la gente quiere quedarse en el equipo.',
    };
  }

  if (hours <= 48) {
    const prodDrop = Math.round((hours - 40) * 1.1);
    return {
      hours,
      tier: 'precaucion',
      tierLabel: 'Tope máximo solo para emergencias',
      productivityIndex: 100 - prodDrop,
      strokeRiskDeltaPercent: Math.round(((hours - 40) / 15) * 18),
      cardiacRiskDeltaPercent: Math.round(((hours - 40) / 15) * 9),
      complianceStatus: 'Dentro del máximo permitido por ley europea (48 h) pero con alerta preventiva',
      summary:
        'Solo aceptable en emergencias cortas; requiere que otro compañero revise el trabajo tras 8 horas seguidas y devolver tiempo libre.',
    };
  }

  if (hours < 55) {
    const prodDrop = Math.round(9 + (hours - 48) * 3.2);
    return {
      hours,
      tier: 'precaucion',
      tierLabel: 'Cada hora extra rinde menos',
      productivityIndex: Math.max(58, 100 - prodDrop),
      strokeRiskDeltaPercent: 24,
      cardiacRiskDeltaPercent: 12,
      complianceStatus: 'Supera el límite máximo de 48 horas · Se debe repartir el trabajo',
      summary:
        'Estudio de Pencavel (2015): después de 49 a 50 horas a la semana trabajar más horas no produce mejores resultados y aumentan los errores.',
    };
  }

  const extraOver55 = hours - 55;
  const productivityIndex = Math.max(42, 68 - extraOver55 * 2.5);

  return {
    hours,
    tier: 'critico',
    tierLabel: 'Sobrecarga peligrosa (riesgo alto)',
    productivityIndex: Math.round(productivityIndex),
    strokeRiskDeltaPercent: 35,
    cardiacRiskDeltaPercent: 17,
    complianceStatus: 'Rompe los límites de salud y ley laboral · Riesgo muy alto de agotamiento',
    summary:
      'OMS y OIT (2021): trabajar 55 horas o más a la semana sube 35 % el riesgo de derrame cerebral (ACV) y 17 % el de enfermedad grave del corazón, además de hundir la calidad del trabajo.',
  };
}

export function formatUsd(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (abs >= 1_000_000) {
    return `${sign}USD ${(abs / 1_000_000).toFixed(2).replace('.', ',')} M`;
  }
  return `${sign}USD ${abs.toLocaleString('es-CO')}`;
}

export function formatSpanishPercent(value: number, decimals: number = 1): string {
  const formatted = value.toLocaleString('es-CO', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${formatted} %`;
}

export interface ActionPlanItem {
  id: string;
  okr: 'OKR 1' | 'OKR 2' | 'OKR 3';
  title: string;
  mechanism: string;
  owner: string;
  window: string;
  deliverable: string;
}

export function filterActionsByOkr(
  actions: ActionPlanItem[],
  filter: 'ALL' | 'OKR 1' | 'OKR 2' | 'OKR 3'
): ActionPlanItem[] {
  if (filter === 'ALL') {
    return actions;
  }
  return actions.filter((item) => item.okr === filter);
}
