import React from 'react';
import {
  ArrowLeft,
  Users,
  Shirt,
  Shuffle,
  Disc,
  Footprints,
  Puzzle,
  Star,
  Flag,
  Play,
} from 'lucide-react';
import { SoundSettings } from '../types/game';
import { playClickSound } from '../utils/audio';
import { SpeakButton } from './Illustrations';

interface HowToPlayPageProps {
  onBack: () => void;
  onStart: () => void;
  soundSettings: SoundSettings;
}

const STEPS = [
  {
    num: 1,
    title: 'Pilih Jumlah Pemain',
    desc: 'Main sendiri atau bersama 2 sampai 5 teman.',
    icon: Users,
    bg: 'bg-sky-100 border-sky-300 text-sky-900',
    iconBg: 'bg-sky-500 text-white',
  },
  {
    num: 2,
    title: 'Pilih Karakter & Pakaian',
    desc: 'Dandani karaktermu dengan baju adat atau harian.',
    icon: Shirt,
    bg: 'bg-pink-100 border-pink-300 text-pink-900',
    iconBg: 'bg-pink-500 text-white',
  },
  {
    num: 3,
    title: 'Tentukan Urutan Bermain',
    desc: 'Acak urutan supaya semua bermain bergantian dengan adil.',
    icon: Shuffle,
    bg: 'bg-violet-100 border-violet-300 text-violet-900',
    iconBg: 'bg-violet-500 text-white',
  },
  {
    num: 4,
    title: 'Lempar Gaco Digital',
    desc: 'Tekan tombol Lempar Gaco untuk mendapat 1, 2, atau 3 langkah.',
    icon: Disc,
    bg: 'bg-orange-100 border-orange-300 text-orange-900',
    iconBg: 'bg-orange-500 text-white',
  },
  {
    num: 5,
    title: 'Karakter Melompat',
    desc: 'Karakter akan melompat menuju petak sesuai angka gaco.',
    icon: Footprints,
    bg: 'bg-amber-100 border-amber-300 text-amber-900',
    iconBg: 'bg-amber-500 text-white',
  },
  {
    num: 6,
    title: 'Selesaikan Tantangan',
    desc: 'Jawab pertanyaan budaya Nusantara atau susun puzzle seru!',
    icon: Puzzle,
    bg: 'bg-emerald-100 border-emerald-300 text-emerald-900',
    iconBg: 'bg-emerald-500 text-white',
  },
  {
    num: 7,
    title: 'Kumpulkan Bintang',
    desc: 'Setiap tantangan yang berhasil memberimu bintang penghargaan.',
    icon: Star,
    bg: 'bg-yellow-100 border-yellow-300 text-yellow-900',
    iconBg: 'bg-yellow-500 text-white',
  },
  {
    num: 8,
    title: 'Capai Garis Finish',
    desc: 'Lanjutkan petualangan bersama sampai petak nomor 21!',
    icon: Flag,
    bg: 'bg-rose-100 border-rose-300 text-rose-900',
    iconBg: 'bg-rose-500 text-white',
  },
];

export const HowToPlayPage: React.FC<HowToPlayPageProps> = ({
  onBack,
  onStart,
  soundSettings,
}) => {
  const fullNarration = STEPS.map((s) => `Langkah ${s.num}: ${s.title}. ${s.desc}`).join(' ');

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-sky-50 to-emerald-50 py-6 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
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

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-center">
            Petunjuk Bermain
          </h1>

          <SpeakButton text={fullNarration} label="Bacakan Semua" />
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className={`rounded-3xl border-2 p-5 flex flex-col gap-3 shadow-sm ${step.bg}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-bold opacity-80">#{step.num}</span>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${step.iconBg}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <h2 className="font-display text-xl font-bold">{step.title}</h2>
                <p className="text-sm sm:text-base font-medium leading-snug opacity-90">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => {
              playClickSound(soundSettings);
              onStart();
            }}
            className="inline-flex items-center gap-3 rounded-3xl bg-emerald-500 hover:bg-emerald-600 text-white font-display text-2xl font-bold px-10 py-4 shadow-[0_6px_0_#15803d] active:translate-y-1 active:shadow-[0_2px_0_#15803d] transition-all cursor-pointer"
          >
            <Play className="w-7 h-7 fill-current" />
            <span>MULAI</span>
          </button>
        </div>
      </div>
    </div>
  );
};
