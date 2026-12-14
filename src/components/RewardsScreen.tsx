import React, { useState } from 'react';
import { ArrowLeft, Award, BarChart3, Lock, Star, Users } from 'lucide-react';
import { gameAudio } from '../game/audio.ts';
import { BADGES, COLLECTIBLES, WORLDS } from '../game/data.ts';
import type { CharacterId, GameSaveState } from '../game/types.ts';
import { CartoonCharacter } from './IllustrationArt.tsx';

interface RewardsScreenProps {
  saveState: GameSaveState;
  onBack: () => void;
}

type Tab = 'characters' | 'badges' | 'stats';

export const RewardsScreen: React.FC<RewardsScreenProps> = ({ saveState, onBack }) => {
  const [tab, setTab] = useState<Tab>('characters');
  const [jumpingChar, setJumpingChar] = useState<CharacterId | null>(null);

  const maxPossibleStars = WORLDS.reduce((acc, w) => acc + w.levels.length * 3, 0);
  const accuracy =
    saveState.stats.totalAttempts > 0
      ? Math.round((saveState.stats.totalCorrect / saveState.stats.totalAttempts) * 100)
      : 100;

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-b from-amber-100 via-amber-50 to-white">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/90 border-b-2 border-amber-200 shrink-0">
        <button
          type="button"
          onClick={() => {
            gameAudio.playTap();
            onBack();
          }}
          className="min-w-[44px] min-h-[44px] rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          aria-label="Kembali"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="text-center">
          <h1 className="font-display text-xl font-bold text-amber-950 leading-tight">
            KOLEKSI BINTANG
          </h1>
          <p className="text-xs font-bold text-amber-700">Hadiah & Perkembangan</p>
        </div>

        <div className="flex items-center gap-1.5 bg-amber-400 text-white px-3 py-1.5 rounded-2xl shadow-sm">
          <Star className="w-4 h-4 fill-white" />
          <span className="font-display text-sm font-bold tabular-nums">
            {saveState.totalStars}/{maxPossibleStars}
          </span>
        </div>
      </div>

      {/* Tab Controls */}
      <div className="px-4 pt-3 shrink-0">
        <div className="grid grid-cols-3 gap-1.5 bg-amber-200/60 p-1.5 rounded-2xl">
          <button
            type="button"
            onClick={() => {
              gameAudio.playTap();
              setTab('characters');
            }}
            className={`min-h-[42px] rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              tab === 'characters' ? 'bg-white text-amber-950 shadow-sm' : 'text-amber-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Karakter</span>
          </button>

          <button
            type="button"
            onClick={() => {
              gameAudio.playTap();
              setTab('badges');
            }}
            className={`min-h-[42px] rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              tab === 'badges' ? 'bg-white text-amber-950 shadow-sm' : 'text-amber-800'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Lencana</span>
          </button>

          <button
            type="button"
            onClick={() => {
              gameAudio.playTap();
              setTab('stats');
            }}
            className={`min-h-[42px] rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              tab === 'stats' ? 'bg-white text-amber-950 shadow-sm' : 'text-amber-800'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Belajar</span>
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {tab === 'characters' && (
          <div className="grid grid-cols-2 gap-3">
            {COLLECTIBLES.map((char) => {
              const unlocked = saveState.unlockedCharacters.includes(char.id);
              return (
                <button
                  key={char.id}
                  type="button"
                  onClick={() => {
                    if (!unlocked) {
                      gameAudio.playGentleRetry();
                      gameAudio.speak(char.description);
                      return;
                    }
                    gameAudio.playPop(3);
                    setJumpingChar(char.id);
                    gameAudio.speak(`Halo! Aku ${char.name}, ${char.role}!`);
                    window.setTimeout(() => setJumpingChar(null), 1200);
                  }}
                  className={`rounded-3xl p-3 border-2 text-center flex flex-col items-center cursor-pointer transition-all ${
                    unlocked
                      ? `${char.bgColor} border-white shadow-md`
                      : 'bg-slate-100 border-slate-200 opacity-75'
                  }`}
                >
                  <div className="relative">
                    <CartoonCharacter
                      id={char.id}
                      mood={jumpingChar === char.id ? 'jump' : 'idle'}
                      className={`w-20 h-20 ${!unlocked ? 'grayscale opacity-45' : ''}`}
                    />
                    {!unlocked && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full bg-slate-700/80 text-white flex items-center justify-center">
                          <Lock className="w-4 h-4" />
                        </div>
                      </div>
                    )}
                  </div>
                  <p className="font-display text-base font-bold text-slate-900 mt-1">
                    {char.name}
                  </p>
                  <p className="text-[11px] font-extrabold text-slate-600">{char.role}</p>
                  <p className="text-[10px] font-semibold text-slate-500 mt-1 leading-snug">
                    {char.description}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {tab === 'badges' && (
          <div className="space-y-2.5">
            {BADGES.map((badge) => {
              const unlocked = saveState.unlockedBadges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`rounded-2xl p-3 border-2 flex items-center gap-3 ${
                    unlocked
                      ? 'bg-white border-amber-300 shadow-sm'
                      : 'bg-slate-100 border-slate-200 opacity-75'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      unlocked ? `${badge.color} text-white` : 'bg-slate-300 text-slate-500'
                    }`}
                  >
                    {unlocked ? (
                      <Award className="w-6 h-6" />
                    ) : (
                      <Lock className="w-5 h-5" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-base font-bold text-slate-900 truncate">
                      {badge.title}
                    </p>
                    <p className="text-xs font-semibold text-slate-600">{badge.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'stats' && (
          <div className="space-y-3">
            {/* Summary KPI Cards */}
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white rounded-2xl p-3 border-2 border-amber-200 text-center shadow-sm">
                <p className="font-display text-2xl font-bold text-amber-600 tabular-nums">
                  {saveState.totalStars}
                </p>
                <p className="text-[11px] font-extrabold text-slate-600">Bintang Emas</p>
              </div>
              <div className="bg-white rounded-2xl p-3 border-2 border-emerald-200 text-center shadow-sm">
                <p className="font-display text-2xl font-bold text-emerald-600 tabular-nums">
                  {saveState.stats.missionsCompleted}
                </p>
                <p className="text-[11px] font-extrabold text-slate-600">Misi Selesai</p>
              </div>
              <div className="bg-white rounded-2xl p-3 border-2 border-sky-200 text-center shadow-sm">
                <p className="font-display text-2xl font-bold text-sky-600 tabular-nums">
                  {accuracy}%
                </p>
                <p className="text-[11px] font-extrabold text-slate-600">Ketepatan</p>
              </div>
            </div>

            {/* Per-World Mastery Bars */}
            <div className="bg-white rounded-3xl p-4 border-2 border-slate-200 space-y-3 shadow-sm">
              <h2 className="font-display text-base font-bold text-slate-900">
                Perkembangan 5 Dunia
              </h2>
              {WORLDS.map((w) => {
                const earned = w.levels.reduce(
                  (sum, l) => sum + (saveState.levelStars[`${w.id}-${l.levelNumber}`] || 0),
                  0
                );
                const max = w.levels.length * 3;
                const pct = Math.round((earned / max) * 100);
                return (
                  <div key={w.id}>
                    <div className="flex items-center justify-between text-xs font-extrabold text-slate-700 mb-1">
                      <span>{w.name}</span>
                      <span className="tabular-nums">
                        {earned}/{max} Bintang
                      </span>
                    </div>
                    <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${w.accentGradient} transition-all`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
