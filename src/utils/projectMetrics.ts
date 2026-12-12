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
      tierLabel: 'Zona fisiológica óptima',
      productivityIndex: 100,
      strokeRiskDeltaPercent: 0,
      cardiacRiskDeltaPercent: 0,
      complianceStatus: 'Cumple el protocolo STAR (transformación del trabajo) y el límite ordinario de 40 h',
      summary:
        'Máxima precisión cognitiva, recuperación nocturna garantizada (≥ 11 h) y sostenibilidad contractual a largo plazo.',
    };
  }

  if (hours <= 48) {
    const prodDrop = Math.round((hours - 40) * 1.1);
    return {
      hours,
      tier: 'precaucion',
      tierLabel: 'Tope excepcional controlado',
      productivityIndex: 100 - prodDrop,
      strokeRiskDeltaPercent: Math.round(((hours - 40) / 15) * 18),
      cardiacRiskDeltaPercent: Math.round(((hours - 40) / 15) * 9),
      complianceStatus: 'Dentro del máximo excepcional europeo (48 h) con alerta preventiva',
      summary:
        'Tolerable solo en ventanas excepcionales; requiere revisión por pares tras 8 h continuas y compensación inmediata.',
    };
  }

  if (hours < 55) {
    const prodDrop = Math.round(9 + (hours - 48) * 3.2);
    return {
      hours,
      tier: 'precaucion',
      tierLabel: 'Rendimiento decreciente',
      productivityIndex: Math.max(58, 100 - prodDrop),
      strokeRiskDeltaPercent: 24,
      cardiacRiskDeltaPercent: 12,
      complianceStatus: 'Supera el tope excepcional de 48 h · Requiere escalamiento',
      summary:
        'Pencavel (2015): tras 49–50 horas semanales la producción marginal por hora deja de crecer y aumentan los errores.',
    };
  }

  const extraOver55 = hours - 55;
  const productivityIndex = Math.max(42, 68 - extraOver55 * 2.5);

  return {
    hours,
    tier: 'critico',
    tierLabel: 'Sobrecarga crítica (riesgo alto)',
    productivityIndex: Math.round(productivityIndex),
    strokeRiskDeltaPercent: 35,
    cardiacRiskDeltaPercent: 17,
    complianceStatus: 'Incumple el marco biológico y legal · Alto riesgo de agotamiento laboral (CIE-11)',
    summary:
      'OMS/OIT (2021): ≥ 55 h/semana eleva +35 % el riesgo de ACV y +17 % la cardiopatía isquémica; Pencavel confirma caída brusca de productividad.',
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
