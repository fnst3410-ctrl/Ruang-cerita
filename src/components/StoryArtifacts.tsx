import { useState } from 'react';
import { Check, Eye, MailOpen, MessageSquare, X } from 'lucide-react';
import {
  DIALOGUE_SUBTEXT_EXCHANGES,
  SHARED_PLANS_LEDGER,
  WEDDING_INVITATION,
} from '../data/storyData';

export function DialogueSubtextArtifact() {
  const [layer, setLayer] = useState<'spoken' | 'unspoken'>('spoken');

  return (
    <section
      aria-label="Arsip percakapan sore bulan Oktober"
      className="my-10 border border-stone-200 bg-[#F4F0E8]/75 p-6 sm:p-8 dark:border-stone-800 dark:bg-[#1B1916]"
    >
      <div className="flex flex-col gap-4 border-b border-stone-200/90 pb-5 sm:flex-row sm:items-end sm:justify-between dark:border-stone-800">
        <div>
          <p className="font-mono text-xs tracking-wide text-stone-500 dark:text-stone-400">
            Arsip Percakapan · 14 Oktober 2022
          </p>
          <h4 className="mt-1 font-display text-xl font-medium text-stone-900 dark:text-stone-100">
            Antara yang Terucap dan yang Disimpan
          </h4>
        </div>

        <div
          role="tablist"
          aria-label="Pilih lapisan percakapan"
          className="inline-flex shrink-0 items-center gap-1 border border-stone-300/80 bg-[#FBF9F5] p-1 dark:border-stone-700 dark:bg-[#141311]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={layer === 'spoken'}
            onClick={() => setLayer('spoken')}
            className={`min-h-[38px] whitespace-nowrap shrink-0 px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:focus-visible:outline-[#C2785C] ${
              layer === 'spoken'
                ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            Yang Terucap
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={layer === 'unspoken'}
            onClick={() => setLayer('unspoken')}
            className={`min-h-[38px] whitespace-nowrap shrink-0 px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:focus-visible:outline-[#C2785C] ${
              layer === 'unspoken'
                ? 'bg-[#7C2D12] text-stone-50 dark:bg-[#C2785C] dark:text-stone-950'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            Yang Disimpan di Hati
          </button>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {DIALOGUE_SUBTEXT_EXCHANGES.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-1 gap-2 border-b border-stone-200/70 pb-5 last:border-b-0 last:pb-0 sm:grid-cols-[120px_1fr] dark:border-stone-800/80"
          >
            <div className="flex items-baseline gap-2 sm:flex-col sm:gap-0.5">
              <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                {item.speaker}
              </span>
              <span className="font-mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
                {item.time}
              </span>
            </div>
            <div>
              {layer === 'spoken' ? (
                <p className="text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
                  {item.spoken}
                </p>
              ) : (
                <div className="space-y-2">
                  <p className="text-[15px] italic leading-relaxed text-[#7C2D12] dark:text-[#E2A890]">
                    {item.unspoken}
                  </p>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    Kalimat aslinya: {item.spoken}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SharedPlansLedger() {
  const [viewMode, setViewMode] = useState<'compare' | 'together' | 'wedding'>('compare');

  return (
    <section
      aria-label="Catatan rencana pernikahan yang pernah dibuat bersama"
      className="my-10 border border-stone-200 bg-[#F4F0E8]/75 p-6 sm:p-8 dark:border-stone-800 dark:bg-[#1B1916]"
    >
      <div className="flex flex-col gap-4 border-b border-stone-200/90 pb-5 sm:flex-row sm:items-end sm:justify-between dark:border-stone-800">
        <div>
          <p className="font-mono text-xs tracking-wide text-stone-500 dark:text-stone-400">
            Catatan Ponsel · Hal-Hal Kecil Sebelum Sah
          </p>
          <h4 className="mt-1 font-display text-xl font-medium text-stone-900 dark:text-stone-100">
            Tiga Hal yang Terwujud, Satu yang Berubah
          </h4>
        </div>

        <div
          role="tablist"
          aria-label="Tampilan daftar rencana"
          className="inline-flex shrink-0 items-center gap-1 border border-stone-300/80 bg-[#FBF9F5] p-1 dark:border-stone-700 dark:bg-[#141311]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'compare'}
            onClick={() => setViewMode('compare')}
            className={`min-h-[38px] whitespace-nowrap shrink-0 px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] ${
              viewMode === 'compare'
                ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            Bandingkan
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'together'}
            onClick={() => setViewMode('together')}
            className={`min-h-[38px] whitespace-nowrap shrink-0 px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] ${
              viewMode === 'together'
                ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            Saat Masih Kita
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'wedding'}
            onClick={() => setViewMode('wedding')}
            className={`min-h-[38px] whitespace-nowrap shrink-0 px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] ${
              viewMode === 'wedding'
                ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
            }`}
          >
            November 2025
          </button>
        </div>
      </div>

      <div className="mt-5 divide-y divide-stone-200/80 dark:divide-stone-800">
        {SHARED_PLANS_LEDGER.map((item, idx) => (
          <div key={item.id} className="py-4 first:pt-2 last:pb-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs tabular-nums text-stone-400 dark:text-stone-500">
                  0{idx + 1}
                </span>
                <h5 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                  {item.detail}
                </h5>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                  item.cameTrue
                    ? 'text-stone-600 dark:text-stone-300'
                    : 'text-[#7C2D12] dark:text-[#E2A890]'
                }`}
              >
                {item.cameTrue ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Sesuai rencana
                  </>
                ) : (
                  <>
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    Bukan namaku
                  </>
                )}
              </span>
            </div>

            <div
              className={`mt-2.5 grid gap-4 pl-7 ${
                viewMode === 'compare' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {(viewMode === 'compare' || viewMode === 'together') && (
                <div>
                  <p className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                    Rencana Oktober 2022
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    {item.whenTogether}
                  </p>
                </div>
              )}

              {(viewMode === 'compare' || viewMode === 'wedding') && (
                <div>
                  <p className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                    Kenyataan November 2025
                  </p>
                  <p
                    className={`mt-1 text-sm leading-relaxed ${
                      item.cameTrue
                        ? 'text-stone-700 dark:text-stone-300'
                        : 'font-medium text-[#7C2D12] dark:text-[#E2A890]'
                    }`}
                  >
                    {item.onHerWeddingDay}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function WeddingEnvelopeArtifact() {
  const [isOpened, setIsOpened] = useState(false);
  const [activeTab, setActiveTab] = useState<'card' | 'message'>('card');

  return (
    <section
      aria-label="Undangan pernikahan Nadia dan Bima"
      className="my-10 border border-stone-200 bg-[#F4F0E8]/85 p-6 sm:p-10 dark:border-stone-800 dark:bg-[#1B1916]"
    >
      {!isOpened ? (
        <div className="mx-auto max-w-lg py-6 text-center">
          <p className="font-mono text-xs tracking-wide text-stone-500 dark:text-stone-400">
            Kiriman Kurir · 26 Oktober 2025
          </p>
          <div className="mt-5 border border-stone-300/90 bg-[#FBF9F5] px-6 py-8 dark:border-stone-700 dark:bg-[#141311]">
            <p className="text-xs text-stone-500 dark:text-stone-400">Kepada Yth.</p>
            <p className="mt-1.5 font-display text-2xl font-medium text-stone-900 dark:text-stone-100">
              {WEDDING_INVITATION.guestName}
            </p>
            <p className="mt-1 text-xs italic text-stone-500 dark:text-stone-400">
              Di tempat
            </p>

            <div className="my-6 h-px w-full bg-stone-200 dark:bg-stone-800" />

            <button
              type="button"
              onClick={() => setIsOpened(true)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap bg-[#7C2D12] px-6 py-2.5 text-sm font-medium text-stone-50 transition-colors hover:bg-[#66240E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:bg-[#C2785C] dark:text-stone-950 dark:hover:bg-[#D48C72]"
            >
              <MailOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              Buka Amplop Undangan
            </button>
          </div>
          <p className="mt-4 text-xs text-stone-500 dark:text-stone-400">
            Segel lilin perunggu masih utuh. Sentuh untuk membaca isi undangan dan pesan terakhir Nadia.
          </p>
        </div>
      ) : (
        <div>
          <div className="flex flex-col gap-4 border-b border-stone-200/90 pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-stone-800">
            <div
              role="tablist"
              aria-label="Isi kiriman Nadia"
              className="inline-flex shrink-0 items-center gap-1 border border-stone-300/80 bg-[#FBF9F5] p-1 dark:border-stone-700 dark:bg-[#141311]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'card'}
                onClick={() => setActiveTab('card')}
                className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] ${
                  activeTab === 'card'
                    ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                    : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                }`}
              >
                <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Kartu Undangan
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'message'}
                onClick={() => setActiveTab('message')}
                className={`inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] ${
                  activeTab === 'message'
                    ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                    : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Pesan Terakhir Nadia
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsOpened(false)}
              className="min-h-[38px] self-start whitespace-nowrap shrink-0 text-xs text-stone-500 underline-offset-4 hover:text-stone-900 hover:underline sm:self-auto dark:text-stone-400 dark:hover:text-stone-100"
            >
              Lipat kembali
            </button>
          </div>

          {activeTab === 'card' ? (
            <div className="mx-auto mt-6 max-w-xl border border-stone-300/80 bg-[#FBF9F5] px-6 py-8 text-center sm:px-10 sm:py-10 dark:border-stone-700 dark:bg-[#141311]">
              <p className="font-mono text-[11px] tracking-widest text-stone-500 dark:text-stone-400">
                UNDANGAN PERNIKAHAN
              </p>
              <p className="mt-4 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan akad nikah dan ramah tamah pernikahan:
              </p>

              <h4 className="editorial-headline mt-6 font-display text-3xl font-medium text-stone-900 sm:text-4xl dark:text-stone-100">
                {WEDDING_INVITATION.couple}
              </h4>

              <div className="mt-4 space-y-1 text-xs text-stone-500 dark:text-stone-400">
                <p>{WEDDING_INVITATION.parentsBride}</p>
                <p>{WEDDING_INVITATION.parentsGroom}</p>
              </div>

              <div className="my-6 h-px w-24 mx-auto bg-stone-300 dark:bg-stone-700" />

              <div className="space-y-1.5 text-sm text-stone-800 dark:text-stone-200">
                <p className="font-semibold">{WEDDING_INVITATION.date}</p>
                <p className="font-mono text-xs tabular-nums text-stone-600 dark:text-stone-400">
                  {WEDDING_INVITATION.akadTime}
                </p>
                <p className="font-mono text-xs tabular-nums text-stone-600 dark:text-stone-400">
                  {WEDDING_INVITATION.receptionTime}
                </p>
                <p className="pt-2 text-xs text-stone-600 dark:text-stone-400">
                  {WEDDING_INVITATION.venue}
                </p>
              </div>
            </div>
          ) : (
            <div className="mx-auto mt-6 max-w-xl border border-stone-300/80 bg-[#FBF9F5] p-6 sm:p-8 dark:border-stone-700 dark:bg-[#141311]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-200 pb-3 dark:border-stone-800">
                <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                  Nadia Kirana
                </span>
                <span className="font-mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
                  {WEDDING_INVITATION.accompanyingMessage.sentAt}
                </span>
              </div>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
                {WEDDING_INVITATION.accompanyingMessage.lines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
              <p className="mt-5 font-mono text-[11px] text-stone-500 dark:text-stone-400">
                Dibaca pukul 21.16 WIB · Dibalas 20 menit kemudian: “Selamat ya, Nad. Insyaallah aku datang.”
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
