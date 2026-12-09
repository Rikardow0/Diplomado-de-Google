import { useState } from 'react';
import { ArrowRight, BookOpen, Code2, ShieldAlert, Users } from 'lucide-react';
import { BROCHURE_IMAGES, type ChapterId } from '../data/brochureData';
import { evaluateWorkweekRisk } from '../utils/projectMetrics';
import { BrochureImage } from './BrochureImage';

interface ChapterDiagnosticoProps {
  onOpenTopic: (topicId: string) => void;
  onNavigate: (chapter: ChapterId) => void;
}

export function ChapterDiagnostico({ onOpenTopic, onNavigate }: ChapterDiagnosticoProps) {
  const [weeklyHours, setWeeklyHours] = useState<number>(60);
  const evaluation = evaluateWorkweekRisk(weeklyHours);

  const tierColors =
    evaluation.tier === 'optimo'
      ? { bg: 'bg-[#E6F4EA]', text: 'text-[#137333]', bar: '#34A853' }
      : evaluation.tier === 'precaucion'
        ? { bg: 'bg-[#FEF7E0]', text: 'text-[#8C4A00]', bar: '#F9AB00' }
        : { bg: 'bg-[#FCE8E6]', text: 'text-[#A50E0E]', bar: '#EA4335' };

  return (
    <div className="space-y-10">
      {/* Chapter Intro */}
      <header className="space-y-2">
        <p className="text-xs font-semibold text-[#D93025]">Capítulo 01 · Diagnóstico y Restricciones</p>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#202124] sm:text-3xl lg:text-4xl">
          La crisis no es de dinero: es de confianza
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[#5F6368]">
          Con ingresos de USD 127.577 millones en Q3 2026 y 204.757 empleados, Google LLC enfrenta una
          fractura del contrato psicológico que acelera el desgaste y la fuga de especialistas.
        </p>
      </header>

      {/* 3 Operational Symptoms + Editorial Photo */}
      <section className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <BrochureImage
            src={BROCHURE_IMAGES.burnoutDev}
            alt="Ingeniero de software en jornada nocturna de 60 horas frente a código C++"
            caption="Sobrecarga en equipos de ingeniería e IA: jornadas de 60 h y disponibilidad permanente."
            aspectClass="aspect-[4/3] lg:aspect-auto lg:min-h-[260px]"
            className="h-full"
          />
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-6 lg:col-span-7">
          <div>
            <h2 className="text-lg font-bold text-[#202124]">Tres síntomas visibles en la operación</h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-[#F8F9FA] p-4">
                <p className="font-display text-xl font-bold text-[#D93025]">01</p>
                <h3 className="mt-1 text-sm font-bold text-[#202124]">Sobrecarga</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  60 h semanales, presencialidad rígida y mandos medios comprimidos.
                </p>
              </div>
              <div className="rounded-2xl bg-[#F8F9FA] p-4">
                <p className="font-display text-xl font-bold text-[#B06000]">02</p>
                <h3 className="mt-1 text-sm font-bold text-[#202124]">Incertidumbre</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  Cuota baja de 6 % en GRAD y más de 70.000 ofertas de retiro (VEP).
                </p>
              </div>
              <div className="rounded-2xl bg-[#F8F9FA] p-4">
                <p className="font-display text-xl font-bold text-[#1A73E8]">03</p>
                <h3 className="mt-1 text-sm font-bold text-[#202124]">Conflicto colectivo</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">
                  4.500 firmas por estabilidad y acceso sindical en Reino Unido/DeepMind.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8EAED] pt-4">
            <p className="text-xs font-medium text-[#5F6368]">
              57 % reporta burnout (Ipsos 2026) · 80 % carga pesada (Deloitte 2025)
            </p>
            <button
              type="button"
              onClick={() => onOpenTopic('crisis-confianza')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FCE8E6] px-4 py-2 text-sm font-semibold text-[#A50E0E] transition-colors hover:bg-[#FAD2CF] whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Profundizar diagnóstico</span>
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Physiological Fatigue Explorer (Pencavel + OMS/OIT) */}
      <section
        aria-labelledby="fatigue-sim-heading"
        className="rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-7"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#D93025]">Explorador interactivo · Evidencia OMS/OIT y Pencavel</p>
            <h2 id="fatigue-sim-heading" className="mt-1 text-xl font-bold text-[#202124]">
              Impacto de la jornada semanal en salud y precisión
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {[40, 48, 60].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setWeeklyHours(preset)}
                className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  weeklyHours === preset
                    ? 'bg-[#202124] text-white'
                    : 'bg-[#F1F3F4] text-[#3C4043] hover:bg-[#E8EAED]'
                }`}
              >
                {preset === 40 ? '40 h (Meta)' : preset === 48 ? '48 h (Tope)' : '60 h (Hoy IA)'}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="workweek-slider" className="text-sm font-semibold text-[#202124]">
                  Horas trabajadas por semana
                </label>
                <span className="font-display text-2xl font-extrabold text-[#202124] tabular-nums">
                  {evaluation.hours} h
                </span>
              </div>
              <input
                id="workweek-slider"
                type="range"
                min={35}
                max={65}
                step={1}
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer accent-[#1A73E8]"
              />
              <div className="mt-1.5 flex justify-between text-xs text-[#5F6368] tabular-nums">
                <span>35 h</span>
                <span>40 h óptimo</span>
                <span>48 h tope</span>
                <span>55 h riesgo OMS</span>
                <span>65 h</span>
              </div>
            </div>

            <div className={`rounded-2xl p-4 ${tierColors.bg}`}>
              <p className={`text-sm font-bold ${tierColors.text}`}>{evaluation.tierLabel}</p>
              <p className="mt-1 text-xs font-medium text-[#202124]">{evaluation.complianceStatus}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#3C4043]">{evaluation.summary}</p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#F8F9FA] p-4 sm:p-5 lg:col-span-5">
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold text-[#202124]">
                  <span>Índice de productividad efectiva</span>
                  <span className="tabular-nums">{evaluation.productivityIndex} / 100</span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#E8EAED]">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${evaluation.productivityIndex}%`,
                      backgroundColor: tierColors.bar,
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl border border-[#DADCE0] bg-white p-3">
                  <p className="text-xs text-[#5F6368]">Riesgo ACV</p>
                  <p className="mt-0.5 font-display text-xl font-bold text-[#D93025] tabular-nums">
                    +{evaluation.strokeRiskDeltaPercent} %
                  </p>
                </div>
                <div className="rounded-xl border border-[#DADCE0] bg-white p-3">
                  <p className="text-xs text-[#5F6368]">Cardiopatía</p>
                  <p className="mt-0.5 font-display text-xl font-bold text-[#B06000] tabular-nums">
                    +{evaluation.cardiacRiskDeltaPercent} %
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenTopic('evidencia-biologica')}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#DADCE0] bg-white px-4 py-2.5 text-sm font-semibold text-[#1A73E8] transition-colors hover:bg-[#E8F0FE] whitespace-nowrap"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>Ver fatiga cognitiva y regla C++</span>
            </button>
          </div>
        </div>
      </section>

      {/* Middle Management & 4 Restriction Frameworks */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <article className="flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#D93025]">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>Capa Mid · Mandos medios</span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-[#202124]">
              Los mandos medios cargan con el desgaste de todos
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">
              Con menos líderes tras recortes sucesivos, el acompañamiento se reduce y el agotamiento se
              multiplica en cascada hacia los equipos técnicos.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-[#FCE8E6] p-3.5 text-center">
                <p className="font-display text-xl font-extrabold text-[#A50E0E] tabular-nums sm:text-2xl">-35 %</p>
                <p className="mt-1 text-[11px] leading-tight text-[#5F6368]">Cargos gerenciales</p>
              </div>
              <div className="rounded-2xl bg-[#FEF7E0] p-3.5 text-center">
                <p className="font-display text-xl font-extrabold text-[#8C4A00] tabular-nums sm:text-2xl">3×</p>
                <p className="mt-1 text-[11px] leading-tight text-[#5F6368]">Tasa de burnout</p>
              </div>
              <div className="rounded-2xl bg-[#E8F0FE] p-3.5 text-center">
                <p className="font-display text-xl font-extrabold text-[#174EA6] tabular-nums sm:text-2xl">22 %</p>
                <p className="mt-1 text-[11px] leading-tight text-[#5F6368]">Compromiso Gallup</p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenTopic('mandos-medios')}
            className="mt-6 flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#F8F9FA] px-4 py-2.5 text-sm font-semibold text-[#202124] transition-colors hover:bg-[#FCE8E6] hover:text-[#A50E0E]"
          >
            <span>Profundizar en mandos medios</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </article>

        <article className="flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B06000]">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <span>Marco de restricciones</span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-[#202124]">
              Cuatro marcos delimitan el plan
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { name: 'Biológico', desc: 'Techo 40 h (máx. 48 h) y descanso ≥ 11 h.' },
                { name: 'Organizacional', desc: 'Google re:Work: ≤ 3 OKR sin vínculo salarial.' },
                { name: 'Seguridad ISO', desc: 'ISO 45001 y 45003: arreglar el trabajo.' },
                { name: 'Legal global', desc: 'OIT, UE, Ley 2101, HIPAA y GDPR.' },
              ].map((m) => (
                <div key={m.name} className="rounded-2xl bg-[#F8F9FA] p-3.5">
                  <h3 className="text-sm font-bold text-[#202124]">{m.name}</h3>
                  <p className="mt-1 text-xs leading-snug text-[#5F6368]">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenTopic('marco-restricciones')}
            className="mt-6 flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#F8F9FA] px-4 py-2.5 text-sm font-semibold text-[#202124] transition-colors hover:bg-[#FEF7E0] hover:text-[#8C4A00]"
          >
            <span>Abrir matriz completa de restricciones</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </article>
      </section>

      {/* Next Chapter CTA */}
      <div className="flex items-center justify-between rounded-2xl border border-[#DADCE0] bg-[#F8F9FA] p-4 sm:p-5">
        <div>
          <p className="text-xs font-medium text-[#5F6368]">Siguiente capítulo</p>
          <p className="text-sm font-bold text-[#202124]">02. Estrategia, 3 OKR y 12 acciones</p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('estrategia')}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1A73E8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1765CC] whitespace-nowrap shrink-0"
        >
          <span>Ir a Estrategia</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
