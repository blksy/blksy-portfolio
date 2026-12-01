import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";

import MainLayout from "./MainLayout";

vi.mock("./Navbar", () => ({
  default: () => <header>Mock Navbar</header>,
}));

vi.mock("./Footer", () => ({
  default: () => <footer>Mock Footer</footer>,
}));

describe("MainLayout", () => {
  it("renders the navbar", () => {
    render(<MainLayout>Page content</MainLayout>);

    expect(screen.getByRole("banner")).toBeInTheDocument();
  });

  it("renders the footer", () => {
    render(<MainLayout>Page content</MainLayout>);

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("renders children inside the main element", () => {
    render(
      <MainLayout>
        <h1>Welcome, Player</h1>
      </MainLayout>,
    );

    const main = screen.getByRole("main");

    expect(
      within(main).getByRole("heading", {
        name: "Welcome, Player",
      }),
    ).toBeInTheDocument();
  });

  it("provides an accessible main content identifier", () => {
    render(<MainLayout>Page content</MainLayout>);

    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
  });

  it("renders the layout elements in the correct order", () => {
    render(<MainLayout>Page content</MainLayout>);

    const navbar = screen.getByRole("banner");
    const main = screen.getByRole("main");
    const footer = screen.getByRole("contentinfo");

    expect(
      navbar.compareDocumentPosition(main) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    expect(
      main.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });
});
