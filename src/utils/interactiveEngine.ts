import { MEDIAN_SALARY_USD, PLAN_INVESTMENT_USD } from './projectMetrics';

export interface TimelineComparisonPoint {
  month: number;
  label: string;
  inaction: {
    turnoverPercent: number;
    burnoutPercent: number;
    managerEngagementPercent: number;
    cumulativeCriticalExits: number;
    cumulativeCostUsd: number;
  };
  withPlan: {
    turnoverPercent: number;
    burnoutPercent: number;
    managerEngagementPercent: number;
    cumulativeCriticalExits: number;
    cumulativeCostUsd: number;
  };
  exitsAvoided: number;
  netSavingsUsd: number;
}

/**
 * Simulates month-by-month divergence (months 1..12) between doing nothing
 * (Inaction) and executing the 12-month Talent Continuity Plan across the
 * 10,000-employee pilot cohort (3,000 critical roles).
 */
export function simulateInactionVsPlan(rawMonth: number): TimelineComparisonPoint {
  const month = Math.min(12, Math.max(1, Math.round(rawMonth)));
  const progress = month / 12;

  // Inaction trajectory: gradual erosion from current baseline
  const inactionTurnover = Number((13.8 + 2.6 * progress).toFixed(1));
  const inactionBurnout = Number((44.0 + 8.5 * progress).toFixed(1));
  const inactionManagerEng = Math.round(22 - 5 * progress);
  const inactionExits = Math.round(465 * progress);
  const inactionCost = inactionExits * MEDIAN_SALARY_USD;

  // Plan trajectory: converges to SMART targets (< 8.0% turnover, <= 33.0% burnout, >= 70% engagement)
  const planTurnover = Number((13.8 - 6.0 * progress).toFixed(1));
  const planBurnout = Number((44.0 - 11.0 * progress).toFixed(1));
  const planManagerEng = Math.round(22 + 50 * progress);
  const planExits = Math.round(285 * progress);
  const planOpExToDate = Math.round(PLAN_INVESTMENT_USD * progress);
  const planCost = planExits * MEDIAN_SALARY_USD + planOpExToDate;

  const exitsAvoided = Math.max(0, inactionExits - planExits);
  const netSavingsUsd = inactionCost - planCost;

  return {
    month,
    label: `Mes ${month}`,
    inaction: {
      turnoverPercent: inactionTurnover,
      burnoutPercent: inactionBurnout,
      managerEngagementPercent: inactionManagerEng,
      cumulativeCriticalExits: inactionExits,
      cumulativeCostUsd: inactionCost,
    },
    withPlan: {
      turnoverPercent: planTurnover,
      burnoutPercent: planBurnout,
      managerEngagementPercent: planManagerEng,
      cumulativeCriticalExits: planExits,
      cumulativeCostUsd: planCost,
    },
    exitsAvoided,
    netSavingsUsd,
  };
}

export interface StrategyLevers {
  star40h: boolean;
  leaderSupportIso: boolean;
  gradNoQuota: boolean;
}

export interface StrategySimulationResult {
  activeCount: number;
  turnoverPercent: number;
  burnoutPercent: number;
  fairnessPercent: number;
  exitsAvoided: number;
  statusLabel: string;
  warningNote: string;
}

/**
 * Evaluates Month-12 outcomes when enabling or skipping each of the 3 structural OKR pillars.
 */
