import React from 'react';

export type PoliteSceneId =
  | 'salam_pagi'
  | 'salam_teman'
  | 'salam_sore'
  | 'salam_pulang'
  | 'salam_kabar'
  | 'tolong_rak'
  | 'tolong_botol'
  | 'tolong_sepatu'
  | 'tolong_pensil'
  | 'tolong_pintu'
  | 'terima_pensil'
  | 'terima_tas'
  | 'terima_kue'
  | 'terima_bola'
  | 'terima_payung'
  | 'terima_celemek'
  | 'maaf_balok'
  | 'maaf_air'
  | 'maaf_kaki'
  | 'maaf_buku'
  | 'maaf_krayon'
  | 'permisi_guru'
  | 'permisi_nenek'
  | 'permisi_teman'
  | 'permisi_pakguru'
  | 'permisi_ibu'
  | 'izin_penghapus'
  | 'izin_bola'
  | 'izin_buku'
  | 'izin_krayon'
  | 'izin_mobil';

interface PoliteSceneSVGProps {
  scene: PoliteSceneId;
  resolved?: boolean;
  width?: number;
  height?: number;
  className?: string;
}

const CartoonKid: React.FC<{
  x: number;
  y: number;
  shirt: string;
  hair: string;
  skin?: string;
  mood?: 'happy' | 'oops' | 'wave' | 'bow';
  scale?: number;
  isAdult?: boolean;
}> = ({
  x,
  y,
  shirt,
  hair,
  skin = '#F3C69F',
  mood = 'happy',
  scale = 1,
  isAdult = false,
}) => {
  const s = isAdult ? scale * 1.18 : scale;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      {/* Legs */}
      <rect x="-10" y="28" width="7" height="18" rx="3.5" fill="#1E293B" />
      <rect x="3" y="28" width="7" height="18" rx="3.5" fill="#1E293B" />
      {/* Shoes */}
      <ellipse cx="-7" cy="47" rx="6" ry="3.5" fill="#475569" />
      <ellipse cx="7" cy="47" rx="6" ry="3.5" fill="#475569" />

      {/* Torso */}
      <rect
        x="-15"
        y="4"
        width="30"
        height="27"
        rx="10"
        fill={shirt}
        stroke="#1E293B"
        strokeWidth="2.2"
      />
      {/* Left Arm */}
      {mood === 'bow' ? (
        <path
          d="M-14 10 L-4 24"
          stroke={skin}
          strokeWidth="6"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M-14 10 L-22 23"
          stroke={skin}
          strokeWidth="6"
          strokeLinecap="round"
        />
      )}
      {/* Right Arm */}
      {mood === 'wave' ? (
        <path
          d="M14 10 L25 -5"
          stroke={skin}
          strokeWidth="6"
          strokeLinecap="round"
        />
      ) : mood === 'bow' ? (
        <path
          d="M14 10 L5 24"
          stroke={skin}
          strokeWidth="6"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M14 10 L22 23"
          stroke={skin}
          strokeWidth="6"
          strokeLinecap="round"
        />
      )}

      {/* Head */}
      <g transform={mood === 'bow' ? 'translate(3, 2) rotate(10)' : ''}>
        <circle cx="0" cy="-12" r="16" fill={skin} stroke="#1E293B" strokeWidth="2.2" />
        {/* Hair */}
        <path
          d="M-16 -14 C-16 -29, 16 -29, 16 -14 C10 -20, -10 -20, -16 -14 Z"
          fill={hair}
          stroke="#1E293B"
          strokeWidth="1.8"
        />
        {/* Cheeks */}
        <circle cx="-8" cy="-8" r="2.8" fill="#FB7185" opacity="0.5" />
        <circle cx="8" cy="-8" r="2.8" fill="#FB7185" opacity="0.5" />
        {/* Eyes */}
        <circle cx="-5.5" cy="-13" r="2.1" fill="#1E293B" />
        <circle cx="5.5" cy="-13" r="2.1" fill="#1E293B" />
        {/* Mouth */}
        {mood === 'oops' ? (
          <circle cx="0" cy="-5" r="3" fill="#EF4444" stroke="#1E293B" strokeWidth="1.4" />
        ) : (
          <path
            d="M-5 -6 Q0 -1, 5 -6"
            fill="none"
            stroke="#1E293B"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        )}
      </g>
    </g>
  );
};

