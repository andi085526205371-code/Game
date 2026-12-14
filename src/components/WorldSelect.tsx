import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ChevronRight, Star } from 'lucide-react';
import { GAME_ASSETS } from '../game/assets.ts';
import { gameAudio } from '../game/audio.ts';
import { WORLDS } from '../game/data.ts';
import type { GameSaveState, WorldId } from '../game/types.ts';
import { PlanetPintarCover } from './IllustrationArt.tsx';

interface WorldSelectProps {
  saveState: GameSaveState;
  onBack: () => void;
  onSelectWorld: (worldId: WorldId) => void;
}

export const WorldSelect: React.FC<WorldSelectProps> = ({
  saveState,
  onBack,
  onSelectWorld,
}) => {
  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-b from-sky-200 via-sky-50 to-emerald-100">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/85 backdrop-blur-sm border-b-2 border-sky-200 shrink-0">
        <button
          type="button"
          onClick={() => {
            gameAudio.playTap();
            onBack();
          }}
          className="min-w-[44px] min-h-[44px] rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-900 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          aria-label="Kembali"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="text-center">
          <h1 className="font-display text-xl font-bold text-sky-950 leading-tight">
            PILIH DUNIA
          </h1>
          <p className="text-xs font-bold text-sky-700">5 Dunia Penuh Ilmu</p>
        </div>

        <div className="flex items-center gap-1.5 bg-amber-50 border-2 border-amber-200 px-3 py-1.5 rounded-2xl">
          <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
          <span className="font-display text-sm font-bold text-amber-900 tabular-nums">
            {saveState.totalStars}
          </span>
        </div>
      </div>

      {/* Scrollable World Cards */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {WORLDS.map((world, index) => {
          const earnedInWorld = world.levels.reduce(
            (sum, lvl) => sum + (saveState.levelStars[`${world.id}-${lvl.levelNumber}`] || 0),
            0
          );
          const maxStars = world.levels.length * 3;
          const unlockedCount = saveState.unlockedLevels[world.id] || 1;

          return (
            <motion.button
              key={world.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              onClick={() => {
                gameAudio.playTap();
                gameAudio.speak(`Ayo jelajahi ${world.name}!`);
                onSelectWorld(world.id);
              }}
              className={`btn-3d w-full text-left rounded-3xl overflow-hidden bg-white border-2 ${world.borderColor} shadow-md hover:shadow-lg transition-shadow cursor-pointer`}
            >
              <div className="relative h-28 w-full bg-slate-100 overflow-hidden">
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
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between">
                  <h2 className="font-display text-xl font-bold text-white drop-shadow">
                    {world.name}
                  </h2>
                  <div className="flex items-center gap-1 bg-black/45 backdrop-blur-sm px-2.5 py-1 rounded-xl text-white text-xs font-extrabold tabular-nums">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    <span>
                      {earnedInWorld}/{maxStars}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-700 leading-snug">
                    {world.shortDesc}
                  </p>
                  <p className="mt-1 text-[11px] font-extrabold text-slate-500">
                    Level terbuka: {unlockedCount} dari {world.levels.length} ·{' '}
                    {world.topics.join(' · ')}
                  </p>
                </div>
                <div
                  className={`w-10 h-10 rounded-2xl ${world.buttonBg} text-white flex items-center justify-center shrink-0 shadow-sm`}
                >
                  <ChevronRight className="w-6 h-6" />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
