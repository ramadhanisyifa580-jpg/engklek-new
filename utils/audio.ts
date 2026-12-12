import { SoundSettings } from '../types/game';

let audioCtx: AudioContext | null = null;
let bgmIntervalId: number | null = null;
let bgmStepIndex = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) {
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.14,
  delay = 0
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/* =========================================================================
   CHEERFUL NUSANTARA BACKGROUND SONG (WEB AUDIO PENTATONIC LOOP)
   ========================================================================= */
// Cheerful Indonesian pelog/pentatonic children's melody (C5-D5-E5-G5-A5-C6)
const BGM_MELODY_FREQS = [
  523.25, 587.33, 659.25, 523.25,
  783.99, 659.25, 587.33, 0,
  659.25, 783.99, 880.0, 783.99,
  659.25, 587.33, 523.25, 0,
  783.99, 880.0, 1046.5, 880.0,
  783.99, 659.25, 587.33, 0,
  523.25, 659.25, 587.33, 659.25,
  783.99, 587.33, 523.25, 0,
];

const BGM_BASS_FREQS = [
  261.63, 0, 196.0, 0,
  261.63, 0, 196.0, 0,
  220.0, 0, 196.0, 0,
  261.63, 0, 196.0, 0,
  261.63, 0, 220.0, 0,
  196.0, 0, 146.83, 0,
  196.0, 0, 220.0, 0,
  261.63, 0, 196.0, 0,
];

export function startBackgroundMusic(settings: SoundSettings) {
  if (!settings.musicEnabled) {
    stopBackgroundMusic();
    return;
  }
  if (typeof window === 'undefined') return;
  if (bgmIntervalId !== null) return; // Already running

  const ctx = getAudioContext();
  if (!ctx) return;

  bgmIntervalId = window.setInterval(() => {
    if (!audioCtx || audioCtx.state === 'suspended') return;
    const mel = BGM_MELODY_FREQS[bgmStepIndex % BGM_MELODY_FREQS.length];
    const bass = BGM_BASS_FREQS[bgmStepIndex % BGM_BASS_FREQS.length];

    if (mel > 0) {
      playTone(mel, 0.28, 'triangle', 0.036, 0);
    }
    if (bass > 0) {
      playTone(bass, 0.34, 'sine', 0.028, 0);
    }
    bgmStepIndex = (bgmStepIndex + 1) % BGM_MELODY_FREQS.length;
  }, 340);
}

export function stopBackgroundMusic() {
  if (bgmIntervalId !== null) {
    window.clearInterval(bgmIntervalId);
    bgmIntervalId = null;
  }
}

export function syncBackgroundMusic(settings: SoundSettings) {
  if (settings.musicEnabled) {
    startBackgroundMusic(settings);
  } else {
    stopBackgroundMusic();
  }
}

/* =========================================================================
   SOUND EFFECTS (SFX)
   ========================================================================= */
export function playClickSound(settings: SoundSettings) {
  if (!settings.sfxEnabled) return;
  playTone(540, 0.07, 'triangle', 0.1);
}

export function playThrowGacoSound(settings: SoundSettings) {
  if (!settings.sfxEnabled) return;
  playTone(260, 0.09, 'triangle', 0.12, 0);
  playTone(340, 0.09, 'triangle', 0.12, 0.08);
  playTone(210, 0.14, 'sine', 0.15, 0.18);
}

export function playHopSound(settings: SoundSettings) {
  if (!settings.sfxEnabled) return;
  playTone(440, 0.09, 'sine', 0.14, 0);
  playTone(587.33, 0.1, 'sine', 0.12, 0.05);
}

export function playSuccessChime(settings: SoundSettings) {
  if (!settings.sfxEnabled) return;
  // Cheerful Nusantara pentatonic arpeggio (C5 - D5 - E5 - G5 - C6)
  const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    playTone(freq, 0.24, 'triangle', 0.15, idx * 0.07);
  });
}

export function playEncourageSound(settings: SoundSettings) {
  if (!settings.sfxEnabled) return;
  // Distinct, gentle non-scary "oops, try again!" marimba cue
  playTone(349.23, 0.14, 'triangle', 0.15, 0);
  playTone(293.66, 0.22, 'triangle', 0.14, 0.13);
  playTone(329.63, 0.18, 'sine', 0.11, 0.29);
}

