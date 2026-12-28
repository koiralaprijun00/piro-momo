// This file will consolidate game-specific React hooks. 
import { useState, useEffect, useCallback, useRef, startTransition } from 'react';
import type { Word, WordDifficulty } from './types'; // Updated path
import { initialWordList } from './data';
import { useGameState } from './context'; // Corrected path
import { useToast } from './hooks/use-toast'; // Corrected path to subdirectory
import type { SessionData } from './types';
import { STORAGE_KEYS, onSavedElsewhere, readSaved, savedNumber, writeSaved } from '@/lib/storage';

interface WordStats {
  id: number;
  correctCount: number;
  incorrectCount: number;
  lastSeen: Date;
  easeFactor: number;
  interval: number;
}

interface SpacedRepetitionState {
  wordStats: Map<number, WordStats>;
  nextReviewDate: Map<number, Date>;
}

const INITIAL_EASE_FACTOR = 2.5;
const MIN_EASE_FACTOR = 1.3;

export interface UseSpacedRepetitionProps {
  difficulty?: WordDifficulty;
}

/** The saved session, with damaged values replaced by empty ones. */
function readSession(): SessionData | null {
  const saved = readSaved<SessionData>(STORAGE_KEYS.vocabSession);
  if (!saved) return null;
  return {
    shownWordIds: Array.isArray(saved.shownWordIds) ? saved.shownWordIds : [],
    totalKnown: savedNumber(saved.totalKnown),
    totalUnknown: savedNumber(saved.totalUnknown),
    lastSessionDate: typeof saved.lastSessionDate === 'string' ? saved.lastSessionDate : new Date().toISOString(),
  };
}

/** The saved review schedule. Words with damaged entries are treated as new. */
function readStats(): SpacedRepetitionState {
  const saved = readSaved<{ wordStats: Record<string, WordStats>; nextReviewDate: Record<string, string> }>(
    STORAGE_KEYS.vocabStats
  );
  return {
    wordStats: new Map(
      Object.entries(saved?.wordStats ?? {})
        .filter(([, stats]) => stats && typeof stats === 'object')
        .map(([id, stats]) => [Number(id), { ...stats, lastSeen: new Date(stats.lastSeen) }])
    ),
    nextReviewDate: new Map(
      Object.entries(saved?.nextReviewDate ?? {})
        .map(([id, date]) => [Number(id), new Date(date)] as const)
        .filter(([, date]) => !Number.isNaN(date.getTime()))
    ),
  };
}

export function useSessionPersistence() {
  const [sessionData, setSessionData] = useState<SessionData | null>(readSession);

  // Follow progress made in another tab.
  useEffect(() => onSavedElsewhere(STORAGE_KEYS.vocabSession, () => setSessionData(readSession())), []);

  const updateSessionData = (newData: Partial<SessionData>) => {
    setSessionData(prev => {
      const updated = prev
        ? { ...prev, ...newData, lastSessionDate: new Date().toISOString() }
        : {
            shownWordIds: [],
            totalKnown: 0,
            totalUnknown: 0,
            lastSessionDate: new Date().toISOString(),
            ...newData,
          };

      writeSaved(STORAGE_KEYS.vocabSession, updated);

      return updated;
    });
  };

  const resetSessionData = (initialData?: Partial<SessionData>) => {
    const newSessionData = {
      shownWordIds: [],
      totalKnown: 0,
      totalUnknown: 0,
      lastSessionDate: new Date().toISOString(),
      ...initialData,
    };

    writeSaved(STORAGE_KEYS.vocabSession, newSessionData);

    setSessionData(newSessionData);
  };

  return {
    sessionData,
    updateSessionData,
    resetSessionData
  };
}

