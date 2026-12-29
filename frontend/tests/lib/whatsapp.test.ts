import { describe, expect, it } from "vitest";

import { whatsappLink } from "@/lib/whatsapp";

describe("whatsappLink", () => {
  it("opens a chat with Restora with the text typed in, safely encoded", () => {
    expect(whatsappLink("Hello & <hi>")).toBe(
      "https://wa.me/971559685833?text=Hello%20%26%20%3Chi%3E",
    );
  });
});
