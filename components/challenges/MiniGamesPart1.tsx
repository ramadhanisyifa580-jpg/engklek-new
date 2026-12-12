import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, Check, ShoppingBasket } from 'lucide-react';
import { GENERATED_IMAGES } from '../../data/challenges';
import { Player, SoundSettings } from '../../types/game';
import {
  playClickSound,
  playEncourageSound,
  playHopSound,
  playSuccessChime,
} from '../../utils/audio';
import { AvatarSVG } from '../AvatarSVG';
import { BajuBodoSVG, ImageWithFallback } from '../Illustrations';
import { ItemIconId, ItemIllustrationSVG } from '../MiniGameIllustrations';

export interface MiniGameProps {
  player: Player;
  variantIndex: number;
  soundSettings: SoundSettings;
  onWin: (note: string) => void;
  onGentleTryAgain: (msg: string) => void;
}

/* =========================================================================
   PETAK 1 — Petualangan Mengumpulkan Buah (5 Soal Berbeda)
   ========================================================================= */
const FRUIT_POOL: { id: ItemIconId; label: string }[] = [
  { id: 'pisang', label: 'pisang' },
  { id: 'apel', label: 'apel' },
  { id: 'jeruk', label: 'jeruk' },
  { id: 'mangga', label: 'mangga' },
  { id: 'stroberi', label: 'stroberi' },
];

