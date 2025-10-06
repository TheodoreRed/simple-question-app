import { z } from "zod";

export const UserSchema = z.object({
  id: z.number().int(),
  email: z.email(),
  display_name: z.string().nullable(),
  created_at: z.iso.datetime(),
});

export const UserInsertSchema = z.object({
  email: z.email(),
  display_name: z.string().optional().nullable(),
});

export type User = z.infer<typeof UserSchema>;
export type NewUser = z.infer<typeof UserInsertSchema>;
