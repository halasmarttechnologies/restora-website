"use server";

import { CONTACT_REASONS } from "@/constants/contact";
import { messages } from "@/i18n";
import { allowFormSubmission } from "@/lib/form-rate-limit";
import {
  attachmentError,
  isImageFile,
  validateContactFields,
  type ContactState,
} from "@/lib/contact";

const SUCCESS: ContactState = {
  status: "success",
  message: messages.formMessages.contactSent,
};

/**
 * Contact form submission (Server Action, used with `useActionState`). Every field is checked
 * again here, because anything sent from the browser can be forged, and each visitor is limited
 * to a few submissions every ten minutes (`allowFormSubmission`).
 *
 * Not connected yet: the message is validated but not stored or sent anywhere. Connect it to
 * the chosen email provider at the marked line before launch.
 */
export async function sendContactMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: a field people never see. Bots that fill it get a normal-looking success.
  if (formData.get("website")) return SUCCESS;

  const { values, errors } = validateContactFields(formData, CONTACT_REASONS);

  // Before the attachments are read, so a flood of submissions costs almost nothing.
  if (!(await allowFormSubmission("contact"))) {
    return { status: "error", message: messages.formMessages.tooManyAttempts, errors: {}, values };
  }

  const files = formData
    .getAll("attachments")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);
  const fileError = attachmentError(files);
  if (fileError) {
    errors.attachments = fileError;
  } else if (!(await Promise.all(files.map(isImageFile))).every(Boolean)) {
    errors.attachments = messages.formMessages.notAnImage;
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: messages.formMessages.checkFields,
      errors,
      values,
    };
  }

  // TODO(contact): send `values` and `files` to the email provider here.

  return SUCCESS;
}
