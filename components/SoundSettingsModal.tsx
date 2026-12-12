import React from 'react';
import { Volume2, VolumeX, MessageSquare, X, Music, Disc3 } from 'lucide-react';
import { SoundSettings } from '../types/game';
import {
  playClickSound,
  playSuccessChime,
  speakText,
  syncBackgroundMusic,
} from '../utils/audio';

interface SoundSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: SoundSettings;
  onUpdate: (next: SoundSettings) => void;
}

export const SoundSettingsModal: React.FC<SoundSettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdate,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sound-modal-title"
    >
      <div className="w-full max-w-md rounded-3xl bg-white border-4 border-amber-300 shadow-2xl p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 id="sound-modal-title" className="font-display text-2xl font-bold text-slate-900">
            Pengaturan Suara & Lagu
          </h2>
          <button
            type="button"
            onClick={() => {
              playClickSound(settings);
              onClose();
            }}
            className="w-11 h-11 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer transition-colors"
            aria-label="Tutup pengaturan suara"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-3.5">
          {/* Background Song Toggle */}
          <button
            type="button"
            onClick={() => {
              const next = { ...settings, musicEnabled: !settings.musicEnabled };
              onUpdate(next);
              syncBackgroundMusic(next);
            }}
            className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-colors cursor-pointer ${
              settings.musicEnabled
                ? 'bg-amber-50 border-amber-400 text-amber-950'
                : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}
          >
            <div className="flex items-center gap-3 text-left">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  settings.musicEnabled ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-500'
                }`}
              >
                <Disc3 className="w-6 h-6" />
              </div>
              <div>
                <div className="font-display text-lg font-bold">Lagu Latar Ceria</div>
                <div className="text-sm opacity-80">Musik pengiring Nusantara</div>
              </div>
            </div>
            <span className="font-display font-bold text-base px-3 py-1 rounded-xl bg-white border border-slate-200">
              {settings.musicEnabled ? 'AKTIF' : 'MATI'}
            </span>
          </button>

          {/* SFX Toggle */}
          <button
            type="button"
            onClick={() => {
              const next = { ...settings, sfxEnabled: !settings.sfxEnabled };
              onUpdate(next);
              if (next.sfxEnabled) {
                playSuccessChime(next);
              }
            }}
            className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-colors cursor-pointer ${
              settings.sfxEnabled
                ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}
          >
            <div className="flex items-center gap-3 text-left">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  settings.sfxEnabled ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'
                }`}
              >
                {settings.sfxEnabled ? <Music className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
              </div>
              <div>
                <div className="font-display text-lg font-bold">Efek Suara Permainan</div>
                <div className="text-sm opacity-80">Suara benar, coba lagi, & alat musik</div>
              </div>
            </div>
            <span className="font-display font-bold text-base px-3 py-1 rounded-xl bg-white border border-slate-200">
              {settings.sfxEnabled ? 'AKTIF' : 'MATI'}
            </span>
          </button>

          {/* Voice Guidance Toggle */}
          <button
            type="button"
            onClick={() => {
              const next = { ...settings, voiceEnabled: !settings.voiceEnabled };
              onUpdate(next);
              if (next.voiceEnabled) {
                speakText('Suara kakak pemandu aktif!', true);
              }
            }}
            className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-colors cursor-pointer ${
              settings.voiceEnabled
                ? 'bg-sky-50 border-sky-400 text-sky-950'
                : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}
          >
            <div className="flex items-center gap-3 text-left">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  settings.voiceEnabled ? 'bg-sky-500 text-white' : 'bg-slate-200 text-slate-500'
                }`}
              >
                {settings.voiceEnabled ? (
                  <Volume2 className="w-6 h-6" />
                ) : (
                  <MessageSquare className="w-6 h-6" />
                )}
              </div>
              <div>
                <div className="font-display text-lg font-bold">Suara Pemandu (Perempuan)</div>
                <div className="text-sm opacity-80">Bacakan petunjuk & umpan balik</div>
              </div>
            </div>
            <span className="font-display font-bold text-base px-3 py-1 rounded-xl bg-white border border-slate-200">
              {settings.voiceEnabled ? 'AKTIF' : 'MATI'}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            playClickSound(settings);
            onClose();
          }}
          className="mt-6 w-full py-3.5 px-6 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-display text-xl font-bold shadow-[0_4px_0_#b45309] active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
        >
          Simpan & Tutup
        </button>
      </div>
    </div>
  );
};
