import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { DeepDiveTopic, GoogleAccent } from '../data/brochureData';
import { BrochureImage } from './BrochureImage';

interface DetailDrawerProps {
  topic: DeepDiveTopic | null;
  onClose: () => void;
}

const ACCENT_TEXT: Record<GoogleAccent, string> = {
  blue: 'text-[#1A73E8]',
  red: 'text-[#D93025]',
  yellow: 'text-[#B06000]',
  green: 'text-[#1E8E3E]',
};

const ACCENT_SURFACE: Record<GoogleAccent, string> = {
  blue: 'bg-[#E8F0FE] text-[#174EA6]',
  red: 'bg-[#FCE8E6] text-[#A50E0E]',
  yellow: 'bg-[#FEF7E0] text-[#8C4A00]',
  green: 'bg-[#E6F4EA] text-[#137333]',
};

export function DetailDrawer({ topic, onClose }: DetailDrawerProps) {
  useEffect(() => {
    if (!topic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [topic, onClose]);

  if (!topic) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end md:items-stretch"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-drawer-title"
    >
      <div
        onClick={onClose}
        className="animate-backdrop-in fixed inset-0 bg-[#202124]/45 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      <aside className="animate-sheet-in relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:max-h-screen md:max-w-2xl md:rounded-t-none md:rounded-l-3xl">
            <div className="google-bar-gradient h-1 w-full shrink-0" aria-hidden="true" />

            {/* Mobile drag handle */}
            <div className="flex justify-center pt-2.5 pb-1 md:hidden" aria-hidden="true">
              <div className="h-1.5 w-10 rounded-full bg-[#DADCE0]" />
            </div>

            {/* Sticky Drawer Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E8EAED] px-5 py-4 md:px-7">
              <div className="min-w-0">
                <p className={`text-xs font-semibold ${ACCENT_TEXT[topic.accent]}`}>
                  {topic.kicker}
                </p>
                <h2
                  id="detail-drawer-title"
                  className="mt-1 text-xl font-bold tracking-tight text-[#202124] md:text-2xl"
                >
                  {topic.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar panel de lectura"
                className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-[#DADCE0] bg-white text-[#5F6368] transition-colors hover:bg-[#F8F9FA] hover:text-[#202124]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Reading Canvas */}
            <div className="flex-1 overflow-y-auto px-5 py-5 md:px-7 md:py-6">
              <p className="text-base leading-relaxed text-[#5F6368]">{topic.subtitle}</p>

              {topic.keyStats && topic.keyStats.length > 0 && (
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {topic.keyStats.map((stat) => (
                    <div
                      key={stat.label}
                      className={`rounded-2xl p-4 ${ACCENT_SURFACE[topic.accent]}`}
                    >
                      <div className="font-display text-2xl font-bold tracking-tight tabular-nums">
                        {stat.value}
                      </div>
                      <p className="mt-1 text-xs leading-snug opacity-90">{stat.label}</p>
                    </div>
                  ))}
                </div>
              )}

              {topic.image && (
                <div className="mt-6">
                  <BrochureImage
                    src={topic.image}
                    alt={topic.imageAlt ?? topic.title}
                    aspectClass={
                      topic.image.includes('arquitectura_plan_espanol')
                        ? 'aspect-[4/3]'
                        : 'aspect-[16/9]'
                    }
                    fit={
                      topic.image.includes('arquitectura_plan_espanol') ? 'contain' : 'cover'
                    }
                  />
                </div>
              )}

              <div className="mt-6 space-y-7">
                {topic.sections.map((section) => (
                  <section key={section.heading} className="space-y-3">
                    <h3 className="text-base font-bold text-[#202124] md:text-lg">
                      {section.heading}
                    </h3>

                    {section.paragraphs?.map((paragraph, idx) => (
                      <p key={idx} className="text-[15px] leading-relaxed text-[#3C4043]">
                        {paragraph}
                      </p>
                    ))}

                    {section.bullets && (
                      <ul className="space-y-2.5 pl-1">
                        {section.bullets.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#3C4043]"
                          >
                            <span
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                                topic.accent === 'red'
                                  ? 'bg-[#EA4335]'
                                  : topic.accent === 'yellow'
                                    ? 'bg-[#F9AB00]'
                                    : topic.accent === 'green'
                                      ? 'bg-[#34A853]'
                                      : 'bg-[#4285F4]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.table && (
                      <div className="overflow-x-auto rounded-2xl border border-[#DADCE0]">
                        <table className="w-full min-w-[460px] border-collapse text-left text-sm">
                          <thead>
                            <tr className="border-b border-[#DADCE0] bg-[#F8F9FA]">
                              {section.table.headers.map((header) => (
                                <th
                                  key={header}
                                  className="px-3.5 py-2.5 text-xs font-semibold text-[#202124]"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E8EAED] bg-white">
                            {section.table.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="hover:bg-[#F8F9FA]/70">
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-3.5 py-2.5 align-top leading-snug tabular-nums ${
                                      cIdx === 0
                                        ? 'font-medium text-[#202124]'
                                        : 'text-[#3C4043]'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </section>
                ))}

                {topic.sources && topic.sources.length > 0 && (
                  <footer className="border-t border-[#E8EAED] pt-4">
                    <p className="text-xs font-semibold text-[#5F6368]">Fuentes verificadas</p>
                    <ul className="mt-1.5 space-y-1 text-xs text-[#5F6368]">
                      {topic.sources.map((src) => (
                        <li key={src}>{src}</li>
                      ))}
                    </ul>
                  </footer>
                )}
              </div>
            </div>

            {/* Pinned Bottom Action Bar */}
            <div className="border-t border-[#E8EAED] bg-white px-5 py-3.5 pb-safe md:px-7">
              <button
                type="button"
                onClick={onClose}
                className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#1A73E8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1765CC] active:scale-[0.99] whitespace-nowrap"
              >
                Volver al folleto
              </button>
            </div>
      </aside>
    </div>
  );
}
