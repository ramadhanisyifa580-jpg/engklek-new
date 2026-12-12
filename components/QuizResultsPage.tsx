import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FlaskConical,
  MessageCircleHeart,
  Play,
  RotateCcw,
  Search,
  Star,
  Trash2,
} from 'lucide-react';
import { TOTAL_TILES } from '../data/challenges';
import { createDefaultCharacter } from '../data/customization';
import { ChildQuizReport, QuizDomain, SoundSettings } from '../types/game';
import { playClickSound } from '../utils/audio';
import {
  DOMAIN_TOTALS,
  getChildAppreciationPredicate,
  getChildDomainStats,
  getFirstTryCount,
} from '../utils/quizResultsStorage';
import { AvatarSVG } from './AvatarSVG';
import { SpeakButton } from './Illustrations';
import { BatikMotifIconSVG } from './MiniGameIllustrations';

interface QuizResultsPageProps {
  reports: ChildQuizReport[];
  backLabel: string;
  onBack: () => void;
  onStartNewGame: () => void;
  onClearHistory: () => void;
  soundSettings: SoundSettings;
}

type StatusFilter = 'all' | 'finished' | 'in_progress';
type DomainFilter = 'all' | QuizDomain;

function formatDateTimeId(iso: string): string {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return 'Baru saja';
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(d);
  } catch {
    return 'Baru saja';
  }
}

