import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Badge } from "./badge";

describe("Badge", () => {
  it("renderuje treść w span", () => {
    render(<Badge>Nowe</Badge>);
    expect(screen.getByText("Nowe").tagName).toBe("SPAN");
  });

  it("przekazuje atrybuty i klasę z zewnątrz", () => {
    render(<Badge className="uppercase" data-testid="b">Nowe</Badge>);
    expect(screen.getByTestId("b").className).toContain("uppercase");
  });

  it.each(["neutral", "brand", "outline"] as const)("wariant %s nie ma naruszeń dostępności (axe)", async (variant) => {
    const { container } = render(<Badge variant={variant}>Nowe</Badge>);
    expect((await axe(container)).violations).toEqual([]);
  });
});
