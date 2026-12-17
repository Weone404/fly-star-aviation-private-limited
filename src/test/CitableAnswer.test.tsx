import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CitableAnswer } from "@/components/CitableAnswer";

describe("CitableAnswer review date", () => {
  it("omits the date when no page-specific review date is supplied", () => {
    render(<CitableAnswer heading="Page heading" answer="Page answer" />);

    expect(screen.queryByText(/Last updated:/)).not.toBeInTheDocument();
  });

  it("renders a supplied review date", () => {
    render(
      <CitableAnswer
        heading="Page heading"
        answer="Page answer"
        lastUpdated="2026-12-17"
      />,
    );

    expect(screen.getByText("December 17, 2026")).toHaveAttribute(
      "datetime",
      "2026-12-17",
    );
  });
});
