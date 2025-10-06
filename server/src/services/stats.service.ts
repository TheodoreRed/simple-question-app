export async function overview(/* userId */) {
  return { attempts: 0, correct: 0, incorrect: 0, accuracy_pct: 0 };
}

export async function forQuestion(/* userId, questionId */) {
  return {
    total_attempts: 0,
    correct_count: 0,
    incorrect_count: 0,
    last_attempted: null,
  };
}
