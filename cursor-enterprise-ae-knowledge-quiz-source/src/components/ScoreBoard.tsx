type ScoreBoardProps = {
  answeredCount: number;
  correctCount: number;
  learnedCount: number;
  totalQuestions: number;
  totalFlashcards: number;
  passingPercent: number;
  isComplete: boolean;
};

export function ScoreBoard({
  answeredCount,
  correctCount,
  learnedCount,
  totalQuestions,
  totalFlashcards,
  passingPercent,
  isComplete,
}: ScoreBoardProps) {
  const accuracy = answeredCount === 0 ? 0 : Math.round((correctCount / answeredCount) * 100);
  const progress = totalQuestions === 0 ? 0 : Math.round((answeredCount / totalQuestions) * 100);
  const result = accuracy >= passingPercent ? "Pass" : "Needs Review";

  return (
    <section className="score-card" aria-label="Score summary">
      <div>
        <p className="eyebrow">Pass / Fail</p>
        <h2>{accuracy}%</h2>
        <p className="score-subtitle">
          {isComplete ? result : `${passingPercent}% required to pass`}
        </p>
      </div>
      <div className="progress-track" aria-label={`${progress}% of quiz completed`}>
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="score-grid">
        <div>
          <strong>{answeredCount}</strong>
          <span>Answered</span>
        </div>
        <div>
          <strong>{correctCount}</strong>
          <span>Correct</span>
        </div>
        <div>
          <strong>{learnedCount}</strong>
          <span>Cards learned</span>
        </div>
        <div>
          <strong>{totalQuestions + totalFlashcards}</strong>
          <span>Study items</span>
        </div>
      </div>
    </section>
  );
}
