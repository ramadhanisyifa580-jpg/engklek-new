import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Play, HeartHandshake } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/challenges';
import { SoundSettings } from '../types/game';
import { playClickSound } from '../utils/audio';
import {
  EngklekShapesDiagramSVG,
  GacoSVG,
  HoppingChildSVG,
  ImageWithFallback,
  SpeakButton,
} from './Illustrations';

interface IntroEngklekPageProps {
  onBack: () => void;
  onStartGame: () => void;
  soundSettings: SoundSettings;
}

interface IntroSlide {
  title: string;
  body: string;
  highlight: string;
  renderVisual: () => React.ReactNode;
}

const SLIDES: IntroSlide[] = [
  {
    title: 'Apa Itu Permainan Engklek?',
    body: 'Engklek adalah permainan tradisional melompat di atas petak-petak yang digambar di tanah atau lantai.',
    highlight:
      'Di berbagai daerah di Indonesia, permainan ini memiliki nama dan aturan yang beragam, seperti Sunda Manda, Tapak Gunung, Gedrik, atau Dende.',
    renderVisual: () => (
      <div className="w-full max-w-md mx-auto overflow-hidden rounded-2xl border-4 border-amber-200 bg-amber-50 aspect-video">
        <ImageWithFallback
          src={GENERATED_IMAGES.hero}
          alt="Anak-anak bermain engklek"
          className="w-full h-full object-cover"
        />
      </div>
    ),
  },
  {
    title: 'Bentuk Petak Engklek',
    body: 'Petak engklek terdiri atas kotak tunggal, kotak berdampingan, dan lengkungan gunung di ujung atas.',
    highlight: 'Setiap daerah bisa membuat bentuk petak yang berbeda-beda sesuai kesepakatan pemain!',
    renderVisual: () => (
      <div className="flex justify-center bg-white rounded-2xl p-4 border-2 border-sky-200">
        <EngklekShapesDiagramSVG />
      </div>
    ),
  },
  {
    title: 'Alat Permainan: Gaco',
    body: 'Sebelum melompat, pemain melempar gaco ke dalam petak.',
    highlight: 'Gaco biasanya berupa benda pipih seperti batu pipih atau pecahan genteng yang aman dan tidak mudah menggelinding.',
    renderVisual: () => (
      <div className="flex flex-col items-center justify-center bg-orange-50 rounded-2xl p-6 border-2 border-orange-200 gap-3">
        <div className="animate-float-slow">
          <GacoSVG size={110} />
        </div>
        <p className="font-display font-bold text-orange-900 text-lg">Batu Pipih / Gaco</p>
      </div>
    ),
  },
  {
    title: 'Cara Bermain Engklek',
    body: 'Lempar gaco ke petak tujuan, lompati petak itu, lalu melompat sampai ujung dan kembali lagi mengambil gaco.',
    highlight: 'Di game digital ini, kita melempar gaco digital untuk melompati 21 petak tantangan budaya dan bahasa santun!',
    renderVisual: () => (
      <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
        <div className="rounded-2xl bg-amber-100 border-2 border-amber-300 p-4 text-center">
          <div className="font-display text-2xl font-bold text-amber-800 mb-1">1</div>
          <div className="text-sm font-bold text-amber-950">Lempar Gaco</div>
        </div>
        <div className="rounded-2xl bg-emerald-100 border-2 border-emerald-300 p-4 text-center">
          <div className="font-display text-2xl font-bold text-emerald-800 mb-1">2</div>
          <div className="text-sm font-bold text-emerald-950">Melompat</div>
        </div>
        <div className="rounded-2xl bg-sky-100 border-2 border-sky-300 p-4 text-center">
          <div className="font-display text-2xl font-bold text-sky-800 mb-1">3</div>
          <div className="text-sm font-bold text-sky-950">Ambil Gaco</div>
        </div>
      </div>
    ),
  },
  {
    title: 'Gerakan Satu Kaki dan Dua Kaki',
    body: 'Saat melewati satu petak tunggal, kita melompat dengan satu kaki. Saat ada dua petak berdampingan, kita mendarat dengan dua kaki!',
    highlight: 'Gerakan ini melatih keseimbangan dan kekuatan kaki kita.',
    renderVisual: () => (
      <div className="flex justify-center bg-amber-50 rounded-2xl p-4 border-2 border-amber-200">
        <HoppingChildSVG variant="hop" size={200} />
      </div>
    ),
  },
  {
    title: 'Nilai Baik yang Dipelajari',
    body: 'Bermain engklek bersama teman mengajarkan banyak kebiasaan baik untuk kita semua!',
    highlight: 'Kita belajar ketangkasan, kesabaran menunggu giliran, sportivitas, dan menaati aturan bermain.',
    renderVisual: () => (
      <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
        {[
          { title: 'Ketangkasan', bg: 'bg-emerald-100 border-emerald-300 text-emerald-950' },
          { title: 'Kesabaran', bg: 'bg-sky-100 border-sky-300 text-sky-950' },
          { title: 'Sportivitas', bg: 'bg-amber-100 border-amber-300 text-amber-950' },
          { title: 'Taat Aturan', bg: 'bg-rose-100 border-rose-300 text-rose-950' },
        ].map((item) => (
          <div
            key={item.title}
            className={`rounded-2xl border-2 p-4 flex items-center gap-2 font-display text-lg font-bold ${item.bg}`}
          >
            <HeartHandshake className="w-6 h-6 shrink-0" />
            <span>{item.title}</span>
          </div>
        ))}
      </div>
    ),
  },
];

