import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import Container from "./Container";

describe("Container", () => {
  it("renders children correctly", () => {
    render(
      <Container>
        <p>Container content</p>
      </Container>,
    );

    expect(screen.getByText("Container content")).toBeInTheDocument();
  });

  it("applies default layout classes", () => {
    render(<Container data-testid="container" />);

    const container = screen.getByTestId("container");

    expect(container).toHaveClass("mx-auto", "w-full", "max-w-6xl");
  });

  it("accepts custom class names", () => {
    render(<Container data-testid="container" className="bg-primary" />);

    expect(screen.getByTestId("container")).toHaveClass(
      "bg-primary",
      "mx-auto",
    );
  });

  it("forwards native HTML attributes", () => {
    render(<Container id="custom-container" aria-label="Content container" />);

    expect(screen.getByLabelText("Content container")).toHaveAttribute(
      "id",
      "custom-container",
    );
  });
});
