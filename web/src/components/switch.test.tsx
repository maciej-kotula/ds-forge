import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { Switch } from "./switch";

describe("Switch", () => {
  it("ma role switch i jest wyłączony na starcie", () => {
    render(<Switch aria-label="Metronom" />);
    expect(screen.getByRole("switch", { name: "Metronom" }).getAttribute("aria-checked")).toBe("false");
  });

  it("klik przełącza i woła onCheckedChange", async () => {
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="Metronom" onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole("switch"));
    expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("true");
    expect(screen.getByRole("switch").getAttribute("data-state")).toBe("checked");
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("Spacja i Enter przełączają z klawiatury", async () => {
    render(<Switch aria-label="Metronom" />);
    await userEvent.tab();
    await userEvent.keyboard(" ");
    expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("true");
    await userEvent.keyboard("{Enter}");
    expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("false");
  });

  it("disabled blokuje przełączanie", async () => {
    render(<Switch aria-label="Metronom" disabled />);
    await userEvent.click(screen.getByRole("switch"));
    expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("false");
  });

  it("nie ma naruszeń dostępności (axe)", async () => {
    const { container } = render(
      <>
        <Switch aria-label="A" />
        <Switch aria-label="B" defaultChecked />
      </>,
    );
    expect((await axe(container)).violations).toEqual([]);
  });
});
