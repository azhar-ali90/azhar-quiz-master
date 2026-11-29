import { Link } from "@tanstack/react-router";
import { RotateCcw, Trophy, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface QuizResultProps {
  playerName: string;
  score: number;
  totalQuestions: number;
  saveStatus: "saving" | "saved" | "error";
  saveError: string | null;
  onRestart: () => void;
  onChangePlayer: () => void;
}

export function QuizResult({
  playerName,
  score,
  totalQuestions,
  saveStatus,
  saveError,
  onRestart,
  onChangePlayer,
}: QuizResultProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  const verdict =
    percentage >= 80
      ? "Outstanding mastery of web fundamentals!"
      : percentage >= 50
        ? "Solid effort — keep sharpening those skills."
        : "Good warm-up — try another round to boost your score.";

  return (
    <section className="mx-auto max-w-xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="quiz-card-shadow overflow-hidden rounded-2xl border border-border bg-card text-center">
        <div className="quiz-navy-band px-6 py-8 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-navy-foreground/75">
            Quiz Complete
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-navy-foreground sm:text-4xl">
            {playerName}
          </h1>
          <div className="mt-6 inline-flex items-baseline gap-2 rounded-2xl bg-navy-foreground/10 px-6 py-4">
            <span className="font-mono text-5xl font-bold text-navy-foreground">{score}</span>
            <span className="font-mono text-xl text-navy-foreground/75">/ {totalQuestions}</span>
          </div>
          <p className="mt-3 text-sm font-medium text-navy-foreground/85">
            {percentage}% accuracy &middot; {verdict}
          </p>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="flex items-center justify-center gap-2 rounded-xl bg-secondary px-4 py-3 text-sm">
            {saveStatus === "saving" && (
              <>
                <Loader2 className="size-4 animate-spin text-brand" aria-hidden="true" />
                <span className="text-secondary-foreground">Saving your score to Firebase leaderboard...</span>
              </>
            )}
            {saveStatus === "saved" && (
              <>
                <CheckCircle2 className="size-4 text-success" aria-hidden="true" />
                <span className="text-secondary-foreground">Score saved to the live leaderboard.</span>
              </>
            )}
            {saveStatus === "error" && (
              <>
                <AlertCircle className="size-4 shrink-0 text-destructive" aria-hidden="true" />
                <span className="text-left text-destructive">
                  Could not save to Firebase leaderboard{saveError ? `: ${saveError}` : "."}
                </span>
              </>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button onClick={onRestart} size="lg" className="gap-2">
              <RotateCcw className="size-4" aria-hidden="true" />
              Restart Quiz
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2">
              <Link to="/leaderboard">
                <Trophy className="size-4" aria-hidden="true" />
                Live Leaderboard
              </Link>
            </Button>
          </div>

          <button
            type="button"
            onClick={onChangePlayer}
            className="text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Switch player name
          </button>
        </div>
      </div>
    </section>
  );
}