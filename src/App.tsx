import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bookmark,
  BookOpen,
  Moon,
  Sun,
} from 'lucide-react';
import {
  CHAPTERS,
  NADIA_EPILOGUE,
  STORY_META,
  type ChapterData,
} from './data/storyData';
import { EditorialImage } from './components/EditorialImage';
import {
  DialogueSubtextArtifact,
  SharedPlansLedger,
  WeddingEnvelopeArtifact,
} from './components/StoryArtifacts';
import { SavedQuotesDrawer, type SavedQuote } from './components/SavedQuotesDrawer';

type FontScale = 'sm' | 'md' | 'lg';
type ReadingMode = 'continuous' | 'chapter';

const STORAGE_QUOTES_KEY = 'pertanyaan-ujung-sore:quotes';
const STORAGE_THEME_KEY = 'pertanyaan-ujung-sore:theme';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [readingMode, setReadingMode] = useState<ReadingMode>('continuous');
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const [showEpilogue, setShowEpilogue] = useState<boolean>(false);
  const [quotesDrawerOpen, setQuotesDrawerOpen] = useState<boolean>(false);
  const [readProgress, setReadProgress] = useState<number>(0);
  const [savedQuotes, setSavedQuotes] = useState<SavedQuote[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_QUOTES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_QUOTES_KEY, JSON.stringify(savedQuotes));
    } catch {
      // Ignore storage errors
    }
  }, [savedQuotes]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [readingMode, activeChapterIdx, showEpilogue]);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectChapter = (idx: number) => {
    setActiveChapterIdx(idx);
    if (readingMode === 'continuous') {
      scrollToElement(CHAPTERS[idx].id);
    } else {
      scrollToElement('ruang-baca');
    }
  };

  const handleStartReading = () => {
    if (readingMode === 'chapter') {
      setActiveChapterIdx(0);
      scrollToElement('ruang-baca');
    } else {
      scrollToElement('bab-1');
    }
  };

  const toggleSaveQuote = (chapter: ChapterData, paragraphId: string, text: string) => {
    setSavedQuotes((prev) => {
      const exists = prev.some((q) => q.id === paragraphId);
      if (exists) {
        return prev.filter((q) => q.id !== paragraphId);
      }
      return [
        ...prev,
        {
          id: paragraphId,
          chapterTitle: chapter.title,
          chapterRoman: chapter.roman,
          text,
        },
      ];
    });
  };

  const isQuoteSaved = (paragraphId: string) =>
    savedQuotes.some((q) => q.id === paragraphId);

  const proseSizeClass =
    fontScale === 'sm'
      ? 'text-[16px] leading-[1.8]'
      : fontScale === 'lg'
        ? 'text-[20px] leading-[1.9]'
        : 'text-[18px] leading-[1.85]';

  const visibleChapters =
    readingMode === 'continuous' ? CHAPTERS : [CHAPTERS[activeChapterIdx]];

  const showEpilogueSection =
    readingMode === 'continuous' || activeChapterIdx === CHAPTERS.length - 1;

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917] transition-colors duration-200 dark:bg-[#141311] dark:text-[#EAE5DD]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-stone-200/90 bg-[#FBF9F5]/95 backdrop-blur-sm dark:border-stone-800/90 dark:bg-[#141311]/95">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#prolog"
            className="font-display text-lg font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 dark:text-stone-100"
          >
            Ruang Cerita By FRHN
          </a>

          <nav
            aria-label="Navigasi cerita"
            className="hidden items-center gap-7 text-sm text-stone-600 md:flex dark:text-stone-300"
          >
            <a
              href="#prolog"
              className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:hover:text-stone-50"
            >
              Prolog
            </a>
            <a
              href="#daftar-bab"
              className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:hover:text-stone-50"
            >
              Daftar Bab
            </a>
            <a
              href="#epilog"
              onClick={() => {
                if (readingMode === 'chapter') {
                  setActiveChapterIdx(CHAPTERS.length - 1);
                }
              }}
              className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:hover:text-stone-50"
            >
              Epilog
            </a>
            <button
              type="button"
              onClick={() => setQuotesDrawerOpen(true)}
              className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:hover:text-stone-50"
            >
              Kutipan ({savedQuotes.length})
            </button>
          </nav>

          <button
            type="button"
            onClick={handleStartReading}
            className="min-h-[40px] whitespace-nowrap shrink-0 bg-stone-900 px-4 py-2 text-xs font-medium tracking-wide text-stone-50 transition-colors hover:bg-[#7C2D12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-[#C2785C]"
          >
            Mulai Membaca
          </button>
        </div>

        {/* Hairline reading depth indicator */}
        <div className="h-[2px] w-full bg-stone-200/70 dark:bg-stone-800/70">
          <div
            className="h-full origin-left bg-[#7C2D12] transition-transform duration-150 dark:bg-[#C2785C]"
            style={{ transform: `scaleX(${readProgress / 100})` }}
          />
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Hero Editorial Broadsheet Cover */}
        <section
          id="prolog"
          className="border-b border-stone-200 py-12 sm:py-16 lg:py-20 dark:border-stone-800"
        >
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-stone-500 dark:text-stone-400">
                  <span>{STORY_META.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>5 Bab</span>
                  <span aria-hidden="true">·</span>
                  <span>{STORY_META.totalReadTime}</span>
                </div>

                <h1 className="editorial-headline mt-6 font-display text-[clamp(2.4rem,4.5vw,3.9rem)] font-medium leading-[1.08] tracking-tight text-stone-950 dark:text-stone-50">
                  {STORY_META.title}
                </h1>

                <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600 sm:text-xl dark:text-stone-300">
                  {STORY_META.subtitle}
                </p>
              </div>

              <div className="mt-10 border-t border-stone-200 pt-6 dark:border-stone-800">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="text-sm">
                    <p className="font-medium text-stone-900 dark:text-stone-100">
                      Ditulis dari sudut pandang Raka
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-stone-500 dark:text-stone-400">
                      {STORY_META.yearSpan}
                    </p>
                  </div>

                  <div className="flex items-center gap-5">
                    <button
                      type="button"
                      onClick={handleStartReading}
                      className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap bg-[#7C2D12] px-5 py-2.5 text-sm font-medium text-stone-50 transition-colors hover:bg-[#66240E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:bg-[#C2785C] dark:text-stone-950 dark:hover:bg-[#D48C72]"
                    >
                      Baca Bab Pertama
                      <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialImage
                src={STORY_META.heroImage}
                alt="Meja sudut kedai kopi kayu dekat jendela kaca yang basah oleh hujan senja dengan dua gelas kopi setengah habis"
                caption={STORY_META.heroCaption}
                aspect="stretch"
                className="flex h-full flex-col"
              />
            </div>
          </div>
        </section>

        {/* Quiet Reading Preferences & Chapter Rail */}
        <section
          id="daftar-bab"
          aria-label="Pengaturan membaca dan daftar bab"
          className="border-b border-stone-200 py-6 dark:border-stone-800"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Chapter quick navigation */}
            <div className="flex flex-wrap items-center gap-2">
              {CHAPTERS.map((chapter, idx) => {
                const isActive =
                  readingMode === 'chapter' && activeChapterIdx === idx;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleSelectChapter(idx)}
                    className={`min-h-[40px] whitespace-nowrap shrink-0 border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] ${
                      isActive
                        ? 'border-stone-900 bg-stone-900 text-stone-50 dark:border-stone-100 dark:bg-stone-100 dark:text-stone-950'
                        : 'border-stone-200 bg-transparent text-stone-700 hover:border-stone-400 hover:text-stone-950 dark:border-stone-800 dark:text-stone-300 dark:hover:border-stone-600 dark:hover:text-stone-50'
                    }`}
                  >
                    <span className="mr-1.5 font-mono tabular-nums opacity-70">
                      {chapter.number}
                    </span>
                    Bab {chapter.roman}
                  </button>
                );
              })}
            </div>

            {/* Reading workspace controls */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Reading Mode */}
              <div
                role="group"
                aria-label="Mode tampilan cerita"
                className="inline-flex items-center border border-stone-200 bg-[#F4F0E8]/70 p-0.5 dark:border-stone-800 dark:bg-[#1B1916]"
              >
                <button
                  type="button"
                  onClick={() => setReadingMode('continuous')}
                  className={`min-h-[36px] whitespace-nowrap shrink-0 px-3 py-1 text-xs font-medium transition-colors ${
                    readingMode === 'continuous'
                      ? 'bg-[#FBF9F5] text-stone-950 shadow-2xs dark:bg-stone-800 dark:text-stone-100'
                      : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                  }`}
                >
                  Semua Bab
                </button>
                <button
                  type="button"
                  onClick={() => setReadingMode('chapter')}
                  className={`min-h-[36px] whitespace-nowrap shrink-0 px-3 py-1 text-xs font-medium transition-colors ${
                    readingMode === 'chapter'
                      ? 'bg-[#FBF9F5] text-stone-950 shadow-2xs dark:bg-stone-800 dark:text-stone-100'
                      : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                  }`}
                >
                  Per Bab
                </button>
              </div>

              {/* Font size */}
              <div
                role="group"
                aria-label="Ukuran huruf"
                className="inline-flex items-center border border-stone-200 bg-[#F4F0E8]/70 p-0.5 dark:border-stone-800 dark:bg-[#1B1916]"
              >
                {(['sm', 'md', 'lg'] as FontScale[]).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setFontScale(size)}
                    aria-label={
                      size === 'sm'
                        ? 'Huruf kecil'
                        : size === 'md'
                          ? 'Huruf sedang'
                          : 'Huruf besar'
                    }
                    className={`min-h-[36px] min-w-[36px] whitespace-nowrap shrink-0 px-2.5 py-1 text-xs font-medium transition-colors ${
                      fontScale === size
                        ? 'bg-[#FBF9F5] text-stone-950 shadow-2xs dark:bg-stone-800 dark:text-stone-100'
                        : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                    }`}
                  >
                    {size === 'sm' ? 'A-' : size === 'md' ? 'A' : 'A+'}
                  </button>
                ))}
              </div>

              {/* Theme toggle */}
              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 border border-stone-200 px-3.5 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950 dark:border-stone-800 dark:text-stone-300 dark:hover:border-stone-600 dark:hover:text-stone-50"
              >
                {darkMode ? (
                  <>
                    <Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Mode Kertas
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Mode Senja
                  </>
                )}
              </button>

              {/* Mobile-accessible saved quotes trigger */}
              <button
                type="button"
                onClick={() => setQuotesDrawerOpen(true)}
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 border border-stone-200 px-3.5 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950 md:hidden dark:border-stone-800 dark:text-stone-300 dark:hover:border-stone-600"
              >
                <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Kutipan ({savedQuotes.length})
              </button>
            </div>
          </div>
        </section>

        {/* Asymmetric Reading Canvas (70% Main Narrative / 30% Margin Notes) */}
        <div id="ruang-baca" className="divide-y divide-stone-200 dark:divide-stone-800">
          {visibleChapters.map((chapter) => (
            <article
              key={chapter.id}
              id={chapter.id}
              className="scroll-mt-24 py-14 sm:py-20"
            >
              {/* Chapter Header */}
              <header className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-stone-500 dark:text-stone-400">
                  <span className="font-medium text-[#7C2D12] dark:text-[#E2A890]">
                    Bab {chapter.number}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>{chapter.timeline}</span>
                  <span aria-hidden="true">·</span>
                  <span>{chapter.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{chapter.readTime}</span>
                </div>

                <h2 className="editorial-headline mt-4 font-display text-3xl font-medium leading-tight text-stone-950 sm:text-4xl dark:text-stone-50">
                  {chapter.title}
                </h2>
                <p className="mt-3 text-base italic leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
                  {chapter.subtitle}
                </p>
              </header>

              {/* 70/30 Editorial Grid */}
              <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
                {/* Main Story Column */}
                <div className="lg:col-span-8">
                  {chapter.figure && (
                    <EditorialImage
                      src={chapter.figure.src}
                      alt={chapter.figure.alt}
                      caption={chapter.figure.caption}
                      figureNumber={chapter.figure.figureNumber}
                      aspect={chapter.figure.aspect}
                      className="mb-10"
                    />
                  )}

                  <div className={`max-w-[68ch] space-y-6 ${proseSizeClass}`}>
                    {chapter.paragraphs.map((paragraph, pIdx) => {
                      const saved = isQuoteSaved(paragraph.id);

                      if (paragraph.isPullQuote) {
                        return (
                          <div
                            key={paragraph.id}
                            className="my-10 border-y border-stone-300/90 py-8 dark:border-stone-700/80"
                          >
                            <blockquote className="font-display text-xl italic leading-relaxed text-stone-900 sm:text-2xl dark:text-stone-100">
                              “{paragraph.text}”
                            </blockquote>
                            {paragraph.quotable && (
                              <div className="mt-4">
                                <button
                                  type="button"
                                  onClick={() =>
                                    toggleSaveQuote(chapter, paragraph.id, paragraph.text)
                                  }
                                  className={`inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium transition-colors ${
                                    saved
                                      ? 'text-[#7C2D12] dark:text-[#E2A890]'
                                      : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                                  }`}
                                >
                                  <Bookmark
                                    className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`}
                                    aria-hidden="true"
                                  />
                                  {saved ? 'Tersimpan di kutipan' : 'Simpan kutipan'}
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      }

                      return (
                        <div key={paragraph.id} className="group">
                          <p
                            className={`${
                              pIdx === 0 ? 'drop-cap' : ''
                            } ${
                              paragraph.isDialogue
                                ? 'text-stone-900 dark:text-stone-100'
                                : 'text-stone-800 dark:text-stone-200/95'
                            }`}
                          >
                            {paragraph.text}
                          </p>
                          {paragraph.quotable && (
                            <div className="mt-2">
                              <button
                                type="button"
                                onClick={() =>
                                  toggleSaveQuote(chapter, paragraph.id, paragraph.text)
                                }
                                className={`inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap text-xs transition-colors ${
                                  saved
                                    ? 'font-medium text-[#7C2D12] dark:text-[#E2A890]'
                                    : 'text-stone-400 hover:text-stone-800 dark:text-stone-500 dark:hover:text-stone-200'
                                }`}
                              >
                                <Bookmark
                                  className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`}
                                  aria-hidden="true"
                                />
                                {saved ? 'Kutipan tersimpan' : 'Simpan kalimat ini'}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Interactive Story Artifacts */}
                  {chapter.artifactType === 'dialogue-subtext' && (
                    <DialogueSubtextArtifact />
                  )}
                  {chapter.artifactType === 'plans-ledger' && (
                    <SharedPlansLedger />
                  )}
                  {chapter.artifactType === 'wedding-envelope' && (
                    <WeddingEnvelopeArtifact />
                  )}
                </div>

                {/* Margin Notes Column (30%) */}
                <aside
                  aria-label={`Catatan tepi Bab ${chapter.roman}`}
                  className="lg:col-span-4"
                >
                  <div className="space-y-8 border-t border-stone-200 pt-6 lg:sticky lg:top-24 lg:border-t-0 lg:border-l lg:border-stone-200/80 lg:pt-0 lg:pl-8 dark:border-stone-800 lg:dark:border-stone-800/80">
                    {chapter.marginNotes.map((note) => (
                      <div key={note.id} className="space-y-2">
                        <p className="font-mono text-[11px] tracking-wide text-stone-500 dark:text-stone-400">
                          {note.label}
                        </p>
                        <h3 className="font-display text-lg font-medium text-stone-900 dark:text-stone-100">
                          {note.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                          {note.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </aside>
              </div>
            </article>
          ))}
        </div>

        {/* Chapter-by-chapter navigation bar when in focused Per Bab mode */}
        {readingMode === 'chapter' && (
          <nav
            aria-label="Navigasi antar bab"
            className="flex items-center justify-between gap-4 border-t border-stone-200 py-8 dark:border-stone-800"
          >
            <button
              type="button"
              disabled={activeChapterIdx === 0}
              onClick={() => handleSelectChapter(activeChapterIdx - 1)}
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap border border-stone-300 px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:border-stone-900 disabled:cursor-not-allowed disabled:opacity-40 dark:border-stone-700 dark:text-stone-200 dark:hover:border-stone-300"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              Bab Sebelumnya
            </button>

            <span className="font-mono text-xs tabular-nums text-stone-500 dark:text-stone-400">
              Bab {activeChapterIdx + 1} dari {CHAPTERS.length}
            </span>

            <button
              type="button"
              disabled={activeChapterIdx === CHAPTERS.length - 1}
              onClick={() => handleSelectChapter(activeChapterIdx + 1)}
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap bg-stone-900 px-4 py-2 text-sm font-medium text-stone-50 transition-colors hover:bg-[#7C2D12] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-[#C2785C]"
            >
              Bab Berikutnya
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </nav>
        )}

        {/* Hidden Epilogue — Nadia's Perspective */}
        {showEpilogueSection && (
          <section
            id="epilog"
            className="scroll-mt-24 border-t border-stone-200 py-16 sm:py-20 dark:border-stone-800"
          >
            <div className="mx-auto max-w-3xl border border-stone-200 bg-[#F4F0E8]/75 p-7 sm:p-12 dark:border-stone-800 dark:bg-[#1B1916]">
              <p className="font-mono text-xs tracking-wide text-stone-500 dark:text-stone-400">
                {NADIA_EPILOGUE.kicker}
              </p>
              <h2 className="editorial-headline mt-3 font-display text-2xl font-medium text-stone-950 sm:text-3xl dark:text-stone-50">
                {NADIA_EPILOGUE.title}
              </h2>

              {!showEpilogue ? (
                <div className="mt-5 space-y-6">
                  <p className="text-base leading-relaxed text-stone-600 dark:text-stone-300">
                    Setelah Raka pulang dari pendopo hari itu, ada satu sisi cerita yang tidak pernah ia dengar secara utuh—tentang alasan mengapa Nadia pernah bertanya soal pernikahan, dan mengapa ia akhirnya memilih melangkah bersama orang lain.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowEpilogue(true)}
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap bg-[#7C2D12] px-5 py-2.5 text-sm font-medium text-stone-50 transition-colors hover:bg-[#66240E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:bg-[#C2785C] dark:text-stone-950 dark:hover:bg-[#D48C72]"
                  >
                    <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Baca dari Sudut Pandang Nadia
                  </button>
                </div>
              ) : (
                <div className="mt-6">
                  <p className="font-mono text-xs text-stone-500 dark:text-stone-400">
                    {NADIA_EPILOGUE.date}
                  </p>
                  <div
                    className={`mt-6 space-y-5 border-t border-stone-200/90 pt-6 dark:border-stone-800 ${proseSizeClass} text-stone-800 dark:text-stone-200`}
                  >
                    {NADIA_EPILOGUE.paragraphs.map((text, idx) => (
                      <p key={idx} className={idx === 0 ? 'drop-cap' : ''}>
                        {text}
                      </p>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200/90 pt-5 dark:border-stone-800">
                    <span className="font-display text-base italic text-stone-600 dark:text-stone-400">
                      — Nadia Kirana
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowEpilogue(false)}
                      className="min-h-[38px] whitespace-nowrap text-xs text-stone-500 underline-offset-4 hover:text-stone-900 hover:underline dark:text-stone-400 dark:hover:text-stone-100"
                    >
                      Tutup surat
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="mt-8 border-t border-stone-200 py-10 dark:border-stone-800">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-display text-base font-medium text-stone-900 dark:text-stone-100">
              {STORY_META.title}
            </p>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              Ruang Cerita By FRHN · 5 Bab &amp; 1 Epilog · Disimpan lokal di perangkatmu
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-stone-600 dark:text-stone-400">
            <button
              type="button"
              onClick={() => setQuotesDrawerOpen(true)}
              className="min-h-[40px] whitespace-nowrap underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:hover:text-stone-100"
            >
              Lihat Kutipan Tersimpan ({savedQuotes.length})
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:hover:text-stone-100"
            >
              <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Kembali ke Atas
            </button>
          </div>
        </div>
      </footer>

      <SavedQuotesDrawer
        isOpen={quotesDrawerOpen}
        onClose={() => setQuotesDrawerOpen(false)}
        quotes={savedQuotes}
        onRemoveQuote={(id) =>
          setSavedQuotes((prev) => prev.filter((item) => item.id !== id))
        }
      />
    </div>
  );
}
