import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Trophy, ArrowLeft, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { subscribeLeaderboard, type LeaderboardEntry } from "@/lib/firebase";

export const Route = createFileRoute("/leaderboard")({
  head: () => ({
    meta: [
      { title: "Live Leaderboard — Azhar Quiz Master" },
      {
        name: "description",
        content: "Live scores and rankings for Azhar Quiz Master powered by Firebase Firestore.",
      },
      { property: "og:title", content: "Live Leaderboard — Azhar Quiz Master" },
      {
        property: "og:description",
        content: "Live scores and rankings for Azhar Quiz Master powered by Firebase Firestore.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LeaderboardPage,
});

function formatTimestamp(ms: number): string {
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(ms));
  } catch {
    return "";
  }
}

function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    try {
      unsubscribe = subscribeLeaderboard(
        (rows) => {
          setEntries(rows);
          setLoading(false);
          setError(null);
        },
        (err) => {
          setError(err.message);
          setLoading(false);
        },
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to connect to Firebase.");
      setLoading(false);
    }
    return () => {
      unsubscribe?.();
    };
  }, []);

  return (
    <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="quiz-card-shadow overflow-hidden rounded-2xl border border-border bg-card">
        <div className="quiz-navy-band flex flex-wrap items-center justify-between gap-4 px-6 py-6 sm:px-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-navy-foreground/75">
              <Trophy className="size-4" aria-hidden="true" />
              <span>Live Firestore Rankings</span>
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold text-navy-foreground sm:text-3xl">
              Leaderboard
            </h1>
          </div>
          <Button asChild variant="secondary" size="sm" className="gap-1.5">
            <Link to="/">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Take Quiz
            </Link>
          </Button>
        </div>

        <div className="p-4 sm:p-6">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin text-brand" aria-hidden="true" />
              <span>Loading live leaderboard...</span>
            </div>
          ) : error ? (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive-soft p-4 text-sm text-destructive"
            >
              <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">Unable to load leaderboard from Firebase</p>
                <p className="mt-1 opacity-90">{error}</p>
              </div>
            </div>
          ) : entries.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-display text-lg font-semibold text-card-foreground">
                No scores recorded yet
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Complete the quiz to claim the #1 spot on the live leaderboard.
              </p>
              <Button asChild className="mt-5">
                <Link to="/">Start Quiz</Link>
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <th className="px-3 py-3">Rank</th>
                    <th className="px-3 py-3">Player</th>
                    <th className="px-3 py-3 text-right">Score</th>
                    <th className="px-3 py-3 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {entries.map((entry, idx) => {
                    const rank = idx + 1;
                    return (
                      <tr key={entry.id} className="hover:bg-muted/40">
                        <td className="px-3 py-3.5 font-mono font-semibold">
                          <span
                            className={`inline-flex size-7 items-center justify-center rounded-full text-xs ${
                              rank === 1
                                ? "bg-primary text-primary-foreground"
                                : rank <= 3
                                  ? "bg-accent text-accent-foreground"
                                  : "text-muted-foreground"
                            }`}
                          >
                            {rank}
                          </span>
                        </td>
                        <td className="px-3 py-3.5 font-medium text-card-foreground">
                          {entry.name}
                        </td>
                        <td className="px-3 py-3.5 text-right font-mono font-semibold text-primary">
                          {entry.score} / {entry.totalQuestions}
                        </td>
                        <td className="px-3 py-3.5 text-right text-xs text-muted-foreground">
                          {formatTimestamp(entry.timestampMs)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}