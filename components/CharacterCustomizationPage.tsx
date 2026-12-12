import React, { useState } from 'react';
import { ArrowLeft, Check, Edit3, ArrowRight } from 'lucide-react';
import {
  ACCESSORIES,
  CHARACTER_BASES,
  OUTFIT_COLORS,
  OUTFIT_TYPES,
  SKIN_TONES,
} from '../data/customization';
import { CharacterConfig, Player, SoundSettings } from '../types/game';
import { playClickSound, playSuccessChime } from '../utils/audio';
import { AvatarSVG } from './AvatarSVG';
import { SpeakButton } from './Illustrations';
import { Character3DViewer } from './three/Character3DViewer';

interface CharacterCustomizationPageProps {
  players: Player[];
  onUpdatePlayer: (index: number, name: string, character: CharacterConfig) => void;
  onBack: () => void;
  onComplete: () => void;
  soundSettings: SoundSettings;
}

export const CharacterCustomizationPage: React.FC<CharacterCustomizationPageProps> = ({
  players,
  onUpdatePlayer,
  onBack,
  onComplete,
  soundSettings,
}) => {
  const [editingIndex, setEditingIndex] = useState(0);
  const [showSummary, setShowSummary] = useState(false);

  const activePlayer = players[editingIndex] || players[0];
  const [draftName, setDraftName] = useState(activePlayer.name);
  const [draftChar, setDraftChar] = useState<CharacterConfig>(activePlayer.character);

  const loadPlayerForEdit = (idx: number) => {
    const p = players[idx];
    setEditingIndex(idx);
    setDraftName(p.name);
    setDraftChar(p.character);
    setShowSummary(false);
  };

  const handleSaveCharacter = () => {
    playSuccessChime(soundSettings);
    const cleanName = draftName.trim() || `Pemain ${activePlayer.number}`;
    onUpdatePlayer(editingIndex, cleanName, draftChar);

    if (editingIndex < players.length - 1) {
      const nextIdx = editingIndex + 1;
      setEditingIndex(nextIdx);
      setDraftName(players[nextIdx].name);
      setDraftChar(players[nextIdx].character);
    } else {
      setShowSummary(true);
    }
  };

  if (showSummary) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 via-sky-50 to-emerald-50 py-6 px-4 sm:px-8 flex flex-col">
        <header className="max-w-5xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={() => {
              playClickSound(soundSettings);
              loadPlayerForEdit(players.length - 1);
            }}
            className="inline-flex items-center gap-2 rounded-2xl bg-white hover:bg-slate-100 border-2 border-slate-200 px-4 py-2.5 font-display font-bold text-slate-800 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Kembali</span>
          </button>

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-center">
            Ringkasan Karakter Pemain
          </h1>

          <SpeakButton text="Semua karakter sudah siap! Ayo tekan tombol Lanjutkan untuk menentukan urutan bermain." />
        </header>

        <main className="flex-1 max-w-5xl w-full mx-auto flex flex-col justify-center gap-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 justify-center">
            {players.map((p, idx) => {
              const outfitLabel = OUTFIT_TYPES.find((o) => o.id === p.character.outfit)?.label ?? '';
              const accLabel = ACCESSORIES.find((a) => a.id === p.character.accessory)?.label ?? '';
              return (
                <div
                  key={p.id}
                  className="rounded-3xl bg-white border-4 border-emerald-200 shadow-md p-5 flex items-center gap-4"
                >
                  <div className="bg-sky-50 rounded-2xl p-2 border-2 border-sky-100 shrink-0">
                    <AvatarSVG config={p.character} size={96} mood="cheering" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-emerald-700">Pemain {p.number}</div>
                    <h2 className="font-display text-xl font-bold text-slate-900 truncate">
                      {p.name}
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      {outfitLabel} · {accLabel}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound(soundSettings);
                        loadPlayerForEdit(idx);
                      }}
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:text-sky-900 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>Ubah</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                playClickSound(soundSettings);
                onComplete();
              }}
              className="inline-flex items-center gap-3 rounded-3xl bg-emerald-500 hover:bg-emerald-600 text-white font-display text-2xl font-bold px-10 py-4 shadow-[0_6px_0_#15803d] active:translate-y-1 active:shadow-[0_2px_0_#15803d] transition-all cursor-pointer"
            >
              <span>LANJUTKAN</span>
              <ArrowRight className="w-7 h-7" />
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-sky-50 to-emerald-50 py-5 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              playClickSound(soundSettings);
              if (editingIndex > 0) {
                loadPlayerForEdit(editingIndex - 1);
              } else {
                onBack();
              }
            }}
            className="inline-flex items-center gap-2 rounded-2xl bg-white hover:bg-slate-100 border-2 border-slate-200 px-4 py-2.5 font-display font-bold text-slate-800 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Kembali</span>
          </button>

          <div className="text-center">
            <p className="text-sm font-bold text-orange-600">
              Pemain {editingIndex + 1} dari {players.length}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Pilih Karakter & Pakaian
            </h1>
          </div>

          <SpeakButton
            text={`Sekarang giliran ${draftName} memilih karakter, pakaian, warna, dan aksesori!`}
          />
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Live Character Preview */}
          <div className="lg:col-span-5 rounded-3xl bg-white border-4 border-amber-300 shadow-lg p-6 flex flex-col items-center gap-4">
            <div className="w-full">
              <label
                htmlFor="player-name-input"
                className="block text-sm font-bold text-slate-700 mb-1.5"
              >
                Nama Panggilan (Pemain {activePlayer.number})
              </label>
              <input
                id="player-name-input"
                type="text"
                maxLength={16}
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder={`Pemain ${activePlayer.number}`}
                className="w-full rounded-2xl border-2 border-slate-200 focus:border-sky-400 px-4 py-2.5 font-display text-xl font-bold text-slate-900 bg-slate-50"
              />
            </div>

            <Character3DViewer
              config={draftChar}
              playerName={draftName.trim() || `Pemain ${activePlayer.number}`}
            />

            <button
              type="button"
              onClick={handleSaveCharacter}
              className="w-full flex items-center justify-center gap-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-display text-xl font-bold py-4 px-6 shadow-[0_5px_0_#15803d] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
            >
              <Check className="w-6 h-6" />
              <span>SIMPAN KARAKTER</span>
            </button>
          </div>

          {/* Right: Customization Controls */}
          <div className="lg:col-span-7 rounded-3xl bg-white border-4 border-sky-200 shadow-lg p-5 sm:p-6 space-y-6">
            {/* 1. Character Base */}
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 mb-2.5">
                1. Pilih Karakter Anak
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {CHARACTER_BASES.map((b) => {
                  const selected = draftChar.base === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        playClickSound(soundSettings);
                        setDraftChar({ ...draftChar, base: b.id });
                      }}
                      className={`rounded-2xl border-2 p-2.5 flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        selected
                          ? 'bg-sky-100 border-sky-500 ring-2 ring-sky-300'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <AvatarSVG config={{ ...draftChar, base: b.id }} size={64} />
                      <span className="text-xs font-bold text-slate-800 text-center">
                        {b.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Skin Tone */}
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 mb-2.5">
                2. Warna Kulit
              </h2>
              <div className="flex flex-wrap gap-3">
                {SKIN_TONES.map((tone) => {
                  const selected = draftChar.skinTone === tone.hex;
                  return (
                    <button
                      key={tone.id}
                      type="button"
                      onClick={() => {
                        playClickSound(soundSettings);
                        setDraftChar({ ...draftChar, skinTone: tone.hex });
                      }}
                      className={`inline-flex items-center gap-2 rounded-2xl border-2 px-4 py-2 cursor-pointer transition-all ${
                        selected
                          ? 'bg-amber-100 border-amber-500 font-bold'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span
                        className="w-6 h-6 rounded-full border-2 border-slate-700"
                        style={{ backgroundColor: tone.hex }}
                      />
                      <span className="text-sm font-semibold text-slate-800">{tone.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Outfit Style */}
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 mb-2.5">
                3. Pilih Pakaian (Harian atau Adat)
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {OUTFIT_TYPES.map((o) => {
                  const selected = draftChar.outfit === o.id;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => {
                        playClickSound(soundSettings);
                        setDraftChar({ ...draftChar, outfit: o.id });
                      }}
                      className={`rounded-2xl border-2 p-3 text-left transition-all cursor-pointer ${
                        selected
                          ? 'bg-emerald-100 border-emerald-500 ring-2 ring-emerald-300'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="font-display text-base font-bold text-slate-900">
                        {o.label}
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">{o.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Outfit Colors */}
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 mb-2.5">
                4. Warna Pakaian
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {OUTFIT_COLORS.map((col) => {
                  const selected = draftChar.outfitColorId === col.id;
                  return (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => {
                        playClickSound(soundSettings);
                        setDraftChar({ ...draftChar, outfitColorId: col.id });
                      }}
                      className={`inline-flex items-center gap-2 rounded-2xl border-2 px-3.5 py-2 cursor-pointer transition-all ${
                        selected
                          ? 'bg-white border-slate-900 ring-2 ring-amber-300 font-bold'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span
                        className="w-6 h-6 rounded-full border-2 border-slate-800"
                        style={{ backgroundColor: col.primary }}
                      />
                      <span className="text-sm font-semibold text-slate-800">{col.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Accessories */}
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 mb-2.5">
                5. Aksesori
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {ACCESSORIES.map((acc) => {
                  const selected = draftChar.accessory === acc.id;
                  return (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => {
                        playClickSound(soundSettings);
                        setDraftChar({ ...draftChar, accessory: acc.id });
                      }}
                      className={`rounded-2xl border-2 px-4 py-2 text-sm font-bold cursor-pointer transition-all ${
                        selected
                          ? 'bg-violet-100 border-violet-500 text-violet-950'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {acc.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
