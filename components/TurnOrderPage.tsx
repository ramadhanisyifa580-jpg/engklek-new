import React, { useState } from 'react';
import { ArrowLeft, Shuffle, Play } from 'lucide-react';
import { Player, SoundSettings } from '../types/game';
import { playClickSound, playSuccessChime } from '../utils/audio';
import { AvatarSVG } from './AvatarSVG';
import { SpeakButton } from './Illustrations';

interface TurnOrderPageProps {
  players: Player[];
  onBack: () => void;
  onShuffle: () => void;
  onStartAdventure: () => void;
  soundSettings: SoundSettings;
}

export const TurnOrderPage: React.FC<TurnOrderPageProps> = ({
  players,
  onBack,
  onShuffle,
  onStartAdventure,
  soundSettings,
}) => {
  const [isShuffling, setIsShuffling] = useState(false);

  const handleShuffleClick = () => {
    playClickSound(soundSettings);
    setIsShuffling(true);
    setTimeout(() => {
      onShuffle();
      setIsShuffling(false);
      playSuccessChime(soundSettings);
    }, 320);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-amber-50 to-sky-100 py-6 px-4 sm:px-8 flex flex-col">
      <header className="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 mb-8">
        <button
          type="button"
          onClick={() => {
            playClickSound(soundSettings);
            onBack();
          }}
          className="inline-flex items-center gap-2 rounded-2xl bg-white hover:bg-slate-100 border-2 border-slate-200 px-4 py-2.5 font-display font-bold text-slate-800 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Kembali</span>
        </button>

        <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 text-center">
          Urutan Bermain
        </h1>

        <SpeakButton text="Ini adalah urutan giliran bermain! Kalian bisa menekan tombol Acak Urutan, lalu tekan Mulai Petualangan." />
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto flex flex-col justify-center gap-8">
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 transition-transform duration-300 ${
            isShuffling ? 'scale-95 opacity-70' : 'scale-100 opacity-100'
          }`}
        >
          {players.map((p, idx) => (
            <div
              key={p.id}
              className="rounded-3xl bg-white border-4 border-sky-200 shadow-md p-5 flex flex-col items-center gap-3 text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-400 border-2 border-amber-600 flex items-center justify-center font-display text-2xl font-bold text-slate-900">
                {idx + 1}
              </div>
              <AvatarSVG config={p.character} size={105} mood="happy" />
              <div>
                <div className="font-display text-xl font-bold text-slate-900">{p.name}</div>
                <div className="text-sm font-semibold text-emerald-700">
                  Giliran ke-{idx + 1}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {players.length > 1 && (
            <button
              type="button"
              onClick={handleShuffleClick}
              disabled={isShuffling}
              className="inline-flex items-center gap-2.5 rounded-3xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-display text-xl font-bold px-8 py-4 shadow-[0_5px_0_#b45309] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
            >
              <Shuffle className="w-6 h-6" />
              <span>ACAK URUTAN</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              playSuccessChime(soundSettings);
              onStartAdventure();
            }}
            className="inline-flex items-center gap-3 rounded-3xl bg-emerald-500 hover:bg-emerald-600 text-white font-display text-2xl font-bold px-10 py-4 shadow-[0_6px_0_#15803d] active:translate-y-1 active:shadow-[0_2px_0_#15803d] transition-all cursor-pointer"
          >
            <Play className="w-7 h-7 fill-current" />
            <span>MULAI PETUALANGAN</span>
          </button>
        </div>
      </main>
    </div>
  );
};
