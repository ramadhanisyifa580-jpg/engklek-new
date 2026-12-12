import React, { useMemo, useState } from 'react';
import { Check, Flag, Footprints, Volume2 } from 'lucide-react';
import { GENERATED_IMAGES } from '../../data/challenges';
import { BatikShapeType, OutfitType } from '../../types/game';
import {
  playAngklungSound,
  playClickSound,
  playEncourageSound,
  playGamelanSound,
  playHopSound,
  playKendangSound,
  playKolintangSound,
  playSasandoSound,
  playSuccessChime,
} from '../../utils/audio';
import { AvatarSVG } from '../AvatarSVG';
import { BajuBodoSVG, ImageWithFallback } from '../Illustrations';
import { BatikMotifIconSVG, ItemIconId, ItemIllustrationSVG } from '../MiniGameIllustrations';
import { MiniGameProps } from './MiniGamesPart1';

/* =========================================================================
   PETAK 6 — Memilih Pakaian Adat (5 Variasi Soal & Pakaian)
   ========================================================================= */
interface OutfitChoice {
  id: 'batik' | 'kebaya' | 'beskap' | 'baju_bodo' | 'kurung';
  label: string;
  outfitType: OutfitType;
  colorId: string;
  region: string;
  clue: string;
}

const OUTFIT_CHOICES: OutfitChoice[] = [
  {
    id: 'batik',
    label: 'Batik',
    outfitType: 'batik',
    colorId: 'jingga',
    region: 'Jawa & Nusantara',
    clue: 'Kain bermotif indah warisan budaya Indonesia',
  },
  {
    id: 'kebaya',
    label: 'Kebaya',
    outfitType: 'kebaya',
    colorId: 'merah',
    region: 'Jawa & Bali',
    clue: 'Atasan kutubaru yang anggun dipadukan kain jarik',
  },
  {
    id: 'beskap',
    label: 'Beskap',
    outfitType: 'beskap',
    colorId: 'biru',
    region: 'Jawa Tengah',
    clue: 'Baju adat berkancing emas khas Jawa',
  },
  {
    id: 'baju_bodo',
    label: 'Baju Bodo',
    outfitType: 'kebaya',
    colorId: 'ungu',
    region: 'Sulawesi Selatan',
    clue: 'Baju adat cerah berbentuk segi empat dari Bugis-Makassar',
  },
  {
    id: 'kurung',
    label: 'Baju Kurung Batik',
    outfitType: 'batik',
    colorId: 'hijau',
    region: 'Sumatera & Riau',
    clue: 'Baju adat sopan berwarna hijau cerah khas Melayu Sumatera',
  },
];

