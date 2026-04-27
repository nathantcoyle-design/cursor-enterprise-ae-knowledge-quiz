import type { Category, CategoryId, QuizQuestion } from "../data";

type ProgressSummaryProps = {
  categories: Category[];
  missedQuestions: QuizQuestion[];
  answeredIds: Set<string>;
  learnedCardIds: Set<string>;
  questionCounts: Record<CategoryId, number>;
  flashcardCounts: Record<CategoryId, number>;
};

export function ProgressSummary({
  categories,
  missedQuestions,
  answeredIds,
  learnedCardIds,
  questionCounts,
  flashcardCounts,
}: ProgressSummaryProps) {
  const idPrefixes: Record<CategoryId, string[]> = {
    "product-basics": ["q-product", "f-product"],
    "advanced-workflows": ["q-advanced", "f-advanced"],
    "enterprise-readiness": ["q-enterprise", "f-enterprise"],
    "buyer-personas": ["q-persona", "f-persona"],
    "objection-handling": ["q-objection", "f-objection"],
    "demo-flow": ["q-demo", "f-demo"],
  };

  const recommendations = categories
    .map((category) => {
      const totalItems = questionCounts[category.id] + flashcardCounts[category.id];
      const prefixes = idPrefixes[category.id];
      const answered = Array.from(answeredIds).filter((id) =>
        prefixes.some((prefix) => id.startsWith(prefix)),
      ).length;
      const learned = Array.from(learnedCardIds).filter((id) =>
        prefixes.some((prefix) => id.startsWith(prefix)),
      ).length;

      return {
        category,
        score: totalItems === 0 ? 0 : answered + learned,
        totalItems,
      };
    })
    .sort((a, b) => a.score - b.score)
    .slice(0, 2);

  return (
    <section className="panel summary-panel">
      <div className="section-heading">
        <p className="eyebrow">Progress Summary</p>
        <h2>What to review next</h2>
      </div>

      {missedQuestions.length > 0 ? (
        <div className="missed-list">
          <h3>Missed questions</h3>
          {missedQuestions.slice(-4).map((question) => (
            <article key={question.id}>
              <strong>{question.question}</strong>
              <p>{question.explanation}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="calm-copy">No missed questions yet. Keep going until you hit the point goal.</p>
      )}

      <div className="recommendations">
        <h3>Recommended study areas</h3>
        {recommendations.map(({ category, score, totalItems }) => (
          <div className="recommendation" key={category.id}>
            <span className={`category-dot ${category.color}`} />
            <div>
              <strong>{category.title}</strong>
              <p>{score} of {totalItems} items touched</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
