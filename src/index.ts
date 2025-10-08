import { Worker } from 'bullmq';

import { distributor } from './distributor.js';
import { env } from './utils/enums.js';

const worker = new Worker('sdm', distributor, {
  connection: { url: env.REDIS_URL },
  removeOnFail: { age: 24 * 60 * 60 },
  removeOnComplete: { count: 0 },
})

worker.on("failed", (job, err) => {
  console.error(`job failed:`, err.message)
})
