import React, { useMemo, useState } from 'react';
import { CheckCircle2, Eraser, ShoppingBasket, Sparkles } from 'lucide-react';
import { GENERATED_IMAGES } from '../../data/challenges';
import { BatikCell, BatikShapeType } from '../../types/game';
import {
  playClickSound,
  playEncourageSound,
  playSuccessChime,
} from '../../utils/audio';
import { ImageWithFallback } from '../Illustrations';
import {
  BatikMotifIconSVG,
  ItemIconId,
  ItemIllustrationSVG,
} from '../MiniGameIllustrations';
import { MiniGameProps } from './MiniGamesPart1';

/* =========================================================================
   PETAK 11 — Eksperimen Terapung & Tenggelam (5 Set Eksperimen Berbeda)
   ========================================================================= */
interface WaterObject {
  id: ItemIconId;
  label: string;
  group: 'terapung' | 'tenggelam';
  explanation: string;
}

const WATER_OBJECTS: Record<string, WaterObject> = {
  daun: {
    id: 'daun',
    label: 'Daun',
    group: 'terapung',
    explanation:
      'Daun umumnya dapat mengapung di air, meski hasilnya bisa berbeda tergantung jenis dan kondisi daunnya.',
  },
  batu: {
    id: 'batu',
    label: 'Batu',
    group: 'tenggelam',
    explanation:
      'Batu terasa padat dan berat sehingga cenderung tenggelam ke dasar wadah air.',
  },
  perahu_kertas: {
    id: 'perahu_kertas',
    label: 'Perahu Kertas',
    group: 'terapung',
    explanation:
      'Perahu kertas yang ringan biasanya mengapung di permukaan sebelum kertasnya basah seluruhnya.',
  },
  sendok: {
    id: 'sendok',
    label: 'Sendok Logam',
    group: 'tenggelam',
    explanation:
      'Sendok logam yang padat biasanya tenggelam saat dimasukkan ke dalam air.',
  },
  kayu: {
    id: 'kayu',
    label: 'Potongan Kayu',
    group: 'terapung',
    explanation:
      'Potongan kayu ringan umumnya terapung, namun jenis kayu yang sangat padat bisa berbeda.',
  },
  bola_plastik: {
    id: 'bola_plastik',
    label: 'Bola Plastik',
    group: 'terapung',
    explanation:
      'Bola plastik berisi udara sangat ringan sehingga umumnya mengapung di atas air.',
  },
  kunci: {
    id: 'kunci',
    label: 'Kunci Logam',
    group: 'tenggelam',
    explanation:
      'Kunci terbuat dari logam padat sehingga cenderung tenggelam ke dasar wadah.',
  },
};

const WATER_SETS: string[][] = [
  ['daun', 'batu', 'perahu_kertas', 'sendok'],
  ['kayu', 'kunci', 'bola_plastik', 'batu'],
  ['daun', 'kunci', 'bola_plastik', 'sendok'],
  ['perahu_kertas', 'batu', 'kayu', 'kunci'],
  ['daun', 'sendok', 'bola_plastik', 'perahu_kertas'],
];

