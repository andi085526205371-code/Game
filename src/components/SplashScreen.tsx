import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Sparkles, Star } from 'lucide-react';
import { GAME_ASSETS } from '../game/assets.ts';
import { gameAudio } from '../game/audio.ts';
import type { WorldId } from '../game/types.ts';

interface SplashScreenProps {
  familyPhotoDataUrl: string | null;
  onStart: () => void;
  onQuickWorld?: (worldId: WorldId) => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  familyPhotoDataUrl,
  onStart,
  onQuickWorld,
}) => {
  const [imgError, setImgError] = useState(false);

  const handlePlay = () => {
    gameAudio.unlock();
    gameAudio.playSuccess();
    gameAudio.startMusic();
    gameAudio.speak('Selamat datang di Petualangan Pintar! Ayo kita bermain dan belajar bersama!');
    onStart();
  };

  const handleQuickShortcut = (worldId: WorldId, label: string) => {
    gameAudio.unlock();
    gameAudio.playTap();
    gameAudio.startMusic();
    gameAudio.speak(`Ayo bermain ${label}!`);
    if (onQuickWorld) {
      onQuickWorld(worldId);
    } else {
      onStart();
    }
  };

  // Default: Full-bleed 9:16 attached splash artwork featuring the family naturally
  if (!familyPhotoDataUrl && !imgError) {
    return (
      <div className="relative w-full h-full overflow-hidden bg-sky-300">
        <motion.img
          src={GAME_ASSETS.splashFamilyDefault}
          alt="Petualangan Pintar — Jelajahi Dunia, Temukan Ilmu!"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full object-cover object-center select-none"
        />

        {/* Subtle twinkling corner stars that never touch faces */}
        <Star className="animate-twinkle pointer-events-none absolute top-[18%] left-[12%] w-4 h-4 text-yellow-200 fill-yellow-200/80" />
        <Star className="animate-twinkle pointer-events-none absolute top-[26%] right-[11%] w-4 h-4 text-yellow-200 fill-yellow-200/80" />

        {/* Interactive MULAI BERMAIN button cleanly aligned over the bottom CTA slot */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="absolute inset-x-0 bottom-[11.5%] flex justify-center px-6"
        >
          <button
            type="button"
            onClick={handlePlay}
            className="btn-3d w-[64%] min-w-[210px] min-h-[52px] rounded-full bg-gradient-to-b from-amber-400 via-orange-500 to-orange-600 border-2 border-amber-200 border-b-[5px] border-b-amber-900/60 text-white font-display text-lg sm:text-xl font-bold tracking-wide shadow-[0_8px_20px_rgba(124,45,18,0.45)] flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-white shrink-0" />
            <span>MULAI BERMAIN</span>
          </button>
        </motion.div>

        {/* Interactive hotspots over the 5 bottom category icons so every icon responds */}
        <div className="absolute inset-x-[4%] bottom-[1.5%] h-[9.5%] grid grid-cols-5 gap-1">
          <button
            type="button"
            aria-label="Belajar Huruf"
            onClick={() => handleQuickShortcut('huruf', 'Belajar Huruf di Desa Huruf')}
            className="w-full h-full rounded-xl cursor-pointer active:scale-95 transition-transform"
          />
          <button
            type="button"
            aria-label="Belajar Angka"
            onClick={() => handleQuickShortcut('angka', 'Belajar Angka di Kerajaan Angka')}
            className="w-full h-full rounded-xl cursor-pointer active:scale-95 transition-transform"
          />
          <button
            type="button"
            aria-label="Mengenal Warna"
            onClick={() => handleQuickShortcut('hutan', 'Mengenal Warna di Hutan Ceria')}
            className="w-full h-full rounded-xl cursor-pointer active:scale-95 transition-transform"
          />
          <button
            type="button"
            aria-label="Mengenal Hewan"
            onClick={() => handleQuickShortcut('hutan', 'Mengenal Hewan di Hutan Ceria')}
            className="w-full h-full rounded-xl cursor-pointer active:scale-95 transition-transform"
          />
          <button
            type="button"
            aria-label="Puzzle Seru"
            onClick={() => handleQuickShortcut('planet', 'Puzzle Seru di Planet Pintar')}
            className="w-full h-full rounded-xl cursor-pointer active:scale-95 transition-transform"
          />
        </div>
      </div>
    );
  }

  // Fallback / Custom parent-uploaded family photo mode
  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden bg-gradient-to-b from-sky-400 via-sky-200 to-emerald-300 px-5 pt-5 pb-6">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float-cloud absolute top-4 left-4 w-24 h-10 rounded-full bg-white/80 blur-[1px]" />
        <div className="animate-float-cloud absolute top-10 right-6 w-28 h-12 rounded-full bg-white/75 blur-[1px]" />
        <Star className="animate-twinkle absolute top-16 left-8 w-6 h-6 text-yellow-300 fill-yellow-300" />
        <Star className="animate-twinkle absolute top-14 right-10 w-5 h-5 text-yellow-200 fill-yellow-200" />
        <div className="absolute -bottom-16 -left-16 w-[140%] h-44 rounded-[100%] bg-emerald-400 border-t-4 border-emerald-200/70" />
        <div className="absolute -bottom-24 -right-12 w-[120%] h-40 rounded-[100%] bg-green-500/80" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 text-center pt-1"
      >
        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider uppercase text-sky-900 bg-white/75 px-3 py-1 rounded-full shadow-sm mb-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Dunia Belajar Ceria</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white drop-shadow-[0_4px_0_rgba(3,105,161,0.85)] leading-tight text-balance">
          PETUALANGAN PINTAR
        </h1>
        <p className="mt-1 text-sm sm:text-base font-extrabold text-sky-950 drop-shadow-sm">
          Jelajahi Dunia, Temukan Ilmu!
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 my-auto flex flex-col items-center"
      >
        <div className="relative w-full max-w-[300px] aspect-[3/4] max-h-[46vh] rounded-[2rem] p-2 bg-gradient-to-b from-amber-300 via-yellow-200 to-amber-400 shadow-[0_14px_30px_rgba(14,116,144,0.28)] border-4 border-white">
          <div className="w-full h-full rounded-[1.5rem] overflow-hidden bg-sky-100 relative">
            {familyPhotoDataUrl && !imgError ? (
              <img
                src={familyPhotoDataUrl}
                alt="Foto Keluarga Petualangan Pintar"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-amber-100 to-emerald-100 p-6 text-center">
                <Star className="w-14 h-14 text-amber-400 fill-amber-300 mb-3" />
                <p className="font-display text-lg font-bold text-amber-900">Keluarga Bahagia</p>
                <p className="text-xs font-semibold text-amber-800 mt-1">
                  Foto keluarga tersimpan aman secara lokal di perangkat ini.
                </p>
              </div>
            )}
          </div>
          <Star className="animate-twinkle absolute -top-3 -left-3 w-8 h-8 text-yellow-400 fill-yellow-300 drop-shadow" />
          <Star className="animate-twinkle absolute -bottom-3 -right-3 w-8 h-8 text-yellow-400 fill-yellow-300 drop-shadow" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center gap-2"
      >
        <button
          type="button"
          onClick={handlePlay}
          className="btn-3d w-full max-w-[300px] min-h-[64px] rounded-3xl bg-gradient-to-b from-amber-400 to-orange-500 border-b-[6px] border-orange-700 text-white font-display text-2xl font-bold tracking-wide shadow-xl flex items-center justify-center gap-3 cursor-pointer"
        >
          <Play className="w-7 h-7 fill-white" />
          <span>MULAI BERMAIN</span>
        </button>
        <p className="text-[11px] font-bold text-emerald-950/80 text-center">
          Aman untuk Anak Usia 2–6 Tahun · Tanpa Iklan · Offline
        </p>
      </motion.div>
    </div>
  );
};
