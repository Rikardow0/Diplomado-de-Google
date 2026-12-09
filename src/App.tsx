import { useEffect, useState } from 'react';
import { Compass, Home, ListTree, ShieldCheck, TrendingUp } from 'lucide-react';
import {
  CHAPTERS,
  DEEP_DIVE_TOPICS,
  PROJECT_META,
  type ChapterId,
} from './data/brochureData';
import { ChapterInicio } from './components/ChapterInicio';
import { ChapterDiagnostico } from './components/ChapterDiagnostico';
import { ChapterEstrategia } from './components/ChapterEstrategia';
import { ChapterEjecucion } from './components/ChapterEjecucion';
import { DetailDrawer } from './components/DetailDrawer';
import { IndexDrawer } from './components/IndexDrawer';

const CHAPTER_ICONS: Record<ChapterId, typeof Home> = {
  inicio: Home,
  diagnostico: Compass,
  estrategia: ShieldCheck,
  ejecucion: TrendingUp,
};

const ACTIVE_TAB_COLOR: Record<ChapterId, string> = {
  inicio: 'text-[#1A73E8]',
  diagnostico: 'text-[#D93025]',
  estrategia: 'text-[#B06000]',
  ejecucion: 'text-[#1E8E3E]',
};

const ACTIVE_BAR_COLOR: Record<ChapterId, string> = {
  inicio: 'bg-[#4285F4]',
  diagnostico: 'bg-[#EA4335]',
  estrategia: 'bg-[#FBBC05]',
  ejecucion: 'bg-[#34A853]',
};

const VALID_CHAPTERS: ChapterId[] = ['inicio', 'diagnostico', 'estrategia', 'ejecucion'];

