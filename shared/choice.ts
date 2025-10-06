import { z } from "zod";

export const ChoiceSchema = z.object({
  id: z.number().int(),
  question_id: z.number().int(),
  text: z.string(),
  is_correct: z.boolean(),
});

export const ChoiceInsertSchema = z.object({
  question_id: z.number().int(),
  text: z.string(),
  is_correct: z.boolean().optional(), // DB default FALSE
});

export type Choice = z.infer<typeof ChoiceSchema>;
export type NewChoice = z.infer<typeof ChoiceInsertSchema>;
