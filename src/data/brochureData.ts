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
    summary: 'Resumen del proyecto, situación de la empresa y acceso rápido a cada capítulo.',
    accent: 'blue',
    kpiValue: '12 meses',
    kpiLabel: 'Duración total del plan',
  },
  {
    id: 'diagnostico',
    navLabel: 'Diagnóstico',
    number: '01',
    title: 'Qué está pasando hoy',
    summary: 'Falta de confianza, semanas de 60 horas, cansancio mental, jefes sobrecargados y las 4 reglas que nos guían.',
    accent: 'red',
    kpiValue: '57 %',
    kpiLabel: 'Siente agotamiento (Ipsos 2026)',
  },
  {
    id: 'estrategia',
    navLabel: 'Estrategia',
    number: '02',
    title: 'Objetivos, Metas y Acciones',
    summary: 'Meta clara (S.M.A.R.T.), plan en 3 capas, 3 objetivos explicados fácil, 12 acciones y ejemplos reales.',
    accent: 'yellow',
    kpiValue: '3 metas',
    kpiLabel: 'Máximo activo por equipo',
  },
  {
    id: 'ejecucion',
    navLabel: 'Ejecución',
    number: '03',
    title: 'Presupuesto, Calendario y Control',
    summary: 'Presupuesto de USD 5 M sin comprar equipos, calculadora de ahorro (11,19×), calendario anual y privacidad.',
    accent: 'green',
    kpiValue: '11,19×',
    kpiLabel: 'Ahorro frente a lo invertido',
  },
];

