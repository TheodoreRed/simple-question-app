import { z } from "zod";

export const QuestionAttemptSchema = z.object({
  id: z.number().int(),
  user_id: z.number().int(),
  question_id: z.number().int(),
  is_correct: z.boolean(),
  answer_text: z.string().nullable(),
  choice_id: z.number().int().nullable(),
  answered_at: z.iso.datetime(),
  duration_ms: z.number().int().nullable(),
});

export const QuestionAttemptInsertSchema = z.object({
  user_id: z.number().int(),
  question_id: z.number().int(),
  is_correct: z.boolean(),
  answer_text: z.string().optional().nullable(),
  choice_id: z.number().int().optional().nullable(),
  answered_at: z.iso.datetime().optional(), // let DB default handle it if omitted
  duration_ms: z.number().int().optional().nullable(),
});

export type QuestionAttempt = z.infer<typeof QuestionAttemptSchema>;
export type NewQuestionAttempt = z.infer<typeof QuestionAttemptInsertSchema>;