function getChapterFromHash(): ChapterId {
  if (typeof window === 'undefined') return 'inicio';
  const raw = window.location.hash.replace(/^#\/?/, '') as ChapterId;
  return VALID_CHAPTERS.includes(raw) ? raw : 'inicio';
}

export default function App() {
  const [activeChapter, setActiveChapter] = useState<ChapterId>(getChapterFromHash);
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [indexOpen, setIndexOpen] = useState(false);

  const activeTopic = activeTopicId ? DEEP_DIVE_TOPICS[activeTopicId] ?? null : null;

  const isDrawerOpen = Boolean(activeTopic) || indexOpen;

  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen]);

  useEffect(() => {
    const onHashChange = () => setActiveChapter(getChapterFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeChapter]);

  const handleNavigate = (chapter: ChapterId) => {
    setActiveChapter(chapter);
    if (typeof window !== 'undefined' && window.location.hash !== `#${chapter}`) {
      try {
        window.history.replaceState(null, '', `#${chapter}`);
      } catch {
        window.location.hash = chapter;
      }
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#202124]">
      {/* Top 4-color Google signature hairline */}
      <div className="google-bar-gradient fixed top-0 left-0 right-0 z-40 h-[3px]" aria-hidden="true" />

      {/* Top Bar Contract: 1 row, 3 zones (Brand · 4 concise nav links · 1 primary action) */}
      <header className="sticky top-[3px] z-30 h-[52px] border-b border-[#E8EAED] bg-white/95 backdrop-blur-md md:h-16">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('inicio')}
            className="font-display text-base font-bold tracking-tight text-[#202124] whitespace-nowrap shrink-0 md:text-lg"
          >
            <span>Plan </span>
            <span className="text-[#4285F4]">G</span>
            <span className="text-[#EA4335]">o</span>
            <span className="text-[#F9AB00]">o</span>
            <span className="text-[#4285F4]">g</span>
            <span className="text-[#34A853]">l</span>
            <span className="text-[#EA4335]">e</span>
            <span> LLC</span>
          </button>

          {/* Zone 2: 4 concise single-line nav links (Desktop) */}
          <nav
            aria-label="Capítulos del folleto"
            className="hidden md:flex items-center gap-7"
          >
            {CHAPTERS.map((chapter) => {
              const isActive = activeChapter === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => handleNavigate(chapter.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? ACTIVE_TAB_COLOR[chapter.id]
                      : 'text-[#5F6368] hover:text-[#202124]'
                  }`}
                >
                  {chapter.navLabel}
                  {isActive && (
                    <span
                      className={`absolute right-0 bottom-0 left-0 h-0.5 rounded-full ${ACTIVE_BAR_COLOR[chapter.id]}`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary contextual action */}
          <button
            type="button"
            onClick={() => setIndexOpen(true)}
            aria-label="Abrir índice del folleto"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#1A73E8] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1765CC] active:scale-[0.98] whitespace-nowrap shrink-0 md:text-sm"
          >
            <ListTree className="h-4 w-4" aria-hidden="true" />
            <span>Índice</span>
          </button>
        </div>
      </header>

      {/* Main Content Area (padded for mobile bottom bar) */}
      <main className="mx-auto max-w-6xl px-4 pt-6 pb-24 sm:px-6 md:pt-10 md:pb-16 lg:px-8">
        <div key={activeChapter} className="animate-chapter-in">
          {activeChapter === 'inicio' && (
            <ChapterInicio
              onNavigate={handleNavigate}
              onOpenTopic={(id) => setActiveTopicId(id)}
            />
          )}
          {activeChapter === 'diagnostico' && (
            <ChapterDiagnostico
              onNavigate={handleNavigate}
              onOpenTopic={(id) => setActiveTopicId(id)}
            />
          )}
          {activeChapter === 'estrategia' && (
            <ChapterEstrategia
              onNavigate={handleNavigate}
              onOpenTopic={(id) => setActiveTopicId(id)}
            />
          )}
          {activeChapter === 'ejecucion' && (
            <ChapterEjecucion onOpenTopic={(id) => setActiveTopicId(id)} />
          )}
        </div>

        {/* Quiet Institutional Footer (Desktop & Mobile) */}
        <footer className="mt-14 border-t border-[#E8EAED] pt-6 text-xs leading-relaxed text-[#5F6368] sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-[#202124]">{PROJECT_META.title}</p>
            <p className="mt-0.5">{PROJECT_META.authors}</p>
          </div>
          <p className="mt-2 sm:mt-0 sm:text-right">
            {PROJECT_META.professor} · {PROJECT_META.institution}
          </p>
        </footer>
      </main>

      {/* Fixed Mobile Thumb-Zone Tab Bar (60px height + 52px header = 112px = 13.2% of 844px <= 15% cap) */}
      <nav
        aria-label="Navegación móvil por capítulos"
        className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#DADCE0] bg-white/95 backdrop-blur-md pb-safe md:hidden"
      >
        <div className="grid h-[60px] grid-cols-4 items-center">
          {CHAPTERS.map((chapter) => {
            const Icon = CHAPTER_ICONS[chapter.id];
            const isActive = activeChapter === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => handleNavigate(chapter.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex h-full min-h-[44px] flex-col items-center justify-center gap-0.5 transition-colors ${
                  isActive ? ACTIVE_TAB_COLOR[chapter.id] : 'text-[#5F6368]'
                }`}
              >
                {isActive && (
                  <span
                    className={`absolute top-0 h-[3px] w-10 rounded-b-full ${ACTIVE_BAR_COLOR[chapter.id]}`}
                    aria-hidden="true"
                  />
                )}
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
                  {chapter.navLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Deep-Dive Reading Interface (Bottom Sheet on Mobile / Slide-over Panel on Desktop) */}
      <DetailDrawer
        topic={activeTopic}
        onClose={() => setActiveTopicId(null)}
      />

      {/* Quick Hick's Law Index Drawer */}
      <IndexDrawer
        open={indexOpen}
        activeChapter={activeChapter}
        onClose={() => setIndexOpen(false)}
        onSelectChapter={handleNavigate}
        onOpenTopic={(id) => setActiveTopicId(id)}
      />
    </div>
  );
}
