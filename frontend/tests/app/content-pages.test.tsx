import { screen, within } from "@testing-library/react";
import type { Metadata } from "next";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import AccessibilityPage, { metadata as accessibilityMeta } from "@/app/(site)/accessibility/page";
import ContactPage, { metadata as contactMeta } from "@/app/(site)/contact/page";
import CorporatePage, { metadata as corporateMeta } from "@/app/(site)/corporate-wellness/page";
import FaqPage, { metadata as faqMeta } from "@/app/(site)/faq/page";
import PrivacyPage, { metadata as privacyMeta } from "@/app/(site)/privacy/page";
import TermsPage, { metadata as termsMeta } from "@/app/(site)/terms/page";
import { ACCESSIBILITY_STATEMENT } from "@/constants/accessibility";
import { CONTACT_REASONS } from "@/constants/contact";
import { FAQ_CONTENT } from "@/constants/faq";
import { PAGE_SEO } from "@/constants/seo";

import { renderPage } from "./render-page";

const PAGES: [string, () => ReactElement, Metadata, string][] = [
  ["Contact", () => <ContactPage />, contactMeta, "contact us"],
  ["Corporate", () => <CorporatePage />, corporateMeta, "corporate wellness"],
  ["Privacy", () => <PrivacyPage />, privacyMeta, "privacy policy"],
  ["Terms", () => <TermsPage />, termsMeta, "terms of service"],
  ["Accessibility", () => <AccessibilityPage />, accessibilityMeta, "accessibility"],
  ["FAQ", () => <FaqPage />, faqMeta, "frequently asked questions"],
];

describe.each(PAGES)("%s page", (title, page, metadata, heading) => {
  it("renders its heading inside the main landmark", () => {
    renderPage(page());

    expect(screen.getByRole("main")).toContainElement(
      screen.getByRole("heading", { level: 1, name: heading }),
    );
  });

  it("has its own title and description", () => {
    expect(metadata.title).toBe(PAGE_SEO[title.toLowerCase() as keyof typeof PAGE_SEO].title);
    expect(metadata.description).toEqual(expect.any(String));
  });

  it("asks the navbar for dark text over the light page", () => {
    renderPage(page());

    expect(screen.getByRole("main").querySelector("[data-light-page]")).not.toBeNull();
  });
});

describe("Contact page", () => {
  it("gives the phone number and a WhatsApp chat before the form", () => {
    renderPage(<ContactPage />);

    const call = screen.getByRole("link", { name: "+971 55 968 5833" });
    const chat = screen.getByRole("link", { name: "Chat on WhatsApp" });
    const form = screen.getByRole("form", { name: "Contact us" });
    expect(call).toHaveAttribute("href", "tel:+971559685833");
    expect(new URL(chat.getAttribute("href") ?? "").searchParams.get("text")).toBe(
      "Hello Restora, I have a question.",
    );
    expect(chat.compareDocumentPosition(form) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("no longer offers gift cards as a contact reason", () => {
    expect(CONTACT_REASONS).not.toContain("Gift cards");
    expect(CONTACT_REASONS).toContain("Corporate wellness");
  });
});

describe("Corporate wellness page", () => {
  it("asks companies to enquire on WhatsApp about their team", () => {
    renderPage(<CorporatePage />);

    const chat = screen.getByRole("link", { name: "Chat on WhatsApp" });
    expect(new URL(chat.getAttribute("href") ?? "").searchParams.get("text")).toBe(
      "Hello Restora, I'd like to ask about corporate wellness for my team.",
    );
  });
});

describe("Accessibility page", () => {
  it("states the conformance target and how to report a barrier", () => {
    renderPage(<AccessibilityPage />);

    expect(screen.getByText(/\(WCAG\) 2\.2 at level AA/)).toBeInTheDocument();
    ACCESSIBILITY_STATEMENT.sections.forEach(({ heading }) =>
      expect(screen.getByRole("heading", { level: 2, name: heading })).toBeInTheDocument(),
    );
    expect(screen.getAllByRole("link", { name: /contact/i })[0]).toHaveAttribute(
      "href",
      "/contact",
    );
  });
});

describe("FAQ page", () => {
  it("groups the questions, each one expandable to its answer", () => {
    renderPage(<FaqPage />);

    FAQ_CONTENT.groups.forEach(({ heading, items }) => {
      const group = screen.getByRole("region", { name: heading });
      items.forEach(({ title, body }) =>
        expect(within(group).getByText(title).closest("details")).toContainElement(
          within(group).getByText(body),
        ),
      );
    });
  });
});