export const QuizResultsPage: React.FC<QuizResultsPageProps> = ({
  reports,
  backLabel,
  onBack,
  onStartNewGame,
  onClearHistory,
  soundSettings,
}) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(() => reports[0]?.id ?? null);
  const [confirmClear, setConfirmClear] = useState(false);

  const sortedReports = useMemo(() => {
    return [...reports].sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }, [reports]);

  const filteredReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sortedReports.filter((r) => {
      if (statusFilter === 'finished' && !r.finished) return false;
      if (statusFilter === 'in_progress' && r.finished) return false;
      if (q && !r.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [sortedReports, statusFilter, searchQuery]);

  const activeReport = useMemo(() => {
    if (filteredReports.length === 0) return null;
    const found = filteredReports.find((r) => r.id === selectedId);
    return found ?? filteredReports[0];
  }, [filteredReports, selectedId]);

  const summary = useMemo(() => {
    const totalChildren = sortedReports.length;
    const totalQuizzes = sortedReports.reduce((acc, r) => acc + r.quizResults.length, 0);
    const totalStars = sortedReports.reduce((acc, r) => acc + r.stars, 0);
    const totalFirstTry = sortedReports.reduce((acc, r) => acc + getFirstTryCount(r), 0);
    const firstTryPct = totalQuizzes > 0 ? Math.round((totalFirstTry / totalQuizzes) * 100) : 0;
    return { totalChildren, totalQuizzes, totalStars, totalFirstTry, firstTryPct };
  }, [sortedReports]);

  const activeDomainStats = useMemo(() => {
    if (!activeReport) return null;
    return getChildDomainStats(activeReport);
  }, [activeReport]);

  const activeQuizItems = useMemo(() => {
    if (!activeReport) return [];
    const sorted = [...activeReport.quizResults].sort((a, b) => a.tileNumber - b.tileNumber);
    if (domainFilter === 'all') return sorted;
    return sorted.filter((q) => q.domain === domainFilter);
  }, [activeReport, domainFilter]);

  const overviewSpeech =
    summary.totalChildren === 0
      ? 'Belum ada anak yang menyelesaikan kuis. Ayo mulai bermain engklek untuk mengumpulkan hasil belajar!'
      : `Saat ini ada ${summary.totalChildren} anak yang sudah mengerjakan kuis, dengan total ${summary.totalQuizzes} tantangan selesai dan ${summary.totalStars} bintang terkumpul.`;

  const activeSpeech = activeReport
    ? `${activeReport.name} sudah menyelesaikan ${activeReport.quizResults.length} dari ${TOTAL_TILES} kuis, mengumpulkan ${activeReport.stars} bintang, dan mendapatkan predikat ${getChildAppreciationPredicate(activeReport)}.`
    : overviewSpeech;

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-amber-50/40 to-emerald-50 py-6 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-amber-200/80 pb-4">
          <button
            type="button"
            onClick={() => {
              playClickSound(soundSettings);
              onBack();
            }}
            className="inline-flex items-center gap-2 rounded-2xl bg-white hover:bg-slate-100 border border-slate-300 px-4 py-2.5 font-display font-bold text-slate-800 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>{backLabel}</span>
          </button>

          <div className="text-center">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Hasil Kuis Anak
            </h1>
            <p className="text-xs sm:text-sm font-medium text-slate-600">
              Rekap tantangan budaya, STEAM, dan berbahasa santun yang sudah diselesaikan
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <SpeakButton text={activeSpeech} label="Bacakan" />
          </div>
        </header>

        {/* Empty State */}
        {sortedReports.length === 0 ? (
          <section className="rounded-3xl bg-white border-2 border-amber-200 shadow-sm p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-5">
            <div className="flex justify-center">
              <AvatarSVG config={createDefaultCharacter(0)} size={120} mood="encouraging" />
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Belum Ada Hasil Kuis Anak
              </h2>
              <p className="text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                Setiap anak yang menyelesaikan tantangan di papan engklek akan langsung tercatat hasil kuis dan bintangnya di halaman ini.
              </p>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  playClickSound(soundSettings);
                  onStartNewGame();
                }}
                className="inline-flex items-center gap-2.5 rounded-3xl bg-emerald-500 hover:bg-emerald-600 text-white font-display text-xl font-bold px-8 py-4 shadow-[0_5px_0_#15803d] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer whitespace-nowrap"
              >
                <Play className="w-6 h-6 fill-current" />
                <span>MULAI BERMAIN</span>
              </button>
            </div>
          </section>
        ) : (
          <>
            {/* 4-Column Summary Strip */}
            <section
              aria-label="Ringkasan hasil seluruh anak"
              className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
            >
              <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5">
                <div className="text-xs sm:text-sm font-semibold text-slate-500">
                  Anak Sudah Mengerjakan
                </div>
                <div className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                  {summary.totalChildren} Anak
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5">
                <div className="text-xs sm:text-sm font-semibold text-slate-500">
                  Total Kuis Diselesaikan
                </div>
                <div className="mt-1 font-display text-2xl sm:text-3xl font-bold text-emerald-700 tabular-nums">
                  {summary.totalQuizzes} Kuis
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5">
                <div className="text-xs sm:text-sm font-semibold text-slate-500">
                  Total Bintang Terkumpul
                </div>
                <div className="mt-1 flex items-center gap-1.5 font-display text-2xl sm:text-3xl font-bold text-amber-600 tabular-nums">
                  <Star className="w-6 h-6 text-amber-500 fill-amber-400 shrink-0" />
                  <span>{summary.totalStars}</span>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5">
                <div className="text-xs sm:text-sm font-semibold text-slate-500">
                  Langsung Benar
                </div>
                <div className="mt-1 font-display text-2xl sm:text-3xl font-bold text-sky-700 tabular-nums">
                  {summary.firstTryPct}%{' '}
                  <span className="text-sm font-sans font-semibold text-slate-500">
                    ({summary.totalFirstTry}/{summary.totalQuizzes})
                  </span>
                </div>
              </div>
            </section>

            {/* Filter & Search Toolbar */}
            <section className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-3 sm:p-4">
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-fit">
                {(
                  [
                    { id: 'all', label: `Semua Anak (${sortedReports.length})` },
                    {
                      id: 'finished',
                      label: `Sudah Finish (${sortedReports.filter((r) => r.finished).length})`,
                    },
                    {
                      id: 'in_progress',
                      label: `Masih Bermain (${sortedReports.filter((r) => !r.finished).length})`,
                    },
                  ] as { id: StatusFilter; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      playClickSound(soundSettings);
                      setStatusFilter(tab.id);
                    }}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      statusFilter === tab.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 sm:w-56">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari nama anak..."
                    aria-label="Cari nama anak"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white pl-9 pr-3 py-2 text-sm font-medium text-slate-900"
                  />
                </div>

                {!confirmClear ? (
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound(soundSettings);
                      setConfirmClear(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 px-3.5 py-2 text-xs sm:text-sm font-bold text-rose-700 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Hapus Riwayat</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5 bg-rose-50 border border-rose-300 rounded-xl px-3 py-1.5">
                    <span className="text-xs font-bold text-rose-800 whitespace-nowrap">
                      Hapus semua?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound(soundSettings);
                        onClearHistory();
                        setConfirmClear(false);
                        setSelectedId(null);
                      }}
                      className="rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-2.5 py-1 cursor-pointer whitespace-nowrap"
                    >
                      Ya, Hapus
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-bold px-2.5 py-1 cursor-pointer whitespace-nowrap"
                    >
                      Batal
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* Two-Zone Master-Detail View */}
            {filteredReports.length === 0 ? (
              <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center space-y-2">
                <p className="font-display text-lg font-bold text-slate-800">
                  Tidak ada anak yang cocok dengan pencarian atau filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter('all');
                    setSearchQuery('');
                  }}
                  className="text-sm font-bold text-emerald-700 hover:underline cursor-pointer"
                >
                  Tampilkan Semua Anak
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Zone: List of Children */}
                <aside className="lg:col-span-5 space-y-3">
                  <div className="flex items-center justify-between px-1">
                    <h2 className="font-display text-lg font-bold text-slate-800">
                      Daftar Anak ({filteredReports.length})
                    </h2>
                    <span className="text-xs font-medium text-slate-500">
                      Ketuk nama untuk lihat rincian
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {filteredReports.map((report) => {
                      const isSelected = activeReport?.id === report.id;
                      const doneCount = report.quizResults.length;
                      const progressPct = Math.min(
                        100,
                        Math.round((doneCount / TOTAL_TILES) * 100)
                      );
                      const firstTry = getFirstTryCount(report);

                      return (
                        <button
                          key={report.id}
                          type="button"
                          onClick={() => {
                            playClickSound(soundSettings);
                            setSelectedId(report.id);
                            setDomainFilter('all');
                          }}
                          className={`w-full text-left rounded-2xl p-4 transition-all cursor-pointer border-2 ${
                            isSelected
                              ? 'bg-white border-emerald-500 shadow-md'
                              : 'bg-white/90 hover:bg-white border-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-3.5">
                            <div
                              className="rounded-2xl p-1 bg-slate-50 border-2 shrink-0"
                              style={{ borderColor: report.markerColor || '#F59E0B' }}
                            >
                              <AvatarSVG
                                config={report.character}
                                size={56}
                                mood={report.finished ? 'cheering' : 'happy'}
                              />
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <h3 className="font-display text-lg font-bold text-slate-900 truncate">
                                  {report.name}
                                </h3>
                                <div className="flex items-center gap-1 font-display text-base font-bold text-amber-600 tabular-nums shrink-0">
                                  <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                                  <span>{report.stars}</span>
                                </div>
                              </div>

                              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-slate-600 tabular-nums">
                                <span>
                                  {doneCount}/{TOTAL_TILES} Kuis
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{firstTry} Langsung Benar</span>
                                <span aria-hidden="true">·</span>
                                <span
                                  className={
                                    report.finished ? 'text-emerald-700 font-semibold' : 'text-sky-700'
                                  }
                                >
                                  {report.finished ? 'Sudah Finish' : 'Masih Bermain'}
                                </span>
                              </div>

                              <div className="mt-2.5 flex items-center gap-2">
                                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-emerald-500 rounded-full transition-all"
                                    style={{ width: `${progressPct}%` }}
                                  />
                                </div>
                                <span className="text-xs font-bold text-slate-500 tabular-nums w-9 text-right">
                                  {progressPct}%
                                </span>
                              </div>

                              <div className="mt-1.5 text-[11px] text-slate-400">
                                Terakhir aktif: {formatDateTimeId(report.updatedAt)}
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </aside>

                {/* Right Zone: Selected Child's Detailed Quiz Results */}
                {activeReport && activeDomainStats && (
                  <section className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 shadow-sm p-5 sm:p-6 space-y-6">
                    {/* Child Profile Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
                      <div className="flex items-center gap-4 min-w-0">
                        <div
                          className="rounded-3xl p-2 bg-amber-50/70 border-2 shrink-0"
                          style={{ borderColor: activeReport.markerColor || '#F59E0B' }}
                        >
                          <AvatarSVG
                            config={activeReport.character}
                            size={82}
                            mood={activeReport.finished ? 'cheering' : 'happy'}
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-orange-600">
                            {getChildAppreciationPredicate(activeReport)}
                          </div>
                          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 truncate">
                            {activeReport.name}
                          </h2>
                          <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-slate-600 tabular-nums">
                            <span>
                              {activeReport.quizResults.length} / {TOTAL_TILES} Kuis Selesai
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{activeReport.stars} Bintang</span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {getFirstTryCount(activeReport)} Langsung Benar
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0">
                        <SpeakButton text={activeSpeech} label="Dengarkan Hasil" />
                      </div>
                    </div>

                    {/* 3 Domain Mastery Progress */}
                    <div className="space-y-3">
                      <h3 className="font-display text-base font-bold text-slate-800">
                        Capaian Tiap Aspek Belajar
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-3.5 space-y-2">
                          <div className="flex items-center justify-between gap-2 text-amber-950">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                              <Compass className="w-4 h-4 text-amber-600 shrink-0" />
                              <span>Budaya Nusantara</span>
                            </span>
                            <span className="font-display text-sm font-bold tabular-nums">
                              {activeDomainStats['Budaya Nusantara']}/{DOMAIN_TOTALS['Budaya Nusantara']}
                            </span>
                          </div>
                          <div className="h-2 bg-amber-200/60 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-amber-500 rounded-full"
                              style={{
                                width: `${Math.round(
                                  (activeDomainStats['Budaya Nusantara'] /
                                    DOMAIN_TOTALS['Budaya Nusantara']) *
                                    100
                                )}%`,
                              }}
                            />
                          </div>
                        </div>

                        <div className="rounded-2xl bg-sky-50/70 border border-sky-200 p-3.5 space-y-2">
                          <div className="flex items-center justify-between gap-2 text-sky-950">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                              <FlaskConical className="w-4 h-4 text-sky-600 shrink-0" />
                              <span>STEAM & Motorik</span>
                            </span>
                            <span className="font-display text-sm font-bold tabular-nums">
                              {activeDomainStats['STEAM & Motorik']}/{DOMAIN_TOTALS['STEAM & Motorik']}
                            </span>
                          </div>
                          <div className="h-2 bg-sky-200/60 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-sky-500 rounded-full"
                              style={{
                                width: `${Math.round(
                                  (activeDomainStats['STEAM & Motorik'] /
                                    DOMAIN_TOTALS['STEAM & Motorik']) *
                                    100
                                )}%`,
                              }}
                            />
                          </div>
                        </div>

                        <div className="rounded-2xl bg-pink-50/70 border border-pink-200 p-3.5 space-y-2">
                          <div className="flex items-center justify-between gap-2 text-pink-950">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                              <MessageCircleHeart className="w-4 h-4 text-pink-600 shrink-0" />
                              <span>Berbahasa Santun</span>
                            </span>
                            <span className="font-display text-sm font-bold tabular-nums">
                              {activeDomainStats['Berbahasa Santun']}/{DOMAIN_TOTALS['Berbahasa Santun']}
                            </span>
                          </div>
                          <div className="h-2 bg-pink-200/60 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-pink-500 rounded-full"
                              style={{
                                width: `${Math.round(
                                  (activeDomainStats['Berbahasa Santun'] /
                                    DOMAIN_TOTALS['Berbahasa Santun']) *
                                    100
                                )}%`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Saved Batik Art Preview if completed */}
                    {activeReport.batikCreation &&
                      activeReport.batikCreation.some((c) => c.shape !== null) && (
                        <div className="rounded-2xl bg-purple-50/60 border border-purple-200 p-4 flex flex-wrap items-center justify-between gap-4">
                          <div>
                            <div className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-purple-950">
                              <Award className="w-4 h-4 text-purple-600" />
                              <span>Karya Hiasan Batik {activeReport.name}</span>
                            </div>
                            <p className="text-xs text-purple-800 mt-0.5">
                              Dibuat saat menyelesaikan tantangan kreasi batik di Petak 13
                            </p>
                          </div>
                          <div className="grid grid-cols-3 gap-1 bg-amber-100 p-1.5 rounded-xl border border-amber-300">
                            {activeReport.batikCreation.slice(0, 9).map((cell, cIdx) => (
                              <div
                                key={cIdx}
                                className="w-7 h-7 rounded bg-amber-50 flex items-center justify-center"
                              >
                                {cell.shape && (
                                  <BatikMotifIconSVG
                                    shape={cell.shape}
                                    color={cell.color}
                                    size={22}
                                  />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    {/* Completed Quizzes List */}
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="font-display text-base font-bold text-slate-800 inline-flex items-center gap-1.5">
                          <ClipboardCheck className="w-4 h-4 text-emerald-600" />
                          <span>Rincian Kuis yang Dikerjakan ({activeQuizItems.length})</span>
                        </h3>

                        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl">
                          {(
                            [
                              { id: 'all', label: 'Semua' },
                              { id: 'Budaya Nusantara', label: 'Budaya' },
                              { id: 'STEAM & Motorik', label: 'STEAM' },
                              { id: 'Berbahasa Santun', label: 'Santun' },
                            ] as { id: DomainFilter; label: string }[]
                          ).map((tab) => (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => {
                                playClickSound(soundSettings);
                                setDomainFilter(tab.id);
                              }}
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                domainFilter === tab.id
                                  ? 'bg-white text-slate-900 shadow-xs'
                                  : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              {tab.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {activeQuizItems.length === 0 ? (
                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center text-sm font-medium text-slate-600">
                          Belum ada kuis pada aspek ini yang dikerjakan oleh {activeReport.name}.
                        </div>
                      ) : (
                        <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
                          {activeQuizItems.map((item) => {
                            const isDirect = item.attemptsBeforeWin === 0;
                            return (
                              <div
                                key={`${item.tileNumber}-${item.completedAt}`}
                                className="p-3.5 sm:p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                              >
                                <div className="flex items-start gap-3 min-w-0">
                                  <span className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-300 flex items-center justify-center font-display text-sm font-bold text-slate-800 tabular-nums shrink-0">
                                    {item.tileNumber}
                                  </span>
                                  <div className="min-w-0">
                                    <div className="font-display text-base font-bold text-slate-900">
                                      {item.title}
                                    </div>
                                    <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
                                      <span>{item.domain}</span>
                                      <span aria-hidden="true">·</span>
                                      <span>{item.category}</span>
                                      <span aria-hidden="true">·</span>
                                      <span>{formatDateTimeId(item.completedAt)}</span>
                                    </div>
                                    <p className="text-xs text-slate-600 mt-1">{item.note}</p>
                                  </div>
                                </div>

                                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5 shrink-0 pl-12 sm:pl-0">
                                  <div
                                    className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                                      isDirect ? 'text-emerald-700' : 'text-amber-700'
                                    }`}
                                  >
                                    {isDirect ? (
                                      <>
                                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                                        <span>Langsung Benar</span>
                                      </>
                                    ) : (
                                      <>
                                        <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                                        <span className="tabular-nums">
                                          Berhasil ({item.attemptsBeforeWin}x coba lagi)
                                        </span>
                                      </>
                                    )}
                                  </div>

                                  <div className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 tabular-nums">
                                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                                    <span>+{item.starsEarned} Bintang</span>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </section>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
