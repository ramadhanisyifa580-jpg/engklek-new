import React, { useEffect, useRef, useState } from 'react';
import {
  HelpCircle,
  Home,
  Star,
  Volume2,
  Flag,
  Apple,
  ShoppingBasket,
  Utensils,
  Layers,
  Home as HomeIcon,
  Shirt,
  Music,
  Footprints,
  Shapes,
  Calculator,
  Droplets,
  Puzzle,
  Palette,
  Trophy,
  X,
  ArrowRight,
  Smile,
  HandHelping,
  HeartHandshake,
  MessageCircleHeart,
  Gift,
  ClipboardCheck,
  Box,
  LayoutGrid,
} from 'lucide-react';
import { CHALLENGE_TILES, TOTAL_TILES } from '../data/challenges';
import { BatikCell, Player, SoundSettings } from '../types/game';
import {
  playClickSound,
  playFinishFanfare,
  playHopSound,
  playThrowGacoSound,
  speakText,
} from '../utils/audio';
import { buildQuizAttemptResult } from '../utils/quizResultsStorage';
import { AvatarSVG } from './AvatarSVG';
import { GacoSVG, SpeakButton } from './Illustrations';
import { ChallengeModal, QuizWinDetails } from './challenges/ChallengeModal';
import { EngklekBoard3DCanvas } from './three/EngklekBoard3DCanvas';

interface EngklekBoardPageProps {
  players: Player[];
  currentPlayerIndex: number;
  soundSettings: SoundSettings;
  onUpdatePlayers: (players: Player[], nextPlayerIndex: number) => void;
  onRecordQuizResult: (updatedPlayer: Player) => void;
  onOpenSoundSettings: () => void;
  onOpenQuizResults: () => void;
  onReturnHome: () => void;
  onFinishGame: () => void;
}

const TILE_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Apple,
  ShoppingBasket,
  Basket: ShoppingBasket,
  Utensils,
  Layers,
  Home: HomeIcon,
  Shirt,
  Music,
  Footprints,
  Shapes,
  Calculator,
  Droplets,
  Puzzle,
  Palette,
  Trophy,
  Smile,
  HandHelping,
  HeartHandshake,
  MessageCircleHeart,
  Gift,
};

// Classic traditional Engklek courtyard structure from top (FINISH / 21) down to bottom (1 / MULAI)
const BOARD_ROWS: { type: 'single' | 'double' | 'gunung'; tiles: number[] }[] = [
  { type: 'gunung', tiles: [21] },
  { type: 'double', tiles: [19, 20] },
  { type: 'single', tiles: [18] },
  { type: 'double', tiles: [16, 17] },
  { type: 'single', tiles: [15] },
  { type: 'single', tiles: [14] },
  { type: 'double', tiles: [12, 13] },
  { type: 'single', tiles: [11] },
  { type: 'double', tiles: [9, 10] },
  { type: 'single', tiles: [8] },
  { type: 'double', tiles: [6, 7] },
  { type: 'single', tiles: [5] },
  { type: 'double', tiles: [3, 4] },
  { type: 'single', tiles: [2] },
  { type: 'single', tiles: [1] },
];