export const ACTION_PLAN_ITEMS: ActionPlanItem[] = [
  {
    id: 'a1',
    okr: 'OKR 1',
    title: 'Respetar el horario de descanso en correo y chat',
    mechanism: 'Si alguien escribe un mensaje normal de noche o fin de semana, Google Workspace (el correo y chat de trabajo) lo guarda automáticamente y lo entrega al día siguiente en horario laboral. Solo pasan de inmediato las emergencias reales de los sistemas (guardias P0 y P1).',
    owner: 'Equipo técnico de Google Workspace (herramientas de trabajo), Analítica de Personas y área Legal.',
    window: 'Trimestre 1',
    deliverable: 'Regla automática encendida y reporte mensual sin nombres propios para verificar que se cumple.',
  },
  {
    id: 'a2',
    okr: 'OKR 1',
    title: 'Trabajar 40 horas enfocadas en resultados, no en marcar tarjeta',
    mechanism: 'Cada equipo acuerda sus horas principales de trabajo bajo el protocolo STAR (forma de trabajar enfocada en resultados), sin castigos por marcar carné en la puerta. La jornada normal vuelve a 40 horas semanales (máximo 48 solo en emergencias) y si alguien lleva 8 horas seguidas, otro compañero revisa su trabajo para evitar errores por cansancio.',
    owner: 'Gestión de Personas y líderes de cada área.',
    window: 'Trimestres 1 y 2',
    deliverable: 'Acuerdos firmados en al menos 8 de cada 10 equipos del piloto.',
  },
  {
    id: 'a3',
    okr: 'OKR 1',
    title: 'Elegir máximo 3 metas importantes por equipo',
    mechanism: 'Ningún equipo puede tener más de 3 metas principales al mismo tiempo, y cerca de la mitad (40 % a 60 %) las proponen las mismas personas que hacen el trabajo. Si más del 40 % de las tareas diarias no aportan a esas metas, salta una alerta para quitar trabajo innecesario.',
    owner: 'Asesores en metas y gerentes de programa.',
    window: 'Todo el año (Trimestres 1 a 4)',
    deliverable: 'Lista limpia de metas cada trimestre y registro de la carga real de cada equipo.',
  },
  {
    id: 'a4',
    okr: 'OKR 1',
    title: 'Contar cuántas personas clave se van, separadas por nivel',
    mechanism: 'Se lleva un tablero claro mes a mes para ver cuántas personas renuncian por separado entre directivos, jefes intermedios y personal operativo, siguiendo la norma internacional ISO 30414 (estándar de reportes de talento).',
    owner: 'Equipo de Analítica de Personas.',
    window: 'Todo el año (Trimestres 1 a 4)',
    deliverable: 'Reporte trimestral transparente y verificable para saber si estamos reteniendo al talento.',
  },
  {
    id: 'a5',
    okr: 'OKR 2',
    title: 'Preguntar de forma anónima cómo se siente el equipo',
    mechanism: 'Se agregan preguntas validadas del cuestionario COPSOQ III (encuesta científica sobre bienestar laboral) dentro de Googlegeist (la encuesta anual de Google), más encuestas cortas cada 3 meses totalmente anónimas para detectar el cansancio a tiempo.',
    owner: 'Analítica de Personas y Salud Ocupacional.',
    window: 'Todo el año (Trimestres 1 a 4)',
    deliverable: '4 mediciones al año que muestran en qué grupos baja o sube el agotamiento.',
  },
  {
    id: 'a6',
    okr: 'OKR 2',
    title: 'Enseñar a los 1.000 jefes intermedios a cuidar a sus equipos',
    mechanism: 'Un curso práctico de 24 horas en 3 partes para que los jefes sepan repartir mejor las tareas, prevenir el estrés según la norma ISO 45003 (guía de salud mental en el trabajo) y conversar mejor dentro de las reuniones que ya existen, sin crear juntas nuevas.',
    owner: 'Formación y Desarrollo junto con los asesores en metas.',
    window: 'Trimestres 1 y 2',
    deliverable: 'Todos los 1.000 jefes intermedios del piloto (100 %) formados y certificados.',
  },
  {
    id: 'a7',
    okr: 'OKR 2',
    title: 'Acompañar con 15 asesores expertos y formar guías internos',
    mechanism: 'Durante los primeros 9 meses, 15 asesores expertos ayudan día a día a los equipos a organizar sus metas; en los últimos 3 meses entrenan a personas de la propia empresa para que el sistema siga funcionando solo sin pagar consultores externos.',
    owner: 'Gestión de Personas y equipo de asesores en metas.',
    window: 'Todo el año (Trimestres 1 a 4)',
    deliverable: 'Al menos 7 de cada 10 equipos adoptando bien el método y una red interna autónoma.',
  },
  {
    id: 'a8',
    okr: 'OKR 2',
    title: 'Facilitar el uso temprano de psicólogos y ayuda confidencial',
    mechanism: 'Se promueve el uso temprano y secreto de las 25 sesiones psicológicas gratuitas en Lyra Health (servicio externo de salud mental) y terapias del plan médico gPPO antes de que aparezca el agotamiento grave. La red voluntaria de escucha entre compañeros Blue Dot se mantiene libre, sin metas ni presiones.',
    owner: 'Beneficios Globales y Salud Ocupacional.',
    window: 'Todo el año (Trimestres 1 a 4)',
    deliverable: 'Que entre 15 % y 25 % de la plantilla use apoyo preventivo y bajen 20 % las incapacidades por estrés.',
  },
  {
    id: 'a9',
    okr: 'OKR 3',
    title: 'Quitar la regla obligatoria de reprobar al 6 % del equipo',
    mechanism: 'Se elimina por completo (baja de 6 % a 0 %) la cuota forzada de calificaciones bajas en GRAD (sistema de evaluación de Google), se separa el cumplimiento de metas del bono o de castigos, y se quitan las sanciones por no registrar carné en la oficina.',
    owner: 'Compensación y Beneficios junto con Gestión de Personas.',
    window: 'Trimestre 1',
    deliverable: 'Nueva regla oficial de evaluación justa publicada para toda la compañía.',
  },
  {
    id: 'a10',
    okr: 'OKR 3',
    title: 'Hablar a tiempo para ayudar a mejorar antes de sancionar',
    mechanism: 'Antes de abrir un plan disciplinario contra alguien, el jefe debe tener conversaciones trimestrales claras de acompañamiento para ayudarle a mejorar, y todos los evaluadores reciben entrenamiento para calificar con hechos y sin sesgos.',
    owner: 'Gestión de Personas y Formación y Desarrollo.',
    window: 'Trimestres 1 y 2',
    deliverable: 'Guía de conversaciones de apoyo en marcha y 100 % de evaluadores entrenados.',
  },
  {
    id: 'a11',
    okr: 'OKR 3',
    title: 'Hacer una semana de coordinación entre todos los equipos',
    mechanism: 'Al inicio de cada trimestre los equipos dedican una Semana de Alineación para ponerse de acuerdo en qué necesitan unos de otros, fijar metas compartidas y reconocer el trabajo en equipo entre distintas áreas.',
    owner: 'Dirección de Producto y gerentes de programa.',
    window: 'Todo el año (Trimestres 1 a 4)',
    deliverable: 'Mapa claro de ayudas entre equipos y 20 % más entregas a tiempo entre áreas.',
  },
  {
    id: 'a12',
    okr: 'OKR 3',
    title: 'Escuchar a los trabajadores en mesas abiertas de diálogo',
    mechanism: 'Se crean reuniones periódicas formales con representantes de los trabajadores para revisar cómo va el plan y corregir lo que falle, cumpliendo las leyes laborales internacionales como la Employment Rights Act 2025 (ley laboral del Reino Unido) y la NLRA (ley laboral de EE. UU.).',
    owner: 'Relaciones Laborales y área Legal.',
    window: 'Todo el año (Trimestres 1 a 4)',
    deliverable: 'Actas trimestrales con los acuerdos alcanzados y ajustes aprobados en conjunto.',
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
    months: 'Meses 1 a 3 (Trimestre 1)',
    phaseName: 'Preparación y primer ensayo',
    budgetPct: 35,
    budgetUsd: 1_750_000,
    accent: 'blue',
    summary: 'Revisión legal, encendido del descanso nocturno en Google Workspace (correo y chat), fin de la cuota de mala nota en GRAD (evaluación) y primer trimestre con 15 asesores de apoyo.',
    gateTitle: 'Revisión del Trimestre 1 · Bases listas',
    gateCriteria: 'Medición anónima encendida en Google Workspace (correo y chat), nueva regla justa de evaluaciones publicada, privacidad médica (HIPAA) y de datos (GDPR) aprobada y punto de partida medido.',
    highlights: [
      'Mes 1: Revisión legal internacional, mensajes nocturnos programados para la mañana siguiente (excepto emergencias P0/P1) y primera mesa de diálogo con trabajadores.',
      'Mes 2: Entran en marcha los 15 asesores de metas, se capacita la primera mitad de los jefes (50 %), se hace la primera Semana de Alineación y los acuerdos de 40 horas (protocolo STAR).',
      'Mes 3: Primera alerta si un equipo tiene demasiado trabajo fuera de sus 3 metas, revisión abierta sin castigos y primer reporte por niveles (directivos, jefes y operativo).',
    ],
  },
  {
    id: 'T2',
    months: 'Meses 4 a 6 (Trimestre 2)',
    phaseName: 'Consolidación y decisión de mitad de año',
    budgetPct: 25,
    budgetUsd: 1_250_000,
    accent: 'red',
    summary: 'Todos los 1.000 jefes intermedios capacitados, inicio de charlas trimestrales de apoyo antes de cualquier sanción y segunda Semana de Alineación.',
    gateTitle: 'Revisión del Trimestre 2 · Decisión de seguir o ajustar',
    gateCriteria: 'Todos los 1.000 jefes certificados (100 %), al menos 8 de cada 10 equipos con acuerdos de 40 horas y entregas técnicas importantes al 95 % o más.',
    highlights: [
      'Mes 4: Segunda Semana de Alineación con metas compartidas entre áreas, segunda mitad de jefes capacitados (llegando al 100 %) y guía de charlas de acompañamiento.',
      'Mes 5: Segunda encuesta anónima de bienestar (COPSOQ III), verificación de que se respeta la semana de 40 horas sin sumar reuniones y segunda mesa de diálogo laboral.',
      'Mes 6: Primer informe semestral sin nombres sobre el uso de psicólogos en Lyra Health y el plan médico gPPO, más decisión de mitad de año.',
    ],
  },
  {
    id: 'T3',
    months: 'Meses 7 a 9 (Trimestre 3)',
    phaseName: 'Práctica firme y enseñanza al equipo interno',
    budgetPct: 20,
    budgetUsd: 1_000_000,
    accent: 'yellow',
    summary: 'Tercer ciclo del piloto, entrenamiento práctico de guías internos de Google y revisión de cómo se ayudan los equipos entre sí.',
    gateTitle: 'Revisión del Trimestre 3 · Piloto de 9 meses comprobado',
    gateCriteria: 'Al menos 7 de cada 10 equipos usando bien el método, comprobación estadística de que no hay cuotas ocultas en GRAD (evaluación) y guías internos listos.',
    highlights: [
      'Mes 7: Tercera Semana de Alineación, práctica real de los nuevos guías internos y mapa de bloqueos entre distintos equipos.',
      'Mes 8: Tercera encuesta anónima de bienestar, verificación de descansos después de 8 horas seguidas y control estadístico de calificaciones justas.',
      'Mes 9: Balance completo de los primeros 9 meses y revisión de cuántas renuncias bajaron en cada nivel.',
    ],
  },
  {
    id: 'T4',
    months: 'Meses 10 a 12 (Trimestre 4)',
    phaseName: 'Autonomía interna y expansión a toda la empresa',
    budgetPct: 20,
    budgetUsd: 1_000_000,
    accent: 'green',
    summary: 'El equipo propio de Google toma el control sin consultores externos, se hace la auditoría externa ISO y se prepara el manual para toda la compañía.',
    gateTitle: 'Revisión del Trimestre 4 · Cierre verificado y escala global',
    gateCriteria: 'Todas las metas S.M.A.R.T. y reglas de cuidado cumplidas, revisión externa ISO aprobada y luz verde para llevar el plan a más de 200.000 empleados.',
    highlights: [
      'Mes 10: Cuarta Semana de Alineación dirigida por guías internos y encuesta anual Googlegeist (clima laboral) con preguntas de bienestar (COPSOQ III).',
      'Mes 11: Revisión externa de normas ISO 45003 (salud mental) e ISO 30414 (reporte de talento), segundo informe clínico anónimo y confirmación de cero metas sobre Blue Dot (red voluntaria).',
      'Mes 12: Informe final de resultados, comprobación del ahorro financiero y entrega del paquete para escalar a todo Alphabet.',
    ],
  },
];

