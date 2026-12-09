import type { ActionPlanItem } from '../utils/projectMetrics';
import heroCampusCpp from '../assets/images/hero_google_campus_cpp_1796849120070.jpg';
import burnoutDev from '../assets/images/diagnostico_burnout_dev_1796849120561.jpg';
import teamBalance from '../assets/images/bienestar_equilibrio_equipo_1796849121245.jpg';
import architectureCppIso from '../assets/images/arquitectura_cpp_iso_1796849120722.jpg';
import gradEquity from '../assets/images/equidad_colaboracion_grad_1796849123660.jpg';
import globalScaling from '../assets/images/escalamiento_futuro_global_1796849125114.jpg';

export type ChapterId = 'inicio' | 'diagnostico' | 'estrategia' | 'ejecucion';

export type GoogleAccent = 'blue' | 'red' | 'yellow' | 'green';

export interface DeepDiveTable {
  headers: string[];
  rows: string[][];
}

export interface DeepDiveSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: DeepDiveTable;
  cppSnippet?: {
    filename: string;
    caption: string;
    code: string;
  };
}

export interface DeepDiveTopic {
  id: string;
  chapter: ChapterId;
  kicker: string;
  title: string;
  subtitle: string;
  accent: GoogleAccent;
  image?: string;
  imageAlt?: string;
  keyStats?: { value: string; label: string }[];
  sections: DeepDiveSection[];
  sources?: string[];
}

export const BROCHURE_IMAGES = {
  heroCampusCpp,
  burnoutDev,
  teamBalance,
  architectureCppIso,
  gradEquity,
  globalScaling,
} as const;

export const PROJECT_META = {
  title: 'Continuidad contractual y bienestar en Google LLC',
  shortTitle: 'Plan Google LLC',
  subtitle: 'Plan de mejora en Gestión del Talento Humano para un horizonte de 12 meses',
  program: 'Proyecto Final · Diplomado en Gerencia de Proyectos y Comunicación de Impacto',
  authors: 'Jose Ricardo Pérez Velandia · Valentina Hurtado',
  professor: 'Profesor: Daniel Andrés Zapata G.',
  institution: 'Instituto Centro de Sistemas del Valle',
  cohort: '10.000 colaboradores piloto (~5 % de la plantilla global)',
  investment: 'USD 5.000.000 OpEx · USD 0 CapEx',
};

export interface ChapterMeta {
  id: ChapterId;
  navLabel: string;
  number: string;
  title: string;
  summary: string;
  accent: GoogleAccent;
  kpiValue: string;
  kpiLabel: string;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'inicio',
    navLabel: 'Inicio',
    number: '00',
    title: 'Portada Ejecutiva',
    summary: 'Visión general del proyecto, contexto financiero de Alphabet y acceso guiado por Ley de Hick.',
    accent: 'blue',
    kpiValue: '12 meses',
    kpiLabel: 'Horizonte de estabilización',
  },
  {
    id: 'diagnostico',
    navLabel: 'Diagnóstico',
    number: '01',
    title: 'Diagnóstico del Desgaste',
    summary: 'Crisis de confianza, sobrecarga de 60 h, fatiga cognitiva, compresión de mandos medios y 4 marcos restrictivos.',
    accent: 'red',
    kpiValue: '57 %',
    kpiLabel: 'Reporta burnout (Ipsos 2026)',
  },
  {
    id: 'estrategia',
    navLabel: 'Estrategia',
    number: '02',
    title: 'Objetivos, OKR y Acciones',
    summary: 'Meta SMART, arquitectura de 3 capas ISO/re:Work, 3 OKR con resguardos, 12 acciones y comparativa Adobe/Zalando.',
    accent: 'yellow',
    kpiValue: '3 OKR',
    kpiLabel: 'Máximo activo por equipo',
  },
  {
    id: 'ejecucion',
    navLabel: 'Ejecución',
    number: '03',
    title: 'Finanzas, Cronograma y Control',
    summary: 'Presupuesto USD 5M sin CapEx, simulador ROI (11,19×), propuesta comercial, cronograma Q1–Q4 y auditoría HIPAA/GDPR.',
    accent: 'green',
    kpiValue: '11,19×',
    kpiLabel: 'Relación beneficio/costo',
  },
];

