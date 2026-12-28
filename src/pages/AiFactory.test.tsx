import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import AiFactory from "./AiFactory";

function renderAiFactory() {
  return render(
    <HelmetProvider>
      <AiFactory />
    </HelmetProvider>,
  );
}

describe("AiFactory", () => {
  it("renders both top-level headings", () => {
    renderAiFactory();
    ["Your mobile team, without the hiring.", "Need a mobile team?"].forEach(
      (name) => {
        expect(
          screen.getByRole("heading", { level: 1, name }),
        ).toBeInTheDocument();
      },
    );
  });

  it("renders the five section headings", () => {
    renderAiFactory();
    [
      "How it works",
      "What you get",
      "Pricing",
      "Why me",
      "Good to know",
    ].forEach((name) => {
      expect(
        screen.getByRole("heading", { level: 2, name }),
      ).toBeInTheDocument();
    });
  });

  it("shows the pricing placeholder exactly three times", () => {
    const { container } = renderAiFactory();
    expect(
      container.textContent?.match(/\[PRICING_PLACEHOLDER\]/g),
    ).toHaveLength(3);
  });

  it("shows the bracketed calls to action as plain text with nothing interactive", () => {
    const { container } = renderAiFactory();
    expect(screen.getAllByText("[Book a 15-min call]")).toHaveLength(2);
    expect(screen.getAllByText("[Read the case study →]")).toHaveLength(1);
    expect(container.querySelectorAll("a, button, form, input")).toHaveLength(
      0,
    );
  });
});
