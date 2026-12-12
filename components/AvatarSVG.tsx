import React from 'react';
import { OUTFIT_COLORS } from '../data/customization';
import { CharacterConfig } from '../types/game';

interface AvatarSVGProps {
  config: CharacterConfig;
  size?: number;
  mood?: 'happy' | 'cheering' | 'encouraging';
  className?: string;
}

export const AvatarSVG: React.FC<AvatarSVGProps> = ({
  config,
  size = 110,
  mood = 'happy',
  className = '',
}) => {
  const palette = OUTFIT_COLORS.find((c) => c.id === config.outfitColorId) ?? OUTFIT_COLORS[0];
  const isGirl = config.base === 'girl_braids' || config.base === 'girl_bob';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Karakter Pemain"
    >
      {/* Ground shadow */}
      <ellipse cx="70" cy="149" rx="34" ry="7" fill="#0F172A" fillOpacity="0.12" />

      {/* Back Hair for Girls */}
      {config.base === 'girl_braids' && (
        <g>
          {/* Left braid */}
          <path d="M36 62 C26 78, 25 96, 30 110" stroke="#2D1E18" strokeWidth="12" strokeLinecap="round" />
          <circle cx="30" cy="112" r="5" fill={palette.primary} />
          {/* Right braid */}
          <path d="M104 62 C114 78, 115 96, 110 110" stroke="#2D1E18" strokeWidth="12" strokeLinecap="round" />
          <circle cx="110" cy="112" r="5" fill={palette.primary} />
        </g>
      )}
      {config.base === 'girl_bob' && (
        <path
          d="M32 58 C28 84, 32 98, 42 102 L98 102 C108 98, 112 84, 108 58 Z"
          fill="#2D1E18"
        />
      )}

      {/* Legs & Feet */}
      <rect x="50" y="122" width="14" height="22" rx="6" fill={config.skinTone} stroke="#1E293B" strokeWidth="2.5" />
      <rect x="76" y="122" width="14" height="22" rx="6" fill={config.skinTone} stroke="#1E293B" strokeWidth="2.5" />
      {/* Shoes / Sandals */}
      <rect x="46" y="138" width="20" height="10" rx="5" fill={palette.accent} stroke="#1E293B" strokeWidth="2.5" />
      <rect x="74" y="138" width="20" height="10" rx="5" fill={palette.accent} stroke="#1E293B" strokeWidth="2.5" />

      {/* Arms */}
      {mood === 'cheering' ? (
        <>
          <path d="M40 88 C26 74, 24 62, 28 54" stroke={config.skinTone} strokeWidth="12" strokeLinecap="round" />
          <path d="M40 88 C26 74, 24 62, 28 54" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.2" />
          <path d="M100 88 C114 74, 116 62, 112 54" stroke={config.skinTone} strokeWidth="12" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M40 88 C28 96, 26 108, 30 116" stroke={config.skinTone} strokeWidth="11" strokeLinecap="round" />
          <path d="M100 88 C112 96, 114 108, 110 116" stroke={config.skinTone} strokeWidth="11" strokeLinecap="round" />
        </>
      )}

      {/* Lower Outfit (Skirt / Pants / Jarik) */}
      {config.outfit === 'kebaya' ? (
        <g>
          <path
            d="M44 106 L96 106 L100 132 L40 132 Z"
            fill="#78350F"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Jarik batik diamond pattern */}
          <path d="M55 112 L61 118 L55 124 L49 118 Z" fill="#FDE68A" />
          <path d="M70 112 L76 118 L70 124 L64 118 Z" fill="#FDE68A" />
          <path d="M85 112 L91 118 L85 124 L79 118 Z" fill="#FDE68A" />
        </g>
      ) : config.outfit === 'beskap' ? (
        <g>
          {/* Celana + Kain samping */}
          <rect x="44" y="106" width="52" height="24" rx="6" fill="#334155" stroke="#1E293B" strokeWidth="2.5" />
          <path d="M44 106 L96 106 L92 122 L48 122 Z" fill="#92400E" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="58" cy="114" r="2.5" fill="#FCD34D" />
          <circle cx="70" cy="114" r="2.5" fill="#FCD34D" />
          <circle cx="82" cy="114" r="2.5" fill="#FCD34D" />
        </g>
      ) : isGirl ? (
        <path
          d="M45 106 L95 106 L102 128 L38 128 Z"
          fill={palette.accent}
          stroke="#1E293B"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      ) : (
        <g>
          <rect x="45" y="106" width="22" height="22" rx="5" fill="#334155" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="73" y="106" width="22" height="22" rx="5" fill="#334155" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="45" y="106" width="50" height="8" fill="#334155" />
        </g>
      )}

      {/* Upper Outfit (Torso) */}
      <path
        d="M42 82 C42 75, 98 75, 98 82 L96 110 L44 110 Z"
        fill={palette.primary}
        stroke="#1E293B"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Sleeves */}
      <circle cx="42" cy="86" r="8" fill={palette.primary} stroke="#1E293B" strokeWidth="2.5" />
      <circle cx="98" cy="86" r="8" fill={palette.primary} stroke="#1E293B" strokeWidth="2.5" />

      {/* Outfit Specific Details */}
      {config.outfit === 'batik' && (
        <g opacity="0.9">
          {/* Batik motif diagonal waves & flowers */}
          <path d="M50 86 Q58 92 66 86 T82 86" stroke={palette.secondary} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M48 98 Q56 104 64 98 T80 98 T92 98" stroke={palette.secondary} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="56" cy="92" r="2.5" fill="#FEF08A" />
          <circle cx="70" cy="94" r="2.5" fill="#FEF08A" />
          <circle cx="84" cy="92" r="2.5" fill="#FEF08A" />
        </g>
      )}

      {config.outfit === 'kebaya' && (
        <g>
          {/* Kutubaru center panel & gold brooch */}
          <rect x="62" y="79" width="16" height="30" rx="3" fill={palette.secondary} stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="70" cy="89" r="3.2" fill="#FACC15" stroke="#92400E" strokeWidth="1.2" />
          <circle cx="70" cy="99" r="2.4" fill="#FACC15" stroke="#92400E" strokeWidth="1.2" />
        </g>
      )}

      {config.outfit === 'beskap' && (
        <g>
          {/* Beskap collar, diagonal flap & gold buttons */}
          <path d="M58 78 L74 88 L74 109" stroke="#1E293B" strokeWidth="2" fill="none" />
          <circle cx="67" cy="90" r="2.5" fill="#FACC15" />
          <circle cx="67" cy="98" r="2.5" fill="#FACC15" />
          <circle cx="67" cy="105" r="2.5" fill="#FACC15" />
        </g>
      )}

      {config.outfit === 'sehari_hari' && (
        <g>
          {/* Cheerful star print on t-shirt */}
          <circle cx="70" cy="94" r="8" fill={palette.secondary} />
          <path
            d="M70 88 L71.8 92 L76 92.4 L72.8 95.2 L73.8 99.4 L70 97.2 L66.2 99.4 L67.2 95.2 L64 92.4 L68.2 92 Z"
            fill={palette.accent}
          />
        </g>
      )}

      {/* Neck */}
      <rect x="62" y="68" width="16" height="12" rx="5" fill={config.skinTone} />

      {/* Ears */}
      <circle cx="38" cy="54" r="7" fill={config.skinTone} stroke="#1E293B" strokeWidth="2.2" />
      <circle cx="102" cy="54" r="7" fill={config.skinTone} stroke="#1E293B" strokeWidth="2.2" />

      {/* Head */}
      <circle cx="70" cy="50" r="30" fill={config.skinTone} stroke="#1E293B" strokeWidth="2.5" />

      {/* Cheeks */}
      <ellipse cx="50" cy="58" rx="5" ry="3" fill="#FB7185" fillOpacity="0.45" />
      <ellipse cx="90" cy="58" rx="5" ry="3" fill="#FB7185" fillOpacity="0.45" />

      {/* Eyes */}
      <circle cx="58" cy="50" r="4" fill="#1E293B" />
      <circle cx="59.4" cy="48.5" r="1.4" fill="#FFFFFF" />
      <circle cx="82" cy="50" r="4" fill="#1E293B" />
      <circle cx="83.4" cy="48.5" r="1.4" fill="#FFFFFF" />

      {/* Mouth */}
      {mood === 'cheering' ? (
        <path d="M59 61 Q70 72 81 61 Z" fill="#E11D48" stroke="#1E293B" strokeWidth="2" />
      ) : mood === 'encouraging' ? (
        <path d="M62 63 Q70 68 78 63" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M60 61 Q70 69 80 61" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      )}

      {/* Front Hair */}
      {config.base === 'girl_braids' && (
        <path
          d="M40 46 C42 22, 98 22, 100 46 C92 34, 78 32, 70 38 C62 32, 48 34, 40 46 Z"
          fill="#2D1E18"
          stroke="#1E293B"
          strokeWidth="2"
        />
      )}
      {config.base === 'girl_bob' && (
        <path
          d="M39 48 C40 20, 100 20, 101 48 C93 36, 54 32, 39 48 Z"
          fill="#2D1E18"
          stroke="#1E293B"
          strokeWidth="2"
        />
      )}
      {config.base === 'boy_curly' && (
        <g fill="#2D1E18" stroke="#1E293B" strokeWidth="1.8">
          <circle cx="48" cy="28" r="9" />
          <circle cx="60" cy="22" r="10" />
          <circle cx="74" cy="21" r="10" />
          <circle cx="88" cy="26" r="9" />
          <circle cx="95" cy="36" r="7" />
          <circle cx="44" cy="36" r="7" />
        </g>
      )}
      {config.base === 'boy_neat' && (
        <path
          d="M40 44 C40 20, 100 18, 100 44 C94 32, 78 28, 62 32 C50 35, 44 38, 40 44 Z"
          fill="#2D1E18"
          stroke="#1E293B"
          strokeWidth="2"
        />
      )}

      {/* Accessories */}
      {config.accessory === 'kacamata' && (
        <g>
          <circle cx="58" cy="50" r="8.5" stroke="#1E293B" strokeWidth="2.4" fill="#FFFFFF" fillOpacity="0.2" />
          <circle cx="82" cy="50" r="8.5" stroke="#1E293B" strokeWidth="2.4" fill="#FFFFFF" fillOpacity="0.2" />
          <line x1="66.5" y1="50" x2="73.5" y2="50" stroke="#1E293B" strokeWidth="2.4" />
        </g>
      )}

      {config.accessory === 'peci' && (
        <path
          d="M44 26 C44 12, 96 12, 96 26 L94 34 L46 34 Z"
          fill="#1E293B"
          stroke="#0F172A"
          strokeWidth="2.2"
        />
      )}

      {config.accessory === 'blangkon' && (
        <g>
          <path
            d="M41 33 C41 16, 99 16, 99 33 L95 37 L45 37 Z"
            fill="#92400E"
            stroke="#1E293B"
            strokeWidth="2.2"
          />
          <path d="M46 31 Q70 24 94 31" stroke="#FDE68A" strokeWidth="2.5" fill="none" />
          <circle cx="70" cy="24" r="4" fill="#F59E0B" stroke="#1E293B" strokeWidth="1.5" />
        </g>
      )}

      {config.accessory === 'bando' && (
        <g>
          <path d="M42 36 C48 20, 92 20, 98 36" stroke="#FB7185" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          {/* Flower ornament */}
          <circle cx="88" cy="24" r="4" fill="#F43F5E" />
          <circle cx="94" cy="28" r="4" fill="#F43F5E" />
          <circle cx="84" cy="30" r="4" fill="#F43F5E" />
          <circle cx="89" cy="28" r="3" fill="#FACC15" />
        </g>
      )}

      {config.accessory === 'topi' && (
        <g>
          <path d="M43 29 C45 14, 95 14, 97 29 Z" fill="#16A34A" stroke="#1E293B" strokeWidth="2.2" />
          <ellipse cx="70" cy="30" rx="34" ry="6" fill="#22C55E" stroke="#1E293B" strokeWidth="2.2" />
        </g>
      )}
    </svg>
  );
};
