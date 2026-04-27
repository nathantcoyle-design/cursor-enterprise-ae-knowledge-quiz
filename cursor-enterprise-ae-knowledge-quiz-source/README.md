# Cursor Enterprise AE Knowledge Quiz

A small internal learning game for practicing Cursor Enterprise AE onboarding material.

It includes:

- Multiple choice questions with instant feedback.
- Flashcards for key terms, objections, and buyer messages.
- A pass/fail quiz score with 90% required to pass.
- Category-based practice across product basics, advanced workflows, enterprise readiness, personas, objections, and demo flow.

## How To Run It

Open a terminal in this project folder and run:

```bash
npm run dev
```

Then open the local URL that appears in the terminal, usually:

```text
http://localhost:5173
```

## How To Use It

1. Pick `All Topics` or choose a specific study category.
2. Use `Multiple Choice` to answer questions and track your accuracy.
3. Finish the selected quiz set with at least 90% correct to pass.
4. Use `Flashcards` to review terms and mark cards learned.
5. Review missed questions and recommended study areas in the progress summary.

## How To Edit Questions Or Flashcards

All learning content lives in:

```text
src/data.ts
```

You can add more questions by copying an existing item in the `questions` list and changing the text, answers, explanation, and category.

You can add more cards by copying an existing item in the `flashcards` list and changing the front, back, and category.

## Categories

- Product Basics
- Advanced Workflows
- Enterprise Readiness
- Buyer Personas
- Objection Handling
- Demo Flow

## Notes

This is intentionally local and lightweight. It has no login, backend, database, or external service calls.
