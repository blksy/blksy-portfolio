import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Hero from "./Hero";

describe("Hero", () => {
  it("renders an accessible hero section", () => {
    render(<Hero />);

    const section = screen.getByRole("region", {
      name: /welcome,\s*player\./i,
    });

    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute("id", "home");
  });

  it("renders the hero content inside the section", () => {
    render(<Hero />);

    const section = screen.getByRole("region", {
      name: /welcome,\s*player\./i,
    });

    expect(
      within(section).getByRole("heading", {
        level: 1,
      }),
    ).toBeInTheDocument();
  });

  it("renders the player profile inside the section", () => {
    render(<Hero />);

    const section = screen.getByRole("region", {
      name: /welcome,\s*player\./i,
    });

    expect(within(section).getByText("BLKSY_")).toBeInTheDocument();
  });

  it("renders navigation links inside the hero section", () => {
    render(<Hero />);

    const section = screen.getByRole("region", {
      name: /welcome,\s*player\./i,
    });

    expect(
      within(section).getByRole("link", {
        name: /view projects/i,
      }),
    ).toHaveAttribute("href", "#projects");

    expect(
      within(section).getByRole("link", {
        name: /about me/i,
      }),
    ).toHaveAttribute("href", "#about");
  });
});
