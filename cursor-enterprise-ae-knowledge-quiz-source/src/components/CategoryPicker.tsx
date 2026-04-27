import type { Category, CategoryId } from "../data";

type CategoryPickerProps = {
  categories: Category[];
  selectedCategoryId: CategoryId | "all";
  onSelect: (categoryId: CategoryId | "all") => void;
  questionCounts: Record<CategoryId, number>;
  flashcardCounts: Record<CategoryId, number>;
};

export function CategoryPicker({
  categories,
  selectedCategoryId,
  onSelect,
  questionCounts,
  flashcardCounts,
}: CategoryPickerProps) {
  return (
    <section className="panel">
      <div className="section-heading">
        <p className="eyebrow">Choose A Study Area</p>
        <h2>Pick one category or practice everything</h2>
      </div>
      <div className="category-grid">
        <button
          className={selectedCategoryId === "all" ? "category-card active" : "category-card"}
          onClick={() => onSelect("all")}
          type="button"
        >
          <span className="category-dot all" />
          <strong>All Topics</strong>
          <p>Mix every question and flashcard together.</p>
          <small>Full practice mode</small>
        </button>

        {categories.map((category) => (
          <button
            className={selectedCategoryId === category.id ? "category-card active" : "category-card"}
            key={category.id}
            onClick={() => onSelect(category.id)}
            type="button"
          >
            <span className={`category-dot ${category.color}`} />
            <strong>{category.title}</strong>
            <p>{category.description}</p>
            <small>
              {questionCounts[category.id]} questions · {flashcardCounts[category.id]} cards
            </small>
          </button>
        ))}
      </div>
    </section>
  );
}