export function playAngklungSound(settings: SoundSettings) {
  if (!settings.sfxEnabled) return;
  const baseNotes = [523.25, 659.25, 783.99];
  for (let i = 0; i < 8; i++) {
    const note = baseNotes[i % baseNotes.length];
    playTone(note, 0.1, 'triangle', 0.12, i * 0.075);
    playTone(note * 2, 0.08, 'sine', 0.05, i * 0.075 + 0.02);
  }
}

export function playKendangSound(settings: SoundSettings) {
  if (!settings.sfxEnabled) return;
  playTone(110, 0.18, 'sine', 0.25, 0);
  playTone(235, 0.09, 'triangle', 0.14, 0.16);
  playTone(115, 0.16, 'sine', 0.25, 0.28);
  playTone(110, 0.16, 'sine', 0.23, 0.42);
  playTone(250, 0.1, 'triangle', 0.16, 0.56);
}

export function playSasandoSound(settings: SoundSettings) {
  if (!settings.sfxEnabled) return;
  const harpNotes = [392.0, 493.88, 587.33, 659.25, 783.99, 987.77];
  harpNotes.forEach((freq, idx) => {
    playTone(freq, 0.32, 'sine', 0.12, idx * 0.09);
  });
}

export function playGamelanSound(settings: SoundSettings) {
  if (!settings.sfxEnabled) return;
  // Metallic bronze saron chime
  const saronNotes = [523.25, 587.33, 659.25, 783.99, 880.0];
  saronNotes.forEach((freq, idx) => {
    playTone(freq, 0.4, 'sine', 0.14, idx * 0.11);
    playTone(freq * 2.5, 0.18, 'sine', 0.04, idx * 0.11);
  });
}

export function playKolintangSound(settings: SoundSettings) {
  if (!settings.sfxEnabled) return;
  // Warm wooden xylophone Minahasa Kolintang
  const notes = [659.25, 523.25, 587.33, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    playTone(freq, 0.16, 'triangle', 0.14, idx * 0.085);
  });
}

export function playFinishFanfare(settings: SoundSettings) {
  if (!settings.sfxEnabled) return;
  const melody = [
    { f: 523.25, d: 0.15, t: 0 },
    { f: 659.25, d: 0.15, t: 0.12 },
    { f: 783.99, d: 0.15, t: 0.24 },
    { f: 1046.5, d: 0.4, t: 0.36 },
    { f: 880.0, d: 0.16, t: 0.56 },
    { f: 1046.5, d: 0.45, t: 0.72 },
  ];
  melody.forEach((n) => playTone(n.f, n.d, 'triangle', 0.16, n.t));
}

/* =========================================================================
   FEMALE INDONESIAN VOICE NARRATION
   ========================================================================= */
let cachedVoices: SpeechSynthesisVoice[] = [];

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const loadVoices = () => {
    cachedVoices = window.speechSynthesis.getVoices();
  };
  loadVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}

function selectFemaleIndonesianVoice(
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | undefined {
  const femaleKeywords = [
    'gadis',
    'damayanti',
    'putri',
    'siti',
    'ayu',
    'dewi',
    'sari',
    'female',
    'woman',
    'google bahasa indonesia',
  ];
  const maleKeywords = ['ardi', 'andika', 'rizky', 'male', 'man', 'budi', 'joko'];

  const idVoices = voices.filter(
    (v) =>
      v.lang.toLowerCase().startsWith('id') ||
      v.name.toLowerCase().includes('indonesia')
  );

  const explicitFemaleId = idVoices.find((v) =>
    femaleKeywords.some((kw) => v.name.toLowerCase().includes(kw))
  );
  if (explicitFemaleId) return explicitFemaleId;

  const nonMaleId = idVoices.find(
    (v) => !maleKeywords.some((kw) => v.name.toLowerCase().includes(kw))
  );
  if (nonMaleId) return nonMaleId;

  if (idVoices[0]) return idVoices[0];

  return voices.find((v) =>
    femaleKeywords.some((kw) => v.name.toLowerCase().includes(kw))
  );
}

export function stopSpeaking() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore
  }
}

export function speakText(text: string, forceOrEnabled: boolean) {
  if (!forceOrEnabled) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.94;
    utterance.pitch = 1.22;
    const voices = window.speechSynthesis.getVoices();
    const pool = voices.length > 0 ? voices : cachedVoices;
    const femaleVoice = selectFemaleIndonesianVoice(pool);
    if (femaleVoice) {
      utterance.voice = femaleVoice;
    }
    window.speechSynthesis.speak(utterance);
  } catch {
    // Graceful fallback
  }
}
