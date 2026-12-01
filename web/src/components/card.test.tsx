import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./card";

function Example() {
  return (
    <Card data-testid="card">
      <CardHeader>
        <CardTitle>Skala molowa</CardTitle>
        <CardDescription>Pentatonika, pozycja pierwsza</CardDescription>
      </CardHeader>
      <CardContent>Treść</CardContent>
      <CardFooter>Stopka</CardFooter>
    </Card>
  );
}

describe("Card", () => {
  it("składa się z nagłówka, opisu, treści i stopki", () => {
    render(<Example />);
    expect(screen.getByRole("heading", { name: "Skala molowa", level: 3 })).toBeTruthy();
    expect(screen.getByText("Pentatonika, pozycja pierwsza")).toBeTruthy();
    expect(screen.getByText("Treść")).toBeTruthy();
    expect(screen.getByText("Stopka")).toBeTruthy();
  });

  it("scala dodatkową klasę i przekazuje atrybuty", () => {
    render(<Card data-testid="c" className="extra" />);
    expect(screen.getByTestId("c").className).toContain("extra");
    expect(screen.getByTestId("c").getAttribute("data-slot")).toBe("card");
  });

  it("nie ma naruszeń dostępności (axe)", async () => {
    const { container } = render(<Example />);
    expect((await axe(container)).violations).toEqual([]);
  });
});
