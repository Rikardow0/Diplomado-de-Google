import { useEffect } from 'react';
import { ArrowRight, BookOpen, X } from 'lucide-react';
import { CHAPTERS, QUICK_INDEX_LIST, type ChapterId } from '../data/brochureData';

interface IndexDrawerProps {
  open: boolean;
  activeChapter: ChapterId;
  onClose: () => void;
  onSelectChapter: (chapter: ChapterId) => void;
  onOpenTopic: (topicId: string) => void;
}

export function IndexDrawer({
  open,
  activeChapter,
  onClose,
  onSelectChapter,
  onOpenTopic,
}: IndexDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end md:items-stretch"
      role="dialog"
      aria-modal="true"
      aria-labelledby="index-drawer-title"
    >
      <div
        onClick={onClose}
        className="animate-backdrop-in fixed inset-0 bg-[#202124]/45 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      <aside className="animate-sheet-in relative z-10 flex max-h-[88vh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl md:max-h-screen md:max-w-lg md:rounded-t-none md:rounded-l-3xl">
            <div className="google-bar-gradient h-1 w-full shrink-0" aria-hidden="true" />
            <div className="flex justify-center pt-2.5 pb-1 md:hidden" aria-hidden="true">
              <div className="h-1.5 w-10 rounded-full bg-[#DADCE0]" />
            </div>

            <div className="flex items-center justify-between border-b border-[#E8EAED] px-5 py-4">
              <div>
                <p className="text-xs font-semibold text-[#1A73E8]">Navegación guiada · Ley de Hick</p>
                <h2 id="index-drawer-title" className="text-lg font-bold text-[#202124]">
                  Índice del folleto
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar índice"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#DADCE0] text-[#5F6368] hover:bg-[#F8F9FA] hover:text-[#202124]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
              {/* 4 Main Chapters */}
              <div>
                <p className="text-xs font-semibold text-[#5F6368]">Capítulos principales (4)</p>
                <div className="mt-2.5 grid grid-cols-1 gap-2">
                  {CHAPTERS.map((chapter) => {
                    const isActive = activeChapter === chapter.id;
                    return (
                      <button
                        key={chapter.id}
                        type="button"
                        onClick={() => {
                          onSelectChapter(chapter.id);
                          onClose();
                        }}
                        className={`flex min-h-[52px] w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                          isActive
                            ? 'border-[#1A73E8] bg-[#E8F0FE] text-[#174EA6]'
                            : 'border-[#DADCE0] bg-white text-[#202124] hover:bg-[#F8F9FA]'
                        }`}
                      >
                        <div className="min-w-0 pr-3">
                          <div className="text-sm font-semibold">
                            {chapter.number}. {chapter.title}
                          </div>
                          <div className="text-xs text-[#5F6368] truncate">{chapter.kpiValue} · {chapter.kpiLabel}</div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Direct Deep-Dive Reading Sheets */}
              <div>
                <p className="text-xs font-semibold text-[#5F6368]">
                  Fichas de lectura profunda ({QUICK_INDEX_LIST.length})
                </p>
                <div className="mt-2.5 divide-y divide-[#E8EAED] rounded-2xl border border-[#DADCE0]">
                  {QUICK_INDEX_LIST.map((topic) => (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenTopic(topic.id);
                      }}
                      className="flex min-h-[54px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F8F9FA]"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[#5F6368] truncate">
                          {topic.kicker}
                        </div>
                        <div className="text-sm font-semibold text-[#202124] truncate">
                          {topic.title}
                        </div>
                      </div>
                      <BookOpen className="h-4 w-4 shrink-0 text-[#1A73E8]" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
      </aside>
    </div>
  );
}
