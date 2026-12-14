import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ImagePlus,
  KeyRound,
  Lock,
  Music,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Volume2,
} from 'lucide-react';
import { GAME_ASSETS } from '../game/assets.ts';
import { gameAudio } from '../game/audio.ts';
import { AGE_LABELS } from '../game/storage.ts';
import type { AgeGroup, GameSaveState } from '../game/types.ts';
import { PWAInstallButton } from './PWAInstallButton.tsx';

interface SettingsScreenProps {
  saveState: GameSaveState;
  onUpdateState: (next: GameSaveState) => void;
  onResetProgress: () => void;
  onBack: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  saveState,
  onUpdateState,
  onResetProgress,
  onBack,
}) => {
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  const [newPin, setNewPin] = useState('');
  const [pinSavedMsg, setPinSavedMsg] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [photoMsg, setPhotoMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleDigit = (digit: string) => {
    gameAudio.playTap();
    setPinError(false);
    if (pinInput.length >= 4) return;
    const next = pinInput + digit;
    setPinInput(next);

    if (next.length === 4) {
      if (next === saveState.parentPin) {
        gameAudio.playSuccess();
        setUnlocked(true);
      } else {
        gameAudio.playGentleRetry();
        setPinError(true);
        window.setTimeout(() => {
          setPinInput('');
        }, 550);
      }
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Resize cleanly on local canvas without altering faces so it fits localStorage safely
        const maxDim = 900;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w >= h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, w, h);
        const compressed = canvas.toDataURL('image/jpeg', 0.86);
        onUpdateState({ ...saveState, familyPhotoDataUrl: compressed });
        setPhotoMsg('Foto keluarga berhasil disimpan secara lokal!');
        gameAudio.playSuccess();
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  };

  const handleSaveNewPin = () => {
    if (!/^\d{4}$/.test(newPin)) {
      setPinSavedMsg('PIN harus berupa 4 angka.');
      return;
    }
    onUpdateState({ ...saveState, parentPin: newPin });
    setNewPin('');
    setPinSavedMsg('PIN orang tua berhasil diperbarui!');
    gameAudio.playSuccess();
  };

  // LOCKED: PARENT PIN GATE
  if (!unlocked) {
    return (
      <div className="w-full h-full flex flex-col bg-gradient-to-b from-slate-100 to-white">
        <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200">
          <button
            type="button"
            onClick={() => {
              gameAudio.playTap();
              onBack();
            }}
            className="min-w-[44px] min-h-[44px] rounded-2xl bg-slate-100 text-slate-800 flex items-center justify-center cursor-pointer"
            aria-label="Kembali"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="font-display text-lg font-bold text-slate-900">AREA ORANG TUA</h1>
          <div className="w-11" />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="w-16 h-16 rounded-3xl bg-sky-100 text-sky-700 flex items-center justify-center mb-3">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900">Masukkan PIN Orang Tua</h2>
          <p className="text-xs font-bold text-slate-500 mt-1">
            Melindungi pengaturan usia, foto keluarga, dan progres anak.
          </p>
          <p className="text-[11px] font-extrabold text-sky-700 mt-1">
            PIN bawaan awal: 1234
          </p>

          {/* 4 PIN Dots */}
          <div className="flex items-center justify-center gap-3 my-5">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-5 h-5 rounded-full border-2 transition-all ${
                  pinError
                    ? 'bg-rose-400 border-rose-500 animate-gentle-wiggle'
                    : i < pinInput.length
                      ? 'bg-sky-600 border-sky-600 scale-110'
                      : 'bg-white border-slate-300'
                }`}
              />
            ))}
          </div>

          {pinError && (
            <p className="text-xs font-extrabold text-rose-600 mb-2">
              PIN belum sesuai, silakan coba lagi.
            </p>
          )}

          {/* Numeric Keypad */}
          <div className="grid grid-cols-3 gap-2.5 w-full max-w-[260px]">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => handleDigit(d)}
                className="btn-3d h-14 rounded-2xl bg-white border-2 border-slate-200 border-b-4 font-display text-2xl font-bold text-slate-800 shadow-sm cursor-pointer active:bg-sky-50"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                gameAudio.playTap();
                setPinInput('');
              }}
              className="btn-3d h-14 rounded-2xl bg-slate-100 border-2 border-slate-200 text-xs font-extrabold text-slate-600 cursor-pointer"
            >
              Hapus
            </button>
            <button
              type="button"
              onClick={() => handleDigit('0')}
              className="btn-3d h-14 rounded-2xl bg-white border-2 border-slate-200 border-b-4 font-display text-2xl font-bold text-slate-800 shadow-sm cursor-pointer active:bg-sky-50"
            >
              0
            </button>
            <button
              type="button"
              onClick={() => {
                gameAudio.playTap();
                setPinInput((p) => p.slice(0, -1));
              }}
              className="btn-3d h-14 rounded-2xl bg-slate-100 border-2 border-slate-200 text-xs font-extrabold text-slate-600 cursor-pointer"
            >
              Mundur
            </button>
          </div>
        </div>
      </div>
    );
  }

  // UNLOCKED: FULL PARENT SETTINGS
  const ageOptions: AgeGroup[] = ['2-3', '3-4', '4-5', '5-6'];

  return (
    <div className="w-full h-full flex flex-col bg-slate-50">
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200 shrink-0">
        <button
          type="button"
          onClick={() => {
            gameAudio.playTap();
            onBack();
          }}
          className="min-w-[44px] min-h-[44px] rounded-2xl bg-slate-100 text-slate-800 flex items-center justify-center cursor-pointer"
          aria-label="Kembali"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="text-center">
          <h1 className="font-display text-lg font-bold text-slate-900">PENGATURAN ORANG TUA</h1>
          <p className="text-[11px] font-bold text-emerald-700 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Terlindungi PIN · Mode Offline Aman</span>
          </p>
        </div>
        <div className="w-11" />
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* 1. Pilihan Usia Anak */}
        <section className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm space-y-2.5">
          <h2 className="font-display text-base font-bold text-slate-900">Pilihan Usia Anak</h2>
          <div className="grid grid-cols-2 gap-2">
            {ageOptions.map((age) => {
              const active = saveState.ageGroup === age;
              return (
                <button
                  key={age}
                  type="button"
                  onClick={() => {
                    gameAudio.playTap();
                    onUpdateState({ ...saveState, ageGroup: age });
                  }}
                  className={`min-h-[48px] rounded-2xl px-3 py-2 border-2 text-left cursor-pointer transition-all ${
                    active
                      ? 'bg-sky-50 border-sky-500 text-sky-950'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold">{AGE_LABELS[age].label}</span>
                    {active && <Check className="w-4 h-4 text-sky-600" />}
                  </div>
                </button>
              );
            })}
          </div>
          <p className="text-xs font-semibold text-slate-600 bg-slate-50 rounded-xl p-2.5 border border-slate-200">
            {AGE_LABELS[saveState.ageGroup].desc}
          </p>
        </section>

        {/* 2. Pengaturan Audio */}
        <section className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-display text-base font-bold text-slate-900">Audio & Musik</h2>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Music className="w-5 h-5 text-sky-600" />
              <span className="text-sm font-bold text-slate-800">Musik Latar Ceria</span>
            </div>
            <button
              type="button"
              onClick={() => {
                const nextMusic = !saveState.musicEnabled;
                onUpdateState({ ...saveState, musicEnabled: nextMusic });
                if (nextMusic) gameAudio.startMusic();
                else gameAudio.stopMusic();
              }}
              className={`min-w-[64px] h-9 rounded-full px-3 text-xs font-extrabold cursor-pointer transition-colors ${
                saveState.musicEnabled
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {saveState.musicEnabled ? 'NYALA' : 'MATI'}
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Volume2 className="w-5 h-5 text-amber-600" />
              <span className="text-sm font-bold text-slate-800">Narasi Suara Indonesia</span>
            </div>
            <button
              type="button"
              onClick={() =>
                onUpdateState({ ...saveState, voiceEnabled: !saveState.voiceEnabled })
              }
              className={`min-w-[64px] h-9 rounded-full px-3 text-xs font-extrabold cursor-pointer transition-colors ${
                saveState.voiceEnabled
                  ? 'bg-emerald-500 text-white'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {saveState.voiceEnabled ? 'NYALA' : 'MATI'}
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-1">
              <span>Volume Suara</span>
              <span className="tabular-nums">{Math.round(saveState.soundVolume * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={saveState.soundVolume}
              onChange={(e) =>
                onUpdateState({ ...saveState, soundVolume: Number(e.target.value) })
              }
              className="w-full accent-sky-600 h-2 cursor-pointer"
            />
          </div>
        </section>

        {/* 3. Foto Keluarga Lokal */}
        <section className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm space-y-3">
          <h2 className="font-display text-base font-bold text-slate-900">
            Foto Keluarga (Splash Screen)
          </h2>
          <p className="text-xs font-semibold text-slate-600">
            Disimpan dan diproses 100% lokal di perangkat tanpa mengubah wajah dan tanpa unggah ke internet.
          </p>

          <div className="flex items-center gap-3">
            <img
              src={saveState.familyPhotoDataUrl || GAME_ASSETS.splashFamilyDefault}
              alt="Preview Foto Keluarga"
              className="w-16 h-20 rounded-xl object-cover border border-slate-200 shrink-0"
            />
            <div className="flex-1 space-y-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full min-h-[44px] rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold flex items-center justify-center gap-2 px-3 cursor-pointer"
              >
                <ImagePlus className="w-4 h-4" />
                <span>Pilih Foto Keluarga</span>
              </button>

              {saveState.familyPhotoDataUrl && (
                <button
                  type="button"
                  onClick={() => {
                    onUpdateState({ ...saveState, familyPhotoDataUrl: null });
                    setPhotoMsg('Foto dikembalikan ke foto keluarga awal.');
                  }}
                  className="w-full min-h-[38px] rounded-xl bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Pakai Foto Bawaan</span>
                </button>
              )}
            </div>
          </div>
          {photoMsg && <p className="text-xs font-bold text-emerald-700">{photoMsg}</p>}
        </section>

        {/* 4. Ubah PIN Orang Tua */}
        <section className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm space-y-2.5">
          <h2 className="font-display text-base font-bold text-slate-900 flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-slate-600" />
            <span>Ubah PIN Orang Tua</span>
          </h2>
          <div className="flex gap-2">
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={newPin}
              onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
              placeholder="PIN baru (4 angka)"
              className="flex-1 min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm font-bold text-slate-900"
            />
            <button
              type="button"
              onClick={handleSaveNewPin}
              className="min-h-[44px] px-4 rounded-xl bg-slate-800 text-white text-xs font-extrabold cursor-pointer"
            >
              Simpan PIN
            </button>
          </div>
          {pinSavedMsg && <p className="text-xs font-bold text-sky-700">{pinSavedMsg}</p>}
        </section>

        {/* 5. Pasang Offline PWA */}
        <section className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm space-y-2.5">
          <h2 className="font-display text-base font-bold text-slate-900">Mode Offline & Instalasi</h2>
          <PWAInstallButton />
        </section>

        {/* 6. Reset Progres */}
        <section className="bg-white rounded-3xl p-4 border border-rose-200 shadow-sm space-y-2.5">
          <h2 className="font-display text-base font-bold text-rose-900">Reset Progres Bermain</h2>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="w-full min-h-[44px] rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Hapus Bintang & Ulangi dari Awal</span>
            </button>
          ) : (
            <div className="space-y-2">
              <p className="text-xs font-bold text-rose-700">
                Yakin ingin menghapus seluruh bintang, lencana, dan level terbuka?
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[42px] rounded-xl bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                    gameAudio.playTap();
                  }}
                  className="min-h-[42px] rounded-xl bg-rose-600 text-white text-xs font-extrabold cursor-pointer"
                >
                  Ya, Reset
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
