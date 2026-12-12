import React from 'react';
import { Award, CheckCircle2, ClipboardCheck, Home, RotateCcw, Star } from 'lucide-react';
import { Player, SoundSettings } from '../types/game';
import { playClickSound } from '../utils/audio';
import { AvatarSVG } from './AvatarSVG';
import { SpeakButton } from './Illustrations';
import { BatikMotifIconSVG } from './MiniGameIllustrations';

interface FinalePageProps {
  players: Player[];
  onPlayAgain: () => void;
  onOpenQuizResults: () => void;
  onReturnHome: () => void;
  soundSettings: SoundSettings;
}

const APPRECIATION_TITLES = [
  'Penjelajah Hebat Nusantara',
  'Sahabat Budaya Indonesia',
  'Anak Ceria Penuh Semangat',
  'Seniman & Peneliti Cilik',
  'Bintang Petualang Engklek',
];

export const FinalePage: React.FC<FinalePageProps> = ({
  players,
  onPlayAgain,
  onOpenQuizResults,
  onReturnHome,
  soundSettings,
}) => {
  const mainMessage =
    'Hebat! Kamu telah menyelesaikan Petualangan Engklek! Kamu sudah bermain, belajar, dan mengenal beragam budaya Nusantara.';

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-100 via-sky-50 to-emerald-100 py-8 px-4 sm:px-8 flex flex-col justify-between">
      <div className="max-w-5xl w-full mx-auto space-y-8">
        <header className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-amber-400 border-4 border-white shadow-lg mx-auto">
            <Award className="w-11 h-11 text-white" />
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-900">
            Petualangan Selesai!
          </h1>
          <p className="text-lg sm:text-xl font-bold text-emerald-900 max-w-2xl mx-auto bg-white/80 rounded-3xl border-2 border-emerald-200 px-6 py-4 shadow-xs">
            “{mainMessage}”
          </p>
          <div className="pt-1">
            <SpeakButton text={mainMessage} label="Dengarkan Apresiasi" />
          </div>
        </header>

        {/* Celebration Cards for All Players (positive, non-competitive) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 justify-center">
          {players.map((p, idx) => (
            <div
              key={p.id}
              className="rounded-3xl bg-white border-4 shadow-lg p-6 flex flex-col items-center text-center gap-4"
              style={{ borderColor: p.markerColor || '#F59E0B' }}
            >
              <div className="animate-float-slow">
                <AvatarSVG config={p.character} size={125} mood="cheering" />
              </div>

              <div>
                <div className="text-sm font-bold text-orange-600">
                  {APPRECIATION_TITLES[idx % APPRECIATION_TITLES.length]}
                </div>
                <h2 className="font-display text-2xl font-bold text-slate-900 mt-0.5 flex items-center justify-center gap-2">
                  <span
                    className="w-3.5 h-3.5 rounded-full inline-block"
                    style={{ backgroundColor: p.markerColor || '#F59E0B' }}
                  />
                  <span>{p.name}</span>
                </h2>
              </div>

              <div className="w-full grid grid-cols-2 gap-2.5 pt-1">
                <div className="rounded-2xl bg-amber-50 border-2 border-amber-200 p-3">
                  <div className="flex items-center justify-center gap-1 font-display text-2xl font-bold text-amber-700 tabular-nums">
                    <Star className="w-6 h-6 text-amber-500 fill-amber-400" />
                    <span>{p.stars}</span>
                  </div>
                  <div className="text-xs font-bold text-amber-900 mt-0.5">Jumlah Bintang</div>
                </div>

                <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-200 p-3">
                  <div className="font-display text-2xl font-bold text-emerald-700 tabular-nums">
                    {p.completedChallenges.length}
                  </div>
                  <div className="text-xs font-bold text-emerald-900 mt-0.5">Petak Selesai</div>
                </div>
              </div>

              {/* Quiz direct-correct summary */}
              {p.quizResults && p.quizResults.length > 0 && (
                <div className="w-full rounded-2xl bg-sky-50 border border-sky-200 px-3 py-2 flex items-center justify-center gap-1.5 text-xs font-bold text-sky-900 tabular-nums">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    {p.quizResults.filter((r) => r.attemptsBeforeWin === 0).length} dari{' '}
                    {p.quizResults.length} kuis langsung benar
                  </span>
                </div>
              )}

              {/* Showcase saved Batik artwork from Petak 13 */}
              {p.batikCreation && p.batikCreation.some((c) => c.shape !== null) && (
                <div className="w-full rounded-2xl bg-purple-50 border-2 border-purple-200 p-3 space-y-2">
                  <div className="text-xs font-bold text-purple-900">
                    Karya Hiasan Batik {p.name}:
                  </div>
                  <div className="grid grid-cols-3 gap-1 w-24 mx-auto bg-amber-100 p-1.5 rounded-xl border border-amber-300">
                    {p.batikCreation.slice(0, 9).map((cell, cIdx) => (
                      <div
                        key={cIdx}
                        className="w-6 h-6 rounded bg-amber-50 flex items-center justify-center"
                      >
                        {cell.shape && (
                          <BatikMotifIconSVG shape={cell.shape} color={cell.color} size={20} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => {
              playClickSound(soundSettings);
              onOpenQuizResults();
            }}
            className="inline-flex items-center gap-2.5 rounded-3xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-display text-xl sm:text-2xl font-bold px-7 py-4 shadow-[0_6px_0_#b45309] active:translate-y-1 active:shadow-[0_2px_0_#b45309] transition-all cursor-pointer"
          >
            <ClipboardCheck className="w-6 h-6" />
            <span>RINCIAN HASIL KUIS</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClickSound(soundSettings);
              onPlayAgain();
            }}
            className="inline-flex items-center gap-2.5 rounded-3xl bg-emerald-500 hover:bg-emerald-600 text-white font-display text-xl sm:text-2xl font-bold px-8 py-4 shadow-[0_6px_0_#15803d] active:translate-y-1 active:shadow-[0_2px_0_#15803d] transition-all cursor-pointer"
          >
            <RotateCcw className="w-6 h-6" />
            <span>MAIN LAGI</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClickSound(soundSettings);
              onReturnHome();
            }}
            className="inline-flex items-center gap-2.5 rounded-3xl bg-sky-500 hover:bg-sky-600 text-white font-display text-xl sm:text-2xl font-bold px-8 py-4 shadow-[0_6px_0_#0369a1] active:translate-y-1 active:shadow-[0_2px_0_#0369a1] transition-all cursor-pointer"
          >
            <Home className="w-6 h-6" />
            <span>KEMBALI KE BERANDA</span>
          </button>
        </div>
      </div>
    </div>
  );
};
