import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderHook, fireEvent } from "@testing-library/react";

import useActiveSection from "./useActiveSection";

const sectionIds = ["home", "about", "tech-stack", "projects", "contact"];

function createSections() {
  sectionIds.forEach((id) => {
    const section = document.createElement("section");

    section.id = id;

    document.body.appendChild(section);
  });
}

function mockSectionPositions(positions: number[]) {
  sectionIds.forEach((id, index) => {
    const section = document.getElementById(id);

    if (!section) return;

    vi.spyOn(section, "getBoundingClientRect").mockReturnValue({
      top: positions[index],
    } as DOMRect);
  });
}

beforeEach(() => {
  vi.stubGlobal("innerHeight", 1000);

  createSections();

  mockSectionPositions([80, 1080, 2080, 3080, 4080]);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();

  sectionIds.forEach((id) => {
    document.getElementById(id)?.remove();
  });
});

describe("useActiveSection", () => {
  it("returns the first section by default", () => {
    const { result } = renderHook(() => useActiveSection(sectionIds));

    expect(result.current).toBe("home");
  });

  it("detects the active section on initial render", () => {
    mockSectionPositions([-1920, -920, 80, 1080, 2080]);

    const { result } = renderHook(() => useActiveSection(sectionIds));

    expect(result.current).toBe("tech-stack");
  });

  it("updates the active section when scrolling down", () => {
    const { result } = renderHook(() => useActiveSection(sectionIds));

    mockSectionPositions([-920, 80, 1080, 2080, 3080]);

    fireEvent.scroll(window);

    expect(result.current).toBe("about");
  });

  it("updates the active section when scrolling up", () => {
    mockSectionPositions([-2920, -1920, -920, 80, 1080]);

    const { result } = renderHook(() => useActiveSection(sectionIds));

    expect(result.current).toBe("projects");

    mockSectionPositions([80, 1080, 2080, 3080, 4080]);

    fireEvent.scroll(window);

    expect(result.current).toBe("home");
  });

  it("recalculates the active section on window resize", () => {
    mockSectionPositions([-500, 450, 1450, 2450, 3450]);

    const { result } = renderHook(() => useActiveSection(sectionIds));

    expect(result.current).toBe("home");

    vi.stubGlobal("innerHeight", 1200);

    fireEvent.resize(window);

    expect(result.current).toBe("about");
  });

  it("handles an empty section list", () => {
    const { result } = renderHook(() => useActiveSection([]));

    expect(result.current).toBe("");
  });

  it("removes event listeners on unmount", () => {
    const addListenerSpy = vi.spyOn(window, "addEventListener");

    const removeListenerSpy = vi.spyOn(window, "removeEventListener");

    const { unmount } = renderHook(() => useActiveSection(sectionIds));

    const scrollHandler = addListenerSpy.mock.calls.find(
      ([event]) => event === "scroll",
    )?.[1];

    const resizeHandler = addListenerSpy.mock.calls.find(
      ([event]) => event === "resize",
    )?.[1];

    expect(scrollHandler).toBeDefined();
    expect(resizeHandler).toBeDefined();

    unmount();

    expect(removeListenerSpy).toHaveBeenCalledWith("scroll", scrollHandler);

    expect(removeListenerSpy).toHaveBeenCalledWith("resize", resizeHandler);
  });
});
