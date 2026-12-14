export type AgeGroup = '2-3' | '3-4' | '4-5' | '5-6';

export type WorldId = 'hutan' | 'angka' | 'huruf' | 'laut' | 'planet';

export type CharacterId =
  | 'bimo'
  | 'lala'
  | 'rusa'
  | 'gajah'
  | 'lumba'
  | 'penyu'
  | 'roket';

export type GameScreen =
  | 'SPLASH'
  | 'MENU'
  | 'WORLDS'
  | 'LEVELS'
  | 'PLAY'
  | 'REWARDS'
  | 'SETTINGS';

export type QuestionMode =
  | 'choice'
  | 'match_pairs'
  | 'count_tap'
  | 'puzzle';

export interface VisualToken {
  kind:
    | 'animal'
    | 'color'
    | 'number'
    | 'count_items'
    | 'addition'
    | 'letter'
    | 'syllable'
    | 'object'
    | 'sea'
    | 'shape'
    | 'size'
    | 'pattern';
  key: string;
  label: string;
  sublabel?: string;
  colorHex?: string;
  count?: number;
  addA?: number;
  addB?: number;
  sizeVariant?: 'big' | 'small' | 'long' | 'short';
  patternItems?: string[];
}

export interface AnswerOption {
  id: string;
  label: string;
  visual: VisualToken;
  isCorrect: boolean;
  speakOnTap?: string;
}

export interface MatchPair {
  id: string;
  visual: VisualToken;
  label: string;
  soundAnimal?: string;
}

export interface MissionQuestion {
  id: string;
  mode: QuestionMode;
  promptText: string;
  narrationText: string;
  hintText: string;
  soundAnimal?: string;
  promptVisual?: VisualToken;
  options?: AnswerOption[];
  pairs?: MatchPair[];
  targetCount?: number;
  countItemKey?: string;
  countItemLabel?: string;
  puzzleTheme?: 'rocket' | 'planet';
}

export interface MissionLevel {
  worldId: WorldId;
  levelNumber: number;
  title: string;
  subtitle: string;
  guide: 'bimo' | 'lala';
  introNarration: string;
  topicTag: string;
  badgeId: string;
  unlockCharacterId?: CharacterId;
}

export interface WorldInfo {
  id: WorldId;
  name: string;
  shortDesc: string;
  topics: string[];
  accentGradient: string;
  cardBg: string;
  borderColor: string;
  buttonBg: string;
  levels: MissionLevel[];
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  worldId: WorldId | 'all';
  iconKey: string;
  color: string;
}

export interface CollectibleDef {
  id: CharacterId;
  name: string;
  role: string;
  description: string;
  bgColor: string;
}

export interface GameStats {
  totalCorrect: number;
  totalAttempts: number;
  missionsCompleted: number;
  worldCompletedCount: Record<WorldId, number>;
}

export interface GameSaveState {
  ageGroup: AgeGroup;
  musicEnabled: boolean;
  voiceEnabled: boolean;
  soundVolume: number;
  parentPin: string;
  familyPhotoDataUrl: string | null;
  totalStars: number;
  levelStars: Record<string, number>;
  unlockedLevels: Record<WorldId, number>;
  unlockedBadges: string[];
  unlockedCharacters: CharacterId[];
  lastPlayed: {
    worldId: WorldId;
    levelNumber: number;
  };
  stats: GameStats;
}
