export type GameScreen =
  | 'HOME'
  | 'INTRO_ENGKLEK'
  | 'HOW_TO_PLAY'
  | 'PLAYER_COUNT'
  | 'CHARACTER_CUSTOMIZATION'
  | 'TURN_ORDER'
  | 'BOARD'
  | 'FINALE'
  | 'QUIZ_RESULTS';

export type CharacterBase = 'girl_braids' | 'girl_bob' | 'boy_curly' | 'boy_neat';

export type OutfitType = 'sehari_hari' | 'batik' | 'kebaya' | 'beskap';

export type AccessoryType = 'none' | 'peci' | 'blangkon' | 'bando' | 'topi' | 'kacamata';

export interface OutfitColorOption {
  id: string;
  label: string;
  primary: string;
  secondary: string;
  accent: string;
}

export interface CharacterConfig {
  base: CharacterBase;
  skinTone: string;
  outfit: OutfitType;
  outfitColorId: string;
  accessory: AccessoryType;
}

export type BatikShapeType = 'circle' | 'triangle' | 'flower' | 'leaf' | 'line' | 'diamond' | 'star';

export interface BatikCell {
  shape: BatikShapeType | null;
  color: string;
}

export type QuizDomain = 'Budaya Nusantara' | 'STEAM & Motorik' | 'Berbahasa Santun';

export interface QuizAttemptResult {
  tileNumber: number;
  title: string;
  category: ChallengeCategory;
  domain: QuizDomain;
  attemptsBeforeWin: number;
  starsEarned: number;
  note: string;
  completedAt: string;
}

export interface Player {
  id: string;
  number: number;
  name: string;
  markerColor: string;
  character: CharacterConfig;
  position: number; // 0 = MULAI, 1..21 = petak tantangan
  stars: number;
  completedChallenges: number[];
  finished: boolean;
  batikCreation?: BatikCell[];
  quizResults?: QuizAttemptResult[];
}

export interface ChildQuizReport {
  id: string;
  sessionId: string;
  name: string;
  markerColor: string;
  character: CharacterConfig;
  stars: number;
  finished: boolean;
  completedChallenges: number[];
  quizResults: QuizAttemptResult[];
  batikCreation?: BatikCell[];
  updatedAt: string;
}

export interface SoundSettings {
  sfxEnabled: boolean;
  voiceEnabled: boolean;
  musicEnabled: boolean;
}

export type ChallengeCategory =
  | 'Jump & Collect'
  | 'Drag & Drop'
  | 'Matching Game'
  | 'Memory Card'
  | 'Klasifikasi Budaya'
  | 'Dress Up & Match'
  | 'Suara & Gambar'
  | 'Lompat Engklek'
  | 'Pola Batik'
  | 'Berhitung Panen'
  | 'Eksperimen Sains'
  | 'Puzzle Rumah Adat'
  | 'Kreasi Seni Batik'
  | 'Pilihan Buah & Sayur'
  | 'Misi Akhir'
  | 'Mendengarkan Salam'
  | 'Memilih Ungkapan'
  | 'Mencocokkan Kalimat'
  | 'Melengkapi Percakapan'
  | 'Menyusun Kata'
  | 'Meminta Izin';

export interface ChallengeTileMeta {
  tileNumber: number;
  title: string;
  category: ChallengeCategory;
  shortLabel: string;
  colorBg: string;
  colorBorder: string;
  colorText: string;
  iconName: string;
}
