import {
  AccessoryType,
  CharacterBase,
  CharacterConfig,
  OutfitColorOption,
  OutfitType,
} from '../types/game';

export const CHARACTER_BASES: { id: CharacterBase; label: string; gender: 'P' | 'L' }[] = [
  { id: 'girl_braids', label: 'Sari (Kepang)', gender: 'P' },
  { id: 'girl_bob', label: 'Tari (Rambut Bob)', gender: 'P' },
  { id: 'boy_curly', label: 'Bagas (Rambut Ikal)', gender: 'L' },
  { id: 'boy_neat', label: 'Bima (Rambut Rapi)', gender: 'L' },
];

export const SKIN_TONES: { id: string; label: string; hex: string }[] = [
  { id: 'warm_light', label: 'Kuning Langsat', hex: '#F6C8A5' },
  { id: 'sawo_matang', label: 'Sawo Matang', hex: '#DDA275' },
  { id: 'deep_tan', label: 'Cokelat Hangat', hex: '#B4764B' },
];

export const OUTFIT_TYPES: { id: OutfitType; label: string; desc: string }[] = [
  { id: 'sehari_hari', label: 'Sehari-hari', desc: 'Kaos & celana bermain' },
  { id: 'batik', label: 'Batik', desc: 'Baju motif batik Nusantara' },
  { id: 'kebaya', label: 'Kebaya', desc: 'Kebaya tradisional & jarik' },
  { id: 'beskap', label: 'Beskap', desc: 'Beskap adat & kain samping' },
];

export const OUTFIT_COLORS: OutfitColorOption[] = [
  { id: 'merah', label: 'Merah Ceria', primary: '#F43F5E', secondary: '#FECDD3', accent: '#9F1239' },
  { id: 'biru', label: 'Biru Langit', primary: '#0EA5E9', secondary: '#BAE6FD', accent: '#0369A1' },
  { id: 'hijau', label: 'Hijau Daun', primary: '#22C55E', secondary: '#BBF7D0', accent: '#15803D' },
  { id: 'kuning', label: 'Kuning Mentari', primary: '#F59E0B', secondary: '#FDE68A', accent: '#B45309' },
  { id: 'jingga', label: 'Jingga Hangat', primary: '#F97316', secondary: '#FED7AA', accent: '#C2410C' },
  { id: 'ungu', label: 'Ungu Anggrek', primary: '#A855F7', secondary: '#E9D5FF', accent: '#6B21A8' },
];

export const ACCESSORIES: { id: AccessoryType; label: string }[] = [
  { id: 'none', label: 'Polos' },
  { id: 'bando', label: 'Bando Bunga' },
  { id: 'peci', label: 'Peci' },
  { id: 'blangkon', label: 'Blangkon' },
  { id: 'topi', label: 'Topi Rimba' },
  { id: 'kacamata', label: 'Kacamata Bulat' },
];

export function createDefaultCharacter(index: number): CharacterConfig {
  const bases: CharacterBase[] = ['girl_braids', 'boy_curly', 'girl_bob', 'boy_neat', 'girl_braids'];
  const outfits: OutfitType[] = ['batik', 'beskap', 'kebaya', 'sehari_hari', 'batik'];
  const colors = ['merah', 'biru', 'hijau', 'jingga', 'ungu'];
  const accessories: AccessoryType[] = ['bando', 'blangkon', 'none', 'topi', 'kacamata'];

  return {
    base: bases[index % bases.length],
    skinTone: SKIN_TONES[index % SKIN_TONES.length].hex,
    outfit: outfits[index % outfits.length],
    outfitColorId: colors[index % colors.length],
    accessory: accessories[index % accessories.length],
  };
}
