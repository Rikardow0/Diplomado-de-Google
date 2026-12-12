import { useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, Layers, Scale, Users } from 'lucide-react';
import {
  ACTION_PLAN_ITEMS,
  BROCHURE_IMAGES,
  type ChapterId,
} from '../data/brochureData';
import { filterActionsByOkr, formatSpanishPercent } from '../utils/projectMetrics';
import { evaluateStrategyLevers, type StrategyLevers } from '../utils/interactiveEngine';
import { BrochureImage } from './BrochureImage';

interface ChapterEstrategiaProps {
  onOpenTopic: (topicId: string) => void;
  onNavigate: (chapter: ChapterId) => void;
}

type OkrFilter = 'ALL' | 'OKR 1' | 'OKR 2' | 'OKR 3';

export function ChapterEstrategia({ onOpenTopic, onNavigate }: ChapterEstrategiaProps) {
  const [okrFilter, setOkrFilter] = useState<OkrFilter>('ALL');
  const [expandedActionId, setExpandedActionId] = useState<string | null>('a1');
  const [levers, setLevers] = useState<StrategyLevers>({
    star40h: true,
    leaderSupportIso: true,
    gradNoQuota: true,
  });

  const visibleActions = filterActionsByOkr(ACTION_PLAN_ITEMS, okrFilter);
  const strategySim = evaluateStrategyLevers(levers);

  const toggleLever = (key: keyof StrategyLevers) => {
    setLevers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-10">
      {/* Chapter Intro */}
      <header className="space-y-2">
        <p className="text-xs font-semibold text-[#B06000]">Capítulo 02 · Estrategia, Metas y Acciones</p>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#202124] sm:text-3xl lg:text-4xl">
          Menos renuncias y menos cansancio con tres objetivos claros
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[#5F6368]">
          Poner metas (llamadas OKR, por objetivos y resultados clave) no basta si la gente sigue
          sobrecargada. Por eso el plan combina tres piezas simples: prevenir el estrés desde el
          origen (norma internacional ISO 45003), trabajar por resultados con horarios sanos
          (protocolo STAR de Google re:Work) y medir avances sin vigilar a nadie (norma ISO 30414).
        </p>
      </header>

      {/* SMART Objective + 3-Layer Spanish Architecture Visual */}
      <section className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-6 lg:col-span-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1A73E8]">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>Meta principal S.M.A.R.T. (específica, medible, alcanzable, relevante y con plazo)</span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-[#202124]">
              Dos metas fáciles de comprobar sin frenar el trabajo
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#E8F0FE] p-4">
                <p className="font-display text-3xl font-extrabold text-[#174EA6] tabular-nums">
                  &lt; 8,0 %
                </p>
                <p className="mt-1 text-xs leading-snug text-[#174EA6]">
                  Que renuncien menos de 8 de cada 100 especialistas clave al año (hoy salen casi 14).
                </p>
              </div>
              <div className="rounded-2xl bg-[#E6F4EA] p-4">
                <p className="font-display text-3xl font-extrabold text-[#137333] tabular-nums">
                  -25 %
                </p>
                <p className="mt-1 text-xs leading-snug text-[#137333]">
                  Bajar al menos una cuarta parte el agotamiento laboral severo (hasta 33 % o menos).
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 text-sm text-[#3C4043]">
              <p className="text-xs font-semibold text-[#5F6368]">
                Cómo leer el diagrama de tres capas:
              </p>
              <p>
                <strong className="text-[#1A73E8]">Capa 1 · Prevención (norma ISO 45003):</strong> ataca la
                raíz del cansancio volviendo a 40 horas semanales y apagando mensajes nocturnos.
              </p>
              <p>
                <strong className="text-[#B06000]">Capa 2 · Enfoque (prácticas Google re:Work):</strong> limita
                a máximo 3 objetivos por equipo y quita la regla que obligaba a calificar mal al 6 % en
                GRAD (sistema de evaluación de Google).
              </p>
              <p>
                <strong className="text-[#1E8E3E]">Capa 3 · Medición segura (norma ISO 30414):</strong> revisa
                los resultados en un tablero anónimo separado por directivos, jefes intermedios y
                personal operativo, respetando la privacidad médica (leyes HIPAA y GDPR).
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenTopic('smart-arquitectura')}
            className="mt-6 flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#E8F0FE] px-4 py-2.5 text-sm font-semibold text-[#174EA6] transition-colors hover:bg-[#D2E3FC]"
          >
            <span>Ver tabla S.M.A.R.T. explicada paso a paso</span>
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className="lg:col-span-6">
          <BrochureImage
            src={BROCHURE_IMAGES.architectureCppIso}
            alt="Diagrama en español de la arquitectura en tres capas del plan: Prevención ISO 45003, Enfoque Google re:Work y Medición Segura ISO 30414 hacia la meta del Mes 12"
            aspectClass="aspect-[4/3] lg:aspect-auto lg:min-h-[280px]"
            className="h-full"
            fit="contain"
          />
        </div>
      </section>

      {/* Target Population Breakdown (before OKRs) */}
      <section
        aria-labelledby="population-scope-heading"
        className="rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-7"
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-[#1A73E8]">
          <Users className="h-4 w-4" aria-hidden="true" />
          <span>Población objetivo y alcance del piloto</span>
        </div>
        <h2 id="population-scope-heading" className="mt-1.5 text-xl font-bold text-[#202124] sm:text-2xl">
          ¿A quiénes impacta el plan antes de desplegar los objetivos (OKR)?
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <article className="rounded-2xl border border-[#FAD2CF] bg-[#FCE8E6]/45 p-5">
            <p className="font-display text-lg font-extrabold text-[#A50E0E] tabular-nums">
              1.000 · Nivel intermedio (Capa Mid)
            </p>
            <h3 className="mt-1 text-base font-bold text-[#202124]">Mandos medios</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3C4043]">
              Gerentes de ingeniería y producto (niveles L5–L7 con equipo a cargo) que actúan como
              enlace operativo y evaluadores en GRAD (sistema de evaluación de Google).
            </p>
          </article>

          <article className="rounded-2xl border border-[#D2E3FC] bg-[#E8F0FE]/55 p-5">
            <p className="font-display text-lg font-extrabold text-[#174EA6] tabular-nums">
              3.000 · 30 % del piloto
            </p>
            <h3 className="mt-1 text-base font-bold text-[#202124]">Roles críticos</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3C4043]">
              Especialistas estratégicos (niveles L6–L8 en IA, nube —Cloud—, ingeniería de
              confiabilidad —SRE— y seguridad) y líderes técnicos clave de alto costo de reemplazo.
            </p>
          </article>

          <article className="rounded-2xl border border-[#CEEAD6] bg-[#E6F4EA]/55 p-5">
            <p className="font-display text-lg font-extrabold text-[#137333] tabular-nums">
              ~6.000–7.000 piloto · ~194.757 globales
            </p>
            <h3 className="mt-1 text-base font-bold text-[#202124]">Resto de la población</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3C4043]">
              Contribuyentes individuales operativos (niveles L3–L4) y directores patrocinadores
              (alta dirección —Capa Top—) de las áreas piloto —afectados por los objetivos (OKR),
              horarios y evaluaciones de equipo—, más el resto de la plantilla directa de Google LLC
              (204.757) proyectada para escalamiento en el trimestre 4.
            </p>
          </article>
        </div>
      </section>

      {/* The 3 OKR Cards */}
      <section aria-labelledby="okrs-heading" className="space-y-4">
        <div>
          <p className="text-xs font-semibold text-[#1A73E8]">
            ¿Qué es un OKR? Una meta grande acompañada de resultados fáciles de medir
          </p>
          <h2 id="okrs-heading" className="mt-1 text-2xl font-bold text-[#202124]">
            Tres objetivos clave (OKR) explicados de forma muy sencilla
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* OKR 1 */}
          <article className="flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-6">
            <div>
              <p className="text-xs font-semibold text-[#1A73E8]">
                Objetivo 1 (OKR 1) · Meta obligatoria del plan
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-[#202124]">
                Trabajar 40 horas bien organizadas para que el talento se quede
              </h3>

              <div className="mt-3 rounded-2xl border border-[#D2E3FC] bg-[#E8F0FE]/60 p-3.5 text-xs leading-relaxed text-[#174EA6]">
                <strong className="font-bold">Explicado fácil:</strong> Imagina que en la escuela en vez
                de dejarte 10 tareas larguísimas y escribirte a las 11 p. m., eliges solo 3 metas
                importantes, trabajas 40 horas y descansas bien al terminar el día.
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="flex items-baseline justify-between gap-2 rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">1.1 · Renuncias de expertos</span>
                  <span className="font-display text-base font-bold text-[#1A73E8] tabular-nums shrink-0">&lt; 8 %</span>
                </div>
                <div className="flex items-baseline justify-between gap-2 rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">1.2 · Semana y mensajes de noche</span>
                  <span className="font-display text-base font-bold text-[#1A73E8] tabular-nums shrink-0">40 h · &lt; 5 %</span>
                </div>
                <div className="flex items-baseline justify-between gap-2 rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">1.3 · Tope de metas y horarios</span>
                  <span className="font-display text-base font-bold text-[#1A73E8] tabular-nums shrink-0">≤ 3 · ≥ 80 %</span>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#5F6368]">
                <strong className="text-[#202124]">Regla de cuidado:</strong> seguir cumpliendo al menos
                el 95 % de las entregas importantes.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenTopic('okr-1')}
              className="mt-5 flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#E8F0FE] px-4 py-2.5 text-sm font-semibold text-[#174EA6] transition-colors hover:bg-[#D2E3FC]"
            >
              <span>Ver explicación completa del Objetivo 1</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>

          {/* OKR 2 */}
          <article className="flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-6">
            <div>
              <p className="text-xs font-semibold text-[#D93025]">
                Objetivo 2 (OKR 2) · Meta obligatoria del plan
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-[#202124]">
                Cuidar la salud mental y dar apoyo real a los jefes de equipo
              </h3>

              <div className="mt-3 rounded-2xl border border-[#FAD2CF] bg-[#FCE8E6]/60 p-3.5 text-xs leading-relaxed text-[#A50E0E]">
                <strong className="font-bold">Explicado fácil:</strong> Es como darle ayudantes a un
                entrenador que cuidaba a 40 niños solo: se entrena y apoya a los jefes sin inventar
                reuniones nuevas, y se facilita ir al psicólogo gratis antes de enfermarse.
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="flex items-baseline justify-between gap-2 rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">2.1 · Bajar agotamiento severo</span>
                  <span className="font-display text-base font-bold text-[#D93025] tabular-nums shrink-0">-25 % (≤ 33 %)</span>
                </div>
                <div className="flex items-baseline justify-between gap-2 rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">2.2 · Menos bajas / uso psicólogos</span>
                  <span className="font-display text-base font-bold text-[#D93025] tabular-nums shrink-0">-20 % · 15–25 %</span>
                </div>
                <div className="flex items-baseline justify-between gap-2 rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">2.3 · Jefes formados / adopción</span>
                  <span className="font-display text-base font-bold text-[#D93025] tabular-nums shrink-0">100 % · ≥ 70 %</span>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#5F6368]">
                <strong className="text-[#202124]">Regla de cuidado:</strong> cero horas nuevas de reuniones
                y la red voluntaria de escucha Blue Dot siempre libre y sin metas.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenTopic('okr-2')}
              className="mt-5 flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#FCE8E6] px-4 py-2.5 text-sm font-semibold text-[#A50E0E] transition-colors hover:bg-[#FAD2CF]"
            >
              <span>Ver explicación completa del Objetivo 2</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>

          {/* OKR 3 */}
          <article className="flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-6">
            <div>
              <p className="text-xs font-semibold text-[#B06000]">
                Objetivo 3 (OKR 3) · Meta de mejora cultural
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-[#202124]">
                Calificaciones justas y trabajo en equipo sin miedo
              </h3>

              <div className="mt-3 rounded-2xl border border-[#FEEFC3] bg-[#FEF7E0]/80 p-3.5 text-xs leading-relaxed text-[#8C4A00]">
                <strong className="font-bold">Explicado fácil:</strong> Como quitar una regla injusta que
                obligaba al profesor a reprobar siempre a 6 alumnos aunque todos estudiaran bien: ahora
                hay charlas trimestrales de apoyo y cooperación entre equipos.
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="flex items-baseline justify-between gap-2 rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">3.1 · Cuota obligatoria de mala nota</span>
                  <span className="font-display text-base font-bold text-[#B06000] tabular-nums shrink-0">0 % (hoy 6 %)</span>
                </div>
                <div className="flex items-baseline justify-between gap-2 rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">3.2 · Personas que ven trato justo</span>
                  <span className="font-display text-base font-bold text-[#B06000] tabular-nums shrink-0">≥ 75 %</span>
                </div>
                <div className="flex items-baseline justify-between gap-2 rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">3.3 · Entregas conjuntas a tiempo</span>
                  <span className="font-display text-base font-bold text-[#B06000] tabular-nums shrink-0">+20 %</span>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#5F6368]">
                <strong className="text-[#202124]">Regla de cuidado:</strong> todos los evaluadores (100 %)
                capacitados para calificar con pruebas claras del trabajo real.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenTopic('okr-3')}
              className="mt-5 flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#FEF7E0] px-4 py-2.5 text-sm font-semibold text-[#8C4A00] transition-colors hover:bg-[#FEEFC3]"
            >
              <span>Ver explicación completa del Objetivo 3</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>
        </div>
      </section>

      {/* Interactive 3-Pillar Impact Switchboard */}
      <section
        aria-labelledby="pillar-sim-heading"
        className="rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-7"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 id="pillar-sim-heading" className="text-xl font-bold text-[#202124]">
              ¿Qué pasa si quitas alguno de los tres objetivos?
            </h2>
            <p className="mt-1 text-sm text-[#5F6368]">
              Enciende o apaga cada objetivo para ver qué ocurre al final del año.
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setLevers({ star40h: false, leaderSupportIso: false, gradNoQuota: false })
              }
              className="min-h-[40px] rounded-xl bg-[#FCE8E6] px-3.5 py-1.5 text-xs font-semibold text-[#A50E0E] transition-colors hover:bg-[#FAD2CF] whitespace-nowrap"
            >
              Sin plan (0/3)
            </button>
            <button
              type="button"
              onClick={() =>
                setLevers({ star40h: true, leaderSupportIso: true, gradNoQuota: true })
              }
              className="min-h-[40px] rounded-xl bg-[#E6F4EA] px-3.5 py-1.5 text-xs font-semibold text-[#137333] transition-colors hover:bg-[#CEEAD6] whitespace-nowrap"
            >
              Plan completo (3/3)
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          {(
            [
              {
                key: 'star40h' as const,
                title: 'Objetivo 1 · 40 horas y máximo 3 metas',
                desc: 'Termina con jornadas de 60 horas y respeta el descanso nocturno.',
                activeClass: 'border-[#1A73E8] bg-[#E8F0FE]/60',
                badgeClass: 'bg-[#1A73E8] text-white',
              },
              {
                key: 'leaderSupportIso' as const,
                title: 'Objetivo 2 · Apoyo a jefes y salud mental',
                desc: '15 asesores de apoyo, cero reuniones nuevas y psicólogos a tiempo.',
                activeClass: 'border-[#D93025] bg-[#FCE8E6]/50',
                badgeClass: 'bg-[#D93025] text-white',
              },
              {
                key: 'gradNoQuota' as const,
                title: 'Objetivo 3 · Evaluaciones justas (0 % cuota)',
                desc: 'Quita la cuota de reprobar al 6 % y separa las metas del bono.',
                activeClass: 'border-[#F9AB00] bg-[#FEF7E0]/70',
                badgeClass: 'bg-[#B06000] text-white',
              },
            ]
          ).map((pillar) => {
            const on = levers[pillar.key];
            return (
              <button
                key={pillar.key}
                type="button"
                role="switch"
                aria-checked={on}
                onClick={() => toggleLever(pillar.key)}
                className={`flex min-h-[96px] flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                  on ? pillar.activeClass : 'border-[#DADCE0] bg-[#F8F9FA] opacity-75'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-sm font-bold text-[#202124]">{pillar.title}</span>
                  <span
                    className={`rounded-lg px-2 py-0.5 text-[11px] font-bold shrink-0 ${
                      on ? pillar.badgeClass : 'bg-[#DADCE0] text-[#5F6368]'
                    }`}
                  >
                    {on ? 'Activo' : 'Omitido'}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#5F6368]">{pillar.desc}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl bg-[#F8F9FA] p-4">
            <p className="text-xs text-[#5F6368]">Renuncias clave</p>
            <p
              className={`mt-1 font-display text-2xl font-extrabold tabular-nums ${
                strategySim.turnoverPercent < 8.5 ? 'text-[#1E8E3E]' : 'text-[#D93025]'
              }`}
            >
              {formatSpanishPercent(strategySim.turnoverPercent)}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F8F9FA] p-4">
            <p className="text-xs text-[#5F6368]">Agotamiento laboral</p>
            <p
              className={`mt-1 font-display text-2xl font-extrabold tabular-nums ${
                strategySim.burnoutPercent <= 34 ? 'text-[#1E8E3E]' : 'text-[#D93025]'
              }`}
            >
              {formatSpanishPercent(strategySim.burnoutPercent)}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F8F9FA] p-4">
            <p className="text-xs text-[#5F6368]">Sensación de trato justo</p>
            <p
              className={`mt-1 font-display text-2xl font-extrabold tabular-nums ${
                strategySim.fairnessPercent >= 75 ? 'text-[#1A73E8]' : 'text-[#B06000]'
              }`}
            >
              {strategySim.fairnessPercent} %
            </p>
          </div>
          <div className="rounded-2xl bg-[#F8F9FA] p-4">
            <p className="text-xs text-[#5F6368]">Renuncias evitadas</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#202124] tabular-nums">
              {strategySim.exitsAvoided}
            </p>
          </div>
        </div>

        <div
          className={`mt-4 rounded-2xl px-4 py-3 text-xs leading-relaxed ${
            strategySim.activeCount === 3
              ? 'bg-[#E6F4EA] text-[#137333]'
              : strategySim.activeCount === 0
                ? 'bg-[#FCE8E6] text-[#A50E0E]'
                : 'bg-[#FEF7E0] text-[#8C4A00]'
          }`}
        >
          <strong className="font-bold">{strategySim.statusLabel}:</strong> {strategySim.warningNote}
        </div>
      </section>

      {/* Filterable 12-Action Plan (Clean Progressive Accordion) */}
      <section
        aria-labelledby="actions-heading"
        className="rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-7"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#1E8E3E]">Plan de acción explicado paso a paso</p>
            <h2 id="actions-heading" className="mt-1 text-xl font-bold text-[#202124]">
              Doce acciones concretas ({visibleActions.length} visibles)
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar acciones por objetivo"
            className="inline-flex items-center gap-1 rounded-xl bg-[#F1F3F4] p-1 overflow-x-auto max-w-full"
          >
            {(['ALL', 'OKR 1', 'OKR 2', 'OKR 3'] as const).map((tab) => {
              const active = okrFilter === tab;
              const tabLabel =
                tab === 'ALL'
                  ? 'Todas (12)'
                  : tab === 'OKR 1'
                    ? 'Objetivo 1'
                    : tab === 'OKR 2'
                      ? 'Objetivo 2'
                      : 'Objetivo 3';
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setOkrFilter(tab)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#202124] shadow-sm'
                      : 'text-[#5F6368] hover:text-[#202124]'
                  }`}
                >
                  {tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 divide-y divide-[#E8EAED] rounded-2xl border border-[#DADCE0]">
          {visibleActions.map((action, index) => {
            const isOpen = expandedActionId === action.id;
            const okrColor =
              action.okr === 'OKR 1'
                ? 'text-[#1A73E8]'
                : action.okr === 'OKR 2'
                  ? 'text-[#D93025]'
                  : 'text-[#B06000]';
            const okrLabel =
              action.okr === 'OKR 1'
                ? 'Objetivo 1'
                : action.okr === 'OKR 2'
                  ? 'Objetivo 2'
                  : 'Objetivo 3';

            return (
              <div key={action.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedActionId(isOpen ? null : action.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#F8F9FA]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#5F6368]">
                      <span className={`font-semibold ${okrColor}`}>{okrLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{action.window}</span>
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-[#202124]">
                      {index + 1}. {action.title}
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#5F6368] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-[#E8EAED] bg-[#F8F9FA] px-4 py-3.5 text-xs leading-relaxed text-[#3C4043] space-y-2">
                    <p>
                      <strong className="text-[#202124]">¿Cómo funciona en palabras simples?:</strong> {action.mechanism}
                    </p>
                    <p>
                      <strong className="text-[#202124]">¿Quién se encarga?:</strong> {action.owner}
                    </p>
                    <p>
                      <strong className="text-[#202124]">¿Qué resultado se logra?:</strong> {action.deliverable}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Current vs Proposed + Adobe/Zalando Card */}
      <section className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <BrochureImage
            src={BROCHURE_IMAGES.gradEquity}
            alt="Ingenieras realizando una conversación de desarrollo en patio soleado"
            caption="Ejemplo de Adobe: quitar cuotas obligatorias de mala nota y conversar con cada persona bajó 30 % las renuncias."
            aspectClass="aspect-[4/3] lg:aspect-auto lg:min-h-[260px]"
            className="h-full"
          />
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-6 lg:col-span-7">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1E8E3E]">
              <Scale className="h-4 w-4" aria-hidden="true" />
              <span>Cómo funciona hoy frente a lo que proponemos</span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-[#202124]">
              De castigos obligatorios a resultados claros y justos
            </h2>

            <div className="mt-4 space-y-3 text-sm">
              {[
                { dim: 'Evaluación', before: 'Obligación de calificar mal al 6 % y sanciones ligadas a metas', after: '0 % cuota forzada y metas separadas del bono' },
                { dim: 'Horario', before: '60 h semanales en IA y control por registro de carné', after: '40 h (máx. 48 h) y horarios acordados por resultados' },
                { dim: 'Metas', before: '~6 metas por equipo impuestas desde arriba', after: 'Máximo 3 metas y cerca de la mitad propuestas por el equipo' },
              ].map((row) => (
                <div
                  key={row.dim}
                  className="grid grid-cols-1 gap-1 rounded-2xl bg-[#F8F9FA] p-3.5 sm:grid-cols-12 sm:items-center"
                >
                  <span className="font-bold text-[#202124] sm:col-span-3">{row.dim}</span>
                  <span className="text-xs text-[#5F6368] sm:col-span-4">{row.before}</span>
                  <span className="text-xs font-semibold text-[#1E8E3E] sm:col-span-5">→ {row.after}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenTopic('comparativa-referentes')}
            className="mt-5 flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#E6F4EA] px-4 py-2.5 text-sm font-semibold text-[#137333] transition-colors hover:bg-[#CEEAD6]"
          >
            <span>Ver comparación completa con Adobe y Zalando</span>
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Next Chapter CTA */}
      <div className="flex items-center justify-between rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] p-4 sm:p-5">
        <div>
          <p className="text-xs font-medium text-[#5F6368]">Último capítulo</p>
          <p className="text-sm font-bold text-[#202124]">03. Finanzas, Simulador de Retorno, Cronograma y Auditoría</p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('ejecucion')}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1E8E3E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#137333] whitespace-nowrap shrink-0"
        >
          <span>Ir a Ejecución</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
