import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Timer hook ───────────────────────────────────────────────────────────────

function useTimer(running: boolean) {
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => setElapsed((s) => s + 1), 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const reset = useCallback(() => setElapsed(0), []);

  return { elapsed, reset };
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}
import AppFooter from "../components/AppFooter";
import { getSubjectConfig } from "../data/subjectConfig";
import {
  useGetAllBestScores,
  useGetAllSubjects,
  useGetBestScore,
  useGetQuizQuestions,
  useGetTopicsBySubject,
  useSaveBestScore,
} from "../hooks/useQueries";
import type { BestScore, QuizQuestion } from "../hooks/useQueries";

// ─── Types ────────────────────────────────────────────────────────────────────

type Stage =
  | "subject-selection"
  | "topic-list"
  | "type-selection"
  | "quiz-taking"
  | "results";

interface UserAnswer {
  questionIndex: number;
  selectedIndex: number;
  isCorrect: boolean;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const OPTION_LABELS = ["A", "B", "C", "D"];

function getDifficultyLabel(d: string) {
  if (d === "facile") return "Facile";
  if (d === "media") return "Medio";
  if (d === "difficile") return "Difficile";
  return d;
}

function getDifficultyColor(d: string) {
  if (d === "facile") return "oklch(0.65 0.18 152)";
  if (d === "media") return "oklch(0.72 0.18 55)";
  return "oklch(0.65 0.2 25)";
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function PageHeader({
  title,
  onBack,
}: {
  title: string;
  onBack: () => void;
}) {
  return (
    <header
      className="sticky top-0 z-20 flex items-center gap-3 px-4 py-3 border-b"
      style={{
        background: "oklch(0.12 0.03 243)",
        borderColor: "oklch(0.22 0.04 243)",
      }}
    >
      <Button
        variant="ghost"
        size="icon"
        aria-label="Torna indietro"
        onClick={onBack}
        className="rounded-full shrink-0"
        style={{ color: "#9AA8BD" }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 12H5M12 5l-7 7 7 7" />
        </svg>
      </Button>
      <h1
        className="text-base font-semibold truncate"
        style={{ color: "#EAF1FF" }}
      >
        {title}
      </h1>
    </header>
  );
}

function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = Math.round(((current - 1) / total) * 100);
  return (
    <div className="px-4 pt-4 pb-2">
      <div className="flex justify-between mb-1.5">
        <span className="text-xs font-medium" style={{ color: "#9AA8BD" }}>
          Domanda {current} di {total}
        </span>
        <span
          className="text-xs font-semibold"
          style={{ color: "oklch(0.65 0.2 240)" }}
        >
          {pct}%
        </span>
      </div>
      <div
        className="w-full h-2 rounded-full overflow-hidden"
        style={{ background: "oklch(0.18 0.03 243)" }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: "oklch(0.5 0.2 240)" }}
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

// ─── Best Score Badge ─────────────────────────────────────────────────────────

function BestScoreBadge({ score }: { score: BestScore }) {
  const scoreNum = Number(score.score);
  const totalNum = Number(score.total);
  const bestTimeNum = Number(score.bestTime);
  const hasTime = bestTimeNum > 0;
  return (
    <span
      className="shrink-0 inline-flex flex-col items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-full"
      style={{
        background: "oklch(0.22 0.1 75)",
        color: "oklch(0.82 0.18 75)",
        border: "1px solid oklch(0.35 0.14 75)",
      }}
    >
      <span>
        🏆 {scoreNum}/{totalNum}
      </span>
      {hasTime && (
        <span
          className="inline-flex items-center gap-0.5 font-mono"
          style={{ color: "oklch(0.72 0.14 75)", fontSize: "0.65rem" }}
        >
          ⏱ {formatTime(bestTimeNum)}
        </span>
      )}
    </span>
  );
}

// ─── Subject Selection ────────────────────────────────────────────────────────

function SubjectSelection({
  onSelectSubject,
  onBack,
}: {
  onSelectSubject: (subject: string) => void;
  onBack: () => void;
}) {
  const { data: subjects, isLoading } = useGetAllSubjects();

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: "linear-gradient(160deg, #070A10 0%, #0B1220 100%)",
      }}
    >
      <PageHeader title="Quiz" onBack={onBack} />
      <main className="flex-1 flex flex-col px-4 py-6 pb-10 max-w-md mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-6 text-center"
        >
          <div
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 text-2xl"
            style={{ background: "oklch(0.18 0.06 240)" }}
          >
            🎓
          </div>
          <h2 className="text-xl font-bold mb-1" style={{ color: "#EAF1FF" }}>
            Scegli la materia
          </h2>
          <p className="text-sm px-2" style={{ color: "#9AA8BD" }}>
            Seleziona la materia su cui vuoi allenarti
          </p>
        </motion.div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4, 5, 6].map((sk) => (
              <div
                key={sk}
                className="h-20 rounded-2xl animate-pulse"
                style={{ background: "oklch(0.14 0.03 243)" }}
              />
            ))}
          </div>
        ) : (
          <ul className="space-y-4" data-ocid="quiz.subject_list">
            {(subjects ?? []).map((subject, idx) => {
              const config = getSubjectConfig(subject.name);
              return (
                <motion.li
                  key={subject.name}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06, duration: 0.3 }}
                >
                  <button
                    type="button"
                    className="w-full rounded-2xl p-5 text-left transition-all duration-200 active:scale-[0.98]"
                    style={{
                      background: "oklch(0.14 0.04 243)",
                      border: "1px solid oklch(0.25 0.06 240)",
                    }}
                    data-ocid={`quiz.subject_item.${subject.name.toLowerCase().replace(/\s+/g, "_")}`}
                    onClick={() => onSelectSubject(subject.name)}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "oklch(0.18 0.06 243)";
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        "oklch(0.4 0.16 240)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "oklch(0.14 0.04 243)";
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        "oklch(0.25 0.06 240)";
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="shrink-0 w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
                        style={{
                          background: "oklch(0.22 0.08 240)",
                          boxShadow: `0 0 16px ${config.color}30`,
                        }}
                      >
                        {config.emoji}
                      </span>
                      <div className="flex-1 min-w-0">
                        <p
                          className="text-base font-bold"
                          style={{ color: "#EAF1FF" }}
                        >
                          {subject.name}
                        </p>
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <span
                            className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full"
                            style={{
                              background: "oklch(0.2 0.06 240)",
                              color: "oklch(0.7 0.18 240)",
                            }}
                          >
                            {subject.topics.length} argomenti
                          </span>
                        </div>
                      </div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{ color: "#9AA8BD", flexShrink: 0 }}
                        aria-hidden="true"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                  </button>
                </motion.li>
              );
            })}
          </ul>
        )}
      </main>
      <AppFooter />
    </div>
  );
}

