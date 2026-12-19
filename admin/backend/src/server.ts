import { env } from "./lib/env"
import { logger } from "./lib/logger"
import { createApp } from "./app"
import { redis, closeRedisClient } from "./lib/redis"
import { prisma } from "./lib/prisma"
import { registerGracefulShutdown } from "./lib/shutdown"

const app = createApp()

const httpServer = app.listen(env.PORT, () => {
  logger.info(`exchlotus admin backend listening on http://127.0.0.1:${env.PORT}`)
})

registerGracefulShutdown({
  httpServer,
  timeoutMs: env.SHUTDOWN_TIMEOUT_MS,
  afterDrain: [
    { name: "redis", run: () => closeRedisClient(redis) },
    { name: "prisma", run: () => prisma.$disconnect() },
  ],
})
