import type { ActionPlanItem } from '../utils/projectMetrics';
import heroCampusCpp from '../assets/images/hero_google_campus_cpp_1796849120070.jpg';
import burnoutDev from '../assets/images/diagnostico_burnout_dev_1796849120561.jpg';
import teamBalance from '../assets/images/bienestar_equilibrio_equipo_1796849121245.jpg';
import architectureCppIso from '../assets/images/arquitectura_plan_espanol_1797003223662.jpg';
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
  investment: 'USD 5.000.000 de presupuesto operativo · Sin compra de equipos nuevos',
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
    summary: 'Visión general del proyecto, contexto financiero de Alphabet y acceso directo a los capítulos.',
    accent: 'blue',
    kpiValue: '12 meses',
    kpiLabel: 'Horizonte de estabilización',
  },
  {
    id: 'diagnostico',
    navLabel: 'Diagnóstico',
    number: '01',
    title: 'Diagnóstico del Desgaste',
    summary: 'Crisis de confianza, sobrecarga de 60 h, fatiga mental, compresión de mandos medios y 4 marcos restrictivos.',
    accent: 'red',
    kpiValue: '57 %',
    kpiLabel: 'Reporta agotamiento (Ipsos 2026)',
  },
  {
    id: 'estrategia',
    navLabel: 'Estrategia',
    number: '02',
    title: 'Objetivos, Metas y Acciones',
    summary: 'Meta SMART (objetivo medible), arquitectura de 3 capas, 3 objetivos clave (OKR) con resguardos, 12 acciones y referentes.',
    accent: 'yellow',
    kpiValue: '3 metas',
    kpiLabel: 'Máximo activo por equipo',
  },
  {
    id: 'ejecucion',
    navLabel: 'Ejecución',
    number: '03',
    title: 'Finanzas, Cronograma y Control',
    summary: 'Presupuesto de USD 5 M sin compra de equipos, simulador de retorno (11,19×), cronograma anual y auditoría de privacidad.',
    accent: 'green',
    kpiValue: '11,19×',
    kpiLabel: 'Relación beneficio/costo',
  },
];

export const ACTION_PLAN_ITEMS: ActionPlanItem[] = [
  {
    id: 'a1',
    okr: 'OKR 1',
    title: 'Desconexión híbrida y medición pasiva',
    mechanism: 'Envío programado por defecto y horario silencioso en Google Workspace (herramientas de trabajo), excluyendo guardias de emergencia P0/P1 con datos anónimos.',
    owner: 'Ingeniería de Google Workspace (herramientas de trabajo) · Analítica de Personas · Legal',
    window: 'T1',
    deliverable: 'Política técnica activa y tablero mensual anonimizado.',
  },
  {
    id: 'a2',
    okr: 'OKR 1',
    title: 'Protocolo STAR (transformación del trabajo) y topes fisiológicos',
    mechanism: 'Acuerdos de horas núcleo por entregables (sin penalización por registro de carné), jornada de 40 h (tope 48 h) y revisión por pares tras 8 h continuas.',
    owner: 'Gestión de Personas · Líderes de unidad',
    window: 'T1–T2',
    deliverable: 'Acuerdos documentados en ≥ 80 % de equipos piloto.',
  },
  {
    id: 'a3',
    okr: 'OKR 1',
    title: 'Depuración de objetivos y tareas pendientes',
    mechanism: 'Tope estricto de 3 objetivos (OKR) por equipo (40–60 % propuestos por el equipo) con alertas automáticas si la alineación cae bajo 60 %.',
    owner: 'Asesores en objetivos · Gerentes de programa',
    window: 'T1–T4',
    deliverable: 'Registro trimestral de cartera depurada y actas de capacidad.',
  },
  {
    id: 'a4',
    okr: 'OKR 1',
    title: 'Tablero de rotación crítica por niveles TML (ISO 30414:2025)',
    mechanism: 'Monitoreo mensual y auditoría trimestral de rotación separada por niveles TML (alta dirección, mandos medios y nivel operativo).',
    owner: 'Analítica de Personas',
    window: 'T1–T4',
    deliverable: 'Reporte trimestral auditable de rotación por niveles.',
  },
  {
    id: 'a5',
    okr: 'OKR 2',
    title: 'Medición psicosocial continua con COPSOQ III (cuestionario de Copenhague)',
    mechanism: 'Módulo validado integrado en Googlegeist (encuesta interna de Google) y pulsos trimestrales anónimos con doble ciego.',
    owner: 'Analítica de Personas · Salud Ocupacional',
    window: 'T1–T4',
    deliverable: '4 cortes trimestrales de prevalencia de desgaste por nivel organizacional.',
  },
  {
    id: 'a6',
    okr: 'OKR 2',
    title: 'Formación de 24 h a mandos medios',
    mechanism: '3 módulos en liderazgo facilitador, prevención ISO 45003 y rituales ligeros dentro de reuniones existentes (0 h nuevas).',
    owner: 'Formación y Desarrollo · Asesores en objetivos',
    window: 'T1–T2',
    deliverable: 'Certificación del 100 % de los 1.000 mandos medios piloto.',
  },
  {
    id: 'a7',
    okr: 'OKR 2',
    title: 'Asesores expertos y red interna de facilitadores',
    mechanism: '15 asesores expertos en los trimestres 1 a 3 con acompañamiento práctico para transferir el método a facilitadores internos en el trimestre 4.',
    owner: 'Gestión de Personas · Consultoría de objetivos',
    window: 'T1–T4',
    deliverable: 'Integración efectiva ≥ 70 % y red interna autónoma.',
  },
  {
    id: 'a8',
    okr: 'OKR 2',
    title: 'Activación preventiva de Lyra Health (salud mental) y gPPO (plan médico)',
    mechanism: 'Acceso temprano y confidencial a 25 sesiones en Lyra Health (salud mental) y terapia del plan gPPO (plan médico de Google); la red voluntaria Blue Dot (apoyo entre pares) queda intacta sin indicadores obligatorios.',
    owner: 'Beneficios Globales · Salud Ocupacional',
    window: 'T1–T4',
    deliverable: 'Uso clínico agregado del 15–25 % y reducción del 20 % en incapacidades por estrés.',
  },
  {
    id: 'a9',
    okr: 'OKR 3',
    title: 'Reforma normativa de GRAD (evaluación de desempeño de Google) con cuota 0 %',
    mechanism: 'Eliminación del piso forzado del 6 %, separación total entre objetivos y bonos o planes de mejora disciplinarios, y retiro de sanciones por registro de carné.',
    owner: 'Compensación y Beneficios · Gestión de Personas',
    window: 'T1',
    deliverable: 'Directiva revisada de calibración de desempeño publicada.',
  },
  {
    id: 'a10',
    okr: 'OKR 3',
    title: 'Conversaciones formativas de seguimiento y certificación de evaluadores',
    mechanism: 'Conversaciones trimestrales obligatorias antes de cualquier plan de mejora disciplinario y formación al 100 % de evaluadores.',
    owner: 'Gestión de Personas · Formación y Desarrollo',
    window: 'T1–T2',
    deliverable: 'Protocolo de seguimiento operativo y 100 % de evaluadores certificados.',
  },
  {
    id: 'a11',
    okr: 'OKR 3',
    title: 'Semana de Alineación y objetivos compartidos entre equipos',
    mechanism: 'Semana trimestral de alineación para acordar dependencias críticas y dar reconocimiento colectivo entre áreas.',
    owner: 'Dirección de Producto · Gerentes de programa',
    window: 'T1–T4',
    deliverable: 'Matriz de dependencias y +20 % de entregas interdisciplinarias a tiempo.',
  },
  {
    id: 'a12',
    okr: 'OKR 3',
    title: 'Mesas de consulta participativa (ISO 45003)',
    mechanism: 'Espacios formales de diálogo con representantes laborales bajo la ley Employment Rights Act 2025 (derechos laborales del Reino Unido) y la NLRA (ley laboral de EE. UU.).',
    owner: 'Relaciones Laborales · Legal',
    window: 'T1–T4',
    deliverable: 'Actas trimestrales de consulta y validación de controles.',
  },
];

