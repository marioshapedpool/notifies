import { z } from "zod";

export const notifySchema = z.object({
  template: z.uuid(),
  user_id: z.uuid(),
  recipient: z.object({
    email: z.email().optional(),
    phone: z.string().optional(),
  }),
  channels: z.array(z.enum(["email", "sms"])),
  data: z.record(z.string(), z.any()),
});

export const notifyResponseSchema = z.object({
  success: z.boolean(),
  notification_id: z.uuid(),
  queued_channels: z.array(z.string()),
  estimated_delivery: z.string(),
});

export type NotifyRequest = z.infer<typeof notifySchema>;
export type NotifyResponse = z.infer<typeof notifyResponseSchema>;
