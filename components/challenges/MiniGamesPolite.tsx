import React, { useEffect, useState } from 'react';
import { Check, MessageCircle, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import {
  playClickSound,
  playEncourageSound,
  playSuccessChime,
  speakText,
} from '../../utils/audio';
import { PoliteSceneId, PoliteSceneSVG } from '../PoliteScenesSVG';
import { MiniGameProps } from './MiniGamesPart1';

/* =========================================================================
   PETAK 16 — Mengucapkan Salam (Mendengarkan Salam — 5 Soal Berbeda)
   ========================================================================= */
interface GreetingVariant {
  scene: PoliteSceneId;
  situation: string;
  heardSalam: string;
  speakerLabel: string;
  options: { id: string; text: string; isCorrect: boolean }[];
  winNote: string;
}

const SALAM_VARIANTS: GreetingVariant[] = [
  {
    scene: 'salam_pagi',
    situation: 'Pagi hari kamu bertemu Ibu Guru di gerbang sekolah.',
    speakerLabel: 'Ibu Guru berkata:',
    heardSalam: 'Selamat pagi, Anak-anak!',
    options: [
      { id: 'a', text: 'Selamat pagi, Ibu Guru!', isCorrect: true },
      { id: 'b', text: 'Aku mau main ayunan!', isCorrect: false },
      { id: 'c', text: 'Diam saja dan lari.', isCorrect: false },
    ],
    winNote: 'Bagus! Mengucapkan selamat pagi kepada guru adalah sikap anak santun.',
  },
  {
    scene: 'salam_teman',
    situation: 'Kamu bertemu temanmu di taman bermain.',
    speakerLabel: 'Temanmu menyapa:',
    heardSalam: 'Halo teman, selamat siang!',
    options: [
      { id: 'a', text: 'Jangan dekati aku!', isCorrect: false },
      { id: 'b', text: 'Halo! Selamat siang juga!', isCorrect: true },
      { id: 'c', text: 'Berpura-pura tidak dengar.', isCorrect: false },
    ],
    winNote: 'Hebat! Menjawab salam teman membuat suasana bermain jadi ceria.',
  },
  {
    scene: 'salam_sore',
    situation: 'Sore hari kamu bertemu Bu Dewi di halaman.',
    speakerLabel: 'Bu Dewi menyapa:',
    heardSalam: 'Selamat sore, Nak! Mau bermain ya?',
    options: [
      { id: 'a', text: 'Selamat sore, Bu Dewi!', isCorrect: true },
      { id: 'b', text: 'Selamat malam!', isCorrect: false },
      { id: 'c', text: 'Minggir, aku mau lewat!', isCorrect: false },
    ],
    winNote: 'Pintar! Membalas sapaan dengan ramah membuat semua orang senang.',
  },
  {
    scene: 'salam_pulang',
    situation: 'Bel pulang sekolah berbunyi, Pak Guru berpamitan.',
    speakerLabel: 'Pak Guru berkata:',
    heardSalam: 'Hati-hati di jalan, sampai jumpa besok!',
    options: [
      { id: 'a', text: 'Aku tidak mau pulang.', isCorrect: false },
      { id: 'b', text: 'Terima kasih! Sampai jumpa, Pak Guru!', isCorrect: true },
      { id: 'c', text: 'Selamat pagi, Pak!', isCorrect: false },
    ],
    winNote: 'Keren! Mengucapkan salam perpisahan saat pulang adalah kebiasaan baik.',
  },
  {
    scene: 'salam_kabar',
    situation: 'Teman barumu tersenyum dan menanyakan kabarmu.',
    speakerLabel: 'Temanmu bertanya:',
    heardSalam: 'Assalamualaikum, apa kabar hari ini?',
    options: [
      { id: 'a', text: 'Waalaikumsalam, kabarku baik!', isCorrect: true },
      { id: 'b', text: 'Bukan urusanmu!', isCorrect: false },
      { id: 'c', text: 'Mainanku banyak!', isCorrect: false },
    ],
    winNote: 'Mantap! Menjawab salam dan kabar dengan senyuman sangat terpuji.',
  },
];

export const MiniGame16Greeting: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const variant = SALAM_VARIANTS[variantIndex % SALAM_VARIANTS.length];
  const [hasListened, setHasListened] = useState(false);
  const [solved, setSolved] = useState(false);

  const handleListen = () => {
    playClickSound(soundSettings);
    setHasListened(true);
    speakText(`${variant.speakerLabel} ${variant.heardSalam}`, true);
  };

  useEffect(() => {
    if (soundSettings.voiceEnabled) {
      const timer = setTimeout(() => {
        speakText(`${variant.situation} ${variant.heardSalam}`, true);
        setHasListened(true);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [variant, soundSettings.voiceEnabled]);

  const handlePick = (opt: GreetingVariant['options'][number]) => {
    if (solved) return;
    if (opt.isCorrect) {
      setSolved(true);
      playSuccessChime(soundSettings);
      setTimeout(() => {
        onWin(variant.winNote);
      }, 650);
    } else {
      playEncourageSound(soundSettings);
      onGentleTryAgain('Yuk, coba lagi! Dengarkan salamnya lalu pilih balasan yang ramah ya.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-3.5 text-center">
        <p className="font-display text-lg sm:text-xl font-bold text-amber-950">
          {variant.situation}
        </p>
        <p className="text-sm font-semibold text-amber-800 mt-0.5">
          Tekan tombol Dengarkan Salam, lalu pilih jawaban salam yang santun!
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 bg-white border-2 border-slate-200 rounded-3xl p-4">
        <PoliteSceneSVG
          scene={variant.scene}
          resolved={solved}
          width={240}
          height={142}
          className="shrink-0"
        />

        <div className="flex-1 w-full space-y-3 text-center sm:text-left">
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-3">
            <div className="text-xs font-bold text-sky-700">{variant.speakerLabel}</div>
            <div className="font-display text-lg font-bold text-slate-900 mt-0.5">
              “{variant.heardSalam}”
            </div>
          </div>

          <button
            type="button"
            onClick={handleListen}
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-display text-lg font-bold py-3 px-5 shadow-[0_4px_0_#b45309] active:translate-y-0.5 active:shadow-none cursor-pointer"
          >
            <Volume2 className="w-5 h-5" />
            <span>{hasListened ? 'Dengarkan Salam Lagi' : 'Dengarkan Salam'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        {variant.options.map((opt) => (
          <div
            key={opt.id}
            className="flex items-stretch gap-2"
          >
            <button
              type="button"
              onClick={() => handlePick(opt)}
              className={`flex-1 rounded-2xl border-3 px-4 py-3.5 text-left font-display text-lg font-bold transition-all cursor-pointer ${
                solved && opt.isCorrect
                  ? 'bg-emerald-500 border-emerald-700 text-white'
                  : 'bg-white hover:bg-amber-50 border-amber-300 text-slate-900 shadow-xs'
              }`}
            >
              “{opt.text}”
            </button>
            <button
              type="button"
              onClick={() => {
                playClickSound(soundSettings);
                speakText(opt.text, true);
              }}
              className="w-13 rounded-2xl bg-sky-100 hover:bg-sky-200 border-2 border-sky-300 flex items-center justify-center text-sky-900 cursor-pointer shrink-0"
              aria-label={`Dengarkan pilihan: ${opt.text}`}
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

/* =========================================================================
   PETAK 17 — Mengucapkan Tolong (Memilih Ungkapan Berdasarkan Ilustrasi — 5 Soal)
   ========================================================================= */
interface AskHelpVariant {
  scene: PoliteSceneId;
  prompt: string;
  options: { id: string; text: string; isCorrect: boolean }[];
  winNote: string;
}

const TOLONG_VARIANTS: AskHelpVariant[] = [
  {
    scene: 'tolong_rak',
    prompt: 'Buku ceritanya ada di rak tinggi. Apa yang sebaiknya kamu katakan?',
    options: [
      { id: 'a', text: 'Ambilkan buku itu sekarang!', isCorrect: false },
      { id: 'b', text: 'Ibu, tolong ambilkan buku itu ya.', isCorrect: true },
      { id: 'c', text: 'Kenapa raknya tinggi sekali!', isCorrect: false },
    ],
    winNote: 'Hebat! Mengucapkan kata tolong membuat orang lain senang membantu kita.',
  },
  {
    scene: 'tolong_botol',
    prompt: 'Tutup botol minummu keras dan sulit dibuka. Bagaimana cara meminta bantuan?',
    options: [
      { id: 'a', text: 'Tolong bantu buka tutup botolku ya.', isCorrect: true },
      { id: 'b', text: 'Cepat buka botol ini!', isCorrect: false },
      { id: 'c', text: 'Ah, botolnya jelek!', isCorrect: false },
    ],
    winNote: 'Pintar sekali! Meminta bantuan dengan kata tolong sangat sopan.',
  },
  {
    scene: 'tolong_sepatu',
    prompt: 'Tali sepatumu lepas dan kamu belum bisa mengikatnya sendiri.',
    options: [
      { id: 'a', text: 'Ikatkan sepatuku cepat!', isCorrect: false },
      { id: 'b', text: 'Pak, tolong bantu ikat tali sepatuku.', isCorrect: true },
      { id: 'c', text: 'Biarkan saja nanti jatuh.', isCorrect: false },
    ],
    winNote: 'Bagus! Jika butuh bantuan, kita selalu ucapkan kata tolong dengan lembut.',
  },
  {
    scene: 'tolong_pensil',
    prompt: 'Pensil warnamu jatuh berserakan di lantai kelas.',
    options: [
      { id: 'a', text: 'Kamu yang harus ambil semua!', isCorrect: false },
      { id: 'b', text: 'Pungut pensilku sekarang!', isCorrect: false },
      { id: 'c', text: 'Teman, tolong bantu ambil pensilku ya.', isCorrect: true },
    ],
    winNote: 'Hebat! Teman pasti senang menolong saat kamu berbicara dengan santun.',
  },
  {
    scene: 'tolong_pintu',
    prompt: 'Kedua tanganmu membawa kotak mainan dan pintunya tertutup.',
    options: [
      { id: 'a', text: 'Tolong bukakan pintunya sebentar ya.', isCorrect: true },
      { id: 'b', text: 'Minggir! Buka pintunya!', isCorrect: false },
      { id: 'c', text: 'Kenapa pintunya ditutup sih!', isCorrect: false },
    ],
    winNote: 'Keren! Mengucapkan tolong saat membawa barang adalah contoh anak santun.',
  },
];

export const MiniGame17AskHelp: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const variant = TOLONG_VARIANTS[variantIndex % TOLONG_VARIANTS.length];
  const [solved, setSolved] = useState(false);

  const handleSelect = (opt: AskHelpVariant['options'][number]) => {
    if (solved) return;
    if (opt.isCorrect) {
      setSolved(true);
      playSuccessChime(soundSettings);
      setTimeout(() => {
        onWin(variant.winNote);
      }, 750);
    } else {
      playEncourageSound(soundSettings);
      onGentleTryAgain(
        'Yuk, coba lagi! Saat membutuhkan bantuan, gunakan kata "tolong" yang lembut ya.'
      );
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-sky-50 border-2 border-sky-300 rounded-2xl p-3.5 text-center">
        <p className="font-display text-lg sm:text-xl font-bold text-sky-950">
          {variant.prompt}
        </p>
      </div>

      <div className="flex flex-col items-center bg-white border-2 border-sky-200 rounded-3xl p-4">
        <PoliteSceneSVG scene={variant.scene} resolved={solved} width={280} height={165} />
        {solved && (
          <div className="mt-2 font-display text-base font-bold text-emerald-700 flex items-center gap-1.5">
            <Sparkles className="w-5 h-5" />
            <span>Hore! Karena berkata tolong dengan santun, kamu langsung dibantu!</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        {variant.options.map((opt) => (
          <div key={opt.id} className="flex items-stretch gap-2">
            <button
              type="button"
              onClick={() => handleSelect(opt)}
              className={`flex-1 rounded-2xl border-3 px-4 py-3.5 text-left font-display text-lg font-bold transition-all cursor-pointer ${
                solved && opt.isCorrect
                  ? 'bg-emerald-500 border-emerald-700 text-white'
                  : 'bg-white hover:bg-sky-50 border-sky-300 text-slate-900'
              }`}
            >
              “{opt.text}”
            </button>
            <button
              type="button"
              onClick={() => {
                playClickSound(soundSettings);
                speakText(opt.text, true);
              }}
              className="w-13 rounded-2xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 flex items-center justify-center text-amber-900 cursor-pointer shrink-0"
              aria-label={`Dengarkan ungkapan: ${opt.text}`}
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

/* =========================================================================
   PETAK 18 — Mengucapkan Terima Kasih (Mencocokkan Gambar & Kalimat — 5 Soal)
   ========================================================================= */
interface ThankYouPair {
  id: string;
  scene: PoliteSceneId;
  sceneLabel: string;
  sentence: string;
}

const THANK_YOU_SETS: ThankYouPair[][] = [
  [
    {
      id: 'pensil',
      scene: 'terima_pensil',
      sceneLabel: 'Teman meminjamkan pensil',
      sentence: 'Terima kasih sudah meminjamkan pensil!',
    },
    {
      id: 'kue',
      scene: 'terima_kue',
      sceneLabel: 'Teman berbagi kue lezat',
      sentence: 'Terima kasih sudah berbagi kue!',
    },
  ],
  [
    {
      id: 'tas',
      scene: 'terima_tas',
      sceneLabel: 'Ibu membantu membawakan tas',
      sentence: 'Terima kasih sudah membawakan tasku, Bu!',
    },
    {
      id: 'bola',
      scene: 'terima_bola',
      sceneLabel: 'Kakak mengambilkan bola',
      sentence: 'Terima kasih sudah mengambilkan bola!',
    },
  ],
  [
    {
      id: 'payung',
      scene: 'terima_payung',
      sceneLabel: 'Teman berbagi payung saat hujan',
      sentence: 'Terima kasih sudah berbagi payung!',
    },
    {
      id: 'celemek',
      scene: 'terima_celemek',
      sceneLabel: 'Ibu guru memakaikan celemek',
      sentence: 'Terima kasih bantuannya, Bu Guru!',
    },
  ],
  [
    {
      id: 'bola2',
      scene: 'terima_bola',
      sceneLabel: 'Teman mengoper bola mainan',
      sentence: 'Terima kasih sudah mengoper bola!',
    },
    {
      id: 'pensil2',
      scene: 'terima_pensil',
      sceneLabel: 'Teman memberi pensil warna',
      sentence: 'Terima kasih pensil warnanya, Teman!',
    },
  ],
  [
    {
      id: 'kue2',
      scene: 'terima_kue',
      sceneLabel: 'Nenek memberi kue hangat',
      sentence: 'Terima kasih kuenya, Nek!',
    },
    {
      id: 'payung2',
      scene: 'terima_payung',
      sceneLabel: 'Ayah memayungi saat gerimis',
      sentence: 'Terima kasih sudah memayungi aku!',
    },
  ],
];

export const MiniGame18ThankYouMatch: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const pairs = THANK_YOU_SETS[variantIndex % THANK_YOU_SETS.length];
  const reversedSentences = [...pairs].reverse();

  const [selectedSceneId, setSelectedSceneId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);

  const handleMatchAttempt = (sceneId: string, sentenceId: string) => {
    if (matchedIds.includes(sceneId)) return;

    if (sceneId === sentenceId) {
      playSuccessChime(soundSettings);
      const next = [...matchedIds, sceneId];
      setMatchedIds(next);
      setSelectedSceneId(null);

      if (next.length >= pairs.length) {
        setTimeout(() => {
          onWin(
            'Pintar sekali! Saat menerima bantuan atau pemberian, kita selalu ucapkan terima kasih!'
          );
        }, 550);
      }
    } else {
      playEncourageSound(soundSettings);
      setSelectedSceneId(null);
      onGentleTryAgain(
        'Belum cocok nih, ayo lihat gambar bantuannya dan dengarkan kalimat terima kasihnya!'
      );
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-pink-50 border-2 border-pink-300 rounded-2xl p-3.5 text-center">
        <p className="font-display text-lg sm:text-xl font-bold text-pink-950">
          Cocokkan gambar bantuan dengan kalimat “Terima kasih” yang tepat!
        </p>
        <p className="text-sm font-semibold text-pink-800 mt-0.5">
          Tarik gambar ke kalimat, atau ketuk gambar lalu ketuk kalimatnya.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        {/* Left: Cartoon Scenes */}
        <div className="space-y-3">
          {pairs.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedSceneId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                draggable={!isMatched}
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', item.id);
                  setSelectedSceneId(item.id);
                }}
                onClick={() => {
                  if (isMatched) return;
                  playClickSound(soundSettings);
                  setSelectedSceneId(item.id);
                }}
                className={`w-full rounded-2xl p-2.5 border-3 transition-all flex flex-col items-center gap-1.5 cursor-pointer ${
                  isMatched
                    ? 'bg-emerald-50 border-emerald-400 opacity-75'
                    : isSelected
                    ? 'bg-amber-100 border-amber-500 scale-[1.02] shadow-md'
                    : 'bg-white hover:bg-pink-50 border-pink-200'
                }`}
              >
                <PoliteSceneSVG scene={item.scene} resolved={isMatched} width={210} height={124} />
                <div className="font-display text-sm font-bold text-slate-800 flex items-center gap-1">
                  {isMatched && <Check className="w-4 h-4 text-emerald-600" />}
                  <span>{item.sceneLabel}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Polite Sentence Cards */}
        <div className="space-y-3">
          {reversedSentences.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            return (
              <div
                key={item.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const draggedId = e.dataTransfer.getData('text/plain') || selectedSceneId;
                  if (draggedId) {
                    handleMatchAttempt(draggedId, item.id);
                  }
                }}
                className={`rounded-2xl border-3 p-3.5 transition-all flex items-center gap-2.5 ${
                  isMatched
                    ? 'bg-emerald-100 border-emerald-500 text-emerald-900'
                    : selectedSceneId
                    ? 'bg-amber-50 border-amber-400 border-dashed text-slate-900'
                    : 'bg-white border-pink-300 text-slate-900'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (isMatched) return;
                    if (selectedSceneId) {
                      handleMatchAttempt(selectedSceneId, item.id);
                    } else {
                      playClickSound(soundSettings);
                      speakText(item.sentence, true);
                    }
                  }}
                  className="flex-1 text-left font-display text-base sm:text-lg font-bold cursor-pointer"
                >
                  “{item.sentence}”
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundSettings);
                    speakText(item.sentence, true);
                  }}
                  className="w-11 h-11 rounded-xl bg-pink-100 hover:bg-pink-200 flex items-center justify-center text-pink-900 shrink-0 cursor-pointer"
                  aria-label={`Dengarkan kalimat: ${item.sentence}`}
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   PETAK 19 — Mengucapkan Maaf (Melengkapi Percakapan — 5 Soal Berbeda)
   ========================================================================= */
interface SorryDialogueVariant {
  scene: PoliteSceneId;
  friendLine: string;
  myPrefix: string;
  options: { id: string; text: string; isCorrect: boolean }[];
  winNote: string;
}

const MAAF_VARIANTS: SorryDialogueVariant[] = [
  {
    scene: 'maaf_balok',
    friendLine: 'Wah, menara balokku tersenggol dan jatuh!',
    myPrefix: 'Kamu berkata:',
    options: [
      { id: 'a', text: 'Maaf ya, aku tidak sengaja menyenggolnya.', isCorrect: true },
      { id: 'b', text: 'Biarin saja, salahmu sendiri!', isCorrect: false },
      { id: 'c', text: 'Baloknya memang jelek.', isCorrect: false },
    ],
    winNote: 'Hebat! Mengucapkan maaf saat berbuat salah membuat teman tetap rukun.',
  },
  {
    scene: 'maaf_air',
    friendLine: 'Ups, gelas airku tumpah di meja!',
    myPrefix: 'Kamu berkata:',
    options: [
      { id: 'a', text: 'Kamu jangan marah dong!', isCorrect: false },
      { id: 'b', text: 'Maaf, aku tidak sengaja. Ayo kita lap bersama!', isCorrect: true },
      { id: 'c', text: 'Bukan aku yang menumpahkan!', isCorrect: false },
    ],
    winNote: 'Pintar sekali! Meminta maaf dan ikut membantu membersihkan adalah sikap terpuji.',
  },
  {
    scene: 'maaf_kaki',
    friendLine: 'Aduh, kakiku terinjak saat kita berlari!',
    myPrefix: 'Kamu berkata:',
    options: [
      { id: 'a', text: 'Siapa suruh berdiri di situ!', isCorrect: false },
      { id: 'b', text: 'Kamu lambat sekali larinya.', isCorrect: false },
      { id: 'c', text: 'Maaf ya teman, apakah kakimu sakit?', isCorrect: true },
    ],
    winNote: 'Bagus sekali! Meminta maaf dan menanyakan keadaan teman menunjukkan rasa sayang.',
  },
  {
    scene: 'maaf_buku',
    friendLine: 'Oh, buku gambarku jatuh ke lantai!',
    myPrefix: 'Kamu berkata:',
    options: [
      { id: 'a', text: 'Maaf ya, aku menyenggol bukumu. Ini kuambilkan.', isCorrect: true },
      { id: 'b', text: 'Ambil saja sendiri bukumu!', isCorrect: false },
      { id: 'c', text: 'Aku mau pulang saja.', isCorrect: false },
    ],
    winNote: 'Keren! Mengakui kesalahan dengan kata maaf membuat semua merasa nyaman.',
  },
  {
    scene: 'maaf_krayon',
    friendLine: 'Yah, krayon merahku patah waktu aku pinjamkan.',
    myPrefix: 'Kamu berkata:',
    options: [
      { id: 'a', text: 'Krayonmu memang mudah patah!', isCorrect: false },
      { id: 'b', text: 'Maaf ya, aku menekan terlalu kuat tadi.', isCorrect: true },
      { id: 'c', text: 'Aku tidak mau dengar!', isCorrect: false },
    ],
    winNote: 'Mantap! Berkata maaf dengan tulus adalah tanda anak yang berani dan jujur.',
  },
];

export const MiniGame19SorryDialogue: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const variant = MAAF_VARIANTS[variantIndex % MAAF_VARIANTS.length];
  const [filledReply, setFilledReply] = useState<string | null>(null);

  const handleSelectBubble = (opt: SorryDialogueVariant['options'][number]) => {
    if (filledReply) return;
    if (opt.isCorrect) {
      setFilledReply(opt.text);
      playSuccessChime(soundSettings);
      setTimeout(() => {
        onWin(variant.winNote);
      }, 750);
    } else {
      playEncourageSound(soundSettings);
      onGentleTryAgain(
        'Tidak apa-apa, kita coba bersama! Pilih kalimat permintaan maaf yang lembut ya.'
      );
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-purple-50 border-2 border-purple-300 rounded-2xl p-3.5 text-center">
        <p className="font-display text-lg sm:text-xl font-bold text-purple-950">
          Lengkapi percakapan dengan ucapan maaf yang santun!
        </p>
      </div>

      <div className="rounded-3xl bg-white border-2 border-purple-200 p-4 space-y-3">
        <div className="flex justify-center">
          <PoliteSceneSVG
            scene={variant.scene}
            resolved={Boolean(filledReply)}
            width={270}
            height={155}
          />
        </div>

        {/* Speech Bubble Dialogue */}
        <div className="space-y-2.5">
          <div className="flex items-start gap-2.5 bg-amber-50 border-2 border-amber-300 rounded-2xl p-3">
            <MessageCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="text-xs font-bold text-amber-800">Temanmu:</div>
              <div className="font-display text-base sm:text-lg font-bold text-slate-900">
                “{variant.friendLine}”
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                playClickSound(soundSettings);
                speakText(variant.friendLine, true);
              }}
              className="w-10 h-10 rounded-xl bg-white border border-amber-300 flex items-center justify-center text-amber-800 cursor-pointer shrink-0"
              aria-label="Dengarkan ucapan teman"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          <div
            className={`rounded-2xl border-2 p-3 transition-all ${
              filledReply
                ? 'bg-emerald-50 border-emerald-400'
                : 'bg-purple-50 border-dashed border-purple-400'
            }`}
          >
            <div className="text-xs font-bold text-purple-800">{variant.myPrefix}</div>
            <div className="font-display text-base sm:text-lg font-bold text-slate-900 mt-0.5">
              {filledReply ? `“${filledReply}”` : '“... (Pilih balasan percakapan di bawah)”'}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        {variant.options.map((opt) => (
          <div key={opt.id} className="flex items-stretch gap-2">
            <button
              type="button"
              onClick={() => handleSelectBubble(opt)}
              className={`flex-1 rounded-2xl border-3 px-4 py-3 text-left font-display text-base sm:text-lg font-bold transition-all cursor-pointer ${
                filledReply === opt.text
                  ? 'bg-emerald-500 border-emerald-700 text-white'
                  : 'bg-white hover:bg-purple-50 border-purple-300 text-slate-900'
              }`}
            >
              “{opt.text}”
            </button>
            <button
              type="button"
              onClick={() => {
                playClickSound(soundSettings);
                speakText(opt.text, true);
              }}
              className="w-12 rounded-2xl bg-purple-100 hover:bg-purple-200 border-2 border-purple-300 flex items-center justify-center text-purple-900 cursor-pointer shrink-0"
              aria-label={`Dengarkan balasan: ${opt.text}`}
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

/* =========================================================================
   PETAK 20 — Mengucapkan Permisi (Menyusun Kata Jadi Kalimat — 5 Soal Berbeda)
   ========================================================================= */
interface ExcuseMeVariant {
  scene: PoliteSceneId;
  prompt: string;
  correctWords: string[];
  shuffledWords: string[];
  winNote: string;
}

const PERMISI_VARIANTS: ExcuseMeVariant[] = [
  {
    scene: 'permisi_guru',
    prompt: 'Kamu berjalan melewati Ibu Guru. Susun kata menjadi kalimat santun!',
    correctWords: ['Permisi,', 'Bu,', 'saya', 'lewat.'],
    shuffledWords: ['saya', 'Permisi,', 'lewat.', 'Bu,'],
    winNote: 'Hebat! Mengucapkan permisi saat melewati orang lain sangat sopan.',
  },
  {
    scene: 'permisi_nenek',
    prompt: 'Kamu hendak lewat di depan Nenek yang duduk di teras.',
    correctWords: ['Permisi,', 'Nek,', 'mau', 'lewat.'],
    shuffledWords: ['mau', 'Nek,', 'lewat.', 'Permisi,'],
    winNote: 'Pintar! Nenek pasti tersenyum senang mendengar kamu berkata permisi.',
  },
  {
    scene: 'permisi_teman',
    prompt: 'Kamu lewat di antara teman-teman yang sedang bermain balok.',
    correctWords: ['Permisi,', 'teman,', 'aku', 'lewat.'],
    shuffledWords: ['aku', 'Permisi,', 'lewat.', 'teman,'],
    winNote: 'Bagus sekali! Berkata permisi membuat teman tidak kaget saat kamu lewat.',
  },
  {
    scene: 'permisi_pakguru',
    prompt: 'Kamu berjalan melewati Pak Guru di depan kelas.',
    correctWords: ['Permisi,', 'Pak,', 'saya', 'lewat.'],
    shuffledWords: ['lewat.', 'Pak,', 'Permisi,', 'saya'],
    winNote: 'Keren! Anak yang santun selalu membungkuk sedikit dan ucapkan permisi.',
  },
  {
    scene: 'permisi_ibu',
    prompt: 'Kamu ingin melewati Ibu yang sedang merapikan ruang tamu.',
    correctWords: ['Permisi,', 'Ibu,', 'aku', 'lewat.'],
    shuffledWords: ['Ibu,', 'aku', 'Permisi,', 'lewat.'],
    winNote: 'Mantap! Kalimat permisi sudah tersusun rapi dan sopan!',
  },
];

export const MiniGame20ExcuseMeOrder: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const variant = PERMISI_VARIANTS[variantIndex % PERMISI_VARIANTS.length];
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [solved, setSolved] = useState(false);

  const builtWords = pickedIndices.map((idx) => variant.shuffledWords[idx]);
  const fullCorrectSentence = variant.correctWords.join(' ');

  const handleToggleWord = (wordIdx: number) => {
    if (solved) return;
    playClickSound(soundSettings);
    if (soundSettings.voiceEnabled) {
      speakText(variant.shuffledWords[wordIdx], true);
    }
    if (pickedIndices.includes(wordIdx)) {
      setPickedIndices((prev) => prev.filter((i) => i !== wordIdx));
    } else {
      setPickedIndices((prev) => [...prev, wordIdx]);
    }
  };

  const handleCheck = () => {
    if (solved) return;
    if (builtWords.length < variant.correctWords.length) {
      playEncourageSound(soundSettings);
      onGentleTryAgain('Ayo susun semua kata sampai penuh dulu ya!');
      return;
    }

    if (builtWords.join(' ') === fullCorrectSentence) {
      setSolved(true);
      playSuccessChime(soundSettings);
      setTimeout(() => {
        onWin(variant.winNote);
      }, 750);
    } else {
      playEncourageSound(soundSettings);
      onGentleTryAgain(
        'Belum tepat susunannya! Ayo mulai dengan kata "Permisi," di awal kalimat.'
      );
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-3.5 text-center">
        <p className="font-display text-lg sm:text-xl font-bold text-emerald-950">
          {variant.prompt}
        </p>
      </div>

      <div className="flex flex-col items-center bg-white border-2 border-emerald-200 rounded-3xl p-4">
        <PoliteSceneSVG scene={variant.scene} resolved={solved} width={270} height={152} />
      </div>

      {/* Sentence Slot Tray */}
      <div className="rounded-2xl bg-amber-50 border-3 border-amber-300 p-3.5 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wide text-amber-800">
            Susunan Kalimatmu:
          </span>
          <button
            type="button"
            onClick={() => {
              playClickSound(soundSettings);
              speakText(fullCorrectSentence, true);
            }}
            className="inline-flex items-center gap-1 text-xs font-bold text-amber-900 bg-white border border-amber-300 rounded-xl px-2.5 py-1 cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Dengar Contoh</span>
          </button>
        </div>

        <div className="min-h-[54px] flex flex-wrap items-center justify-center gap-2 bg-white rounded-2xl border-2 border-dashed border-amber-300 p-2.5">
          {pickedIndices.length === 0 ? (
            <span className="text-sm font-semibold text-slate-400">
              Ketuk kartu kata di bawah untuk menyusun kalimat...
            </span>
          ) : (
            pickedIndices.map((wordIdx, pos) => (
              <button
                key={`${wordIdx}-${pos}`}
                type="button"
                onClick={() => handleToggleWord(wordIdx)}
                className="px-3.5 py-2 rounded-xl bg-emerald-500 text-white font-display text-lg font-bold shadow-xs cursor-pointer"
              >
                {variant.shuffledWords[wordIdx]}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Shuffled Word Tiles */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {variant.shuffledWords.map((word, idx) => {
          const used = pickedIndices.includes(idx);
          return (
            <button
              key={idx}
              type="button"
              disabled={used}
              onClick={() => handleToggleWord(idx)}
              className={`px-4 py-2.5 rounded-2xl border-3 font-display text-lg font-bold transition-all ${
                used
                  ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-default'
                  : 'bg-white hover:bg-emerald-50 border-emerald-400 text-slate-900 shadow-[0_3px_0_#16a34a] active:translate-y-0.5 active:shadow-none cursor-pointer'
              }`}
            >
              {word}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-3 pt-1">
        <button
          type="button"
          onClick={() => {
            playClickSound(soundSettings);
            setPickedIndices([]);
          }}
          className="inline-flex items-center gap-1.5 rounded-2xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-300 px-4 py-3 font-display text-base font-bold text-slate-800 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Ulangi</span>
        </button>

        <button
          type="button"
          onClick={handleCheck}
          className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-display text-lg font-bold px-7 py-3 shadow-[0_4px_0_#15803d] active:translate-y-0.5 active:shadow-none cursor-pointer"
        >
          <Check className="w-5 h-5" />
          <span>CEK KALIMAT</span>
        </button>
      </div>
    </div>
  );
};

/* =========================================================================
   PETAK 21 — Meminta Izin Meminjam Barang (Simulasi 2-Tahap — 5 Soal Berbeda)
   ========================================================================= */
interface AskPermissionVariant {
  scene: PoliteSceneId;
  itemName: string;
  politeSentence: string;
  impoliteSentence: string;
  friendReply: string;
  winNote: string;
}

const IZIN_VARIANTS: AskPermissionVariant[] = [
  {
    scene: 'izin_penghapus',
    itemName: 'penghapus milik temanmu',
    politeSentence: 'Bolehkah aku pinjam penghapusmu sebentar?',
    impoliteSentence: 'Aku ambil penghapusmu ya, jangan pelit!',
    friendReply: 'Boleh, silakan pakai!',
    winNote: 'Hebat! Meminta izin sebelum meminjam barang membuat teman percaya padamu.',
  },
  {
    scene: 'izin_bola',
    itemName: 'bola milik temanmu',
    politeSentence: 'Teman, bolehkah aku ikut pinjam bolanya?',
    impoliteSentence: 'Bola ini milikku sekarang!',
    friendReply: 'Tentu saja, ayo main bersama!',
    winNote: 'Pintar sekali! Meminta izin sebelum meminjam bola adalah kebiasaan anak baik.',
  },
  {
    scene: 'izin_buku',
    itemName: 'buku cerita bergambar',
    politeSentence: 'Bolehkah aku pinjam buku ceritamu setelah ini?',
    impoliteSentence: 'Sini bukunya, aku mau baca duluan!',
    friendReply: 'Silakan, baca dengan hati-hati ya!',
    winNote: 'Bagus sekali! Kamu sudah menjaga sopan santun saat ingin meminjam buku.',
  },
  {
    scene: 'izin_krayon',
    itemName: 'krayon warna-warni temanmu',
    politeSentence: 'Permisi teman, bolehkah aku pinjam krayon hijaumu?',
    impoliteSentence: 'Aku ambil saja krayonnya tanpa bilang.',
    friendReply: 'Boleh dong, ini krayon hijaunya!',
    winNote: 'Keren! Meminta izin dengan ramah membuat kegiatan mewarnai makin seru.',
  },
  {
    scene: 'izin_mobil',
    itemName: 'mainan mobil kayu temanmu',
    politeSentence: 'Bolehkah aku meminjam mobil mainanmu sebentar?',
    impoliteSentence: 'Kasih aku mobilnya sekarang!',
    friendReply: 'Boleh, nanti kembalikan lagi ya!',
    winNote: 'Luar biasa! Kamu berhasil menaklukkan seluruh Petualangan Engklek dengan santun!',
  },
];

export const MiniGame21AskPermission: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const variant = IZIN_VARIANTS[variantIndex % IZIN_VARIANTS.length];
  const [step, setStep] = useState<1 | 2>(1);
  const [solved, setSolved] = useState(false);

  const sentenceChoices =
    variantIndex % 2 === 0
      ? [
          { text: variant.politeSentence, isCorrect: true },
          { text: variant.impoliteSentence, isCorrect: false },
        ]
      : [
          { text: variant.impoliteSentence, isCorrect: false },
          { text: variant.politeSentence, isCorrect: true },
        ];

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-3.5 text-center">
        <div className="text-xs font-bold uppercase tracking-wide text-orange-700">
          Langkah {step} dari 2
        </div>
        <p className="font-display text-lg sm:text-xl font-bold text-amber-950 mt-0.5">
          {step === 1
            ? `Kamu ingin meminjam ${variant.itemName}. Apa yang harus kamu lakukan dulu?`
            : `Sekarang pilih kalimat meminta izin yang paling santun!`}
        </p>
      </div>

      <div className="flex flex-col items-center bg-white border-2 border-amber-200 rounded-3xl p-4 space-y-2">
        <PoliteSceneSVG scene={variant.scene} resolved={solved} width={280} height={160} />
        {solved && (
          <div className="rounded-2xl bg-emerald-100 border-2 border-emerald-400 px-4 py-2 font-display text-base font-bold text-emerald-900">
            Teman menjawab: “{variant.friendReply}”
          </div>
        )}
      </div>

      {step === 1 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              playEncourageSound(soundSettings);
              onGentleTryAgain(
                'Eh, jangan langsung diambil diam-diam ya! Tanya dan minta izin dulu kepada teman.'
              );
            }}
            className="rounded-2xl bg-white hover:bg-rose-50 border-3 border-rose-300 p-4 font-display text-lg font-bold text-slate-900 cursor-pointer"
          >
            Ambil Langsung Diam-Diam
          </button>

          <button
            type="button"
            onClick={() => {
              playSuccessChime(soundSettings);
              if (soundSettings.voiceEnabled) {
                speakText('Bagus! Kita harus bertanya dulu sebelum meminjam.', true);
              }
              setStep(2);
            }}
            className="rounded-2xl bg-emerald-500 hover:bg-emerald-600 border-3 border-emerald-700 p-4 font-display text-lg font-bold text-white shadow-[0_4px_0_#15803d] active:translate-y-0.5 active:shadow-none cursor-pointer"
          >
            Tanya & Minta Izin Dulu
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2.5">
          {sentenceChoices.map((choice, idx) => (
            <div key={idx} className="flex items-stretch gap-2">
              <button
                type="button"
                onClick={() => {
                  if (solved) return;
                  if (choice.isCorrect) {
                    setSolved(true);
                    playSuccessChime(soundSettings);
                    setTimeout(() => {
                      onWin(variant.winNote);
                    }, 800);
                  } else {
                    playEncourageSound(soundSettings);
                    onGentleTryAgain(
                      'Yuk, coba lagi! Gunakan kata "Bolehkah aku pinjam..." agar terdengar santun.'
                    );
                  }
                }}
                className={`flex-1 rounded-2xl border-3 px-4 py-3.5 text-left font-display text-lg font-bold transition-all cursor-pointer ${
                  solved && choice.isCorrect
                    ? 'bg-emerald-500 border-emerald-700 text-white'
                    : 'bg-white hover:bg-amber-50 border-amber-300 text-slate-900'
                }`}
              >
                “{choice.text}”
              </button>
              <button
                type="button"
                onClick={() => {
                  playClickSound(soundSettings);
                  speakText(choice.text, true);
                }}
                className="w-13 rounded-2xl bg-sky-100 hover:bg-sky-200 border-2 border-sky-300 flex items-center justify-center text-sky-900 cursor-pointer shrink-0"
                aria-label={`Dengarkan kalimat: ${choice.text}`}
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
