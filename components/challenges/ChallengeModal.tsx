import React, { useState } from 'react';
import { HelpCircle, Star } from 'lucide-react';
import { CHALLENGE_TILES, POSITIVE_MESSAGES } from '../../data/challenges';
import { BatikCell, Player, SoundSettings } from '../../types/game';
import { playClickSound, speakText } from '../../utils/audio';
import { AvatarSVG } from '../AvatarSVG';
import { SpeakButton } from '../Illustrations';
import {
  MiniGame1JumpCollect,
  MiniGame2DragVeggies,
  MiniGame3MatchFood,
  MiniGame4MemoryCulture,
  MiniGame5ClassifyHouses,
} from './MiniGamesPart1';
import {
  MiniGame6DressUpMatch,
  MiniGame7MusicSoundMatch,
  MiniGame8EngklekTrack,
  MiniGame9BatikPattern,
  MiniGame10CountHarvest,
} from './MiniGamesPart2';
import {
  MiniGame11ScienceWater,
  MiniGame12HousePuzzle,
  MiniGame13CreativeBatik,
  MiniGame14SortFruitVeggie,
  MiniGame15FinalMission,
} from './MiniGamesPart3';
import {
  MiniGame16Greeting,
  MiniGame17AskHelp,
  MiniGame18ThankYouMatch,
  MiniGame19SorryDialogue,
  MiniGame20ExcuseMeOrder,
  MiniGame21AskPermission,
} from './MiniGamesPolite';

export interface QuizWinDetails {
  attemptsBeforeWin: number;
  note: string;
}

interface ChallengeModalProps {
  tileNumber: number;
  variantIndex: number;
  player: Player;
  soundSettings: SoundSettings;
  onCompleteSuccess: (
    tileNumber: number,
    batikCreation?: BatikCell[],
    details?: QuizWinDetails
  ) => void;
}

const TILE_HINTS: Record<number, string> = {
  1: 'Gunakan tombol panah Kiri dan Kanan untuk menggerakkan karakter, lalu tekan LOMPAT di bawah buah yang diminta!',
  2: 'Tarik gambar sayur yang diminta ke keranjang, atau ketuk gambar sayur lalu ketuk keranjang.',
  3: 'Pilih satu gambar makanan Nusantara, lalu ketuk atau tarik ke nama daerah asalnya.',
  4: 'Ketuk dua kartu untuk membukanya dan temukan pasangan gambar budaya yang cocok!',
  5: 'Pindahkan setiap gambar rumah adat ke nama daerah yang sesuai dengan bentuknya.',
  6: 'Pilih pakaian adat yang kamu suka untuk karaktermu, lalu cocokkan dengan daerah asalnya.',
  7: 'Tekan tombol Putar Suara atau baca petunjuk cara mainnya, lalu ketuk gambar alat musik yang cocok!',
  8: 'Lihat gambar jejak kaki di petak depan: 1 jejak untuk Lompat 1 Kaki, 2 jejak untuk Lompat 2 Kaki.',
  9: 'Amati urutan bentuk atau warna motif batik, lalu pilih gambar yang melengkapi tanda tanya!',
  10: 'Hitung semua buah dan sayur satu per satu, lalu pilih angka jumlah yang sesuai.',
  11: 'Pilih benda di bawah, lalu masukkan ke Kelompok Terapung atau Kelompok Tenggelam untuk melihat simulasi air.',
  12: 'Lihat gambar contoh utuh, lalu susun potongan puzzle rumah adat ke kotak yang sesuai.',
  13: 'Pilih bentuk dan warna kesukaanmu, lalu ketuk kotak kain batik untuk menghiasnya. Jika sudah siap, tekan SELESAI!',
  14: 'Masukkan gambar buah ke Keranjang BUAH dan gambar sayuran ke Keranjang SAYUR.',
  15: 'Selesaikan ketiga misi kecil: cocokkan gambar budaya, hitung hasil panen, dan lengkapi tantangan terakhir!',
  16: 'Tekan tombol Dengarkan Salam, lalu pilih balasan salam yang ramah dan santun.',
  17: 'Lihat gambar situasi yang butuh bantuan, lalu pilih kalimat permintaan tolong yang lembut.',
  18: 'Tarik gambar bantuan atau ketuk gambar lalu ketuk kalimat terima kasih yang cocok!',
  19: 'Baca ucapan temanmu di balon kata, lalu pilih balasan permintaan maaf yang tepat.',
  20: 'Ketuk kartu kata di bawah secara berurutan agar menjadi kalimat permisi yang santun.',
  21: 'Langkah pertama, pilih Tanya & Minta Izin Dulu. Langkah kedua, pilih kalimat izin yang santun!',
};