export const BUDGET_BREAKDOWN = [
  { label: '15 asesores expertos en metas de equipo', amount: 1_950_000, pct: 39, color: '#1A73E8' },
  { label: 'Formación de mandos medios y evaluadores', amount: 1_200_000, pct: 24, color: '#EA4335' },
  { label: 'Configuración de herramientas y tablero por niveles', amount: 450_000, pct: 9, color: '#34A853' },
  { label: 'Rediseño de evaluaciones, alineación y comunicación', amount: 400_000, pct: 8, color: '#FBBC05' },
  { label: 'Reserva de contingencia (8 %)', amount: 400_000, pct: 8, color: '#5F6368' },
  { label: 'Encuesta de bienestar (COPSOQ III) y auditoría ISO', amount: 350_000, pct: 7, color: '#4285F4' },
  { label: 'Asesoría legal internacional y mesas laborales', amount: 250_000, pct: 5, color: '#1E8E3E' },
];

export interface QuarterMilestone {
  id: 'T1' | 'T2' | 'T3' | 'T4';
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
    id: 'T1',
    months: 'Meses 1–3',
    phaseName: 'Cimentación y Piloto 1',
    budgetPct: 35,
    budgetUsd: 1_750_000,
    accent: 'blue',
    summary: 'Validación legal, configuración de Google Workspace (herramientas de trabajo), reforma de GRAD (sistema de evaluación) al 0 % y primer ciclo con 15 asesores expertos.',
    gateTitle: 'Control T1 · Infraestructura y línea base',
    gateCriteria: 'Medición anónima activa en Google Workspace (herramientas de trabajo), reforma de evaluaciones publicada, validación HIPAA (privacidad médica) y GDPR (protección de datos), y línea base cerrada.',
    highlights: [
      'Mes 1: Validación legal internacional, envío programado y horario silencioso (excluyendo guardias P0/P1) y primera mesa participativa.',
      'Mes 2: 15 asesores en objetivos activos, primera cohorte de líderes (50 %), primera Semana de Alineación y acuerdos del protocolo STAR (transformación del trabajo).',
      'Mes 3: Primer corte de alertas por tareas sin alinear (< 60 %), revisión pública no punitiva y reporte por niveles TML (alta dirección, mandos medios y operativo).',
    ],
  },
  {
    id: 'T2',
    months: 'Meses 4–6',
    phaseName: 'Consolidación y decisión intermedia',
    budgetPct: 25,
    budgetUsd: 1_250_000,
    accent: 'red',
    summary: '100 % de mandos medios certificados, puesta en marcha de conversaciones formativas previas a cualquier plan disciplinario y segunda Semana de Alineación.',
    gateTitle: 'Control T2 · Puerta de decisión contractual (continuar o pausar)',
    gateCriteria: '100 % de los 1.000 líderes certificados, ≥ 80 % de equipos con acuerdos STAR (transformación del trabajo) y entregas comprometidas ≥ 0,95.',
    highlights: [
      'Mes 4: Segunda Semana de Alineación con objetivos compartidos entre áreas, segunda cohorte certificada (100 %) y protocolo de seguimiento formativo.',
      'Mes 5: Segundo pulso con COPSOQ III (cuestionario psicosocial), auditoría de jornada de 40 h (0 h nuevas de reunión) y segunda mesa laboral.',
      'Mes 6: Primer reporte semestral agregado de Lyra Health (salud mental) y gPPO (plan médico), más informe de decisión intermedia.',
    ],
  },
  {
    id: 'T3',
    months: 'Meses 7–9',
    phaseName: 'Maduración y transferencia práctica',
    budgetPct: 20,
    budgetUsd: 1_000_000,
    accent: 'yellow',
    summary: 'Tercer ciclo piloto, certificación paralela de facilitadores internos y auditoría de dependencias críticas.',
    gateTitle: 'Control T3 · Validación piloto de 9 meses',
    gateCriteria: 'Tasa de integración efectiva ≥ 70 %, ausencia estadística de cuotas encubiertas en GRAD (sistema de evaluación) y red interna de facilitadores habilitada.',
    highlights: [
      'Mes 7: Tercera Semana de Alineación, formación en práctica de facilitadores internos y auditoría de dependencias entre equipos.',
      'Mes 8: Tercer pulso psicosocial, auditoría de revisión tras 8 h continuas y control estadístico de evaluaciones.',
      'Mes 9: Balance integral del piloto de tres trimestres y verificación de tendencia en la rotación por niveles.',
    ],
  },
  {
    id: 'T4',
    months: 'Meses 10–12',
    phaseName: 'Autonomía y escalamiento global',
    budgetPct: 20,
    budgetUsd: 1_000_000,
    accent: 'green',
    summary: 'Operación autónoma con facilitadores internos, auditoría externa ISO 45003/30414 y manual de escalamiento global.',
    gateTitle: 'Control T4 · Cierre auditable y escala global',
    gateCriteria: 'Metas SMART (específicas, medibles, alcanzables, relevantes y con plazo) y métricas de resguardo verificadas, auditoría externa ISO aprobada y autorización para más de 200.000 empleados.',
    highlights: [
      'Mes 10: Cuarta Semana de Alineación liderada por facilitadores internos y encuesta anual Googlegeist (clima laboral) con módulo COPSOQ III (riesgo psicosocial).',
      'Mes 11: Auditoría externa ISO 45003:2021 e ISO 30414:2025, segundo certificado clínico agregado y cero indicadores obligatorios sobre Blue Dot (apoyo entre pares).',
      'Mes 12: Informe final de continuidad contractual, retorno financiero verificado y paquete de escalamiento a todo Alphabet.',
    ],
  },
];

