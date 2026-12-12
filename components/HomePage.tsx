import React from 'react';
import { Play, BookOpen, HelpCircle, Volume2, RotateCcw, ClipboardCheck } from 'lucide-react';
import { SoundSettings } from '../types/game';
import { playClickSound } from '../utils/audio';
import { SpeakButton } from './Illustrations';
import { HomeDiorama3D } from './three/HomeDiorama3D';

interface HomePageProps {
  onStartNew: () => void;
  onResumeGame?: () => void;
  hasSavedSession: boolean;
  onOpenIntro: () => void;
  onOpenHowToPlay: () => void;
  onOpenQuizResults: () => void;
  completedChildrenCount: number;
  onOpenSoundSettings: () => void;
  soundSettings: SoundSettings;
}

export const HomePage: React.FC<HomePageProps> = ({
  onStartNew,
  onResumeGame,
  hasSavedSession,
  onOpenIntro,
  onOpenHowToPlay,
  onOpenQuizResults,
  completedChildrenCount,
  onOpenSoundSettings,
  soundSettings,
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-amber-50/70 to-emerald-100 flex flex-col justify-between overflow-x-hidden">
      {/* Decorative Nusantara Sun & Cloud Header Strip */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 pt-6 flex items-center justify-between">
        <SpeakButton
          text="Selamat datang di Petualangan Engklek! Jelajahi Budaya, Taklukkan Tantangan! Tekan tombol Mulai Bermain untuk berpetualang."
          label="Dengarkan"
        />

        <button
          type="button"
          onClick={() => {
            playClickSound(soundSettings);
            onOpenSoundSettings();
          }}
          className="inline-flex items-center gap-2 rounded-2xl bg-white hover:bg-amber-50 border-2 border-amber-300 px-4 py-2.5 text-sm sm:text-base font-bold text-slate-800 shadow-sm cursor-pointer transition-colors whitespace-nowrap shrink-0"
        >
          <Volume2 className="w-5 h-5 text-amber-600" />
          <span>Pengaturan Suara</span>
        </button>
      </div>

      {/* Main Hero Split */}
      <main className="w-full max-w-6xl mx-auto px-4 sm:px-8 py-6 sm:py-10 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full">
          {/* Left Column: Title + Tagline + Primary Actions */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="space-y-3">
              <p className="text-sm sm:text-base font-bold tracking-wide text-emerald-800">
                Permainan Tradisional & Budaya Nusantara · Usia 5–6 Tahun
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight text-balance">
                PETUALANGAN ENGKLEK
              </h1>
              <p className="font-display text-xl sm:text-2xl font-semibold text-orange-600 text-balance">
                “Jelajahi Budaya, Taklukkan Tantangan!”
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Ayo bermain engklek bersama 1 sampai 5 teman! Lempar gaco, melompat di petak warna-warni, dan kumpulkan bintang dari setiap tantangan budaya Indonesia.
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-col gap-3.5 max-w-md mx-auto lg:mx-0 pt-2">
              <button
                type="button"
                onClick={() => {
                  playClickSound(soundSettings);
                  onStartNew();
                }}
                className="w-full flex items-center justify-center gap-3 py-4 px-8 rounded-3xl bg-emerald-500 hover:bg-emerald-600 text-white font-display text-2xl font-bold shadow-[0_6px_0_#15803d] active:translate-y-1 active:shadow-[0_2px_0_#15803d] transition-all cursor-pointer"
              >
                <Play className="w-7 h-7 fill-current" />
                <span>MULAI BERMAIN</span>
              </button>

              {hasSavedSession && onResumeGame && (
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundSettings);
                    onResumeGame();
                  }}
                  className="w-full flex items-center justify-center gap-2.5 py-3 px-6 rounded-2xl bg-amber-300 hover:bg-amber-400 text-slate-900 font-display text-lg font-bold shadow-[0_4px_0_#b45309] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>Lanjutkan Permainan Sebelumnya</span>
                </button>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundSettings);
                    onOpenIntro();
                  }}
                  className="flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-display text-lg font-bold shadow-[0_4px_0_#0369a1] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-5 h-5 shrink-0" />
                  <span>Mengenal Engklek</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundSettings);
                    onOpenHowToPlay();
                  }}
                  className="flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-orange-400 hover:bg-orange-500 text-white font-display text-lg font-bold shadow-[0_4px_0_#c2410c] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer whitespace-nowrap"
                >
                  <HelpCircle className="w-5 h-5 shrink-0" />
                  <span>Petunjuk Bermain</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  playClickSound(soundSettings);
                  onOpenQuizResults();
                }}
                className="w-full flex items-center justify-center gap-2.5 py-3 px-6 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-900 border-2 border-emerald-400 font-display text-lg font-bold shadow-xs transition-colors cursor-pointer whitespace-nowrap"
              >
                <ClipboardCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  {completedChildrenCount > 0
                    ? `Hasil Kuis Anak (${completedChildrenCount})`
                    : 'Hasil Kuis Anak'}
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Live 3D Nusantara Engklek Diorama */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl bg-white p-3 sm:p-4 border-4 border-amber-300 shadow-xl">
              <div className="aspect-video w-full overflow-hidden rounded-2xl bg-sky-100">
                <HomeDiorama3D />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 text-sm font-semibold text-slate-600">
                <span>21 Petak Budaya, STEAM & Santun</span>
                <span>1–5 Pemain</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Clean Nusantara Grass Border Footer */}
      <footer className="w-full py-4 text-center text-sm font-medium text-emerald-900/80">
        Belajar sambil bermain · Budaya Nusantara & STEAM untuk Anak Usia Dini
      </footer>
    </div>
  );
};
