import { ArrowRight, BookOpen, Compass, ShieldCheck, TrendingUp } from 'lucide-react';
import {
  BROCHURE_IMAGES,
  CHAPTERS,
  PROJECT_META,
  type ChapterId,
  type GoogleAccent,
} from '../data/brochureData';
import { BrochureImage } from './BrochureImage';

interface ChapterInicioProps {
  onNavigate: (chapter: ChapterId) => void;
  onOpenTopic: (topicId: string) => void;
}

const CARD_STYLES: Record<GoogleAccent, { accentText: string; surface: string; iconBg: string }> = {
  blue: {
    accentText: 'text-[#1A73E8]',
    surface: 'hover:border-[#4285F4]',
    iconBg: 'bg-[#E8F0FE] text-[#1A73E8]',
  },
  red: {
    accentText: 'text-[#D93025]',
    surface: 'hover:border-[#EA4335]',
    iconBg: 'bg-[#FCE8E6] text-[#D93025]',
  },
  yellow: {
    accentText: 'text-[#B06000]',
    surface: 'hover:border-[#FBBC05]',
    iconBg: 'bg-[#FEF7E0] text-[#B06000]',
  },
  green: {
    accentText: 'text-[#1E8E3E]',
    surface: 'hover:border-[#34A853]',
    iconBg: 'bg-[#E6F4EA] text-[#1E8E3E]',
  },
};

