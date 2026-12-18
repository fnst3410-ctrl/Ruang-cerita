import { useState } from 'react';
import { Bookmark, Check, Copy, Trash2, X } from 'lucide-react';

export interface SavedQuote {
  id: string;
  chapterTitle: string;
  chapterRoman: string;
  text: string;
}

interface SavedQuotesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  quotes: SavedQuote[];
  onRemoveQuote: (id: string) => void;
}

export function SavedQuotesDrawer({
  isOpen,
  onClose,
  quotes,
  onRemoveQuote,
}: SavedQuotesDrawerProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = async (quote: SavedQuote) => {
    try {
      await navigator.clipboard.writeText(
        `${quote.text} — Pertanyaan di Ujung Sore (Bab ${quote.chapterRoman})`
      );
      setCopiedId(quote.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Kutipan tersimpan"
      className="fixed inset-0 z-50 flex justify-end bg-stone-950/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-stone-200 bg-[#FBF9F5] p-6 shadow-xl dark:border-stone-800 dark:bg-[#141311]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-200 pb-4 dark:border-stone-800">
          <div>
            <p className="font-mono text-xs text-stone-500 dark:text-stone-400">
              Catatan Pembaca · {quotes.length} tersimpan
            </p>
            <h2 className="mt-0.5 font-display text-2xl font-medium text-stone-900 dark:text-stone-100">
              Kutipan Pilihanmu
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel kutipan"
            className="inline-flex h-10 w-10 items-center justify-center border border-stone-200 text-stone-700 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:border-stone-800 dark:text-stone-300 dark:hover:bg-stone-800"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 flex-1 overflow-y-auto pr-1">
          {quotes.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <Bookmark
                className="h-6 w-6 text-stone-400 dark:text-stone-500"
                aria-hidden="true"
              />
              <p className="mt-4 font-display text-lg text-stone-800 dark:text-stone-200">
                Belum ada kutipan tersimpan
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-stone-500 dark:text-stone-400">
                Tekan tombol “Simpan kutipan” pada kalimat yang paling membekas saat membaca cerita.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-stone-200 dark:divide-stone-800">
              {quotes.map((q) => (
                <li key={q.id} className="py-5 first:pt-1">
                  <p className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                    Bab {q.chapterRoman} · {q.chapterTitle}
                  </p>
                  <p className="mt-2 text-[15px] italic leading-relaxed text-stone-800 dark:text-stone-200">
                    {q.text}
                  </p>
                  <div className="mt-3 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleCopy(q)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-stone-600 transition-colors hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
                    >
                      {copiedId === q.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#7C2D12] dark:text-[#E2A890]" aria-hidden="true" />
                          Disalin
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Salin
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveQuote(q.id)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs text-stone-500 transition-colors hover:text-[#7C2D12] dark:text-stone-400 dark:hover:text-[#E2A890]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Hapus
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