export const ACTION_PLAN_ITEMS: ActionPlanItem[] = [
  {
    id: 'a1',
    okr: 'OKR 1',
    title: 'Desconexión híbrida y telemetría pasiva',
    mechanism: 'Scheduled Send por defecto y Quiet Hours en Workspace, excluyendo on-call P0/P1 con metadatos anónimos.',
    owner: 'Ingeniería Workspace · People Analytics · Legal',
    window: 'Q1',
    deliverable: 'Política técnica activa y tablero mensual anonimizado.',
  },
  {
    id: 'a2',
    okr: 'OKR 1',
    title: 'Protocolo STAR y topes fisiológicos',
    mechanism: 'Acuerdos de Core Hours por entregables (sin penalización por badges), jornada 40 h (tope 48 h) y revisión tras 8 h.',
    owner: 'People Operations · Líderes de unidad',
    window: 'Q1–Q2',
    deliverable: 'Acuerdos documentados en ≥ 80 % de equipos piloto.',
  },
  {
    id: 'a3',
    okr: 'OKR 1',
    title: 'Racionalización de cartera OKR y backlog',
    mechanism: 'Tope estricto de 3 OKR por equipo (40–60 % bottom-up) con alertas automáticas si la alineación cae bajo 60 %.',
    owner: 'OKR Coaches · Program Managers',
    window: 'Q1–Q4',
    deliverable: 'Registro trimestral de cartera depurada y actas de capacidad.',
  },
  {
    id: 'a4',
    okr: 'OKR 1',
    title: 'Tablero de rotación crítica TML (ISO 30414:2025)',
    mechanism: 'Monitoreo mensual y auditoría trimestral de rotación desagregada en niveles Top, Mid y Low.',
    owner: 'People Analytics',
    window: 'Q1–Q4',
    deliverable: 'Reporte trimestral auditable de rotación TML.',
  },
  {
    id: 'a5',
    okr: 'OKR 2',
    title: 'Medición psicosocial longitudinal (COPSOQ III)',
    mechanism: 'Módulo validado integrado en Googlegeist y pulsos trimestrales anónimos doble ciego.',
    owner: 'People Analytics · Salud Ocupacional',
    window: 'Q1–Q4',
    deliverable: '4 cortes trimestrales de prevalencia de desgaste por nivel TML.',
  },
  {
    id: 'a6',
    okr: 'OKR 2',
    title: 'Formación de 24 h a mandos medios',
    mechanism: '3 módulos en liderazgo facilitador, prevención ISO 45003 y rituales ligeros en reuniones existentes (0 h nuevas).',
    owner: 'Learning & Development · OKR Coaches',
    window: 'Q1–Q2',
    deliverable: 'Certificación del 100 % de los 1.000 mandos medios piloto.',
  },
  {
    id: 'a7',
    okr: 'OKR 2',
    title: 'OKR Coaches y red interna de OKR Masters',
    mechanism: '15 consultores sénior en Q1–Q3 con transferencia progresiva (shadowing) a OKR Masters internos en Q4.',
    owner: 'People Operations · Consultoría OKR',
    window: 'Q1–Q4',
    deliverable: 'Integración efectiva ≥ 70 % y red interna autónoma.',
  },
  {
    id: 'a8',
    okr: 'OKR 2',
    title: 'Activación preventiva de Lyra Health y gPPO',
    mechanism: 'Acceso temprano y confidencial a 25 sesiones Lyra y terapia gPPO; Blue Dot intacta con 0 KPIs.',
    owner: 'Beneficios Globales · Salud Ocupacional',
    window: 'Q1–Q4',
    deliverable: 'Uso clínico agregado 15–25 % y -20 % incapacidades por estrés.',
  },
  {
    id: 'a9',
    okr: 'OKR 3',
    title: 'Reforma normativa de GRAD (cuota 0 %)',
    mechanism: 'Eliminación del piso forzado del 6 %, desvinculación 100 % de OKR frente a bonos/PIP y retiro de sanción por badges.',
    owner: 'Compensación y Beneficios · People Ops',
    window: 'Q1',
    deliverable: 'Directiva revisada de calibración GRAD publicada.',
  },
  {
    id: 'a10',
    okr: 'OKR 3',
    title: 'Protocolo Check-in formativo y calibradores',
    mechanism: 'Conversaciones trimestrales previas obligatorias antes de cualquier PIP y formación al 100 % de evaluadores.',
    owner: 'People Operations · Learning & Development',
    window: 'Q1–Q2',
    deliverable: 'Protocolo Check-in operativo y 100 % evaluadores certificados.',
  },
  {
    id: 'a11',
    okr: 'OKR 3',
    title: 'Alignment Week y Cross-team OKRs',
    mechanism: 'Semana trimestral de alineación para acuerdos de dependencias críticas y reconocimiento colectivo transversal.',
    owner: 'Dirección de Producto · Program Managers',
    window: 'Q1–Q4',
    deliverable: 'Matriz de dependencias y +20 % entregas interdisciplinarias.',
  },
  {
    id: 'a12',
    okr: 'OKR 3',
    title: 'Mesas de consulta participativa (ISO 45003)',
    mechanism: 'Espacios formales de diálogo con representantes laborales bajo Employment Rights Act 2025 (UK) y NLRA (EE. UU.).',
    owner: 'Relaciones Laborales · Legal',
    window: 'Q1–Q4',
    deliverable: 'Actas trimestrales de consulta y validación de controles.',
  },
];

export const BUDGET_BREAKDOWN = [
  { label: 'Coaches OKR certificados (15 sénior)', amount: 1_950_000, pct: 39, color: '#1A73E8' },
  { label: 'Formación de mandos medios y evaluadores', amount: 1_200_000, pct: 24, color: '#EA4335' },
  { label: 'Parametrización y analítica TML', amount: 450_000, pct: 9, color: '#34A853' },
  { label: 'Rediseño GRAD, Alignment Weeks y comunicación', amount: 400_000, pct: 8, color: '#FBBC05' },
  { label: 'Reserva de contingencia (8 %)', amount: 400_000, pct: 8, color: '#5F6368' },
  { label: 'Instrumento COPSOQ III y auditoría ISO', amount: 350_000, pct: 7, color: '#4285F4' },
  { label: 'Asesoría legal multijurisdiccional y mesas', amount: 250_000, pct: 5, color: '#1E8E3E' },
];

export interface QuarterMilestone {
  id: 'Q1' | 'Q2' | 'Q3' | 'Q4';
  months: string;
  phaseName: string;
  budgetPct: number;
  budgetUsd: number;
  accent: GoogleAccent;
  summary: string;
  gateTitle: string;
  gateCriteria: string;
  highlights: string[];
}

