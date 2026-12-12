import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { BatikCell } from '../types/game';
import { speakText } from '../utils/audio';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 via-orange-50 to-emerald-100 border-2 border-amber-200 p-6 text-center ${className}`}
      >
        <span className="font-display text-lg font-bold text-amber-900">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

export const SpeakButton: React.FC<{
  text: string;
  label?: string;
  className?: string;
}> = ({ text, label = 'Dengarkan', className = '' }) => {
  return (
    <button
      type="button"
      onClick={() => speakText(text, true)}
      className={`inline-flex items-center gap-2 rounded-2xl bg-sky-100 hover:bg-sky-200 active:scale-95 border-2 border-sky-300 px-4 py-2 text-sm font-bold text-sky-900 transition-transform cursor-pointer whitespace-nowrap shrink-0 ${className}`}
    >
      <Volume2 className="w-5 h-5 text-sky-700" />
      <span>{label}</span>
    </button>
  );
};

export const GacoSVG: React.FC<{ size?: number; numberValue?: number | null; spinning?: boolean }> = ({
  size = 64,
  numberValue = null,
  spinning = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 80 80"
    className={spinning ? 'animate-spin' : ''}
    aria-label="Gaco batu pipih"
  >
    <ellipse cx="40" cy="44" rx="31" ry="24" fill="#9A3412" />
    <ellipse cx="40" cy="39" rx="31" ry="23" fill="#EA580C" stroke="#431407" strokeWidth="3" />
    <ellipse cx="34" cy="33" rx="16" ry="9" fill="#FB923C" fillOpacity="0.55" />
    <path d="M22 42 Q40 50 58 40" stroke="#FED7AA" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    {numberValue !== null && (
      <text
        x="40"
        y="46"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="24"
        fontWeight="700"
        fontFamily="Fredoka, sans-serif"
        stroke="#431407"
        strokeWidth="1.2"
      >
        {numberValue}
      </text>
    )}
  </svg>
);

export const BajuBodoSVG: React.FC<{ size?: number }> = ({ size = 180 }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" aria-label="Ilustrasi Pakaian Adat Baju Bodo">
    <rect width="200" height="200" rx="24" fill="#FDF2F8" />
    {/* Decorative background arch */}
    <circle cx="100" cy="100" r="78" fill="#FCE7F3" />
    {/* Sarung sutra Makassar */}
    <path d="M62 114 L138 114 L148 180 L52 180 Z" fill="#9D174D" stroke="#1E293B" strokeWidth="3" />
    <line x1="65" y1="135" x2="135" y2="135" stroke="#FACC15" strokeWidth="3" strokeDasharray="8 6" />
    <line x1="60" y1="155" x2="140" y2="155" stroke="#F472B6" strokeWidth="3" strokeDasharray="8 6" />
    {/* Boxy sheer Baju Bodo top */}
    <path
      d="M42 52 L158 52 L162 106 L142 106 L140 120 L60 120 L58 106 L38 106 Z"
      fill="#EC4899"
      fillOpacity="0.88"
      stroke="#1E293B"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    {/* Gold traditional necklace & bangles */}
    <path d="M74 52 Q100 84 126 52" stroke="#FACC15" strokeWidth="6" strokeLinecap="round" fill="none" />
    <circle cx="100" cy="70" r="6" fill="#FDE047" stroke="#92400E" strokeWidth="2" />
    <circle cx="84" cy="64" r="4" fill="#FDE047" stroke="#92400E" strokeWidth="1.5" />
    <circle cx="116" cy="64" r="4" fill="#FDE047" stroke="#92400E" strokeWidth="1.5" />
    {/* Gold collar trim */}
    <path d="M78 52 L122 52" stroke="#FDE047" strokeWidth="4" />
  </svg>
);

export const HoppingChildSVG: React.FC<{ variant: 'hop' | 'swim'; size?: number }> = ({
  variant,
  size = 130,
}) => {
  if (variant === 'swim') {
    return (
      <svg width={size} height={size * 0.75} viewBox="0 0 160 120" aria-label="Ilustrasi berenang di air">
        <rect width="160" height="120" rx="18" fill="#E0F2FE" />
        <path d="M0 72 Q25 60 50 72 T100 72 T150 72 L160 72 L160 120 L0 120 Z" fill="#38BDF8" />
        <path d="M10 88 Q35 78 60 88 T110 88 T160 88" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.6" />
        <circle cx="56" cy="52" r="14" fill="#DDA275" stroke="#1E293B" strokeWidth="2.5" />
        <path d="M70 58 Q96 52 115 62" stroke="#F97316" strokeWidth="12" strokeLinecap="round" />
        <path d="M44 62 Q28 48 18 58" stroke="#DDA275" strokeWidth="8" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 160 120" aria-label="Ilustrasi melompat satu kaki">
      <rect width="160" height="120" rx="18" fill="#FEF9C3" />
      {/* Hopscotch tiles */}
      <rect x="38" y="88" width="38" height="22" rx="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
      <rect x="82" y="88" width="38" height="22" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
      {/* Child hopping on one leg */}
      <circle cx="80" cy="28" r="14" fill="#F6C8A5" stroke="#1E293B" strokeWidth="2.5" />
      <path d="M68 24 C70 12, 92 12, 93 24" fill="#2D1E18" />
      <rect x="68" y="42" width="24" height="26" rx="7" fill="#22C55E" stroke="#1E293B" strokeWidth="2.5" />
      {/* Arms outstretched for balance */}
      <path d="M68 48 L46 42" stroke="#F6C8A5" strokeWidth="7" strokeLinecap="round" />
      <path d="M92 48 L114 42" stroke="#F6C8A5" strokeWidth="7" strokeLinecap="round" />
      {/* One leg straight down, one leg bent up! */}
      <path d="M75 68 L75 94" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
      <path d="M86 68 L98 76 L88 84" stroke="#334155" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
};

export const BatikShapeSVG: React.FC<{
  shape: BatikCell['shape'] | 'triangle';
  color?: string;
  size?: number;
}> = ({ shape, color = '#E11D48', size = 48 }) => {
  if (!shape) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" aria-label={shape}>
      {shape === 'circle' && (
        <g>
          <circle cx="30" cy="30" r="22" fill={color} stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="30" cy="30" r="10" fill="#FEF3C7" stroke="#1E293B" strokeWidth="1.5" />
        </g>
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
      {shape === 'triangle' && (
        <polygon points="30,8 52,50 8,50" fill={color} stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
      )}
      {shape === 'diamond' && (
        <g>
          <polygon points="30,6 54,30 30,54 6,30" fill={color} stroke="#1E293B" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="30" cy="30" r="6" fill="#FFFFFF" fillOpacity="0.8" />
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
      {shape === 'leaf' && (
        <g>
          <path d="M12 46 C12 20, 30 10, 48 12 C50 30, 40 48, 12 46 Z" fill={color} stroke="#1E293B" strokeWidth="2.4" />
          <path d="M12 46 L42 18" stroke="#FEF9C3" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};

export const KueTradisionalSVG: React.FC<{ count: number }> = ({ count }) => (
  <div className="flex flex-wrap items-center justify-center gap-3">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} width="54" height="54" viewBox="0 0 60 60" aria-label="Kue tradisional">
        {/* Cute Indonesian Kue Lapis / Klepon plate */}
        <ellipse cx="30" cy="48" rx="24" ry="7" fill="#BBF7D0" stroke="#15803D" strokeWidth="2" />
        <rect x="14" y="34" width="32" height="11" rx="4" fill="#F43F5E" stroke="#1E293B" strokeWidth="2" />
        <rect x="14" y="25" width="32" height="10" rx="4" fill="#FDE047" stroke="#1E293B" strokeWidth="2" />
        <rect x="14" y="16" width="32" height="10" rx="4" fill="#22C55E" stroke="#1E293B" strokeWidth="2" />
      </svg>
    ))}
  </div>
);

export const WaterExperimentSVG: React.FC<{
  item: 'leaf' | 'paperboat' | 'pebble';
  state: 'ready' | 'done';
}> = ({ item, state }) => (
  <svg width="240" height="150" viewBox="0 0 240 150" aria-label="Percobaan benda di atas air">
    {/* Glass bowl / basin */}
    <path
      d="M32 54 L208 54 L192 132 C190 138, 50 138, 48 132 Z"
      fill="#E0F2FE"
      stroke="#0284C7"
      strokeWidth="3.5"
    />
    {/* Water */}
    <path
      d="M38 74 Q75 66 120 74 T202 74 L190 128 C186 133, 54 133, 50 128 Z"
      fill="#38BDF8"
      fillOpacity="0.65"
    />
    <path d="M52 88 Q85 82 115 88 T185 88" stroke="#FFFFFF" strokeWidth="2.5" fill="none" opacity="0.7" />

    {item === 'leaf' && (
      <g
        className={state === 'done' ? 'animate-float-water' : ''}
        transform={state === 'done' ? 'translate(86, 46)' : 'translate(86, 20)'}
      >
        <path
          d="M8 28 C18 8, 54 6, 68 20 C54 34, 22 36, 8 28 Z"
          fill="#22C55E"
          stroke="#14532D"
          strokeWidth="2.5"
        />
        <path d="M8 28 Q36 22 64 20" stroke="#DCFCE7" strokeWidth="2" fill="none" />
      </g>
    )}

    {item === 'paperboat' && (
      <g
        className={state === 'done' ? 'animate-float-water' : ''}
        transform={state === 'done' ? 'translate(82, 42)' : 'translate(82, 16)'}
      >
        <polygon points="10,28 66,28 56,42 20,42" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="26,28 38,6 50,28" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
    )}

    {item === 'pebble' && (
      <g
        style={{ transition: 'transform 0.6s ease-in' }}
        transform={state === 'done' ? 'translate(96, 102)' : 'translate(96, 22)'}
      >
        <ellipse cx="24" cy="18" rx="20" ry="13" fill="#64748B" stroke="#1E293B" strokeWidth="2.5" />
        <ellipse cx="19" cy="14" rx="7" ry="3.5" fill="#94A3B8" />
      </g>
    )}
  </svg>
);

export const LeafWaterExperimentSVG: React.FC<{ state: 'ready' | 'floating' }> = ({ state }) => (
  <WaterExperimentSVG item="leaf" state={state === 'floating' ? 'done' : 'ready'} />
);

export const EngklekShapesDiagramSVG: React.FC = () => (
  <svg width="260" height="145" viewBox="0 0 260 145" aria-label="Variasi bentuk petak engklek">
    {/* Bentuk Pesawat */}
    <g transform="translate(18, 12)">
      <rect x="26" y="88" width="24" height="22" rx="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
      <rect x="26" y="64" width="24" height="22" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
      <rect x="2" y="40" width="22" height="22" rx="4" fill="#FBCFE8" stroke="#DB2777" strokeWidth="2" />
      <rect x="26" y="40" width="24" height="22" rx="4" fill="#BBF7D0" stroke="#16A34A" strokeWidth="2" />
      <rect x="52" y="40" width="22" height="22" rx="4" fill="#FBCFE8" stroke="#DB2777" strokeWidth="2" />
      <path d="M22 38 A16 16 0 0 1 54 38 Z" fill="#FED7AA" stroke="#EA580C" strokeWidth="2" />
      <text x="38" y="126" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">Pesawat</text>
    </g>

    {/* Bentuk Gunung / Tangga */}
    <g transform="translate(115, 12)">
      <rect x="16" y="88" width="24" height="22" rx="4" fill="#BBF7D0" stroke="#16A34A" strokeWidth="2" />
      <rect x="4" y="64" width="23" height="22" rx="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
      <rect x="29" y="64" width="23" height="22" rx="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
      <rect x="16" y="40" width="24" height="22" rx="4" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
      <path d="M12 38 A16 16 0 0 1 44 38 Z" fill="#E9D5FF" stroke="#9333EA" strokeWidth="2" />
      <text x="28" y="126" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">Gunung</text>
    </g>

    {/* Bentuk Balon */}
    <g transform="translate(192, 12)">
      <rect x="14" y="88" width="22" height="22" rx="4" fill="#FED7AA" stroke="#EA580C" strokeWidth="2" />
      <rect x="14" y="64" width="22" height="22" rx="4" fill="#FBCFE8" stroke="#DB2777" strokeWidth="2" />
      <circle cx="25" cy="36" r="24" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
      <line x1="25" y1="12" x2="25" y2="60" stroke="#0284C7" strokeWidth="1.5" />
      <line x1="1" y1="36" x2="49" y2="36" stroke="#0284C7" strokeWidth="1.5" />
      <text x="25" y="126" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">Balon</text>
    </g>
  </svg>
);