export const MONTH12_COMPARISON = [
  { metric: 'Rotación voluntaria (roles críticos)', today: '13,8 %', target: '< 8,0 %', delta: '-5,8 pp (meta óptima 7,8 %)', progress: 82 },
  { metric: 'Prevalencia de agotamiento laboral (CIE-11)', today: '58,0 %', target: '≤ 33,0 %', delta: '-25 pp (reducción ≥ 25 % relativa)', progress: 78 },
  { metric: 'Jornada efectiva semanal', today: '60 h', target: '40 h (máx. 48 h)', delta: 'Retorno a zona fisiológica saludable', progress: 90 },
  { metric: 'Mensajería fuera de horario', today: '28,0 %', target: '< 5,0 %', delta: 'Fin de la disponibilidad permanente', progress: 88 },
  { metric: 'Cuota forzada baja en GRAD (evaluación)', today: '6,0 %', target: '0,0 %', delta: 'Condición habilitante del plan', progress: 100 },
  { metric: 'Percepción de justicia evaluativa', today: '48,0 %', target: '≥ 75,0 %', delta: '+27 pp en Googlegeist (encuesta interna)', progress: 76 },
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
    imageAlt: 'Ingeniero de sistemas exhausto trabajando de noche frente a la pantalla',
    keyStats: [
      { value: 'USD 127.577 M', label: 'Ingresos 3.er trimestre 2026 (+25 % interanual)' },
      { value: '204.757', label: 'Empleados directos en la compañía' },
      { value: 'USD 195–205 mil M', label: 'Inversión proyectada en infraestructura de IA' },
    ],
    sections: [
      {
        heading: 'Paradoja financiera frente al desgaste operativo',
        paragraphs: [
          'La problemática documentada en Google LLC durante 2025–2026 no responde a falta de dinero —con mediana salarial anual de USD 310.826 y margen operativo del 31,8 %—, sino a una fractura del contrato psicológico.',
          'Al acelerar inversiones históricas en inteligencia artificial, la dirección endureció mandatos de presencialidad (ultimátums de 50 millas y control por registro de carné), promovió jornadas de 60 horas semanales y recortó los niveles de mando medio.',
        ],
      },
      {
        heading: 'Tres frentes sintomáticos y triangulación',
        table: {
          headers: ['Dimensión', 'Evidencia en Google', 'Respaldo científico / mercado'],
          rows: [
            ['Sobrecarga y presentismo', 'Memorando de 60 h/semana y presencialidad diaria en IA (feb. 2025).', 'Pencavel (2015); Deloitte (2025): 80 % afectado por carga pesada.'],
            ['Compresión de mandos medios', 'Recorte del 35 % en gerentes de equipos pequeños tras recorte previo del 10 %.', 'WebMD (salud laboral): agotamiento 3 veces mayor; Gallup (consultora global): compromiso gerencial en 22 %.'],
            ['Incertidumbre e IA', 'Más de 70.000 ofertas de salida voluntaria incentivada; 35 % del código generado con IA.', 'Deloitte (2025): 26 % mayor desgaste; Gallup: 23 % teme pérdida laboral.'],
            ['Conflicto colectivo', '4.500 firmas en Googlers for Job Security (empleados por la estabilidad laboral); acuerdo sindical en Reino Unido y Google DeepMind (división de IA).', 'Eagle Hill/Ipsos (2026): 57 % con agotamiento laboral; Glassdoor (portal laboral): +41 % menciones de fatiga.'],
          ],
        },
      },
      {
        heading: 'Consecuencia: fuga por selección adversa',
        paragraphs: [
          'Cuando coexisten cuotas forzadas en GRAD (sistema de evaluación de Google, triplicadas del 2 % al 6 %) y programas masivos de salida voluntaria, quienes abandonan primero no son los perfiles de menor desempeño, sino los especialistas técnicos con mayor demanda en inteligencia artificial y nube, erosionando la memoria técnica.',
        ],
      },
    ],
    sources: [
      'Alphabet Inc. (2025–2026), Declaración de Accionistas (Proxy) 2026 y reporte del 3.er trimestre 2026.',
      'Eagle Hill / Ipsos (2026); Deloitte (2025); AWU-CWA (sindicato de Alphabet) y Prospect UK (sindicato en Reino Unido).',
    ],
  },

  'evidencia-biologica': {
    id: 'evidencia-biologica',
    chapter: 'diagnostico',
    kicker: 'Evidencia científica · Horas, salud y fatiga mental',
    title: 'Límites fisiológicos y ceguera a la fatiga',
    subtitle: 'Por qué las jornadas de 55–60 horas destruyen la precisión técnica y disparan el riesgo cardiovascular.',
    accent: 'red',
    image: BROCHURE_IMAGES.burnoutDev,
    imageAlt: 'Evidencia científica de fatiga mental en entornos de ingeniería',
    keyStats: [
      { value: '+35 %', label: 'Riesgo de accidente cerebrovascular trabajando ≥ 55 h/sem' },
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
          'CDC / NIOSH (centros de salud y seguridad ocupacional de EE. UU., 2023): pérdidas patronales anuales de USD 218.000 millones asociadas a la fatiga laboral.',
        ],
      },
      {
        heading: 'La trampa de la ceguera a la fatiga',
        table: {
          headers: ['Umbral medido', 'Efecto mental comprobado', 'Estudio'],
          rows: [
            ['17 h continuas de vigilia', 'Deterioro psicomotor equivalente a 0,05 % de alcohol en sangre (0,10 % a las 24 h).', 'Dawson y Reid, Nature (revista científica, 1997)'],
            ['6 h de sueño por 14 días', 'Déficit de atención acumulado igual a 1–2 noches en blanco sin percibirlo.', 'Van Dongen et al., SLEEP (revista científica, 2003)'],
            ['> 2 h de reuniones virtuales', 'Estrés cerebral acumulado sin pausa de recuperación.', 'Microsoft Human Factors Lab (laboratorio de factores humanos de Microsoft, 2021)'],
          ],
        },
      },
      {
        heading: 'Límites operativos aplicados en el plan',
        bullets: [
          'Jornada estándar de 40 horas semanales con foco en entregables verificables.',
          'Tope excepcional de 48 horas semanales solo en contingencias aprobadas.',
          'Descanso diario obligatorio mínimo de 11 horas continuas entre jornadas.',
          'Revisión obligatoria por pares y escalamiento preventivo al superar 8 horas continuas de trabajo crítico.',
        ],
      },
    ],
    sources: [
      'Pencavel, J. (2015), The Economic Journal (revista de economía); Pega et al. (2021), OMS/OIT.',
      'Dawson & Reid (1997), Nature; Van Dongen et al. (2003), SLEEP; Microsoft Human Factors Lab (2021).',
    ],
  },

  'mandos-medios': {
    id: 'mandos-medios',
    chapter: 'diagnostico',
    kicker: 'Diagnóstico · Mandos medios (ISO 30414:2025)',
    title: 'Los mandos medios cargan con el desgaste en cascada',
    subtitle: 'Comprimir la gerencia intermedia multiplicó el agotamiento operativo en toda la organización.',
    accent: 'red',
    image: BROCHURE_IMAGES.teamBalance,
    imageAlt: 'Líderes intermedios y equipos de ingeniería colaborando de forma sostenible',
    keyStats: [
      { value: '-35 %', label: 'Recorte en gerentes de equipos pequeños' },
      { value: '3×', label: 'Tasa de agotamiento frente al resto (WebMD)' },
      { value: '22 %', label: 'Compromiso gerencial global (Gallup)' },
    ],
    sections: [
      {
        heading: 'El cuello de botella estructural',
        paragraphs: [
          'Tras una reducción del 10 % en cargos directivos y gerenciales en 2024 y un recorte adicional del 35 % en gerentes de equipos pequeños en 2025, la cantidad de personas a cargo creció abruptamente.',
          'Al perder capacidad de acompañamiento técnico y traducción estratégica (Butler, Zimmermann y Bird, 2024), el agotamiento se propaga en cascada hacia los colaboradores operativos.',
        ],
      },
      {
        heading: 'Cómo los estabiliza el plan',
        bullets: [
          'Seguimiento diferenciado de mandos medios en los tableros TML (alta dirección, mandos medios y nivel operativo) bajo ISO 30414:2025 para vigilar la sobrecarga.',
          'Programa certificado de 24 horas para 1.000 mandos medios como «líderes conectores» (Wowerath, 2026).',
          'Acompañamiento de 15 asesores expertos en objetivos durante 3 trimestres para absorber la fricción del cambio con 0 horas adicionales de reunión.',
        ],
      },
    ],
    sources: [
      'WebMD Workplace Health (informe de salud laboral); Gallup State of the Global Workplace (informe laboral global); Wowerath (2026).',
    ],
  },

  'marco-restricciones': {
    id: 'marco-restricciones',
    chapter: 'diagnostico',
    kicker: 'Gobernanza · 4 Fronteras obligatorias',
    title: 'Cuatro marcos delimitan el plan de mejora',
    subtitle: 'Restricciones biológicas, organizacionales, de seguridad ocupacional y regulatorias internacionales.',
    accent: 'yellow',
    image: BROCHURE_IMAGES.architectureCppIso,
    imageAlt: 'Diagrama en español de las tres capas del plan: Prevención ISO 45003, Enfoque Google re:Work y Medición Segura ISO 30414 hacia la meta del Mes 12',
    sections: [
      {
        heading: 'Matriz de restricciones técnicas no negociables',
        table: {
          headers: ['Marco', 'Referentes normativos', 'Regla vinculante en el plan'],
          rows: [
            ['1. Biológico', 'Pencavel (2015), OMS/OIT (2021), Dawson & Reid (1997), Van Dongen (2003), Microsoft (2021).', 'Estándar 40 h/semana, tope excepcional 48 h, descanso mínimo 11 h y pausas entre reuniones.'],
            ['2. Organizacional', 'Google re:Work (guía de prácticas de trabajo), Google OKR Playbook (manual de objetivos) y red voluntaria Blue Dot (apoyo entre pares).', 'Máximo 3 objetivos por equipo, 40–60 % co-creados, separación total de bonos/GRAD y 0 indicadores obligatorios sobre Blue Dot.'],
            ['3. Seguridad ISO', 'ISO 45001:2018 (8.1.2) e ISO 45003:2021 (6.1.2.1 y sec. 5).', 'Jerarquía de controles en el origen («arreglar el trabajo, no al trabajador») con consulta laboral.'],
            ['4. Legal global', 'OIT, Directiva UE 2003/88/CE, Leyes 2101/2191 (Colombia), HIPAA (privacidad médica de EE. UU.), GDPR (protección de datos de Europa), NLRA (ley laboral EE. UU.) y Employment Rights Act 2025 (Reino Unido).', 'Desconexión legal, anonimato estricto (n ≥ 10), cero acceso a diagnósticos médicos y mesas sindicales.'],
          ],
        },
      },
    ],
    sources: [
      'ISO 45001:2018; ISO 45003:2021; Directiva Europea 2003/88/CE; HIPAA (privacidad médica) y GDPR (protección de datos).',
    ],
  },

  'smart-arquitectura': {
    id: 'smart-arquitectura',
    chapter: 'estrategia',
    kicker: 'Estrategia · Formulación SMART (metas verificables) y 3 Capas',
    title: 'Objetivo General SMART (específico, medible, alcanzable, relevante y con plazo)',
    subtitle: 'Por qué los objetivos aislados no bastan y cómo se ensamblan ISO 45003, Google re:Work (prácticas de trabajo) e ISO 30414:2025.',
    accent: 'blue',
    image: BROCHURE_IMAGES.architectureCppIso,
    imageAlt: 'Arquitectura metodológica en tres capas sobre fondo claro',
    keyStats: [
      { value: '< 8,0 %', label: 'Rotación voluntaria crítica (desde 13,8 %)' },
      { value: '-25 %', label: 'Índice de agotamiento laboral CIE-11 en 12 meses' },
      { value: '2,36×', label: 'Más integración con asesores expertos (69,4 % frente a 29,3 %)' },
    ],
    sections: [
      {
        heading: 'Objetivo General bajo el método S.M.A.R.T. (metas claras y verificables)',
        table: {
          headers: ['Letra y significado', 'Qué propone el plan en palabras sencillas'],
          rows: [
            [
              'S · Específico (¿Qué exactamente vamos a cambiar?)',
              'Resuelve tres problemas concretos dentro de Google LLC: el exceso de trabajo sin desconexión después de la jornada, el cansancio acumulado de los jefes de equipo intermedios (mandos medios) y las cuotas obligatorias que fuerzan a calificar mal a un porcentaje fijo de empleados en GRAD (el sistema interno de evaluación de desempeño de Google).',
            ],
            [
              'M · Medible (¿Cómo sabremos si funcionó?)',
              'Se comprueba con dos metas claras: lograr que menos de 8 de cada 100 especialistas clave renuncien voluntariamente al año (hoy salen casi 14 de cada 100) y reducir al menos en una cuarta parte (25 %) el agotamiento laboral severo, revisando los avances por separado en directivos, jefes intermedios y personal operativo.',
            ],
            [
              'A · Alcanzable (¿De verdad se puede lograr?)',
              'Sí, porque no requiere comprar tecnología nueva: aprovecha herramientas que la empresa ya paga —Google Workspace (correo, chat y calendario de trabajo), Lyra Health (servicio externo de atención psicológica), gPPO (plan médico de la empresa) y Googlegeist (encuesta anual de clima laboral)— y sigue ejemplos ya probados como Adobe (empresa tecnológica que bajó 30 % las renuncias al quitar las cuotas de calificación) y el modelo ROWE (forma de trabajar enfocada en resultados y no en horas de oficina, que redujo las renuncias hasta 45 %).',
            ],
            [
              'R · Relevante (¿Por qué importa tanto ahora?)',
              'Evita que los ingenieros y expertos más valiosos se vayan a la competencia —llevándose el conocimiento técnico acumulado de la empresa— justo cuando Google compite con mayor fuerza en inteligencia artificial y servicios en la nube.',
            ],
            [
              'T · Con plazo definido (¿En cuánto tiempo se hace?)',
              'Dura exactamente 12 meses: durante los primeros 9 meses (3 trimestres) se aplica y ajusta en un grupo piloto de 10.000 personas, y en los últimos 3 meses se entrega el manejo a un equipo interno propio para extenderlo a toda la compañía.',
            ],
          ],
        },
      },
      {
        heading: 'Tres capas metodológicas complementarias',
        bullets: [
          'Capa 1 — Normativa preventiva (ISO 45001/45003): elimina factores de estrés organizativo antes de depender de paliativos.',
          'Capa 2 — Operativa de foco (Google re:Work —prácticas de trabajo— + protocolo STAR —transformación del trabajo— + ISO 10018:2020): ciclos trimestrales, ≤ 3 objetivos/equipo, 40–60 % co-creados y horas núcleo sin control por carné.',
          'Capa 3 — Medición auditable (ISO 30414:2025): 11 áreas y 69 métricas como signos vitales por nivel TML (alta dirección, mandos medios y operativo), mientras los objetivos actúan como plan de tratamiento.',
        ],
      },
      {
        heading: 'Advertencia empírica clave',
        paragraphs: [
          'El estudio longitudinal de la Universidad de Helsinki (2024–2025) demostró que implantar objetivos sin rediseñar la carga laboral no reduce la sobrecarga; además, Kuvaas y Ding (2026) hallaron que atar metas rígidas al pago individual dispara la ansiedad (b = 0,28) y reduce la motivación interna (b = -0,26).',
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
    kicker: 'OKR 1 (Objetivo y Resultados Clave 1) · Comprometido (Puntaje 1,0)',
    title: 'Continuidad contractual y carga sostenible',
    subtitle: 'Estabilizar la permanencia en roles críticos y erradicar la disponibilidad permanente sin degradar entregas.',
    accent: 'blue',
    image: BROCHURE_IMAGES.heroCampusCpp,
    imageAlt: 'Equipo de ingeniería colaborando en un espacio luminoso y equilibrado',
    keyStats: [
      { value: '< 8,0 %', label: 'Resultado clave 1.1 · Rotación crítica (base 13,8 %)' },
      { value: '40 h / < 5 %', label: 'Resultado clave 1.2 · Jornada y mensajes fuera de horario' },
      { value: '≤ 3 metas', label: 'Resultado clave 1.3 · Cartera activa + horas núcleo ≥ 80 %' },
    ],
    sections: [
      {
        heading: 'Desglose de Resultados Clave',
        bullets: [
          'Resultado clave 1.1 (Retención por niveles): Reducir la rotación voluntaria no deseada en roles críticos bajo 8,0 % anual (óptimo 7,8 %), auditado por niveles TML (alta dirección, mandos medios y operativo).',
          'Resultado clave 1.2 (Carga y medición pasiva): Jornada promedio de 40 h (tope 48 h, 11 h de descanso) y mensajería fuera de horario de 28 % a < 5 % mediante envío programado y horario silencioso (excluyendo guardias de emergencia P0/P1).',
          'Resultado clave 1.3 (Foco bajo protocolo STAR —transformación del trabajo—): Máximo 3 objetivos por equipo (40–60 % propuestos por el equipo), alerta si las tareas alineadas caen bajo 60 %, acuerdos de horas núcleo en ≥ 80 % de equipos y -30 pp en expectativa de respuesta nocturna.',
        ],
      },
      {
        heading: 'Métrica de resguardo',
        paragraphs: [
          'Cumplimiento ≥ 0,95 (95 %) en objetivos comprometidos de entrega técnica y banda 0,6–0,7 en objetivos aspiracionales de innovación. Si un objetivo comprometido cae bajo 1,0 se activa escalamiento obligatorio y análisis técnico no punitivo.',
        ],
      },
      {
        heading: 'Cómo opera la desconexión digital en Google Workspace (herramientas de trabajo)',
        bullets: [
          'Mensajes rutinarios fuera de horario: se envían de forma programada para entregarse automáticamente al inicio de la siguiente jornada laboral del destinatario.',
          'Incidentes críticos de infraestructura (guardias de emergencia P0 y P1): mantienen entrega inmediata para no afectar la continuidad del servicio.',
          'Horario silencioso de descanso: bloquea notificaciones no urgentes sin necesidad de comprar programas externos.',
        ],
      },
    ],
    sources: [
      'Protocolo STAR (Kelly et al., 2014; Moen et al., 2016); Belkin, Becker & Conroy (2020); Eurofound (agencia europea de condiciones laborales, 2023).',
    ],
  },

  'okr-2': {
    id: 'okr-2',
    chapter: 'estrategia',
    kicker: 'OKR 2 (Objetivo y Resultados Clave 2) · Comprometido (Puntaje 1,0)',
    title: 'Prevenir el agotamiento laboral y apoyar a los líderes',
    subtitle: 'Atacar las causas organizativas del desgaste, acompañar a mandos medios y activar cobertura clínica.',
    accent: 'red',
    image: BROCHURE_IMAGES.teamBalance,
    imageAlt: 'Equipo de ingeniería y líder intermedio en reunión ligera y colaborativa',
    keyStats: [
      { value: '-25 %', label: 'Resultado clave 2.1 · Agotamiento CIE-11 (de 58 % a ≤ 33 %)' },
      { value: '-20 %', label: 'Resultado clave 2.2 · Incapacidades por estrés' },
      { value: '100 %', label: 'Resultado clave 2.3 · Mandos medios capacitados (24 h)' },
    ],
    sections: [
      {
        heading: 'Desglose de Resultados Clave',
        bullets: [
          'Resultado clave 2.1 (Prevalencia por niveles): Disminuir al menos 25 % el índice de agotamiento laboral en 12 meses medido con cortes anónimos del cuestionario COPSOQ III (riesgo psicosocial) dentro de Googlegeist (encuesta interna), vigilando especialmente a los mandos medios.',
          'Resultado clave 2.2 (Prevención clínica confidencial): Reducir ≥ 20 % las incapacidades por estrés elevando el uso preventivo y confidencial de Lyra Health (salud mental, 25 sesiones gratis) y gPPO (plan médico corporativo) al 15 %–25 % de la plantilla.',
          'Resultado clave 2.3 (Habilitación gerencial): Piloto de 3 trimestres con 15 asesores expertos en objetivos (integración efectiva ≥ 70 %) y capacitación al 100 % de mandos medios en liderazgo facilitador e ISO 45003.',
        ],
      },
      {
        heading: 'Métrica de resguardo',
        paragraphs: [
          'Incremento neto de exactamente 0 horas semanales de reuniones administrativas adicionales (evitando sobrecarga burocrática) y 0 cuotas o indicadores obligatorios sobre la red voluntaria de escucha entre compañeros Blue Dot (apoyo entre pares).',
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
    kicker: 'OKR 3 (Objetivo y Resultados Clave 3) · Aspiracional (Puntaje 0,7 a 1,0)',
    title: 'Equidad en la evaluación y colaboración',
    subtitle: 'Restablecer la confianza procedimental en GRAD (sistema de evaluación) y pasar de la competencia interna a la cooperación.',
    accent: 'yellow',
    image: BROCHURE_IMAGES.gradEquity,
    imageAlt: 'Dos ingenieras en conversación constructiva de desarrollo',
    keyStats: [
      { value: '0 %', label: 'Resultado clave 3.1 · Cuota forzada en GRAD (hoy 6 %)' },
      { value: '≥ 75 %', label: 'Resultado clave 3.2 · Justicia evaluativa (base 48 %)' },
      { value: '+20 %', label: 'Resultado clave 3.3 · Entregas interdisciplinarias a tiempo' },
    ],
    sections: [
      {
        heading: 'Desglose de Resultados Clave',
        bullets: [
          'Resultado clave 3.1 (Condición habilitante binaria 1,0): Suprimir al 0,0 % la banda baja forzada en GRAD (sistema de evaluación de Google), separar 100 % los puntajes de objetivos frente a bonos o planes disciplinarios y retirar sanciones por registro de carné en equipos bajo el protocolo STAR (transformación del trabajo).',
          'Resultado clave 3.2 (Justicia procedimental): Elevar la percepción de justicia en Googlegeist (encuesta interna) a ≥ 75 % (desde 48 % general y 56 % en equidad salarial) y restaurar conversaciones formativas trimestrales antes de cualquier plan disciplinario.',
          'Resultado clave 3.3 (Alineación horizontal): Institucionalizar la Semana de Alineación al inicio de cada trimestre con objetivos compartidos entre equipos para elevar +20 % las entregas oportunas entre áreas.',
        ],
      },
      {
        heading: 'Métrica de resguardo',
        paragraphs: [
          '100 % de los evaluadores certificados en retroalimentación cualitativa basada en evidencias y datos salariales de mercado (precedente Adobe: elimina cuotas sin perder rigor técnico).',
        ],
      },
    ],
    sources: [
      'Alsheyadi, Albalushi & Ong Ee-Lyn (2026); Rompho (2024); Casos Adobe Check-in (seguimiento continuo) y Zalando (Semana de Alineación).',
    ],
  },

  'comparativa-referentes': {
    id: 'comparativa-referentes',
    chapter: 'estrategia',
    kicker: 'Comparativa con referentes · Modelo actual frente al propuesto',
    title: 'De cuotas punitivas a resultados sostenibles',
    subtitle: 'Contraste integral con los casos empíricos validados de Adobe y Zalando.',
    accent: 'green',
    image: BROCHURE_IMAGES.gradEquity,
    imageAlt: 'Colaboración horizontal y evaluación justa basada en evidencia',
    sections: [
      {
        heading: 'Matriz comparativa completa',
        table: {
          headers: ['Dimensión', 'Hoy en Google (2024–2026)', 'Modelo propuesto', 'Referente Adobe / Zalando'],
          rows: [
            ['Evaluación GRAD (desempeño)', 'Banda baja 6 %, sin conversaciones de apoyo previas y planes disciplinarios ligados a metas.', 'Cuota 0 %, objetivos 100 % separados de bonos/sanciones y seguimiento formativo previo.', 'Adobe abolió la clasificación forzada: -30 % rotación y 80.000 h gerenciales ahorradas al año.'],
            ['Jornada y regreso a oficina', '60 h/semana en IA, control por carné y ultimátums de 50 millas.', '40 h (tope 48 h), protocolo STAR (transformación del trabajo), horas núcleo y < 5 % mensajes nocturnos.', 'ROWE (trabajo por resultados) y STAR redujeron la rotación hasta 45 % sin caída productiva.'],
            ['Mandos medios', 'Recortes acumulados de 10 % y 35 % sin soporte.', '24 h de formación certificada, 15 asesores expertos y 0 h nuevas de reunión.', 'Zalando creó una red interna de facilitadores de objetivos para absorber la fricción.'],
            ['Bienestar', 'Cobertura clínica reactiva y recortes de beneficios.', 'Prevención ISO 45003, cuestionario COPSOQ III trimestral y Blue Dot (apoyo entre pares) intacta.', 'Resguardos de salud integrados en el ciclo trimestral.'],
            ['Metas de equipo', '~6,2 objetivos/equipo impuestos desde la dirección.', 'Máximo 3 objetivos/equipo con 40–60 % co-creados y Semana de Alineación.', 'Zalando validó piloto de 3 trimestres más Semana de Alineación antes de escalar.'],
          ],
        },
      },
    ],
    sources: [
      'Casos Adobe Check-in (seguimiento continuo), Zalando (equipos de producto) y estudios ROWE/STAR.',
    ],
  },

  'presupuesto-roi': {
    id: 'presupuesto-roi',
    chapter: 'ejecucion',
    kicker: 'Viabilidad Financiera · USD 5 M de presupuesto operativo · Sin compra de equipos',
    title: 'Con 33 retenciones el plan se paga solo',
    subtitle: 'Eficiencia financiera extrema frente al ciclo de inversión de USD 195–205 mil millones en infraestructura de IA.',
    accent: 'green',
    image: BROCHURE_IMAGES.globalScaling,
    imageAlt: 'Campus global iluminado simbolizando retorno sostenible',
    keyStats: [
      { value: 'USD 500', label: 'Costo anual por colaborador (0,16 % del salario)' },
      { value: '33 / 17', label: 'Punto de equilibrio (Conservador / Estándar)' },
      { value: '11,19×', label: 'Relación beneficio/costo estándar (5,59× conservador)' },
    ],
    sections: [
      {
        heading: 'Desglose del presupuesto operativo anual (USD 5.000.000)',
        table: {
          headers: ['Rubro', 'Alcance', 'USD', '%'],
          rows: [
            ['1. 15 asesores expertos en metas de equipo', '15 expertos (USD 130 mil/año) en trimestres 1–3 y formación de facilitadores en trimestre 4', '1.950.000', '39 %'],
            ['2. Formación de líderes y evaluadores', '24 h para 1.000 líderes a USD 1.200 cada uno', '1.200.000', '24 %'],
            ['3. Configuración de herramientas y tablero', 'Envío programado, horario silencioso, alertas y tablero por niveles ISO', '450.000', '9 %'],
            ['4. Rediseño de evaluaciones y comunicación', 'Guías, datos salariales, 4 Semanas de Alineación y difusión de Lyra Health (salud mental)', '400.000', '8 %'],
            ['5. Encuesta COPSOQ III y auditoría ISO', '4 cortes independientes más auditoría externa ISO', '350.000', '7 %'],
            ['6. Asesoría legal y mesas laborales', 'EE. UU., Unión Europea, Reino Unido y consulta ISO 45003', '250.000', '5 %'],
            ['7. Reserva de contingencia', 'Provisión bajo aprobación conjunta', '400.000', '8 %'],
          ],
        },
      },
      {
        heading: 'Sensibilidad del retorno de la inversión a 12 meses (10.000 personas; 3.000 críticas)',
        table: {
          headers: ['Escenario (costo reemplazo 0,5× = USD 155.413)', 'Retenidos', 'Beneficio neto', 'Retorno'],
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
        heading: 'Ahorros no contabilizados (margen extra de seguridad)',
        bullets: [
          'Indemnizaciones de salida voluntaria evitadas: 14 semanas más 1 semana por año en EE. UU., y hasta 12 meses de salario en Suiza.',
          'Reducción ≥ 20 % en incapacidades médicas por estrés laboral.',
          'Recuperación de horas directivas (referente Adobe: 80.000 horas gerenciales ahorradas por año).',
        ],
      },
    ],
    sources: [
      'Declaración de Accionistas (Proxy) Alphabet Inc. 2026 (mediana salarial USD 310.826); Secciones 2.2, 4.2 y 6.2.',
    ],
  },

  'riesgos-propuesta': {
    id: 'riesgos-propuesta',
    chapter: 'ejecucion',
    kicker: 'Viabilidad Organizacional · Propuesta Llave en Mano',
    title: 'Gestión de riesgos culturales y garantías contractuales',
    subtitle: 'El mayor riesgo no es técnico: es cultural. Por eso el contrato incluye pagos por hitos y decisión de continuidad en el mes 6.',
    accent: 'yellow',
    image: BROCHURE_IMAGES.globalScaling,
    imageAlt: 'Arquitectura institucional transparente con controles de gobernanza',
    sections: [
      {
        heading: 'Matriz de riesgos críticos y mitigación',
        table: {
          headers: ['Riesgo', 'Prob. / Imp.', 'Mitigación técnica'],
          rows: [
            ['Resistencia a eliminar cuotas en GRAD (evaluación)', 'Alta / Alto', 'Capacitar al 100 % de evaluadores en retroalimentación cualitativa antes de retirar la banda del 6 % (caso Adobe: +50 % salidas involuntarias oportunas sin cuotas).'],
            ['Mensajería informal fuera de horario', 'Media / Alto', 'Combinar desconexión en Google Workspace (herramientas de trabajo) con tope de 3 objetivos y alertas si las tareas alineadas caen bajo 60 %.'],
            ['Baja adopción en mandos sobrecargados', 'Media / Alto', 'Piloto de 3 trimestres con 15 asesores expertos y rituales dentro de reuniones existentes (0 h adicionales).'],
            ['Fricción con divisiones de IA (Google DeepMind)', 'Alta / Medio', 'Validar primero en Core (ingeniería central), K&I (conocimiento e información) y Producto probando resguardo ≥ 0,95 antes de escalar a IA en el cuarto trimestre.'],
            ['Percepción de vigilancia en la medición', 'Baja / Alto', 'Procesamiento anónimo y agregado (n ≥ 10), validado por Legal y mesas sindicales, prohibido en evaluaciones GRAD.'],
          ],
        },
      },
      {
        heading: 'Cinco garantías contractuales de implementación',
        bullets: [
          'Cláusula de continuidad o pausa en el trimestre 2: si los hitos habilitantes no alcanzan ≥ 80 %, Google puede ajustar o suspender los trimestres 3 y 4 sin penalización.',
          'Garantía de entrega técnica: mantenimiento ≥ 0,95 en objetivos comprometidos con recalibración sin costo ante desvíos.',
          'Cero inflación burocrática: 0 horas semanales adicionales en reuniones administrativas.',
          'Privacidad bajo HIPAA (privacidad médica) y GDPR (protección de datos), más blindaje total de Blue Dot (red voluntaria entre pares, sin indicadores obligatorios).',
          'Autonomía posterior al proyecto: red interna de facilitadores certificada en el trimestre 4 para operar desde el año 2 sin consultoría externa.',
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
    kicker: 'Verificación · ISO 30414:2025, HIPAA (privacidad médica) y GDPR (datos)',
    title: 'Medir sin vigilar: auditoría, privacidad y cronograma',
    subtitle: 'Trazabilidad objetiva de los 12 meses con cortafuegos clínico y agregación estadística estricta.',
    accent: 'green',
    image: BROCHURE_IMAGES.architectureCppIso,
    imageAlt: 'Diagrama en español de las tres capas del plan incluyendo medición anónima ISO 30414 y cumplimiento legal',
    sections: [
      {
        heading: 'Niveles organizacionales TML (ISO 30414:2025)',
        bullets: [
          'Nivel Directivo (Top): escalamiento temprano de riesgos en objetivos comprometidos y reporte auditable bajo criterios ESG (ambientales, sociales y de gobernanza) y ESRS S1 (norma europea laboral).',
          'Mandos Medios (Mid): segmento prioritario de estabilización tras recortes del 10 % y 35 %, midiendo sobrecarga de rol.',
          'Nivel Operativo (Low): frontera real vida-trabajo de 40 horas, autonomía con 40–60 % de metas propuestas por el equipo y justicia evaluativa.',
        ],
      },
      {
        heading: 'Cortafuegos de privacidad y cumplimiento legal (HIPAA / GDPR)',
        bullets: [
          'Agregación mínima obligatoria (n ≥ 10): ningún indicador se muestra para grupos menores a 10 personas, impidiendo identificar individuos.',
          'Red voluntaria Blue Dot (apoyo entre pares) sin indicadores obligatorios: queda completamente excluida de métricas operativas o de desempeño.',
          'Uso preventivo exclusivo: los datos agregados de carga y bienestar nunca pueden conectarse con evaluaciones GRAD ni decisiones salariales.',
        ],
      },
      {
        heading: 'Fuentes de verificación por indicador',
        table: {
          headers: ['Indicador', 'Fuente primaria', 'Periodicidad', 'Salvaguarda'],
          rows: [
            ['Resultado clave 1.1 Rotación crítica', 'Sistema de talento humano + reporte ISO 30414:2025 por niveles', 'Mensual / Trimestral', 'Agregación mínima n ≥ 10 según GDPR (protección de datos).'],
            ['Resultado clave 1.2 Jornada y mensajes', 'Metadatos pasivos de Google Workspace (herramientas de trabajo)', 'Mensual / Trimestral', 'Anónimo por equipo; excluye guardias P0/P1.'],
            ['Resultado clave 2.1 Índice de agotamiento', 'Módulo COPSOQ III (riesgo psicosocial) en Googlegeist (encuesta interna)', 'Meses 1, 5, 8 y 10', 'Anonimato doble ciego por tercero.'],
            ['Resultado clave 2.2 Uso clínico', 'Certificados de Lyra Health (salud mental) y gPPO (plan médico)', 'Semestral (Meses 6 y 12)', 'Cortafuegos HIPAA (privacidad médica): cero acceso a historiales.'],
            ['Resultado clave 3.1 Reforma GRAD (evaluación)', 'Distribución estadística de calibraciones', 'Semestral y anual', 'Sin exposición de nombres individuales.'],
          ],
        },
      },
    ],
    sources: [
      'ISO 30414:2025 (2.ª ed., agosto 2025); ISO 45003:2021; HIPAA (privacidad médica) y GDPR (protección de datos); Capítulo 8.',
    ],
  },
};

export const QUICK_INDEX_LIST = Object.values(DEEP_DIVE_TOPICS);