export const ROADMAP_QUARTERS: QuarterMilestone[] = [
  {
    id: 'Q1',
    months: 'Meses 1–3',
    phaseName: 'Cimentación y Piloto 1',
    budgetPct: 35,
    budgetUsd: 1_750_000,
    accent: 'blue',
    summary: 'Validación legal, parametrización de Workspace, reforma GRAD al 0 % y primer ciclo con 15 OKR Coaches.',
    gateTitle: 'Gate Q1 · Infraestructura y línea base',
    gateCriteria: 'Telemetría anónima activa en Workspace, reforma GRAD publicada, validación HIPAA/GDPR y línea base TML/COPSOQ III cerrada.',
    highlights: [
      'M1: Validación HIPAA/GDPR/OIT, Scheduled Send + Quiet Hours (excluyendo P0/P1) y mesa participativa.',
      'M2: 15 OKR Coaches activos, Cohorte 1 de líderes (50 %), 1.ª Alignment Week y acuerdos STAR.',
      'M3: Primer corte de alertas de backlog (< 60 %), calificación pública no punitiva y reporte TML.',
    ],
  },
  {
    id: 'Q2',
    months: 'Meses 4–6',
    phaseName: 'Consolidación y Go/No-Go',
    budgetPct: 25,
    budgetUsd: 1_250_000,
    accent: 'red',
    summary: '100 % de mandos medios certificados, puesta en marcha de Check-in previo a PIP y segunda Alignment Week.',
    gateTitle: 'Gate Q2 · Puerta de control contractual (Go/No-Go)',
    gateCriteria: '100 % de los 1.000 líderes certificados, ≥ 80 % de equipos con acuerdos STAR y entregas comprometidas ≥ 0,95.',
    highlights: [
      'M4: 2.ª Alignment Week con Cross-team OKRs, Cohorte 2 certificada (100 %) y protocolo Check-in.',
      'M5: 2.º pulso COPSOQ III, auditoría de jornada 40 h (0 h nuevas de reunión) y 2.ª mesa laboral.',
      'M6: 1.er reporte semestral agregado Lyra/gPPO e informe de decisión intermedia Go/No-Go.',
    ],
  },
  {
    id: 'Q3',
    months: 'Meses 7–9',
    phaseName: 'Maduración y Shadowing',
    budgetPct: 20,
    budgetUsd: 1_000_000,
    accent: 'yellow',
    summary: 'Tercer ciclo piloto, certificación paralela de OKR Masters internos y auditoría de dependencias críticas.',
    gateTitle: 'Gate Q3 · Validación piloto de 9 meses',
    gateCriteria: 'Tasa de integración efectiva ≥ 70 %, ausencia estadística de cuotas encubiertas en GRAD y red de OKR Masters habilitada.',
    highlights: [
      'M7: 3.ª Alignment Week, formación shadowing de OKR Masters internos y auditoría de dependencias.',
      'M8: 3.er pulso psicosocial, auditoría de revisión tras 8 h continuas y control estadístico GRAD.',
      'M9: Balance integral del piloto de tres trimestres y verificación de tendencia en rotación TML.',
    ],
  },
  {
    id: 'Q4',
    months: 'Meses 10–12',
    phaseName: 'Transferencia y Escalamiento',
    budgetPct: 20,
    budgetUsd: 1_000_000,
    accent: 'green',
    summary: 'Operación autónoma con OKR Masters internos, auditoría externa ISO 45003/30414 y manual de escalamiento global.',
    gateTitle: 'Gate Q4 · Cierre auditable y escala global',
    gateCriteria: 'Metas SMART y métricas de resguardo verificadas, auditoría externa ISO aprobada y autorización para +200.000 empleados.',
    highlights: [
      'M10: 4.ª Alignment Week liderada por OKR Masters internos y Googlegeist anual + módulo COPSOQ III.',
      'M11: Auditoría externa ISO 45003:2021 e ISO 30414:2025, 2.º certificado clínico y 0 KPIs en Blue Dot.',
      'M12: Informe final de continuidad contractual, ROI verificado y paquete de escalamiento a Alphabet.',
    ],
  },
];

export const MONTH12_COMPARISON = [
  { metric: 'Rotación voluntaria (roles críticos)', today: '13,8 %', target: '< 8,0 %', delta: '-5,8 pp (meta óptima 7,8 %)', progress: 82 },
  { metric: 'Prevalencia de burnout (CIE-11)', today: '58,0 %', target: '≤ 33,0 %', delta: '-25 pp (piso ≥ 25 % relativo)', progress: 78 },
  { metric: 'Jornada efectiva semanal', today: '60 h', target: '40 h (máx. 48 h)', delta: 'Retorno a zona fisiológica', progress: 90 },
  { metric: 'Mensajería fuera de horario', today: '28,0 %', target: '< 5,0 %', delta: 'Fin de cultura always-on', progress: 88 },
  { metric: 'Cuota forzada baja en GRAD', today: '6,0 %', target: '0,0 %', delta: 'Condición habilitante', progress: 100 },
  { metric: 'Percepción de justicia evaluativa', today: '48,0 %', target: '≥ 75,0 %', delta: '+27 pp en Googlegeist', progress: 76 },
];

