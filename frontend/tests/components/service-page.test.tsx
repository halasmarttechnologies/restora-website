import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ServicePage, type ServicePageProps } from "@/components/service-page";
import { FEATURES } from "@/config/features";
import type { Service } from "@/types/service";

const service = (name: string, slug: string): Service => ({
  code: "T—09",
  name,
  description: `${name} description.`,
  category: "relax",
  href: `/services/${slug}`,
  imageSrc: `/images/${slug}.webp`,
  durations: [60, 90],
});

const REVIEWS = [
  { author: "Sam", rating: 5, date: "2026-10-01", title: "Wonderful", body: "Great." },
  { author: "Ali", rating: 4, date: "2026-10-05", title: "Lovely", body: "Good." },
] as const;

const content: ServicePageProps = {
  slug: "test-massage",
  service: service("Test Massage", "test-massage"),
  tagline: "Calm, tested, RESTORATIVE.",
  specs: [
    { label: "Duration", value: "60 or 90 minutes" },
    { label: "Pressure", value: "Medium" },
    { label: "Best for", value: "Busy weeks" },
  ],
  included: ["A short consultation", "Warm plant-based oils"],
  outcomes: { heading: "how you'll feel", words: ["looser", "lighter", "calmer"] },
  steps: {
    heading: "your session",
    items: [
      { title: "Consultation", body: "We talk first." },
      { title: "Treatment", body: "Then we begin." },
    ],
  },
  details: {
    heading: "good to know",
    items: [{ title: "what to wear", body: "Anything comfortable." }],
  },
  aftercare: {
    heading: "aftercare",
    items: [{ title: "Drink water", body: "Stay hydrated." }],
  },
  pairings: {
    heading: "pairs well with",
    services: [service("Other Massage", "other-massage")],
  },
  gallery: {
    heading: "felt by you",
    action: { label: "Find us on social", href: "https://www.instagram.com/" },
    items: [{ type: "image", src: "/images/gallery.webp", alt: "A relaxed client" }],
  },
  gift: {
    heading: "give the gift of rest",
    body: "Gift cards for any treatment.",
    action: { label: "Buy a gift card", href: "/gift-cards" },
    imageSrc: "/images/gift.webp",
  },
  reviews: { heading: "reviews", items: [] },
  images: {
    specs: "/images/specs.webp",
    outcomes: "/images/outcomes.webp",
    steps: "/images/steps.webp",
    details: "/images/details.webp",
    aftercare: "/images/aftercare.webp",
    pairings: "/images/pairings.webp",
  },
};

const region = (name: string | RegExp) => screen.getByRole("region", { name });
const imageSrc = (scope: HTMLElement) =>
  decodeURIComponent(scope.querySelector("img")?.getAttribute("src") ?? "");