export const MiniGame11ScienceWater: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const activeItems = useMemo(() => {
    const keys = WATER_SETS[variantIndex % WATER_SETS.length];
    return keys.map((k) => WATER_OBJECTS[k]);
  }, [variantIndex]);

  const [selectedId, setSelectedId] = useState<ItemIconId | null>(null);
  const [sortedItems, setSortedItems] = useState<Record<string, 'terapung' | 'tenggelam'>>({});
  const [simulatingItem, setSimulatingItem] = useState<WaterObject | null>(null);

  const handlePlaceInGroup = (objId: ItemIconId, group: 'terapung' | 'tenggelam') => {
    if (sortedItems[objId]) return;
    const obj = activeItems.find((o) => o.id === objId);
    if (!obj) return;

    if (obj.group === group) {
      playSuccessChime(soundSettings);
      const next = { ...sortedItems, [objId]: group };
      setSortedItems(next);
      setSelectedId(null);
      setSimulatingItem(obj);

      if (Object.keys(next).length >= activeItems.length) {
        setTimeout(() => {
          onWin(
            'Hebat! Kamu sudah mencoba eksperimen terapung dan tenggelam. Ingat, hasil benda di air bisa berbeda tergantung bahan, bentuk, dan kondisinya!'
          );
        }, 1150);
      }
    } else {
      playEncourageSound(soundSettings);
      setSelectedId(null);
      onGentleTryAgain(
        `Yuk, coba lagi! Bayangkan jika ${obj.label.toLowerCase()} masuk ke ember air: apakah ringan mengambang atau berat turun ke dasar?`
      );
    }
  };

  const remaining = activeItems.filter((item) => !sortedItems[item.id]);

  return (
    <div className="space-y-4">
      <div className="bg-cyan-50 border-2 border-cyan-300 rounded-2xl p-3.5 text-center">
        <p className="font-display text-xl font-bold text-cyan-950">
          Kelompokkan benda ke kelompok Terapung atau Tenggelam!
        </p>
        <p className="text-sm font-semibold text-cyan-800">
          Tarik benda atau ketuk benda lalu ketuk kelompoknya untuk melihat simulasi air.
        </p>
      </div>

      <div className="rounded-3xl bg-gradient-to-b from-sky-50 to-cyan-100 border-3 border-cyan-300 p-3 flex flex-col sm:flex-row items-center gap-4">
        <svg width="170" height="115" viewBox="0 0 180 120" className="shrink-0" aria-label="Simulasi wadah air">
          <path d="M20 26 L160 26 L148 106 C146 112, 34 112, 32 106 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
          <path d="M26 48 Q58 42 90 48 T154 48 L146 102 C144 108, 36 108, 34 102 Z" fill="#38BDF8" fillOpacity="0.6" />
          {simulatingItem && (
            <g
              className={simulatingItem.group === 'terapung' ? 'animate-float-water' : ''}
              transform={
                simulatingItem.group === 'terapung'
                  ? 'translate(65, 22) scale(0.65)'
                  : 'translate(65, 62) scale(0.65)'
              }
            >
              <ItemIllustrationSVG id={simulatingItem.id} size={76} />
            </g>
          )}
        </svg>

        <div className="text-center sm:text-left">
          {simulatingItem ? (
            <div className="space-y-1">
              <div className="font-display text-lg font-bold text-cyan-950">
                Hasil Simulasi: {simulatingItem.label} (
                {simulatingItem.group === 'terapung' ? 'Terapung' : 'Tenggelam'})
              </div>
              <p className="text-sm font-medium text-slate-700">{simulatingItem.explanation}</p>
            </div>
          ) : (
            <p className="text-sm font-semibold text-cyan-900">
              Pilih salah satu benda di bawah ini dan masukkan ke kelompok yang sesuai!
            </p>
          )}
        </div>
      </div>

      {remaining.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2.5">
          {remaining.map((obj) => {
            const isSel = selectedId === obj.id;
            return (
              <button
                key={obj.id}
                type="button"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', obj.id);
                  setSelectedId(obj.id);
                }}
                onClick={() => {
                  playClickSound(soundSettings);
                  setSelectedId(isSel ? null : obj.id);
                }}
                className={`rounded-2xl border-3 p-2.5 flex flex-col items-center gap-1 transition-all ${
                  isSel
                    ? 'bg-amber-100 border-amber-500 ring-3 ring-amber-200 scale-105 cursor-pointer'
                    : 'bg-white border-cyan-200 hover:bg-cyan-50 cursor-grab'
                }`}
              >
                <ItemIllustrationSVG id={obj.id} size={50} />
                <span className="font-display text-sm font-bold text-slate-800">{obj.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3.5">
        {(['terapung', 'tenggelam'] as const).map((grp) => {
          const itemsInGrp = activeItems.filter((o) => sortedItems[o.id] === grp);
          return (
            <button
              key={grp}
              type="button"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const id = (e.dataTransfer.getData('text/plain') || selectedId) as ItemIconId;
                if (id) handlePlaceInGroup(id, grp);
              }}
              onClick={() => {
                if (selectedId) handlePlaceInGroup(selectedId, grp);
              }}
              className={`rounded-2xl border-3 border-dashed p-3.5 min-h-[105px] flex flex-col items-center gap-2 transition-colors cursor-pointer ${
                grp === 'terapung'
                  ? 'bg-sky-50 border-sky-400 hover:bg-sky-100'
                  : 'bg-slate-100 border-slate-400 hover:bg-slate-200'
              }`}
            >
              <span className="font-display text-lg font-bold text-slate-900">
                {grp === 'terapung' ? 'Kelompok Terapung' : 'Kelompok Tenggelam'}
              </span>
              <div className="flex flex-wrap justify-center gap-1.5">
                {itemsInGrp.map((o) => (
                  <div key={o.id} className="bg-white rounded-xl p-1 border border-emerald-400">
                    <ItemIllustrationSVG id={o.id} size={36} />
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* =========================================================================
   PETAK 12 — Puzzle Rumah Adat (5 Variasi Puzzle)
   ========================================================================= */
const HOUSE_PUZZLES = [
  { name: 'Rumah Tongkonan', image: GENERATED_IMAGES.tongkonan, cols: 2 },
  { name: 'Rumah Gadang', image: GENERATED_IMAGES.rumahGadang, cols: 2 },
  { name: 'Rumah Tongkonan', image: GENERATED_IMAGES.tongkonan, cols: 3 },
  { name: 'Rumah Gadang', image: GENERATED_IMAGES.rumahGadang, cols: 3 },
  { name: 'Desa Budaya Engklek', image: GENERATED_IMAGES.hero, cols: 2 },
];

const PuzzlePieceCrop: React.FC<{
  src: string;
  alt: string;
  pieceId: number;
  cols: number;
  rows: number;
}> = ({ src, alt, pieceId, cols, rows }) => {
  const [hasError, setHasError] = useState(false);
  const colIdx = pieceId % cols;
  const rowIdx = Math.floor(pieceId / cols);

  if (hasError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-amber-100 text-amber-900 font-display text-xs font-bold p-1 text-center">
        Potongan {pieceId + 1}
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-slate-100 pointer-events-none select-none">
      <img
        src={src}
        alt={alt}
        draggable={false}
        onError={() => setHasError(true)}
        className="absolute max-w-none object-cover"
        style={{
          width: `${cols * 100}%`,
          height: `${rows * 100}%`,
          left: `-${colIdx * 100}%`,
          top: `-${rowIdx * 100}%`,
        }}
      />
    </div>
  );
};

export const MiniGame12HousePuzzle: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const house = HOUSE_PUZZLES[variantIndex % HOUSE_PUZZLES.length];
  const cols = house.cols;
  const rows = 2;
  const totalPieces = cols * rows;

  const [slots, setSlots] = useState<(number | null)[]>(() =>
    Array.from({ length: totalPieces }, () => null)
  );
  const [tray, setTray] = useState<number[]>(() => {
    const arr = Array.from({ length: totalPieces }, (_, i) => i);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (arr.every((v, i) => v === i)) {
      return [...arr.slice(1), arr[0]];
    }
    return arr;
  });
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);

  const placePiece = (pieceId: number, slotIdx: number) => {
    if (pieceId === slotIdx) {
      playClickSound(soundSettings);
      const nextSlots = [...slots];
      nextSlots[slotIdx] = pieceId;
      const nextTray = tray.filter((p) => p !== pieceId);
      setSlots(nextSlots);
      setTray(nextTray);
      setSelectedPiece(null);

      if (nextSlots.every((val, i) => val === i)) {
        playSuccessChime(soundSettings);
        setTimeout(() => {
          onWin(`Hebat! Kamu berhasil menyusun puzzle ${house.name} hingga utuh kembali!`);
        }, 650);
      }
    } else {
      playEncourageSound(soundSettings);
      setSelectedPiece(null);
      onGentleTryAgain('Tidak apa-apa, kita coba bersama! Cocokkan bagian atap atau tiangnya ya.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-rose-50 border-2 border-rose-300 rounded-2xl p-3 text-center">
        <p className="font-display text-xl font-bold text-rose-950">
          Susun {totalPieces} potongan menjadi {house.name}!
        </p>
        <p className="text-xs sm:text-sm font-semibold text-rose-800">
          Lihat gambar contoh, lalu tarik potongan atau ketuk potongan kemudian ketuk kotaknya.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        <div className="sm:col-span-7 flex flex-col items-center gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
            <span>Contoh Utuh:</span>
            <div className="w-16 h-12 rounded-lg overflow-hidden border-2 border-slate-300">
              <ImageWithFallback src={house.image} alt={house.name} className="w-full h-full object-cover" />
            </div>
          </div>

          <div
            className="w-full max-w-[270px] h-44 grid gap-1 rounded-2xl bg-slate-200 p-1.5 border-3 border-rose-300"
            style={{
              gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
            }}
          >
            {slots.map((placed, slotIdx) => {
              return (
                <button
                  key={slotIdx}
                  type="button"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const raw = e.dataTransfer.getData('text/plain');
                    const p = raw !== '' ? Number(raw) : selectedPiece;
                    if (p !== null && !Number.isNaN(p) && placed === null) {
                      placePiece(p, slotIdx);
                    }
                  }}
                  onClick={() => {
                    if (placed !== null) return;
                    if (selectedPiece !== null) {
                      placePiece(selectedPiece, slotIdx);
                    } else {
                      playClickSound(soundSettings);
                      onGentleTryAgain('Pilih potongan gambar di sebelah kanan dulu ya!');
                    }
                  }}
                  className={`w-full h-full rounded-xl overflow-hidden border-2 flex items-center justify-center cursor-pointer ${
                    placed !== null
                      ? 'border-emerald-500'
                      : selectedPiece !== null
                      ? 'border-dashed border-amber-500 bg-amber-50'
                      : 'border-dashed border-slate-400 bg-white'
                  }`}
                >
                  {placed !== null ? (
                    <PuzzlePieceCrop
                      src={house.image}
                      alt={`${house.name} bagian ${slotIdx + 1}`}
                      pieceId={placed}
                      cols={cols}
                      rows={rows}
                    />
                  ) : (
                    <span className="font-display text-base font-bold text-slate-400">
                      {slotIdx + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="sm:col-span-5 space-y-2 w-full">
          <div className="text-xs font-bold text-slate-700 text-center">
            Potongan Gambar ({tray.length} tersisa)
          </div>
          <div className="w-full grid grid-cols-2 gap-2 max-w-[220px] mx-auto">
            {tray.map((pieceId) => {
              const isSel = selectedPiece === pieceId;
              return (
                <button
                  key={pieceId}
                  type="button"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', String(pieceId));
                    e.dataTransfer.effectAllowed = 'move';
                    setSelectedPiece(pieceId);
                  }}
                  onClick={() => {
                    playClickSound(soundSettings);
                    setSelectedPiece(isSel ? null : pieceId);
                  }}
                  className={`w-full h-16 rounded-xl overflow-hidden border-3 cursor-grab active:cursor-grabbing ${
                    isSel
                      ? 'border-amber-500 ring-3 ring-amber-200 scale-105'
                      : 'border-slate-300 hover:border-sky-400'
                  }`}
                >
                  <PuzzlePieceCrop
                    src={house.image}
                    alt={`${house.name} potongan ${pieceId + 1}`}
                    pieceId={pieceId}
                    cols={cols}
                    rows={rows}
                  />
                </button>
              );
            })}
          </div>
          {tray.length === 0 && (
            <div className="flex items-center justify-center gap-1.5 text-emerald-700 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>Selesai!</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   PETAK 13 — Membuat Hiasan Batik (5 Tema Kreatif Berbeda)
   ========================================================================= */
const BATIK_SHAPES: { id: BatikShapeType; label: string }[] = [
  { id: 'circle', label: 'Lingkaran' },
  { id: 'triangle', label: 'Segitiga' },
  { id: 'flower', label: 'Bunga' },
  { id: 'leaf', label: 'Daun' },
  { id: 'line', label: 'Garis' },
];

const BATIK_COLORS = [
  { label: 'Merah', hex: '#E11D48' },
  { label: 'Kuning', hex: '#F59E0B' },
  { label: 'Hijau', hex: '#16A34A' },
  { label: 'Biru', hex: '#0284C7' },
  { label: 'Jingga', hex: '#EA580C' },
  { label: 'Ungu', hex: '#9333EA' },
];

const BATIK_THEMES: { prompt: string; startShape: BatikShapeType; startColor: string }[] = [
  { prompt: 'Tema Bunga Ceria: Susun motif bunga dan warna sesukamu!', startShape: 'flower', startColor: '#E11D48' },
  { prompt: 'Tema Alam Hijau: Hias kain batik dengan daun dan lingkaran!', startShape: 'leaf', startColor: '#16A34A' },
  { prompt: 'Tema Ombak Pantai: Buat motif garis dan lingkaran biru indah!', startShape: 'line', startColor: '#0284C7' },
  { prompt: 'Tema Tumpal Nusantara: Susun segitiga dan bunga warna-warni!', startShape: 'triangle', startColor: '#F59E0B' },
  { prompt: 'Tema Taman Pelangi: Bebas berkreasi dengan semua bentuk dan warna!', startShape: 'circle', startColor: '#9333EA' },
];

interface BatikGameProps extends MiniGameProps {
  onWinArt: (note: string, creation: BatikCell[]) => void;
}

export const MiniGame13CreativeBatik: React.FC<BatikGameProps> = ({
  variantIndex,
  soundSettings,
  onWinArt,
}) => {
  const theme = BATIK_THEMES[variantIndex % BATIK_THEMES.length];
  const [grid, setGrid] = useState<BatikCell[]>(
    Array.from({ length: 9 }, () => ({ shape: null, color: '#E11D48' }))
  );
  const [activeShape, setActiveShape] = useState<BatikShapeType>(theme.startShape);
  const [activeColor, setActiveColor] = useState<string>(theme.startColor);

  const filledCount = grid.filter((c) => c.shape !== null).length;

  return (
    <div className="space-y-4">
      <div className="bg-purple-50 border-2 border-purple-300 rounded-2xl p-3.5 text-center">
        <p className="font-display text-xl font-bold text-purple-950">{theme.prompt}</p>
        <p className="text-sm font-semibold text-purple-800">
          Pilih bentuk (lingkaran, segitiga, bunga, daun, garis) dan warnanya, lalu ketuk kotak kain.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        <div className="sm:col-span-5 space-y-3 bg-purple-50/70 rounded-2xl p-3.5 border-2 border-purple-200">
          <div>
            <div className="text-xs font-bold text-purple-900 mb-1.5">1. Pilih Bentuk:</div>
            <div className="flex flex-wrap gap-1.5">
              {BATIK_SHAPES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  title={s.label}
                  onClick={() => {
                    playClickSound(soundSettings);
                    setActiveShape(s.id);
                  }}
                  className={`p-1.5 rounded-xl border-2 cursor-pointer ${
                    activeShape === s.id
                      ? 'bg-white border-purple-600 ring-2 ring-purple-300'
                      : 'bg-white/70 border-purple-200'
                  }`}
                >
                  <BatikMotifIconSVG shape={s.id} color={activeColor} size={32} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-purple-900 mb-1.5">2. Pilih Warna:</div>
            <div className="flex flex-wrap gap-2">
              {BATIK_COLORS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  aria-label={c.label}
                  onClick={() => {
                    playClickSound(soundSettings);
                    setActiveColor(c.hex);
                  }}
                  className={`w-8 h-8 rounded-full border-2 cursor-pointer ${
                    activeColor === c.hex
                      ? 'border-slate-900 scale-110 ring-2 ring-amber-300'
                      : 'border-white'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playClickSound(soundSettings);
              setGrid(Array.from({ length: 9 }, () => ({ shape: null, color: '#E11D48' })));
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-900 cursor-pointer"
          >
            <Eraser className="w-4 h-4" />
            <span>Bersihkan Kain</span>
          </button>
        </div>

        <div className="sm:col-span-7 flex flex-col items-center gap-3">
          <div className="grid grid-cols-3 gap-2 bg-amber-100 p-3 rounded-2xl border-4 border-amber-400 shadow-inner">
            {grid.map((cell, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  playClickSound(soundSettings);
                  const next = [...grid];
                  next[idx] = { shape: activeShape, color: activeColor };
                  setGrid(next);
                }}
                className="w-18 h-18 sm:w-20 sm:h-20 rounded-xl bg-amber-50 hover:bg-white border-2 border-amber-300 flex items-center justify-center cursor-pointer"
                aria-label={`Kotak batik ${idx + 1}`}
              >
                {cell.shape ? (
                  <BatikMotifIconSVG shape={cell.shape} color={cell.color} size={46} />
                ) : (
                  <span className="text-sm font-bold text-amber-400">+</span>
                )}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={filledCount < 2}
            onClick={() => {
              playSuccessChime(soundSettings);
              onWinArt(
                'Karya hiasan batikmu indah sekali! Karyamu disimpan untuk dipajang di akhir permainan.',
                grid
              );
            }}
            className={`inline-flex items-center gap-2 rounded-2xl px-8 py-3 font-display text-xl font-bold transition-all ${
              filledCount >= 2
                ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-[0_4px_0_#581c87] cursor-pointer'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span>{filledCount >= 2 ? 'SELESAI' : `Hias minimal 2 kotak (${filledCount}/2)`}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   PETAK 14 — Mengelompokkan Buah & Sayur (5 Kombinasi Sorting Berbeda)
   ========================================================================= */
interface SortItem {
  id: ItemIconId;
  label: string;
  category: 'buah' | 'sayur';
}

const ALL_SORT_ITEMS: SortItem[] = [
  { id: 'apel', label: 'Apel', category: 'buah' },
  { id: 'pisang', label: 'Pisang', category: 'buah' },
  { id: 'jeruk', label: 'Jeruk', category: 'buah' },
  { id: 'mangga', label: 'Mangga', category: 'buah' },
  { id: 'stroberi', label: 'Stroberi', category: 'buah' },
  { id: 'wortel', label: 'Wortel', category: 'sayur' },
  { id: 'tomat', label: 'Tomat', category: 'sayur' },
  { id: 'bayam', label: 'Bayam', category: 'sayur' },
  { id: 'terong', label: 'Terong', category: 'sayur' },
  { id: 'jagung', label: 'Jagung', category: 'sayur' },
];

export const MiniGame14SortFruitVeggie: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const items = useMemo(() => {
    const fruits = ALL_SORT_ITEMS.filter((i) => i.category === 'buah');
    const veggies = ALL_SORT_ITEMS.filter((i) => i.category === 'sayur');
    const fPick = [
      fruits[variantIndex % fruits.length],
      fruits[(variantIndex + 1) % fruits.length],
      fruits[(variantIndex + 3) % fruits.length],
    ];
    const vPick = [
      veggies[(variantIndex + 1) % veggies.length],
      veggies[(variantIndex + 2) % veggies.length],
      veggies[(variantIndex + 4) % veggies.length],
    ];
    const combined = [...fPick, ...vPick];
    for (let i = combined.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [combined[i], combined[j]] = [combined[j], combined[i]];
    }
    return combined;
  }, [variantIndex]);

  const [sorted, setSorted] = useState<Record<string, 'buah' | 'sayur'>>({});
  const [selectedId, setSelectedId] = useState<ItemIconId | null>(null);
  const [itemStatusMsg, setItemStatusMsg] = useState<string>(
    'Pilih gambar lalu masukkan ke keranjang BUAH atau SAYUR!'
  );

  const handleSort = (itemId: ItemIconId, basket: 'buah' | 'sayur') => {
    if (sorted[itemId]) return;
    const item = items.find((i) => i.id === itemId);
    if (!item) return;

    if (item.category === basket) {
      playSuccessChime(soundSettings);
      const next = { ...sorted, [itemId]: basket };
      setSorted(next);
      setSelectedId(null);
      setItemStatusMsg(`Hebat! ${item.label} masuk ke keranjang ${basket.toUpperCase()}!`);

      if (Object.keys(next).length >= items.length) {
        setTimeout(() => {
          onWin('Pintar sekali! Semua buah dan sayuran berhasil dikelompokkan ke keranjang yang tepat!');
        }, 650);
      }
    } else {
      playEncourageSound(soundSettings);
      setSelectedId(null);
      onGentleTryAgain(
        `Yuk, coba lagi! ${item.label} termasuk ${item.category === 'buah' ? 'BUAH' : 'SAYUR'}. Ayo masukkan ke keranjang yang tepat!`
      );
    }
  };

  const remaining = items.filter((i) => !sorted[i.id]);

  return (
    <div className="space-y-4">
      <div className="bg-lime-50 border-2 border-lime-300 rounded-2xl p-3 text-center">
        <p className="font-display text-xl font-bold text-lime-950">
          Kelompokkan gambar ke keranjang BUAH dan SAYUR!
        </p>
        <p className="text-sm font-semibold text-lime-800">{itemStatusMsg}</p>
      </div>

      {remaining.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2.5">
          {remaining.map((item) => {
            const isSel = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', item.id);
                  setSelectedId(item.id);
                }}
                onClick={() => {
                  playClickSound(soundSettings);
                  setSelectedId(isSel ? null : item.id);
                }}
                className={`rounded-2xl border-3 p-2.5 flex flex-col items-center gap-1 transition-all ${
                  isSel
                    ? 'bg-amber-100 border-amber-500 ring-3 ring-amber-200 scale-105 cursor-pointer'
                    : 'bg-white border-lime-300 hover:bg-lime-50 cursor-grab'
                }`}
              >
                <ItemIllustrationSVG id={item.id} size={48} />
                <span className="font-display text-sm font-bold text-slate-800">{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3.5">
        {(['buah', 'sayur'] as const).map((basket) => {
          const inBasket = items.filter((i) => sorted[i.id] === basket);
          return (
            <button
              key={basket}
              type="button"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const id = (e.dataTransfer.getData('text/plain') || selectedId) as ItemIconId;
                if (id) handleSort(id, basket);
              }}
              onClick={() => {
                if (selectedId) handleSort(selectedId, basket);
              }}
              className={`rounded-2xl border-3 border-dashed p-3.5 min-h-[110px] flex flex-col items-center gap-2 cursor-pointer transition-colors ${
                basket === 'buah'
                  ? 'bg-orange-50 border-orange-400 hover:bg-orange-100'
                  : 'bg-emerald-50 border-emerald-400 hover:bg-emerald-100'
              }`}
            >
              <div className="flex items-center gap-1.5 font-display text-lg font-bold text-slate-900">
                <ShoppingBasket className="w-5 h-5" />
                <span>Keranjang {basket.toUpperCase()}</span>
              </div>
              <div className="flex flex-wrap justify-center gap-1.5">
                {inBasket.map((it) => (
                  <div key={it.id} className="bg-white rounded-xl p-1 border border-emerald-400">
                    <ItemIllustrationSVG id={it.id} size={34} />
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* =========================================================================
   PETAK 15 — Misi Akhir Penjelajah Nusantara (5 Variasi Misi 3-Tahap)
   ========================================================================= */
const FINAL_CULTURE_POOL = [
  { image: GENERATED_IMAGES.rumahGadang, correctName: 'Rumah Gadang', otherName: 'Angklung' },
  { image: GENERATED_IMAGES.angklung, correctName: 'Angklung', otherName: 'Rendang' },
  { image: GENERATED_IMAGES.tongkonan, correctName: 'Rumah Tongkonan', otherName: 'Pecel' },
  { image: GENERATED_IMAGES.pecel, correctName: 'Pecel Madiun', otherName: 'Rumah Gadang' },
  { image: GENERATED_IMAGES.rendang, correctName: 'Rendang', otherName: 'Rumah Tongkonan' },
];

const FINAL_COUNT_POOL: { item: ItemIconId; count: number; label: string; choices: number[] }[] = [
  { item: 'apel', count: 5, label: 'apel', choices: [4, 5, 6] },
  { item: 'wortel', count: 6, label: 'wortel', choices: [5, 6, 7] },
  { item: 'pisang', count: 4, label: 'pisang', choices: [3, 4, 5] },
  { item: 'jeruk', count: 7, label: 'jeruk', choices: [6, 7, 8] },
  { item: 'stroberi', count: 8, label: 'stroberi', choices: [7, 8, 9] },
];

export const MiniGame15FinalMission: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const [missionStep, setMissionStep] = useState<1 | 2 | 3>(1);

  const culture = FINAL_CULTURE_POOL[variantIndex % FINAL_CULTURE_POOL.length];
  const counting = FINAL_COUNT_POOL[variantIndex % FINAL_COUNT_POOL.length];

  const usePatternM3 = variantIndex % 2 === 0;
  const isRumahGadang = variantIndex % 3 === 1;
  const puzzleImg = isRumahGadang ? GENERATED_IMAGES.rumahGadang : GENERATED_IMAGES.tongkonan;
  const puzzleName = isRumahGadang ? 'Rumah Gadang' : 'Rumah Tongkonan';

  const [miniSlots, setMiniSlots] = useState<(number | null)[]>([null, null, null, null]);
  const [miniTray, setMiniTray] = useState<number[]>([2, 0, 3, 1]);
  const [selMiniPiece, setSelMiniPiece] = useState<number | null>(null);

  const cultureOptions = useMemo(() => {
    const arr = [culture.correctName, culture.otherName];
    return variantIndex % 2 === 1 ? [arr[1], arr[0]] : arr;
  }, [culture, variantIndex]);

  const placeMiniPiece = (pieceId: number, slotIdx: number) => {
    if (pieceId === slotIdx) {
      playClickSound(soundSettings);
      const nextSlots = [...miniSlots];
      nextSlots[slotIdx] = pieceId;
      setMiniSlots(nextSlots);
      setMiniTray((prev) => prev.filter((p) => p !== pieceId));
      setSelMiniPiece(null);
      if (nextSlots.every((v, i) => v === i)) {
        playSuccessChime(soundSettings);
        setTimeout(() => {
          onWin('Kamu berhasil menaklukkan seluruh 3 Misi Akhir Penjelajah Nusantara!');
        }, 550);
      }
    } else {
      playEncourageSound(soundSettings);
      setSelMiniPiece(null);
      onGentleTryAgain('Tidak apa-apa, kita coba bersama! Cocokkan potongan gambar dengan tempatnya.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-amber-100 border-2 border-amber-400 rounded-2xl px-4 py-2.5">
        <span className="font-display text-lg font-bold text-amber-950">
          Misi Akhir Penjelajah
        </span>
        <span className="font-display text-sm font-bold text-orange-800 bg-white px-3 py-1 rounded-xl border border-amber-300">
          Misi {missionStep} dari 3
        </span>
      </div>

      {missionStep === 1 && (
        <div className="space-y-4">
          <div className="w-full max-w-xs mx-auto rounded-2xl overflow-hidden border-3 border-amber-300 aspect-4/3">
            <ImageWithFallback
              key={culture.image}
              src={culture.image}
              alt={culture.correctName}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="font-display text-xl font-bold text-slate-900 text-center">
            Misi 1: Apa nama gambar budaya Nusantara ini?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {cultureOptions.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => {
                  if (name === culture.correctName) {
                    playSuccessChime(soundSettings);
                    setMissionStep(2);
                  } else {
                    playEncourageSound(soundSettings);
                    onGentleTryAgain('Yuk, coba lagi! Amati gambar budayanya dengan teliti.');
                  }
                }}
                className="rounded-2xl border-3 border-amber-300 bg-amber-50 hover:bg-amber-100 p-4 font-display text-xl font-bold text-slate-900 cursor-pointer"
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      )}

      {missionStep === 2 && (
        <div className="space-y-4">
          <p className="font-display text-xl font-bold text-slate-900 text-center">
            Misi 2: Ada berapa {counting.label} pada keranjang ini?
          </p>
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 flex flex-wrap justify-center gap-2">
            {Array.from({ length: counting.count }).map((_, i) => (
              <ItemIllustrationSVG key={i} id={counting.item} size={52} />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto">
            {counting.choices.map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => {
                  if (num === counting.count) {
                    playSuccessChime(soundSettings);
                    setMissionStep(3);
                  } else {
                    playEncourageSound(soundSettings);
                    onGentleTryAgain('Tidak apa-apa, kita hitung bersama satu per satu ya!');
                  }
                }}
                className="rounded-2xl border-3 border-emerald-400 bg-white hover:bg-emerald-100 py-4 font-display text-3xl font-bold text-slate-900 cursor-pointer"
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      )}

      {missionStep === 3 && usePatternM3 && (
        <div className="space-y-4">
          <p className="font-display text-xl font-bold text-slate-900 text-center">
            Misi 3: Lengkapi pola terakhir untuk merayakan kemenangan!
          </p>
          <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-4 flex flex-wrap items-center justify-center gap-3">
            <BatikMotifIconSVG shape="flower" color="#E11D48" size={46} />
            <BatikMotifIconSVG shape="leaf" color="#16A34A" size={46} />
            <BatikMotifIconSVG shape="flower" color="#E11D48" size={46} />
            <BatikMotifIconSVG shape="leaf" color="#16A34A" size={46} />
            <div className="w-12 h-12 rounded-xl border-3 border-dashed border-rose-500 bg-white flex items-center justify-center font-display text-2xl font-bold text-rose-500">
              ?
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5 max-w-md mx-auto">
            <button
              type="button"
              onClick={() => {
                playSuccessChime(soundSettings);
                onWin('Kamu berhasil menaklukkan seluruh 3 Misi Akhir Penjelajah Nusantara!');
              }}
              className="rounded-2xl border-3 border-rose-300 bg-white hover:bg-rose-50 p-4 flex items-center justify-center gap-2 font-display text-lg font-bold text-slate-900 cursor-pointer"
            >
              <BatikMotifIconSVG shape="flower" color="#E11D48" size={38} />
              <span>Bunga</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playEncourageSound(soundSettings);
                onGentleTryAgain('Yuk, coba lagi! Polanya bergantian Bunga lalu Daun.');
              }}
              className="rounded-2xl border-3 border-slate-200 bg-white hover:bg-slate-50 p-4 flex items-center justify-center gap-2 font-display text-lg font-bold text-slate-900 cursor-pointer"
            >
              <BatikMotifIconSVG shape="triangle" color="#F59E0B" size={38} />
              <span>Segitiga</span>
            </button>
          </div>
        </div>
      )}

      {missionStep === 3 && !usePatternM3 && (
        <div className="space-y-3">
          <div className="text-center space-y-1">
            <p className="font-display text-xl font-bold text-slate-900">
              Misi 3: Susun 4 potongan puzzle {puzzleName}!
            </p>
            <p className="text-xs sm:text-sm font-semibold text-slate-600">
              Lihat contoh utuh, lalu tarik potongan atau ketuk potongan kemudian ketuk kotaknya.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-7 flex flex-col items-center gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                <span>Contoh Utuh:</span>
                <div className="w-16 h-12 rounded-lg overflow-hidden border-2 border-amber-300 shrink-0">
                  <ImageWithFallback
                    key={puzzleImg}
                    src={puzzleImg}
                    alt={puzzleName}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="w-full max-w-[230px] aspect-4/3 grid grid-cols-2 grid-rows-2 gap-1.5 rounded-2xl bg-slate-200 p-1.5 border-3 border-amber-400">
                {miniSlots.map((placed, sIdx) => {
                  return (
                    <button
                      key={sIdx}
                      type="button"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const raw = e.dataTransfer.getData('text/plain');
                        const p = raw !== '' ? Number(raw) : selMiniPiece;
                        if (p !== null && !Number.isNaN(p) && placed === null) {
                          placeMiniPiece(p, sIdx);
                        }
                      }}
                      onClick={() => {
                        if (placed !== null) return;
                        if (selMiniPiece !== null) {
                          placeMiniPiece(selMiniPiece, sIdx);
                        } else {
                          playClickSound(soundSettings);
                          onGentleTryAgain(
                            'Pilih salah satu potongan gambar di sebelah kanan dulu, lalu ketuk kotaknya ya!'
                          );
                        }
                      }}
                      className={`w-full h-full rounded-xl overflow-hidden border-2 flex items-center justify-center cursor-pointer ${
                        placed !== null
                          ? 'border-emerald-500'
                          : selMiniPiece !== null
                          ? 'border-dashed border-amber-500 bg-amber-50'
                          : 'border-dashed border-slate-400 bg-white'
                      }`}
                    >
                      {placed !== null ? (
                        <PuzzlePieceCrop
                          src={puzzleImg}
                          alt={`${puzzleName} bagian ${sIdx + 1}`}
                          pieceId={placed}
                          cols={2}
                          rows={2}
                        />
                      ) : (
                        <span className="font-display text-base font-bold text-slate-400">
                          {sIdx + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sm:col-span-5 space-y-2 w-full">
              <div className="text-xs font-bold text-slate-700 text-center">
                Potongan Gambar ({miniTray.length} tersisa)
              </div>
              <div className="w-full max-w-[210px] mx-auto grid grid-cols-2 gap-2.5">
                {miniTray.map((pId) => {
                  const isSel = selMiniPiece === pId;
                  return (
                    <button
                      key={pId}
                      type="button"
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', String(pId));
                        e.dataTransfer.effectAllowed = 'move';
                        setSelMiniPiece(pId);
                      }}
                      onClick={() => {
                        playClickSound(soundSettings);
                        setSelMiniPiece(isSel ? null : pId);
                      }}
                      className={`w-full aspect-4/3 rounded-xl overflow-hidden border-3 cursor-grab active:cursor-grabbing transition-transform ${
                        isSel
                          ? 'border-amber-500 ring-3 ring-amber-200 scale-105'
                          : 'border-slate-300 hover:border-sky-400'
                      }`}
                    >
                      <PuzzlePieceCrop
                        src={puzzleImg}
                        alt={`${puzzleName} potongan ${pId + 1}`}
                        pieceId={pId}
                        cols={2}
                        rows={2}
                      />
                    </button>
                  );
                })}
              </div>
              {miniTray.length === 0 && (
                <div className="flex items-center justify-center gap-1.5 text-emerald-700 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Selesai!</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
