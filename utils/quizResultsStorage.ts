import { CHALLENGE_TILES, TOTAL_TILES } from '../data/challenges';
import { ChildQuizReport, Player, QuizAttemptResult, QuizDomain } from '../types/game';

const STORAGE_QUIZ_RESULTS_KEY = 'petualangan_engklek_quiz_results_v1';

const STEAM_MOTORIK_TILES = new Set([1, 2, 8, 10, 11, 14]);
const POLITE_TILES = new Set([16, 17, 18, 19, 20, 21]);

export function getTileDomain(tileNumber: number): QuizDomain {
  if (POLITE_TILES.has(tileNumber)) return 'Berbahasa Santun';
  if (STEAM_MOTORIK_TILES.has(tileNumber)) return 'STEAM & Motorik';
  return 'Budaya Nusantara';
}

export const DOMAIN_TOTALS: Record<QuizDomain, number> = {
  'Budaya Nusantara': CHALLENGE_TILES.filter((t) => getTileDomain(t.tileNumber) === 'Budaya Nusantara').length,
  'STEAM & Motorik': CHALLENGE_TILES.filter((t) => getTileDomain(t.tileNumber) === 'STEAM & Motorik').length,
  'Berbahasa Santun': CHALLENGE_TILES.filter((t) => getTileDomain(t.tileNumber) === 'Berbahasa Santun').length,
};

export function loadQuizReports(): ChildQuizReport[] {
  try {
    const raw = localStorage.getItem(STORAGE_QUIZ_RESULTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ChildQuizReport =>
        Boolean(item && typeof item.id === 'string' && Array.isArray(item.quizResults))
    );
  } catch {
    return [];
  }
}

export function persistQuizReports(reports: ChildQuizReport[]): void {
  try {
    localStorage.setItem(STORAGE_QUIZ_RESULTS_KEY, JSON.stringify(reports));
  } catch {
    // ignore storage quota errors
  }
}

export function clearStoredQuizReports(): void {
  try {
    localStorage.removeItem(STORAGE_QUIZ_RESULTS_KEY);
  } catch {
    // ignore
  }
}

export function buildQuizAttemptResult(
  tileNumber: number,
  attemptsBeforeWin: number,
  starsEarned: number,
  note: string
): QuizAttemptResult {
  const meta = CHALLENGE_TILES.find((t) => t.tileNumber === tileNumber) ?? CHALLENGE_TILES[0];
  return {
    tileNumber,
    title: meta.title,
    category: meta.category,
    domain: getTileDomain(tileNumber),
    attemptsBeforeWin,
    starsEarned,
    note,
    completedAt: new Date().toISOString(),
  };
}

export function upsertChildQuizReport(
  existingReports: ChildQuizReport[],
  sessionId: string,
  player: Player
): ChildQuizReport[] {
  const quizResults = player.quizResults ?? [];
  if (quizResults.length === 0 && player.completedChallenges.length === 0) {
    return existingReports;
  }

  // Fallback synthesis if a saved session has completedChallenges without detailed quizResults
  const normalizedResults: QuizAttemptResult[] =
    quizResults.length > 0
      ? quizResults
      : player.completedChallenges.map((tileNum) =>
          buildQuizAttemptResult(tileNum, 0, 1, 'Tantangan diselesaikan dengan baik!')
        );

  const report: ChildQuizReport = {
    id: player.id,
    sessionId,
    name: player.name,
    markerColor: player.markerColor,
    character: player.character,
    stars: player.stars,
    finished: player.finished,
    completedChallenges: player.completedChallenges,
    quizResults: normalizedResults,
    batikCreation: player.batikCreation,
    updatedAt: new Date().toISOString(),
  };

  const withoutCurrent = existingReports.filter((r) => r.id !== player.id);
  const next = [report, ...withoutCurrent];
  persistQuizReports(next);
  return next;
}

export function getChildDomainStats(report: ChildQuizReport): Record<QuizDomain, number> {
  const counts: Record<QuizDomain, number> = {
    'Budaya Nusantara': 0,
    'STEAM & Motorik': 0,
    'Berbahasa Santun': 0,
  };
  const seen = new Set<number>();
  for (const item of report.quizResults) {
    if (!seen.has(item.tileNumber)) {
      seen.add(item.tileNumber);
      counts[item.domain] = (counts[item.domain] ?? 0) + 1;
    }
  }
  return counts;
}

export function getFirstTryCount(report: ChildQuizReport): number {
  return report.quizResults.filter((r) => r.attemptsBeforeWin === 0).length;
}

export function getChildAppreciationPredicate(report: ChildQuizReport): string {
  const completedCount = report.quizResults.length;
  const firstTryRatio = completedCount > 0 ? getFirstTryCount(report) / completedCount : 1;

  if (report.finished || completedCount >= TOTAL_TILES) {
    return 'Penjelajah Hebat Nusantara';
  }
  if (firstTryRatio >= 0.8 && completedCount >= 5) {
    return 'Bintang Cermat & Santun';
  }
  if (getChildDomainStats(report)['Berbahasa Santun'] >= 3) {
    return 'Sahabat Berbahasa Santun';
  }
  if (getChildDomainStats(report)['Budaya Nusantara'] >= 4) {
    return 'Pecinta Budaya Nusantara';
  }
  return 'Anak Ceria Penuh Semangat';
}