export const DEEP_DIVE_TOPICS: Record<string, DeepDiveTopic> = {
  'crisis-confianza': {
    id: 'crisis-confianza',
    chapter: 'diagnostico',
    kicker: 'Diagnóstico · Contexto Alphabet 2025–2026',
    title: 'La crisis no es de dinero: es de confianza',
    subtitle: 'Cómo una compañía con ingresos récord fracturó su contrato psicológico organizacional.',
    accent: 'red',
    image: BROCHURE_IMAGES.burnoutDev,
    imageAlt: 'Ingeniero de software exhausto trabajando de noche frente a código C++',
    keyStats: [
      { value: 'USD 127.577 M', label: 'Ingresos Q3 2026 (+25 % interanual)' },
      { value: '204.757', label: 'Empleados directos en la compañía' },
      { value: 'USD 195–205 B', label: 'CapEx proyectado en infraestructura IA' },
    ],
    sections: [
      {
        heading: 'Paradoja financiera vs. desgaste operativo',
        paragraphs: [
          'La problemática documentada en Google LLC durante 2025–2026 no responde a restricciones de liquidez —con mediana salarial anual de USD 310.826 y margen operativo del 31,8 %—, sino a una fractura del contrato psicológico.',
          'Al acelerar inversiones históricas en IA, la dirección endureció mandatos de presencialidad (ultimátums de 50 millas, control por badges), promovió jornadas de 60 horas semanales y comprimió los niveles de mando medio.',
        ],
      },
      {
        heading: 'Tres frentes sintomáticos y triangulación',
        table: {
          headers: ['Dimensión', 'Evidencia en Google', 'Respaldo científico / mercado'],
          rows: [
            ['Sobrecarga y presentismo', 'Memorando de 60 h/sem y presencialidad diaria en IA (feb. 2025).', 'Pencavel (2015); Deloitte (2025): 80 % afectado por carga pesada.'],
            ['Compresión mandos medios', 'Recorte del 35 % en gerentes de equipos pequeños tras recorte previo del 10 %.', 'WebMD: burnout 3× mayor; Gallup: compromiso gerencial en 22 %.'],
            ['Incertidumbre y IA', '>70.000 ofertas de salida voluntaria (VEP); 35 % código con IA.', 'Deloitte (2025): 26 % mayor burnout; Gallup: 23 % teme pérdida laboral.'],
            ['Conflicto colectivo', '4.500 firmas en Googlers for Job Security; acuerdo sindical UK / DeepMind.', 'Eagle Hill/Ipsos (2026): 57 % con burnout; Glassdoor +41 % fatiga.'],
          ],
        },
      },
      {
        heading: 'Consecuencia: fuga por selección adversa',
        paragraphs: [
          'Cuando coexisten cuotas forzadas en GRAD (triplicadas del 2 % al 6 %) y programas VEP masivos, quienes abandonan primero no son los perfiles de menor desempeño, sino los especialistas técnicos con mayor empleabilidad externa en IA y Cloud, erosionando la memoria técnica.',
        ],
      },
    ],
    sources: [
      'Alphabet Inc. (2025–2026), Declaración Proxy 2026 y reporte Q3 2026.',
      'Eagle Hill / Ipsos (2026); Deloitte (2025); AWU-CWA y Prospect UK.',
    ],
  },

  'evidencia-biologica': {
    id: 'evidencia-biologica',
    chapter: 'diagnostico',
    kicker: 'Evidencia científica · Horas, salud y fatiga cognitiva',
    title: 'Límites fisiológicos y ceguera a la fatiga',
    subtitle: 'Por qué las jornadas de 55–60 horas destruyen la precisión técnica y disparan el riesgo cardiovascular.',
    accent: 'red',
    image: BROCHURE_IMAGES.burnoutDev,
    imageAlt: 'Evidencia científica de fatiga cognitiva en entornos de ingeniería',
    keyStats: [
      { value: '+35 %', label: 'Riesgo de ACV trabajando ≥ 55 h/sem' },
      { value: '+17 %', label: 'Riesgo de muerte por cardiopatía isquémica' },
      { value: '0,05 %', label: 'Alcohol equivalente tras 17 h sin dormir' },
    ],
    sections: [
      {
        heading: 'Producción marginal y riesgo clínico',
        bullets: [
          'Pencavel (Universidad de Stanford, 2015): la producción por hora deja de crecer tras 49–50 horas semanales y cae bruscamente después de 55 horas.',
          'OMS y OIT (Pega et al., 2021): trabajar ≥ 55 horas eleva +35 % el riesgo de accidente cerebrovascular y +17 % la cardiopatía isquémica frente a jornadas de 35–40 horas.',
          'Estudio Whitehall II (Virtanen et al., 2009): jornadas > 55 horas producen deterioro persistente en razonamiento y fluidez verbal.',
          'CDC / NIOSH (2023): pérdidas patronales anuales de USD 218.000 millones en EE. UU. asociadas a fatiga laboral.',
        ],
      },
      {
        heading: 'La trampa de la ceguera a la fatiga',
        table: {
          headers: ['Umbral medido', 'Efecto cognitivo comprobado', 'Estudio'],
          rows: [
            ['17 h continuas de vigilia', 'Deterioro psicomotor equivalente a 0,05 % de alcohol en sangre (0,10 % a las 24 h).', 'Dawson y Reid, Nature (1997)'],
            ['6 h de sueño por 14 días', 'Déficit de atención acumulado igual a 1–2 noches en blanco sin percibirlo.', 'Van Dongen et al., SLEEP (2003)'],
            ['> 2 h de reuniones virtuales', 'Estrés cerebral beta acumulado sin pausa de recuperación.', 'Microsoft Human Factors Lab (2021)'],
          ],
        },
      },
      {
        heading: 'Regla técnica en ingeniería (C++ Policy Model)',
        cppSnippet: {
          filename: 'workload_physiological_guard.hpp',
          caption: 'Representación técnica en C++ del techo fisiológico incorporado en el plan de Google LLC.',
          code: `struct WorkweekBounds {
  static constexpr int kStandardHours = 40;
  static constexpr int kExceptionalCapHours = 48;
  static constexpr int kMinDailyRestHours = 11;
  static constexpr int kPeerReviewTriggerHours = 8;

  static bool requiresMandatoryEscalation(int weekly_hours, int rest_hours) {
    return weekly_hours > kExceptionalCapHours || rest_hours < kMinDailyRestHours;
  }
};`,
        },
      },
    ],
    sources: [
      'Pencavel, J. (2015), The Economic Journal; Pega et al. (2021), OMS/OIT.',
      'Dawson & Reid (1997), Nature; Van Dongen et al. (2003), SLEEP; Microsoft HFL (2021).',
    ],
  },

  'mandos-medios': {
    id: 'mandos-medios',
    chapter: 'diagnostico',
    kicker: 'Diagnóstico · Capa Mid (ISO 30414:2025)',
    title: 'Los mandos medios cargan con el desgaste en cascada',
    subtitle: 'Comprimir la gerencia intermedia multiplicó el agotamiento operativo en toda la organización.',
    accent: 'red',
    image: BROCHURE_IMAGES.teamBalance,
    imageAlt: 'Líderes intermedios y equipos de ingeniería colaborando de forma sostenible',
    keyStats: [
      { value: '-35 %', label: 'Recorte en gerentes de equipos pequeños' },
      { value: '3×', label: 'Tasa de burnout frente al resto (WebMD)' },
      { value: '22 %', label: 'Compromiso gerencial global (Gallup)' },
    ],
    sections: [
      {
        heading: 'El cuello de botella estructural',
        paragraphs: [
          'Tras una reducción del 10 % en cargos directivos/gerenciales en 2024 y un recorte adicional del 35 % en gerentes de equipos pequeños en 2025, el tramo de control creció abruptamente.',
          'Al perder capacidad de acompañamiento técnico y traducción estratégica (Butler, Zimmermann y Bird, 2024), el agotamiento se propaga en cascada hacia los contribuyentes individuales.',
        ],
      },
      {
        heading: 'Cómo los estabiliza el plan',
        bullets: [
          'Segmentación explícita del nivel Mid en tableros TML (ISO 30414:2025) para monitorear sobrecarga de rol.',
          'Programa certificado de 24 horas para 1.000 mandos medios como «líderes conectores» (Wowerath, 2026).',
          'Acompañamiento de 15 OKR Coaches durante 3 trimestres para absorber la fricción metodológica con 0 horas netas adicionales de reunión.',
        ],
      },
    ],
    sources: [
      'WebMD Workplace Health; Gallup State of the Global Workplace; Wowerath (2026).',
    ],
  },

  'marco-restricciones': {
    id: 'marco-restricciones',
    chapter: 'diagnostico',
    kicker: 'Gobernanza · 4 Fronteras obligatorias',
    title: 'Cuatro marcos delimitan el plan de mejora',
    subtitle: 'Restricciones biológicas, organizacionales, de seguridad ocupacional y regulatorias multijurisdiccionales.',
    accent: 'yellow',
    image: BROCHURE_IMAGES.architectureCppIso,
    imageAlt: 'Diagrama isométrico modular de restricciones ISO y arquitectura de software C++',
    sections: [
      {
        heading: 'Matriz de restricciones técnicas no negociables',
        table: {
          headers: ['Marco', 'Referentes normativos', 'Regla vinculante en el plan'],
          rows: [
            ['1. Biológico', 'Pencavel (2015), OMS/OIT (2021), Dawson & Reid (1997), Van Dongen (2003), Microsoft (2021).', 'Estándar 40 h/sem, tope excepcional 48 h, descanso mínimo 11 h y pausas entre reuniones.'],
            ['2. Organizacional', 'Google re:Work, OKR Playbook y arquitectura voluntaria Blue Dot.', 'Máximo 3 OKR por equipo, 40–60 % co-creados, separación 100 % de bonos/GRAD y 0 KPIs en Blue Dot.'],
            ['3. Seguridad ISO', 'ISO 45001:2018 (8.1.2) e ISO 45003:2021 (6.1.2.1 y sec. 5).', 'Jerarquía de controles en el origen («arreglar el trabajo, no al trabajador») con consulta laboral.'],
            ['4. Legal global', 'OIT, Directiva UE 2003/88/CE, Leyes 2101/2191 (Colombia), HIPAA, GDPR, NLRA y UK ERA 2025.', 'Desconexión legal, anonimato estricto (n ≥ 10), cero acceso a diagnósticos médicos y mesas sindicales.'],
          ],
        },
      },
    ],
    sources: [
      'ISO 45001:2018; ISO 45003:2021; Directiva Europea 2003/88/CE; HIPAA & GDPR.',
    ],
  },

  'smart-arquitectura': {
    id: 'smart-arquitectura',
    chapter: 'estrategia',
    kicker: 'Estrategia · Formulación SMART y 3 Capas',
    title: 'Objetivo General SMART y Arquitectura Metodológica',
    subtitle: 'Por qué los OKR aislados no bastan y cómo se ensamblan ISO 45003, Google re:Work e ISO 30414:2025.',
    accent: 'blue',
    image: BROCHURE_IMAGES.architectureCppIso,
    imageAlt: 'Arquitectura metodológica en tres capas sobre fondo claro',
    keyStats: [
      { value: '< 8,0 %', label: 'Rotación voluntaria crítica (desde 13,8 %)' },
      { value: '-25 %', label: 'Índice de burnout CIE-11 en 12 meses' },
      { value: '2,36×', label: 'Más integración con OKR Coaches (69,4 % vs 29,3 %)' },
    ],
    sections: [
      {
        heading: 'Validación SMART del Objetivo General',
        table: {
          headers: ['Criterio', 'Aplicación verificada al caso Google LLC'],
          rows: [
            ['Específico (S)', 'Ataca 3 causas raíz: sobrecarga always-on, desgaste en mandos medios y cuotas forzadas en GRAD.'],
            ['Medible (M)', 'Rotación crítica < 8,0 % anual y reducción ≥ 25 % en burnout (óptimo ≤ 33,0 %) trazable por nivel TML.'],
            ['Alcanzable (A)', 'Opera sobre Workspace, Lyra Health, gPPO y Googlegeist ya financiados; precedentes Adobe (-30 %) y ROWE (-45 %).'],
            ['Relevante (R)', 'Protege la memoria técnica crítica frente a la selección adversa en plena carrera de IA y Cloud.'],
            ['Temporal (T)', 'Horizonte de 12 meses: piloto de 3 trimestres + Q4 de transferencia y escalamiento global.'],
          ],
        },
      },
      {
        heading: 'Tres capas metodológicas complementarias',
        bullets: [
          'Capa 1 — Normativa preventiva (ISO 45001/45003): elimina estresores organizativos antes de depender de paliativos.',
          'Capa 2 — Operativa de foco (Google re:Work + STAR + ISO 10018:2020): ciclos trimestrales, ≤ 3 OKR/equipo, 40–60 % co-creados y horas núcleo sin control por badges.',
          'Capa 3 — Medición auditable (ISO 30414:2025): 11 áreas y 69 métricas como signos vitales por nivel TML, mientras los OKR actúan como plan de tratamiento.',
        ],
      },
      {
        heading: 'Advertencia empírica clave',
        paragraphs: [
          'El estudio longitudinal de la Universidad de Helsinki (2024–2025) demostró que implantar OKR sin rediseñar la carga laboral no reduce la sobrecarga; además, Kuvaas y Ding (2026) hallaron que atar metas rígidas al pago individual dispara la ansiedad (b = 0,28) y reduce la motivación intrínseca (b = -0,26).',
        ],
      },
    ],
    sources: [
      'Universidad de Helsinki (2024–2025); Kuvaas & Ding (2026); Haufe Talent & HFT Stuttgart (2023); ISO 30414:2025.',
    ],
  },

  'okr-1': {
    id: 'okr-1',
    chapter: 'estrategia',
    kicker: 'OKR 1 · Objetivo Comprometido (Puntaje 1,0)',
    title: 'Continuidad contractual y carga sostenible',
    subtitle: 'Estabilizar la permanencia en roles críticos y erradicar la cultura always-on sin degradar entregas.',
    accent: 'blue',
    image: BROCHURE_IMAGES.heroCampusCpp,
    imageAlt: 'Espacio de ingeniería equilibrado con código C++ y luz natural',
    keyStats: [
      { value: '< 8,0 %', label: 'KR 1.1 · Rotación crítica (base 13,8 %)' },
      { value: '40 h / < 5 %', label: 'KR 1.2 · Jornada y mensajes fuera de horario' },
      { value: '≤ 3 OKR', label: 'KR 1.3 · Cartera activa + Core Hours ≥ 80 %' },
    ],
    sections: [
      {
        heading: 'Desglose de Resultados Clave (KR)',
        bullets: [
          'KR 1.1 (Retención TML): Reducir rotación voluntaria no deseada en roles críticos bajo 8,0 % anual (óptimo 7,8 %), auditado por nivel Top-Mid-Low.',
          'KR 1.2 (Carga y telemetría pasiva): Jornada promedio de 40 h (tope 48 h, 11 h descanso) y mensajería fuera de horario de 28 % a < 5 % mediante Scheduled Send y Quiet Hours (excluyendo guardias críticas P0/P1).',
          'KR 1.3 (Foco STAR): Máximo 3 objetivos por equipo (40–60 % bottom-up), alerta si alineación de backlog < 60 %, acuerdos Core Hours en ≥ 80 % de equipos y -30 pp en expectativa de respuesta nocturna.',
        ],
      },
      {
        heading: 'Métrica de resguardo (Guardrail)',
        paragraphs: [
          'Cumplimiento ≥ 0,95 (95 %) en OKR Comprometidos de entrega técnica y banda 0,6–0,7 en OKR Aspiracionales de innovación. Si un comprometido cae bajo 1,0 se activa escalamiento obligatorio y análisis técnico no punitivo.',
        ],
      },
      {
        heading: 'Regla de enrutamiento de desconexión (C++)',
        cppSnippet: {
          filename: 'workspace_quiet_hours.cpp',
          caption: 'Lógica de control híbrido en Workspace que protege la desconexión sin frenar guardias P0/P1.',
          code: `enum class ChannelPriority { kRoutine, kOnCallP0, kOnCallP1 };

DeliveryAction routeMessage(ChannelPriority priority, bool in_recipient_work_hours) {
  if (priority == ChannelPriority::kOnCallP0 || priority == ChannelPriority::kOnCallP1) {
    return DeliveryAction::kDeliverImmediately; // Excepción crítica de infraestructura
  }
  return in_recipient_work_hours
      ? DeliveryAction::kDeliverImmediately
      : DeliveryAction::kScheduleNextCoreWindow; // Scheduled Send por defecto
}`,
        },
      },
    ],
    sources: [
      'Protocolo STAR (Kelly et al., 2014; Moen et al., 2016); Belkin, Becker & Conroy (2020); Eurofound (2023).',
    ],
  },

  'okr-2': {
    id: 'okr-2',
    chapter: 'estrategia',
    kicker: 'OKR 2 · Objetivo Comprometido (Puntaje 1,0)',
    title: 'Prevenir el burnout y apoyar a los líderes',
    subtitle: 'Atacar las causas organizativas del desgaste, acompañar a mandos medios y activar cobertura clínica.',
    accent: 'red',
    image: BROCHURE_IMAGES.teamBalance,
    imageAlt: 'Equipo de ingeniería y líder intermedio en reunión ligera y colaborativa',
    keyStats: [
      { value: '-25 %', label: 'KR 2.1 · Burnout CIE-11 (de 58 % a ≤ 33 %)' },
      { value: '-20 %', label: 'KR 2.2 · Incapacidades por estrés' },
      { value: '100 %', label: 'KR 2.3 · Mandos medios capacitados (24 h)' },
    ],
    sections: [
      {
        heading: 'Desglose de Resultados Clave (KR)',
        bullets: [
          'KR 2.1 (Prevalencia TML): Disminuir al menos 25 % el índice de burnout en 12 meses medido con cortes longitudinales anónimos tipo COPSOQ III en Googlegeist, vigilando especialmente la capa Mid.',
          'KR 2.2 (Prevención clínica confidencial): Reducir ≥ 20 % las incapacidades por estrés elevando el uso preventivo y confidencial de Lyra Health (25 sesiones gratis) y gPPO al 15 %–25 % de la plantilla.',
          'KR 2.3 (Habilitación gerencial): Piloto de 3 trimestres con 15 OKR Coaches (integración efectiva ≥ 70 %) y capacitación al 100 % de mandos medios en liderazgo facilitador e ISO 45003.',
        ],
      },
      {
        heading: 'Métrica de resguardo (Guardrail)',
        paragraphs: [
          'Incremento neto de exactamente 0 horas semanales de reuniones administrativas adicionales (previniendo la fatiga de marcos) y 0 cuotas o KPIs obligatorios sobre la red voluntaria de escucha entre pares Blue Dot.',
        ],
      },
    ],
    sources: [
      'ISO 45001:2018 (8.1.2); ISO 45003:2021; Barbala et al. (2025); Haufe Talent & HFT Stuttgart (2023).',
    ],
  },

  'okr-3': {
    id: 'okr-3',
    chapter: 'estrategia',
    kicker: 'OKR 3 · Objetivo Aspiracional (Puntaje 0,7 a 1,0)',
    title: 'Equidad en la evaluación y colaboración',
    subtitle: 'Restablecer la confianza procedimental en GRAD y pasar de la competencia interna a la cooperación.',
    accent: 'yellow',
    image: BROCHURE_IMAGES.gradEquity,
    imageAlt: 'Dos ingenieras en conversación constructiva de desarrollo tipo Check-in',
    keyStats: [
      { value: '0 %', label: 'KR 3.1 · Cuota forzada en GRAD (hoy 6 %)' },
      { value: '≥ 75 %', label: 'KR 3.2 · Justicia evaluativa (base 48 %)' },
      { value: '+20 %', label: 'KR 3.3 · Entregas interdisciplinarias a tiempo' },
    ],
    sections: [
      {
        heading: 'Desglose de Resultados Clave (KR)',
        bullets: [
          'KR 3.1 (Condición habilitante binaria 1,0): Suprimir al 0,0 % la banda baja forzada en GRAD, desvincular 100 % los puntajes OKR de bonos/PIP y retirar penalizaciones por badges en equipos STAR.',
          'KR 3.2 (Justicia procedimental): Elevar la percepción de justicia en Googlegeist a ≥ 75 % (desde 48 % general y 56 % equidad salarial filtrada) y restaurar conversaciones formativas trimestrales (Check-in) antes de todo PIP.',
          'KR 3.3 (Alineación horizontal): Institucionalizar Alignment Week al inicio de cada trimestre con Cross-team OKRs para elevar +20 % las entregas oportunas entre áreas.',
        ],
      },
      {
        heading: 'Métrica de resguardo (Guardrail)',
        paragraphs: [
          '100 % de los evaluadores certificados en retroalimentación cualitativa basada en evidencias y datos salariales de mercado (precedente Adobe: elimina cuotas sin perder rigor técnico).',
        ],
      },
    ],
    sources: [
      'Alsheyadi, Albalushi & Ong Ee-Lyn (2026); Rompho (2024); Casos Adobe Check-in y Zalando Alignment Week.',
    ],
  },

  'comparativa-referentes': {
    id: 'comparativa-referentes',
    chapter: 'estrategia',
    kicker: 'Benchmarking · Google Actual vs. Propuesto',
    title: 'De cuotas punitivas a resultados sostenibles',
    subtitle: 'Contraste integral con los referentes empíricos validados de Adobe y Zalando.',
    accent: 'green',
    image: BROCHURE_IMAGES.gradEquity,
    imageAlt: 'Colaboración horizontal y evaluación justa basada en evidencia',
    sections: [
      {
        heading: 'Matriz comparativa completa',
        table: {
          headers: ['Dimensión', 'Hoy en Google (2024–2026)', 'Modelo propuesto', 'Referente Adobe / Zalando'],
          rows: [
            ['Evaluación GRAD', 'Banda baja 6 %, sin Support Check-In, PIP ligados a OKR.', 'Cuota 0 %, OKR 100 % separados de bonos/PIP y Check-in previo.', 'Adobe abolió stack ranking: -30 % rotación y 80.000 h gerenciales ahorradas/año.'],
            ['Jornada y RTO', '60 h/sem en IA, control por badges y ultimátums 50 millas.', '40 h (tope 48 h), protocolo STAR, Core Hours y < 5 % mensajes nocturnos.', 'ROWE/STAR redujo rotación hasta 45 % sin caída productiva.'],
            ['Mandos medios', 'Recortes acumulados de 10 % y 35 % sin soporte.', '24 h formación certificada, 15 OKR Coaches y 0 h nuevas de reunión.', 'Zalando creó red interna de expertos OKR para absorber fricción.'],
            ['Bienestar', 'Cobertura clínica reactiva y recortes de amenidades.', 'Prevención ISO 45003, COPSOQ III trimestral y Blue Dot intacta.', 'Guardrails de salud integrados en el ciclo trimestral.'],
            ['Metas OKR', '~6,2 objetivos/equipo definidos top-down.', 'Máximo 3 OKR/equipo con 40–60 % co-creado y Alignment Week.', 'Zalando validó piloto de 3 trimestres + Alignment Week antes de escalar.'],
          ],
        },
      },
    ],
    sources: [
      'Casos Adobe (Check-in), Zalando (Brand Solutions / Alignment Week) y estudios ROWE/STAR.',
    ],
  },

  'presupuesto-roi': {
    id: 'presupuesto-roi',
    chapter: 'ejecucion',
    kicker: 'Viabilidad Financiera · USD 5M OpEx / USD 0 CapEx',
    title: 'Con 33 retenciones el plan se paga solo',
    subtitle: 'Eficiencia financiera extrema frente al ciclo de CapEx de USD 195–205 mil millones en IA.',
    accent: 'green',
    image: BROCHURE_IMAGES.globalScaling,
    imageAlt: 'Campus global iluminado simbolizando retorno sostenible',
    keyStats: [
      { value: 'USD 500', label: 'Costo anual por colaborador (0,16 % salario)' },
      { value: '33 / 17', label: 'Punto de equilibrio (Conservador / Estándar)' },
      { value: '11,19×', label: 'Relación B/C estándar (5,59× conservador)' },
    ],
    sections: [
      {
        heading: 'Desglose del presupuesto anual (OpEx = USD 5.000.000)',
        table: {
          headers: ['Rubro', 'Alcance', 'USD', '%'],
          rows: [
            ['1. OKR Coaches certificados', '15 sénior (USD 130k/año) Q1–Q3 + OKR Masters Q4', '1.950.000', '39 %'],
            ['2. Formación líderes y evaluadores', '24 h para 1.000 líderes a USD 1.200 c/u', '1.200.000', '24 %'],
            ['3. Parametrización y analítica TML', 'Scheduled Send, Quiet Hours, alertas y tablero ISO', '450.000', '9 %'],
            ['4. Rediseño GRAD y comunicación', 'Guías, datos salariales, 4 Alignment Weeks y Lyra', '400.000', '8 %'],
            ['5. Instrumento COPSOQ III y auditoría', '4 cortes independientes + auditoría ISO externa', '350.000', '7 %'],
            ['6. Asesoría legal y mesas laborales', 'EE. UU., UE, UK y consulta ISO 45003 sec. 5', '250.000', '5 %'],
            ['7. Reserva de contingencia', 'Provisión bajo aprobación conjunta', '400.000', '8 %'],
          ],
        },
      },
      {
        heading: 'Sensibilidad ROI a 12 meses (Cohorte 10.000; 3.000 críticos)',
        table: {
          headers: ['Escenario (costo reemplazo 0,5× = USD 155.413)', 'Retenidos', 'Beneficio neto', 'ROI'],
          rows: [
            ['Punto de equilibrio (-0,33 pp)', '33', 'USD 128.629', '2,6 %'],
            ['Escenario conservador (-1,0 pp)', '100', 'USD 10,54 M', '210,8 %'],
            ['Meta en 3.000 críticos (13,8 % → 7,8 %)', '180', 'USD 22,97 M', '459,5 %'],
            ['Meta en 3.000 críticos (costo 1,0× estándar)', '180', 'USD 50,95 M', '1.019,0 %'],
            ['Meta plena sobre toda la cohorte (-5,8 pp)', '580', 'USD 85,14 M', '1.702,8 %'],
          ],
        },
      },
      {
        heading: 'Ahorros no capitalizados (margen extra de seguridad)',
        bullets: [
          'Indemnizaciones VEP evitadas: 14 semanas + 1 semana/año en EE. UU., hasta 12 meses de salario en Suiza.',
          'Reducción ≥ 20 % en incapacidades médicas por estrés laboral.',
          'Recuperación de horas directivas (referente Adobe: 80.000 horas gerenciales ahorradas por año).',
        ],
      },
    ],
    sources: [
      'Declaración Proxy Alphabet Inc. 2026 (mediana salarial USD 310.826); Secciones 2.2, 4.2 y 6.2.',
    ],
  },

  'riesgos-propuesta': {
    id: 'riesgos-propuesta',
    chapter: 'ejecucion',
    kicker: 'Viabilidad Organizacional · Propuesta Llave en Mano',
    title: 'Gestión de riesgos culturales y garantías contractuales',
    subtitle: 'El mayor riesgo no es técnico: es cultural. Por eso el contrato incluye pagos por hitos y puerta Go/No-Go.',
    accent: 'yellow',
    image: BROCHURE_IMAGES.globalScaling,
    imageAlt: 'Arquitectura institucional transparente con controles de gobernanza',
    sections: [
      {
        heading: 'Matriz de riesgos críticos y mitigación',
        table: {
          headers: ['Riesgo', 'Prob. / Imp.', 'Mitigación técnica'],
          rows: [
            ['Resistencia a eliminar cuotas en GRAD', 'Alta / Alto', 'Capacitar al 100 % de evaluadores en feedback cualitativo antes de retirar la banda del 6 % (caso Adobe: +50 % salidas involuntarias oportunas sin cuotas).'],
            ['Mensajería informal (shadow messaging)', 'Media / Alto', 'Combinar desconexión en Workspace con tope de 3 OKR y alertas de backlog < 60 % alineado.'],
            ['Baja adopción en mandos sobrecargados', 'Media / Alto', 'Piloto de 3 trimestres con 15 OKR Coaches y rituales dentro de reuniones existentes (0 h adicionales).'],
            ['Fricción con divisiones de IA (DeepMind)', 'Alta / Medio', 'Validar primero en Core, K&I y Producto probando resguardo ≥ 0,95 antes de escalar a IA en Q4.'],
            ['Percepción de vigilancia en telemetría', 'Baja / Alto', 'Procesamiento anónimo y agregado (n ≥ 10), validado por Legal y mesas sindicales, prohibido en GRAD.'],
          ],
        },
      },
      {
        heading: 'Cinco garantías contractuales de implementación',
        bullets: [
          'Cláusula Go/No-Go en Q2: si los hitos habilitantes no alcanzan ≥ 80 %, Google puede ajustar o suspender Q3–Q4 sin penalización.',
          'Garantía de entrega (Guardrail SLA): mantenimiento ≥ 0,95 en OKR comprometidos con recalibración sin costo ante desvíos.',
          'Cero inflación burocrática: 0 horas semanales netas adicionales en reuniones administrativas.',
          'Privacidad HIPAA/GDPR y blindaje total de Blue Dot (0 indicadores obligatorios).',
          'Autonomía postproyecto: red interna de OKR Masters certificada en Q4 para operar desde el año 2 sin consultoría externa.',
        ],
      },
    ],
    sources: [
      'Secciones 4.3, 6.1 y 6.2 del Proyecto Final Google LLC (2026).',
    ],
  },

  'auditoria-tml-gantt': {
    id: 'auditoria-tml-gantt',
    chapter: 'ejecucion',
    kicker: 'Verificación · ISO 30414:2025, HIPAA y GDPR',
    title: 'Medir sin vigilar: auditoría, privacidad y Gantt',
    subtitle: 'Trazabilidad objetiva de los 12 meses con cortafuegos clínico y agregación estadística estricta.',
    accent: 'green',
    image: BROCHURE_IMAGES.architectureCppIso,
    imageAlt: 'Arquitectura auditable de privacidad y niveles TML en C++',
    sections: [
      {
        heading: 'Niveles TML (ISO 30414:2025)',
        bullets: [
          'Top (Alta dirección): escalamiento temprano de riesgos en OKR Comprometidos y reportabilidad auditable ESG / ESRS S1.',
          'Mid (Mandos medios): segmento prioritario de estabilización tras recortes del 10 % y 35 %, midiendo sobrecarga de rol.',
          'Low (Nivel operativo): frontera real vida-trabajo de 40 horas, autonomía bottom-up (40–60 %) y justicia evaluativa.',
        ],
      },
      {
        heading: 'Cortafuegos de privacidad en C++ (k-Anonimato n ≥ 10)',
        cppSnippet: {
          filename: 'iso30414_privacy_gate.hpp',
          caption: 'Implementación conceptual en C++ del bloqueo de reidentificación (HIPAA/GDPR) y veto a métricas en Blue Dot.',
          code: `struct TelemetryBucket {
  std::string tml_tier; // "TOP" | "MID" | "LOW"
  int respondent_count;
  double after_hours_ratio;
  bool is_blue_dot_network;
};

std::optional<double> publishAggregatedMetric(const TelemetryBucket& b) {
  constexpr int kMinAnonymityGroup = 10;
  if (b.is_blue_dot_network) return std::nullopt; // Blue Dot: 0 KPIs por diseño
  if (b.respondent_count < kMinAnonymityGroup) return std::nullopt; // GDPR/HIPAA
  return b.after_hours_ratio; // Uso preventivo exclusivo; prohibido en GRAD
}`,
        },
      },
      {
        heading: 'Fuentes de verificación por indicador',
        table: {
          headers: ['Indicador', 'Fuente primaria', 'Periodicidad', 'Salvaguarda'],
          rows: [
            ['KR 1.1 Rotación crítica', 'HRIS + reporte ISO 30414:2025 TML', 'Mensual / Trimestral', 'Agregación mínima n ≥ 10 (GDPR).'],
            ['KR 1.2 Jornada y mensajes', 'Metadatos pasivos Google Workspace', 'Mensual / Trimestral', 'Anónimo por equipo; excluye P0/P1.'],
            ['KR 2.1 Índice burnout', 'Módulo COPSOQ III en Googlegeist', 'M1, M5, M8, M10', 'Anonimato doble ciego por tercero.'],
            ['KR 2.2 Uso clínico', 'Certificados Lyra Health y gPPO', 'Semestral (M6, M12)', 'Cortafuegos HIPAA: cero acceso a historiales.'],
            ['KR 3.1 Reforma GRAD', 'Distribución estadística calibraciones', 'Semestral y anual', 'Sin exposición nominativa externa.'],
          ],
        },
      },
    ],
    sources: [
      'ISO 30414:2025 (2.ª ed., agosto 2025); ISO 45003:2021; HIPAA & GDPR; Capítulo 8.',
    ],
  },
};

export const QUICK_INDEX_LIST = Object.values(DEEP_DIVE_TOPICS);
