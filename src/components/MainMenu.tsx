import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, Map, Settings, Star, Trophy, Volume2, VolumeX } from 'lucide-react';
import { GAME_ASSETS } from '../game/assets.ts';
import { gameAudio } from '../game/audio.ts';
import { AGE_LABELS } from '../game/storage.ts';
import type { AgeGroup, CharacterId, GameScreen } from '../game/types.ts';
import { CartoonCharacter } from './IllustrationArt.tsx';
import { PWAInstallButton } from './PWAInstallButton.tsx';

interface MainMenuProps {
  totalStars: number;
  ageGroup: AgeGroup;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onNavigate: (screen: GameScreen) => void;
  onQuickContinue: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  totalStars,
  ageGroup,
  musicEnabled,
  onToggleMusic,
  onNavigate,
  onQuickContinue,
}) => {
  const [heroImgErr, setHeroImgErr] = useState(false);
  const [activeMood, setActiveMood] = useState<Record<CharacterId, 'idle' | 'jump' | 'talk'>>({
    bimo: 'idle',
    lala: 'idle',
    rusa: 'idle',
    gajah: 'idle',
    lumba: 'idle',
    penyu: 'idle',
    roket: 'idle',
  });
  const [bubbleText, setBubbleText] = useState<string>(
    'Halo! Sentuh aku untuk menyapa, atau ayo mulai bertualang!'
  );

  const greetCharacter = (char: 'bimo' | 'lala' | 'rusa') => {
    gameAudio.unlock();
    gameAudio.playPop(char === 'bimo' ? 1 : char === 'lala' ? 3 : 5);
    setActiveMood((prev) => ({ ...prev, [char]: 'jump' }));
    const msg =
      char === 'bimo'
        ? 'Hai, aku Bimo! Ayo kita jelajahi lima dunia ajaib!'
        : char === 'lala'
          ? 'Halo, aku Lala! Kamu pasti suka berhitung dan membaca bersamaku!'
          : 'Hai, aku Ruru si Rusa lucu! Ayo kumpulkan bintang emas!';
    setBubbleText(msg);
    gameAudio.speak(msg);
    window.setTimeout(() => {
      setActiveMood((prev) => ({ ...prev, [char]: 'idle' }));
    }, 1300);
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between bg-gradient-to-b from-sky-300 via-sky-100 to-emerald-200 px-4 pt-4 pb-5 overflow-y-auto">
      {/* Top Status Strip (Clean, compact, touch-friendly) */}
      <div className="flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 bg-white/90 px-3 py-1.5 rounded-2xl shadow-sm border-2 border-amber-200">
          <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
          <span className="font-display text-lg font-bold text-amber-900 tabular-nums">
            {totalStars}
          </span>
        </div>

        <div className="text-center">
          <p className="font-display text-base font-bold text-sky-900 leading-none">
            PETUALANGAN PINTAR
          </p>
          <p className="text-[11px] font-bold text-sky-700 mt-0.5">
            Usia {AGE_LABELS[ageGroup].label}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            gameAudio.playTap();
            onToggleMusic();
          }}
          aria-label={musicEnabled ? 'Matikan Musik' : 'Nyalakan Musik'}
          className="min-w-[44px] min-h-[44px] rounded-2xl bg-white/90 border-2 border-sky-200 shadow-sm flex items-center justify-center text-sky-700 cursor-pointer active:scale-95 transition-transform"
        >
          {musicEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
        </button>
      </div>

      {/* 3D Cartoon Hero Backdrop + Interactive Bimo, Lala & Hewan Lucu */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="mt-2.5 rounded-3xl overflow-hidden bg-white shadow-md border-4 border-white relative shrink-0"
      >
        <div className="relative h-36 sm:h-40 w-full bg-sky-100">
          {!heroImgErr ? (
            <img
              src={GAME_ASSETS.menuHero}
              alt="Bimo, Lala, dan Hewan Lucu di Padang Rumput"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgErr(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-b from-sky-200 to-emerald-200" />
          )}
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white/95 to-transparent" />
        </div>

        {/* Interactive Tappable Character Strip */}
        <div className="px-3 pb-3 pt-1 bg-white">
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => greetCharacter('bimo')}
              className="flex flex-col items-center p-1.5 rounded-2xl bg-sky-50 hover:bg-sky-100 border border-sky-200 cursor-pointer transition-colors"
            >
              <CartoonCharacter id="bimo" mood={activeMood.bimo} className="w-14 h-14" />
              <span className="font-display text-xs font-bold text-sky-900">Bimo</span>
            </button>
            <button
              type="button"
              onClick={() => greetCharacter('rusa')}
              className="flex flex-col items-center p-1.5 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 cursor-pointer transition-colors"
            >
              <CartoonCharacter id="rusa" mood={activeMood.rusa} className="w-14 h-14" />
              <span className="font-display text-xs font-bold text-amber-900">Ruru</span>
            </button>
            <button
              type="button"
              onClick={() => greetCharacter('lala')}
              className="flex flex-col items-center p-1.5 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 cursor-pointer transition-colors"
            >
              <CartoonCharacter id="lala" mood={activeMood.lala} className="w-14 h-14" />
              <span className="font-display text-xs font-bold text-rose-900">Lala</span>
            </button>
          </div>
          <p className="mt-2 text-center text-xs font-bold text-slate-700 bg-amber-50/90 rounded-xl px-3 py-1.5 border border-amber-200/80">
            {bubbleText}
          </p>
        </div>
      </motion.div>

      {/* Main Navigation Buttons (Big, tactile 3D, child-friendly) */}
      <div className="mt-3 flex flex-col gap-2.5 shrink-0">
        <button
          type="button"
          onClick={() => {
            gameAudio.unlock();
            gameAudio.playSuccess();
            onQuickContinue();
          }}
          className="btn-3d w-full min-h-[60px] rounded-2xl bg-gradient-to-b from-emerald-400 to-green-600 border-b-[5px] border-green-800 text-white font-display text-xl font-bold shadow-lg flex items-center justify-center gap-3 cursor-pointer"
        >
          <Compass className="w-6 h-6" />
          <span>MULAI PETUALANGAN</span>
        </button>

        <button
          type="button"
          onClick={() => {
            gameAudio.unlock();
            gameAudio.playTap();
            onNavigate('WORLDS');
          }}
          className="btn-3d w-full min-h-[54px] rounded-2xl bg-gradient-to-b from-sky-400 to-blue-600 border-b-[5px] border-blue-800 text-white font-display text-lg font-bold shadow-md flex items-center justify-center gap-3 cursor-pointer"
        >
          <Map className="w-6 h-6" />
          <span>PILIH DUNIA</span>
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              gameAudio.unlock();
              gameAudio.playTap();
              onNavigate('REWARDS');
            }}
            className="btn-3d min-h-[54px] rounded-2xl bg-gradient-to-b from-amber-400 to-orange-500 border-b-[5px] border-orange-700 text-white font-display text-base font-bold shadow-md flex items-center justify-center gap-2 px-2 cursor-pointer"
          >
            <Trophy className="w-5 h-5 shrink-0" />
            <span className="truncate">KOLEKSI BINTANG</span>
          </button>

          <button
            type="button"
            onClick={() => {
              gameAudio.unlock();
              gameAudio.playTap();
              onNavigate('SETTINGS');
            }}
            className="btn-3d min-h-[54px] rounded-2xl bg-gradient-to-b from-slate-500 to-slate-700 border-b-[5px] border-slate-900 text-white font-display text-base font-bold shadow-md flex items-center justify-center gap-2 px-2 cursor-pointer"
          >
            <Settings className="w-5 h-5 shrink-0" />
            <span className="truncate">PENGATURAN</span>
          </button>
        </div>

        <PWAInstallButton compact />
      </div>
    </div>
  );
};
