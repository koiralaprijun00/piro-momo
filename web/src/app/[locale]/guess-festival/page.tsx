"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react';
import { useTranslations, useLocale } from "next-intl";
import { getFestivalsByLocale } from "@/app/data/guess-festival/getFestivals"; // Import utility
import { Festival } from "@/app/data/guess-festival/festival"; // Import Festival type
import AdSenseGoogle from "@/components/AdSenseGoogle";
import GameButton from "@/components/ui/GameButton";
import { Check, Flame, Sparkles, X } from "lucide-react";
import {
  festivalReducer,
  initialFestivalState,
  pickNextFestivalId,
  type FestivalMode,
  type Round,
} from "@/lib/games/festival";
import { STORAGE_KEYS, savedNumber, savedStrings, type SavedGuessFestival } from "@/lib/storage";
import { useSavedGame } from "@/hooks/useSavedGame";
import { shareOrCopy } from "@/lib/share";

// QuizSection Component
interface QuizSectionProps {
  currentFestival: Festival;
  isAnswered: boolean;
  options: string[];
  guess: string | null;
  handleGuess: (option: string) => void;
  questionRef: React.Ref<HTMLHeadingElement>;
  optionsRef: React.Ref<HTMLHeadingElement>;
}

const QuizSection: React.FC<QuizSectionProps> = ({
  currentFestival,
  isAnswered,
  options,
  guess,
  handleGuess,
  questionRef,
  optionsRef,
}) => {
  const t = useTranslations("Translations");

  return (
    <div>
      <h2
        ref={questionRef}
        tabIndex={-1}
        className="text-xl md:text-2xl font-lora mb-4 outline-none"
        style={{ scrollMarginTop: "calc(var(--nav-height, 0px) + 1rem)" }}
      >
        {currentFestival.question}
      </h2>

      <h3
        ref={optionsRef}
        className="text-md mb-3"
        style={{ scrollMarginTop: "calc(var(--nav-height, 0px) + 1rem)" }}
      >
        {t("yourOptions")}:
      </h3>
      {isAnswered ? (
        // The choices stay in place after a guess, so the player can compare them.
        <ul className="space-y-2">
          {options.map((option) => {
            const isRight = option === currentFestival.name;
            const isWrongPick = option === guess && !isRight;
            return (
              <li
                key={option}
                className={`flex items-center justify-between gap-3 rounded-lg border py-2 px-4 ${
                  isRight
                    ? "bg-green-100 border-green-600 text-green-900 font-semibold"
                    : isWrongPick
                      ? "bg-red-100 border-red-600 text-red-900 font-semibold"
                      : "bg-gray-50 border-gray-200 text-gray-600"
                }`}
              >
                <span>{option}</span>
                {(isRight || isWrongPick) && (
                  <span className="flex flex-shrink-0 items-center gap-1 text-sm">
                    {isRight ? t("correctAnswer") : t("yourAnswer")}
                    {isRight ? (
                      <Check className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <X className="w-4 h-4" aria-hidden="true" />
                    )}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="space-y-2">
          {options.map((option) => (
            <GameButton
              key={option}
              onClick={() => handleGuess(option)}
              type="neutral"
              fullWidth
              className="text-left justify-start"
            >
              {option}
            </GameButton>
          ))}
        </div>
      )}
    </div>
  );
};

// AnswerReveal Component: the result, then the fact, then the way on.
interface AnswerRevealProps {
  isCorrect: boolean;
  feedback: string;
  currentFestival: Festival;
  handleNextFestival: () => void;
  sectionRef: React.Ref<HTMLDivElement>;
  resultRef: React.Ref<HTMLHeadingElement>;
}

const AnswerReveal: React.FC<AnswerRevealProps> = ({
  isCorrect,
  feedback,
  currentFestival,
  handleNextFestival,
  sectionRef,
  resultRef,
}) => {
  const t = useTranslations("Translations");

  return (
    // The bottom scroll margin keeps Next clear of the fixed footer on phones.
    <div ref={sectionRef} className="mt-4 scroll-mb-16 md:scroll-mb-4">
      <h3
        ref={resultRef}
        tabIndex={-1}
        className={`px-4 py-3 rounded-lg mb-3 text-lg font-bold outline-none ${
          isCorrect ? "bg-green-100 text-green-900" : "bg-red-100 text-red-900"
        }`}
      >
        {feedback}
      </h3>
      <p className="text-md leading-7 mb-4">{currentFestival.fact}</p>
      <GameButton onClick={handleNextFestival} type="primary">
        {t("nextFestival")}
      </GameButton>
    </div>
  );
};

// Mobile Footer Component
const MobileFooter: React.FC<{
  gameMode: "standard" | "timed";
  switchGameMode: (mode: "standard" | "timed") => void;
  restartGame: () => void;
}> = ({ gameMode, switchGameMode, restartGame }) => {
  const t = useTranslations("Translations");

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 z-10">
      <div className="flex justify-between items-center">
        <div className="flex gap-1">
          <GameButton
            type={gameMode === "standard" ? "grayNeutral" : "neutral"}
            onClick={() => switchGameMode("standard")}
            size="sm"
            className="py-1 text-xs rounded-md"
          >
            {t("games.guessFestival.Standard")}
          </GameButton>
          <GameButton
            type={gameMode === "timed" ? "danger" : "neutral"}
            onClick={() => switchGameMode("timed")}
            size="sm"
            className="py-1 text-xs rounded-md"
          >
            {t("games.guessFestival.Timed")}
          </GameButton>
        </div>

        <GameButton
          onClick={restartGame}
          type="neutral"
          size="sm"
          className="py-1 text-xs"
        >
          {t("games.guessFestival.restart")}
        </GameButton>
      </div>
    </div>
  );
};

const StatBadges: React.FC<{ score: number; streak: number }> = ({ score, streak }) => (
  <div className="flex items-center justify-center gap-4">
    <div
      className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white"
      aria-label={`Score ${score}`}
    >
      <Sparkles className="w-4 h-4 text-yellow-300" aria-hidden="true" />
      <span className="font-semibold">{score}</span>
    </div>
    <div
      className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white"
      aria-label={`Streak ${streak}`}
    >
      <Flame className="w-4 h-4 text-orange-300" aria-hidden="true" />
      <span className="font-semibold">{streak}</span>
    </div>
  </div>
);

// Main Home Component
export default function Home() {
  const locale = useLocale();
  const t = useTranslations("Translations");

  const festivals = useMemo(() => getFestivalsByLocale(locale) as Festival[], [locale]);
  const festivalIds = useMemo(() => festivals.map((festival: Festival) => festival.id), [festivals]);

  // The first render (also what search engines see) shows the first festival with fixed
  // options, so the page has real content before JavaScript runs. A random round replaces it
  // right after loading.
  const [game, dispatch] = useReducer(festivalReducer, festivals, (list: Festival[]) => ({
    ...initialFestivalState,
    round: list.length > 0 ? { festivalId: list[0].id, options: list.slice(0, 4).map((f) => f.name) } : null,
  }));
  const { phase, mode: gameMode, round, outcome, guess, pointsAwarded, timeLeft, score, streak, bestStreak, history } = game;

  // Builds a round (festival + 4 shuffled options). Randomness stays out of the reducer.
  const buildRound = useCallback(
    (previousHistory: string[], currentId: string | null): Round | null => {
      const festivalId = pickNextFestivalId(festivalIds, previousHistory, currentId);
      if (!festivalId) return null;
      const others = festivalIds.filter((id) => id !== festivalId).sort(() => 0.5 - Math.random()).slice(0, 3);
      const optionIds = [festivalId, ...others].sort(() => 0.5 - Math.random());
      const options = optionIds
        .map((id) => festivals.find((f) => f.id === id)?.name)
        .filter((name): name is string => Boolean(name));
      return { festivalId, options };
    },
    [festivalIds, festivals]
  );

  useSavedGame<SavedGuessFestival>({
    key: STORAGE_KEYS.guessFestival,
    value: { score, streak, bestStreak, festivalHistory: history },
    hasProgress: score > 0 || history.length > 0,
    restore: (saved) =>
      dispatch({
        type: 'RESTORE',
        score: savedNumber(saved?.score),
        streak: savedNumber(saved?.streak),
        bestStreak: savedNumber(saved?.bestStreak),
        history: savedStrings(saved?.festivalHistory),
      }),
  });

  // Start the first round, and a new one when the language changes.
  useEffect(() => {
    const first = buildRound([], null);
    if (first) dispatch({ type: 'NEXT_ROUND', round: first });
  }, [buildRound]);

  // Timed mode: one interval while a question is open. The reducer handles time running out.
  useEffect(() => {
    if (gameMode !== 'timed' || phase !== 'asking') return;
    const timer = setInterval(() => dispatch({ type: 'TICK' }), 1000);
    return () => clearInterval(timer);
  }, [gameMode, phase, round]);

  // Answering replaces the buttons, which would drop keyboard focus. Move it to the result
  // (so screen readers announce it), and back to the question when the next round starts.
  const questionRef = useRef<HTMLHeadingElement>(null);
  const optionsRef = useRef<HTMLHeadingElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const previousPhase = useRef(phase);
  useEffect(() => {
    if (previousPhase.current === phase) return;
    previousPhase.current = phase;
    const isRevealed = phase === 'revealed';
    (isRevealed ? resultRef : questionRef).current?.focus({ preventScroll: true });
    // Show as much of the result as fits, but never scroll the marked choices out of view.
    if (isRevealed) revealRef.current?.scrollIntoView({ block: 'nearest' });
    (isRevealed ? optionsRef : questionRef).current?.scrollIntoView({ block: 'nearest' });
  }, [phase]);

  const getCurrentFestival = (): Festival | undefined =>
    festivals.find((festival) => festival.id === round?.festivalId);

  const isAnswered = phase === 'revealed';
  const isCorrect = outcome === 'correct';
  const options = round?.options ?? [];
  const feedback =
    outcome === 'correct'
      ? `${t("correct")} +${pointsAwarded} ${t("points")}`
      : outcome === 'timeout'
        ? t("timeUp")
        : outcome === 'wrong'
          ? t("incorrect")
          : "";

  const handleShareScore = async () => {
    const shareMessage = t("games.guessFestival.shareMessage", {
      score,
      url: "https://piromomo.com/guess-festival",
    });
    const shareData = {
      title: t("shareScore"),
      text: shareMessage,
      url: "https://piromomo.com/guess-festival",
    };

    const result = await shareOrCopy(shareData);
    if (result === 'copied') alert(t("games.guessFestival.clipboardMessage"));
    if (result === 'failed') alert(t("shareFailed"));
  };

  const handleGuess = (selectedOption: string) => {
    const currentFestival = getCurrentFestival();
    if (!currentFestival) return;
    dispatch({ type: 'GUESS', option: selectedOption, correctName: currentFestival.name });
  };

  const handleNextFestival = () => {
    const next = buildRound(history, round?.festivalId ?? null);
    if (next) dispatch({ type: 'NEXT_ROUND', round: next });
  };

  const switchGameMode = (mode: FestivalMode) => {
    const next = buildRound([], null);
    if (next) dispatch({ type: 'SET_MODE', mode, round: next });
  };

  const restartGame = () => {
    const next = buildRound([], null);
    if (next) dispatch({ type: 'RESTART', round: next });
  };

  const currentFestival = getCurrentFestival();

  if (!currentFestival) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen w-full">
      <div className="flex justify-center">
       
       
      <div className="hidden lg:block w-[160px] sticky top-24 self-start h-[600px] ml-4">
  <AdSenseGoogle
    adSlot="6865219846"
    adFormat="vertical"
    style={{ width: "160px", height: "600px" }}
    className="w-full h-full"
  />
</div>

        <div className="flex-1 px-4 py-8 pb-16 md:pb-8">
          <div className="md:hidden mb-6">
            <p className="text-2xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-red-500">
              {t("games.guessFestival.title")}
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 max-w-5xl mx-auto">
            <div className="hidden md:block md:w-1/3 space-y-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="mb-8">
                  <p className="text-3xl font-bold text-left bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-red-500 mb-2">
                    {t("games.guessFestival.title")}
                  </p>
                  <p className="text-left text-gray-600">{t("games.guessFestival.description")}</p>
                </div>

                <div className="mb-6">
                  <h2 className="text-sm mb-2">{t("games.guessFestival.mode")}:</h2>
                  <div className="flex gap-2">
                    <GameButton
                      type={gameMode === "standard" ? "grayNeutral" : "neutral"}
                      onClick={() => switchGameMode("standard")}
                      size="sm"
                      fullWidth
                      className="py-1 text-sm rounded-md"
                    >
                      {t("games.guessFestival.Standard")}
                    </GameButton>
                    <GameButton
                      type={gameMode === "timed" ? "danger" : "neutral"}
                      onClick={() => switchGameMode("timed")}
                      size="sm"
                      fullWidth
                      className="py-1 text-sm rounded-md"
                    >
                      {t("games.guessFestival.Timed")}
                    </GameButton>
                  </div>
                </div>

                <GameButton onClick={restartGame} type="neutral" size="sm" className="mt-6 mr-2">
                  {t("games.guessFestival.restart")}
                </GameButton>

                {isAnswered && (
                  <GameButton onClick={handleShareScore} type="success" size="sm" className="mt-3">
                    {t("shareScore")}
                  </GameButton>
                )}
              </div>
            </div>

            <div className="md:w-2/3 w-full">
              <div className="bg-gradient-to-br from-blue-600 to-red-500 p-1 rounded-xl shadow-lg">
                <div className="bg-white rounded-lg p-4 md:p-6">
                  <div className="bg-gradient-to-r from-blue-600 to-red-500 rounded-2xl p-4 mb-6 text-white">
                    <StatBadges score={score} streak={streak} />
                    {gameMode === "timed" && (
                      <div className={`mt-3 text-center text-sm font-mono ${timeLeft <= 10 ? "text-red-100" : "text-white/80"}`}>
                        {timeLeft}s
                      </div>
                    )}
                  </div>
                  <QuizSection
                    currentFestival={currentFestival}
                    isAnswered={isAnswered}
                    options={options}
                    guess={guess}
                    handleGuess={handleGuess}
                    questionRef={questionRef}
                    optionsRef={optionsRef}
                  />
                  {isAnswered && (
                    <AnswerReveal
                      isCorrect={isCorrect}
                      feedback={feedback}
                      currentFestival={currentFestival}
                      handleNextFestival={handleNextFestival}
                      sectionRef={revealRef}
                      resultRef={resultRef}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>


<div className="hidden lg:block w-[160px] sticky top-24 self-start h-[600px] mr-4">
  <AdSenseGoogle
    adSlot="9978468343"
    adFormat="vertical"
    style={{ width: "160px", height: "600px" }}
    className="w-full h-full"
  />
</div>
      </div>

      <MobileFooter gameMode={gameMode} switchGameMode={switchGameMode} restartGame={restartGame} />
    </div>
  );
}