export const PoliteSceneSVG: React.FC<PoliteSceneSVGProps> = ({
  scene,
  resolved = false,
  width = 280,
  height = 165,
  className = '',
}) => {
  /* ---------------- SALAM SCENES ---------------- */
  if (scene.startsWith('salam_')) {
    const isSore = scene === 'salam_sore' || scene === 'salam_pulang';
    const isTeacher = scene === 'salam_pagi' || scene === 'salam_pulang';
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 280 165"
        className={className}
        aria-label="Ilustrasi mengucapkan salam"
      >
        <rect
          x="4"
          y="4"
          width="272"
          height="157"
          rx="20"
          fill={isSore ? '#FEF3C7' : '#E0F2FE'}
          stroke="#F59E0B"
          strokeWidth="3"
        />
        {/* Sun */}
        <circle cx="235" cy="34" r="18" fill={isSore ? '#FB923C' : '#FACC15'} />
        {/* Grass */}
        <rect x="4" y="124" width="272" height="37" rx="16" fill="#86EFAC" />
        {/* School arch / tree */}
        <rect x="20" y="55" width="46" height="72" rx="8" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
        <path d="M16 58 L43 32 L70 58 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.2" />
        <rect x="36" y="92" width="14" height="35" rx="3" fill="#92400E" />

        {/* Adult / Friend waving */}
        <CartoonKid
          x={110}
          y={76}
          shirt={isTeacher ? '#EC4899' : '#3B82F6'}
          hair="#1E293B"
          mood="wave"
          isAdult={isTeacher}
        />
        <CartoonKid
          x={185}
          y={84}
          shirt="#22C55E"
          hair="#451A03"
          skin="#E2A97E"
          mood={resolved ? 'wave' : 'happy'}
        />

        {/* Speech wave cue */}
        <rect x="122" y="20" width="76" height="28" rx="14" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
        <text x="160" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0369A1">
          {resolved ? 'Santun!' : 'Halo! 👋'}
        </text>
      </svg>
    );
  }

  /* ---------------- TOLONG SCENES ---------------- */
  if (scene.startsWith('tolong_')) {
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 280 165"
        className={className}
        aria-label="Ilustrasi meminta tolong"
      >
        <rect
          x="4"
          y="4"
          width="272"
          height="157"
          rx="20"
          fill="#F0F9FF"
          stroke="#0284C7"
          strokeWidth="3"
        />
        <rect x="4" y="128" width="272" height="33" rx="16" fill="#FDE68A" />

        {scene === 'tolong_rak' && (
          <>
            {/* High bookshelf */}
            <rect x="180" y="24" width="64" height="106" rx="6" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
            <line x1="184" y1="58" x2="240" y2="58" stroke="#78350F" strokeWidth="3" />
            <line x1="184" y1="94" x2="240" y2="94" stroke="#78350F" strokeWidth="3" />
            <rect x="192" y="32" width="16" height="24" rx="2" fill="#EF4444" />
            <rect x="212" y="34" width="16" height="22" rx="2" fill="#3B82F6" />
          </>
        )}

        {scene === 'tolong_botol' && (
          <g transform="translate(152, 74)">
            <rect x="0" y="10" width="24" height="40" rx="7" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
            <rect x="4" y="0" width="16" height="11" rx="3" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <path d="M-4 -4 L2 -10 M28 -4 L22 -10" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {scene === 'tolong_sepatu' && (
          <g transform="translate(150, 102)">
            <ellipse cx="16" cy="18" rx="18" ry="9" fill="#EF4444" stroke="#1E293B" strokeWidth="2.2" />
            <path d="M12 10 Q2 2, -2 12 M20 10 Q30 2, 34 12" stroke="#FFFFFF" strokeWidth="2.5" fill="none" />
          </g>
        )}

        {scene === 'tolong_pensil' && (
          <g transform="translate(145, 114)">
            <rect x="0" y="0" width="28" height="6" rx="2" transform="rotate(-15)" fill="#FACC15" stroke="#854D0E" strokeWidth="1.5" />
            <rect x="20" y="8" width="28" height="6" rx="2" transform="rotate(18)" fill="#22C55E" stroke="#14532D" strokeWidth="1.5" />
            <rect x="42" y="-2" width="28" height="6" rx="2" transform="rotate(-8)" fill="#EC4899" stroke="#831843" strokeWidth="1.5" />
          </g>
        )}

        {scene === 'tolong_pintu' && (
          <>
            <rect x="195" y="28" width="54" height="102" rx="4" fill="#B45309" stroke="#451A03" strokeWidth="2.5" />
            <circle cx="204" cy="82" r="4" fill="#FACC15" />
            {/* Box held by kid */}
            <rect x="115" y="76" width="32" height="24" rx="4" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          </>
        )}

        <CartoonKid
          x={96}
          y={84}
          shirt="#0EA5E9"
          hair="#1E293B"
          mood={resolved ? 'happy' : 'oops'}
        />

        {resolved && (
          <CartoonKid
            x={168}
            y={76}
            shirt="#10B981"
            hair="#7C2D12"
            mood="wave"
            isAdult
          />
        )}
      </svg>
    );
  }

  /* ---------------- TERIMA KASIH SCENES ---------------- */
  if (scene.startsWith('terima_')) {
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 280 165"
        className={className}
        aria-label="Ilustrasi mengucapkan terima kasih"
      >
        <rect
          x="4"
          y="4"
          width="272"
          height="157"
          rx="20"
          fill="#FDF2F8"
          stroke="#EC4899"
          strokeWidth="3"
        />
        <rect x="4" y="126" width="272" height="35" rx="16" fill="#BBF7D0" />

        <CartoonKid x={88} y={84} shirt="#F43F5E" hair="#1E293B" mood="happy" />
        <CartoonKid x={190} y={80} shirt="#3B82F6" hair="#451A03" mood="wave" isAdult={scene === 'terima_celemek' || scene === 'terima_tas'} />

        {/* Gift / item between them */}
        {scene === 'terima_pensil' && (
          <g transform="translate(132, 68) rotate(-25)">
            <rect x="0" y="0" width="10" height="32" rx="2" fill="#FACC15" stroke="#854D0E" strokeWidth="2" />
            <polygon points="0,0 10,0 5,-8" fill="#FDBA74" stroke="#854D0E" strokeWidth="1.5" />
          </g>
        )}
        {scene === 'terima_tas' && (
          <g transform="translate(126, 72)">
            <rect x="0" y="6" width="26" height="24" rx="6" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.2" />
            <path d="M6 6 C6 -2, 20 -2, 20 6" fill="none" stroke="#0369A1" strokeWidth="3" />
          </g>
        )}
        {scene === 'terima_kue' && (
          <g transform="translate(124, 72)">
            <ellipse cx="16" cy="24" rx="16" ry="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
            <circle cx="16" cy="14" r="10" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
          </g>
        )}
        {scene === 'terima_bola' && (
          <circle cx="140" cy="88" r="14" fill="#EF4444" stroke="#1E293B" strokeWidth="2.2" />
        )}
        {scene === 'terima_payung' && (
          <g transform="translate(122, 42)">
            <path d="M0 24 C0 4, 36 4, 36 24 Z" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="2" />
            <line x1="18" y1="24" x2="18" y2="48" stroke="#4C1D95" strokeWidth="3" />
          </g>
        )}
        {scene === 'terima_celemek' && (
          <g transform="translate(126, 68)">
            <rect x="2" y="6" width="22" height="26" rx="5" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
            <path d="M7 6 C7 0, 19 0, 19 6" fill="none" stroke="#92400E" strokeWidth="2.5" />
          </g>
        )}

        {/* Heart */}
        <path
          d="M140 38 C134 28, 120 30, 122 42 C124 52, 140 60, 140 60 C140 60, 156 52, 158 42 C160 30, 146 28, 140 38 Z"
          fill="#F43F5E"
        />
      </svg>
    );
  }

  /* ---------------- MAAF SCENES ---------------- */
  if (scene.startsWith('maaf_')) {
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 280 165"
        className={className}
        aria-label="Ilustrasi mengucapkan maaf"
      >
        <rect
          x="4"
          y="4"
          width="272"
          height="157"
          rx="20"
          fill="#F5F3FF"
          stroke="#7C3AED"
          strokeWidth="3"
        />
        <rect x="4" y="126" width="272" height="35" rx="16" fill="#E9D5FF" />

        <CartoonKid
          x={86}
          y={84}
          shirt="#8B5CF6"
          hair="#1E293B"
          mood={resolved ? 'happy' : 'oops'}
        />
        <CartoonKid
          x={198}
          y={84}
          shirt="#F59E0B"
          hair="#451A03"
          mood={resolved ? 'wave' : 'oops'}
        />

        {/* Mishap prop in center */}
        {scene === 'maaf_balok' && (
          <g transform="translate(126, 98)">
            <rect x="0" y="12" width="18" height="14" rx="2" fill="#EF4444" stroke="#1E293B" strokeWidth="1.8" />
            <rect x="16" y="4" width="18" height="14" rx="2" transform="rotate(28 24 10)" fill="#3B82F6" stroke="#1E293B" strokeWidth="1.8" />
            <rect x="-10" y="2" width="16" height="12" rx="2" transform="rotate(-22)" fill="#22C55E" stroke="#1E293B" strokeWidth="1.8" />
          </g>
        )}
        {scene === 'maaf_air' && (
          <g transform="translate(122, 102)">
            <ellipse cx="20" cy="20" rx="24" ry="7" fill="#38BDF8" opacity="0.7" />
            <rect x="4" y="2" width="16" height="20" rx="3" transform="rotate(72 12 12)" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          </g>
        )}
        {scene === 'maaf_kaki' && (
          <g transform="translate(132, 96)">
            <circle cx="10" cy="14" r="14" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
            <text x="10" y="19" textAnchor="middle" fontSize="14" fontWeight="800" fill="#B45309">
              !
            </text>
          </g>
        )}
        {scene === 'maaf_buku' && (
          <g transform="translate(124, 106)">
            <rect x="0" y="0" width="28" height="16" rx="2" transform="rotate(-12)" fill="#10B981" stroke="#065F46" strokeWidth="2" />
            <line x1="12" y1="0" x2="12" y2="16" stroke="#FFFFFF" strokeWidth="2" />
          </g>
        )}
        {scene === 'maaf_krayon' && (
          <g transform="translate(122, 108)">
            <rect x="0" y="4" width="16" height="7" rx="2" transform="rotate(-14)" fill="#F43F5E" stroke="#881337" strokeWidth="1.5" />
            <rect x="20" y="2" width="16" height="7" rx="2" transform="rotate(18)" fill="#F43F5E" stroke="#881337" strokeWidth="1.5" />
          </g>
        )}

        {resolved && (
          <path
            d="M142 36 C136 26, 122 28, 124 40 C126 50, 142 58, 142 58 C142 58, 158 50, 160 40 C162 28, 148 26, 142 36 Z"
            fill="#F43F5E"
          />
        )}
      </svg>
    );
  }

  /* ---------------- PERMISI SCENES ---------------- */
  if (scene.startsWith('permisi_')) {
    const isElder = scene === 'permisi_nenek' || scene === 'permisi_guru' || scene === 'permisi_pakguru' || scene === 'permisi_ibu';
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 280 165"
        className={className}
        aria-label="Ilustrasi mengucapkan permisi"
      >
        <rect
          x="4"
          y="4"
          width="272"
          height="157"
          rx="20"
          fill="#ECFDF5"
          stroke="#16A34A"
          strokeWidth="3"
        />
        <rect x="4" y="124" width="272" height="37" rx="16" fill="#BBF7D0" />

        {/* Person being passed */}
        <CartoonKid
          x={186}
          y={76}
          shirt={isElder ? '#F59E0B' : '#3B82F6'}
          hair={scene === 'permisi_nenek' ? '#CBD5E1' : '#1E293B'}
          mood="happy"
          isAdult={isElder}
        />

        {/* Polite child walking past with gentle bow */}
        <g transform={resolved ? 'translate(32, 0)' : 'translate(0, 0)'}>
          <CartoonKid
            x={94}
            y={84}
            shirt="#10B981"
            hair="#451A03"
            mood="bow"
          />
        </g>

        {/* Walking path arrow */}
        <path
          d="M52 140 L215 140"
          stroke="#15803D"
          strokeWidth="4"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
        <polygon points="212,133 226,140 212,147" fill="#15803D" />
      </svg>
    );
  }

  /* ---------------- MEMINTA IZIN SCENES ---------------- */
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 280 165"
      className={className}
      aria-label="Ilustrasi meminta izin meminjam barang"
    >
      <rect
        x="4"
        y="4"
        width="272"
        height="157"
        rx="20"
        fill="#FFFBEB"
        stroke="#EA580C"
        strokeWidth="3"
      />
      <rect x="4" y="126" width="272" height="35" rx="16" fill="#FDE68A" />

      {/* Table */}
      <rect x="106" y="102" width="68" height="10" rx="4" fill="#B45309" stroke="#78350F" strokeWidth="2" />
      <rect x="114" y="112" width="8" height="20" fill="#78350F" />
      <rect x="158" y="112" width="8" height="20" fill="#78350F" />

      {/* Borrower & Owner */}
      <CartoonKid x={72} y={84} shirt="#0EA5E9" hair="#1E293B" mood={resolved ? 'wave' : 'happy'} />
      <CartoonKid x={210} y={84} shirt="#EC4899" hair="#451A03" mood={resolved ? 'wave' : 'happy'} />

      {/* Borrowed Item on table or handed over */}
      <g transform={resolved ? 'translate(-22, -16)' : 'translate(0, 0)'}>
        {scene === 'izin_penghapus' && (
          <rect x="128" y="88" width="24" height="14" rx="4" fill="#F472B6" stroke="#831843" strokeWidth="2" />
        )}
        {scene === 'izin_bola' && (
          <circle cx="140" cy="88" r="14" fill="#EF4444" stroke="#1E293B" strokeWidth="2" />
        )}
        {scene === 'izin_buku' && (
          <rect x="124" y="84" width="32" height="18" rx="3" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2" />
        )}
        {scene === 'izin_krayon' && (
          <g transform="translate(124, 82)">
            <rect x="0" y="0" width="7" height="20" rx="2" fill="#EF4444" />
            <rect x="10" y="0" width="7" height="20" rx="2" fill="#FACC15" />
            <rect x="20" y="0" width="7" height="20" rx="2" fill="#22C55E" />
          </g>
        )}
        {scene === 'izin_mobil' && (
          <g transform="translate(122, 82)">
            <rect x="2" y="6" width="32" height="12" rx="4" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
            <circle cx="10" cy="19" r="4" fill="#1E293B" />
            <circle cx="26" cy="19" r="4" fill="#1E293B" />
          </g>
        )}
      </g>
    </svg>
  );
};
