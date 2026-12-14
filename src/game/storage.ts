import type { AgeGroup, CharacterId, GameSaveState, WorldId } from './types.ts';

const STORAGE_KEY = 'petualangan_pintar_save_v1';

export const DEFAULT_SAVE_STATE: GameSaveState = {
  ageGroup: '3-4',
  musicEnabled: true,
  voiceEnabled: true,
  soundVolume: 0.8,
  parentPin: '1234',
  familyPhotoDataUrl: null,
  totalStars: 0,
  levelStars: {},
  unlockedLevels: {
    hutan: 1,
    angka: 1,
    huruf: 1,
    laut: 1,
    planet: 1,
  },
  unlockedBadges: [],
  unlockedCharacters: ['bimo', 'lala', 'rusa'],
  lastPlayed: {
    worldId: 'hutan',
    levelNumber: 1,
  },
  stats: {
    totalCorrect: 0,
    totalAttempts: 0,
    missionsCompleted: 0,
    worldCompletedCount: {
      hutan: 0,
      angka: 0,
      huruf: 0,
      laut: 0,
      planet: 0,
    },
  },
};

export function loadGameState(): GameSaveState {
  if (typeof window === 'undefined') return DEFAULT_SAVE_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SAVE_STATE;
    const parsed = JSON.parse(raw) as Partial<GameSaveState>;
    return {
      ...DEFAULT_SAVE_STATE,
      ...parsed,
      unlockedLevels: {
        ...DEFAULT_SAVE_STATE.unlockedLevels,
        ...(parsed.unlockedLevels || {}),
      },
      lastPlayed: {
        ...DEFAULT_SAVE_STATE.lastPlayed,
        ...(parsed.lastPlayed || {}),
      },
      stats: {
        ...DEFAULT_SAVE_STATE.stats,
        ...(parsed.stats || {}),
        worldCompletedCount: {
          ...DEFAULT_SAVE_STATE.stats.worldCompletedCount,
          ...(parsed.stats?.worldCompletedCount || {}),
        },
      },
    };
  } catch {
    return DEFAULT_SAVE_STATE;
  }
}

export function saveGameState(state: GameSaveState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function resetGameProgress(current: GameSaveState): GameSaveState {
  const next: GameSaveState = {
    ...DEFAULT_SAVE_STATE,
    ageGroup: current.ageGroup,
    musicEnabled: current.musicEnabled,
    voiceEnabled: current.voiceEnabled,
    soundVolume: current.soundVolume,
    parentPin: current.parentPin,
    familyPhotoDataUrl: current.familyPhotoDataUrl,
  };
  saveGameState(next);
  return next;
}

export function recordMissionCompletion(
  prev: GameSaveState,
  params: {
    worldId: WorldId;
    levelNumber: number;
    starsEarned: number;
    correctCount: number;
    attemptCount: number;
    badgeId: string;
    unlockCharacterId?: CharacterId;
  }
): GameSaveState {
  const key = `${params.worldId}-${params.levelNumber}`;
  const prevStars = prev.levelStars[key] || 0;
  const bestStars = Math.max(prevStars, params.starsEarned);
  const nextLevelStars = { ...prev.levelStars, [key]: bestStars };
  const totalStars = Object.values(nextLevelStars).reduce((acc, s) => acc + s, 0);

  const currentUnlocked = prev.unlockedLevels[params.worldId] || 1;
  const nextUnlocked = Math.min(4, Math.max(currentUnlocked, params.levelNumber + 1));

  const nextBadges = prev.unlockedBadges.includes(params.badgeId)
    ? prev.unlockedBadges
    : [...prev.unlockedBadges, params.badgeId];

  const nextCharacters =
    params.unlockCharacterId && !prev.unlockedCharacters.includes(params.unlockCharacterId)
      ? [...prev.unlockedCharacters, params.unlockCharacterId]
      : prev.unlockedCharacters;

  // Also unlock master badge when totalStars >= 15
  const finalBadges =
    totalStars >= 15 && !nextBadges.includes('bintang_juara')
      ? [...nextBadges, 'bintang_juara']
      : nextBadges;

  const next: GameSaveState = {
    ...prev,
    totalStars,
    levelStars: nextLevelStars,
    unlockedLevels: {
      ...prev.unlockedLevels,
      [params.worldId]: nextUnlocked,
    },
    unlockedBadges: finalBadges,
    unlockedCharacters: nextCharacters,
    lastPlayed: {
      worldId: params.worldId,
      levelNumber: nextUnlocked,
    },
    stats: {
      totalCorrect: prev.stats.totalCorrect + params.correctCount,
      totalAttempts: prev.stats.totalAttempts + params.attemptCount,
      missionsCompleted: prev.stats.missionsCompleted + 1,
      worldCompletedCount: {
        ...prev.stats.worldCompletedCount,
        [params.worldId]: (prev.stats.worldCompletedCount[params.worldId] || 0) + 1,
      },
    },
  };

  saveGameState(next);
  return next;
}

export const AGE_LABELS: Record<AgeGroup, { label: string; desc: string }> = {
  '2-3': {
    label: '2–3 Tahun',
    desc: 'Fokus warna, bentuk dasar, hewan & suara ceria (2 pilihan besar)',
  },
  '3-4': {
    label: '3–4 Tahun',
    desc: 'Fokus huruf awal, angka 1–15, nama benda & mencocokkan gambar',
  },
  '4-5': {
    label: '4–5 Tahun',
    desc: 'Fokus berhitung, suku kata, kehidupan laut & alam sekitar',
  },
  '5-6': {
    label: '5–6 Tahun',
    desc: 'Fokus membaca kata, angka 1–100, penjumlahan, logika & puzzle',
  },
};
