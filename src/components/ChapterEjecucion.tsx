import { useState } from 'react';
import { BookOpen, Calendar, CheckCircle2, Shield, TrendingUp } from 'lucide-react';
import {
  BROCHURE_IMAGES,
  BUDGET_BREAKDOWN,
  MONTH12_COMPARISON,
  ROADMAP_QUARTERS,
  type QuarterMilestone,
} from '../data/brochureData';
import {
  calculateRoiScenario,
  formatSpanishPercent,
  formatUsd,
  type RoiScenarioMode,
} from '../utils/projectMetrics';
import { BrochureImage } from './BrochureImage';

interface ChapterEjecucionProps {
  onOpenTopic: (topicId: string) => void;
}

const INACTION_MONTH12_MAP: Record<string, { value: string; note: string }> = {
  'Renuncias voluntarias de expertos clave': { value: '16,4 %', note: 'Sube 2,6 puntos porcentuales la fuga de talento' },
  'Agotamiento laboral severo': { value: '63,0 %', note: 'El cansancio extremo sigue empeorando' },
  'Horas trabajadas a la semana': { value: '60+ h', note: 'Exceso constante de horas y más errores' },
  'Mensajes de trabajo fuera de horario': { value: '34,0 %', note: 'Mensajes de noche sin tiempo para descansar' },
  'Cuota obligatoria de mala nota en GRAD': { value: '6,0 %', note: 'Miedo, competencia interna y desconfianza' },
  'Personas que sienten evaluaciones justas': { value: '42,0 %', note: 'Más malestar y más renuncias' },
};

