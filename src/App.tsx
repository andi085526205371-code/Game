import { useEffect, useState } from 'react';
import { gameAudio } from './game/audio.ts';
import {
  loadGameState,
  recordMissionCompletion,
  resetGameProgress,
  saveGameState,
} from './game/storage.ts';
import type { CharacterId, GameSaveState, GameScreen, WorldId } from './game/types.ts';
import { GameplayScreen } from './components/GameplayScreen.tsx';
import { LevelSelect } from './components/LevelSelect.tsx';
import { MainMenu } from './components/MainMenu.tsx';
import { RewardsScreen } from './components/RewardsScreen.tsx';
import { SettingsScreen } from './components/SettingsScreen.tsx';
import { SplashScreen } from './components/SplashScreen.tsx';
import { WorldSelect } from './components/WorldSelect.tsx';

export default function App() {
  const [saveState, setSaveState] = useState<GameSaveState>(() => loadGameState());
  const [screen, setScreen] = useState<GameScreen>('SPLASH');
  const [activeWorldId, setActiveWorldId] = useState<WorldId>(saveState.lastPlayed.worldId);
  const [activeLevelNumber, setActiveLevelNumber] = useState<number>(
    saveState.lastPlayed.levelNumber
  );

  // Keep audio engine synced with persisted user settings
  useEffect(() => {
    gameAudio.configure({
      musicEnabled: saveState.musicEnabled,
      voiceEnabled: saveState.voiceEnabled,
      volume: saveState.soundVolume,
    });
  }, [saveState.musicEnabled, saveState.voiceEnabled, saveState.soundVolume]);

  // Pause music cleanly if app goes to background
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        gameAudio.stopMusic();
        gameAudio.stopSpeech();
      } else if (screen !== 'SPLASH' && saveState.musicEnabled) {
        gameAudio.startMusic();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [screen, saveState.musicEnabled]);

  const handleUpdateState = (next: GameSaveState) => {
    setSaveState(next);
    saveGameState(next);
  };

  const handleToggleMusic = () => {
    const nextMusic = !saveState.musicEnabled;
    const next = { ...saveState, musicEnabled: nextMusic };
    handleUpdateState(next);
    if (nextMusic) {
      gameAudio.startMusic();
    } else {
      gameAudio.stopMusic();
    }
  };

  const handleStartLevel = (worldId: WorldId, levelNumber: number) => {
    setActiveWorldId(worldId);
    setActiveLevelNumber(levelNumber);
    handleUpdateState({
      ...saveState,
      lastPlayed: { worldId, levelNumber },
    });
    setScreen('PLAY');
  };

  const handleQuickContinue = () => {
    const worldId = saveState.lastPlayed.worldId || 'hutan';
    const maxUnlocked = saveState.unlockedLevels[worldId] || 1;
    const levelNumber = Math.min(saveState.lastPlayed.levelNumber || 1, maxUnlocked);
    handleStartLevel(worldId, levelNumber);
  };

  const handleMissionComplete = (result: {
    worldId: WorldId;
    levelNumber: number;
    starsEarned: number;
    correctCount: number;
    attemptCount: number;
    badgeId: string;
    unlockCharacterId?: CharacterId;
  }) => {
    const updated = recordMissionCompletion(saveState, result);
    setSaveState(updated);
  };

  return (
    <div className="min-h-[100dvh] w-full bg-gradient-to-br from-sky-200 via-emerald-100 to-amber-100 flex items-center justify-center sm:p-4">
      {/* 9:16 Portrait Mobile Viewport Container */}
      <main className="relative w-full h-[100dvh] sm:h-[min(94dvh,860px)] sm:w-auto sm:aspect-[9/16] sm:max-w-[440px] sm:rounded-[2.25rem] sm:border-[6px] sm:border-white sm:shadow-[0_24px_60px_rgba(14,116,144,0.22)] overflow-hidden bg-white">
        {screen === 'SPLASH' && (
          <SplashScreen
            familyPhotoDataUrl={saveState.familyPhotoDataUrl}
            onStart={() => setScreen('MENU')}
            onQuickWorld={(worldId) => {
              setActiveWorldId(worldId);
              setScreen('LEVELS');
            }}
          />
        )}

        {screen === 'MENU' && (
          <MainMenu
            totalStars={saveState.totalStars}
            ageGroup={saveState.ageGroup}
            musicEnabled={saveState.musicEnabled}
            onToggleMusic={handleToggleMusic}
            onNavigate={(nextScreen) => setScreen(nextScreen)}
            onQuickContinue={handleQuickContinue}
          />
        )}

        {screen === 'WORLDS' && (
          <WorldSelect
            saveState={saveState}
            onBack={() => setScreen('MENU')}
            onSelectWorld={(worldId) => {
              setActiveWorldId(worldId);
              setScreen('LEVELS');
            }}
          />
        )}

        {screen === 'LEVELS' && (
          <LevelSelect
            worldId={activeWorldId}
            saveState={saveState}
            onBack={() => setScreen('WORLDS')}
            onStartLevel={handleStartLevel}
          />
        )}

        {screen === 'PLAY' && (
          <GameplayScreen
            worldId={activeWorldId}
            levelNumber={activeLevelNumber}
            ageGroup={saveState.ageGroup}
            onExit={() => setScreen('LEVELS')}
            onMissionComplete={handleMissionComplete}
            onNextLevel={handleStartLevel}
          />
        )}

        {screen === 'REWARDS' && (
          <RewardsScreen saveState={saveState} onBack={() => setScreen('MENU')} />
        )}

        {screen === 'SETTINGS' && (
          <SettingsScreen
            saveState={saveState}
            onUpdateState={handleUpdateState}
            onResetProgress={() => {
              const reset = resetGameProgress(saveState);
              setSaveState(reset);
            }}
            onBack={() => setScreen('MENU')}
          />
        )}
      </main>
    </div>
  );
}
