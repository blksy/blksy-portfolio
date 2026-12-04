import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import PlayerCard from "./PlayerCard";

describe("PlayerCard", () => {
  it("renders the player username", () => {
    render(<PlayerCard />);

    expect(screen.getByText("BLKSY_")).toBeInTheDocument();
  });

  it("renders the developer role", () => {
    render(<PlayerCard />);

    expect(screen.getByText(/^software developer$/i)).toBeInTheDocument();
  });

  it("renders the specialization", () => {
    render(<PlayerCard />);

    expect(screen.getByText("Full-stack development")).toBeInTheDocument();
  });

  it("renders the player location", () => {
    render(<PlayerCard />);

    expect(screen.getByText("Poznań, Poland")).toBeInTheDocument();
  });

  it("renders the spoken languages", () => {
    render(<PlayerCard />);

    expect(screen.getByText("Polish / English C1")).toBeInTheDocument();
  });

  it("renders the primary technologies", () => {
    render(<PlayerCard />);

    const technologies = ["Python", "Django", "React", "TypeScript", "SQL"];

    technologies.forEach((technology) => {
      expect(screen.getByText(technology)).toBeInTheDocument();
    });
  });

  it("renders the availability status", () => {
    render(<PlayerCard />);

    expect(screen.getByText(/open to work/i)).toBeInTheDocument();
  });
});
