import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Star, Volume2 } from 'lucide-react';
import { gameAudio, getRandomPraise } from '../game/audio.ts';
import { BADGES, COLLECTIBLES, generateMissionQuestions, getWorldById } from '../game/data.ts';
import type {
  AgeGroup,
  AnswerOption,
  CharacterId,
  MatchPair,
  MissionQuestion,
  WorldId,
} from '../game/types.ts';
import {
  CartoonCharacter,
  ItemSvgIcon,
  PuzzlePieceArt,
  VisualTokenView,
} from './IllustrationArt.tsx';

interface GameplayScreenProps {
  worldId: WorldId;
  levelNumber: number;
  ageGroup: AgeGroup;
  onExit: () => void;
  onMissionComplete: (result: {
    worldId: WorldId;
    levelNumber: number;
    starsEarned: number;
    correctCount: number;
    attemptCount: number;
    badgeId: string;
    unlockCharacterId?: CharacterId;
  }) => void;
  onNextLevel: (worldId: WorldId, nextLevelNumber: number) => void;
}

type Phase = 'INTRO' | 'QUESTION' | 'VICTORY';

interface MatchCard {
  uid: string;
  pairId: string;
  pair: MatchPair;
  matched: boolean;
}

function shuffleArr<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const GameplayScreen: React.FC<GameplayScreenProps> = ({
  worldId,
  levelNumber,
  ageGroup,
  onExit,
  onMissionComplete,
  onNextLevel,
}) => {
  const world = getWorldById(worldId);
  const level = world.levels.find((l) => l.levelNumber === levelNumber) || world.levels[0];

  const questions = useMemo(
    () => generateMissionQuestions(worldId, levelNumber, ageGroup),
    [worldId, levelNumber, ageGroup]
  );

  const [phase, setPhase] = useState<Phase>('INTRO');
  const [qIndex, setQIndex] = useState(0);
  const [charMood, setCharMood] = useState<'idle' | 'walk' | 'jump' | 'talk'>('walk');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'hint' | null;
    text: string;
  }>({ type: null, text: '' });
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptCount, setAttemptCount] = useState(0);
  const [earnedStars, setEarnedStars] = useState(3);
  const [lockedInput, setLockedInput] = useState(false);

  // Interactive mini-game states
  // 1. Count-tap
  const [tappedIndices, setTappedIndices] = useState<number[]>([]);
  // 2. Match-pairs
  const [matchCards, setMatchCards] = useState<MatchCard[]>([]);
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  // 3. Puzzle
  const [puzzleOrder, setPuzzleOrder] = useState<number[]>([2, 0, 3, 1]);
  const [selectedPieceSlot, setSelectedPieceSlot] = useState<number | null>(null);

  const currentQ: MissionQuestion | undefined = questions[qIndex];

  // Reset mission whenever level changes
  useEffect(() => {
    setPhase('INTRO');
    setQIndex(0);
    setCorrectCount(0);
    setAttemptCount(0);
    setFeedback({ type: null, text: '' });
    setLockedInput(false);
    setCharMood('walk');
    const walkTimer = window.setTimeout(() => {
      setCharMood('talk');
      gameAudio.speak(level.introNarration, () => setCharMood('idle'));
    }, 550);
    return () => {
      clearTimeout(walkTimer);
      gameAudio.stopSpeech();
    };
  }, [worldId, levelNumber, level.introNarration]);

  // Setup mini-game question whenever qIndex or phase === 'QUESTION' changes
  useEffect(() => {
    if (phase !== 'QUESTION' || !currentQ) return;
    setFeedback({ type: null, text: '' });
    setLockedInput(false);
    setTappedIndices([]);
    setFlippedUids([]);
    setSelectedPieceSlot(null);

    if (currentQ.mode === 'match_pairs' && currentQ.pairs) {
      const doubled = [...currentQ.pairs, ...currentQ.pairs].map((p, idx) => ({
        uid: `${p.id}-${idx}`,
        pairId: p.id,
        pair: p,
        matched: false,
      }));
      setMatchCards(shuffleArr(doubled));
    }

    if (currentQ.mode === 'puzzle') {
      // Ensure it starts scrambled (not already solved [0,1,2,3])
      const scrambledOptions = [
        [2, 0, 3, 1],
        [1, 3, 0, 2],
        [3, 1, 2, 0],
      ];
      setPuzzleOrder(scrambledOptions[qIndex % scrambledOptions.length]);
    }

    setCharMood('talk');
    if (currentQ.soundAnimal) {
      gameAudio.playAnimalSound(currentQ.soundAnimal);
      window.setTimeout(() => {
        gameAudio.speak(currentQ.narrationText, () => setCharMood('idle'));
      }, 650);
    } else {
      gameAudio.speak(currentQ.narrationText, () => setCharMood('idle'));
    }
  }, [phase, qIndex, currentQ]);

  const advanceQuestion = (nextCorrect: number, nextAttempts: number) => {
    if (qIndex + 1 < questions.length) {
      setQIndex((prev) => prev + 1);
    } else {
      const accuracy = nextAttempts > 0 ? nextCorrect / nextAttempts : 1;
      const stars = accuracy >= 0.85 ? 3 : accuracy >= 0.55 ? 2 : 1;
      setEarnedStars(stars);
      setPhase('VICTORY');
      setCharMood('jump');
      gameAudio.playLevelComplete();
      gameAudio.speak(
        `Luar biasa! Kamu menyelesaikan misi ${level.title} dan mendapat ${stars} bintang emas!`
      );
      onMissionComplete({
        worldId,
        levelNumber,
        starsEarned: stars,
        correctCount: nextCorrect,
        attemptCount: nextAttempts,
        badgeId: level.badgeId,
        unlockCharacterId: level.unlockCharacterId,
      });
    }
  };

  const handleCorrectStep = (customPraise?: string) => {
    setLockedInput(true);
    const nextCorrect = correctCount + 1;
    const nextAttempts = attemptCount + 1;
    setCorrectCount(nextCorrect);
    setAttemptCount(nextAttempts);

    const praise = customPraise || getRandomPraise();
    setCharMood('jump');
    setFeedback({ type: 'success', text: praise });
    gameAudio.playSuccess();
    gameAudio.speak(praise);

    window.setTimeout(() => {
      advanceQuestion(nextCorrect, nextAttempts);
    }, 1450);
  };

  const handleWrongChoice = () => {
    if (!currentQ) return;
    setAttemptCount((prev) => prev + 1);
    gameAudio.playGentleRetry();
    setCharMood('talk');
    setFeedback({ type: 'hint', text: currentQ.hintText });
    gameAudio.speak(currentQ.hintText, () => setCharMood('idle'));
  };

  const handleOptionTap = (opt: AnswerOption) => {
    if (lockedInput) return;
    gameAudio.unlock();
    if (opt.isCorrect) {
      handleCorrectStep();
    } else {
      handleWrongChoice();
    }
  };

  const handleCountItemTap = (idx: number) => {
    if (lockedInput || !currentQ || tappedIndices.includes(idx)) return;
    gameAudio.unlock();
    const nextTapped = [...tappedIndices, idx];
    setTappedIndices(nextTapped);
    const num = nextTapped.length;
    gameAudio.playPop(num);
    gameAudio.speak(String(num));

    if (num >= (currentQ.targetCount || 1)) {
      window.setTimeout(() => {
        handleCorrectStep(`Hore! Jumlahnya ada ${num}!`);
      }, 450);
    }
  };

  const handleMatchCardTap = (card: MatchCard) => {
    if (lockedInput || card.matched || flippedUids.includes(card.uid) || flippedUids.length >= 2) {
      return;
    }
    gameAudio.unlock();
    if (card.pair.soundAnimal) {
      gameAudio.playAnimalSound(card.pair.soundAnimal);
    } else {
      gameAudio.playPop(2);
    }

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      const first = matchCards.find((c) => c.uid === nextFlipped[0]);
      const second = matchCards.find((c) => c.uid === nextFlipped[1]);
      setAttemptCount((prev) => prev + 1);

      if (first && second && first.pairId === second.pairId) {
        gameAudio.playSuccess();
        const updated = matchCards.map((c) =>
          c.pairId === first.pairId ? { ...c, matched: true } : c
        );
        setMatchCards(updated);
        setFlippedUids([]);
        setFeedback({ type: 'success', text: `Cocok! Itu ${first.pair.label}!` });
        gameAudio.speak(`Cocok! Itu ${first.pair.label}!`);

        if (updated.every((c) => c.matched)) {
          window.setTimeout(() => {
            handleCorrectStep('Hebat! Semua pasangan berhasil dicocokkan!');
          }, 700);
        }
      } else {
        gameAudio.playGentleRetry();
        setFeedback({ type: 'hint', text: 'Belum sama, ayo coba balik kartu lainnya!' });
        window.setTimeout(() => {
          setFlippedUids([]);
        }, 780);
      }
    }
  };

  const handlePuzzleTap = (slotIndex: number) => {
    if (lockedInput) return;
    gameAudio.unlock();
    gameAudio.playTap();

    if (selectedPieceSlot === null) {
      setSelectedPieceSlot(slotIndex);
      return;
    }
    if (selectedPieceSlot === slotIndex) {
      setSelectedPieceSlot(null);
      return;
    }

    const nextOrder = [...puzzleOrder];
    const tmp = nextOrder[selectedPieceSlot];
    nextOrder[selectedPieceSlot] = nextOrder[slotIndex];
    nextOrder[slotIndex] = tmp;
    setPuzzleOrder(nextOrder);
    setSelectedPieceSlot(null);
    setAttemptCount((prev) => prev + 1);

    if (nextOrder.every((val, idx) => val === idx)) {
      handleCorrectStep('Hore! Gambarnya sudah tersusun rapi!');
    }
  };

  const replayPromptAudio = () => {
    if (!currentQ) return;
    gameAudio.unlock();
    setCharMood('talk');
    if (currentQ.soundAnimal) {
      gameAudio.playAnimalSound(currentQ.soundAnimal);
      window.setTimeout(() => {
        gameAudio.speak(currentQ.narrationText, () => setCharMood('idle'));
      }, 650);
    } else {
      gameAudio.speak(currentQ.narrationText, () => setCharMood('idle'));
    }
  };

  const unlockedBadge = BADGES.find((b) => b.id === level.badgeId);
  const unlockedChar = level.unlockCharacterId
    ? COLLECTIBLES.find((c) => c.id === level.unlockCharacterId)
    : undefined;

  return (
    <div className={`w-full h-full flex flex-col ${world.cardBg} relative overflow-hidden`}>
      {/* Top Gameplay HUD */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/90 border-b-2 border-slate-200/80 shrink-0 z-10">
        <button
          type="button"
          onClick={() => {
            gameAudio.stopSpeech();
            gameAudio.playTap();
            onExit();
          }}
          className="min-w-[44px] min-h-[44px] rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
          aria-label="Keluar Misi"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>

        <div className="text-center px-2">
          <p className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wide">
            {world.name} · Misi {levelNumber}
          </p>
          <div className="flex items-center justify-center gap-1.5 mt-1">
            {questions.map((_, idx) => (
              <div
                key={idx}
                className={`h-2.5 rounded-full transition-all ${
                  idx < qIndex || phase === 'VICTORY'
                    ? 'w-6 bg-emerald-500'
                    : idx === qIndex && phase === 'QUESTION'
                      ? 'w-8 bg-amber-400'
                      : 'w-4 bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={replayPromptAudio}
          className={`min-w-[44px] min-h-[44px] rounded-2xl ${world.buttonBg} text-white flex items-center justify-center shadow cursor-pointer active:scale-95 transition-transform`}
          aria-label="Dengar Suara"
        >
          <Volume2 className="w-6 h-6" />
        </button>
      </div>

      {/* PHASE 1: MISSION BRIEFING */}
      {phase === 'INTRO' && (
        <div className="flex-1 flex flex-col items-center justify-between px-5 py-6 text-center">
          <div className="mt-2">
            <span className="inline-block px-3 py-1 rounded-full bg-white text-xs font-extrabold text-slate-700 border border-slate-200 shadow-sm">
              {level.topicTag}
            </span>
            <h1 className="font-display text-3xl font-bold text-slate-900 mt-3 leading-tight">
              {level.title}
            </h1>
            <p className="text-sm font-bold text-slate-600 mt-1">{level.subtitle}</p>
          </div>

          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col items-center my-auto"
          >
            <CartoonCharacter id={level.guide} mood={charMood} className="w-36 h-36" />
            <div className="mt-3 bg-white rounded-3xl p-4 shadow-md border-2 border-slate-200 max-w-[300px]">
              <p className="text-sm font-bold text-slate-800 leading-relaxed">
                "{level.introNarration}"
              </p>
            </div>
          </motion.div>

          <button
            type="button"
            onClick={() => {
              gameAudio.unlock();
              gameAudio.playSuccess();
              setPhase('QUESTION');
            }}
            className={`btn-3d w-full min-h-[60px] rounded-3xl ${world.buttonBg} border-b-[5px] border-black/25 text-white font-display text-2xl font-bold shadow-xl flex items-center justify-center gap-3 cursor-pointer`}
          >
            <span>AYO MULAI!</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* PHASE 2: ACTIVE GAMEPLAY */}
      {phase === 'QUESTION' && currentQ && (
        <div className="flex-1 flex flex-col justify-between px-4 py-3 overflow-y-auto gap-3">
          {/* Character + Speech Prompt */}
          <div className="flex items-center gap-3 bg-white rounded-3xl p-3 shadow-sm border-2 border-white shrink-0">
            <CartoonCharacter id={level.guide} mood={charMood} className="w-16 h-16 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-display text-lg font-bold text-slate-900 leading-snug">
                {currentQ.promptText}
              </p>
              <button
                type="button"
                onClick={replayPromptAudio}
                className="mt-1 inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-700 hover:text-sky-900 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>{currentQ.soundAnimal ? 'Putar Suara Lagi' : 'Dengar Lagi'}</span>
              </button>
            </div>
          </div>

          {/* Optional Prompt Visual (e.g., counting picture, addition, letter, pattern) */}
          {currentQ.promptVisual && (
            <div className="bg-white/95 rounded-3xl p-3 border-2 border-slate-200/80 shadow-sm flex flex-col items-center justify-center shrink-0">
              <VisualTokenView token={currentQ.promptVisual} size="lg" />
            </div>
          )}

          {/* Mini-Game Mode 1: Choice Cards */}
          {currentQ.mode === 'choice' && currentQ.options && (
            <div
              className={`grid gap-3 my-auto ${
                currentQ.options.length <= 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2'
              }`}
            >
              {currentQ.options.map((opt) => (
                <motion.button
                  key={opt.id}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleOptionTap(opt)}
                  className="btn-3d bg-white rounded-3xl p-4 border-2 border-slate-200 border-b-[5px] border-b-slate-300 shadow-md flex flex-col items-center justify-center gap-2 min-h-[120px] cursor-pointer hover:border-sky-300"
                >
                  <VisualTokenView token={opt.visual} size="md" />
                  <span className="font-display text-lg font-bold text-slate-900 text-center">
                    {opt.label}
                  </span>
                </motion.button>
              ))}
            </div>
          )}

          {/* Mini-Game Mode 2: Interactive Tap-to-Count */}
          {currentQ.mode === 'count_tap' && (
            <div className="my-auto bg-white rounded-3xl p-4 border-2 border-amber-200 shadow-sm">
              <div className="flex flex-wrap items-center justify-center gap-3">
                {Array.from({ length: currentQ.targetCount || 1 }).map((_, idx) => {
                  const isTapped = tappedIndices.includes(idx);
                  const orderNum = tappedIndices.indexOf(idx) + 1;
                  return (
                    <motion.button
                      key={idx}
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleCountItemTap(idx)}
                      className={`relative w-18 h-18 rounded-2xl border-2 flex items-center justify-center cursor-pointer transition-all ${
                        isTapped
                          ? 'bg-emerald-100 border-emerald-400 scale-95'
                          : 'bg-amber-50 border-amber-300 shadow-sm animate-float-slow'
                      }`}
                    >
                      <ItemSvgIcon
                        itemKey={currentQ.countItemKey || 'apel'}
                        className="w-12 h-12"
                      />
                      {isTapped && (
                        <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-emerald-500 text-white font-display text-sm font-bold flex items-center justify-center shadow">
                          {orderNum}
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
              <p className="mt-4 text-center font-display text-xl font-bold text-amber-900 tabular-nums">
                Terhitung: {tappedIndices.length} / {currentQ.targetCount}
              </p>
            </div>
          )}

          {/* Mini-Game Mode 3: Match Pairs */}
          {currentQ.mode === 'match_pairs' && (
            <div className="my-auto grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {matchCards.map((card) => {
                const isRevealed = card.matched || flippedUids.includes(card.uid);
                return (
                  <motion.button
                    key={card.uid}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleMatchCardTap(card)}
                    className={`min-h-[96px] rounded-2xl border-2 p-2 flex flex-col items-center justify-center cursor-pointer transition-all ${
                      card.matched
                        ? 'bg-emerald-100 border-emerald-400'
                        : isRevealed
                          ? 'bg-white border-sky-400 shadow-md'
                          : `bg-gradient-to-b ${world.accentGradient} border-white shadow-md text-white`
                    }`}
                  >
                    {isRevealed ? (
                      <>
                        <VisualTokenView token={card.pair.visual} size="sm" />
                        <span className="text-[11px] font-extrabold text-slate-800 mt-1">
                          {card.pair.label}
                        </span>
                      </>
                    ) : (
                      <Star className="w-8 h-8 text-white/90 fill-white/40" />
                    )}
                  </motion.button>
                );
              })}
            </div>
          )}

          {/* Mini-Game Mode 4: Interactive 4-Piece Space Puzzle */}
          {currentQ.mode === 'puzzle' && (
            <div className="my-auto flex flex-col items-center gap-3">
              <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-2xl border border-indigo-200 shadow-sm">
                <span className="text-xs font-bold text-indigo-900">
                  Sentuh 2 kotak untuk menukar posisi!
                </span>
              </div>

              <div className="w-60 h-60 grid grid-cols-2 gap-1.5 p-2 bg-indigo-950 rounded-3xl shadow-xl border-4 border-white">
                {puzzleOrder.map((pieceIdx, slotIdx) => {
                  const isSelected = selectedPieceSlot === slotIdx;
                  const isCorrectSpot = pieceIdx === slotIdx;
                  return (
                    <button
                      key={slotIdx}
                      type="button"
                      onClick={() => handlePuzzleTap(slotIdx)}
                      className={`relative rounded-xl overflow-hidden cursor-pointer transition-transform ${
                        isSelected
                          ? 'ring-4 ring-yellow-400 scale-95 z-10'
                          : isCorrectSpot
                            ? 'ring-2 ring-emerald-400'
                            : 'ring-1 ring-white/30'
                      }`}
                    >
                      <PuzzlePieceArt
                        theme={currentQ.puzzleTheme || 'rocket'}
                        pieceIndex={pieceIdx}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Friendly Feedback Bar */}
          <div className="min-h-[54px] shrink-0">
            {feedback.type === 'success' && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="rounded-2xl bg-emerald-500 text-white px-4 py-3 font-display text-base font-bold text-center shadow-md flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>{feedback.text}</span>
              </motion.div>
            )}
            {feedback.type === 'hint' && (
              <motion.div
                initial={{ y: 6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="rounded-2xl bg-amber-100 border-2 border-amber-300 text-amber-950 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-center shadow-sm"
              >
                {feedback.text}
              </motion.div>
            )}
          </div>
        </div>
      )}

      {/* PHASE 3: VICTORY & REWARD CELEBRATION */}
      {phase === 'VICTORY' && (
        <div className="flex-1 flex flex-col items-center justify-between px-5 py-6 text-center bg-gradient-to-b from-amber-100 via-yellow-50 to-white">
          <div>
            <h1 className="font-display text-3xl font-bold text-amber-900">MISI SELESAI!</h1>
            <p className="text-sm font-bold text-amber-700 mt-1">{level.title}</p>
          </div>

          {/* 3 Animated Golden Stars */}
          <div className="flex items-center justify-center gap-3 my-2">
            {[1, 2, 3].map((s) => (
              <motion.div
                key={s}
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: s * 0.18, type: 'spring', stiffness: 260 }}
              >
                <Star
                  className={`w-16 h-16 ${
                    s <= earnedStars
                      ? 'text-amber-400 fill-amber-400 drop-shadow-md'
                      : 'text-slate-300 fill-slate-200'
                  }`}
                />
              </motion.div>
            ))}
          </div>

          <CartoonCharacter id={level.guide} mood="jump" className="w-28 h-28" />

          {/* Unlocked Badge / Character Rewards */}
          <div className="w-full space-y-2">
            {unlockedBadge && (
              <div className="bg-white rounded-2xl p-3 border-2 border-amber-300 shadow-sm flex items-center gap-3 text-left">
                <div
                  className={`w-11 h-11 rounded-xl ${unlockedBadge.color} text-white flex items-center justify-center shrink-0`}
                >
                  <Star className="w-6 h-6 fill-white" />
                </div>
                <div>
                  <p className="text-[11px] font-extrabold text-amber-600 uppercase">
                    Lencana Didapat
                  </p>
                  <p className="font-display text-base font-bold text-slate-900">
                    {unlockedBadge.title}
                  </p>
                </div>
              </div>
            )}

            {unlockedChar && (
              <div className="bg-white rounded-2xl p-3 border-2 border-sky-300 shadow-sm flex items-center gap-3 text-left">
                <CartoonCharacter id={unlockedChar.id} className="w-12 h-12 shrink-0" />
                <div>
                  <p className="text-[11px] font-extrabold text-sky-600 uppercase">
                    Karakter Baru Terbuka!
                  </p>
                  <p className="font-display text-base font-bold text-slate-900">
                    {unlockedChar.name}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Next Actions */}
          <div className="w-full flex flex-col gap-2.5 mt-2">
            {levelNumber < world.levels.length && (
              <button
                type="button"
                onClick={() => {
                  gameAudio.playSuccess();
                  onNextLevel(worldId, levelNumber + 1);
                }}
                className="btn-3d w-full min-h-[56px] rounded-2xl bg-gradient-to-b from-emerald-400 to-green-600 border-b-[5px] border-green-800 text-white font-display text-xl font-bold shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>MISI BERIKUTNYA</span>
                <ArrowRight className="w-6 h-6" />
              </button>
            )}

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  gameAudio.playTap();
                  setPhase('INTRO');
                  setQIndex(0);
                  setCorrectCount(0);
                  setAttemptCount(0);
                }}
                className="btn-3d min-h-[50px] rounded-2xl bg-amber-400 border-b-4 border-amber-600 text-amber-950 font-display text-base font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Main Lagi</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  gameAudio.playTap();
                  onExit();
                }}
                className="btn-3d min-h-[50px] rounded-2xl bg-sky-500 border-b-4 border-sky-700 text-white font-display text-base font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Pilih Level</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
