import type { QuizQuestion } from "../data";

type QuizCardProps = {
  question: QuizQuestion | undefined;
  selectedAnswer: string | null;
  onAnswer: (answer: string) => void;
  onNext: () => void;
  currentIndex: number;
  total: number;
};

export function QuizCard({
  question,
  selectedAnswer,
  onAnswer,
  onNext,
  currentIndex,
  total,
}: QuizCardProps) {
  if (!question) {
    return (
      <section className="panel empty-state">
        <p className="eyebrow">Quiz Complete</p>
        <h2>You answered every question in this category.</h2>
        <p>Switch categories or review flashcards to keep earning mastery.</p>
      </section>
    );
  }

  const isAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <section className="panel quiz-card">
      <div className="quiz-meta">
        <span>Question {currentIndex + 1} of {total}</span>
        <span>90% to pass</span>
      </div>
      <h2>{question.question}</h2>
      <div className="answer-list">
        {question.options.map((option) => {
          const isSelected = selectedAnswer === option;
          const shouldShowCorrect = isAnswered && option === question.correctAnswer;
          const shouldShowWrong = isAnswered && isSelected && !shouldShowCorrect;

          return (
            <button
              className={[
                "answer-button",
                shouldShowCorrect ? "correct" : "",
                shouldShowWrong ? "wrong" : "",
                isSelected ? "selected" : "",
              ].join(" ")}
              disabled={isAnswered}
              key={option}
              onClick={() => onAnswer(option)}
              type="button"
            >
              {option}
            </button>
          );
        })}
      </div>
      {isAnswered && (
        <div className={isCorrect ? "feedback correct" : "feedback wrong"}>
          <strong>{isCorrect ? "Correct" : "Not quite"}</strong>
          <p>{question.explanation}</p>
          <button className="primary-action" onClick={onNext} type="button">
            Next question
          </button>
        </div>
      )}
    </section>
  );
}
