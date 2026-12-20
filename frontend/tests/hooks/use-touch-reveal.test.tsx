import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { RevealOnView } from "@/components/reveal-on-view";

/** Replaces IntersectionObserver with one the test can trigger by hand. */
function mockIntersectionObserver() {
  let notify: (visible: boolean) => void = () => {};
  const observe = vi.fn();
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: IntersectionObserverCallback) {
        notify = (visible) =>
          callback([{ isIntersecting: visible } as IntersectionObserverEntry], this as never);
      }
      observe = observe;
      disconnect() {}
    },
  );
  return { observe, setVisible: (visible: boolean) => act(() => notify(visible)) };
}

/** `touch`: the device can't hover (a phone or tablet). */
function mockPointer(touch: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query === "(hover: none)" && touch,
    media: query,
  }));
}

const renderCard = () => {
  render(
    <RevealOnView>
      <p>Card</p>
    </RevealOnView>,
  );
  return screen.getByText("Card").parentElement!;
};

describe("RevealOnView", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("on a touch screen, reveals while the card is in view and hides it again after", () => {
    mockPointer(true);
    const { setVisible } = mockIntersectionObserver();
    const wrapper = renderCard();
    expect(wrapper).not.toHaveAttribute("data-revealed");

    setVisible(true);
    expect(wrapper).toHaveAttribute("data-revealed", "true");

    setVisible(false);
    expect(wrapper).not.toHaveAttribute("data-revealed");
  });

  it("leaves it to hover with a mouse: nothing is observed", () => {
    mockPointer(false);
    const { observe } = mockIntersectionObserver();
    const wrapper = renderCard();

    expect(observe).not.toHaveBeenCalled();
    expect(wrapper).not.toHaveAttribute("data-revealed");
  });

  it("stays at rest in browsers without IntersectionObserver", () => {
    mockPointer(true);
    vi.stubGlobal("IntersectionObserver", undefined);

    expect(renderCard()).not.toHaveAttribute("data-revealed");
  });
});
