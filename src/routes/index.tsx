import { useCallback, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { QuizActive } from "@/components/QuizActive";
import { QuizResult } from "@/components/QuizResult";
import { QUESTION_TIME_SECONDS, QUIZ_QUESTIONS } from "@/data/questions";
import { saveLeaderboardScore } from "@/lib/firebase";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Azhar Quiz Master — Web Development Quiz" },
      {
        name: "description",
        content:
          "Test your HTML, CSS, and JavaScript skills with 10 timed questions and compete on the live Firebase leaderboard.",
      },
      { property: "og:title", content: "Azhar Quiz Master — Web Development Quiz" },
      {
        property: "og:description",
        content:
          "Test your HTML, CSS, and JavaScript skills with 10 timed questions and compete on the live Firebase leaderboard.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type QuizPhase = "start" | "active" | "result";

function Index() {
  const [phase, setPhase] = useState<QuizPhase>("start");
  const [nameInput, setNameInput] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [saveStatus, setSaveStatus] = useState<"saving" | "saved" | "error">("saving");
  const [saveError, setSaveError] = useState<string | null>(null);

  const finishQuiz = useCallback(async (finalPlayerName: string, finalScore: number) => {
    setPhase("result");
    setSaveStatus("saving");
    setSaveError(null);
    try {
      await saveLeaderboardScore({
        name: finalPlayerName,
        score: finalScore,
        totalQuestions: QUIZ_QUESTIONS.length,
      });
      setSaveStatus("saved");
    } catch (err) {
      setSaveStatus("error");
      setSaveError(err instanceof Error ? err.message : "Permission or network error");
    }
  }, []);

  function handleStartSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setNameError("Please enter your name before starting the quiz.");
      return;
    }
    if (trimmed.length > 40) {
      setNameError("Please keep your name under 40 characters.");
      return;
    }
    setNameError(null);
    setPlayerName(trimmed);
    setQuestionIndex(0);
    setScore(0);
    setPhase("active");
  }

  const handleAdvance = useCallback(
    (wasCorrect: boolean) => {
      const nextScore = wasCorrect ? score + 1 : score;
      setScore(nextScore);
      const nextIndex = questionIndex + 1;
      if (nextIndex >= QUIZ_QUESTIONS.length) {
        void finishQuiz(playerName, nextScore);
      } else {
        setQuestionIndex(nextIndex);
      }
    },
    [score, questionIndex, playerName, finishQuiz],
  );

  function handleRestart() {
    setQuestionIndex(0);
    setScore(0);
    setPhase("active");
  }

  function handleChangePlayer() {
    setQuestionIndex(0);
    setScore(0);
    setPhase("start");
  }

  if (phase === "active") {
    const currentQuestion = QUIZ_QUESTIONS[questionIndex];
    if (!currentQuestion) return null;
    return (
      <QuizActive
        playerName={playerName}
        question={currentQuestion}
        questionIndex={questionIndex}
        totalQuestions={QUIZ_QUESTIONS.length}
        score={score}
        onAdvance={handleAdvance}
      />
    );
  }

  if (phase === "result") {
    return (
      <QuizResult
        playerName={playerName}
        score={score}
        totalQuestions={QUIZ_QUESTIONS.length}
        saveStatus={saveStatus}
        saveError={saveError}
        onRestart={handleRestart}
        onChangePlayer={handleChangePlayer}
      />
    );
  }

  return (
    <section className="mx-auto max-w-xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="quiz-card-shadow overflow-hidden rounded-2xl border border-border bg-card">
        <div className="quiz-navy-band px-6 py-8 sm:px-8 sm:py-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-navy-foreground/75">
            Created by Azhar Ali
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-foreground sm:text-4xl">
            Azhar Quiz Master
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-navy-foreground/85 sm:text-base">
            Challenge yourself with 10 web development questions on HTML, CSS, and JavaScript.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-2 rounded-xl bg-navy-foreground/10 p-3 text-center text-xs sm:text-sm">
            <div>
              <div className="font-mono text-lg font-bold text-navy-foreground">
                {QUIZ_QUESTIONS.length}
              </div>
              <div className="text-navy-foreground/75">Questions</div>
            </div>
            <div className="border-x border-navy-foreground/15">
              <div className="font-mono text-lg font-bold text-navy-foreground">
                {QUESTION_TIME_SECONDS}s
              </div>
              <div className="text-navy-foreground/75">Per Question</div>
            </div>
            <div>
              <div className="font-mono text-lg font-bold text-navy-foreground">A–D</div>
              <div className="text-navy-foreground/75">HTML·CSS·JS</div>
            </div>
          </div>
        </div>

        <form onSubmit={handleStartSubmit} className="space-y-5 p-6 sm:p-8" noValidate>
          <div className="space-y-2">
            <Label htmlFor="player-name" className="text-sm font-semibold text-card-foreground">
              Your Name
            </Label>
            <Input
              id="player-name"
              name="playerName"
              type="text"
              placeholder="Enter your name to begin"
              maxLength={40}
              autoComplete="name"
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value);
                if (nameError) setNameError(null);
              }}
              aria-invalid={nameError ? true : undefined}
              className="h-11 text-base"
            />
            {nameError && (
              <p role="alert" className="text-sm font-medium text-destructive">
                {nameError}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg" className="flex-1 gap-2">
              Start Quiz
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2">
              <Link to="/leaderboard">
                <Trophy className="size-4" aria-hidden="true" />
                Leaderboard
              </Link>
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
