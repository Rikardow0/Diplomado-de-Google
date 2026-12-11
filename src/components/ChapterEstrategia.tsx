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
        <p className="text-xs font-semibold text-[#B06000]">Capítulo 02 · Estrategia, OKR y Acciones</p>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#202124] sm:text-3xl lg:text-4xl">
          Menos rotación y burnout con tres OKR enfocados
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[#5F6368]">
          Los OKR por sí solos no reducen la sobrecarga: el plan ensambla prevención ISO 45003,
          protocolo STAR de Google re:Work y reporte auditable ISO 30414:2025.
        </p>
      </header>

      {/* SMART Objective + Isometric C++ / ISO Architecture Visual */}
      <section className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-6 lg:col-span-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1A73E8]">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span>Objetivo General SMART · 12 meses</span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-[#202124]">
              Dos metas cuantificables sin frenar la entrega
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#E8F0FE] p-4">
                <p className="font-display text-3xl font-extrabold text-[#174EA6] tabular-nums">
                  &lt; 8,0 %
                </p>
                <p className="mt-1 text-xs leading-snug text-[#174EA6]">
                  Rotación voluntaria en roles críticos (desde 13,8 % base).
                </p>
              </div>
              <div className="rounded-2xl bg-[#E6F4EA] p-4">
                <p className="font-display text-3xl font-extrabold text-[#137333] tabular-nums">
                  -25 %
                </p>
                <p className="mt-1 text-xs leading-snug text-[#137333]">
                  Índice de burnout CIE-11 QD85 (óptimo ≤ 33,0 %).
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 text-sm text-[#3C4043]">
              <p className="text-xs font-semibold text-[#5F6368]">
                Cómo leer el diagrama de tres capas:
              </p>
              <p>
                <strong className="text-[#1A73E8]">Capa 1 · Prevención (ISO 45003):</strong> corrige el
                origen de la sobrecarga fijando jornada de 40 h y desconexión digital.
              </p>
              <p>
                <strong className="text-[#B06000]">Capa 2 · Enfoque (Google re:Work):</strong> limita la
                cartera a máximo 3 OKR por equipo y elimina la cuota baja forzada en GRAD (0 %).
              </p>
              <p>
                <strong className="text-[#1E8E3E]">Capa 3 · Medición segura (ISO 30414):</strong> verifica
                resultados en un tablero TML anónimo que cumple HIPAA y GDPR sin vigilar personas.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenTopic('smart-arquitectura')}
            className="mt-6 flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#E8F0FE] px-4 py-2.5 text-sm font-semibold text-[#174EA6] transition-colors hover:bg-[#D2E3FC]"
          >
            <span>Ver validación SMART y arquitectura de 3 capas</span>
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
          ¿A quiénes impacta el plan antes de desplegar los OKR?
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <article className="rounded-2xl border border-[#FAD2CF] bg-[#FCE8E6]/45 p-5">
            <p className="font-display text-lg font-extrabold text-[#A50E0E] tabular-nums">
              1.000 · Capa Mid
            </p>
            <h3 className="mt-1 text-base font-bold text-[#202124]">Mandos medios</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3C4043]">
              Gerentes de ingeniería y producto (L5–L7 con equipo a cargo) que actúan como enlace
              operativo y evaluadores en GRAD.
            </p>
          </article>

          <article className="rounded-2xl border border-[#D2E3FC] bg-[#E8F0FE]/55 p-5">
            <p className="font-display text-lg font-extrabold text-[#174EA6] tabular-nums">
              3.000 · 30 % del piloto
            </p>
            <h3 className="mt-1 text-base font-bold text-[#202124]">Roles críticos</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3C4043]">
              Especialistas estratégicos (L6–L8 en IA, Cloud, SRE y seguridad) y líderes técnicos
              clave de alto costo de reemplazo.
            </p>
          </article>

          <article className="rounded-2xl border border-[#CEEAD6] bg-[#E6F4EA]/55 p-5">
            <p className="font-display text-lg font-extrabold text-[#137333] tabular-nums">
              ~6.000–7.000 piloto · ~194.757 globales
            </p>
            <h3 className="mt-1 text-base font-bold text-[#202124]">Resto de la población</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3C4043]">
              Contribuyentes individuales operativos (L3–L4) y directores patrocinadores (Capa Top)
              de las áreas piloto —afectados por los OKR, horarios y evaluaciones de equipo—, más
              el resto de la plantilla directa de Google LLC (204.757) proyectada para escalamiento
              en Q4.
            </p>
          </article>
        </div>
      </section>

      {/* The 3 OKR Cards (Hick's Law: concise numbers + deep-dive button) */}
      <section aria-labelledby="okrs-heading" className="space-y-4">
        <div>
          <p className="text-xs font-semibold text-[#1A73E8]">Tope de cartera por equipo (Google OKR Playbook)</p>
          <h2 id="okrs-heading" className="mt-1 text-2xl font-bold text-[#202124]">
            Tres OKR interdependientes con métricas de resguardo
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* OKR 1 */}
          <article className="flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-6">
            <div>
              <p className="text-xs font-semibold text-[#1A73E8]">
                OKR 1 · Comprometido · Puntaje 1,0
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-[#202124]">
                Continuidad contractual y carga sostenible
              </h3>

              <div className="mt-4 space-y-2.5">
                <div className="flex items-baseline justify-between rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">KR 1.1 Rotación crítica</span>
                  <span className="font-display text-base font-bold text-[#1A73E8] tabular-nums">&lt; 8 %</span>
                </div>
                <div className="flex items-baseline justify-between rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">KR 1.2 Jornada / fuera horario</span>
                  <span className="font-display text-base font-bold text-[#1A73E8] tabular-nums">40 h · &lt; 5 %</span>
                </div>
                <div className="flex items-baseline justify-between rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">KR 1.3 Cartera y Core Hours</span>
                  <span className="font-display text-base font-bold text-[#1A73E8] tabular-nums">≤ 3 · ≥ 80 %</span>
                </div>
              </div>

              <p className="mt-3 text-xs text-[#5F6368]">
                Resguardo: ≥ 0,95 en OKR comprometidos de entrega técnica.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenTopic('okr-1')}
              className="mt-5 flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#E8F0FE] px-4 py-2.5 text-sm font-semibold text-[#174EA6] transition-colors hover:bg-[#D2E3FC]"
            >
              <span>Profundizar OKR 1</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>

          {/* OKR 2 */}
          <article className="flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-6">
            <div>
              <p className="text-xs font-semibold text-[#D93025]">
                OKR 2 · Comprometido · Puntaje 1,0
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-[#202124]">
                Prevenir el burnout y apoyar a los líderes
              </h3>

              <div className="mt-4 space-y-2.5">
                <div className="flex items-baseline justify-between rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">KR 2.1 Índice burnout</span>
                  <span className="font-display text-base font-bold text-[#D93025] tabular-nums">-25 % (≤ 33 %)</span>
                </div>
                <div className="flex items-baseline justify-between rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">KR 2.2 Incapacidades / Lyra</span>
                  <span className="font-display text-base font-bold text-[#D93025] tabular-nums">-20 % · 15–25 %</span>
                </div>
                <div className="flex items-baseline justify-between rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">KR 2.3 Mandos / integración</span>
                  <span className="font-display text-base font-bold text-[#D93025] tabular-nums">100 % · ≥ 70 %</span>
                </div>
              </div>

              <p className="mt-3 text-xs text-[#5F6368]">
                Resguardo: 0 h adicionales de reunión y 0 KPIs en Blue Dot.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenTopic('okr-2')}
              className="mt-5 flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#FCE8E6] px-4 py-2.5 text-sm font-semibold text-[#A50E0E] transition-colors hover:bg-[#FAD2CF]"
            >
              <span>Profundizar OKR 2</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>

          {/* OKR 3 */}
          <article className="flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-6">
            <div>
              <p className="text-xs font-semibold text-[#B06000]">
                OKR 3 · Aspiracional · Puntaje 0,7 a 1,0
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-[#202124]">
                Equidad en la evaluación y colaboración
              </h3>

              <div className="mt-4 space-y-2.5">
                <div className="flex items-baseline justify-between rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">KR 3.1 Cuota baja GRAD</span>
                  <span className="font-display text-base font-bold text-[#B06000] tabular-nums">0 % (hoy 6 %)</span>
                </div>
                <div className="flex items-baseline justify-between rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">KR 3.2 Justicia Googlegeist</span>
                  <span className="font-display text-base font-bold text-[#B06000] tabular-nums">≥ 75 %</span>
                </div>
                <div className="flex items-baseline justify-between rounded-xl bg-[#F8F9FA] px-3.5 py-2.5">
                  <span className="text-xs text-[#5F6368]">KR 3.3 Entregas entre áreas</span>
                  <span className="font-display text-base font-bold text-[#B06000] tabular-nums">+20 %</span>
                </div>
              </div>

              <p className="mt-3 text-xs text-[#5F6368]">
                Resguardo: 100 % evaluadores certificados en feedback cualitativo.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenTopic('okr-3')}
              className="mt-5 flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#FEF7E0] px-4 py-2.5 text-sm font-semibold text-[#8C4A00] transition-colors hover:bg-[#FEEFC3]"
            >
              <span>Profundizar OKR 3</span>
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
              ¿Qué ocurre si omites algún pilar del plan?
            </h2>
            <p className="mt-1 text-sm text-[#5F6368]">
              Activa o desactiva cada pilar para observar el resultado proyectado al Mes 12.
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
                title: 'OKR 1 · STAR 40 h y ≤ 3 OKR',
                desc: 'Frena jornadas de 60 h y protege las horas núcleo.',
                activeClass: 'border-[#1A73E8] bg-[#E8F0FE]/60',
                badgeClass: 'bg-[#1A73E8] text-white',
              },
              {
                key: 'leaderSupportIso' as const,
                title: 'OKR 2 · ISO 45003 y líderes',
                desc: 'Coaches OKR, 0 h extra de juntas y apoyo preventivo.',
                activeClass: 'border-[#D93025] bg-[#FCE8E6]/50',
                badgeClass: 'bg-[#D93025] text-white',
              },
              {
                key: 'gradNoQuota' as const,
                title: 'OKR 3 · GRAD 0 % y Check-ins',
                desc: 'Elimina la cuota baja del 6 % y separa OKR del bono.',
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
            <p className="text-xs text-[#5F6368]">Rotación crítica</p>
            <p
              className={`mt-1 font-display text-2xl font-extrabold tabular-nums ${
                strategySim.turnoverPercent < 8.5 ? 'text-[#1E8E3E]' : 'text-[#D93025]'
              }`}
            >
              {formatSpanishPercent(strategySim.turnoverPercent)}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F8F9FA] p-4">
            <p className="text-xs text-[#5F6368]">Índice burnout</p>
            <p
              className={`mt-1 font-display text-2xl font-extrabold tabular-nums ${
                strategySim.burnoutPercent <= 34 ? 'text-[#1E8E3E]' : 'text-[#D93025]'
              }`}
            >
              {formatSpanishPercent(strategySim.burnoutPercent)}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F8F9FA] p-4">
            <p className="text-xs text-[#5F6368]">Equidad Googlegeist</p>
            <p
              className={`mt-1 font-display text-2xl font-extrabold tabular-nums ${
                strategySim.fairnessPercent >= 75 ? 'text-[#1A73E8]' : 'text-[#B06000]'
              }`}
            >
              {strategySim.fairnessPercent} %
            </p>
          </div>
          <div className="rounded-2xl bg-[#F8F9FA] p-4">
            <p className="text-xs text-[#5F6368]">Salidas evitadas</p>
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
            <p className="text-xs font-semibold text-[#1E8E3E]">Plan de acción · Entregables verificables</p>
            <h2 id="actions-heading" className="mt-1 text-xl font-bold text-[#202124]">
              Doce acciones operativas ({visibleActions.length} visibles)
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar acciones por OKR"
            className="inline-flex items-center gap-1 rounded-xl bg-[#F1F3F4] p-1 overflow-x-auto max-w-full"
          >
            {(['ALL', 'OKR 1', 'OKR 2', 'OKR 3'] as const).map((tab) => {
              const active = okrFilter === tab;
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
                  {tab === 'ALL' ? 'Todas (12)' : tab}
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
                      <span className={`font-semibold ${okrColor}`}>{action.okr}</span>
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
                  <div className="border-t border-[#E8EAED] bg-[#F8F9FA] px-4 py-3.5 text-xs leading-relaxed text-[#3C4043] space-y-1.5">
                    <p>
                      <strong className="text-[#202124]">Mecanismo técnico:</strong> {action.mechanism}
                    </p>
                    <p>
                      <strong className="text-[#202124]">Responsable:</strong> {action.owner}
                    </p>
                    <p>
                      <strong className="text-[#202124]">Entregable:</strong> {action.deliverable}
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
            alt="Ingenieras realizando una conversación de desarrollo tipo Check-in en patio soleado"
            caption="Referente Adobe: sustituir cuotas forzadas por Check-ins redujo 30 % la rotación voluntaria."
            aspectClass="aspect-[4/3] lg:aspect-auto lg:min-h-[260px]"
            className="h-full"
          />
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-6 lg:col-span-7">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1E8E3E]">
              <Scale className="h-4 w-4" aria-hidden="true" />
              <span>Modelo actual vs. propuesto</span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-[#202124]">
              De cuotas punitivas a resultados verificables
            </h2>

            <div className="mt-4 space-y-3 text-sm">
              {[
                { dim: 'Evaluación', before: 'Banda baja 6 % y PIP ligado a OKR', after: 'Cuota 0 % y OKR 100 % separados' },
                { dim: 'Jornada', before: '60 h IA y control por credencial', after: '40 h (tope 48 h) y horas núcleo STAR' },
                { dim: 'Metas', before: '~6,2 objetivos impuestos top-down', after: '≤ 3 objetivos, 40–60 % co-creados' },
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
            <span>Abrir tabla comparativa con Adobe y Zalando</span>
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Next Chapter CTA */}
      <div className="flex items-center justify-between rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] p-4 sm:p-5">
        <div>
          <p className="text-xs font-medium text-[#5F6368]">Último capítulo</p>
          <p className="text-sm font-bold text-[#202124]">03. Finanzas, Simulador ROI, Cronograma y Auditoría</p>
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
