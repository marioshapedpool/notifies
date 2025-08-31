import { z } from "zod";

export const userSchema = z.object({
  email: z.email(),
});

export const userResponseSchema = z.object({
  id: z.uuid(),
  email: z.email(),
});

export type UserRequest = z.infer<typeof userSchema>;
export type UserResponse = z.infer<typeof userResponseSchema>;
