import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Lock, Play, Star } from 'lucide-react';
import { GAME_ASSETS } from '../game/assets.ts';
import { gameAudio } from '../game/audio.ts';
import { getWorldById } from '../game/data.ts';
import type { GameSaveState, WorldId } from '../game/types.ts';
import { CartoonCharacter, PlanetPintarCover } from './IllustrationArt.tsx';

interface LevelSelectProps {
  worldId: WorldId;
  saveState: GameSaveState;
  onBack: () => void;
  onStartLevel: (worldId: WorldId, levelNumber: number) => void;
}

export const LevelSelect: React.FC<LevelSelectProps> = ({
  worldId,
  saveState,
  onBack,
  onStartLevel,
}) => {
  const world = getWorldById(worldId);
  const unlockedMax = saveState.unlockedLevels[worldId] || 1;

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-b from-sky-100 to-white">
      {/* World Hero Header */}
      <div className="relative h-40 w-full shrink-0 overflow-hidden bg-slate-200">
        {world.id === 'planet' ? (
          <PlanetPintarCover className="w-full h-full" />
        ) : (
          <img
            src={GAME_ASSETS.worlds[world.id]}
            alt={world.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/20 to-black/25" />

        <button
          type="button"
          onClick={() => {
            gameAudio.playTap();
            onBack();
          }}
          className="absolute top-3 left-3 min-w-[44px] min-h-[44px] rounded-2xl bg-white/90 text-slate-900 flex items-center justify-center shadow-md cursor-pointer active:scale-95 transition-transform"
          aria-label="Kembali ke Pilih Dunia"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="absolute bottom-3 left-4 right-4 text-white">
          <h1 className="font-display text-2xl font-bold drop-shadow">{world.name}</h1>
          <p className="text-xs font-bold text-white/90">{world.shortDesc}</p>
        </div>
      </div>

      {/* Levels List */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {world.levels.map((level, idx) => {
          const isUnlocked = level.levelNumber <= unlockedMax;
          const starsEarned = saveState.levelStars[`${worldId}-${level.levelNumber}`] || 0;

          return (
            <motion.button
              key={level.levelNumber}
              type="button"
              disabled={!isUnlocked}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.06 }}
              onClick={() => {
                if (!isUnlocked) return;
                gameAudio.playTap();
                onStartLevel(worldId, level.levelNumber);
              }}
              className={`btn-3d w-full rounded-3xl p-3.5 border-2 text-left flex items-center gap-3 transition-all ${
                isUnlocked
                  ? `bg-white ${world.borderColor} shadow-md cursor-pointer`
                  : 'bg-slate-100 border-slate-200 opacity-75 cursor-not-allowed'
              }`}
            >
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                  isUnlocked
                    ? `bg-gradient-to-b ${world.accentGradient} text-white shadow-sm`
                    : 'bg-slate-300 text-slate-500'
                }`}
              >
                {isUnlocked ? (
                  <CartoonCharacter id={level.guide} className="w-12 h-12" />
                ) : (
                  <Lock className="w-6 h-6" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wide">
                  Misi {level.levelNumber} · {level.topicTag}
                </p>
                <h2 className="font-display text-lg font-bold text-slate-900 leading-tight truncate">
                  {level.title}
                </h2>
                <p className="text-xs font-semibold text-slate-600 line-clamp-1 mt-0.5">
                  {level.subtitle}
                </p>

                {/* Stars row */}
                <div className="flex items-center gap-1 mt-1.5">
                  {[1, 2, 3].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${
                        s <= starsEarned
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-slate-300 fill-slate-200'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {isUnlocked && (
                <div
                  className={`w-11 h-11 rounded-2xl ${world.buttonBg} text-white flex items-center justify-center shrink-0 shadow`}
                >
                  <Play className="w-5 h-5 fill-white" />
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
