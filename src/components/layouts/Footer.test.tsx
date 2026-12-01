import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";

import Footer from "./Footer";
import { navigationItems } from "../../../data/navigation";

describe("Footer", () => {
  it("renders the branding and system status", () => {
    render(<Footer />);

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();

    expect(
      screen.getByText("Developer. Gamer. Problem solver."),
    ).toBeInTheDocument();

    expect(
      screen.getByText("SYSTEM OPERATIONAL", {
        exact: false,
      }),
    ).toBeInTheDocument();
  });

  it("renders all navigation links with correct hrefs", () => {
    render(<Footer />);

    const footer = screen.getByRole("contentinfo");

    navigationItems.forEach(({ label, href }) => {
      expect(
        within(footer).getByRole("link", {
          name: label,
        }),
      ).toHaveAttribute("href", href);
    });
  });

  it("renders the GitHub and LinkedIn links", () => {
    render(<Footer />);

    const github = screen.getByRole("link", {
      name: /github/i,
    });

    const linkedin = screen.getByRole("link", {
      name: /linkedin/i,
    });

    expect(github).toHaveAttribute("href", "https://github.com/blksy");

    expect(linkedin).toHaveAttribute(
      "href",
      expect.stringContaining("linkedin.com/"),
    );

    expect(github).toHaveAttribute("target", "_blank");
    expect(linkedin).toHaveAttribute("target", "_blank");
  });

  it("renders a valid email link", () => {
    render(<Footer />);

    expect(screen.getByRole("link", { name: /email/i })).toHaveAttribute(
      "href",
      expect.stringMatching(/^mailto:.+@.+\..+$/),
    );
  });

  it("displays the current copyright year", () => {
    render(<Footer />);

    const currentYear = new Date().getFullYear();

    expect(
      screen.getByText(`© ${currentYear} BLKSY. All rights reserved.`),
    ).toBeInTheDocument();
  });

  it("provides an accessible back to top link", () => {
    render(<Footer />);

    const backToTop = screen.getByRole("link", {
      name: /back to top/i,
    });

    expect(backToTop).toHaveAttribute("href", "#home");
  });
});