// ─── Topic List ───────────────────────────────────────────────────────────────

function TopicList({
  subject,
  onSelectTopic,
  onBack,
}: {
  subject: string;
  onSelectTopic: (topicId: string, topicTitle: string) => void;
  onBack: () => void;
}) {
  const { data: topics = [], isLoading } = useGetTopicsBySubject(subject);
  const topicIds = topics.map((t) => t.id);
  const { scoresMap } = useGetAllBestScores(subject, topicIds);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: "linear-gradient(160deg, #070A10 0%, #0B1220 100%)",
      }}
    >
      <PageHeader title={`Quiz · ${subject}`} onBack={onBack} />
      <main className="flex-1 overflow-y-auto px-4 py-4 pb-10 max-w-md mx-auto w-full">
        <p className="text-sm mb-4" style={{ color: "#9AA8BD" }}>
          Scegli un argomento per iniziare il quiz.
        </p>
        {isLoading ? (
          <div className="space-y-3">
            {["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"].map((sk) => (
              <div
                key={sk}
                className="h-16 rounded-xl animate-pulse"
                style={{ background: "oklch(0.14 0.03 243)" }}
              />
            ))}
          </div>
        ) : (
          <ul className="space-y-3" data-ocid="quiz.topic_list">
            {topics.map((topic, idx) => {
              const bestScore = scoresMap.get(topic.id);
              return (
                <motion.li
                  key={topic.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.03, duration: 0.25 }}
                >
                  <button
                    type="button"
                    className="w-full text-left rounded-xl px-4 py-3.5 flex items-center gap-3 transition-all duration-200 active:scale-[0.98]"
                    style={{
                      background: "oklch(0.13 0.03 243)",
                      border: "1px solid oklch(0.22 0.04 243)",
                    }}
                    data-ocid={`quiz.topic_item.${topic.id}`}
                    onClick={() => onSelectTopic(topic.id, topic.title)}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "oklch(0.16 0.04 243)";
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        "oklch(0.3 0.1 240)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "oklch(0.13 0.03 243)";
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        "oklch(0.22 0.04 243)";
                    }}
                  >
                    <span
                      className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{
                        background: "oklch(0.2 0.06 240)",
                        color: "oklch(0.7 0.18 240)",
                      }}
                    >
                      {idx + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-sm font-medium truncate"
                        style={{ color: "#EAF1FF" }}
                      >
                        {topic.title}
                      </p>
                      <p
                        className="text-xs mt-0.5"
                        style={{ color: getDifficultyColor(topic.difficulty) }}
                      >
                        {getDifficultyLabel(topic.difficulty)}
                      </p>
                    </div>
                    {bestScore && <BestScoreBadge score={bestScore} />}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ color: "#9AA8BD", flexShrink: 0 }}
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                </motion.li>
              );
            })}
          </ul>
        )}
      </main>
      <AppFooter />
    </div>
  );
}