export function evaluateStrategyLevers(levers: StrategyLevers): StrategySimulationResult {
  let turnover = 16.4;
  let burnout = 52.5;
  let fairness = 46;
  let exitsAvoided = 0;

  if (levers.star40h) {
    turnover -= 3.6;
    burnout -= 8.5;
    fairness += 7;
    exitsAvoided += 75;
  }
  if (levers.leaderSupportIso) {
    turnover -= 2.8;
    burnout -= 7.5;
    fairness += 8;
    exitsAvoided += 60;
  }
  if (levers.gradNoQuota) {
    turnover -= 2.2;
    burnout -= 3.5;
    fairness += 17;
    exitsAvoided += 45;
  }

  const activeCount = [levers.star40h, levers.leaderSupportIso, levers.gradNoQuota].filter(Boolean).length;

  let statusLabel = 'Sin intervención · Riesgo crítico';
  let warningNote = 'Sin los pilares activos, la rotación crítica escala a 16,4 % y el agotamiento laboral supera el 52 %.';

  if (activeCount === 3) {
    statusLabel = 'Plan completo · Todas las metas SMART (específicas, medibles, alcanzables, relevantes y con plazo) cumplidas';
    warningNote = 'Los tres pilares se refuerzan entre sí: rotación < 8 %, agotamiento laboral en 33 % y equidad ≥ 75 %.';
  } else if (activeCount === 2) {
    const missing = !levers.star40h
      ? 'sin el tope de 40 horas y 3 objetivos (OKR) persiste la fatiga operativa'
      : !levers.leaderSupportIso
        ? 'sin apoyo a mandos medios el desgaste sigue filtrándose en cascada'
        : 'sin eliminar la cuota del 6 % en GRAD (sistema de evaluación de Google) la confianza y colaboración quedan incompletas';
    statusLabel = 'Implementación parcial · Brecha abierta';
    warningNote = `Avance importante, pero ${missing}.`;
  } else if (activeCount === 1) {
    statusLabel = 'Medida aislada · Insuficiente';
    warningNote = 'Un solo pilar no logra revertir la fractura del contrato psicológico ni frenar las salidas críticas.';
  }

  return {
    activeCount,
    turnoverPercent: Number(turnover.toFixed(1)),
    burnoutPercent: Number(burnout.toFixed(1)),
    fairnessPercent: fairness,
    exitsAvoided,
    statusLabel,
    warningNote,
  };
}

export interface GameMetrics {
  trust: number;      // 0..100
  health: number;     // 0..100
  retention: number;  // 0..100
  delivery: number;   // 0..100
  savingsM: number;   // Net USD millions saved vs inaction
}

export type ChoiceAlignment = 'plan' | 'palliative' | 'inaction';

export interface GameChoice {
  id: string;
  label: string;
  summary: string;
  alignment: ChoiceAlignment;
  delta: {
    trust: number;
    health: number;
    retention: number;
    delivery: number;
    savingsM: number;
  };
  feedback: string;
}

export interface GameScenario {
  quarter: 'T1' | 'T2' | 'T3' | 'T4';
  title: string;
  situation: string;
  choices: GameChoice[];
}

export const INITIAL_GAME_METRICS: GameMetrics = {
  trust: 45,
  health: 43,
  retention: 50,
  delivery: 82,
  savingsM: 0,
};