export function ChapterEjecucion({ onOpenTopic }: ChapterEjecucionProps) {
  const [roiMode, setRoiMode] = useState<RoiScenarioMode>('estandar');
  const [retainedCount, setRetainedCount] = useState<number>(180);
  const [activeQuarterId, setActiveQuarterId] = useState<QuarterMilestone['id']>('T1');
  const [month12View, setMonth12View] = useState<'plan' | 'inaccion'>('plan');

  const roi = calculateRoiScenario(roiMode, retainedCount);
  const activeQuarter =
    ROADMAP_QUARTERS.find((q) => q.id === activeQuarterId) ?? ROADMAP_QUARTERS[0];

  return (
    <div className="space-y-10">
      {/* Chapter Intro */}
      <header className="space-y-2">
        <p className="text-xs font-semibold text-[#1E8E3E]">Capítulo 03 · Presupuesto, Retorno Financiero, Cronograma y Control</p>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#202124] sm:text-3xl lg:text-4xl">
          USD 5 millones en 12 meses, sin compra de equipos y con retorno comprobado
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[#5F6368]">
          Opera sobre herramientas ya financiadas —Google Workspace (entorno de trabajo), Lyra Health
          (salud mental), gPPO (plan médico) y Googlegeist (encuesta interna)— y recupera la inversión
          con apenas 33 retenciones críticas.
        </p>
      </header>

      {/* Budget Visual Breakdown */}
      <section
        aria-labelledby="budget-heading"
        className="grid grid-cols-1 gap-5 lg:grid-cols-12"
      >
        <div className="rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-6 lg:col-span-7">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#1A73E8]">Plan presupuestal · Presupuesto operativo anual</p>
              <h2 id="budget-heading" className="mt-1 text-xl font-bold text-[#202124]">
                Distribución de USD 5.000.000 por rubro
              </h2>
            </div>
            <span className="font-mono text-xs font-semibold text-[#5F6368] tabular-nums">
              100 % operativo
            </span>
          </div>

          <div className="mt-5 space-y-3.5">
            {BUDGET_BREAKDOWN.map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-medium text-[#202124]">{item.label}</span>
                  <span className="font-mono font-semibold text-[#3C4043] tabular-nums shrink-0">
                    {formatUsd(item.amount)} · {item.pct} %
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F1F3F4]">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${(item.pct / 40) * 100}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] p-5 sm:p-6 lg:col-span-5">
          <div className="space-y-3">
            <div className="rounded-2xl border border-[#DADCE0] bg-white p-4">
              <p className="font-display text-2xl font-extrabold text-[#1A73E8] tabular-nums">USD 500</p>
              <p className="mt-0.5 text-xs text-[#5F6368]">
                Por colaborador al año (0,16 % de la mediana salarial de USD 310.826).
              </p>
            </div>
            <div className="rounded-2xl border border-[#DADCE0] bg-white p-4">
              <p className="font-display text-2xl font-extrabold text-[#1E8E3E] tabular-nums">10.000</p>
              <p className="mt-0.5 text-xs text-[#5F6368]">
                Personas en el grupo piloto (~1.000 equipos y 1.000 jefes intermedios).
              </p>
            </div>
            <div className="rounded-2xl border border-[#DADCE0] bg-white p-4">
              <p className="font-display text-2xl font-extrabold text-[#202124] tabular-nums">USD 0 en equipos</p>
              <p className="mt-0.5 text-xs text-[#5F6368]">
                Sin comprar computadores ni programas nuevos; se paga en 4 etapas comprobadas.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenTopic('presupuesto-roi')}
            className="flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#1A73E8] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1765CC]"
          >
            <span>Abrir ficha financiera y tabla de retorno</span>
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Interactive ROI Simulator */}
      <section
        aria-labelledby="roi-sim-heading"
        className="rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-7"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1E8E3E]">
              <TrendingUp className="h-4 w-4" aria-hidden="true" />
              <span>Simulador interactivo de viabilidad financiera</span>
            </div>
            <h2 id="roi-sim-heading" className="mt-1 text-xl font-bold text-[#202124]">
              Con {roi.breakEvenRetentions} retenciones el plan se paga solo
            </h2>
          </div>

          <div
            role="group"
            aria-label="Seleccionar escenario de costo de reemplazo"
            className="inline-flex rounded-xl bg-[#F1F3F4] p-1"
          >
            <button
              type="button"
              onClick={() => setRoiMode('conservador')}
              aria-pressed={roiMode === 'conservador'}
              className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                roiMode === 'conservador'
                  ? 'bg-white text-[#202124] shadow-sm'
                  : 'text-[#5F6368] hover:text-[#202124]'
              }`}
            >
              Conservador (0,5×)
            </button>
            <button
              type="button"
              onClick={() => setRoiMode('estandar')}
              aria-pressed={roiMode === 'estandar'}
              className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                roiMode === 'estandar'
                  ? 'bg-white text-[#202124] shadow-sm'
                  : 'text-[#5F6368] hover:text-[#202124]'
              }`}
            >
              Estándar (1,0×)
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="retained-slider" className="text-sm font-semibold text-[#202124]">
                  Salidas críticas evitadas al año
                </label>
                <span className="font-display text-2xl font-extrabold text-[#1E8E3E] tabular-nums">
                  {roi.retainedEmployees} personas
                </span>
              </div>
              <input
                id="retained-slider"
                type="range"
                min={10}
                max={300}
                step={1}
                value={retainedCount}
                onChange={(e) => setRetainedCount(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer accent-[#1E8E3E]"
              />
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  { count: 33, label: '33 · Equilibrio (0,5×)' },
                  { count: 100, label: '100 · Conservador' },
                  { count: 180, label: '180 · Meta críticos' },
                ].map((p) => (
                  <button
                    key={p.count}
                    type="button"
                    onClick={() => setRetainedCount(p.count)}
                    className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      retainedCount === p.count
                        ? 'bg-[#1E8E3E] text-white'
                        : 'bg-[#F1F3F4] text-[#3C4043] hover:bg-[#E8EAED]'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#5F6368]">
              Costo evitado por cada salida en escenario{' '}
              <strong className="text-[#202124]">
                {roiMode === 'conservador' ? 'conservador (0,5×)' : 'estándar (1,0×)'}
              </strong>
              : <span className="font-mono tabular-nums">{formatUsd(roi.costPerExitUsd)}</span>. No
              incluye ahorros extra por incapacidades ni indemnizaciones de salida voluntaria evitadas.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-6">
            <div className="rounded-2xl bg-[#E6F4EA] p-4">
              <p className="text-xs font-medium text-[#137333]">Relación Beneficio / Costo</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-[#137333] tabular-nums">
                {roi.benefitCostRatio.toFixed(2).replace('.', ',')}×
              </p>
            </div>
            <div className="rounded-2xl bg-[#E8F0FE] p-4">
              <p className="text-xs font-medium text-[#174EA6]">Retorno anual estimado</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-[#174EA6] tabular-nums">
                {formatSpanishPercent(roi.roiPercent)}
              </p>
            </div>
            <div className="rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] p-4">
              <p className="text-xs text-[#5F6368]">Beneficio neto anual</p>
              <p
                className={`mt-1 font-display text-xl font-bold tabular-nums ${
                  roi.isProfitable ? 'text-[#202124]' : 'text-[#D93025]'
                }`}
              >
                {formatUsd(roi.netBenefitUsd)}
              </p>
            </div>
            <div className="rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] p-4">
              <p className="text-xs text-[#5F6368]">Punto de equilibrio</p>
              <p className="mt-1 font-display text-xl font-bold text-[#202124] tabular-nums">
                {roi.breakEvenRetentions} personas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Q1–Q4 Roadmap (Hick's Law: 4 focused quarter tabs) */}
      <section
        aria-labelledby="roadmap-heading"
        className="rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-7"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1A73E8]">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Cronograma 12 meses · Pagos por hito</span>
            </div>
            <h2 id="roadmap-heading" className="mt-1 text-xl font-bold text-[#202124]">
              Piloto de 3 trimestres y escalamiento en el trimestre 4
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Seleccionar trimestre del cronograma"
            className="grid grid-cols-4 gap-1.5 rounded-xl bg-[#F1F3F4] p-1"
          >
            {ROADMAP_QUARTERS.map((q) => {
              const selected = q.id === activeQuarterId;
              return (
                <button
                  key={q.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveQuarterId(q.id)}
                  className={`min-h-[42px] rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    selected
                      ? 'bg-[#1A73E8] text-white shadow-sm'
                      : 'text-[#3C4043] hover:bg-white/70'
                  }`}
                >
                  {q.id === 'T1' ? 'Trim. 1' : q.id === 'T2' ? 'Trim. 2' : q.id === 'T3' ? 'Trim. 3' : 'Trim. 4'} · {q.budgetPct} %
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-4 rounded-2xl bg-[#F8F9FA] p-5 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-[#1A73E8]">
                  {activeQuarter.months}
                </p>
                <h3 className="text-lg font-bold text-[#202124]">{activeQuarter.phaseName}</h3>
              </div>
              <span className="font-mono text-sm font-bold text-[#1E8E3E] tabular-nums">
                {formatUsd(activeQuarter.budgetUsd)} ({activeQuarter.budgetPct} %)
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#3C4043]">{activeQuarter.summary}</p>

            <ul className="space-y-2.5 pt-1">
              {activeQuarter.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-xs leading-relaxed text-[#3C4043]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E8E3E]" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#DADCE0] bg-white p-5 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-[#B06000]">Revisión obligatoria para avanzar</p>
              <h4 className="mt-1 text-base font-bold text-[#202124]">{activeQuarter.gateTitle}</h4>
              <p className="mt-2 text-xs leading-relaxed text-[#5F6368]">
                {activeQuarter.gateCriteria}
              </p>
            </div>

            <div className="space-y-2.5 border-t border-[#E8EAED] pt-4">
              <button
                type="button"
                onClick={() => onOpenTopic('riesgos-propuesta')}
                className="flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#FEF7E0] px-4 py-2.5 text-xs font-semibold text-[#8C4A00] transition-colors hover:bg-[#FEEFC3]"
              >
                <span className="flex items-center gap-2">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                  <span>Ver riesgos culturales y 5 garantías</span>
                </span>
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onOpenTopic('auditoria-tml-gantt')}
                className="flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#E6F4EA] px-4 py-2.5 text-xs font-semibold text-[#137333] transition-colors hover:bg-[#CEEAD6]"
              >
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Auditoría HIPAA/GDPR (privacidad) y tablero por niveles</span>
                </span>
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Month 12 Expected Transformation + Conclusions */}
      <section className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        <div className="rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-[#1E8E3E]">Resultados proyectados · Mes 12</p>
              <h2 className="mt-1 text-xl font-bold text-[#202124]">
                {month12View === 'plan'
                  ? 'Lo que cambia al completar el año'
                  : 'Lo que pasa si no se aplica el plan'}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Alternar resultado Mes 12 con plan o sin intervención"
              className="inline-flex rounded-xl bg-[#F1F3F4] p-1 shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={month12View === 'plan'}
                onClick={() => setMonth12View('plan')}
                className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  month12View === 'plan'
                    ? 'bg-[#1E8E3E] text-white'
                    : 'text-[#5F6368] hover:text-[#202124]'
                }`}
              >
                Con el plan
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={month12View === 'inaccion'}
                onClick={() => setMonth12View('inaccion')}
                className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  month12View === 'inaccion'
                    ? 'bg-[#D93025] text-white'
                    : 'text-[#5F6368] hover:text-[#202124]'
                }`}
              >
                Sin actuar
              </button>
            </div>
          </div>

          <div className="mt-5 divide-y divide-[#E8EAED]">
            {MONTH12_COMPARISON.map((row) => {
              const inactionRow = INACTION_MONTH12_MAP[row.metric];
              const showingInaction = month12View === 'inaccion' && Boolean(inactionRow);
              return (
                <div
                  key={row.metric}
                  className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#202124]">{row.metric}</p>
                    <p className="text-xs text-[#5F6368]">
                      {showingInaction ? inactionRow.note : row.delta}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs tabular-nums shrink-0">
                    <span className="text-[#5F6368] line-through">{row.today}</span>
                    <span aria-hidden="true" className="text-[#5F6368]">→</span>
                    <span
                      className={`font-bold ${
                        showingInaction ? 'text-[#D93025]' : 'text-[#1E8E3E]'
                      }`}
                    >
                      {showingInaction ? inactionRow.value : row.target}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <BrochureImage
            src={BROCHURE_IMAGES.globalScaling}
            alt="Atrio arquitectónico luminoso de campus tecnológico global listo para escalar"
            caption="Escalamiento global en el trimestre 4 para los más de 200.000 empleados de Alphabet."
            aspectClass="aspect-[16/10]"
          />

          <div className="flex-1 rounded-3xl border border-[#DADCE0] bg-[#202124] p-6 text-white">
            <p className="text-xs font-semibold text-[#81C995]">Conclusiones clave</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight">
              Retener cuesta menos que reemplazar
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#E8EAED]">
              <li>
                <strong className="text-white">El problema es cómo se trabaja, no falta de dinero:</strong>{' '}
                recuperar la confianza protege al talento clave en inteligencia artificial.
              </li>
              <li>
                <strong className="text-white">El plan se paga solo:</strong> evitar 33 renuncias ya cubre
                los USD 5 M; la meta evita 180 renuncias clave.
              </li>
              <li>
                <strong className="text-white">Medir sin vigilar:</strong> datos anónimos en grupos de al
                menos 10 personas (directivos, jefes y operativo), nunca usados para castigar.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