export const MiniGame6DressUpMatch: React.FC<MiniGameProps> = ({
  player,
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const [step, setStep] = useState<'dress' | 'match'>('dress');
  const [chosenOutfit, setChosenOutfit] = useState<OutfitChoice>(
    OUTFIT_CHOICES[variantIndex % OUTFIT_CHOICES.length]
  );

  const distractorOutfit =
    OUTFIT_CHOICES[
      (OUTFIT_CHOICES.findIndex((o) => o.id === chosenOutfit.id) + 2) % OUTFIT_CHOICES.length
    ];

  const regionOptions = useMemo(() => {
    const arr = [chosenOutfit.region, distractorOutfit.region];
    if (variantIndex % 2 === 1) return [arr[1], arr[0]];
    return arr;
  }, [chosenOutfit, distractorOutfit, variantIndex]);

  return (
    <div className="space-y-4">
      {step === 'dress' ? (
        <>
          <div className="bg-violet-50 border-2 border-violet-300 rounded-2xl p-3.5 text-center">
            <p className="font-display text-xl font-bold text-violet-950">
              Tahap 1: Ayo pilih pakaian tradisional untuk karaktermu!
            </p>
            <p className="text-sm font-semibold text-violet-800">{chosenOutfit.clue}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 flex flex-col items-center justify-center bg-gradient-to-b from-sky-50 to-amber-50 rounded-3xl border-2 border-amber-200 p-4">
              {chosenOutfit.id === 'baju_bodo' ? (
                <BajuBodoSVG size={155} />
              ) : (
                <AvatarSVG
                  config={{
                    ...player.character,
                    outfit: chosenOutfit.outfitType,
                    outfitColorId: chosenOutfit.colorId,
                  }}
                  size={155}
                  mood="cheering"
                />
              )}
              <div className="font-display text-lg font-bold text-slate-900 mt-1">
                {chosenOutfit.label}
              </div>
            </div>

            <div className="sm:col-span-7 grid grid-cols-2 gap-2">
              {OUTFIT_CHOICES.map((opt) => {
                const active = chosenOutfit.id === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      playClickSound(soundSettings);
                      setChosenOutfit(opt);
                    }}
                    className={`rounded-2xl border-3 p-2.5 text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-violet-100 border-violet-500 ring-2 ring-violet-300'
                        : 'bg-white border-slate-200 hover:bg-violet-50'
                    }`}
                  >
                    <div className="font-display text-base font-bold text-slate-900">{opt.label}</div>
                    <div className="text-[11px] font-medium text-slate-600 mt-0.5 line-clamp-2">
                      {opt.clue}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                playClickSound(soundSettings);
                setStep('match');
              }}
              className="px-8 py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-display text-xl font-bold shadow-[0_4px_0_#5b21b6] cursor-pointer"
            >
              Pakai & Cocokkan Daerahnya!
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="bg-violet-50 border-2 border-violet-300 rounded-2xl p-4 text-center space-y-2">
            <p className="font-display text-xl font-bold text-violet-950">
              Tahap 2: Dari mana asal pakaian adat {chosenOutfit.label} ini?
            </p>
          </div>

          <div className="flex justify-center">
            {chosenOutfit.id === 'baju_bodo' ? (
              <BajuBodoSVG size={140} />
            ) : (
              <AvatarSVG
                config={{
                  ...player.character,
                  outfit: chosenOutfit.outfitType,
                  outfitColorId: chosenOutfit.colorId,
                }}
                size={140}
                mood="happy"
              />
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {regionOptions.map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => {
                  if (reg === chosenOutfit.region) {
                    playSuccessChime(soundSettings);
                    onWin(
                      `Pintar sekali! ${chosenOutfit.label} dikenal berasal dari ${chosenOutfit.region}.`
                    );
                  } else {
                    playEncourageSound(soundSettings);
                    onGentleTryAgain(
                      `Yuk, coba lagi! Ingat petunjuk ${chosenOutfit.label}: ${chosenOutfit.clue}.`
                    );
                  }
                }}
                className="rounded-2xl border-3 border-violet-300 bg-white hover:bg-violet-100 p-5 font-display text-xl font-bold text-slate-900 cursor-pointer"
              >
                {reg}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

/* =========================================================================
   PETAK 7 — Mengenal Alat Musik Nusantara (5 Variasi Alat Musik & Suara)
   ========================================================================= */
interface InstrumentItem {
  id: 'angklung' | 'kendang' | 'sasando' | 'saron' | 'kolintang';
  name: string;
  playClue: string;
  origin: string;
}

const INSTRUMENTS: InstrumentItem[] = [
  {
    id: 'angklung',
    name: 'Angklung',
    playClue: 'Terbuat dari bambu, dibunyikan dengan cara digoyangkan!',
    origin: 'Jawa Barat',
  },
  {
    id: 'kendang',
    name: 'Kendang',
    playClue: 'Berbentuk tabung kayu & kulit, dibunyikan dengan cara dipukul!',
    origin: 'Jawa & Sunda',
  },
  {
    id: 'sasando',
    name: 'Sasando',
    playClue: 'Berdaun lontar dengan dawai, dibunyikan dengan cara dipetik!',
    origin: 'Nusa Tenggara Timur',
  },
  {
    id: 'saron',
    name: 'Saron Gamelan',
    playClue: 'Bilah logam perunggu, dibunyikan dengan dipukul alat pemukul!',
    origin: 'Jawa Tengah & Bali',
  },
  {
    id: 'kolintang',
    name: 'Kolintang',
    playClue: 'Bilah kayu berderet, dimainkan dengan diketuk berirama!',
    origin: 'Sulawesi Utara',
  },
];

export const MiniGame7MusicSoundMatch: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const [round, setRound] = useState(0);
  const target = INSTRUMENTS[(variantIndex + round) % INSTRUMENTS.length];

  const displayedChoices = useMemo(() => {
    const idx0 = (variantIndex + round) % INSTRUMENTS.length;
    const idx1 = (idx0 + 1) % INSTRUMENTS.length;
    const idx2 = (idx0 + 2) % INSTRUMENTS.length;
    const list = [INSTRUMENTS[idx0], INSTRUMENTS[idx1], INSTRUMENTS[idx2]];
    const rot = (variantIndex + round) % 3;
    return [...list.slice(rot), ...list.slice(0, rot)];
  }, [variantIndex, round]);

  const playTargetSound = (instId: InstrumentItem['id']) => {
    if (instId === 'angklung') playAngklungSound(soundSettings);
    if (instId === 'kendang') playKendangSound(soundSettings);
    if (instId === 'sasando') playSasandoSound(soundSettings);
    if (instId === 'saron') playGamelanSound(soundSettings);
    if (instId === 'kolintang') playKolintangSound(soundSettings);
  };

  return (
    <div className="space-y-4">
      <div className="bg-sky-50 border-2 border-sky-300 rounded-2xl p-4 text-center space-y-2">
        <div className="text-xs font-bold text-sky-700">Tebak Alat Musik ({round + 1}/2)</div>
        <p className="font-display text-xl font-bold text-sky-950">
          Dengarkan suaranya, lalu pilih gambar alat musik yang tepat!
        </p>
        <p className="text-sm font-semibold text-sky-800 bg-white rounded-xl py-2 px-3 border border-sky-200 inline-block">
          Petunjuk: {target.playClue}
        </p>
        <div className="pt-1">
          <button
            type="button"
            onClick={() => playTargetSound(target.id)}
            className="inline-flex items-center gap-2 rounded-2xl bg-amber-300 hover:bg-amber-400 border-2 border-amber-500 px-5 py-2.5 font-display text-lg font-bold text-slate-900 cursor-pointer"
          >
            <Volume2 className="w-6 h-6" />
            <span>Putar Suara Alat Musik!</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {displayedChoices.map((inst) => (
          <div
            key={inst.id}
            className="rounded-2xl border-3 border-sky-200 bg-white p-3 flex flex-col items-center gap-2"
          >
            <button
              type="button"
              onClick={() => {
                if (inst.id === target.id) {
                  playTargetSound(inst.id);
                  if (round === 0) {
                    setTimeout(() => {
                      playSuccessChime(soundSettings);
                      setRound(1);
                    }, 550);
                  } else {
                    setTimeout(() => {
                      playSuccessChime(soundSettings);
                      onWin(
                        `Hebat! Kamu sudah mengenal ${target.name} dari ${target.origin} dan suara alat musik Nusantara!`
                      );
                    }, 550);
                  }
                } else {
                  playEncourageSound(soundSettings);
                  onGentleTryAgain(
                    `Yuk, coba lagi! Itu ${inst.name}. Kita mencari yang ${target.playClue.toLowerCase()}`
                  );
                }
              }}
              className="w-full flex flex-col items-center gap-2 rounded-xl hover:bg-sky-50 p-2 cursor-pointer transition-colors"
            >
              {inst.id === 'angklung' ? (
                <div className="w-20 h-16 rounded-xl overflow-hidden border border-sky-200">
                  <ImageWithFallback
                    src={GENERATED_IMAGES.angklung}
                    alt="Angklung"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <ItemIllustrationSVG id={inst.id} size={64} />
              )}
              <span className="font-display text-sm sm:text-base font-bold text-slate-900 text-center">
                {inst.name}
              </span>
            </button>

            <button
              type="button"
              onClick={() => playTargetSound(inst.id)}
              className="text-xs font-bold text-sky-700 hover:text-sky-900 inline-flex items-center gap-1 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Coba Bunyi</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

/* =========================================================================
   PETAK 8 — Melompat di Jalur Engklek (5 Variasi Lintasan)
   ========================================================================= */
const TRACK_PATTERNS: { title: string; steps: (1 | 2)[] }[] = [
  { title: 'Lintasan Pagi Ceria', steps: [1, 2, 1, 2, 1] },
  { title: 'Lintasan Tangga Nusantara', steps: [1, 1, 2, 1, 2] },
  { title: 'Lintasan Pesawat Kertas', steps: [2, 1, 2, 1, 1] },
  { title: 'Lintasan Sayap Ganda', steps: [1, 2, 2, 1, 2] },
  { title: 'Lintasan Gunung Pelangi', steps: [2, 2, 1, 2, 1] },
];

export const MiniGame8EngklekTrack: React.FC<MiniGameProps> = ({
  player,
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const trackObj = TRACK_PATTERNS[variantIndex % TRACK_PATTERNS.length];
  const track = trackObj.steps;
  const [stepIdx, setStepIdx] = useState(0);
  const [isHopping, setIsHopping] = useState(false);

  const handleHopChoice = (feet: 1 | 2) => {
    if (isHopping || stepIdx >= track.length) return;
    const expected = track[stepIdx];

    if (feet === expected) {
      playHopSound(soundSettings);
      setIsHopping(true);
      const nextStep = stepIdx + 1;
      setStepIdx(nextStep);
      setTimeout(() => {
        setIsHopping(false);
        if (nextStep >= track.length) {
          playSuccessChime(soundSettings);
          onWin(`Kamu berhasil menyelesaikan ${trackObj.title} dengan lompatan satu dan dua kaki!`);
        }
      }, 360);
    } else {
      playEncourageSound(soundSettings);
      onGentleTryAgain(
        `Tidak apa-apa, kita coba bersama! Lihat tanda jejak kaki di petak depan: itu butuh ${expected} kaki!`
      );
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-3.5 text-center">
        <div className="text-xs font-bold text-amber-700">{trackObj.title}</div>
        <p className="font-display text-xl font-bold text-amber-950">
          Ikuti tanda jejak kaki untuk melompat sampai garis finish!
        </p>
        <p className="text-sm font-semibold text-amber-800">
          1 jejak kaki = Lompat 1 Kaki · 2 jejak kaki = Lompat 2 Kaki
        </p>
      </div>

      <div className="rounded-3xl bg-emerald-100 border-3 border-emerald-300 p-4 flex items-center justify-between gap-2 overflow-x-auto">
        {track.map((feet, idx) => {
          const passed = idx < stepIdx;
          const isNext = idx === stepIdx;
          return (
            <div
              key={idx}
              className={`flex-1 min-w-[66px] h-28 rounded-2xl border-3 flex flex-col items-center justify-between p-2 transition-all ${
                passed
                  ? 'bg-emerald-400 border-emerald-600 text-white'
                  : isNext
                  ? 'bg-amber-200 border-amber-500 ring-3 ring-amber-300'
                  : 'bg-white border-slate-300'
              }`}
            >
              <div className="flex items-center gap-0.5">
                {Array.from({ length: feet }).map((_, fIdx) => (
                  <Footprints
                    key={fIdx}
                    className={`w-5 h-5 ${passed ? 'text-white' : 'text-amber-700'}`}
                  />
                ))}
              </div>

              {isNext ? (
                <div className={isHopping ? 'animate-hop' : ''}>
                  <AvatarSVG config={player.character} size={46} mood="cheering" />
                </div>
              ) : passed ? (
                <Check className="w-6 h-6" />
              ) : (
                <span className="font-display text-sm font-bold text-slate-600">
                  {feet} Kaki
                </span>
              )}
            </div>
          );
        })}

        <div className="w-14 h-28 rounded-2xl bg-rose-500 border-3 border-white flex flex-col items-center justify-center text-white shrink-0">
          <Flag className="w-6 h-6 fill-current" />
          <span className="font-display text-xs font-bold mt-1">Ujung</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => handleHopChoice(1)}
          className="py-4 px-4 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-display text-xl font-bold flex items-center justify-center gap-2 shadow-[0_5px_0_#0369a1] active:translate-y-0.5 active:shadow-none cursor-pointer"
        >
          <Footprints className="w-6 h-6" />
          <span>LOMPAT 1 KAKI</span>
        </button>

        <button
          type="button"
          onClick={() => handleHopChoice(2)}
          className="py-4 px-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-display text-xl font-bold flex items-center justify-center gap-2 shadow-[0_5px_0_#9a3412] active:translate-y-0.5 active:shadow-none cursor-pointer"
        >
          <div className="flex">
            <Footprints className="w-5 h-5" />
            <Footprints className="w-5 h-5" />
          </div>
          <span>LOMPAT 2 KAKI</span>
        </button>
      </div>
    </div>
  );
};

/* =========================================================================
   PETAK 9 — Melengkapi Pola Batik (5 Pola Batik Berbeda)
   ========================================================================= */
interface PatternPuzzle {
  title: string;
  sequence: { shape: BatikShapeType; color: string; label: string }[];
  choices: { shape: BatikShapeType; color: string; label: string }[];
  correctLabel: string;
  hint: string;
}

const PATTERN_PUZZLES: PatternPuzzle[] = [
  {
    title: 'Lingkaran – Bunga – Lingkaran – Bunga – ...',
    sequence: [
      { shape: 'circle', color: '#0EA5E9', label: 'Lingkaran Biru' },
      { shape: 'flower', color: '#E11D48', label: 'Bunga Merah' },
      { shape: 'circle', color: '#0EA5E9', label: 'Lingkaran Biru' },
      { shape: 'flower', color: '#E11D48', label: 'Bunga Merah' },
    ],
    choices: [
      { shape: 'circle', color: '#0EA5E9', label: 'Lingkaran Biru' },
      { shape: 'triangle', color: '#F59E0B', label: 'Segitiga Kuning' },
    ],
    correctLabel: 'Lingkaran Biru',
    hint: 'Polanya bergantian: Lingkaran, Bunga, Lingkaran, Bunga...',
  },
  {
    title: 'Merah – Kuning – Merah – Kuning – ...',
    sequence: [
      { shape: 'circle', color: '#EF4444', label: 'Merah' },
      { shape: 'circle', color: '#FACC15', label: 'Kuning' },
      { shape: 'circle', color: '#EF4444', label: 'Merah' },
      { shape: 'circle', color: '#FACC15', label: 'Kuning' },
    ],
    choices: [
      { shape: 'circle', color: '#EF4444', label: 'Merah' },
      { shape: 'circle', color: '#22C55E', label: 'Hijau' },
    ],
    correctLabel: 'Merah',
    hint: 'Perhatikan warnanya bergantian: Merah, Kuning, Merah, Kuning!',
  },
  {
    title: 'Daun – Bunga – Daun – Bunga – ...',
    sequence: [
      { shape: 'leaf', color: '#16A34A', label: 'Daun Hijau' },
      { shape: 'flower', color: '#EC4899', label: 'Bunga Merah Muda' },
      { shape: 'leaf', color: '#16A34A', label: 'Daun Hijau' },
      { shape: 'flower', color: '#EC4899', label: 'Bunga Merah Muda' },
    ],
    choices: [
      { shape: 'leaf', color: '#16A34A', label: 'Daun Hijau' },
      { shape: 'star', color: '#F59E0B', label: 'Bintang Kuning' },
    ],
    correctLabel: 'Daun Hijau',
    hint: 'Setelah Bunga Merah Muda, kembali lagi ke bentuk pertama yaitu Daun!',
  },
  {
    title: 'Lingkaran – Daun – Bunga – Lingkaran – Daun – ...',
    sequence: [
      { shape: 'circle', color: '#0EA5E9', label: 'Lingkaran' },
      { shape: 'leaf', color: '#16A34A', label: 'Daun' },
      { shape: 'flower', color: '#E11D48', label: 'Bunga' },
      { shape: 'circle', color: '#0EA5E9', label: 'Lingkaran' },
      { shape: 'leaf', color: '#16A34A', label: 'Daun' },
    ],
    choices: [
      { shape: 'flower', color: '#E11D48', label: 'Bunga' },
      { shape: 'triangle', color: '#9333EA', label: 'Segitiga' },
    ],
    correctLabel: 'Bunga',
    hint: 'Ada tiga unsur berulang: Lingkaran, Daun, lalu Bunga!',
  },
  {
    title: 'Bintang – Segitiga – Bintang – Segitiga – ...',
    sequence: [
      { shape: 'star', color: '#F59E0B', label: 'Bintang' },
      { shape: 'triangle', color: '#9333EA', label: 'Segitiga' },
      { shape: 'star', color: '#F59E0B', label: 'Bintang' },
      { shape: 'triangle', color: '#9333EA', label: 'Segitiga' },
    ],
    choices: [
      { shape: 'star', color: '#F59E0B', label: 'Bintang' },
      { shape: 'line', color: '#0284C7', label: 'Garis' },
    ],
    correctLabel: 'Bintang',
    hint: 'Polanya bergantian Bintang lalu Segitiga!',
  },
];

export const MiniGame9BatikPattern: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const [round, setRound] = useState(0);
  const puzzle = PATTERN_PUZZLES[(variantIndex + round) % PATTERN_PUZZLES.length];

  const handleChoose = (label: string) => {
    if (label === puzzle.correctLabel) {
      playSuccessChime(soundSettings);
      if (round === 0) {
        setRound(1);
      } else {
        onWin('Pintar sekali! Kamu berhasil melengkapi dua pola batik Nusantara!');
      }
    } else {
      playEncourageSound(soundSettings);
      onGentleTryAgain(`Yuk, coba lagi! ${puzzle.hint}`);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-rose-50 border-2 border-rose-300 rounded-2xl p-3.5 text-center">
        <div className="text-xs font-bold text-rose-700">Pola Batik ({round + 1}/2)</div>
        <p className="font-display text-xl font-bold text-rose-950">
          Lengkapi pola batik di kotak tanda tanya!
        </p>
        <p className="text-sm font-semibold text-rose-800">{puzzle.title}</p>
      </div>

      <div className="rounded-2xl bg-amber-50 border-3 border-amber-300 p-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {puzzle.sequence.map((item, idx) => (
          <div key={idx} className="bg-white rounded-xl p-1.5 border border-amber-200">
            <BatikMotifIconSVG shape={item.shape} color={item.color} size={46} />
          </div>
        ))}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const label = e.dataTransfer.getData('text/plain');
            if (label) handleChoose(label);
          }}
          className="w-15 h-15 rounded-2xl border-3 border-dashed border-rose-500 bg-white flex items-center justify-center font-display text-2xl font-bold text-rose-500"
        >
          ?
        </div>
      </div>

      <p className="text-xs text-center font-semibold text-slate-600">
        Tarik gambar ke tanda tanya atau ketuk gambar yang benar:
      </p>

      <div className="grid grid-cols-2 gap-4">
        {puzzle.choices.map((c) => (
          <button
            key={c.label}
            type="button"
            draggable
            onDragStart={(e) => e.dataTransfer.setData('text/plain', c.label)}
            onClick={() => handleChoose(c.label)}
            className="rounded-2xl border-3 border-rose-300 bg-white hover:bg-rose-50 p-4 flex items-center justify-center gap-3 font-display text-lg font-bold text-slate-900 cursor-pointer"
          >
            <BatikMotifIconSVG shape={c.shape} color={c.color} size={42} />
            <span>{c.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

/* =========================================================================
   PETAK 10 — Menghitung Hasil Panen (5 Soal Berhitung Panen 1-10)
   ========================================================================= */
interface HarvestPuzzle {
  items: { id: ItemIconId; count: number; label: string }[];
  total: number;
  numberChoices: number[];
  prompt: string;
}

const HARVEST_PUZZLES: HarvestPuzzle[] = [
  {
    items: [
      { id: 'wortel', count: 3, label: 'wortel' },
      { id: 'tomat', count: 2, label: 'tomat' },
    ],
    total: 5,
    numberChoices: [4, 5, 6],
    prompt: 'Hitung jumlah semua hasil panen kebun: 3 wortel dan 2 tomat!',
  },
  {
    items: [
      { id: 'apel', count: 4, label: 'apel' },
      { id: 'jeruk', count: 3, label: 'jeruk' },
    ],
    total: 7,
    numberChoices: [6, 7, 8],
    prompt: 'Hitung jumlah buah panen: 4 apel dan 3 jeruk!',
  },
  {
    items: [
      { id: 'jagung', count: 5, label: 'jagung' },
      { id: 'terong', count: 4, label: 'terong' },
    ],
    total: 9,
    numberChoices: [8, 9, 10],
    prompt: 'Ada 5 jagung dan 4 terong di kebun. Berapa jumlah semuanya?',
  },
  {
    items: [
      { id: 'pisang', count: 2, label: 'pisang' },
      { id: 'mangga', count: 2, label: 'mangga' },
    ],
    total: 4,
    numberChoices: [3, 4, 5],
    prompt: 'Kelompokkan dan hitung: 2 pisang dan 2 mangga!',
  },
  {
    items: [
      { id: 'stroberi', count: 3, label: 'stroberi' },
      { id: 'tomat', count: 5, label: 'tomat' },
    ],
    total: 8,
    numberChoices: [7, 8, 9],
    prompt: 'Ada 3 stroberi dan 5 tomat segar. Berapa jumlah seluruhnya?',
  },
];

export const MiniGame10CountHarvest: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const [round, setRound] = useState(0);
  const puzzle = HARVEST_PUZZLES[(variantIndex + round) % HARVEST_PUZZLES.length];

  const handlePickNumber = (num: number) => {
    if (num === puzzle.total) {
      playSuccessChime(soundSettings);
      if (round === 0) {
        setRound(1);
      } else {
        onWin('Hebat berhitung! Semua hasil panen buah dan sayur berhasil dihitung dengan benar!');
      }
    } else {
      playEncourageSound(soundSettings);
      onGentleTryAgain('Yuk, coba lagi! Ayo tunjuk dan hitung gambarnya satu per satu.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-3.5 text-center">
        <div className="text-xs font-bold text-emerald-700">Panen Kebun ({round + 1}/2)</div>
        <p className="font-display text-xl font-bold text-emerald-950">{puzzle.prompt}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {puzzle.items.map((grp) => (
          <div
            key={grp.id}
            className="rounded-2xl bg-amber-50 border-2 border-amber-200 p-3 flex flex-col items-center gap-2"
          >
            <div className="flex flex-wrap justify-center gap-1.5">
              {Array.from({ length: grp.count }).map((_, i) => (
                <ItemIllustrationSVG key={i} id={grp.id} size={46} />
              ))}
            </div>
            <span className="font-display text-sm font-bold text-amber-900">
              {grp.count} {grp.label}
            </span>
          </div>
        ))}
      </div>

      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const val = Number(e.dataTransfer.getData('text/plain'));
          if (!Number.isNaN(val)) handlePickNumber(val);
        }}
        className="rounded-2xl border-3 border-dashed border-emerald-400 bg-emerald-50/70 p-3 text-center text-sm font-bold text-emerald-900"
      >
        Ketuk atau tarik angka jumlah yang tepat ke sini:
      </div>

      <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
        {puzzle.numberChoices.map((n) => (
          <button
            key={n}
            type="button"
            draggable
            onDragStart={(e) => e.dataTransfer.setData('text/plain', String(n))}
            onClick={() => handlePickNumber(n)}
            className="rounded-2xl border-3 border-emerald-400 bg-white hover:bg-emerald-100 py-4 font-display text-3xl font-bold text-slate-900 shadow-sm cursor-pointer"
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
};
