import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Clock, XCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  OPTION_LABELS,
  QUESTION_TIME_SECONDS,
  type QuizQuestion,
} from "@/data/questions";

interface QuizActiveProps {
  playerName: string;
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  score: number;
  onAdvance: (wasCorrect: boolean) => void;
}

export function QuizActive({
  playerName,
  question,
  questionIndex,
  totalQuestions,
  score,
  onAdvance,
}: QuizActiveProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(QUESTION_TIME_SECONDS);
  const advancedForQuestionRef = useRef<number>(-1);

  useEffect(() => {
    setSelectedIndex(null);
    setTimeLeft(QUESTION_TIME_SECONDS);
    advancedForQuestionRef.current = -1;
  }, [questionIndex]);

  useEffect(() => {
    if (selectedIndex !== null) return;
    if (timeLeft <= 0) {
      if (advancedForQuestionRef.current !== questionIndex) {
        advancedForQuestionRef.current = questionIndex;
        onAdvance(false);
      }
      return;
    }
    const id = window.setTimeout(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(id);
  }, [timeLeft, selectedIndex, questionIndex, onAdvance]);

  const isAnswered = selectedIndex !== null;
  const isCorrectSelection = selectedIndex === question.correctIndex;
  const isLastQuestion = questionIndex === totalQuestions - 1;
  const displayScore = score + (isAnswered && isCorrectSelection ? 1 : 0);
  const progressValue = Math.round(
    ((questionIndex + (isAnswered ? 1 : 0)) / totalQuestions) * 100,
  );
  const timerUrgent = timeLeft <= 10;

  function handleSelect(optionIdx: number) {
    if (isAnswered) return;
    setSelectedIndex(optionIdx);
  }

  function handleNext() {
    if (!isAnswered || advancedForQuestionRef.current === questionIndex) return;
    advancedForQuestionRef.current = questionIndex;
    onAdvance(isCorrectSelection);
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="quiz-card-shadow overflow-hidden rounded-2xl border border-border bg-card">
        <div className="quiz-navy-band px-6 py-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="rounded-md bg-brand px-2.5 py-0.5 text-xs font-semibold tracking-wide text-brand-foreground">
                {question.topic}
              </span>
              <span className="text-sm font-medium text-navy-foreground/85">
                Question {questionIndex + 1} of {totalQuestions}
              </span>
            </div>

            <div
              role="timer"
              aria-live="polite"
              aria-label={`Time remaining: ${timeLeft} seconds`}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-sm font-semibold ${
                timerUrgent
                  ? "bg-destructive text-destructive-foreground"
                  : "bg-navy-foreground/15 text-navy-foreground"
              }`}
            >
              <Clock className="size-4" aria-hidden="true" />
              <span>{timeLeft}s</span>
            </div>
          </div>

          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-xs text-navy-foreground/75">
              <span>Player: {playerName}</span>
              <span>
                Score: {displayScore}/{totalQuestions} &middot; {progressValue}%
              </span>
            </div>
            <Progress
              value={progressValue}
              aria-label="Quiz progress"
              className="h-2 bg-navy-foreground/20 [&>[data-slot=progress-indicator]]:bg-brand"
            />
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <h1 className="font-display text-xl font-bold leading-snug text-card-foreground sm:text-2xl">
            {question.question}
          </h1>

          <div className="mt-6 grid gap-3" role="group" aria-label="Answer options">
            {question.options.map((option, idx) => {
              const label = OPTION_LABELS[idx] ?? String(idx + 1);
              const isSelected = selectedIndex === idx;
              const isCorrect = question.correctIndex === idx;

              let stateClasses = "border-border bg-card text-card-foreground";
              if (isAnswered) {
                if (isCorrect) {
                  stateClasses = "border-success bg-success-soft text-foreground";
                } else if (isSelected) {
                  stateClasses = "border-destructive bg-destructive-soft text-foreground";
                } else {
                  stateClasses = "border-border bg-muted/40 text-muted-foreground opacity-70";
                }
              }

              return (
                <button
                  key={label}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelect(idx)}
                  data-state={
                    isAnswered
                      ? isCorrect
                        ? "correct"
                        : isSelected
                          ? "wrong"
                          : "dimmed"
                      : "idle"
                  }
                  className={`quiz-option flex w-full items-center gap-3.5 rounded-xl border-2 px-4 py-3.5 text-left text-sm font-medium sm:text-base ${stateClasses}`}
                >
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold ${
                      isAnswered && isCorrect
                        ? "bg-success text-success-foreground"
                        : isAnswered && isSelected
                          ? "bg-destructive text-destructive-foreground"
                          : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {label}
                  </span>
                  <span className="flex-1 break-words">{option}</span>
                  {isAnswered && isCorrect && (
                    <CheckCircle2 className="size-5 shrink-0 text-success" aria-hidden="true" />
                  )}
                  {isAnswered && isSelected && !isCorrect && (
                    <XCircle className="size-5 shrink-0 text-destructive" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div
              role="status"
              className={`mt-6 rounded-xl border p-4 ${
                isCorrectSelection
                  ? "border-success/40 bg-success-soft text-foreground"
                  : "border-destructive/40 bg-destructive-soft text-foreground"
              }`}
            >
              <p className="font-display text-sm font-bold">
                {isCorrectSelection
                  ? "Correct!"
                  : `Incorrect — the right answer is ${OPTION_LABELS[question.correctIndex]}.`}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{question.explanation}</p>
            </div>
          )}

          {isAnswered && (
            <div className="mt-6 flex justify-end">
              <Button onClick={handleNext} size="lg" className="gap-2">
                {isLastQuestion ? "See Final Score" : "Next Question"}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}