export function ChapterInicio({ onNavigate, onOpenTopic }: ChapterInicioProps) {
  const entryChapters = CHAPTERS.filter((c) => c.id !== 'inicio');

  return (
    <div className="space-y-12">
      {/* Hero Cover Section */}
      <section className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-[#F8F9FA] p-6 sm:p-8 lg:col-span-6">
          <div>
            <p className="text-xs font-semibold text-[#5F6368]">
              {PROJECT_META.program}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#202124] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Continuidad contractual y bienestar en{' '}
              <span className="inline-block">
                <span className="text-[#4285F4]">G</span>
                <span className="text-[#EA4335]">o</span>
                <span className="text-[#F9AB00]">o</span>
                <span className="text-[#4285F4]">g</span>
                <span className="text-[#34A853]">l</span>
                <span className="text-[#EA4335]">e</span>
              </span>{' '}
              LLC
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3C4043]">
              Plan de mejora en Gestión del Talento Humano a 12 meses para estabilizar perfiles críticos,
              revertir el desgaste ocupacional y reconstruir la confianza sin frenar la ingeniería.
            </p>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => onNavigate('diagnostico')}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1A73E8] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1765CC] active:scale-[0.98] whitespace-nowrap shrink-0 sm:w-auto"
            >
              <span>Comenzar recorrido</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onOpenTopic('crisis-confianza')}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#DADCE0] bg-white px-5 py-3 text-sm font-semibold text-[#202124] transition-colors hover:bg-[#F1F3F4] active:scale-[0.98] whitespace-nowrap shrink-0 sm:w-auto"
            >
              <BookOpen className="h-4 w-4 text-[#1A73E8]" aria-hidden="true" />
              <span>Leer contexto ejecutivo</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <BrochureImage
            src={BROCHURE_IMAGES.heroCampusCpp}
            alt="Ingenieros de software trabajando con código C++ en un entorno luminoso y equilibrado de Google"
            caption="Entorno técnico C++ sostenible: foco en entregables, 40 horas semanales y desconexión digital."
            aspectClass="aspect-[16/10] lg:aspect-auto lg:min-h-[300px]"
            className="h-full"
            priority
          />
        </div>
      </section>

      {/* Full-width 4-metric Executive Strip */}
      <section aria-label="Cifras clave del proyecto" className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#DADCE0] bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-[#5F6368]">Horizonte</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#1A73E8] tabular-nums sm:text-3xl">12 meses</p>
          <p className="mt-1 text-xs text-[#5F6368]">3 trimestres piloto + Q4 escala</p>
        </div>
        <div className="rounded-2xl border border-[#DADCE0] bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-[#5F6368]">Meta rotación crítica</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#D93025] tabular-nums sm:text-3xl">&lt; 8,0 %</p>
          <p className="mt-1 text-xs text-[#5F6368]">Desde línea base de 13,8 %</p>
        </div>
        <div className="rounded-2xl border border-[#DADCE0] bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-[#5F6368]">Inversión OpEx</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#B06000] tabular-nums sm:text-3xl">USD 5 M</p>
          <p className="mt-1 text-xs text-[#5F6368]">USD 0 en CapEx · 10.000 cohorte</p>
        </div>
        <div className="rounded-2xl border border-[#DADCE0] bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-[#5F6368]">Retorno estándar</p>
          <p className="mt-1 font-display text-2xl font-bold text-[#1E8E3E] tabular-nums sm:text-3xl">11,19×</p>
          <p className="mt-1 text-xs text-[#5F6368]">Equilibrio con 33 retenciones</p>
        </div>
      </section>

      {/* Hick's Law 3-Path Brochure Hub */}
      <section aria-labelledby="hub-heading" className="space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#1A73E8]">Navegación enfocada · Ley de Hick</p>
            <h2 id="hub-heading" className="mt-1 text-2xl font-bold tracking-tight text-[#202124]">
              Elige un bloque para explorar el folleto
            </h2>
          </div>
          <p className="text-sm text-[#5F6368]">
            Cada tema resume lo esencial y ofrece botones para profundizar sin saturar la pantalla.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {entryChapters.map((chapter) => {
            const style = CARD_STYLES[chapter.accent];
            const Icon =
              chapter.id === 'diagnostico'
                ? Compass
                : chapter.id === 'estrategia'
                  ? ShieldCheck
                  : TrendingUp;

            return (
              <article
                key={chapter.id}
                className={`flex flex-col justify-between rounded-3xl border border-[#DADCE0] bg-white p-6 transition-colors ${style.surface}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.iconBg}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-[#5F6368] tabular-nums">
                      Capítulo {chapter.number}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-[#202124]">{chapter.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5F6368]">{chapter.summary}</p>
                </div>

                <div className="mt-6 border-t border-[#E8EAED] pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className={`font-display text-2xl font-bold tabular-nums ${style.accentText}`}>
                      {chapter.kpiValue}
                    </span>
                    <span className="text-xs text-[#5F6368]">{chapter.kpiLabel}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(chapter.id)}
                    className="mt-4 flex min-h-[44px] w-full items-center justify-between rounded-xl bg-[#F8F9FA] px-4 py-2.5 text-sm font-semibold text-[#202124] transition-colors hover:bg-[#E8F0FE] hover:text-[#1A73E8] active:scale-[0.98]"
                  >
                    <span>Explorar {chapter.navLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Visual Editorial Gallery (C++ & Human-Centered Scenes) */}
      <section aria-labelledby="gallery-heading" className="space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#1E8E3E]">Recorrido visual e ingeniería C++</p>
            <h2 id="gallery-heading" className="mt-1 text-2xl font-bold tracking-tight text-[#202124]">
              Escenas clave del diagnóstico a la escala global
            </h2>
          </div>
          <p className="text-sm text-[#5F6368]">Toca cualquier tarjeta para abrir su lectura detallada.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              img: BROCHURE_IMAGES.burnoutDev,
              title: 'Desgaste y código nocturno',
              meta: 'Evidencia OMS/OIT · C++ Guard',
              topicId: 'evidencia-biologica',
            },
            {
              img: BROCHURE_IMAGES.architectureCppIso,
              title: 'Arquitectura modular ISO',
              meta: '3 capas · C++ & re:Work',
              topicId: 'smart-arquitectura',
            },
            {
              img: BROCHURE_IMAGES.teamBalance,
              title: 'Mandos medios y STAR',
              meta: '40 h · 0 h nuevas de reunión',
              topicId: 'okr-2',
            },
            {
              img: BROCHURE_IMAGES.gradEquity,
              title: 'Equidad GRAD sin cuotas',
              meta: '0 % cuota · Check-in trimestral',
              topicId: 'okr-3',
            },
          ].map((item) => (
            <button
              key={item.topicId}
              type="button"
              onClick={() => onOpenTopic(item.topicId)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#DADCE0] bg-white text-left transition-colors hover:border-[#1A73E8] focus-visible:outline-[#1A73E8]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F1F3F4]">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="text-xs font-medium text-[#5F6368]">{item.meta}</p>
                  <h3 className="mt-1 text-sm font-bold text-[#202124] group-hover:text-[#1A73E8]">
                    {item.title}
                  </h3>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1A73E8]">
                  <span>Abrir ficha</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
