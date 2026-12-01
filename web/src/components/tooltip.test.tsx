import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";

function Example() {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button type="button">Metronom</button>
        </TooltipTrigger>
        <TooltipContent>Ustaw tempo w uderzeniach na minutę</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

describe("Tooltip", () => {
  it("jest ukryty na starcie", () => {
    render(<Example />);
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("pokazuje się po fokusie z klawiatury i opisuje przycisk", async () => {
    render(<Example />);
    await userEvent.tab();
    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip.textContent).toContain("Ustaw tempo");
    const describedBy = screen.getByRole("button", { name: "Metronom" }).getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
  });

  it("pokazuje się po najechaniu myszą", async () => {
    render(<Example />);
    await userEvent.hover(screen.getByRole("button", { name: "Metronom" }));
    expect(await screen.findByRole("tooltip")).toBeTruthy();
  });

  it("Escape ukrywa podpowiedź", async () => {
    render(<Example />);
    await userEvent.tab();
    await screen.findByRole("tooltip");
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("nie ma naruszeń dostępności (axe) z otwartą podpowiedzią", async () => {
    render(<Example />);
    await userEvent.tab();
    await screen.findByRole("tooltip");
    // Reguła "region" dotyczy układu całej strony, nie komponentu (jak w teście Select).
    expect((await axe(document.body, { rules: { region: { enabled: false } } })).violations).toEqual([]);
  });
});
