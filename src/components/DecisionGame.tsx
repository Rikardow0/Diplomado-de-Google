import { useState } from 'react';
import { ArrowRight, Award, CheckCircle2, RotateCcw, ShieldAlert, Trophy } from 'lucide-react';
import {
  GAME_SCENARIOS,
  INITIAL_GAME_METRICS,
  applyGameChoice,
  evaluateGameOutcome,
  type ChoiceAlignment,
  type GameChoice,
  type GameMetrics,
} from '../utils/interactiveEngine';

const BEST_SCORE_KEY = 'google_plan_game_best_score_v1';

function loadBestScore(): number | null {
  try {
    const raw = window.localStorage.getItem(BEST_SCORE_KEY);
    if (!raw) return null;
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function saveBestScore(score: number): number {
  try {
    const prev = loadBestScore();
    const next = prev === null ? score : Math.max(prev, score);
    window.localStorage.setItem(BEST_SCORE_KEY, String(next));
    return next;
  } catch {
    return score;
  }
}

function formatDelta(val: number, suffix = ''): string {
  if (val > 0) return `+${val}${suffix}`;
  return `${val}${suffix}`;
}

export function DecisionGame() {
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [metrics, setMetrics] = useState<GameMetrics>(INITIAL_GAME_METRICS);
  const [selectedChoice, setSelectedChoice] = useState<GameChoice | null>(null);
  const [alignments, setAlignments] = useState<ChoiceAlignment[]>([]);
  const [finished, setFinished] = useState<boolean>(false);
  const [bestScore, setBestScore] = useState<number | null>(() =>
    typeof window !== 'undefined' ? loadBestScore() : null
  );

  const currentScenario = GAME_SCENARIOS[stepIndex];
  const outcome = finished ? evaluateGameOutcome(metrics, alignments) : null;

  const handleChoose = (choice: GameChoice) => {
    if (selectedChoice) return;
    const nextMetrics = applyGameChoice(metrics, choice);
    const nextAlignments = [...alignments, choice.alignment];
    setMetrics(nextMetrics);
    setAlignments(nextAlignments);
    setSelectedChoice(choice);
  };

  const handleNext = () => {
    if (stepIndex + 1 < GAME_SCENARIOS.length) {
      setStepIndex(stepIndex + 1);
      setSelectedChoice(null);
    } else {
      const finalOutcome = evaluateGameOutcome(metrics, alignments);
      setBestScore(saveBestScore(finalOutcome.score));
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setStepIndex(0);
    setMetrics(INITIAL_GAME_METRICS);
    setSelectedChoice(null);
    setAlignments([]);
    setFinished(false);
  };

  const hudItems = [
    { label: 'Confianza', value: metrics.trust, color: '#4285F4', text: 'text-[#1A73E8]' },
    { label: 'Bienestar', value: metrics.health, color: '#34A853', text: 'text-[#1E8E3E]' },
    { label: 'Retención', value: metrics.retention, color: '#F9AB00', text: 'text-[#B06000]' },
    { label: 'Entrega técnica', value: metrics.delivery, color: '#202124', text: 'text-[#202124]' },
  ];

  return (
    <section
      id="reto-ejecutivo"
      aria-labelledby="decision-game-heading"
      className="rounded-3xl border border-[#DADCE0] bg-white p-5 sm:p-7"
    >
      {/* Top Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="decision-game-heading"
            className="text-xl font-bold tracking-tight text-[#202124] sm:text-2xl"
          >
            Reto ejecutivo: 4 trimestres al mando
          </h2>
          <p className="mt-1 text-sm text-[#5F6368]">
            Toma cuatro decisiones reales de gestión del talento y comprueba sus efectos en el equipo y las finanzas.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {bestScore !== null && (
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#FEF7E0] px-3 py-2 text-xs font-bold text-[#8C4A00] tabular-nums">
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Mejor: {bestScore}/100</span>
            </div>
          )}
          <div
            className={`rounded-xl px-3 py-2 font-mono text-xs font-bold tabular-nums ${
              metrics.savingsM >= 0
                ? 'bg-[#E6F4EA] text-[#137333]'
                : 'bg-[#FCE8E6] text-[#A50E0E]'
            }`}
          >
            {metrics.savingsM >= 0 ? '+' : ''}USD {metrics.savingsM.toFixed(1).replace('.', ',')} M
          </div>
        </div>
      </div>

      {/* 4 Live Gauges HUD */}
      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {hudItems.map((item) => (
          <div key={item.label} className="rounded-2xl border border-[#E8EAED] bg-[#F8F9FA] p-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-[#5F6368]">{item.label}</span>
              <span className={`font-display text-lg font-extrabold tabular-nums ${item.text}`}>
                {item.value}%
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E8EAED]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${item.value}%`, backgroundColor: item.color }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Quarter Stepper */}
      <div className="mt-5 grid grid-cols-4 gap-2" aria-label="Progreso por trimestres">
        {GAME_SCENARIOS.map((sc, idx) => {
          const isDone = finished || idx < stepIndex;
          const isCurrent = !finished && idx === stepIndex;
          const qLabel = `Trimestre ${idx + 1}`;
          return (
            <div
              key={sc.quarter}
              className={`rounded-xl px-2 py-2 text-center text-xs font-bold transition-colors ${
                isCurrent
                  ? 'bg-[#1A73E8] text-white'
                  : isDone
                    ? 'bg-[#E6F4EA] text-[#137333]'
                    : 'bg-[#F1F3F4] text-[#5F6368]'
              }`}
            >
              {qLabel}
            </div>
          );
        })}
      </div>

      {/* Active Dilemma OR Final Scoreboard */}
      {!finished && currentScenario ? (
        <div className="mt-5 rounded-2xl border border-[#E8EAED] bg-[#F8F9FA] p-4 sm:p-6">
          <p className="text-xs font-bold text-[#1A73E8]">
            Decisión {stepIndex + 1} de {GAME_SCENARIOS.length} · Trimestre {stepIndex + 1}
          </p>
          <h3 className="mt-1 text-lg font-bold text-[#202124]">{currentScenario.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#3C4043]">
            {currentScenario.situation}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            {currentScenario.choices.map((choice) => {
              const isPicked = selectedChoice?.id === choice.id;
              const isLocked = selectedChoice !== null;

              let borderClass = 'border-[#DADCE0] bg-white hover:border-[#1A73E8]';
              if (isPicked) {
                borderClass =
                  choice.alignment === 'plan'
                    ? 'border-[#1E8E3E] bg-[#E6F4EA]/70'
                    : choice.alignment === 'inaction'
                      ? 'border-[#D93025] bg-[#FCE8E6]/70'
                      : 'border-[#F9AB00] bg-[#FEF7E0]/70';
              } else if (isLocked) {
                borderClass = 'border-[#E8EAED] bg-white/60 opacity-60';
              }

              return (
                <button
                  key={choice.id}
                  type="button"
                  disabled={isLocked}
                  onClick={() => handleChoose(choice)}
                  className={`flex min-h-[104px] flex-col justify-between rounded-2xl border p-4 text-left transition-all ${borderClass} ${
                    !isLocked ? 'active:scale-[0.99]' : 'cursor-default'
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold text-[#202124]">{choice.label}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5F6368]">{choice.summary}</p>
                  </div>
                  {isPicked && (
                    <span className="mt-3 text-xs font-bold text-[#202124]">
                      Opción elegida
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {selectedChoice && (
            <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-[#DADCE0] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  {selectedChoice.alignment === 'plan' ? (
                    <span className="inline-flex items-center gap-1 text-[#137333]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Alineado con el plan propuesto
                    </span>
                  ) : selectedChoice.alignment === 'inaction' ? (
                    <span className="inline-flex items-center gap-1 text-[#A50E0E]">
                      <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                      Escenario sin cambios (inacción)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[#8C4A00]">
                      <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                      Solución temporal que no arregla la raíz
                    </span>
                  )}
                  <span className="font-mono text-[#5F6368] tabular-nums">
                    Confianza {formatDelta(selectedChoice.delta.trust)} · Bienestar{' '}
                    {formatDelta(selectedChoice.delta.health)} · Retención{' '}
                    {formatDelta(selectedChoice.delta.retention)}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#3C4043]">{selectedChoice.feedback}</p>
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1A73E8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1765CC] whitespace-nowrap"
              >
                <span>
                  {stepIndex + 1 < GAME_SCENARIOS.length ? 'Siguiente trimestre' : 'Ver resultado final'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      ) : (
        outcome && (
          <div
            className={`mt-5 rounded-2xl border p-5 sm:p-6 ${
              outcome.tier === 'excelente'
                ? 'border-[#CEEAD6] bg-[#E6F4EA]/60'
                : outcome.tier === 'parcial'
                  ? 'border-[#FEEFC3] bg-[#FEF7E0]/70'
                  : 'border-[#FAD2CF] bg-[#FCE8E6]/60'
            }`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#202124]">
                  <Award className="h-4 w-4 text-[#1A73E8]" aria-hidden="true" />
                  <span>
                    Puntaje final: {outcome.score}/100 · {outcome.planChoicesCount} de 4 decisiones del plan
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-[#202124]">{outcome.title}</h3>
                <p className="max-w-2xl text-sm leading-relaxed text-[#3C4043]">{outcome.summary}</p>
              </div>

              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#202124] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3C4043] whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Jugar de nuevo</span>
              </button>
            </div>
          </div>
        )
      )}
    </section>
  );
}
