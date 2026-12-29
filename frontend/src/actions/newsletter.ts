"use server";

import { normalizeEmail } from "@/lib/email";
import { allowFormSubmission } from "@/lib/form-rate-limit";
import type { NewsletterState } from "@/lib/newsletter";
import { messages } from "@/i18n";

/**
 * Newsletter sign-up (Server Action, used with `useActionState`). Each visitor is limited to a
 * few attempts every ten minutes (`allowFormSubmission`).
 *
 * Not connected yet: the address is validated but not stored or sent anywhere. Connect it to
 * the chosen email provider at the marked line before launch.
 */
export async function subscribeToNewsletter(
  _previous: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  if (!(await allowFormSubmission("newsletter"))) {
    return { status: "error", message: messages.formMessages.tooManyAttempts };
  }

  const email = normalizeEmail(formData.get("email"));
  if (!email) {
    return { status: "error", message: messages.formMessages.invalidEmail };
  }

  // TODO(newsletter): send `email` to the email provider here.

  return { status: "success", message: messages.formMessages.newsletterJoined };
}
