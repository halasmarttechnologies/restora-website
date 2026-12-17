import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MilestoneBanner, type MilestoneBannerProps } from "@/components/milestone-banner";

const content: MilestoneBannerProps = {
  heading: "test milestone",
  action: { label: "Plan your visit", href: "/book" },
  imageSrc: "/images/milestone.webp",
};

describe("MilestoneBanner", () => {
  it("renders its heading, call to action and decorative photo", () => {
    render(<MilestoneBanner {...content} />);

    const region = screen.getByRole("region", { name: content.heading });
    expect(within(region).getByRole("link", { name: content.action.label })).toHaveAttribute(
      "href",
      content.action.href,
    );
    const photo = region.querySelector("img");
    expect(photo).toHaveAttribute("alt", "");
    expect(decodeURIComponent(photo?.getAttribute("src") ?? "")).toContain(content.imageSrc);
  });
});
