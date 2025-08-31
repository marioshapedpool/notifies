import { FastifyPluginAsync } from "fastify";
import {
  NotifyRequest,
  NotifyResponse,
  notifyResponseSchema,
  notifySchema,
} from "../types/notify";
// import { notificationQueue } from "../queues/notification.queue";

const notifyRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.post<{ Body: NotifyRequest; Reply: NotifyResponse }>(
    "/notify",
    {
      schema: {
        body: notifySchema,
        response: {
          200: notifyResponseSchema,
        },
      },
    },
    async (req, reply) => {
      const { template, recipient, channels, data, user_id } = req.body;

      const notificationId = crypto.randomUUID();

      await fastify.prisma.notifications.create({
        data: {
          id: notificationId,
          // retrieve user_id from http cookies the user, not frontend
          user_id: user_id,
          template_id: template, // UUID del template
          recipient_email: recipient.email || null,
          recipient_phone: recipient.phone || null,
          channels: channels,
          status: "pending",
          ...(data &&
            Object.keys(data).length > 0 && {
              error_message: JSON.stringify(data),
            }),
        },
      });

      /*
      for (const channel of channels) {
        await notificationQueue.add("send", {
          notificationId,
          channel,
          template,
          recipient,
          data,
        });
      }
      */

      return {
        success: true,
        notification_id: notificationId,
        queued_channels: channels,
        estimated_delivery: new Date(Date.now() + 60_000).toISOString(),
      };
    }
  );
};

export default notifyRoutes;
