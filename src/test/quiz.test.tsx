import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { QUIZ_QUESTIONS, QUESTION_TIME_SECONDS, OPTION_LABELS } from "@/data/questions";
import { QuizActive } from "@/components/QuizActive";

describe("Azhar Quiz Master rules", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("has exactly 10 HTML, CSS, and JavaScript questions with 4 options (A-D) each", () => {
    expect(QUIZ_QUESTIONS).toHaveLength(10);
    expect(QUESTION_TIME_SECONDS).toBe(30);
    expect(OPTION_LABELS).toEqual(["A", "B", "C", "D"]);

    const topics = new Set(QUIZ_QUESTIONS.map((q) => q.topic));
    expect(topics).toEqual(new Set(["HTML", "CSS", "JavaScript"]));

    for (const q of QUIZ_QUESTIONS) {
      expect(q.options).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThanOrEqual(3);
    }
  });

  it("starts at 30s, auto-advances when time runs out, and resets back to 30s on the next question", () => {
    const onAdvance = vi.fn();
    const firstQuestion = QUIZ_QUESTIONS[0]!;
    const secondQuestion = QUIZ_QUESTIONS[1]!;

    const { rerender } = render(
      <QuizActive
        playerName="Azhar"
        question={firstQuestion}
        questionIndex={0}
        totalQuestions={10}
        score={0}
        onAdvance={onAdvance}
      />,
    );

    expect(screen.getByRole("timer")).toHaveTextContent("30s");

    for (let i = 0; i < 30; i += 1) {
      act(() => {
        vi.advanceTimersByTime(1000);
      });
    }

    expect(onAdvance).toHaveBeenCalledTimes(1);
    expect(onAdvance).toHaveBeenCalledWith(false);

    rerender(
      <QuizActive
        playerName="Azhar"
        question={secondQuestion}
        questionIndex={1}
        totalQuestions={10}
        score={0}
        onAdvance={onAdvance}
      />,
    );

    expect(screen.getByRole("timer")).toHaveTextContent("30s");
  });

  it("shows instant green/red feedback on selection and reports correctness on advance", () => {
    const onAdvance = vi.fn();
    const firstQuestion = QUIZ_QUESTIONS[0]!;
    const wrongIdx = firstQuestion.correctIndex === 0 ? 1 : 0;

    render(
      <QuizActive
        playerName="Azhar"
        question={firstQuestion}
        questionIndex={0}
        totalQuestions={10}
        score={0}
        onAdvance={onAdvance}
      />,
    );

    const optionButtons = screen.getByRole("group", { name: "Answer options" }).querySelectorAll("button");
    expect(optionButtons).toHaveLength(4);

    fireEvent.click(optionButtons[wrongIdx]!);

    expect(optionButtons[wrongIdx]).toHaveAttribute("data-state", "wrong");
    expect(optionButtons[firstQuestion.correctIndex]).toHaveAttribute("data-state", "correct");
    expect(screen.getByRole("status")).toHaveTextContent("Incorrect");

    fireEvent.click(screen.getByRole("button", { name: /Next Question/i }));
    expect(onAdvance).toHaveBeenCalledWith(false);
  });
});