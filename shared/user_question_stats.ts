import { z } from "zod";

export const UserQuestionStatsSchema = z.object({
  user_id: z.number().int(),
  question_id: z.number().int(),
  total_attempts: z.number().int(),
  correct_count: z.number().int(),
  incorrect_count: z.number().int(),
  last_attempted: z.iso.datetime().nullable(),
});

export type UserQuestionStats = z.infer<typeof UserQuestionStatsSchema>;
