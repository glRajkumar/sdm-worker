import type { Job } from "bullmq";

import { welcome, forgotPass, resendVerifyEmail } from "./mail-templates/index.js";
import { transporter } from "./services/transporter.js";
import { env } from "./utils/enums.js";

export async function distributor(job: Job) {
  const jobType = job.name

  if (jobType === "mail") {
    const { type, email, ...data } = job.data

    const mailHandlers: any = {
      "welcome": welcome,
      "forgot-pass": forgotPass,
      "resend-verify-mail": resendVerifyEmail,
    }

    const handler = mailHandlers[type]

    if (handler) {
      const result = handler(data)
      const { html, subject } = result instanceof Promise ? await result : result

      await transporter.sendMail({
        to: email,
        from: env.EMAIL_ID,
        subject,
        html
      })
    }
  }
}