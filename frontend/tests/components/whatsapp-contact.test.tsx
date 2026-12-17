import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { WhatsAppContact } from "@/components/whatsapp-contact";

describe("WhatsAppContact", () => {
  it("shows Restora's number as a link that calls it", () => {
    render(<WhatsAppContact message="Hello" />);

    expect(screen.getByRole("link", { name: "+971 55 968 5833" })).toHaveAttribute(
      "href",
      "tel:+971559685833",
    );
  });

  it("gives the opening hours", () => {
    render(<WhatsAppContact message="Hello" />);

    expect(screen.getByText("Daily, 10am to 12am (midnight)")).toBeInTheDocument();
  });

  it("opens a WhatsApp chat with the message typed in, in a new tab", () => {
    render(<WhatsAppContact message="Hello Restora, I have a question." />);

    const chat = screen.getByRole("link", { name: "Chat on WhatsApp" });
    expect(chat).toHaveAttribute(
      "href",
      "https://wa.me/971559685833?text=Hello%20Restora%2C%20I%20have%20a%20question.",
    );
    expect(chat).toHaveAttribute("target", "_blank");
    expect(chat).toHaveAttribute("rel", "noopener noreferrer");
  });
});
