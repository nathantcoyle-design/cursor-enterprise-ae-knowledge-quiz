import { useMemo, useState } from "react";
import "./App.css";
import { CategoryPicker } from "./components/CategoryPicker";
import { FlashcardDeck } from "./components/FlashcardDeck";
import { ProgressSummary } from "./components/ProgressSummary";
import { QuizCard } from "./components/QuizCard";
import { ScoreBoard } from "./components/ScoreBoard";
import {
  categories,
  flashcards,
  questions,
  type CategoryId,
  type QuizQuestion,
} from "./data";

type StudyMode = "quiz" | "flashcards";
const passingPercent = 90;

function shuffleQuestionIds() {
  return questions
    .map((question) => question.id)
    .sort(() => Math.random() - 0.5);
}

function countByCategory<T extends { categoryId: CategoryId }>(items: T[]) {
  return categories.reduce(
    (counts, category) => ({
      ...counts,
      [category.id]: items.filter((item) => item.categoryId === category.id).length,
    }),
    {} as Record<CategoryId, number>,
  );
}

function App() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<CategoryId | "all">("all");
  const [studyMode, setStudyMode] = useState<StudyMode>("quiz");
  const [quizIndex, setQuizIndex] = useState(0);
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answeredIds, setAnsweredIds] = useState<Set<string>>(new Set());
  const [correctIds, setCorrectIds] = useState<Set<string>>(new Set());
  const [learnedCardIds, setLearnedCardIds] = useState<Set<string>>(new Set());
  const [missedQuestions, setMissedQuestions] = useState<QuizQuestion[]>([]);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [allTopicQuestionOrder, setAllTopicQuestionOrder] = useState(() => shuffleQuestionIds());

  const questionsById = useMemo(
    () => new Map(questions.map((question) => [question.id, question])),
    [],
  );

  const filteredQuestions = useMemo(
    () =>
      selectedCategoryId === "all"
        ? allTopicQuestionOrder
            .map((questionId) => questionsById.get(questionId))
            .filter((question): question is QuizQuestion => Boolean(question))
        : questions.filter((question) => question.categoryId === selectedCategoryId),
    [allTopicQuestionOrder, questionsById, selectedCategoryId],
  );

  const filteredFlashcards = useMemo(
    () =>
      selectedCategoryId === "all"
        ? flashcards
        : flashcards.filter((card) => card.categoryId === selectedCategoryId),
    [selectedCategoryId],
  );

  const questionCounts = useMemo(() => countByCategory(questions), []);
  const flashcardCounts = useMemo(() => countByCategory(flashcards), []);
  const currentQuestion = filteredQuestions[quizIndex];
  const currentFlashcard = filteredFlashcards[flashcardIndex];
  const filteredQuestionIds = useMemo(
    () => new Set(filteredQuestions.map((question) => question.id)),
    [filteredQuestions],
  );
  const answeredCount = Array.from(answeredIds).filter((id) => filteredQuestionIds.has(id)).length;
  const correctCount = Array.from(correctIds).filter((id) => filteredQuestionIds.has(id)).length;
  const accuracy = answeredCount === 0 ? 0 : Math.round((correctCount / answeredCount) * 100);
  const isQuizComplete = answeredCount === filteredQuestions.length;
  const hasPassed = isQuizComplete && accuracy >= passingPercent;

  function selectCategory(categoryId: CategoryId | "all") {
    setSelectedCategoryId(categoryId);
    if (categoryId === "all") {
      setAllTopicQuestionOrder(shuffleQuestionIds());
    }
    setQuizIndex(0);
    setFlashcardIndex(0);
    setSelectedAnswer(null);
    setIsCardFlipped(false);
  }

  function answerQuestion(answer: string) {
    if (!currentQuestion || selectedAnswer) {
      return;
    }

    setSelectedAnswer(answer);
    setAnsweredIds((previous) => new Set(previous).add(currentQuestion.id));

    if (answer === currentQuestion.correctAnswer) {
      setCorrectIds((previous) => new Set(previous).add(currentQuestion.id));
    } else {
      setMissedQuestions((previous) => [...previous, currentQuestion]);
    }
  }

  function goToNextQuestion() {
    setSelectedAnswer(null);
    setQuizIndex((previous) => Math.min(previous + 1, filteredQuestions.length));
  }

  function markFlashcardLearned() {
    if (!currentFlashcard || learnedCardIds.has(currentFlashcard.id)) {
      return;
    }

    setLearnedCardIds((previous) => new Set(previous).add(currentFlashcard.id));
  }

  function goToNextFlashcard() {
    if (filteredFlashcards.length === 0) {
      return;
    }

    setIsCardFlipped(false);
    setFlashcardIndex((previous) => (previous + 1) % filteredFlashcards.length);
  }

  function goToPreviousFlashcard() {
    if (filteredFlashcards.length === 0) {
      return;
    }

    setIsCardFlipped(false);
    setFlashcardIndex((previous) =>
      previous === 0 ? filteredFlashcards.length - 1 : previous - 1,
    );
  }

  function resetSession() {
    setQuizIndex(0);
    setFlashcardIndex(0);
    setSelectedAnswer(null);
    setAnsweredIds(new Set());
    setCorrectIds(new Set());
    setLearnedCardIds(new Set());
    setMissedQuestions([]);
    setIsCardFlipped(false);
    setAllTopicQuestionOrder(shuffleQuestionIds());
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Internal AE Practice Game</p>
          <h1>Cursor Enterprise AE Knowledge Quiz</h1>
          <p className="hero-copy">
            Practice the onboarding guide with multiple choice questions and flashcards.
            You pass the quiz by answering at least {passingPercent}% correctly.
          </p>
        </div>
        <div className="hero-actions">
          <button className="secondary-action" onClick={resetSession} type="button">
            Reset session
          </button>
        </div>
      </section>

      <ScoreBoard
        answeredCount={answeredCount}
        correctCount={correctCount}
        isComplete={isQuizComplete}
        learnedCount={learnedCardIds.size}
        passingPercent={passingPercent}
        totalFlashcards={filteredFlashcards.length}
        totalQuestions={filteredQuestions.length}
      />

      {isQuizComplete && (
        <section className={hasPassed ? "goal-banner pass" : "goal-banner fail"}>
          <strong>{hasPassed ? "Passed." : "Needs review."}</strong>
          <span>
            You finished with {accuracy}% correct. {hasPassed ? "Great work." : `Review missed questions and try again to reach ${passingPercent}%.`}
          </span>
        </section>
      )}

      <CategoryPicker
        categories={categories}
        flashcardCounts={flashcardCounts}
        onSelect={selectCategory}
        questionCounts={questionCounts}
        selectedCategoryId={selectedCategoryId}
      />

      <section className="mode-tabs" aria-label="Study mode">
        <button
          className={studyMode === "quiz" ? "mode-tab active" : "mode-tab"}
          onClick={() => setStudyMode("quiz")}
          type="button"
        >
          Multiple Choice
        </button>
        <button
          className={studyMode === "flashcards" ? "mode-tab active" : "mode-tab"}
          onClick={() => setStudyMode("flashcards")}
          type="button"
        >
          Flashcards
        </button>
      </section>

      <div className="study-layout">
        {studyMode === "quiz" ? (
          <QuizCard
            currentIndex={Math.min(quizIndex, filteredQuestions.length - 1)}
            onAnswer={answerQuestion}
            onNext={goToNextQuestion}
            question={currentQuestion}
            selectedAnswer={selectedAnswer}
            total={filteredQuestions.length}
          />
        ) : (
          <FlashcardDeck
            card={currentFlashcard}
            currentIndex={flashcardIndex}
            isFlipped={isCardFlipped}
            isLearned={currentFlashcard ? learnedCardIds.has(currentFlashcard.id) : false}
            onFlip={() => setIsCardFlipped((previous) => !previous)}
            onLearned={markFlashcardLearned}
            onNext={goToNextFlashcard}
            onPrevious={goToPreviousFlashcard}
            total={filteredFlashcards.length}
          />
        )}

        <ProgressSummary
          answeredIds={answeredIds}
          categories={categories}
          flashcardCounts={flashcardCounts}
          learnedCardIds={learnedCardIds}
          missedQuestions={missedQuestions}
          questionCounts={questionCounts}
        />
      </div>
    </main>
  );
}

export default App;
