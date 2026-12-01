import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";

import { act, render, screen, within } from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import Navbar from "./Navbar";
import useActiveSection from "../../../hooks/useActiveSection";
import { navigationItems } from "../../../data/navigation";

vi.mock("../../../hooks/useActiveSection", () => ({
  default: vi.fn(),
}));

const addEventListenerMock = vi.fn();
const removeEventListenerMock = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();

  vi.mocked(useActiveSection).mockReturnValue("home");

  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: addEventListenerMock,
      removeEventListener: removeEventListenerMock,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Navbar", () => {
  it("renders the branding and system status", () => {
    render(<Navbar />);

    expect(
      screen.getByRole("link", {
        name: "BLKSY — Home",
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("SYSTEM ONLINE")).toBeInTheDocument();
  });

  it("renders desktop navigation links", () => {
    render(<Navbar />);

    const navigation = screen.getByRole("navigation", {
      name: "Main navigation",
    });

    navigationItems
      .filter(({ href }) => href !== "#contact")
      .forEach(({ label, href }) => {
        expect(
          within(navigation).getByRole("link", {
            name: label,
          }),
        ).toHaveAttribute("href", href);
      });
  });

  it("highlights the active section", () => {
    vi.mocked(useActiveSection).mockReturnValue("tech-stack");

    render(<Navbar />);

    const navigation = screen.getByRole("navigation", {
      name: "Main navigation",
    });

    const activeLink = within(navigation).getByRole("link", {
      name: "Tech Stack",
    });

    const homeLink = within(navigation).getByRole("link", { name: "Home" });

    expect(activeLink).toHaveAttribute("aria-current", "location");

    expect(activeLink).toHaveClass("text-primary");

    expect(homeLink).not.toHaveAttribute("aria-current");
  });

  it("keeps the mobile menu closed by default", () => {
    render(<Navbar />);

    const toggle = screen.getByRole("button", {
      name: "Open menu",
    });

    expect(toggle).toHaveAttribute("aria-expanded", "false");

    expect(document.getElementById("mobile-navigation")).toHaveAttribute(
      "inert",
    );
  });

  it("opens the mobile menu when clicked", async () => {
    const user = userEvent.setup();

    render(<Navbar />);

    await user.click(screen.getByRole("button", { name: "Open menu" }));

    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    expect(document.getElementById("mobile-navigation")).not.toHaveAttribute(
      "inert",
    );
  });

  it("closes the mobile menu when clicked again", async () => {
    const user = userEvent.setup();

    render(<Navbar />);

    await user.click(screen.getByRole("button", { name: "Open menu" }));

    await user.click(screen.getByRole("button", { name: "Close menu" }));

    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("closes the mobile menu after selecting a link", async () => {
    const user = userEvent.setup();

    render(<Navbar />);

    await user.click(screen.getByRole("button", { name: "Open menu" }));

    const navigation = screen.getByRole("navigation", {
      name: "Mobile navigation",
    });

    await user.click(
      within(navigation).getByRole("link", {
        name: "Projects",
      }),
    );

    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("closes the mobile menu when Escape is pressed", async () => {
    const user = userEvent.setup();

    render(<Navbar />);

    await user.click(screen.getByRole("button", { name: "Open menu" }));

    await user.keyboard("{Escape}");

    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("restores focus to the toggle after pressing Escape", async () => {
    const user = userEvent.setup();

    render(<Navbar />);

    const toggle = screen.getByRole("button", {
      name: "Open menu",
    });

    await user.click(toggle);

    const navigation = screen.getByRole("navigation", {
      name: "Mobile navigation",
    });

    const homeLink = within(navigation).getByRole("link", { name: "Home" });

    homeLink.focus();

    expect(homeLink).toHaveFocus();

    await user.keyboard("{Escape}");

    expect(toggle).toHaveFocus();
  });

  it("closes the mobile menu when switching to desktop", async () => {
    const user = userEvent.setup();

    render(<Navbar />);

    await user.click(screen.getByRole("button", { name: "Open menu" }));

    const breakpointListener = addEventListenerMock.mock.calls.find(
      ([eventName]) => eventName === "change",
    )?.[1];

    expect(breakpointListener).toBeDefined();

    act(() => {
      breakpointListener({
        matches: true,
        media: "(min-width: 1024px)",
      });
    });

    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});