export const EngklekBoardPage: React.FC<EngklekBoardPageProps> = ({
  players,
  currentPlayerIndex,
  soundSettings,
  onUpdatePlayers,
  onRecordQuizResult,
  onOpenSoundSettings,
  onOpenQuizResults,
  onReturnHome,
  onFinishGame,
}) => {
  const currentPlayer = players[currentPlayerIndex] || players[0];

  const [isThrowing, setIsThrowing] = useState(false);
  const [gacoValue, setGacoValue] = useState<number | null>(null);
  const [isHopping, setIsHopping] = useState(false);
  const [activeChallengeTile, setActiveChallengeTile] = useState<number | null>(null);
  const [isPracticeChallenge, setIsPracticeChallenge] = useState(false);
  const [challengeVariantIndex, setChallengeVariantIndex] = useState<number>(0);
  const [turnBannerName, setTurnBannerName] = useState<string | null>(null);
  const [finishCelebrationPlayer, setFinishCelebrationPlayer] = useState<Player | null>(null);
  const [showQuickGuide, setShowQuickGuide] = useState(false);
  const [boardViewMode, setBoardViewMode] = useState<'3d' | '2d'>('3d');

  const tileRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const variantCounterByTile = useRef<Record<number, number>>({});

  // Scroll smoothly to active player's tile when turn or position changes
  useEffect(() => {
    const pos = currentPlayer?.position ?? 0;
    const el = tileRefs.current[pos];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [currentPlayer?.position, currentPlayerIndex]);

  const handleThrowGaco = () => {
    if (isThrowing || isHopping || activeChallengeTile !== null || finishCelebrationPlayer) return;

    playThrowGacoSound(soundSettings);
    setIsThrowing(true);
    setGacoValue(null);

    const rolled = Math.floor(Math.random() * 3) + 1; // 1, 2, or 3

    setTimeout(() => {
      setGacoValue(rolled);
      setIsThrowing(false);
      setIsHopping(true);

      const startPos = currentPlayer.position;
      const targetPos = Math.min(TOTAL_TILES, startPos + rolled);
      const totalSteps = Math.max(1, targetPos - startPos);

      let stepCount = 0;
      const hopInterval = setInterval(() => {
        stepCount += 1;
        const nextPos = Math.min(TOTAL_TILES, startPos + stepCount);
        playHopSound(soundSettings);

        const updatedPlayers = players.map((p, idx) =>
          idx === currentPlayerIndex ? { ...p, position: nextPos } : p
        );
        onUpdatePlayers(updatedPlayers, currentPlayerIndex);

        if (stepCount >= totalSteps || nextPos >= targetPos) {
          clearInterval(hopInterval);
          setTimeout(() => {
            setIsHopping(false);
            const prevCount = variantCounterByTile.current[targetPos];
            const nextVariant =
              prevCount === undefined ? Math.floor(Math.random() * 12) : prevCount + 1;
            variantCounterByTile.current[targetPos] = nextVariant;
            setChallengeVariantIndex(nextVariant);
            setIsPracticeChallenge(false);
            setActiveChallengeTile(targetPos);
          }, 420);
        }
      }, 420);
    }, 650);
  };

  const handleOpenPolitePractice = (tileNum: number) => {
    if (isThrowing || isHopping || activeChallengeTile !== null || finishCelebrationPlayer) return;
    playClickSound(soundSettings);
    const prevCount = variantCounterByTile.current[tileNum];
    const nextVariant = prevCount === undefined ? 0 : prevCount + 1;
    variantCounterByTile.current[tileNum] = nextVariant;
    setChallengeVariantIndex(nextVariant);
    setIsPracticeChallenge(true);
    setActiveChallengeTile(tileNum);
  };

  const advanceTurn = (updatedPlayers: Player[]) => {
    const allFinished = updatedPlayers.every((p) => p.finished);
    if (allFinished) {
      onUpdatePlayers(updatedPlayers, currentPlayerIndex);
      onFinishGame();
      return;
    }

    // Find next unfinished player
    let nextIdx = (currentPlayerIndex + 1) % updatedPlayers.length;
    let safety = 0;
    while (updatedPlayers[nextIdx].finished && safety < updatedPlayers.length) {
      nextIdx = (nextIdx + 1) % updatedPlayers.length;
      safety += 1;
    }

    onUpdatePlayers(updatedPlayers, nextIdx);
    setGacoValue(null);

    if (updatedPlayers.length > 1) {
      const nextPlayer = updatedPlayers[nextIdx];
      setTurnBannerName(nextPlayer.name);
      speakText(`Sekarang giliran ${nextPlayer.name}!`, soundSettings.voiceEnabled);
      setTimeout(() => {
        setTurnBannerName(null);
      }, 2400);
    }
  };

  const handleChallengeSuccess = (
    tileNum: number,
    batikCreation?: BatikCell[],
    details?: QuizWinDetails
  ) => {
    const updatedPlayers = players.map((p, idx) => {
      if (idx !== currentPlayerIndex) return p;
      const alreadyDone = p.completedChallenges.includes(tileNum);
      const reachedFinish = !isPracticeChallenge && tileNum >= TOTAL_TILES;
      const earnedStar = isPracticeChallenge && alreadyDone ? 0 : 1;

      const newAttempt = buildQuizAttemptResult(
        tileNum,
        details?.attemptsBeforeWin ?? 0,
        earnedStar,
        details?.note ?? 'Tantangan diselesaikan dengan baik!'
      );

      const prevResults = p.quizResults ?? [];
      const existingResultIdx = prevResults.findIndex((r) => r.tileNumber === tileNum);
      const nextResults =
        existingResultIdx >= 0
          ? prevResults.map((r, rIdx) =>
              rIdx === existingResultIdx
                ? {
                    ...newAttempt,
                    starsEarned: Math.max(r.starsEarned, earnedStar),
                  }
                : r
            )
          : [...prevResults, newAttempt];

      return {
        ...p,
        stars: p.stars + earnedStar,
        completedChallenges: alreadyDone
          ? p.completedChallenges
          : [...p.completedChallenges, tileNum],
        finished: p.finished || reachedFinish,
        batikCreation: batikCreation ?? p.batikCreation,
        quizResults: nextResults,
      };
    });

    const wasPractice = isPracticeChallenge;
    setActiveChallengeTile(null);
    setIsPracticeChallenge(false);
    const updatedActivePlayer = updatedPlayers[currentPlayerIndex];
    onRecordQuizResult(updatedActivePlayer);

    if (!wasPractice && tileNum >= TOTAL_TILES) {
      playFinishFanfare(soundSettings);
      onUpdatePlayers(updatedPlayers, currentPlayerIndex);
      setFinishCelebrationPlayer(updatedActivePlayer);
    } else if (wasPractice) {
      onUpdatePlayers(updatedPlayers, currentPlayerIndex);
    } else {
      advanceTurn(updatedPlayers);
    }
  };

  const renderTile = (tileNum: number, isGunung = false) => {
    const meta = CHALLENGE_TILES.find((t) => t.tileNumber === tileNum)!;
    const Icon = TILE_ICON_MAP[meta.iconName] || Star;
    const playersHere = players.filter((p) => p.position === tileNum);
    const isCurrentHere = currentPlayer.position === tileNum;

    return (
      <div
        key={tileNum}
        ref={(el) => {
          tileRefs.current[tileNum] = el;
        }}
        className={`relative flex flex-col justify-between p-2.5 sm:p-3 border-3 shadow-sm transition-transform ${
          isGunung
            ? 'rounded-t-[60px] rounded-b-2xl min-h-[104px] w-full max-w-[230px]'
            : 'rounded-2xl min-h-[92px] sm:min-h-[102px] w-full'
        } ${isCurrentHere ? 'ring-4 ring-amber-400 scale-[1.02]' : ''}`}
        style={{
          backgroundColor: meta.colorBg,
          borderColor: meta.colorBorder,
        }}
      >
        <div className="flex items-center justify-between gap-1">
          <span
            className="w-8 h-8 rounded-xl flex items-center justify-center font-display text-lg font-bold text-white shadow-xs"
            style={{ backgroundColor: meta.colorBorder }}
          >
            {tileNum}
          </span>
          <Icon className="w-5 h-5 shrink-0 opacity-85" />
        </div>

        <div className="mt-1">
          <div
            className="font-display text-xs sm:text-sm font-bold leading-tight truncate"
            style={{ color: meta.colorText }}
          >
            {meta.shortLabel}
          </div>
          {tileNum >= 16 && (
            <div className="text-[10px] font-bold text-slate-600 leading-tight">
              Berbahasa Santun
            </div>
          )}
        </div>

        {/* Player Tokens on this tile */}
        {playersHere.length > 0 && (
          <div className="mt-1 flex flex-wrap items-center justify-center gap-1 bg-white/75 rounded-xl p-1">
            {playersHere.map((p) => {
              const isTurn = p.id === currentPlayer.id;
              return (
                <div
                  key={p.id}
                  className={`flex flex-col items-center rounded-xl px-1.5 py-0.5 bg-white border-2 ${
                    isTurn && isHopping ? 'animate-hop' : ''
                  }`}
                  style={{ borderColor: p.markerColor || '#F59E0B' }}
                  title={p.name}
                >
                  <AvatarSVG config={p.character} size={38} mood={isTurn ? 'cheering' : 'happy'} />
                  <span className="text-[10px] font-bold text-slate-800 max-w-[54px] truncate leading-none">
                    {p.name}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const playersAtStart = players.filter((p) => p.position === 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-emerald-50 to-amber-50 flex flex-col">
      {/* Compact Top Control Bar */}
      <header className="sticky top-0 z-30 bg-white border-b-2 border-amber-200 px-3 sm:px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playClickSound(soundSettings);
                onReturnHome();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 px-3 py-2 text-sm font-bold text-slate-800 cursor-pointer whitespace-nowrap"
            >
              <Home className="w-4 h-4" />
              <span>Kembali ke Menu</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playClickSound(soundSettings);
                setShowQuickGuide(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 border border-sky-300 px-3 py-2 text-sm font-bold text-sky-900 cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Petunjuk</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playClickSound(soundSettings);
                setBoardViewMode((m) => (m === '3d' ? '2d' : '3d'));
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-bold cursor-pointer whitespace-nowrap transition-colors ${
                boardViewMode === '3d'
                  ? 'bg-violet-100 hover:bg-violet-200 border-violet-300 text-violet-950'
                  : 'bg-amber-100 hover:bg-amber-200 border-amber-300 text-amber-950'
              }`}
            >
              {boardViewMode === '3d' ? (
                <>
                  <LayoutGrid className="w-4 h-4" />
                  <span>Papan 2D</span>
                </>
              ) : (
                <>
                  <Box className="w-4 h-4" />
                  <span>Visual 3D</span>
                </>
              )}
            </button>
          </div>

          <h1 className="font-display text-lg sm:text-2xl font-bold text-slate-900 hidden md:block">
            Papan Petualangan Engklek
          </h1>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playClickSound(soundSettings);
                onOpenQuizResults();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 px-3 py-2 text-sm font-bold text-emerald-900 cursor-pointer whitespace-nowrap"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Hasil Kuis</span>
            </button>

            <SpeakButton
              text={`Sekarang giliran ${currentPlayer.name}, di petak nomor ${currentPlayer.position}. Tekan tombol Lempar Gaco untuk melangkah!`}
              label="Suara"
            />
            <button
              type="button"
              onClick={() => {
                playClickSound(soundSettings);
                onOpenSoundSettings();
              }}
              className="w-10 h-10 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 flex items-center justify-center text-amber-900 cursor-pointer"
              aria-label="Pengaturan suara"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Turn Change Floating Notification */}
      {turnBannerName && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40 rounded-3xl bg-amber-400 border-4 border-white shadow-2xl px-7 py-4 flex items-center gap-3 animate-hop">
          <AvatarSVG config={currentPlayer.character} size={52} mood="cheering" />
          <div className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Sekarang giliran {turnBannerName}!
          </div>
        </div>
      )}

      {/* Main 2-Zone Courtyard + HUD Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Top: Active Player Turn Station & Roster */}
        <aside className="lg:col-span-5 lg:sticky lg:top-20 space-y-4 order-1">
          {/* Active Turn & Gaco Card */}
          <div className="rounded-3xl bg-white border-4 border-amber-300 shadow-lg p-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-orange-600">
                  Giliran Bermain
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  {currentPlayer.name}
                </h2>
              </div>

              <div className="flex items-center gap-2 bg-amber-100 border-2 border-amber-300 rounded-2xl px-3.5 py-2">
                <Star className="w-6 h-6 text-amber-500 fill-amber-400" />
                <span className="font-display text-xl font-bold text-amber-950 tabular-nums">
                  {currentPlayer.stars}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-gradient-to-r from-sky-50 to-emerald-50 rounded-2xl p-3.5 border-2 border-sky-200">
              <AvatarSVG config={currentPlayer.character} size={86} mood="happy" />
              <div className="space-y-1">
                <div className="text-sm font-bold text-slate-600">Posisi Saat Ini:</div>
                <div className="font-display text-2xl font-bold text-emerald-700">
                  {currentPlayer.position === 0
                    ? 'Garis MULAI'
                    : `Petak Nomor ${currentPlayer.position}`}
                </div>
                <div className="text-xs font-semibold text-slate-500">
                  {TOTAL_TILES - currentPlayer.position === 0
                    ? 'Sudah di petak terakhir!'
                    : `${TOTAL_TILES - currentPlayer.position} petak lagi menuju Finish`}
                </div>
              </div>
            </div>

            {/* Gaco Throw Interactive Station */}
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-200 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={isThrowing ? 'animate-hop' : ''}>
                  <GacoSVG size={68} numberValue={gacoValue} spinning={isThrowing} />
                </div>
                <div>
                  <div className="font-display text-base font-bold text-orange-950">
                    {isThrowing
                      ? 'Melempar Gaco...'
                      : isHopping
                      ? `Melompat ${gacoValue} petak!`
                      : gacoValue !== null
                      ? `Angka Gaco: ${gacoValue}`
                      : 'Siap Lempar Gaco!'}
                  </div>
                  <div className="text-xs font-semibold text-orange-800">
                    Angka acak 1 sampai 3 langkah
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleThrowGaco}
                disabled={isThrowing || isHopping || activeChallengeTile !== null}
                className={`w-full sm:w-auto px-6 py-4 rounded-2xl font-display text-xl font-bold transition-all whitespace-nowrap ${
                  isThrowing || isHopping
                    ? 'bg-slate-300 text-slate-600 cursor-not-allowed'
                    : 'bg-orange-500 hover:bg-orange-600 text-white shadow-[0_5px_0_#9a3412] active:translate-y-0.5 active:shadow-none cursor-pointer'
                }`}
              >
                LEMPAR GACO
              </button>
            </div>
          </div>

          {/* All Players Progress Panel */}
          <div className="rounded-3xl bg-white border-3 border-emerald-200 shadow-sm p-4 space-y-2.5">
            <h3 className="font-display text-lg font-bold text-slate-800">
              Posisi Semua Pemain ({players.length})
            </h3>
            <div className="space-y-2">
              {players.map((p, idx) => {
                const isTurn = idx === currentPlayerIndex;
                return (
                  <div
                    key={p.id}
                    className={`flex items-center justify-between gap-2 rounded-2xl px-3 py-2 border-2 ${
                      isTurn
                        ? 'bg-amber-50 border-amber-400'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0 border border-slate-700"
                        style={{ backgroundColor: p.markerColor || '#F59E0B' }}
                      />
                      <AvatarSVG config={p.character} size={42} />
                      <div className="min-w-0">
                        <div className="font-display text-base font-bold text-slate-900 truncate">
                          {p.name}
                        </div>
                        <div className="text-xs font-semibold text-slate-600">
                          {p.finished
                            ? 'Sudah FINISH!'
                            : p.position === 0
                            ? 'Di Garis Mulai'
                            : `Petak ${p.position} / ${TOTAL_TILES}`}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 font-display font-bold text-amber-700 tabular-nums shrink-0">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                      <span>{p.stars}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ayo Berbahasa Santun Quick-Access Tiles (Petak 16-21) */}
          <div className="rounded-3xl bg-white border-3 border-pink-200 shadow-sm p-4 space-y-2.5">
            <div>
              <h3 className="font-display text-lg font-bold text-pink-950">
                Ayo Berbahasa Santun!
              </h3>
              <p className="text-xs font-semibold text-slate-600">
                Ketuk petak 16–21 untuk langsung mencoba tantangan berbahasa santun.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {CHALLENGE_TILES.filter((t) => t.tileNumber >= 16).map((t) => {
                const Icon = TILE_ICON_MAP[t.iconName] || Star;
                const done = currentPlayer.completedChallenges.includes(t.tileNumber);
                return (
                  <button
                    key={t.tileNumber}
                    type="button"
                    onClick={() => handleOpenPolitePractice(t.tileNumber)}
                    className="flex items-center gap-2 rounded-2xl border-2 px-2.5 py-2 text-left transition-transform hover:scale-[1.02] cursor-pointer"
                    style={{
                      backgroundColor: t.colorBg,
                      borderColor: t.colorBorder,
                      color: t.colorText,
                    }}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="font-display text-xs font-bold truncate flex-1">
                      {t.tileNumber}. {t.shortLabel}
                    </span>
                    {done && <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right: Digital Engklek Courtyard Board (3D Interactive Scene or 2D Classic Grid) */}
        <section className="lg:col-span-7 order-2">
          {boardViewMode === '3d' ? (
            <EngklekBoard3DCanvas
              players={players}
              currentPlayerIndex={currentPlayerIndex}
              isThrowing={isThrowing}
              isHopping={isHopping}
              gacoValue={gacoValue}
              onSelectPoliteTile={handleOpenPolitePractice}
            />
          ) : (
            <div className="rounded-3xl bg-gradient-to-b from-emerald-100 via-amber-50 to-emerald-100 border-4 border-emerald-300 shadow-xl p-4 sm:p-6">
              {/* FINISH Banner */}
              <div className="mb-4 flex flex-col items-center">
                <div className="inline-flex items-center gap-2 rounded-2xl bg-rose-500 border-3 border-white shadow-md px-6 py-2 text-white font-display text-xl font-bold">
                  <Flag className="w-5 h-5 fill-current" />
                  <span>FINISH</span>
                </div>
              </div>

              {/* 21 Engklek Tiles arranged in authentic single + wing pattern */}
              <div className="max-w-md mx-auto space-y-2.5">
                {BOARD_ROWS.map((row, rIdx) => {
                  if (row.type === 'gunung') {
                    return (
                      <div key={rIdx} className="flex justify-center">
                        {renderTile(row.tiles[0], true)}
                      </div>
                    );
                  }
                  if (row.type === 'single') {
                    return (
                      <div key={rIdx} className="flex justify-center">
                        <div className="w-1/2 min-w-[140px]">{renderTile(row.tiles[0])}</div>
                      </div>
                    );
                  }
                  return (
                    <div key={rIdx} className="grid grid-cols-2 gap-2.5">
                      {renderTile(row.tiles[0])}
                      {renderTile(row.tiles[1])}
                    </div>
                  );
                })}
              </div>

              {/* MULAI Pad */}
              <div
                ref={(el) => {
                  tileRefs.current[0] = el;
                }}
                className="mt-4 max-w-md mx-auto rounded-2xl bg-sky-500 border-4 border-white shadow-md p-3 text-center text-white"
              >
                <div className="font-display text-xl font-bold tracking-wide">GARIS MULAI</div>
                {playersAtStart.length > 0 && (
                  <div className="mt-2 flex flex-wrap items-center justify-center gap-2 bg-white/90 rounded-xl p-2">
                    {playersAtStart.map((p) => (
                      <div key={p.id} className="flex flex-col items-center">
                        <AvatarSVG
                          config={p.character}
                          size={44}
                          mood={p.id === currentPlayer.id ? 'cheering' : 'happy'}
                        />
                        <span className="text-xs font-bold text-slate-800">{p.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Active Challenge Modal */}
      {activeChallengeTile !== null && (
        <ChallengeModal
          tileNumber={activeChallengeTile}
          variantIndex={challengeVariantIndex}
          player={currentPlayer}
          soundSettings={soundSettings}
          onCompleteSuccess={handleChallengeSuccess}
        />
      )}

      {/* Player Finished Tile 21 Celebration Modal */}
      {finishCelebrationPlayer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl bg-white border-4 border-amber-400 shadow-2xl p-6 sm:p-8 text-center space-y-5">
            <div className="flex justify-center animate-hop">
              <AvatarSVG config={finishCelebrationPlayer.character} size={140} mood="cheering" />
            </div>
            <div className="space-y-2">
              <div className="font-display text-sm font-bold uppercase tracking-wider text-rose-600">
                Garis Finish Tercapai!
              </div>
              <h2 className="font-display text-3xl font-bold text-slate-900">
                Selamat, {finishCelebrationPlayer.name}!
              </h2>
              <p className="text-base text-slate-700 font-medium">
                Kamu telah menaklukkan perjalanan hingga petak ke-{TOTAL_TILES} dengan{' '}
                <strong>{finishCelebrationPlayer.stars} bintang</strong>!
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {players.every((p) => p.finished) ? (
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundSettings);
                    setFinishCelebrationPlayer(null);
                    onFinishGame();
                  }}
                  className="w-full py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-display text-xl font-bold shadow-[0_5px_0_#15803d] cursor-pointer"
                >
                  Lihat Hasil Akhir Bersama!
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound(soundSettings);
                      setFinishCelebrationPlayer(null);
                      advanceTurn(players);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-display text-xl font-bold shadow-[0_5px_0_#15803d] cursor-pointer"
                  >
                    <span>Lanjut Giliran Teman</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound(soundSettings);
                      setFinishCelebrationPlayer(null);
                      onFinishGame();
                    }}
                    className="w-full py-3 px-6 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-display text-base font-bold cursor-pointer"
                  >
                    Selesaikan & Lihat Hasil Sekarang
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quick In-Game Guide Modal */}
      {showQuickGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl bg-white border-4 border-sky-300 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-slate-900">Cara Bermain</h2>
              <button
                type="button"
                onClick={() => setShowQuickGuide(false)}
                className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
                aria-label="Tutup petunjuk"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <ol className="space-y-2.5 text-base font-medium text-slate-700 list-decimal pl-5">
              <li>Tekan tombol <strong>LEMPAR GACO</strong> saat giliranmu.</li>
              <li>Karaktermu akan melompat 1 sampai 3 petak ke depan.</li>
              <li>Selesaikan tantangan budaya atau STEAM di petak tersebut.</li>
              <li>Dapatkan bintang penghargaan dan lanjutkan hingga petak {TOTAL_TILES}!</li>
            </ol>
            <button
              type="button"
              onClick={() => setShowQuickGuide(false)}
              className="w-full py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-display text-lg font-bold cursor-pointer"
            >
              Mengerti!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
