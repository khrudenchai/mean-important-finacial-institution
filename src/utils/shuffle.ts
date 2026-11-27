import type { OrderingBlock, QuizQuestion, ShuffledQuizQuestion } from '../types/lesson';

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Shuffles the 3 ordering blocks and guarantees they never start in 1-2-3 order.
 */
export function shuffleDerangementBlocks(blocks: OrderingBlock[]): OrderingBlock[] {
  if (blocks.length <= 1) return [...blocks];
  let shuffled = shuffleArray(blocks);
  let guard = 0;
  while (
    shuffled.every((block, idx) => block.id === idx + 1) &&
    guard < 12
  ) {
    shuffled = shuffleArray(blocks);
    guard += 1;
  }
  if (shuffled.every((block, idx) => block.id === idx + 1)) {
    // Deterministic fallback swap if random loop somehow kept 1-2-3
    shuffled = [shuffled[1], shuffled[2], shuffled[0]];
  }
  return shuffled;
}

/**
 * Shuffles both the order of questions and the order of options in every question.
 */
export function prepareShuffledQuiz(questions: QuizQuestion[]): ShuffledQuizQuestion[] {
  const shuffledQuestions = shuffleArray(questions);
  return shuffledQuestions.map((q) => ({
    ...q,
    options: shuffleArray(q.options),
  }));
}
