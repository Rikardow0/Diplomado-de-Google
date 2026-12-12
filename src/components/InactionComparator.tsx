import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { simulateInactionVsPlan } from '../utils/interactiveEngine';
import { formatSpanishPercent, formatUsd } from '../utils/projectMetrics';

export function InactionComparator() {
  const [month, setMonth] = useState<number>(12);
  const data = simulateInactionVsPlan(month);

  return (
    <section
      aria-labelledby="inaction-comparator-heading"
      className="rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-7"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="inaction-comparator-heading"
            className="text-xl font-bold tracking-tight text-[#202124] sm:text-2xl"
          >
            ¿Qué pasa si no actuamos o si aplicamos el plan?
          </h2>
          <p className="mt-1 text-sm text-[#5F6368]">
            Desliza el horizonte de meses para comparar el impacto proyectado en la cohorte de 10.000 colaboradores.
          </p>
        </div>

        <div
          role="group"
          aria-label="Seleccionar mes de comparación"
          className="inline-flex flex-wrap gap-1.5"
        >
          {[3, 6, 9, 12].map((m) => {
            const active = month === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setMonth(m)}
                aria-pressed={active}
                className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1A73E8] text-white'
                    : 'bg-[#F1F3F4] text-[#3C4043] hover:bg-[#E8EAED]'
                }`}
              >
                Mes {m}
              </button>
            );
          })}
        </div>
      </div>

      {/* Month slider */}
      <div className="mt-5">
        <div className="flex items-baseline justify-between">
          <label htmlFor="horizon-month-slider" className="text-xs font-semibold text-[#5F6368]">
            Horizonte evaluado
          </label>
          <span className="font-display text-lg font-extrabold text-[#1A73E8] tabular-nums">
            {data.label} de 12
          </span>
        </div>
        <input
          id="horizon-month-slider"
          type="range"
          min={1}
          max={12}
          step={1}
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
          className="mt-2 h-2 w-full cursor-pointer accent-[#1A73E8]"
        />
      </div>

      {/* Side-by-side comparison cards */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Inaction Card */}
        <article className="rounded-2xl border border-[#FAD2CF] bg-[#FCE8E6]/45 p-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-[#A50E0E]">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Sin el plan (Inacción)</span>
            </div>
            <span className="font-mono text-xs font-semibold text-[#A50E0E] tabular-nums">
              {data.inaction.cumulativeCriticalExits} salidas críticas
            </span>
          </div>

          <div className="mt-4 space-y-3.5">
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#202124]">
                <span>Rotación voluntaria crítica</span>
                <span className="text-[#D93025] tabular-nums">
                  {formatSpanishPercent(data.inaction.turnoverPercent)}
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-[#EA4335] transition-all duration-300"
                  style={{ width: `${Math.min(100, (data.inaction.turnoverPercent / 20) * 100)}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[#202124]">
                <span>Índice de agotamiento laboral (CIE-11)</span>
                <span className="text-[#D93025] tabular-nums">
                  {formatSpanishPercent(data.inaction.burnoutPercent)}
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-[#EA4335] transition-all duration-300"
                  style={{ width: `${Math.min(100, data.inaction.burnoutPercent)}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[#202124]">
                <span>Compromiso mandos medios</span>
                <span className="text-[#A50E0E] tabular-nums">
                  {data.inaction.managerEngagementPercent} %
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-[#B06000] transition-all duration-300"
                  style={{ width: `${data.inaction.managerEngagementPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-[#FAD2CF] pt-3">
            <span className="text-xs text-[#5F6368]">Costo acumulado por reemplazos</span>
            <span className="font-display text-base font-extrabold text-[#A50E0E] tabular-nums whitespace-nowrap shrink-0 sm:text-lg">
              {formatUsd(data.inaction.cumulativeCostUsd)}
            </span>
          </div>
        </article>

        {/* With Plan Card */}
        <article className="rounded-2xl border border-[#CEEAD6] bg-[#E6F4EA]/55 p-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-[#137333]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Con el plan propuesto</span>
            </div>
            <span className="font-mono text-xs font-semibold text-[#137333] tabular-nums">
              {data.withPlan.cumulativeCriticalExits} salidas ({data.exitsAvoided} evitadas)
            </span>
          </div>

          <div className="mt-4 space-y-3.5">
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#202124]">
                <span>Rotación voluntaria crítica</span>
                <span className="text-[#1E8E3E] tabular-nums">
                  {formatSpanishPercent(data.withPlan.turnoverPercent)}
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-[#34A853] transition-all duration-300"
                  style={{ width: `${Math.min(100, (data.withPlan.turnoverPercent / 20) * 100)}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[#202124]">
                <span>Índice de agotamiento laboral (CIE-11)</span>
                <span className="text-[#1E8E3E] tabular-nums">
                  {formatSpanishPercent(data.withPlan.burnoutPercent)}
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-[#34A853] transition-all duration-300"
                  style={{ width: `${Math.min(100, data.withPlan.burnoutPercent)}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[#202124]">
                <span>Compromiso mandos medios</span>
                <span className="text-[#137333] tabular-nums">
                  {data.withPlan.managerEngagementPercent} %
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-[#4285F4] transition-all duration-300"
                  style={{ width: `${data.withPlan.managerEngagementPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-[#CEEAD6] pt-3">
            <span className="text-xs text-[#5F6368]">Costo total (reemplazos + presupuesto operativo)</span>
            <span className="font-display text-base font-extrabold text-[#137333] tabular-nums whitespace-nowrap shrink-0 sm:text-lg">
              {formatUsd(data.withPlan.cumulativeCostUsd)}
            </span>
          </div>
        </article>
      </div>

      {/* Net Delta Callout */}
      <div className="mt-4 flex flex-col gap-2 rounded-2xl bg-[#F8F9FA] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-semibold text-[#202124]">
          Brecha acumulada al {data.label}:{' '}
          <span className="text-[#1A73E8] tabular-nums">{data.exitsAvoided} especialistas críticos retenidos</span>
        </p>
        <p className="font-display text-base font-extrabold text-[#1E8E3E] tabular-nums">
          Ahorro neto: {formatUsd(data.netSavingsUsd)}
        </p>
      </div>
    </section>
  );
}
