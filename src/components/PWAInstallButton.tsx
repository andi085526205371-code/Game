import React, { useEffect, useState } from 'react';
import { Download, Smartphone } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (isInstalled) {
    if (compact) return null;
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-3 py-2.5 text-xs font-bold text-emerald-800 flex items-center gap-2">
        <Smartphone className="w-4 h-4 shrink-0" />
        <span>Game sudah terpasang di HP Android untuk mode offline.</span>
      </div>
    );
  }

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
      return;
    }
    setShowGuide((prev) => !prev);
  };

  if (compact) {
    if (!deferredPrompt) return null;
    return (
      <button
        type="button"
        onClick={handleInstall}
        className="btn-3d w-full min-h-[44px] rounded-2xl bg-gradient-to-b from-cyan-500 to-sky-600 border-b-4 border-sky-800 text-white font-display text-sm font-bold flex items-center justify-center gap-2 px-3 shadow-sm cursor-pointer"
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>Pasang di HP Android (Offline)</span>
      </button>
    );
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleInstall}
        className="w-full min-h-[48px] rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display text-sm font-bold flex items-center justify-center gap-2 px-4 shadow-sm cursor-pointer"
      >
        <Download className="w-4 h-4" />
        <span>Pasang Aplikasi Offline di HP Android</span>
      </button>

      {showGuide && (
        <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3 text-xs font-semibold text-sky-900 space-y-1">
          <p className="font-extrabold">Cara Pasang di HP Android:</p>
          <p>1. Buka game ini di Google Chrome Android.</p>
          <p>2. Ketuk menu titik tiga (⋮) di kanan atas lalu pilih "Tambahkan ke layar utama" / "Instal aplikasi".</p>
          <p>3. Atau bangun file APK Android siap instal langsung dari folder android/ atau tab GitHub Actions.</p>
        </div>
      )}
    </div>
  );
};
