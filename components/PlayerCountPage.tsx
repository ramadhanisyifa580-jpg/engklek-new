import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { createDefaultCharacter } from '../data/customization';
import { SoundSettings } from '../types/game';
import { playClickSound } from '../utils/audio';
import { AvatarSVG } from './AvatarSVG';
import { SpeakButton } from './Illustrations';

interface PlayerCountPageProps {
  onBack: () => void;
  onSelectCount: (count: number) => void;
  soundSettings: SoundSettings;
}

const COUNT_OPTIONS = [
  { count: 1, label: '1 Pemain', desc: 'Main sendiri penuh fokus', bg: 'bg-sky-50 border-sky-300 hover:bg-sky-100' },
  { count: 2, label: '2 Pemain', desc: 'Bermain berdua bergantian', bg: 'bg-emerald-50 border-emerald-300 hover:bg-emerald-100' },
  { count: 3, label: '3 Pemain', desc: 'Seru bermain bertiga', bg: 'bg-amber-50 border-amber-300 hover:bg-amber-100' },
  { count: 4, label: '4 Pemain', desc: 'Berempat bersama teman', bg: 'bg-orange-50 border-orange-300 hover:bg-orange-100' },
  { count: 5, label: '5 Pemain', desc: 'Ramai-ramai lima anak!', bg: 'bg-pink-50 border-pink-300 hover:bg-pink-100' },
];

export const PlayerCountPage: React.FC<PlayerCountPageProps> = ({
  onBack,
  onSelectCount,
  soundSettings,
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-amber-50 to-emerald-50 py-6 px-4 sm:px-8 flex flex-col">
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
          Berapa Pemain yang Ikut?
        </h1>

        <SpeakButton text="Ayo pilih jumlah pemain! Kalian bisa bermain satu sampai lima pemain secara bergantian." />
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto flex flex-col justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {COUNT_OPTIONS.map((opt) => (
            <button
              key={opt.count}
              type="button"
              onClick={() => {
                playClickSound(soundSettings);
                onSelectCount(opt.count);
              }}
              className={`group rounded-3xl border-4 p-5 flex flex-col items-center justify-between gap-4 shadow-md hover:-translate-y-1 transition-all cursor-pointer ${opt.bg}`}
            >
              {/* Group of illustrated kids matching player count */}
              <div className="flex items-center justify-center -space-x-4 py-2 min-h-[100px]">
                {Array.from({ length: opt.count }).map((_, i) => (
                  <div key={i} className="transition-transform group-hover:scale-105">
                    <AvatarSVG
                      config={createDefaultCharacter(i)}
                      size={opt.count >= 4 ? 62 : 76}
                      mood="happy"
                    />
                  </div>
                ))}
              </div>

              <div className="text-center space-y-1">
                <div className="font-display text-2xl font-bold text-slate-900">{opt.label}</div>
                <p className="text-sm font-semibold text-slate-600">{opt.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
};
