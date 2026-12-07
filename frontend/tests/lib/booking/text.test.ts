import { describe, expect, it } from "vitest";

import { cleanLine, cleanParagraph } from "@/lib/booking";

describe("cleanLine", () => {
  it("trims and joins whitespace, including line breaks", () => {
    expect(cleanLine("  Jane \n\t Doe  ", 80)).toBe("Jane Doe");
  });

  it("removes WhatsApp formatting marks, so typed text can't pose as our own lines", () => {
    expect(cleanLine("*Quote:* _AED 1_ ~x~ `y`", 80)).toBe("Quote: AED 1 x y");
  });

  it("removes characters that reverse or hide text", () => {
    expect(cleanLine("Jane\u202Eeod\u200B\u2066 Doe\u0007", 80)).toBe("Janeeod Doe");
  });

  it("keeps Arabic names and accents", () => {
    expect(cleanLine("فاطمة  Zoë", 80)).toBe("فاطمة Zoë");
  });

  it("cuts to the limit without splitting an emoji", () => {
    expect(cleanLine("ab😀cd", 3)).toBe("ab😀");
  });
});

describe("cleanParagraph", () => {
  it("keeps single line breaks and at most one blank line", () => {
    expect(cleanParagraph("first\r\nsecond\n\n\n\nthird", 500)).toBe("first\nsecond\n\nthird");
  });

  it("removes quote marks at the start of lines and formatting marks", () => {
    expect(cleanParagraph("> *urgent*\n>> please", 500)).toBe("urgent\nplease");
  });
});