export const MONTH12_COMPARISON = [
  { metric: 'Renuncias voluntarias de expertos clave', today: '13,8 %', target: '< 8,0 %', delta: 'Baja 5,8 puntos porcentuales (meta ideal 7,8 %)', progress: 82 },
  { metric: 'Agotamiento laboral severo', today: '58,0 %', target: '≤ 33,0 %', delta: 'Baja al menos una cuarta parte (25 puntos menos)', progress: 78 },
  { metric: 'Horas trabajadas a la semana', today: '60 h', target: '40 h (máx. 48 h)', delta: 'Vuelve a una jornada saludable', progress: 90 },
  { metric: 'Mensajes de trabajo fuera de horario', today: '28,0 %', target: '< 5,0 %', delta: 'Se respeta el descanso al terminar el día', progress: 88 },
  { metric: 'Cuota obligatoria de mala nota en GRAD', today: '6,0 %', target: '0,0 %', delta: 'Regla clave para recuperar la confianza', progress: 100 },
  { metric: 'Personas que sienten evaluaciones justas', today: '48,0 %', target: '≥ 75,0 %', delta: 'Sube 27 puntos porcentuales en la encuesta interna', progress: 76 },
];

export const DEEP_DIVE_TOPICS: Record<string, DeepDiveTopic> = {
  'crisis-confianza': {
    id: 'crisis-confianza',
    chapter: 'diagnostico',
    kicker: 'Diagnóstico · Contexto de Alphabet 2025–2026',
    title: 'La crisis no es de dinero: es de confianza',
    subtitle: 'Cómo una compañía con ganancias históricas rompió el acuerdo de confianza con sus empleados.',
    accent: 'red',
    image: BROCHURE_IMAGES.burnoutDev,
    imageAlt: 'Ingeniero de sistemas exhausto trabajando de noche frente a la pantalla',
    keyStats: [
      { value: 'USD 127.577 M', label: 'Ingresos 3.er trimestre 2026 (+25 % frente al año previo)' },
      { value: '204.757', label: 'Empleados directos en la compañía' },
      { value: 'USD 195–205 mil M', label: 'Inversión planeada en infraestructura de IA' },
    ],
    sections: [
      {
        heading: 'Mucho dinero en caja, pero equipos muy cansados',
        paragraphs: [
          'El problema en Google LLC durante 2025–2026 no es falta de presupuesto —el salario medio anual es de USD 310.826 y la empresa tiene una rentabilidad del 31,8 %—, sino que se rompió la confianza entre la empresa y su gente.',
          'Al acelerar la carrera por la inteligencia artificial, se exigió volver a la oficina con controles estrictos de carné (incluso a quienes viven a menos de 50 millas), se promovieron semanas de 60 horas y se recortaron muchos jefes intermedios.',
        ],
      },
      {
        heading: 'Cuatro señales claras del problema y su respaldo',
        table: {
          headers: ['Problema', 'Lo que pasó en Google', 'Qué dicen estudios independientes'],
          rows: [
            ['Exceso de horas y control', 'Memorando de 60 h por semana y presencia diaria en equipos de IA (feb. 2025).', 'Pencavel (2015); Deloitte (2025): 8 de cada 10 sufren por carga pesada.'],
            ['Pocos jefes intermedios', 'Se recortó 35 % de los gerentes de equipos pequeños tras un recorte previo del 10 %.', 'WebMD (salud laboral): agotamiento 3 veces mayor; Gallup (encuestadora global): solo 22 % de jefes motivados.'],
            ['Miedo por despidos e IA', 'Más de 70.000 ofertas de salida voluntaria; 35 % del código ya se apoya en IA.', 'Deloitte (2025): 26 % más desgaste; Gallup: 23 % teme perder su empleo.'],
            ['Reclamos de trabajadores', '4.500 firmas pidiendo estabilidad (Googlers for Job Security); acuerdos sindicales en Reino Unido y Google DeepMind (área de IA).', 'Eagle Hill/Ipsos (2026): 57 % con agotamiento; Glassdoor (portal de empleos): +41 % menciones de fatiga.'],
          ],
        },
      },
      {
        heading: 'El resultado: se van primero los mejores especialistas',
        paragraphs: [
          'Cuando se obliga a calificar mal al 6 % del equipo en GRAD (sistema de evaluación de Google, el triple que el 2 % anterior) y al mismo tiempo se ofrecen salidas voluntarias, quienes renuncian primero son los expertos más buscados en inteligencia artificial y nube, llevándose consigo conocimientos clave de la empresa.',
        ],
      },
    ],
    sources: [
      'Alphabet Inc. (2025–2026), Informe a Accionistas 2026 y reporte del 3.er trimestre 2026.',
      'Eagle Hill / Ipsos (2026); Deloitte (2025); AWU-CWA (sindicato de Alphabet) y Prospect UK (sindicato en Reino Unido).',
    ],
  },

  'evidencia-biologica': {
    id: 'evidencia-biologica',
    chapter: 'diagnostico',
    kicker: 'Evidencia científica · Horas, salud y cansancio mental',
    title: 'Límites del cuerpo humano y cansancio invisible',
    subtitle: 'Por qué trabajar 55 a 60 horas por semana multiplica los errores y daña el corazón y el cerebro.',
    accent: 'red',
    image: BROCHURE_IMAGES.burnoutDev,
    imageAlt: 'Evidencia científica de fatiga mental en entornos de ingeniería',
    keyStats: [
      { value: '+35 %', label: 'Más riesgo de derrame cerebral (ACV) trabajando 55 h o más' },
      { value: '+17 %', label: 'Más riesgo de muerte por enfermedad grave del corazón' },
      { value: '0,05 %', label: 'Efecto parecido al alcohol tras 17 h seguidas sin dormir' },
    ],
    sections: [
      {
        heading: 'Por qué más horas NO producen mejor trabajo',
        bullets: [
          'Pencavel (Universidad de Stanford, 2015): después de 49 a 50 horas a la semana cada hora extra aporta casi nada, y tras 55 horas el rendimiento cae con fuerza.',
          'Organización Mundial de la Salud y Organización Internacional del Trabajo (2021): trabajar 55 horas o más sube 35 % el riesgo de derrame cerebral (ACV) y 17 % el de enfermedad grave del corazón frente a semanas de 35 a 40 horas.',
          'Estudio Whitehall II (2009): trabajar más de 55 horas desgasta la memoria, la claridad para razonar y la facilidad para expresarse.',
          'Centros de Salud y Seguridad de EE. UU. (CDC / NIOSH, 2023): el cansancio laboral cuesta USD 218.000 millones al año a las empresas por errores y ausencias.',
        ],
      },
      {
        heading: 'La trampa: cuando estamos muy cansados ni siquiera lo notamos',
        table: {
          headers: ['Situación comprobada', 'Qué le pasa al cerebro', 'Estudio'],
          rows: [
            ['17 horas seguidas sin dormir', 'La lentitud al pensar y reaccionar se parece a tener 0,05 % de alcohol en la sangre (y 0,10 % tras 24 horas).', 'Dawson y Reid, Nature (revista científica, 1997)'],
            ['Dormir 6 horas durante 14 días', 'La falta de atención acumulada equivale a pasar 1 o 2 noches sin dormir, aunque la persona crea estar bien.', 'Van Dongen et al., SLEEP (revista científica, 2003)'],
            ['Más de 2 horas de videollamadas seguidas', 'El estrés en el cerebro se acumula porque no hay pausas para recuperarse.', 'Microsoft Human Factors Lab (laboratorio de factores humanos, 2021)'],
          ],
        },
      },
      {
        heading: 'Reglas claras de horario que aplica este plan',
        bullets: [
          'Semana normal de 40 horas enfocada en resultados claros.',
          'Tope máximo de 48 horas por semana solo en emergencias aprobadas.',
          'Descanso mínimo obligatorio de 11 horas seguidas entre un día de trabajo y el siguiente.',
          'Si alguien lleva 8 horas seguidas en una tarea delicada, otro compañero revisa su trabajo para evitar fallas por cansancio.',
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
    kicker: 'Diagnóstico · Jefes intermedios (norma ISO 30414)',
    title: 'Los jefes intermedios cargan con el cansancio de todos',
    subtitle: 'Quitar gerentes de equipos pequeños multiplicó el estrés y se terminó contagiando a toda la empresa.',
    accent: 'red',
    image: BROCHURE_IMAGES.teamBalance,
    imageAlt: 'Líderes intermedios y equipos de ingeniería colaborando de forma sostenible',
    keyStats: [
      { value: '-35 %', label: 'Recorte en jefes de equipos pequeños' },
      { value: '3×', label: 'Más agotamiento frente al resto (WebMD)' },
      { value: '22 %', label: 'Compromiso gerencial global (Gallup)' },
    ],
    sections: [
      {
        heading: 'Por qué se saturan los jefes intermedios',
        paragraphs: [
          'Después de recortar 10 % de los cargos de liderazgo en 2024 y otro 35 % de los jefes de equipos pequeños en 2025, cada gerente terminó a cargo de demasiadas personas al mismo tiempo.',
          'Cuando un jefe no tiene tiempo para guiar ni explicar prioridades a su grupo (Butler, Zimmermann y Bird, 2024), su propio cansancio pasa directo a los equipos que dependen de él.',
        ],
      },
      {
        heading: 'Cómo los ayuda este plan',
        bullets: [
          'Seguimiento separado de los jefes intermedios en el tablero de talento (norma ISO 30414) para detectar a tiempo si están sobrecargados.',
          'Curso práctico de 24 horas para los 1.000 jefes intermedios sobre cómo repartir trabajo y cuidar a sus equipos (Wowerath, 2026).',
          'Apoyo de 15 asesores expertos en metas durante 9 meses para aliviar el cambio sin crear ni una sola reunión extra.',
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
    kicker: 'Reglas del juego · 4 Límites obligatorios',
    title: 'Cuatro reglas que ningún plan puede romper',
    subtitle: 'Límites de salud humana, buena organización del trabajo, normas internacionales de seguridad y leyes laborales.',
    accent: 'yellow',
    image: BROCHURE_IMAGES.architectureCppIso,
    imageAlt: 'Diagrama en español de las tres capas del plan: Prevención ISO 45003, Enfoque Google re:Work y Medición Segura ISO 30414 hacia la meta del Mes 12',
    sections: [
      {
        heading: 'Cuatro reglas claras que protegen a las personas',
        table: {
          headers: ['Regla', 'En qué se basa', 'Cómo se aplica en el plan'],
          rows: [
            ['1. Salud humana', 'Estudios de Pencavel (2015), OMS/OIT (2021), Dawson y Reid (1997), Van Dongen (2003) y Microsoft (2021).', 'Semana normal de 40 horas, tope máximo de 48 h, mínimo 11 h de descanso diario y pausas entre reuniones.'],
            ['2. Forma de trabajar', 'Google re:Work (guía de prácticas de trabajo), manual de metas de Google y red voluntaria Blue Dot (escucha entre compañeros).', 'Máximo 3 metas por equipo, cerca de la mitad propuestas por el grupo, metas separadas del bono y cero presión sobre Blue Dot.'],
            ['3. Seguridad laboral ISO', 'Normas internacionales ISO 45001 e ISO 45003 sobre salud mental en el trabajo.', 'Regla central: «arreglar la forma de trabajar, no culpar al trabajador», siempre escuchando al equipo.'],
            ['4. Leyes laborales y privacidad', 'OIT, norma europea de horarios, Leyes 2101 y 2191 (Colombia), HIPAA (privacidad médica en EE. UU.), GDPR (protección de datos en Europa), NLRA (EE. UU.) y Employment Rights Act 2025 (Reino Unido).', 'Derecho a desconectarse, datos anónimos en grupos de al menos 10 personas, cero acceso a historias clínicas y mesas de diálogo.'],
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
        heading: 'Tres capas que trabajan juntas',
        bullets: [
          'Capa 1 — Prevenir el estrés (normas ISO 45001 y 45003): corrige el exceso de carga desde la raíz en vez de ofrecer solo soluciones temporales.',
          'Capa 2 — Trabajar con foco (prácticas Google re:Work y protocolo STAR): ciclos de 3 meses, máximo 3 metas por equipo, cerca de la mitad propuestas por el grupo y horarios acordados sin controlar carné.',
          'Capa 3 — Medir con seguridad (norma ISO 30414): lleva un tablero anónimo como signos vitales por nivel (directivos, jefes intermedios y operativo) para comprobar que el plan funciona.',
        ],
      },
      {
        heading: 'Por qué no basta con poner metas sin cambiar las horas',
        paragraphs: [
          'Un estudio de la Universidad de Helsinki (2024–2025) comprobó que fijar metas sin reducir el exceso de trabajo no quita el cansancio; además, una investigación de Kuvaas y Ding (2026) demostró que atar metas rígidas al pago individual aumenta mucho la ansiedad y apaga las ganas reales de trabajar bien.',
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
    kicker: 'Objetivo 1 (OKR 1 · Meta obligatoria del plan)',
    title: 'Trabajar 40 horas bien organizadas para que el talento se quede',
    subtitle: 'Que la gente no renuncie por agotamiento: menos metas repetidas, horarios sanos y descanso real sin bajar la calidad del trabajo.',
    accent: 'blue',
    image: BROCHURE_IMAGES.heroCampusCpp,
    imageAlt: 'Equipo de ingeniería colaborando en un espacio luminoso y equilibrado',
    keyStats: [
      { value: '< 8,0 %', label: 'Meta 1.1 · Menos de 8 renuncias por cada 100 expertos (hoy 13,8)' },
      { value: '40 h / < 5 %', label: 'Meta 1.2 · Semana de 40 horas y casi cero mensajes de noche' },
      { value: 'Máx. 3 metas', label: 'Meta 1.3 · Tope de objetivos por equipo y horario acordado' },
    ],
    sections: [
      {
        heading: 'Explicado de forma muy sencilla',
        paragraphs: [
          'Imagina que en la escuela te dejaran 10 tareas larguísimas cada noche y te escribieran mensajes a las 11 p. m. para preguntar si ya terminaste: acabarías agotado y querrías cambiarte de colegio. Este primer objetivo pone orden: trabajar 40 horas a la semana, elegir solo 3 metas importantes por equipo y respetar el descanso cuando termina el día para que todos rindan bien y quieran quedarse.',
        ],
      },
      {
        heading: '¿Qué resultados concretos busca lograr?',
        bullets: [
          'Resultado 1.1 (Que los expertos no se vayan): Bajar las renuncias voluntarias de personas clave de casi 14 de cada 100 al año a menos de 8 de cada 100, revisando por separado a directivos, jefes intermedios y personal operativo.',
          'Resultado 1.2 (Jornadas sanas y descanso real): Volver a semanas de 40 horas (máximo 48 solo en emergencias y mínimo 11 horas de descanso diario) y bajar los mensajes fuera de horario del 28 % a menos del 5 %.',
          'Resultado 1.3 (Pocas metas y claras): Máximo 3 objetivos por equipo (cerca de la mitad propuestos por el propio grupo), acuerdos de horario núcleo en al menos 8 de cada 10 equipos y mucho menos estrés por responder de noche.',
        ],
      },
      {
        heading: 'Regla de cuidado para no bajar el ritmo',
        paragraphs: [
          'Los equipos deben seguir cumpliendo al menos el 95 % de sus entregas importantes. Si algo se atrasa, no se castiga a nadie: se revisa qué está bloqueando el trabajo y se corrige a tiempo.',
        ],
      },
      {
        heading: '¿Cómo funciona la desconexión en Google Workspace (correo y chat de trabajo)?',
        bullets: [
          'Mensajes normales fuera de horario: se programan solos para llegar a la mañana siguiente cuando empieza el horario del compañero.',
          'Emergencias reales de los sistemas (guardias P0 y P1): sí llegan de inmediato para que ningún servicio importante falle.',
          'Horario silencioso: apaga notificaciones que no son urgentes sin tener que comprar programas nuevos.',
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
    kicker: 'Objetivo 2 (OKR 2 · Meta obligatoria del plan)',
    title: 'Cuidar la salud mental y dar apoyo real a los jefes de equipo',
    subtitle: 'Quitar lo que genera estrés desde la raíz, ayudar a los jefes sobrecargados y facilitar psicólogos gratuitos a tiempo.',
    accent: 'red',
    image: BROCHURE_IMAGES.teamBalance,
    imageAlt: 'Equipo de ingeniería y líder intermedio en reunión ligera y colaborativa',
    keyStats: [
      { value: '-25 %', label: 'Meta 2.1 · Bajar al menos una cuarta parte el agotamiento laboral' },
      { value: '-20 %', label: 'Meta 2.2 · Bajar las incapacidades médicas por estrés' },
      { value: '100 %', label: 'Meta 2.3 · Entrenar a todos los 1.000 jefes intermedios' },
    ],
    sections: [
      {
        heading: 'Explicado de forma muy sencilla',
        paragraphs: [
          'Es como cuando un solo entrenador de fútbol tiene que cuidar a 40 niños sin ayudantes: se agota primero él y luego todo el equipo juega mal. Este segundo objetivo le da entrenamiento y 15 asesores de apoyo a los jefes intermedios sin inventar reuniones nuevas, y facilita usar los psicólogos gratuitos que la empresa ya paga antes de que las personas se enfermen por estrés.',
        ],
      },
      {
        heading: '¿Qué resultados concretos busca lograr?',
        bullets: [
          'Resultado 2.1 (Menos agotamiento): Bajar al menos un 25 % el cansancio extremo en 12 meses (de 58 % a 33 % o menos), midiendo con encuestas anónimas dentro de Googlegeist (encuesta interna de Google) y vigilando especialmente a los jefes intermedios.',
          'Resultado 2.2 (Ayuda psicológica a tiempo): Reducir al menos 20 % las incapacidades por estrés logrando que entre 15 % y 25 % de los empleados aproveche de forma privada las 25 sesiones gratis de Lyra Health (psicólogos externos) y el plan médico gPPO.',
          'Resultado 2.3 (Apoyo práctico a jefes): 15 asesores expertos acompañan durante 9 meses a los equipos y los 1.000 jefes intermedios completan un curso de 24 horas sobre cómo liderar y cuidar la carga de su gente.',
        ],
      },
      {
        heading: 'Regla de cuidado para no agregar burocracia',
        paragraphs: [
          'No se puede sumar ni una sola hora extra de reuniones administrativas a la semana. Además, la red voluntaria de escucha entre compañeros Blue Dot queda completamente libre: nadie puede ponerle metas ni usarla para evaluar personas.',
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
    kicker: 'Objetivo 3 (OKR 3 · Meta de mejora cultural)',
    title: 'Calificaciones justas y trabajo en equipo sin miedo',
    subtitle: 'Quitar la regla que obliga a calificar mal a un porcentaje fijo y reemplazar la competencia interna por ayuda entre equipos.',
    accent: 'yellow',
    image: BROCHURE_IMAGES.gradEquity,
    imageAlt: 'Dos ingenieras en conversación constructiva de desarrollo',
    keyStats: [
      { value: '0 %', label: 'Meta 3.1 · Cero cuotas obligatorias de mala nota (hoy es 6 %)' },
      { value: '≥ 75 %', label: 'Meta 3.2 · Que 3 de cada 4 personas sientan evaluaciones justas' },
      { value: '+20 %', label: 'Meta 3.3 · Más entregas a tiempo entre distintos equipos' },
    ],
    sections: [
      {
        heading: 'Explicado de forma muy sencilla',
        paragraphs: [
          'Imagina un salón de clases donde, aunque todos estudien muy bien, el profesor estuviera obligado a reprobar siempre a 6 estudiantes: nadie querría ayudar a un compañero por miedo a quedar último. Este tercer objetivo quita esa cuota injusta (baja de 6 % a 0 %), cambia los regaños sorpresa por conversaciones trimestrales de apoyo y crea una semana para que todos los grupos coordinen su trabajo juntos.',
        ],
      },
      {
        heading: '¿Qué resultados concretos busca lograr?',
        bullets: [
          'Resultado 3.1 (Cero cuotas injustas): Bajar de 6 % a 0 % la cuota obligatoria de bajas calificaciones en GRAD (sistema de evaluación de Google), separar las metas del pago de bonos o sanciones, y quitar castigos por no marcar carné en la oficina.',
          'Resultado 3.2 (Confianza y conversaciones de apoyo): Subir la sensación de justicia en Googlegeist (encuesta interna) del 48 % actual al 75 % o más, asegurando conversaciones trimestrales de ayuda antes de cualquier medida disciplinaria.',
          'Resultado 3.3 (Mejor trabajo entre áreas): Hacer una Semana de Alineación al comienzo de cada trimestre con metas compartidas entre equipos para aumentar 20 % las entregas a tiempo entre distintas áreas.',
        ],
      },
      {
        heading: 'Regla de cuidado para mantener la calidad',
        paragraphs: [
          'Todos los jefes que evalúan (100 %) se capacitan para calificar con pruebas claras del trabajo real y datos justos de salario, igual que hizo Adobe (que eliminó las cuotas sin perder exigencia ni calidad).',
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
    kicker: 'Comparación con ejemplos reales · Hoy frente a lo que proponemos',
    title: 'De castigos obligatorios a resultados claros y justos',
    subtitle: 'Cómo se compara nuestro plan con los casos reales y exitosos de Adobe y Zalando.',
    accent: 'green',
    image: BROCHURE_IMAGES.gradEquity,
    imageAlt: 'Colaboración horizontal y evaluación justa basada en evidencia',
    sections: [
      {
        heading: 'Comparación punto por punto',
        table: {
          headers: ['Tema', 'Hoy en Google (2024–2026)', 'Lo que proponemos', 'Ejemplo real (Adobe / Zalando)'],
          rows: [
            ['Evaluación GRAD (desempeño)', 'Obligación de calificar mal al 6 % y sanciones ligadas a metas.', '0 % cuota obligatoria, metas separadas del bono y charlas de apoyo antes de sancionar.', 'Adobe eliminó las cuotas forzadas: bajó 30 % las renuncias y ahorró 80.000 horas a sus jefes al año.'],
            ['Horarios y oficina', '60 h semanales en IA, control por carné y exigencias rígidas de asistencia.', '40 h (máximo 48 h), trabajo por resultados (protocolo STAR) y casi cero mensajes de noche.', 'Los modelos por resultados (ROWE y STAR) bajaron las renuncias hasta 45 % sin perder calidad.'],
            ['Jefes intermedios', 'Recortes del 10 % y 35 % sin ayuda adicional.', '24 h de curso práctico, 15 asesores de apoyo y cero reuniones nuevas.', 'Zalando entrenó guías internos de metas para ayudar a sus jefes durante el cambio.'],
            ['Salud y bienestar', 'Ayuda solo cuando la persona ya está agotada.', 'Prevención desde el trabajo (ISO 45003), encuestas anónimas cada 3 meses y red voluntaria Blue Dot libre.', 'Cuidar la salud mental dentro del ritmo trimestral normal de trabajo.'],
            ['Metas por equipo', 'Unas 6 metas por equipo impuestas desde arriba.', 'Máximo 3 metas por equipo, cerca de la mitad propuestas por el grupo y Semana de Alineación.', 'Zalando probó un piloto de 9 meses con Semana de Alineación antes de llevarlo a toda la empresa.'],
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
    kicker: 'Presupuesto · USD 5 millones al año · Sin comprar equipos nuevos',
    title: 'Evitando solo 33 renuncias el plan se paga solo',
    subtitle: 'Un presupuesto muy pequeño comparado con los USD 195–205 mil millones que invierte la empresa en tecnología de IA.',
    accent: 'green',
    image: BROCHURE_IMAGES.globalScaling,
    imageAlt: 'Campus global iluminado simbolizando retorno sostenible',
    keyStats: [
      { value: 'USD 500', label: 'Costo anual por persona (menos del 0,2 % de un salario)' },
      { value: '33 / 17', label: 'Renuncias evitadas para recuperar el dinero (cálculo prudente / estándar)' },
      { value: '11,19×', label: 'Ahorro frente al gasto estándar (5,59× en cálculo prudente)' },
    ],
    sections: [
      {
        heading: 'En qué se invierten los USD 5.000.000 al año',
        table: {
          headers: ['Concepto', 'Para qué sirve', 'USD', '%'],
          rows: [
            ['1. 15 asesores expertos en metas de equipo', '15 expertos durante 9 meses y entrenamiento de guías internos en los últimos 3 meses', '1.950.000', '39 %'],
            ['2. Curso para jefes y evaluadores', '24 horas de formación práctica para 1.000 jefes intermedios (USD 1.200 por persona)', '1.200.000', '24 %'],
            ['3. Ajustes en correo, chat y tablero', 'Mensajes nocturnos programados, horario silencioso, alertas y tablero anónimo', '450.000', '9 %'],
            ['4. Cambio de evaluaciones y comunicación', 'Guías justas, 4 Semanas de Alineación y difusión de psicólogos en Lyra Health', '400.000', '8 %'],
            ['5. Encuestas de bienestar y revisión ISO', '4 encuestas anónimas (COPSOQ III) y auditoría externa de normas ISO', '350.000', '7 %'],
            ['6. Apoyo legal y mesas de diálogo', 'Revisión de leyes en EE. UU., Europa y Reino Unido, y mesas con trabajadores', '250.000', '5 %'],
            ['7. Fondo de reserva por imprevistos', 'Dinero guardado solo si se aprueba en conjunto', '400.000', '8 %'],
          ],
        },
      },
      {
        heading: 'Cuánto ahorra la empresa en 12 meses (grupo de 10.000 personas; 3.000 expertos clave)',
        table: {
          headers: ['Escenario (reemplazar a 1 persona cuesta desde USD 155.413)', 'Personas retenidas', 'Ahorro neto', 'Ganancia'],
          rows: [
            ['Punto de equilibrio (se paga solo)', '33', 'USD 128.629', '2,6 %'],
            ['Escenario muy prudente', '100', 'USD 10,54 M', '210,8 %'],
            ['Meta en 3.000 expertos clave (cálculo prudente 0,5×)', '180', 'USD 22,97 M', '459,5 %'],
            ['Meta en 3.000 expertos clave (cálculo estándar 1,0×)', '180', 'USD 50,95 M', '1.019,0 %'],
            ['Si mejora en las 10.000 personas del piloto', '580', 'USD 85,14 M', '1.702,8 %'],
          ],
        },
      },
      {
        heading: 'Otros ahorros extra que ni siquiera sumamos',
        bullets: [
          'Dinero ahorrado en liquidaciones de salidas voluntarias (14 semanas de sueldo en EE. UU. y hasta 12 meses en Suiza).',
          'Al menos 20 % menos incapacidades médicas por estrés laboral.',
          'Miles de horas de trabajo recuperadas por los jefes (en Adobe fueron 80.000 horas al año).',
        ],
      },
    ],
    sources: [
      'Informe a Accionistas de Alphabet Inc. 2026 (salario medio USD 310.826); Secciones 2.2, 4.2 y 6.2.',
    ],
  },

  'riesgos-propuesta': {
    id: 'riesgos-propuesta',
    chapter: 'ejecucion',
    kicker: 'Prevención de problemas · Garantías claras',
    title: 'Qué podría salir mal y cómo nos protegemos',
    subtitle: 'El mayor reto no es técnico, sino cambiar hábitos. Por eso se paga por avances comprobados y se revisa en el mes 6.',
    accent: 'yellow',
    image: BROCHURE_IMAGES.globalScaling,
    imageAlt: 'Arquitectura institucional transparente con controles de gobernanza',
    sections: [
      {
        heading: 'Cinco riesgos posibles y su solución práctica',
        table: {
          headers: ['Riesgo', 'Nivel', 'Cómo lo prevenimos'],
          rows: [
            ['Miedo a quitar la cuota del 6 % en GRAD (evaluación)', 'Alta / Alto', 'Primero capacitamos al 100 % de los jefes para evaluar con hechos claros antes de quitar la cuota (en Adobe funcionó sin perder exigencia).'],
            ['Que la gente siga escribiendo de noche por costumbre', 'Media / Alto', 'Combinamos el envío automático al día siguiente en Google Workspace (correo y chat) con el tope de 3 metas por equipo.'],
            ['Que los jefes cansados no tengan tiempo para el cambio', 'Media / Alto', '15 asesores ayudan durante 9 meses y todo se hace dentro de las reuniones que ya existen, sin inventar juntas nuevas.'],
            ['Fricción en equipos de IA con mucha presión (Google DeepMind)', 'Alta / Medio', 'Probamos primero en áreas centrales y Producto demostrando 95 % de entregas a tiempo antes de llevarlo a IA en el trimestre 4.'],
            ['Miedo a que el tablero sirva para vigilar personas', 'Baja / Alto', 'Los datos siempre se agrupan en mínimo 10 personas sin nombres, avalados por Legal y sindicatos, y jamás se usan para calificar a nadie.'],
          ],
        },
      },
      {
        heading: 'Cinco garantías que protegen a Google',
        bullets: [
          'Opción de pausar en el mes 6: si en el trimestre 2 no se cumple al menos el 80 % de los avances pactados, Google puede ajustar o detener la segunda mitad del año sin multas.',
          'Calidad protegida: los equipos siguen cumpliendo al menos el 95 % de sus entregas importantes.',
          'Cero burocracia extra: no se añade ni una hora nueva de reuniones a la semana.',
          'Privacidad total: cumple las leyes HIPAA (privacidad médica) y GDPR (protección de datos), y deja la red voluntaria Blue Dot libre de metas.',
          'Independencia al terminar el año: guías internos entrenados en el trimestre 4 para seguir solos desde el año 2 sin pagar consultores.',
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
    kicker: 'Control y privacidad · Normas ISO 30414, HIPAA y GDPR',
    title: 'Medir resultados sin vigilar a las personas',
    subtitle: 'Cómo comprobamos mes a mes que el plan funciona protegiendo al 100 % la privacidad de cada empleado.',
    accent: 'green',
    image: BROCHURE_IMAGES.architectureCppIso,
    imageAlt: 'Diagrama en español de las tres capas del plan incluyendo medición anónima ISO 30414 y cumplimiento legal',
    sections: [
      {
        heading: 'Tres grupos que se revisan por separado (niveles TML)',
        bullets: [
          'Directivos (Nivel alto): reciben alertas tempranas si un proyecto se bloquea y reportes transparentes para los informes anuales de sostenibilidad.',
          'Jefes intermedios (Nivel medio): son la prioridad para revisar si tienen demasiada carga tras los recortes de gerentes.',
          'Personal operativo (Nivel base): se verifica que se respete la semana de 40 horas, la participación en metas y el trato justo.',
        ],
      },
      {
        heading: 'Reglas estrictas de privacidad (leyes HIPAA y GDPR)',
        bullets: [
          'Siempre en grupos de 10 o más personas: ningún dato se muestra para grupos pequeños, así nadie puede adivinar de quién se trata.',
          'Red voluntaria Blue Dot (escucha entre compañeros) protegida: queda fuera de cualquier reporte o evaluación.',
          'Solo para prevenir, nunca para castigar: la información de descanso y salud mental jamás puede usarse en evaluaciones de desempeño ni salarios.',
        ],
      },
      {
        heading: 'De dónde sale cada dato del tablero',
        table: {
          headers: ['Qué medimos', 'De dónde sale el dato', 'Cada cuánto', 'Cómo protegemos la privacidad'],
          rows: [
            ['Renuncias de expertos clave', 'Registro de Recursos Humanos por niveles (ISO 30414)', 'Cada mes y trimestre', 'Solo en grupos de 10 o más personas (ley GDPR).'],
            ['Horas y mensajes de noche', 'Conteo automático general de Google Workspace (correo y chat)', 'Cada mes y trimestre', 'Sin nombres y excluyendo emergencias reales (P0/P1).'],
            ['Nivel de agotamiento laboral', 'Preguntas de bienestar (COPSOQ III) dentro de Googlegeist (encuesta interna)', 'Meses 1, 5, 8 y 10', 'Procesado de forma anónima por una empresa externa.'],
            ['Uso de ayuda psicológica', 'Informe resumido de Lyra Health (psicólogos) y plan médico gPPO', 'Cada 6 meses (Meses 6 y 12)', 'Ley HIPAA: Google nunca ve historiales ni nombres médicos.'],
            ['Evaluaciones justas (GRAD)', 'Resumen estadístico general de calificaciones', 'Cada 6 meses y al año', 'Solo porcentajes generales, sin nombres propios.'],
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
