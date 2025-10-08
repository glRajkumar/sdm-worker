import { serve } from '@hono/node-server';

import { Worker } from 'bullmq';
import { Hono } from 'hono';

import { distributor } from './distributor.js';
import { env } from './utils/enums.js';

const worker = new Worker('sdm', distributor, {
  connection: { url: env.REDIS_URL },
  removeOnFail: { age: 24 * 60 * 60 },
  removeOnComplete: { count: 0 },
})

worker.on("ready", () => {
  console.log("ready")
})

worker.on("failed", (job, err) => {
  console.error(`job failed:`, err.message)
})

worker.on("ioredis:close", () => {
  console.log("ioredis:close")
})

const app = new Hono().basePath("api")

app.get("/health", c => c.json({ status: "ok" }))

const port = Number(process.env.PORT || 5001)
console.log(`Server is running on http://localhost:${port}`)

serve({
  fetch: app.fetch,
  port
})