export function useSpacedRepetition({ difficulty }: UseSpacedRepetitionProps = {}) {
  const [state, setState] = useState<SpacedRepetitionState>(readStats);

  // Follow progress made in another tab.
  useEffect(() => onSavedElsewhere(STORAGE_KEYS.vocabStats, () => setState(readStats())), []);


  const calculateNextReview = (stats: WordStats, difficultyScore: number): WordStats => {
    const newEaseFactor = Math.max(
      MIN_EASE_FACTOR,
      stats.easeFactor + (0.1 - (5 - difficultyScore) * (0.08 + (5 - difficultyScore) * 0.02))
    );
    
    let newInterval;
    if (stats.correctCount === 0) {
      newInterval = 1;
    } else if (stats.correctCount === 1) {
      newInterval = 6;
    } else {
      newInterval = Math.ceil(stats.interval * newEaseFactor);
    }

    return {
      ...stats,
      easeFactor: newEaseFactor,
      interval: newInterval,
      lastSeen: new Date()
    };
  };

  const updateWordStats = (wordId: number, knewIt: boolean) => {
    setState(prev => {
      const currentStats = prev.wordStats.get(wordId) || {
        id: wordId,
        correctCount: 0,
        incorrectCount: 0,
        lastSeen: new Date(),
        easeFactor: INITIAL_EASE_FACTOR,
        interval: 1
      };

      const difficultyScore = knewIt ? 5 : 1;
      const newStats = calculateNextReview(currentStats, difficultyScore);
      
      if (knewIt) {
        newStats.correctCount++;
      } else {
        newStats.incorrectCount++;
      }

      const nextReview = new Date();
      nextReview.setDate(nextReview.getDate() + newStats.interval);

      const updatedState = {
        wordStats: new Map(prev.wordStats).set(wordId, newStats),
        nextReviewDate: new Map(prev.nextReviewDate).set(wordId, nextReview),
      };

      writeSaved(STORAGE_KEYS.vocabStats, {
        wordStats: Object.fromEntries(updatedState.wordStats),
        nextReviewDate: Object.fromEntries(updatedState.nextReviewDate),
      });

      return updatedState;
    });
  };

  const resetWordStats = () => {
    const cleared = { wordStats: new Map<number, WordStats>(), nextReviewDate: new Map<number, Date>() };
    setState(cleared);
    writeSaved(STORAGE_KEYS.vocabStats, { wordStats: {}, nextReviewDate: {} });
  };

  const shuffleArray = <T,>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const getFilteredWords = useCallback(() => {
    if (!difficulty) {
      return initialWordList;
    }
    return initialWordList.filter(word => word.difficulty === difficulty);
  }, [difficulty]);

  const getNextWord = useCallback(() => {
    const filteredWords = getFilteredWords();
    if (filteredWords.length === 0) {
      return null;
    }

    const now = new Date();
    
    const dueWords = filteredWords.filter(word => {
      const nextReview = state.nextReviewDate.get(word.id);
      return !nextReview || nextReview <= now;
    });

    if (dueWords.length === 0) {
      return null;
    }

    const newWords = dueWords.filter(word => !state.wordStats.has(word.id));
    const reviewWords = dueWords.filter(word => state.wordStats.has(word.id));

    let candidateWords: Word[];
    
    if (reviewWords.length > 0 && newWords.length > 0) {
      const reviewCount = Math.max(1, Math.floor(reviewWords.length * 0.7));
      const newCount = Math.max(1, Math.floor(newWords.length * 0.3));
      
      candidateWords = [
        ...shuffleArray(reviewWords).slice(0, reviewCount),
        ...shuffleArray(newWords).slice(0, newCount)
      ];
    } else {
      candidateWords = dueWords;
    }

    const shuffledCandidates = shuffleArray(candidateWords);
    return shuffledCandidates[Math.floor(Math.random() * shuffledCandidates.length)] || null;
  }, [state, getFilteredWords]); // Removed shuffleArray from deps as it's stable

  return {
    updateWordStats,
    resetWordStats,
    getNextWord,
    wordStats: state.wordStats
  };
}

export type SpacedRepetitionSystem = ReturnType<typeof useSpacedRepetition>; // Define and export here

export const useWordSelection = () => {
  const { state, actions, srSystem } = useGameState();
  const { toast } = useToast();

  const selectNextWord = useCallback(async () => { // Removed overrideTimerDuration as it was unused
    if (!state.sessionStarted) return; // The session was ended in the meantime.
    actions.selectNextWord(); // Sets loading state

    const nextWord = srSystem.getNextWord();

    if (!nextWord) {
      toast({ 
        title: "Session Complete!", 
        description: "You've reviewed all available words for this game mode." 
      });
      actions.endSession(state.knownWords);
      return;
    }

    actions.setCurrentWord(nextWord);
  }, [srSystem, actions, toast, state.knownWords, state.sessionStarted]);

  return selectNextWord;
};

export const useGameTimer = () => {
  const { state, actions } = useGameState();

  useEffect(() => {
    if (!state.isTimerRunning || state.timeLeft <= 0) return;

    const timerId = setTimeout(() => {
      actions.tick();
    }, 1000);

    return () => clearTimeout(timerId);
  }, [state.isTimerRunning, state.timeLeft, actions]);

  return {
    timeLeft: state.timeLeft,
    isRunning: state.isTimerRunning,
  };
};

export const useFinalAssessment = () => {
  const { state, actions, sessionData, updateSessionData, srSystem } = useGameState();
  const selectNextWord = useWordSelection(); // This will now call the local hook
  const busyRef = useRef(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // The next word is picked shortly after an answer. By then the answer has been recorded, so
  // use the newest version; an older one would think the word is still unanswered and ask it again.
  const latestSelectNextWord = useRef(selectNextWord);
  useEffect(() => {
    latestSelectNextWord.current = selectNextWord;
  });

  const finalAssessment = useCallback(
    (knewIt: boolean) => {
      if (!state.currentWord || busyRef.current || state.assessmentDone || !state.meaningsVisible) return;

      busyRef.current = true;
      setIsProcessing(true);

      srSystem.updateWordStats(state.currentWord.id, knewIt);

      const currentShownIds = sessionData?.shownWordIds || [];
      const wordId = state.currentWord.id;
      const updatedShownIds = currentShownIds.includes(wordId)
        ? currentShownIds
        : [...currentShownIds, wordId];

      updateSessionData({
        shownWordIds: updatedShownIds,
        totalKnown: (sessionData?.totalKnown || 0) + (knewIt ? 1 : 0),
        totalUnknown: (sessionData?.totalUnknown || 0) + (knewIt ? 0 : 1)
      });

      actions.finalizeAssessment(knewIt);

      setTimeout(() => {
        startTransition(() => {
          latestSelectNextWord.current();
        });
        busyRef.current = false;
        setIsProcessing(false);
      }, 200);
    },
    [
      state.currentWord,
      state.assessmentDone,
      state.meaningsVisible,
      srSystem,
      updateSessionData,
      sessionData,
      actions
    ]
  );

  return { finalAssessment, isProcessing };
};