describe("ServicePage", () => {
  describe("hero", () => {
    it("adds quick facts, what's included and the cancellation terms", () => {
      render(<ServicePage {...content} />);

      const hero = region("Test Massage");
      // Duration is already shown under the name, so the facts skip it.
      expect(within(hero).queryByText("60 or 90 minutes")).toBeNull();
      expect(within(hero).getByText("Pressure").tagName).toBe("DT");
      expect(within(hero).getByText("Busy weeks").tagName).toBe("DD");
      const included = within(hero).getByRole("list", { name: "What's included" });
      content.included.forEach((item) => expect(within(included).getByText(item)).toBeTruthy());
      expect(within(hero).getByText(/cancel free of charge up to 24 hours/i)).toBeInTheDocument();
    });

    it("links its rating to the reviews when there are some", () => {
      render(<ServicePage {...content} reviews={{ heading: "reviews", items: REVIEWS }} />);

      const hero = region("Test Massage");
      expect(within(hero).getByText("4.5")).toBeInTheDocument();
      expect(within(hero).getByRole("link", { name: "2 reviews" })).toHaveAttribute(
        "href",
        "#reviews",
      );
      expect(region("reviews")).toHaveAttribute("id", "reviews");
    });

    it("shows no rating while there are no reviews", () => {
      render(<ServicePage {...content} />);

      expect(within(region("Test Massage")).queryByRole("link", { name: /reviews/ })).toBeNull();
    });

    it("names the service in the page heading with its code and description", () => {
      render(<ServicePage {...content} />);

      const hero = region("Test Massage");
      expect(within(hero).getByRole("heading", { level: 1 })).toHaveTextContent("Test Massage");
      expect(within(hero).getByText("T—09")).toBeInTheDocument();
      expect(within(hero).getByText("Test Massage description.")).toBeInTheDocument();
      expect(imageSrc(hero)).toContain("/images/test-massage.webp");
    });

    it("tells the navbar the page starts on a light panel", () => {
      render(<ServicePage {...content} />);

      expect(region("Test Massage")).toHaveAttribute("data-light-page");
    });

    it("books the chosen duration through a plain GET form", () => {
      render(<ServicePage {...content} />);

      const form = screen.getByRole("form", { name: "Book Test Massage" });
      expect(form).toHaveAttribute("action", "/book");
      expect(form).toHaveAttribute("method", "get");
      expect(form.querySelector('input[type="hidden"][name="service"]')).toHaveValue(
        "test-massage",
      );

      const group = within(form).getByRole("group", { name: "Duration" });
      const [sixty, ninety] = within(group).getAllByRole("radio");
      expect(sixty).toHaveAccessibleName("60 min");
      expect(sixty).toBeChecked();
      fireEvent.click(ninety!);
      expect(ninety).toBeChecked();
      expect(within(form).getByRole("button", { name: "Book now" })).toHaveAttribute(
        "type",
        "submit",
      );
    });
  });

  describe("booking", () => {
    afterEach(() => vi.useRealTimers());

    it("shows each length's price", () => {
      render(<ServicePage {...content} />);

      const form = screen.getByRole("form", { name: "Book Test Massage" });
      expect(within(form).getByRole("radio", { name: "60 min" })).toHaveAccessibleDescription(
        "AED 450 per person",
      );
    });

    it("sends the chosen date and time on to /book", () => {
      vi.useFakeTimers({ toFake: ["Date"] });
      vi.setSystemTime(new Date("2026-12-08T12:00:00+04:00"));
      render(<ServicePage {...content} />);

      const form = screen.getByRole("form", { name: "Book Test Massage" });
      const time = within(form).getByRole("combobox", { name: "Time" });
      expect(time).toBeDisabled();

      fireEvent.click(within(form).getByRole("radio", { name: "Thursday, 10 December 2026" }));
      fireEvent.change(time, { target: { value: "18:30" } });

      expect(Object.fromEntries(new FormData(form as HTMLFormElement))).toEqual({
        service: "test-massage",
        duration: "60",
        date: "2026-12-10",
        time: "18:30",
      });
    });

    it("offers today only from two hours ahead, in UAE time", () => {
      vi.useFakeTimers({ toFake: ["Date"] });
      vi.setSystemTime(new Date("2026-12-08T13:10:00+04:00"));
      render(<ServicePage {...content} />);

      const form = screen.getByRole("form", { name: "Book Test Massage" });
      fireEvent.click(within(form).getByRole("radio", { name: "Tuesday, 8 December 2026" }));

      const options = within(within(form).getByRole("combobox", { name: "Time" })).getAllByRole(
        "option",
      );
      expect(options[1]).toHaveTextContent("3:30 pm");
      expect(options.at(-1)).toHaveTextContent("Midnight");
    });
  });

  it("shows the photo strip", () => {
    render(<ServicePage {...content} />);

    expect(
      within(region("felt by you")).getByRole("img", { name: "A relaxed client" }),
    ).toBeTruthy();
  });

  it("lists the service specs beside the tagline", () => {
    render(<ServicePage {...content} />);

    const specs = region(content.tagline);
    content.specs.forEach(({ label, value }) => {
      expect(within(specs).getByText(label).tagName).toBe("DT");
      expect(within(specs).getByText(value).tagName).toBe("DD");
    });
    expect(imageSrc(specs)).toContain(content.images.specs);
  });

  it("shows how the session should feel", () => {
    render(<ServicePage {...content} />);

    const outcomes = region("how you'll feel");
    content.outcomes.words.forEach((word) =>
      expect(within(outcomes).getByText(word)).toBeInTheDocument(),
    );
  });

  it("walks through the session one step at a time", () => {
    render(<ServicePage {...content} />);

    const steps = region("your session");
    expect(within(steps).getByText("Consultation")).toBeInTheDocument();
    expect(within(steps).getByText("1 of 2")).toBeInTheDocument();
    expect(within(steps).getByRole("button", { name: "Previous step" })).toBeDisabled();

    fireEvent.click(within(steps).getByRole("button", { name: "Next step" }));

    expect(within(steps).getByText("Treatment")).toBeInTheDocument();
    expect(within(steps).getByText("2 of 2")).toBeInTheDocument();
    expect(within(steps).getByRole("button", { name: "Next step" })).toBeDisabled();
  });

  it("answers practical questions in expandable items", () => {
    render(<ServicePage {...content} />);

    const details = region("good to know");
    expect(within(details).getByText("what to wear").closest("details")).toContainElement(
      within(details).getByText("Anything comfortable."),
    );
  });

  it("numbers the aftercare tips", () => {
    render(<ServicePage {...content} />);

    const aftercare = region("aftercare");
    expect(within(aftercare).getByRole("list").tagName).toBe("OL");
    expect(within(aftercare).getByText("Drink water")).toBeInTheDocument();
  });

  it("links to the services it pairs well with", () => {
    render(<ServicePage {...content} />);

    expect(
      within(region("pairs well with")).getByRole("link", { name: "Other Massage" }),
    ).toHaveAttribute("href", "/services/other-massage");
  });

  it("leaves out the gift card row while gift cards are switched off", () => {
    expect(FEATURES.giftCards).toBe(false);
    render(<ServicePage {...content} />);

    expect(screen.queryByRole("region", { name: "give the gift of rest" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Buy a gift card" })).toBeNull();
  });

  describe("reviews", () => {
    it("invites the first review when there are none", () => {
      render(<ServicePage {...content} />);

      const reviews = region("reviews");
      expect(within(reviews).getByText(/no reviews yet/i)).toBeInTheDocument();
      expect(within(reviews).getByRole("link", { name: /share your experience/i })).toHaveAttribute(
        "href",
        "/contact",
      );
    });

    it("shows the average rating and each review", () => {
      render(
        <ServicePage
          {...content}
          reviews={{
            heading: "reviews",
            items: [
              { author: "Sam", rating: 5, date: "2026-10-01", title: "Wonderful", body: "Great." },
              { author: "Ali", rating: 4, date: "2026-10-05", title: "Lovely", body: "Good." },
            ],
          }}
        />,
      );

      const reviews = region("reviews");
      expect(within(reviews).getByText("4.5 out of 5 · 2 reviews")).toBeInTheDocument();
      const items = within(reviews).getAllByRole("article");
      expect(items).toHaveLength(2);
      expect(within(items[0]!).getByRole("img", { name: "Rated 5 out of 5" })).toBeTruthy();
      expect(within(items[0]!).getByRole("heading", { name: "Wonderful" })).toBeTruthy();
      expect(within(items[0]!).getByText("Sam")).toBeInTheDocument();
    });
  });
});