export const GAME_SCENARIOS: GameScenario[] = [
  {
    quarter: 'T1',
    title: 'Pico de entregas en IA (60 h/semana)',
    situation:
      'Los equipos clave acumulan jornadas de 60 horas y el 57 % reporta agotamiento laboral. ¿Qué decides para el primer trimestre?',
    choices: [
      {
        id: 'q1-inaction',
        label: 'Mantener 60 h y control por carné',
        summary: 'Presionar presencia física sin cambiar el volumen de objetivos.',
        alignment: 'inaction',
        delta: { trust: -14, health: -16, retention: -16, delivery: -8, savingsM: -8.5 },
        feedback:
          'Según la OMS/OIT y Pencavel, superar 55 horas dispara errores, eleva +35 % el riesgo de accidente cerebrovascular y acelera renuncias críticas.',
      },
      {
        id: 'q1-plan',
        label: 'Activar STAR (transformación del trabajo): 40 h y 3 objetivos',
        summary: 'Foco en entregables, horas núcleo protegidas y desconexión nocturna.',
        alignment: 'plan',
        delta: { trust: 14, health: 16, retention: 14, delivery: 6, savingsM: 14.0 },
        feedback:
          'Correcto: priorizar máximo 3 objetivos (OKR) y recuperar 40 horas estabiliza la precisión mental sin frenar las entregas técnicas.',
      },
      {
        id: 'q1-palliative',
        label: 'Dar un bono temporal sin bajar horas',
        summary: 'Compensación extra manteniendo la misma carga operativa.',
        alignment: 'palliative',
        delta: { trust: -2, health: -8, retention: -4, delivery: -2, savingsM: -3.5 },
        feedback:
          'El dinero no revierte la fatiga física: la crisis es de diseño del trabajo y confianza, no salarial.',
      },
    ],
  },
  {
    quarter: 'T2',
    title: 'Evaluación GRAD (desempeño de Google) y cuota baja del 6 %',
    situation:
      'Se acerca el ciclo de desempeño. La distribución forzada del 6 % genera competencia interna y bloquea el apoyo entre equipos.',
    choices: [
      {
        id: 'q2-plan',
        label: 'Eliminar cuota (0 %) e instalar seguimiento formativo',
        summary: 'Desligar objetivos del bono y aplicar conversaciones trimestrales como en Adobe Check-in (seguimiento continuo).',
        alignment: 'plan',
        delta: { trust: 16, health: 10, retention: 14, delivery: 5, savingsM: 13.5 },
        feedback:
          'Excelente: Adobe redujo 30 % la rotación voluntaria al sustituir cuotas punitivas por conversaciones formativas de desarrollo.',
      },
      {
        id: 'q2-inaction',
        label: 'Conservar la cuota del 6 % ligada a objetivos',
        summary: 'Mantener el esquema punitivo actual para filtrar bajo desempeño.',
        alignment: 'inaction',
        delta: { trust: -15, health: -10, retention: -14, delivery: -5, savingsM: -7.0 },
        feedback:
          'La cuota forzada castiga la colaboración entre áreas y alimenta peticiones colectivas por inestabilidad.',
      },
      {
        id: 'q2-palliative',
        label: 'Aplazar las evaluaciones medio año',
        summary: 'Posponer la decisión sin reformar el criterio de calificación.',
        alignment: 'palliative',
        delta: { trust: -5, health: -2, retention: -6, delivery: -3, savingsM: -2.0 },
        feedback:
          'Aplazar no elimina la incertidumbre del contrato psicológico; los especialistas siguen evaluando ofertas externas.',
      },
    ],
  },
  {
    quarter: 'T3',
    title: 'Compresión de mandos medios (-35 % líderes)',
    situation:
      'Tras los recortes, los gerentes tienen 3 veces más riesgo de agotamiento laboral y solo 22 % de compromiso según Gallup (consultora global). ¿Cómo intervienes?',
    choices: [
      {
        id: 'q3-inaction',
        label: 'Agregar juntas semanales de control',
        summary: 'Supervisar más de cerca el avance de cada equipo.',
        alignment: 'inaction',
        delta: { trust: -10, health: -14, retention: -10, delivery: -6, savingsM: -6.0 },
        feedback:
          'Sumar burocracia multiplica el desgaste en cascada de los mandos medios hacia toda la operación.',
      },
      {
        id: 'q3-palliative',
        label: 'Enviar cápsulas grabadas de atención plena',
        summary: 'Capacitación individual sin aliviar el alcance de los equipos.',
        alignment: 'palliative',
        delta: { trust: -2, health: 2, retention: -3, delivery: 0, savingsM: -1.5 },
        feedback:
          'La norma ISO 45003 exige arreglar el trabajo antes que entrenar resistencia individual; los cursos aislados no bastan.',
      },
      {
        id: 'q3-plan',
        label: 'Asesores en objetivos + 0 h nuevas de reunión',
        summary: 'Respaldo experto a líderes y redistribución limpia de carga.',
        alignment: 'plan',
        delta: { trust: 14, health: 15, retention: 12, delivery: 4, savingsM: 12.5 },
        feedback:
          'Acertado: acompañar al mando medio sin añadir juntas eleva su compromiso y protege a 10.000 colaboradores.',
      },
    ],
  },
  {
    quarter: 'T4',
    title: 'Auditoría final y escalamiento global',
    situation:
      'La junta directiva pide evidencia auditable para escalar a los 204.757 empleados de Alphabet cumpliendo HIPAA (privacidad médica de EE. UU.) y GDPR (protección de datos europea).',
    choices: [
      {
        id: 'q4-plan',
        label: 'Tablero agregado por niveles TML (n ≥ 10) sin uso punitivo',
        summary: 'Norma ISO 30414:2025 anónima por grupo, protegiendo la privacidad médica.',
        alignment: 'plan',
        delta: { trust: 11, health: 10, retention: 10, delivery: 3, savingsM: 10.9 },
        feedback:
          'Cierre impecable: medir sin vigilar blinda el cumplimiento legal, consolida la confianza y valida el retorno de 11,19 veces la inversión.',
      },
      {
        id: 'q4-inaction',
        label: 'Reportes individuales de estrés por persona',
        summary: 'Exigir métricas con nombre propio a Lyra Health (salud mental) y Google Workspace (herramientas de trabajo).',
        alignment: 'inaction',
        delta: { trust: -20, health: -12, retention: -15, delivery: -4, savingsM: -10.0 },
        feedback:
          'Incumple HIPAA (privacidad médica) y GDPR (protección de datos), y destruye el contrato psicológico: nadie usará programas de bienestar bajo vigilancia.',
      },
      {
        id: 'q4-palliative',
        label: 'Omitir mediciones para evitar roces',
        summary: 'Escalar el programa sin tablero de resultados.',
        alignment: 'palliative',
        delta: { trust: 0, health: 2, retention: -5, delivery: -4, savingsM: -2.5 },
        feedback:
          'Sin signos vitales bajo la norma ISO 30414, la dirección financiera no puede verificar el retorno ni sostener el presupuesto en el cuarto trimestre.',
      },
    ],
  },
];

