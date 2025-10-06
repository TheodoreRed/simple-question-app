import { z } from "zod";

export const QuestionKind = z.enum(["multiple_choice", "short_answer"]);

export const QuestionSchema = z.object({
  id: z.number().int(),
  owner_user_id: z.number().int(),
  folder_id: z.number().int(),
  kind: QuestionKind,
  text: z.string(),
  expected_answer: z.string().nullable(),
  explanation: z.string().nullable(),
  created_at: z.iso.datetime(),
  updated_at: z.iso.datetime(),
});

export const QuestionInsertSchema = z.object({
  owner_user_id: z.number().int(),
  folder_id: z.number().int(),
  kind: QuestionKind,
  text: z.string(),
  expected_answer: z.string().optional().nullable(),
  explanation: z.string().optional().nullable(),
});

export type Question = z.infer<typeof QuestionSchema>;
export type NewQuestion = z.infer<typeof QuestionInsertSchema>;