export const MiniGame1JumpCollect: React.FC<MiniGameProps> = ({
  player,
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const target = FRUIT_POOL[variantIndex % FRUIT_POOL.length];
  const [lane, setLane] = useState(2);
  const [isJumping, setIsJumping] = useState(false);
  const [collected, setCollected] = useState(0);

  const [slots, setSlots] = useState<({ uid: number; fruit: { id: ItemIconId; label: string } } | null)[]>(
    () => {
      const others = FRUIT_POOL.filter((f) => f.id !== target.id);
      const layout =
        variantIndex % 2 === 0
          ? [
              { uid: 1, fruit: target },
              { uid: 2, fruit: others[0] },
              { uid: 3, fruit: target },
              { uid: 4, fruit: others[1] },
              { uid: 5, fruit: target },
            ]
          : [
              { uid: 1, fruit: others[2] },
              { uid: 2, fruit: target },
              { uid: 3, fruit: target },
              { uid: 4, fruit: others[0] },
              { uid: 5, fruit: target },
            ];
      return layout;
    }
  );

  const handleMove = (dir: -1 | 1) => {
    playClickSound(soundSettings);
    setLane((prev) => Math.max(0, Math.min(4, prev + dir)));
  };

  const handleJump = () => {
    if (isJumping) return;
    playHopSound(soundSettings);
    setIsJumping(true);

    const itemAtLane = slots[lane];
    if (itemAtLane) {
      if (itemAtLane.fruit.id === target.id) {
        const nextCount = collected + 1;
        playSuccessChime(soundSettings);
        setCollected(nextCount);

        setSlots((prev) => {
          const next = [...prev];
          next[lane] = null;
          return next;
        });

        if (nextCount >= 3) {
          setTimeout(() => {
            onWin(`Kamu berhasil mengumpulkan 3 buah ${target.label} segar ke dalam keranjang!`);
          }, 450);
        }
      } else {
        playEncourageSound(soundSettings);
        onGentleTryAgain(
          `Tidak apa-apa, kita coba bersama! Itu buah ${itemAtLane.fruit.label}. Ayo cari buah ${target.label}!`
        );
      }
    }

    setTimeout(() => setIsJumping(false), 380);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handleMove(-1);
      if (e.key === 'ArrowRight') handleMove(1);
      if (e.key === 'ArrowUp' || e.key === ' ') {
        e.preventDefault();
        handleJump();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-amber-50 border-2 border-amber-300 rounded-2xl px-4 py-3">
        <p className="font-display text-lg sm:text-xl font-bold text-amber-950">
          Ayo kumpulkan 3 buah {target.label}!
        </p>
        <div className="inline-flex items-center gap-2 bg-white border-2 border-amber-400 rounded-xl px-3 py-1.5 font-display text-lg font-bold text-amber-800 tabular-nums">
          <ShoppingBasket className="w-5 h-5 text-amber-600" />
          <span>{collected} / 3</span>
        </div>
      </div>

      <div className="rounded-3xl bg-gradient-to-b from-sky-100 via-sky-50 to-emerald-200 border-3 border-emerald-300 p-4 space-y-5">
        <div className="grid grid-cols-5 gap-2 items-center min-h-[76px]">
          {slots.map((slot, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center">
              {slot ? (
                <div className={`animate-float-slow ${lane === idx ? 'scale-110' : 'opacity-90'}`}>
                  <ItemIllustrationSVG id={slot.fruit.id} size={54} />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full border-2 border-dashed border-emerald-400/50" />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-5 gap-2 items-end min-h-[90px] border-b-4 border-emerald-500 pb-1">
          {[0, 1, 2, 3, 4].map((idx) => (
            <div key={idx} className="flex justify-center">
              {lane === idx && (
                <div
                  className={`transition-transform duration-200 ${
                    isJumping ? '-translate-y-8 scale-105' : 'translate-y-0'
                  }`}
                >
                  <AvatarSVG config={player.character} size={74} mood={isJumping ? 'cheering' : 'happy'} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => handleMove(-1)}
          className="w-20 h-16 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white flex items-center justify-center shadow-[0_4px_0_#0369a1] active:translate-y-0.5 active:shadow-none cursor-pointer"
          aria-label="Geser ke kiri"
        >
          <ArrowLeft className="w-8 h-8" />
        </button>

        <button
          type="button"
          onClick={handleJump}
          className="px-8 h-16 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-display text-2xl font-bold flex items-center gap-2 shadow-[0_4px_0_#9a3412] active:translate-y-0.5 active:shadow-none cursor-pointer"
        >
          <ArrowUp className="w-7 h-7" />
          <span>LOMPAT</span>
        </button>

        <button
          type="button"
          onClick={() => handleMove(1)}
          className="w-20 h-16 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white flex items-center justify-center shadow-[0_4px_0_#0369a1] active:translate-y-0.5 active:shadow-none cursor-pointer"
          aria-label="Geser ke kanan"
        >
          <ArrowRight className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
};

/* =========================================================================
   PETAK 2 — Memindahkan Sayur ke Keranjang (5 Soal Berbeda)
   ========================================================================= */
const VEGGIE_ITEMS: { id: ItemIconId; label: string }[] = [
  { id: 'wortel', label: 'Wortel' },
  { id: 'tomat', label: 'Tomat' },
  { id: 'bayam', label: 'Bayam' },
  { id: 'terong', label: 'Terong' },
  { id: 'jagung', label: 'Jagung' },
];

const VEGGIE_TARGET_SETS: [ItemIconId, ItemIconId][] = [
  ['wortel', 'tomat'],
  ['bayam', 'jagung'],
  ['terong', 'wortel'],
  ['tomat', 'bayam'],
  ['jagung', 'terong'],
];

export const MiniGame2DragVeggies: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const targetPair = VEGGIE_TARGET_SETS[variantIndex % VEGGIE_TARGET_SETS.length];
  const targetLabels = targetPair.map(
    (id) => VEGGIE_ITEMS.find((v) => v.id === id)?.label ?? id
  );

  const [inBasket, setInBasket] = useState<ItemIconId[]>([]);
  const [selectedVeggie, setSelectedVeggie] = useState<ItemIconId | null>(null);

  const handleTryPutInBasket = (veggieId: ItemIconId) => {
    if (inBasket.includes(veggieId)) return;

    if (targetPair.includes(veggieId)) {
      playSuccessChime(soundSettings);
      const next = [...inBasket, veggieId];
      setInBasket(next);
      setSelectedVeggie(null);

      if (next.length >= targetPair.length) {
        setTimeout(() => {
          onWin(`Keranjang sayur berisi ${targetLabels[0]} dan ${targetLabels[1]} sudah lengkap!`);
        }, 450);
      }
    } else {
      playEncourageSound(soundSettings);
      const vName = VEGGIE_ITEMS.find((v) => v.id === veggieId)?.label ?? 'sayur';
      setSelectedVeggie(null);
      onGentleTryAgain(
        `Yuk, coba lagi! Itu ${vName}. Kita sedang mencari ${targetLabels[0]} dan ${targetLabels[1]}.`
      );
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 text-center">
        <p className="font-display text-xl font-bold text-emerald-950">
          Ayo masukkan {targetLabels[0]} dan {targetLabels[1]} ke keranjang!
        </p>
        <p className="text-sm font-semibold text-emerald-800 mt-1">
          Tarik sayur ke keranjang, atau ketuk sayur lalu ketuk keranjang.
        </p>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
        {VEGGIE_ITEMS.map((v) => {
          const placed = inBasket.includes(v.id);
          const isSelected = selectedVeggie === v.id;
          return (
            <button
              key={v.id}
              type="button"
              disabled={placed}
              draggable={!placed}
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', v.id);
                setSelectedVeggie(v.id);
              }}
              onClick={() => {
                playClickSound(soundSettings);
                setSelectedVeggie(isSelected ? null : v.id);
              }}
              className={`rounded-2xl border-3 p-3 flex flex-col items-center gap-1 transition-all ${
                placed
                  ? 'bg-slate-100 border-slate-200 opacity-40 cursor-default'
                  : isSelected
                  ? 'bg-amber-100 border-amber-500 ring-3 ring-amber-200 scale-105 cursor-pointer'
                  : 'bg-white border-emerald-200 hover:bg-emerald-50 cursor-grab'
              }`}
            >
              <ItemIllustrationSVG id={v.id} size={54} />
              <span className="font-display text-sm font-bold text-slate-800">{v.label}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const id = (e.dataTransfer.getData('text/plain') || selectedVeggie) as ItemIconId;
          if (id) handleTryPutInBasket(id);
        }}
        onClick={() => {
          if (selectedVeggie) {
            handleTryPutInBasket(selectedVeggie);
          }
        }}
        className={`w-full rounded-3xl border-4 border-dashed p-5 flex flex-col items-center gap-3 transition-colors cursor-pointer ${
          selectedVeggie
            ? 'bg-amber-100 border-amber-500'
            : 'bg-amber-50 border-amber-300 hover:bg-amber-100/70'
        }`}
      >
        <div className="flex items-center gap-2 font-display text-xl font-bold text-amber-950">
          <ShoppingBasket className="w-7 h-7 text-amber-700" />
          <span>Keranjang Sayur ({inBasket.length}/2)</span>
        </div>

        <div className="flex items-center justify-center gap-4 min-h-[56px]">
          {inBasket.length === 0 ? (
            <span className="text-sm font-semibold text-amber-800">
              Letakkan {targetLabels[0]} & {targetLabels[1]} di sini
            </span>
          ) : (
            inBasket.map((id) => (
              <div key={id} className="bg-white rounded-2xl p-2 border-2 border-emerald-400 animate-hop">
                <ItemIllustrationSVG id={id} size={44} />
              </div>
            ))
          )}
        </div>
      </button>
    </div>
  );
};

/* =========================================================================
   PETAK 3 — Mencocokkan Makanan Nusantara (5 Set Soal Berbeda)
   ========================================================================= */
interface FoodPair {
  id: string;
  foodName: string;
  region: string;
  image?: string;
  svgId?: ItemIconId;
}

const ALL_FOOD_PAIRS: FoodPair[] = [
  { id: 'pecel', foodName: 'Pecel', region: 'Madiun', image: GENERATED_IMAGES.pecel },
  { id: 'rendang', foodName: 'Rendang', region: 'Sumatera Barat', image: GENERATED_IMAGES.rendang },
  { id: 'gudeg', foodName: 'Gudeg', region: 'Yogyakarta', svgId: 'gudeg' },
  { id: 'soto', foodName: 'Soto', region: 'Lamongan', svgId: 'soto' },
  { id: 'pempek', foodName: 'Pempek', region: 'Palembang', svgId: 'pempek' },
];

const FOOD_SETS: number[][] = [
  [0, 1, 2],
  [1, 2, 3],
  [2, 3, 4],
  [0, 3, 4],
  [0, 1, 4],
];

export const MiniGame3MatchFood: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const activeSet = useMemo(() => {
    const indices = FOOD_SETS[variantIndex % FOOD_SETS.length];
    return indices.map((idx) => ALL_FOOD_PAIRS[idx]);
  }, [variantIndex]);

  const [selectedFood, setSelectedFood] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);

  const shuffledRegions = useMemo(() => {
    return [activeSet[1], activeSet[2], activeSet[0]];
  }, [activeSet]);

  const handleMatchAttempt = (foodId: string, targetRegionId: string) => {
    if (matchedIds.includes(foodId)) return;

    if (foodId === targetRegionId) {
      playSuccessChime(soundSettings);
      const next = [...matchedIds, foodId];
      setMatchedIds(next);
      setSelectedFood(null);

      if (next.length >= activeSet.length) {
        setTimeout(() => {
          onWin('Semua makanan khas Nusantara berhasil dicocokkan dengan daerah asalnya!');
        }, 450);
      }
    } else {
      playEncourageSound(soundSettings);
      setSelectedFood(null);
      onGentleTryAgain('Tidak apa-apa, kita coba bersama! Ayo perhatikan lagi nama daerahnya.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-orange-50 border-2 border-orange-300 rounded-2xl p-3.5 text-center">
        <p className="font-display text-xl font-bold text-orange-950">
          Cocokkan makanan Nusantara dengan daerah asalnya!
        </p>
        <p className="text-sm font-semibold text-orange-800">
          Pilih atau tarik gambar makanan ke nama daerah yang tepat ({matchedIds.length}/3).
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 items-center">
        <div className="space-y-2.5">
          {activeSet.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedFood === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={isMatched}
                draggable={!isMatched}
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', item.id);
                  setSelectedFood(item.id);
                }}
                onClick={() => {
                  playClickSound(soundSettings);
                  setSelectedFood(isSelected ? null : item.id);
                }}
                className={`w-full rounded-2xl border-3 p-2.5 flex items-center gap-3 transition-all ${
                  isMatched
                    ? 'bg-emerald-100 border-emerald-400 opacity-75'
                    : isSelected
                    ? 'bg-amber-100 border-amber-500 ring-3 ring-amber-200 scale-[1.02] cursor-pointer'
                    : 'bg-white border-orange-200 hover:bg-orange-50 cursor-grab'
                }`}
              >
                <div className="w-16 h-14 rounded-xl overflow-hidden bg-amber-50 shrink-0 flex items-center justify-center">
                  {item.image ? (
                    <ImageWithFallback
                      src={item.image}
                      alt={item.foodName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    item.svgId && <ItemIllustrationSVG id={item.svgId} size={50} />
                  )}
                </div>
                <span className="font-display text-lg font-bold text-slate-900">
                  {item.foodName}
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          {shuffledRegions.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                disabled={isMatched}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const foodId = e.dataTransfer.getData('text/plain') || selectedFood;
                  if (foodId) handleMatchAttempt(foodId, item.id);
                }}
                onClick={() => {
                  if (selectedFood) {
                    handleMatchAttempt(selectedFood, item.id);
                  }
                }}
                className={`w-full min-h-[78px] rounded-2xl border-3 p-3 flex items-center justify-between gap-2 font-display text-lg font-bold transition-all ${
                  isMatched
                    ? 'bg-emerald-500 border-emerald-600 text-white'
                    : selectedFood
                    ? 'bg-sky-50 border-sky-400 border-dashed text-sky-950 hover:bg-sky-100 cursor-pointer'
                    : 'bg-slate-50 border-slate-300 text-slate-800'
                }`}
              >
                <span>{item.region}</span>
                {isMatched && <Check className="w-6 h-6 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   PETAK 4 — Mencari Pasangan Gambar Budaya (5 Variasi Dek Kartu)
   ========================================================================= */
type MemoryPairId =
  | 'angklung'
  | 'gadang'
  | 'batik'
  | 'baju_bodo'
  | 'kendang'
  | 'sasando'
  | 'joglo'
  | 'gudeg'
  | 'tongkonan'
  | 'pecel'
  | 'rendang'
  | 'kolintang';

interface MemoryDeckDef {
  silhouette: boolean;
  pairs: { id: MemoryPairId; title: string }[];
}

const MEMORY_DECKS: MemoryDeckDef[] = [
  {
    silhouette: false,
    pairs: [
      { id: 'angklung', title: 'Angklung' },
      { id: 'gadang', title: 'Rumah Gadang' },
      { id: 'batik', title: 'Batik' },
      { id: 'baju_bodo', title: 'Baju Bodo' },
    ],
  },
  {
    silhouette: true,
    pairs: [
      { id: 'angklung', title: 'Angklung' },
      { id: 'gadang', title: 'Rumah Gadang' },
      { id: 'batik', title: 'Batik' },
      { id: 'baju_bodo', title: 'Baju Bodo' },
    ],
  },
  {
    silhouette: false,
    pairs: [
      { id: 'kendang', title: 'Kendang' },
      { id: 'sasando', title: 'Sasando' },
      { id: 'joglo', title: 'Rumah Joglo' },
      { id: 'gudeg', title: 'Gudeg' },
    ],
  },
  {
    silhouette: true,
    pairs: [
      { id: 'kendang', title: 'Kendang' },
      { id: 'sasando', title: 'Sasando' },
      { id: 'joglo', title: 'Rumah Joglo' },
      { id: 'gudeg', title: 'Gudeg' },
    ],
  },
  {
    silhouette: false,
    pairs: [
      { id: 'tongkonan', title: 'Tongkonan' },
      { id: 'pecel', title: 'Pecel' },
      { id: 'rendang', title: 'Rendang' },
      { id: 'kolintang', title: 'Kolintang' },
    ],
  },
];

interface MemoryCardItem {
  uid: number;
  pairId: MemoryPairId;
  title: string;
  isSilhouette: boolean;
}

export const MiniGame4MemoryCulture: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const deckDef = MEMORY_DECKS[variantIndex % MEMORY_DECKS.length];

  const cards = useMemo<MemoryCardItem[]>(() => {
    const base: Omit<MemoryCardItem, 'uid'>[] = [];
    deckDef.pairs.forEach((p) => {
      base.push({ pairId: p.id, title: p.title, isSilhouette: false });
      base.push({ pairId: p.id, title: p.title, isSilhouette: deckDef.silhouette });
    });
    const withUid = base.map((c, idx) => ({ ...c, uid: idx }));
    for (let i = withUid.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [withUid[i], withUid[j]] = [withUid[j], withUid[i]];
    }
    return withUid;
  }, [deckDef, variantIndex]);

  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [lockBoard, setLockBoard] = useState(false);

  const handleCardClick = (idx: number) => {
    if (lockBoard) return;
    if (flippedIndices.includes(idx)) return;
    const card = cards[idx];
    if (matchedPairs.includes(card.pairId)) return;

    playClickSound(soundSettings);
    const nextFlipped = [...flippedIndices, idx];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setLockBoard(true);
      const first = cards[nextFlipped[0]];
      const second = cards[nextFlipped[1]];

      if (first.pairId === second.pairId) {
        playSuccessChime(soundSettings);
        const nextMatched = [...matchedPairs, first.pairId];
        setMatchedPairs(nextMatched);
        setFlippedIndices([]);
        setLockBoard(false);

        if (nextMatched.length >= 4) {
          setTimeout(() => {
            onWin('Hebat! Kamu menemukan seluruh pasangan gambar budaya Nusantara!');
          }, 500);
        }
      } else {
        playEncourageSound(soundSettings);
        onGentleTryAgain('Belum sama nih, ayo ingat letak gambarnya dan buka lagi!');
        setTimeout(() => {
          setFlippedIndices([]);
          setLockBoard(false);
        }, 950);
      }
    }
  };

  const renderCardArt = (c: MemoryCardItem) => {
    const silClass = c.isSilhouette ? 'brightness-0 opacity-75' : '';
    if (c.pairId === 'angklung') {
      return (
        <ImageWithFallback
          src={GENERATED_IMAGES.angklung}
          alt={c.title}
          className={`w-16 h-12 object-cover rounded-lg ${silClass}`}
        />
      );
    }
    if (c.pairId === 'gadang') {
      return (
        <ImageWithFallback
          src={GENERATED_IMAGES.rumahGadang}
          alt={c.title}
          className={`w-16 h-12 object-cover rounded-lg ${silClass}`}
        />
      );
    }
    if (c.pairId === 'tongkonan') {
      return (
        <ImageWithFallback
          src={GENERATED_IMAGES.tongkonan}
          alt={c.title}
          className={`w-16 h-12 object-cover rounded-lg ${silClass}`}
        />
      );
    }
    if (c.pairId === 'pecel') {
      return (
        <ImageWithFallback
          src={GENERATED_IMAGES.pecel}
          alt={c.title}
          className={`w-16 h-12 object-cover rounded-lg ${silClass}`}
        />
      );
    }
    if (c.pairId === 'rendang') {
      return (
        <ImageWithFallback
          src={GENERATED_IMAGES.rendang}
          alt={c.title}
          className={`w-16 h-12 object-cover rounded-lg ${silClass}`}
        />
      );
    }
    if (c.pairId === 'batik') {
      return <ItemIllustrationSVG id="batik_card" size={48} silhouette={c.isSilhouette} />;
    }
    if (c.pairId === 'baju_bodo') {
      return (
        <div className={silClass}>
          <BajuBodoSVG size={48} />
        </div>
      );
    }
    return <ItemIllustrationSVG id={c.pairId} size={48} silhouette={c.isSilhouette} />;
  };

  return (
    <div className="space-y-4">
      <div className="bg-sky-50 border-2 border-sky-300 rounded-2xl p-3.5 text-center">
        <p className="font-display text-xl font-bold text-sky-950">
          {deckDef.silhouette
            ? 'Buka dua kartu untuk mencari gambar budaya dan siluetnya!'
            : 'Buka dua kartu untuk mencari pasangan gambar budaya yang sama!'}
        </p>
        <p className="text-sm font-semibold text-sky-800">
          Pasangan ditemukan: {matchedPairs.length} / 4
        </p>
      </div>

      <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
        {cards.map((card, idx) => {
          const isOpen = flippedIndices.includes(idx) || matchedPairs.includes(card.pairId);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(idx)}
              className={`h-24 sm:h-28 rounded-2xl border-3 flex flex-col items-center justify-center p-2 transition-all cursor-pointer ${
                matchedPairs.includes(card.pairId)
                  ? 'bg-emerald-50 border-emerald-400'
                  : isOpen
                  ? 'bg-white border-sky-400'
                  : 'bg-sky-500 hover:bg-sky-600 border-sky-700 text-white'
              }`}
              aria-label={isOpen ? card.title : 'Kartu tertutup'}
            >
              {isOpen ? (
                <>
                  {renderCardArt(card)}
                  <span className="text-[11px] font-bold text-slate-800 mt-1 truncate max-w-full">
                    {card.title}
                  </span>
                </>
              ) : (
                <span className="font-display text-3xl font-bold">?</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* =========================================================================
   PETAK 5 — Mengenal Rumah Adat (5 Kombinasi Soal Berbeda)
   ========================================================================= */
interface HouseClassItem {
  id: string;
  name: string;
  region: string;
  clue: string;
  image?: string;
  svgId?: ItemIconId;
}

const HOUSE_ITEMS: HouseClassItem[] = [
  {
    id: 'gadang',
    name: 'Rumah Gadang',
    region: 'Sumatera Barat',
    clue: 'Atap melengkung seperti tanduk',
    image: GENERATED_IMAGES.rumahGadang,
  },
  {
    id: 'tongkonan',
    name: 'Rumah Tongkonan',
    region: 'Sulawesi Selatan',
    clue: 'Atap panjang seperti perahu',
    image: GENERATED_IMAGES.tongkonan,
  },
  {
    id: 'joglo',
    name: 'Rumah Joglo',
    region: 'Jawa Tengah',
    clue: 'Atap limas tinggi di tengah',
    svgId: 'joglo',
  },
  {
    id: 'honai',
    name: 'Rumah Honai',
    region: 'Papua',
    clue: 'Atap bundar seperti jamur hangat',
    svgId: 'honai',
  },
  {
    id: 'limas',
    name: 'Rumah Limas',
    region: 'Sumatera Selatan',
    clue: 'Rumah panggung bertingkat indah',
    svgId: 'limas',
  },
];

const HOUSE_SETS: number[][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 4],
];

export const MiniGame5ClassifyHouses: React.FC<MiniGameProps> = ({
  variantIndex,
  soundSettings,
  onWin,
  onGentleTryAgain,
}) => {
  const activeSet = useMemo(() => {
    const indices = HOUSE_SETS[variantIndex % HOUSE_SETS.length];
    return indices.map((idx) => HOUSE_ITEMS[idx]);
  }, [variantIndex]);

  const [selectedHouse, setSelectedHouse] = useState<string | null>(null);
  const [placedIds, setPlacedIds] = useState<string[]>([]);

  const handleClassify = (houseId: string, regionId: string) => {
    if (placedIds.includes(houseId)) return;
    if (houseId === regionId) {
      playSuccessChime(soundSettings);
      const next = [...placedIds, houseId];
      setPlacedIds(next);
      setSelectedHouse(null);
      if (next.length >= activeSet.length) {
        setTimeout(() => {
          onWin('Kamu berhasil mengenali rumah adat Nusantara beserta daerah asalnya!');
        }, 450);
      }
    } else {
      playEncourageSound(soundSettings);
      setSelectedHouse(null);
      onGentleTryAgain('Yuk, coba lagi! Perhatikan bentuk atap rumah adat dan daerahnya.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-pink-50 border-2 border-pink-300 rounded-2xl p-3.5 text-center">
        <p className="font-display text-xl font-bold text-pink-950">
          Pindahkan gambar rumah adat ke nama daerah yang sesuai!
        </p>
        <p className="text-sm font-semibold text-pink-800">
          Tarik gambar rumah ke kotak daerah, atau ketuk gambar lalu ketuk daerahnya.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {activeSet.map((h) => {
          const done = placedIds.includes(h.id);
          const isSel = selectedHouse === h.id;
          return (
            <button
              key={h.id}
              type="button"
              disabled={done}
              draggable={!done}
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', h.id);
                setSelectedHouse(h.id);
              }}
              onClick={() => {
                playClickSound(soundSettings);
                setSelectedHouse(isSel ? null : h.id);
              }}
              className={`rounded-2xl border-3 p-3 flex items-center gap-3 text-left transition-all ${
                done
                  ? 'bg-emerald-50 border-emerald-400 opacity-60'
                  : isSel
                  ? 'bg-amber-100 border-amber-500 ring-3 ring-amber-200 cursor-pointer'
                  : 'bg-white border-pink-200 hover:bg-pink-50 cursor-grab'
              }`}
            >
              <div className="w-20 h-16 rounded-xl overflow-hidden bg-amber-50 shrink-0 flex items-center justify-center">
                {h.image ? (
                  <ImageWithFallback src={h.image} alt={h.name} className="w-full h-full object-cover" />
                ) : (
                  h.svgId && <ItemIllustrationSVG id={h.svgId} size={56} />
                )}
              </div>
              <div>
                <div className="font-display text-lg font-bold text-slate-900">{h.name}</div>
                <div className="text-xs font-semibold text-slate-600">{h.clue}</div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[...activeSet].reverse().map((target) => {
          const done = placedIds.includes(target.id);
          return (
            <button
              key={target.id}
              type="button"
              disabled={done}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const houseId = e.dataTransfer.getData('text/plain') || selectedHouse;
                if (houseId) handleClassify(houseId, target.id);
              }}
              onClick={() => {
                if (selectedHouse) {
                  handleClassify(selectedHouse, target.id);
                }
              }}
              className={`rounded-2xl border-3 p-4 font-display text-xl font-bold flex items-center justify-between cursor-pointer transition-all ${
                done
                  ? 'bg-emerald-500 border-emerald-600 text-white'
                  : selectedHouse
                  ? 'bg-pink-100 border-pink-500 border-dashed text-pink-950'
                  : 'bg-pink-50 border-pink-300 text-pink-900'
              }`}
            >
              <span>{target.region}</span>
              {done && <Check className="w-6 h-6" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};
