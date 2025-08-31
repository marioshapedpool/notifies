import Fastify, { FastifyInstance } from "fastify";
import {
  ZodTypeProvider,
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import notifyRoutes from "./routes/notify";

import prismaPlugin from "./plugins/prisma";

const server: FastifyInstance = Fastify({
  logger: true,
}).withTypeProvider<ZodTypeProvider>();

server.register(prismaPlugin);
server.setValidatorCompiler(validatorCompiler);
server.setSerializerCompiler(serializerCompiler);

server.register(notifyRoutes, { prefix: "/api/v1" });

const start = async () => {
  try {
    await server.listen({ port: 3000 });

    const address = server.server.address();
    const port = typeof address === "string" ? address : address?.port;
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