function clampMetric(value: number): number {
  return Math.min(100, Math.max(5, Math.round(value)));
}

export function applyGameChoice(current: GameMetrics, choice: GameChoice): GameMetrics {
  return {
    trust: clampMetric(current.trust + choice.delta.trust),
    health: clampMetric(current.health + choice.delta.health),
    retention: clampMetric(current.retention + choice.delta.retention),
    delivery: clampMetric(current.delivery + choice.delta.delivery),
    savingsM: Number((current.savingsM + choice.delta.savingsM).toFixed(1)),
  };
}

export interface GameOutcome {
  score: number;
  tier: 'excelente' | 'parcial' | 'critico';
  title: string;
  summary: string;
  planChoicesCount: number;
}

export function evaluateGameOutcome(metrics: GameMetrics, alignments: ChoiceAlignment[]): GameOutcome {
  const score = Math.round((metrics.trust + metrics.health + metrics.retention + metrics.delivery) / 4);
  const planChoicesCount = alignments.filter((a) => a === 'plan').length;

  if (planChoicesCount >= 3 && score >= 75) {
    return {
      score,
      tier: 'excelente',
      title: 'Liderazgo sostenible · Plan validado',
      summary:
        'Lograste estabilizar el talento crítico, revertir el agotamiento laboral y sostener la entrega técnica con retorno financiero positivo.',
      planChoicesCount,
    };
  }

  if (score >= 52) {
    return {
      score,
      tier: 'parcial',
      title: 'Estabilización parcial · Riesgos abiertos',
      summary:
        'Algunas medidas contuvieron el impacto, pero las decisiones paliativas o incompletas dejaron fugas de talento y desgaste.',
      planChoicesCount,
    };
  }

  return {
    score,
    tier: 'critico',
    title: 'Escenario de crisis · Costo de no actuar',
    summary:
      'Sin intervenir en carga, equidad y liderazgo, el desgaste ocupacional escala, cae la precisión técnica y se pierden millones en rotación.',
    planChoicesCount,
  };
}