// ─── Type Selection ───────────────────────────────────────────────────────────

function TypeSelection({
  topicTitle,
  onSelect,
  onBack,
}: {
  topicTitle: string;
  onSelect: (type: "multipleChoice" | "trueFalse") => void;
  onBack: () => void;
}) {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: "linear-gradient(160deg, #070A10 0%, #0B1220 100%)",
      }}
    >
      <PageHeader title="Tipo di quiz" onBack={onBack} />
      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-16 max-w-md mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="w-full"
        >
          <div className="text-center mb-8">
            <div
              className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 text-2xl"
              style={{ background: "oklch(0.18 0.06 240)" }}
            >
              🧠
            </div>
            <h2 className="text-xl font-bold mb-1" style={{ color: "#EAF1FF" }}>
              Scegli il tipo di quiz
            </h2>
            <p className="text-sm px-2" style={{ color: "#9AA8BD" }}>
              {topicTitle}
            </p>
          </div>

          <div className="space-y-4">
            <button
              type="button"
              className="w-full rounded-2xl p-5 text-left transition-all duration-200 active:scale-[0.98]"
              style={{
                background: "oklch(0.14 0.04 243)",
                border: "1px solid oklch(0.25 0.06 240)",
              }}
              data-ocid="quiz.select_multiple_choice"
              onClick={() => onSelect("multipleChoice")}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "oklch(0.18 0.06 243)";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "oklch(0.4 0.16 240)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "oklch(0.14 0.04 243)";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "oklch(0.25 0.06 240)";
              }}
            >
              <div className="flex items-center gap-4">
                <span
                  className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: "oklch(0.22 0.08 240)" }}
                >
                  📝
                </span>
                <div>
                  <p
                    className="text-base font-semibold"
                    style={{ color: "#EAF1FF" }}
                  >
                    Risposta Multipla
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "#9AA8BD" }}>
                    4 opzioni di risposta
                  </p>
                </div>
              </div>
            </button>

            <button
              type="button"
              className="w-full rounded-2xl p-5 text-left transition-all duration-200 active:scale-[0.98]"
              style={{
                background: "oklch(0.14 0.04 243)",
                border: "1px solid oklch(0.25 0.06 240)",
              }}
              data-ocid="quiz.select_true_false"
              onClick={() => onSelect("trueFalse")}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "oklch(0.18 0.06 243)";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "oklch(0.4 0.16 240)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "oklch(0.14 0.04 243)";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "oklch(0.25 0.06 240)";
              }}
            >
              <div className="flex items-center gap-4">
                <span
                  className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: "oklch(0.22 0.08 240)" }}
                >
                  ✅
                </span>
                <div>
                  <p
                    className="text-base font-semibold"
                    style={{ color: "#EAF1FF" }}
                  >
                    Vero o Falso
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "#9AA8BD" }}>
                    2 opzioni di risposta
                  </p>
                </div>
              </div>
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

