import type { Flashcard } from "../data";

type FlashcardDeckProps = {
  card: Flashcard | undefined;
  currentIndex: number;
  total: number;
  isFlipped: boolean;
  isLearned: boolean;
  onFlip: () => void;
  onLearned: () => void;
  onNext: () => void;
  onPrevious: () => void;
};

export function FlashcardDeck({
  card,
  currentIndex,
  total,
  isFlipped,
  isLearned,
  onFlip,
  onLearned,
  onNext,
  onPrevious,
}: FlashcardDeckProps) {
  if (!card) {
    return (
      <section className="panel empty-state">
        <p className="eyebrow">No Flashcards</p>
        <h2>This category does not have flashcards yet.</h2>
      </section>
    );
  }

  return (
    <section className="panel flashcard-section">
      <div className="quiz-meta">
        <span>Flashcard {currentIndex + 1} of {total}</span>
        <span>{isLearned ? "Learned" : "Practice"}</span>
      </div>
      <button className={isFlipped ? "flashcard flipped" : "flashcard"} onClick={onFlip} type="button">
        <span className="eyebrow">{isFlipped ? "Answer" : "Prompt"}</span>
        <strong>{isFlipped ? card.back : card.front}</strong>
        <small>Click to flip</small>
      </button>
      <div className="flashcard-actions">
        <button className="secondary-action" onClick={onPrevious} type="button">
          Previous
        </button>
        <button className="primary-action" disabled={isLearned} onClick={onLearned} type="button">
          {isLearned ? "Marked learned" : "Mark learned"}
        </button>
        <button className="secondary-action" onClick={onNext} type="button">
          Next
        </button>
      </div>
    </section>
  );
}
