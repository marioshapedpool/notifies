import { FastifyPluginAsync } from "fastify";
import {
  UserRequest,
  UserResponse,
  userResponseSchema,
  userSchema,
} from "../types/user";

const userRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.post<{ Body: UserRequest; Reply: UserResponse }>(
    "/notify",
    {
      schema: {
        body: userSchema,
        response: {
          200: userResponseSchema,
        },
      },
    },
    async (req, reply) => {
      const { email } = req.body;

      const userID = crypto.randomUUID();

      await fastify.prisma.users.create({
        data: {
          id: userID,
          // retrieve user_id from http cookies the user, not frontend
          email: email,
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
        id: userID,
        email: email,
      };
    }
  );
};

export default userRoutes;