// ─── Quiz Taking ──────────────────────────────────────────────────────────────

function QuizTaking({
  questions,
  topicTitle,
  onComplete,
  onBack,
}: {
  questions: QuizQuestion[];
  topicTitle: string;
  onComplete: (answers: UserAnswer[], elapsedSeconds: number) => void;
  onBack: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [revealed, setRevealed] = useState(false);
  const { elapsed, reset: resetTimer } = useTimer(true);

  const question = questions[currentIndex];
  const isTrueFalse =
    question.quizType === "trueFalse" || question.options.length === 2;
  const correctIndex = question.correctOptionIndex;

  const handleSelect = useCallback(
    (optIdx: number) => {
      if (revealed) return;
      setSelectedIndex(optIdx);
      setRevealed(true);
    },
    [revealed],
  );

  const handleNext = useCallback(() => {
    if (selectedIndex === null) return;
    const newAnswer: UserAnswer = {
      questionIndex: currentIndex,
      selectedIndex,
      isCorrect: selectedIndex === correctIndex,
    };
    const updatedAnswers = [...answers, newAnswer];

    if (currentIndex + 1 >= questions.length) {
      onComplete(updatedAnswers, elapsed);
    } else {
      setAnswers(updatedAnswers);
      setCurrentIndex((i) => i + 1);
      setSelectedIndex(null);
      setRevealed(false);
    }
  }, [
    selectedIndex,
    currentIndex,
    correctIndex,
    answers,
    questions.length,
    elapsed,
    onComplete,
  ]);

  useEffect(() => {
    resetTimer();
    setCurrentIndex(0);
    setSelectedIndex(null);
    setAnswers([]);
    setRevealed(false);
  }, [resetTimer]);

  function getOptionStyle(idx: number) {
    if (!revealed) {
      return {
        background:
          selectedIndex === idx
            ? "oklch(0.2 0.07 240)"
            : "oklch(0.13 0.03 243)",
        border:
          selectedIndex === idx
            ? "1.5px solid oklch(0.5 0.18 240)"
            : "1px solid oklch(0.22 0.04 243)",
        color: "#EAF1FF",
      };
    }
    if (idx === correctIndex) {
      return {
        background: "oklch(0.18 0.06 152)",
        border: "1.5px solid oklch(0.55 0.18 152)",
        color: "oklch(0.88 0.12 152)",
      };
    }
    if (idx === selectedIndex) {
      return {
        background: "oklch(0.17 0.07 25)",
        border: "1.5px solid oklch(0.55 0.2 25)",
        color: "oklch(0.85 0.12 25)",
      };
    }
    return {
      background: "oklch(0.11 0.02 243)",
      border: "1px solid oklch(0.18 0.03 243)",
      color: "oklch(0.5 0.05 243)",
    };
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: "linear-gradient(160deg, #070A10 0%, #0B1220 100%)",
      }}
    >
      <PageHeader title={topicTitle} onBack={onBack} />

      {/* Timer */}
      <div
        className="flex items-center justify-center gap-1.5 pt-3 pb-0"
        data-ocid="quiz.timer"
      >
        <span
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-mono font-semibold"
          style={{
            background: "oklch(0.15 0.04 243)",
            border: "1px solid oklch(0.25 0.06 240)",
            color: "oklch(0.72 0.18 240)",
            letterSpacing: "0.06em",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          {formatTime(elapsed)}
        </span>
      </div>

      <ProgressBar current={currentIndex + 1} total={questions.length} />

      <main className="flex-1 flex flex-col px-4 pb-10 max-w-md mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-4 mt-2"
          >
            {/* Question card */}
            <div
              className="rounded-2xl p-5"
              style={{
                background: "oklch(0.13 0.03 243)",
                border: "1px solid oklch(0.22 0.04 243)",
              }}
            >
              <p
                className="text-base font-medium leading-relaxed"
                style={{ color: "#EAF1FF" }}
              >
                {question.questionText}
              </p>
            </div>

            {/* Options */}
            <div
              className={`grid gap-3 ${isTrueFalse ? "grid-cols-2" : "grid-cols-1"}`}
            >
              {question.options.map((opt, idx) => (
                <button
                  key={`${question.id}-opt-${idx}`}
                  type="button"
                  className="w-full rounded-xl px-4 py-3.5 text-left font-medium transition-all duration-200 active:scale-[0.97] flex items-center gap-3"
                  style={{
                    ...getOptionStyle(idx),
                    minHeight: 48,
                    cursor: revealed ? "default" : "pointer",
                  }}
                  disabled={revealed}
                  data-ocid={`quiz.option_${idx}`}
                  onClick={() => handleSelect(idx)}
                >
                  {!isTrueFalse && (
                    <span
                      className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{
                        background:
                          revealed && idx === correctIndex
                            ? "oklch(0.55 0.18 152)"
                            : revealed && idx === selectedIndex
                              ? "oklch(0.55 0.2 25)"
                              : "oklch(0.2 0.05 243)",
                        color: "#fff",
                      }}
                    >
                      {OPTION_LABELS[idx]}
                    </span>
                  )}
                  <span className={`text-sm ${isTrueFalse ? "mx-auto" : ""}`}>
                    {opt}
                  </span>
                  {revealed && idx === correctIndex && (
                    <span className="ml-auto text-base shrink-0">✓</span>
                  )}
                  {revealed &&
                    idx === selectedIndex &&
                    idx !== correctIndex && (
                      <span className="ml-auto text-base shrink-0">✗</span>
                    )}
                </button>
              ))}
            </div>

            {/* Feedback + Next */}
            {revealed && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-3"
              >
                <div
                  className="rounded-xl px-4 py-3 text-sm font-medium"
                  style={
                    selectedIndex === correctIndex
                      ? {
                          background: "oklch(0.16 0.05 152)",
                          border: "1px solid oklch(0.45 0.15 152)",
                          color: "oklch(0.82 0.14 152)",
                        }
                      : {
                          background: "oklch(0.15 0.05 25)",
                          border: "1px solid oklch(0.45 0.16 25)",
                          color: "oklch(0.8 0.12 25)",
                        }
                  }
                  data-ocid="quiz.feedback_banner"
                >
                  {selectedIndex === correctIndex
                    ? "✓ Risposta corretta!"
                    : `✗ Risposta errata. La risposta giusta era: "${question.options[correctIndex]}"`}
                </div>

                <Button
                  className="w-full h-12 text-base font-semibold rounded-xl"
                  style={{
                    background: "oklch(0.5 0.2 240)",
                    color: "#fff",
                    border: "none",
                  }}
                  data-ocid="quiz.next_button"
                  onClick={handleNext}
                >
                  {currentIndex + 1 >= questions.length
                    ? "Vedi risultati"
                    : "Prossima domanda →"}
                </Button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

// ─── Results ──────────────────────────────────────────────────────────────────

function Results({
  questions,
  answers,
  topicTitle,
  subjectName,
  topicId,
  elapsedSeconds,
  onRetry,
  onBackToTopics,
}: {
  questions: QuizQuestion[];
  answers: UserAnswer[];
  topicTitle: string;
  subjectName: string;
  topicId: string;
  elapsedSeconds: number;
  onRetry: () => void;
  onBackToTopics: () => void;
}) {
  const score = answers.filter((a) => a.isCorrect).length;
  const total = questions.length;
  const pct = Math.round((score / total) * 100);

  const { mutate: saveBestScore } = useSaveBestScore();
  const { data: previousBest } = useGetBestScore(subjectName, topicId);
  const savedRef = useRef(false);

  useEffect(() => {
    if (savedRef.current) return;
    savedRef.current = true;
    saveBestScore({ subjectName, topicId, score, total, elapsedSeconds });
  }, [saveBestScore, subjectName, topicId, score, total, elapsedSeconds]);

  const prevPct = previousBest ? Number(previousBest.percentage) : -1;
  const isNewRecord = previousBest === null || pct > prevPct;

  const scoreColor =
    pct >= 70
      ? "oklch(0.65 0.18 152)"
      : pct >= 40
        ? "oklch(0.72 0.18 55)"
        : "oklch(0.65 0.2 25)";

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: "linear-gradient(160deg, #070A10 0%, #0B1220 100%)",
      }}
    >
      <PageHeader title="Risultati" onBack={onBackToTopics} />

      <main className="flex-1 overflow-y-auto px-4 py-4 pb-10 max-w-md mx-auto w-full">
        {/* Score card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="rounded-2xl p-6 mb-6 text-center"
          style={{
            background: "oklch(0.13 0.03 243)",
            border: "1px solid oklch(0.22 0.04 243)",
          }}
          data-ocid="quiz.results_score_card"
        >
          <p className="text-sm mb-2" style={{ color: "#9AA8BD" }}>
            {topicTitle}
          </p>
          <p className="text-5xl font-bold mb-1" style={{ color: scoreColor }}>
            {score}
            <span className="text-2xl font-normal" style={{ color: "#9AA8BD" }}>
              /{total}
            </span>
          </p>
          <p className="text-sm font-medium mt-1" style={{ color: scoreColor }}>
            {pct >= 70
              ? "Ottimo risultato! 🎉"
              : pct >= 40
                ? "Quasi! Riprova 💪"
                : "Continua ad esercitarti 📚"}
          </p>

          {isNewRecord && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.35, type: "spring" }}
              className="mt-3 inline-flex flex-col items-center gap-1"
              data-ocid="quiz.new_record_badge"
            >
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold"
                style={{
                  background: "oklch(0.22 0.1 75)",
                  color: "oklch(0.85 0.18 75)",
                  border: "1px solid oklch(0.4 0.15 75)",
                }}
              >
                🏆 Nuovo record! 🎉
              </span>
              <span
                className="inline-flex items-center gap-1 text-xs font-mono font-semibold px-2 py-0.5 rounded-full"
                style={{
                  background: "oklch(0.18 0.08 75)",
                  color: "oklch(0.72 0.14 75)",
                  border: "1px solid oklch(0.32 0.12 75)",
                }}
              >
                ⏱ Tempo: {formatTime(elapsedSeconds)}
              </span>
            </motion.div>
          )}

          {/* Elapsed time */}
          <div
            className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold"
            style={{
              background: "oklch(0.15 0.04 243)",
              border: "1px solid oklch(0.25 0.06 240)",
              color: "oklch(0.65 0.14 240)",
            }}
            data-ocid="quiz.results_time"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            Tempo: {formatTime(elapsedSeconds)}
          </div>

          <div
            className="w-full h-2 rounded-full overflow-hidden mt-4"
            style={{ background: "oklch(0.18 0.03 243)" }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: scoreColor }}
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            />
          </div>
        </motion.div>

        {/* Answers review */}
        <h3 className="text-sm font-semibold mb-3" style={{ color: "#EAF1FF" }}>
          Riepilogo risposte
        </h3>
        <ul className="space-y-3 mb-6" data-ocid="quiz.results_list">
          {questions.map((q, idx) => {
            const ans = answers[idx];
            const correctIdx = q.correctOptionIndex;
            return (
              <motion.li
                key={q.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.25 }}
                className="rounded-xl p-4"
                style={{
                  background: ans.isCorrect
                    ? "oklch(0.14 0.04 152)"
                    : "oklch(0.14 0.04 25)",
                  border: `1px solid ${ans.isCorrect ? "oklch(0.35 0.12 152)" : "oklch(0.35 0.12 25)"}`,
                }}
              >
                <div className="flex items-start gap-3">
                  <span
                    className="shrink-0 mt-0.5 w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{
                      background: ans.isCorrect
                        ? "oklch(0.5 0.18 152)"
                        : "oklch(0.5 0.2 25)",
                      color: "#fff",
                    }}
                  >
                    {ans.isCorrect ? "✓" : "✗"}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-sm font-medium leading-snug mb-2"
                      style={{ color: "#EAF1FF" }}
                    >
                      {q.questionText}
                    </p>
                    <div className="space-y-1">
                      <p
                        className="text-xs"
                        style={{
                          color: ans.isCorrect
                            ? "oklch(0.75 0.14 152)"
                            : "oklch(0.72 0.12 25)",
                        }}
                      >
                        <span className="font-semibold">Tua risposta:</span>{" "}
                        {q.options[ans.selectedIndex]}
                      </p>
                      {!ans.isCorrect && (
                        <p
                          className="text-xs"
                          style={{ color: "oklch(0.75 0.14 152)" }}
                        >
                          <span className="font-semibold">Corretta:</span>{" "}
                          {q.options[correctIdx]}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex flex-col gap-3 pb-4">
          <Button
            className="w-full h-12 text-base font-semibold rounded-xl"
            style={{
              background: "oklch(0.5 0.2 240)",
              color: "#fff",
              border: "none",
            }}
            data-ocid="quiz.retry_button"
            onClick={onRetry}
          >
            🔄 Riprova quiz
          </Button>
          <Button
            variant="outline"
            className="w-full h-12 text-base font-medium rounded-xl"
            style={{
              borderColor: "oklch(0.25 0.05 243)",
              color: "#9AA8BD",
              background: "transparent",
            }}
            data-ocid="quiz.back_to_topics_button"
            onClick={onBackToTopics}
          >
            Torna agli argomenti
          </Button>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}

// ─── Loading / Error ──────────────────────────────────────────────────────────

function LoadingOverlay() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-4"
      style={{
        background: "linear-gradient(160deg, #070A10 0%, #0B1220 100%)",
      }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 1.2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="w-10 h-10 rounded-full border-4 border-t-transparent"
        style={{
          borderColor: "oklch(0.5 0.2 240)",
          borderTopColor: "transparent",
        }}
      />
      <p className="text-sm" style={{ color: "#9AA8BD" }}>
        Caricamento domande...
      </p>
    </div>
  );
}

function ErrorScreen({
  message,
  onBack,
}: { message: string; onBack: () => void }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-4 px-6"
      style={{
        background: "linear-gradient(160deg, #070A10 0%, #0B1220 100%)",
      }}
    >
      <p className="text-2xl">😕</p>
      <p className="text-sm text-center" style={{ color: "#9AA8BD" }}>
        {message}
      </p>
      <Button
        variant="outline"
        onClick={onBack}
        style={{
          borderColor: "oklch(0.25 0.05 243)",
          color: "#9AA8BD",
          background: "transparent",
        }}
      >
        Torna indietro
      </Button>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function QuizPage() {
  const navigate = useNavigate();

  const [stage, setStage] = useState<Stage>("subject-selection");
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [selectedTopicId, setSelectedTopicId] = useState<string>("");
  const [selectedTopicTitle, setSelectedTopicTitle] = useState<string>("");
  const [selectedQuizType, setSelectedQuizType] = useState<
    "multipleChoice" | "trueFalse"
  >("multipleChoice");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [quizElapsed, setQuizElapsed] = useState(0);

  const {
    mutateAsync: fetchQuestions,
    isPending,
    error,
  } = useGetQuizQuestions();

  const handleSelectSubject = (subject: string) => {
    setSelectedSubject(subject);
    setStage("topic-list");
  };

  const handleSelectTopic = (topicId: string, topicTitle: string) => {
    setSelectedTopicId(topicId);
    setSelectedTopicTitle(topicTitle);
    setStage("type-selection");
  };

  const handleSelectType = async (type: "multipleChoice" | "trueFalse") => {
    setSelectedQuizType(type);
    try {
      const qs = await fetchQuestions({
        subjectName: selectedSubject,
        topicId: selectedTopicId,
        quizType: type,
      });
      setQuestions(qs);
      setAnswers([]);
      setStage("quiz-taking");
    } catch {
      // error displayed below
    }
  };

  const handleComplete = (
    finalAnswers: UserAnswer[],
    elapsedSeconds: number,
  ) => {
    setAnswers(finalAnswers);
    setQuizElapsed(elapsedSeconds);
    setStage("results");
  };

  const handleRetry = async () => {
    try {
      const qs = await fetchQuestions({
        subjectName: selectedSubject,
        topicId: selectedTopicId,
        quizType: selectedQuizType,
      });
      setQuestions(qs);
      setAnswers([]);
      setStage("quiz-taking");
    } catch {
      // error displayed below
    }
  };

  const handleBackToTopics = () => {
    setStage("topic-list");
    setSelectedTopicId("");
    setSelectedTopicTitle("");
    setQuestions([]);
    setAnswers([]);
  };

  const handleBackToSubjects = () => {
    setStage("subject-selection");
    setSelectedSubject("");
    setSelectedTopicId("");
    setSelectedTopicTitle("");
    setQuestions([]);
    setAnswers([]);
  };

  const handleBackFromTypeSelection = () => setStage("topic-list");
  const handleBackFromQuiz = () => setStage("type-selection");

  if (isPending) return <LoadingOverlay />;
  if (error)
    return (
      <ErrorScreen
        message="Errore nel caricamento delle domande. Riprova."
        onBack={() => setStage("type-selection")}
      />
    );

  return (
    <AnimatePresence mode="wait">
      {stage === "subject-selection" && (
        <motion.div
          key="subject-selection"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <SubjectSelection
            onSelectSubject={handleSelectSubject}
            onBack={() => navigate({ to: "/" })}
          />
        </motion.div>
      )}
      {stage === "topic-list" && (
        <motion.div
          key="topic-list"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
        >
          <TopicList
            subject={selectedSubject}
            onSelectTopic={handleSelectTopic}
            onBack={handleBackToSubjects}
          />
        </motion.div>
      )}
      {stage === "type-selection" && (
        <motion.div
          key="type-selection"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
        >
          <TypeSelection
            topicTitle={selectedTopicTitle}
            onSelect={handleSelectType}
            onBack={handleBackFromTypeSelection}
          />
        </motion.div>
      )}
      {stage === "quiz-taking" && questions.length > 0 && (
        <motion.div
          key="quiz-taking"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
        >
          <QuizTaking
            questions={questions}
            topicTitle={selectedTopicTitle}
            onComplete={handleComplete}
            onBack={handleBackFromQuiz}
          />
        </motion.div>
      )}
      {stage === "results" && questions.length > 0 && (
        <motion.div
          key="results"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
        >
          <Results
            questions={questions}
            answers={answers}
            topicTitle={selectedTopicTitle}
            subjectName={selectedSubject}
            topicId={selectedTopicId}
            elapsedSeconds={quizElapsed}
            onRetry={handleRetry}
            onBackToTopics={handleBackToTopics}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
