export async function list(/* { userId, questionId?, after?, before? } */) {
  return [];
}

export async function create(/* { userId, questionId, is_correct, answer_text?, choice_id?, duration_ms? } */) {
  // Later: also update user_question_stats
  return { id: 1 };
}