export const IntroEngklekPage: React.FC<IntroEngklekPageProps> = ({
  onBack,
  onStartGame,
  soundSettings,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = SLIDES[slideIdx];
  const isFirst = slideIdx === 0;
  const isLast = slideIdx === SLIDES.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-amber-50 to-emerald-50 flex flex-col">
      {/* Header */}
      <header className="w-full max-w-4xl mx-auto px-4 sm:px-8 pt-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            playClickSound(soundSettings);
            onBack();
          }}
          className="inline-flex items-center gap-2 rounded-2xl bg-white hover:bg-slate-100 border-2 border-slate-200 px-4 py-2.5 font-display font-bold text-slate-800 cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Beranda</span>
        </button>

        <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900 text-center">
          Mengenal Engklek
        </h1>

        <SpeakButton text={`${slide.title}. ${slide.body} ${slide.highlight}`} />
      </header>

      {/* Content Card */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-8 py-6 flex flex-col justify-center">
        <div className="rounded-3xl bg-white border-4 border-sky-200 shadow-xl p-6 sm:p-8 space-y-6">
          {/* Progress indicator */}
          <div className="flex items-center justify-between text-sm font-bold text-slate-500">
            <span>
              Materi {slideIdx + 1} dari {SLIDES.length}
            </span>
            <div className="flex items-center gap-1.5">
              {SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    playClickSound(soundSettings);
                    setSlideIdx(idx);
                  }}
                  aria-label={`Buka materi ${idx + 1}`}
                  className={`h-3 rounded-full transition-all cursor-pointer ${
                    idx === slideIdx ? 'w-8 bg-sky-500' : 'w-3 bg-slate-200 hover:bg-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-center">
            {slide.title}
          </h2>

          {/* Illustration */}
          <div>{slide.renderVisual()}</div>

          {/* Child-friendly concise explanation */}
          <div className="space-y-3 text-center max-w-2xl mx-auto">
            <p className="text-lg sm:text-xl font-semibold text-slate-800 leading-relaxed">
              {slide.body}
            </p>
            <p className="text-base sm:text-lg text-emerald-900 bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4">
              {slide.highlight}
            </p>
          </div>

          {/* Bottom Controls */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                playClickSound(soundSettings);
                if (isFirst) {
                  onBack();
                } else {
                  setSlideIdx((i) => i - 1);
                }
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-300 px-5 py-3 font-display text-lg font-bold text-slate-800 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Kembali</span>
            </button>

            <div className="flex items-center gap-3 ml-auto">
              {!isLast && (
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundSettings);
                    setSlideIdx((i) => i + 1);
                  }}
                  className="inline-flex items-center gap-2 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 font-display text-lg font-bold shadow-[0_4px_0_#0369a1] active:translate-y-0.5 active:shadow-none cursor-pointer"
                >
                  <span>Selanjutnya</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  playClickSound(soundSettings);
                  onStartGame();
                }}
                className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 font-display text-lg font-bold shadow-[0_4px_0_#15803d] active:translate-y-0.5 active:shadow-none cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Mulai Bermain</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
