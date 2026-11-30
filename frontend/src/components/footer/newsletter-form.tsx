"use client";

import { useActionState } from "react";

import { subscribeToNewsletter } from "@/actions/newsletter";
import { NEWSLETTER_IDLE } from "@/lib/newsletter";
import { TextLink } from "@/components/text-link";
import { messages } from "@/i18n";

/** Email sign-up joined into one pill-shaped field, with the result announced below it. */
export function NewsletterForm() {
  const [state, formAction, isPending] = useActionState(subscribeToNewsletter, NEWSLETTER_IDLE);

  return (
    <form action={formAction} className="mt-5">
      <div className="flex rounded-md bg-brand-white ring-brand-black/40 focus-within:ring-2">
        <label htmlFor="newsletter-email" className="sr-only">
          {messages.newsletter.emailLabel}
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={messages.newsletter.emailLabel}
          className="min-w-0 flex-1 rounded-l-md bg-transparent px-4 py-3 text-base placeholder:text-brand-black/50 focus:outline-none sm:text-sm"
        />
        <button
          type="submit"
          disabled={isPending}
          className="shrink-0 border-l border-brand-black/10 px-5 text-xs tracking-[0.04em] uppercase transition-colors hover:bg-brand-black hover:text-brand-white disabled:opacity-50"
        >
          {isPending ? messages.newsletter.subscribing : messages.newsletter.subscribe}
        </button>
      </div>

      <p role="status" className="mt-3 min-h-5 text-sm">
        {state.status === "idle" ? "" : state.message}
      </p>
      <p className="mt-1 text-xs text-brand-black/60">
        {messages.newsletter.agreement}{" "}
        <TextLink href="/privacy">{messages.newsletter.privacyPolicy}</TextLink>.
      </p>
    </form>
  );
}