export const ChallengeModal: React.FC<ChallengeModalProps> = ({
  tileNumber,
  variantIndex,
  player,
  soundSettings,
  onCompleteSuccess,
}) => {
  const meta = CHALLENGE_TILES.find((t) => t.tileNumber === tileNumber) ?? CHALLENGE_TILES[0];

  const [winState, setWinState] = useState<{
    headline: string;
    note: string;
    batikCreation?: BatikCell[];
  } | null>(null);

  const [gentleTip, setGentleTip] = useState<string | null>(null);
  const [showHintBox, setShowHintBox] = useState(false);
  const [mistakeCount, setMistakeCount] = useState(0);

  const hintText = TILE_HINTS[tileNumber] || meta.title;

  const handleWin = (note: string, batikCreation?: BatikCell[]) => {
    const headline =
      POSITIVE_MESSAGES[(tileNumber + variantIndex) % POSITIVE_MESSAGES.length];
    setGentleTip(null);
    setWinState({ headline, note, batikCreation });
    if (soundSettings.voiceEnabled) {
      speakText(`${headline} ${note}`, true);
    }
  };

  const handleGentleTryAgain = (msg: string) => {
    setMistakeCount((prev) => prev + 1);
    setGentleTip(msg);
    if (soundSettings.voiceEnabled) {
      speakText(msg, true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="challenge-title"
    >
      <div className="w-full max-w-2xl rounded-3xl bg-white border-4 border-amber-300 shadow-2xl overflow-hidden my-auto">
        {/* Header Bar */}
        <div
          className="px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-2.5 border-b-2"
          style={{ backgroundColor: meta.colorBg, borderColor: meta.colorBorder }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center font-display text-xl font-bold text-white shadow-sm shrink-0"
              style={{ backgroundColor: meta.colorBorder }}
            >
              {tileNumber}
            </div>
            <div className="min-w-0">
              <div
                className="text-xs font-bold uppercase tracking-wide truncate"
                style={{ color: meta.colorText }}
              >
                {meta.category}
              </div>
              <h2
                id="challenge-title"
                className="font-display text-lg sm:text-2xl font-bold text-slate-900 truncate"
              >
                {meta.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                playClickSound(soundSettings);
                const next = !showHintBox;
                setShowHintBox(next);
                if (next && soundSettings.voiceEnabled) {
                  speakText(hintText, true);
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-400 px-3.5 py-2 text-sm font-bold text-amber-950 cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-4 h-4 text-amber-700" />
              <span>PETUNJUK</span>
            </button>

            <SpeakButton text={`${meta.title}. ${hintText}`} label="Dengarkan" />
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-4">
          {showHintBox && !winState && (
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-3.5 text-sm sm:text-base font-semibold text-amber-950 flex items-start justify-between gap-3">
              <div>
                <span className="font-display font-bold">Petunjuk: </span>
                {hintText}
              </div>
              <button
                type="button"
                onClick={() => setShowHintBox(false)}
                className="text-xs font-bold text-amber-800 underline shrink-0 cursor-pointer"
              >
                Tutup
              </button>
            </div>
          )}

          {gentleTip && !winState && (
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-300 p-3 flex items-center gap-3">
              <AvatarSVG config={player.character} size={52} mood="encouraging" />
              <div className="text-sm sm:text-base font-bold text-orange-950 flex-1">
                {gentleTip}
              </div>
            </div>
          )}

          {winState ? (
            /* CELEBRATORY SUCCESS SCREEN */
            <div className="text-center space-y-5 py-2">
              <div className="flex justify-center items-center gap-4">
                <div className="animate-hop">
                  <AvatarSVG config={player.character} size={130} mood="cheering" />
                </div>
                <div className="w-20 h-20 rounded-full bg-amber-100 border-4 border-amber-400 flex items-center justify-center animate-float-slow">
                  <Star className="w-12 h-12 text-amber-500 fill-amber-400" />
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-3xl font-bold text-emerald-600">
                  {winState.headline}
                </h3>
                <p className="text-base sm:text-lg font-bold text-amber-700">
                  +1 Bintang untuk {player.name}!
                </p>
                <p className="text-base text-slate-700 bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-3.5 max-w-lg mx-auto font-medium">
                  {winState.note}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  playClickSound(soundSettings);
                  onCompleteSuccess(tileNumber, winState.batikCreation, {
                    attemptsBeforeWin: mistakeCount,
                    note: winState.note,
                  });
                }}
                className="w-full sm:w-auto min-w-[240px] py-4 px-8 rounded-3xl bg-emerald-500 hover:bg-emerald-600 text-white font-display text-2xl font-bold shadow-[0_6px_0_#15803d] active:translate-y-1 active:shadow-[0_2px_0_#15803d] transition-all cursor-pointer"
              >
                LANJUTKAN
              </button>
            </div>
          ) : (
            /* 15 DISTINCT INTERACTIVE MINI-GAMES */
            <>
              {tileNumber === 1 && (
                <MiniGame1JumpCollect
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 2 && (
                <MiniGame2DragVeggies
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 3 && (
                <MiniGame3MatchFood
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 4 && (
                <MiniGame4MemoryCulture
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 5 && (
                <MiniGame5ClassifyHouses
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 6 && (
                <MiniGame6DressUpMatch
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 7 && (
                <MiniGame7MusicSoundMatch
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 8 && (
                <MiniGame8EngklekTrack
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 9 && (
                <MiniGame9BatikPattern
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 10 && (
                <MiniGame10CountHarvest
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 11 && (
                <MiniGame11ScienceWater
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 12 && (
                <MiniGame12HousePuzzle
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 13 && (
                <MiniGame13CreativeBatik
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onWinArt={(note, creation) => handleWin(note, creation)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 14 && (
                <MiniGame14SortFruitVeggie
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 15 && (
                <MiniGame15FinalMission
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 16 && (
                <MiniGame16Greeting
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 17 && (
                <MiniGame17AskHelp
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 18 && (
                <MiniGame18ThankYouMatch
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 19 && (
                <MiniGame19SorryDialogue
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 20 && (
                <MiniGame20ExcuseMeOrder
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
              {tileNumber === 21 && (
                <MiniGame21AskPermission
                  player={player}
                  variantIndex={variantIndex}
                  soundSettings={soundSettings}
                  onWin={(note) => handleWin(note)}
                  onGentleTryAgain={handleGentleTryAgain}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
