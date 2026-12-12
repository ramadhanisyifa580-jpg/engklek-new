import React from 'react';
import { BatikShapeType } from '../types/game';

export type ItemIconId =
  | 'apel'
  | 'pisang'
  | 'jeruk'
  | 'mangga'
  | 'stroberi'
  | 'wortel'
  | 'tomat'
  | 'bayam'
  | 'terong'
  | 'jagung'
  | 'kendang'
  | 'sasando'
  | 'saron'
  | 'kolintang'
  | 'gudeg'
  | 'soto'
  | 'pempek'
  | 'joglo'
  | 'honai'
  | 'limas'
  | 'batik_card'
  | 'daun'
  | 'batu'
  | 'perahu_kertas'
  | 'sendok'
  | 'kayu'
  | 'bola_plastik'
  | 'kunci';

export const ItemIllustrationSVG: React.FC<{ id: ItemIconId; size?: number; silhouette?: boolean }> = ({
  id,
  size = 64,
  silhouette = false,
}) => {
  const fillFilter = silhouette ? 'brightness(0) opacity(0.75)' : undefined;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      style={fillFilter ? { filter: fillFilter } : undefined}
      aria-label={id}
    >
      {id === 'apel' && (
        <g>
          <path d="M40 18 C40 12, 46 8, 48 10" stroke="#78350F" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M42 15 C50 8, 60 12, 56 20 C50 22, 44 19, 42 15 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
          <path
            d="M40 24 C24 20, 14 34, 18 52 C22 66, 34 70, 40 66 C46 70, 58 66, 62 52 C66 34, 56 20, 40 24 Z"
            fill="#EF4444"
            stroke="#7F1D1D"
            strokeWidth="2.8"
          />
          <ellipse cx="29" cy="36" rx="4" ry="8" transform="rotate(-20 29 36)" fill="#FCA5A5" opacity="0.7" />
        </g>
      )}

      {id === 'pisang' && (
        <g>
          <path
            d="M16 54 C24 64, 54 62, 64 32 C66 24, 62 16, 56 16 C54 28, 44 48, 16 50 C14 51, 14 53, 16 54 Z"
            fill="#FACC15"
            stroke="#854D0E"
            strokeWidth="2.8"
          />
          <path
            d="M22 44 C30 52, 50 48, 56 22"
            stroke="#FEF08A"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="54" y="12" width="6" height="6" rx="2" fill="#78350F" />
        </g>
      )}

      {id === 'jeruk' && (
        <g>
          <circle cx="40" cy="44" r="24" fill="#F97316" stroke="#9A3412" strokeWidth="2.8" />
          <path d="M40 20 C48 12, 58 16, 54 24 C48 26, 42 24, 40 20 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
          <circle cx="31" cy="35" r="3" fill="#FDBA74" />
          <circle cx="27" cy="43" r="2" fill="#FDBA74" />
        </g>
      )}

      {id === 'mangga' && (
        <g>
          <path
            d="M44 18 C24 18, 18 38, 22 54 C26 68, 46 70, 56 54 C64 40, 58 18, 44 18 Z"
            fill="#FBBF24"
            stroke="#92400E"
            strokeWidth="2.8"
          />
          <path d="M44 18 C32 18, 24 28, 24 38 C32 34, 42 28, 44 18 Z" fill="#84CC16" opacity="0.65" />
          <path d="M44 18 C50 10, 58 12, 56 20" stroke="#15803D" strokeWidth="3" strokeLinecap="round" fill="none" />
        </g>
      )}

      {id === 'stroberi' && (
        <g>
          <path
            d="M20 30 C18 20, 62 20, 60 30 C58 50, 48 68, 40 68 C32 68, 22 50, 20 30 Z"
            fill="#F43F5E"
            stroke="#881337"
            strokeWidth="2.8"
          />
          <path d="M26 24 L40 14 L54 24 L40 28 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
          <circle cx="32" cy="38" r="2" fill="#FEF08A" />
          <circle cx="46" cy="38" r="2" fill="#FEF08A" />
          <circle cx="40" cy="48" r="2" fill="#FEF08A" />
          <circle cx="34" cy="54" r="2" fill="#FEF08A" />
          <circle cx="46" cy="54" r="2" fill="#FEF08A" />
        </g>
      )}

      {id === 'wortel' && (
        <g>
          <path d="M36 22 C30 10, 24 12, 28 24" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M40 22 C40 8, 44 8, 44 22" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M44 22 C52 10, 56 14, 48 24" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M26 24 L54 24 L42 68 C41 71, 39 71, 38 68 Z" fill="#F97316" stroke="#9A3412" strokeWidth="2.8" strokeLinejoin="round" />
          <line x1="33" y1="36" x2="42" y2="36" stroke="#FDBA74" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="38" y1="48" x2="45" y2="48" stroke="#FDBA74" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {id === 'tomat' && (
        <g>
          <circle cx="40" cy="45" r="23" fill="#EF4444" stroke="#991B1B" strokeWidth="2.8" />
          <path d="M40 22 L33 16 L38 22 L40 14 L42 22 L47 16 L40 22 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2" strokeLinejoin="round" />
          <ellipse cx="30" cy="36" rx="4" ry="7" transform="rotate(-25 30 36)" fill="#FCA5A5" opacity="0.7" />
        </g>
      )}

      {id === 'bayam' && (
        <g>
          <path d="M30 56 C14 48, 14 24, 30 18 C42 26, 40 46, 30 56 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
          <path d="M50 56 C38 44, 40 22, 54 16 C68 24, 66 48, 50 56 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2.5" />
          <path d="M40 68 L40 44" stroke="#15803D" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}

      {id === 'terong' && (
        <g>
          <path
            d="M42 22 C28 24, 22 44, 26 58 C30 68, 46 70, 52 58 C58 44, 52 24, 42 22 Z"
            fill="#9333EA"
            stroke="#581C87"
            strokeWidth="2.8"
          />
          <path d="M32 24 C36 16, 46 16, 50 24 L44 28 L38 28 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
          <path d="M42 18 L42 12" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="34" cy="40" rx="3" ry="8" transform="rotate(-10 34 40)" fill="#D8B4FE" opacity="0.6" />
        </g>
      )}

      {id === 'jagung' && (
        <g>
          <ellipse cx="40" cy="38" rx="14" ry="24" fill="#FACC15" stroke="#A16207" strokeWidth="2.5" />
          <line x1="33" y1="22" x2="33" y2="54" stroke="#CA8A04" strokeWidth="1.8" />
          <line x1="40" y1="18" x2="40" y2="56" stroke="#CA8A04" strokeWidth="1.8" />
          <line x1="47" y1="22" x2="47" y2="54" stroke="#CA8A04" strokeWidth="1.8" />
          <path d="M24 34 C20 52, 28 66, 40 66 C34 56, 30 46, 24 34 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.2" />
          <path d="M56 34 C60 52, 52 66, 40 66 C46 56, 50 46, 56 34 Z" fill="#16A34A" stroke="#14532D" strokeWidth="2.2" />
        </g>
      )}

      {id === 'kendang' && (
        <g>
          <path d="M16 26 L64 20 L64 60 L16 54 Z" fill="#B45309" stroke="#451A03" strokeWidth="2.8" strokeLinejoin="round" />
          <ellipse cx="16" cy="40" rx="6" ry="14" fill="#FEF3C7" stroke="#451A03" strokeWidth="2.5" />
          <ellipse cx="64" cy="40" rx="7" ry="20" fill="#FEF3C7" stroke="#451A03" strokeWidth="2.5" />
          <path d="M20 28 L34 55 L48 24 L60 58" stroke="#FDE68A" strokeWidth="2.2" fill="none" />
        </g>
      )}

      {id === 'sasando' && (
        <g>
          <path d="M18 48 C18 22, 62 22, 62 48 C62 66, 18 66, 18 48 Z" fill="#FDE68A" stroke="#92400E" strokeWidth="2.5" />
          <rect x="35" y="12" width="10" height="54" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="2.2" />
          <line x1="28" y1="22" x2="28" y2="58" stroke="#78350F" strokeWidth="1.5" />
          <line x1="33" y1="20" x2="33" y2="60" stroke="#78350F" strokeWidth="1.5" />
          <line x1="47" y1="20" x2="47" y2="60" stroke="#78350F" strokeWidth="1.5" />
          <line x1="52" y1="22" x2="52" y2="58" stroke="#78350F" strokeWidth="1.5" />
        </g>
      )}

      {id === 'saron' && (
        <g>
          {/* Gamelan Saron bronze keys on wooden frame */}
          <path d="M12 46 L68 46 L60 62 L20 62 Z" fill="#9A3412" stroke="#431407" strokeWidth="2.5" />
          <rect x="16" y="34" width="8" height="12" rx="2" fill="#FBBF24" stroke="#78350F" strokeWidth="1.8" />
          <rect x="26" y="35" width="8" height="11" rx="2" fill="#FBBF24" stroke="#78350F" strokeWidth="1.8" />
          <rect x="36" y="36" width="8" height="10" rx="2" fill="#FBBF24" stroke="#78350F" strokeWidth="1.8" />
          <rect x="46" y="37" width="8" height="9" rx="2" fill="#FBBF24" stroke="#78350F" strokeWidth="1.8" />
          <rect x="56" y="38" width="8" height="8" rx="2" fill="#FBBF24" stroke="#78350F" strokeWidth="1.8" />
          {/* Mallet */}
          <line x1="22" y1="16" x2="44" y2="28" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="46" cy="29" r="5" fill="#D97706" stroke="#78350F" strokeWidth="1.8" />
        </g>
      )}

      {id === 'kolintang' && (
        <g>
          {/* Wooden Kolintang Minahasa */}
          <rect x="12" y="42" width="56" height="16" rx="4" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />
          <rect x="16" y="24" width="7" height="22" rx="2" fill="#FDE68A" stroke="#78350F" strokeWidth="1.8" />
          <rect x="25" y="26" width="7" height="20" rx="2" fill="#FCD34D" stroke="#78350F" strokeWidth="1.8" />
          <rect x="34" y="28" width="7" height="18" rx="2" fill="#FDE68A" stroke="#78350F" strokeWidth="1.8" />
          <rect x="43" y="30" width="7" height="16" rx="2" fill="#FCD34D" stroke="#78350F" strokeWidth="1.8" />
          <rect x="52" y="32" width="7" height="14" rx="2" fill="#FDE68A" stroke="#78350F" strokeWidth="1.8" />
        </g>
      )}

      {id === 'gudeg' && (
        <g>
          <ellipse cx="40" cy="54" rx="22" ry="14" fill="#9A3412" stroke="#431407" strokeWidth="2.8" />
          <ellipse cx="40" cy="40" rx="18" ry="8" fill="#78350F" stroke="#431407" strokeWidth="2.5" />
          <circle cx="34" cy="39" r="5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <circle cx="45" cy="39" r="5" fill="#F59E0B" />
          <path d="M28 24 Q30 18 28 14" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M40 22 Q42 16 40 12" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M52 24 Q54 18 52 14" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </g>
      )}

      {id === 'soto' && (
        <g>
          {/* Warm bowl of Indonesian Soto Lamongan */}
          <path d="M16 40 L64 40 C62 60, 50 66, 40 66 C30 66, 18 60, 16 40 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
          <ellipse cx="40" cy="40" rx="24" ry="8" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
          <circle cx="34" cy="39" r="4" fill="#FFFFFF" />
          <circle cx="34" cy="39" r="2" fill="#F59E0B" />
          <path d="M44 37 Q48 34 52 39" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" fill="none" />
        </g>
      )}

      {id === 'pempek' && (
        <g>
          {/* Palembang Pempek on plate with cuko bowl */}
          <ellipse cx="40" cy="50" rx="28" ry="14" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
          <ellipse cx="32" cy="46" rx="11" ry="6" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
          <ellipse cx="48" cy="46" rx="10" ry="6" fill="#FCD34D" stroke="#B45309" strokeWidth="2" />
          <circle cx="40" cy="54" r="6" fill="#78350F" stroke="#451A03" strokeWidth="2" />
        </g>
      )}

      {id === 'joglo' && (
        <g>
          <polygon points="40,12 58,30 22,30" fill="#B45309" stroke="#451A03" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="22,30 58,30 70,44 10,44" fill="#D97706" stroke="#451A03" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="18" y="44" width="44" height="24" fill="#FDE68A" stroke="#451A03" strokeWidth="2.5" />
          <rect x="34" y="50" width="12" height="18" fill="#78350F" />
        </g>
      )}

      {id === 'honai' && (
        <g>
          {/* Traditional Papuan Honai dome house */}
          <path d="M16 44 C18 14, 62 14, 64 44 Z" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          <rect x="20" y="44" width="40" height="24" fill="#FDE68A" stroke="#78350F" strokeWidth="2.5" />
          <rect x="34" y="52" width="12" height="16" rx="6" fill="#451A03" />
        </g>
      )}

      {id === 'limas' && (
        <g>
          {/* Traditional Rumah Limas Sumatera Selatan */}
          <polygon points="14,38 40,16 66,38" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="18" y="38" width="44" height="20" fill="#FDBA74" stroke="#78350F" strokeWidth="2.5" />
          <line x1="24" y1="58" x2="24" y2="68" stroke="#78350F" strokeWidth="4" />
          <line x1="40" y1="58" x2="40" y2="68" stroke="#78350F" strokeWidth="4" />
          <line x1="56" y1="58" x2="56" y2="68" stroke="#78350F" strokeWidth="4" />
        </g>
      )}

      {id === 'batik_card' && (
        <g>
          <rect x="10" y="10" width="60" height="60" rx="12" fill="#92400E" stroke="#451A03" strokeWidth="2.5" />
          <circle cx="28" cy="28" r="9" fill="#FDE047" />
          <circle cx="52" cy="28" r="9" fill="#FDE047" />
          <circle cx="28" cy="52" r="9" fill="#FDE047" />
          <circle cx="52" cy="52" r="9" fill="#FDE047" />
          <circle cx="40" cy="40" r="8" fill="#FB923C" stroke="#FEF3C7" strokeWidth="2" />
        </g>
      )}

      {id === 'daun' && (
        <g>
          <path d="M16 56 C16 24, 38 14, 64 16 C66 42, 52 62, 16 56 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.8" />
          <path d="M16 56 L54 24" stroke="#DCFCE7" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {id === 'batu' && (
        <g>
          <path d="M16 52 C14 34, 28 22, 46 24 C62 26, 68 42, 62 56 C52 62, 22 62, 16 52 Z" fill="#64748B" stroke="#1E293B" strokeWidth="2.8" />
          <ellipse cx="32" cy="36" rx="8" ry="4" fill="#94A3B8" />
        </g>
      )}

      {id === 'perahu_kertas' && (
        <g>
          <polygon points="10,48 70,48 58,62 22,62" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="24,48 40,18 56,48" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="2.8" strokeLinejoin="round" />
        </g>
      )}

      {id === 'sendok' && (
        <g>
          <ellipse cx="28" cy="28" rx="12" ry="15" transform="rotate(-35 28 28)" fill="#CBD5E1" stroke="#334155" strokeWidth="2.8" />
          <path d="M36 38 L64 66" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}

      {id === 'kayu' && (
        <g>
          <rect x="14" y="28" width="52" height="24" rx="6" fill="#D97706" stroke="#78350F" strokeWidth="2.8" />
          <path d="M22 36 Q40 40 58 35" stroke="#FDE68A" strokeWidth="2" fill="none" />
          <path d="M22 44 Q40 48 58 43" stroke="#92400E" strokeWidth="2" fill="none" />
        </g>
      )}

      {id === 'bola_plastik' && (
        <g>
          <circle cx="40" cy="40" r="24" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.8" />
          <path d="M22 24 Q40 40 22 56" stroke="#FDE047" strokeWidth="4" fill="none" />
          <path d="M58 24 Q40 40 58 56" stroke="#F43F5E" strokeWidth="4" fill="none" />
        </g>
      )}

      {id === 'kunci' && (
        <g>
          <circle cx="28" cy="36" r="12" fill="#94A3B8" stroke="#334155" strokeWidth="2.8" />
          <circle cx="28" cy="36" r="5" fill="#F8FAFC" />
          <path d="M39 36 L66 36 L66 46 M58 36 L58 44" stroke="#334155" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      )}
    </svg>
  );
};

export const BatikMotifIconSVG: React.FC<{
  shape: BatikShapeType;
  color?: string;
  size?: number;
}> = ({ shape, color = '#E11D48', size = 48 }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" aria-label={shape}>
      {shape === 'circle' && (
        <g>
          <circle cx="30" cy="30" r="22" fill={color} stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="30" cy="30" r="10" fill="#FEF3C7" stroke="#1E293B" strokeWidth="1.5" />
        </g>
      )}
      {shape === 'triangle' && (
        <polygon points="30,8 52,50 8,50" fill={color} stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
      )}
      {shape === 'flower' && (
        <g>
          <circle cx="30" cy="14" r="10" fill={color} stroke="#1E293B" strokeWidth="2" />
          <circle cx="46" cy="30" r="10" fill={color} stroke="#1E293B" strokeWidth="2" />
          <circle cx="30" cy="46" r="10" fill={color} stroke="#1E293B" strokeWidth="2" />
          <circle cx="14" cy="30" r="10" fill={color} stroke="#1E293B" strokeWidth="2" />
          <circle cx="30" cy="30" r="8" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
        </g>
      )}
      {shape === 'leaf' && (
        <g>
          <path d="M12 46 C12 20, 30 10, 48 12 C50 30, 40 48, 12 46 Z" fill={color} stroke="#1E293B" strokeWidth="2.4" />
          <path d="M12 46 L42 18" stroke="#FEF9C3" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}
      {shape === 'line' && (
        <g>
          <path d="M8 22 Q19 12 30 22 T52 22" stroke={color} strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M8 38 Q19 28 30 38 T52 38" stroke={color} strokeWidth="5" strokeLinecap="round" fill="none" />
        </g>
      )}
      {shape === 'diamond' && (
        <g>
          <polygon points="30,6 54,30 30,54 6,30" fill={color} stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="30" cy="30" r="6" fill="#FFFFFF" fillOpacity="0.85" />
        </g>
      )}
      {shape === 'star' && (
        <polygon
          points="30,6 36,22 54,22 40,33 45,50 30,40 15,50 20,33 6,22 24,22"
          fill={color}
          stroke="#1E293B"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
};
