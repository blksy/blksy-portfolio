import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HeroContent from "./HeroContent";

describe("HeroContent", () => {
  it("renders the main heading", () => {
    render(<HeroContent />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /welcome,\s*player\./i,
      }),
    ).toBeInTheDocument();
  });

  it("renders the availability status", () => {
    render(<HeroContent />);

    expect(screen.getByText("Available for opportunities")).toBeInTheDocument();
  });

  it("renders the developer introduction", () => {
    render(<HeroContent />);

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /software developer/i,
      }),
    ).toBeInTheDocument();
  });

  it("renders a link to the projects section", () => {
    render(<HeroContent />);

    expect(
      screen.getByRole("link", {
        name: /view projects/i,
      }),
    ).toHaveAttribute("href", "#projects");
  });

  it("renders a link to the about section", () => {
    render(<HeroContent />);

    expect(
      screen.getByRole("link", {
        name: /about me/i,
      }),
    ).toHaveAttribute("href", "#about");
  });
});
