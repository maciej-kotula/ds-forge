import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { Checkbox } from "./checkbox";

describe("Checkbox", () => {
  it("ma role checkbox i jest odznaczony na starcie", () => {
    render(<Checkbox aria-label="Zgoda" />);
    expect(screen.getByRole("checkbox", { name: "Zgoda" }).getAttribute("aria-checked")).toBe("false");
  });

  it("klik przełącza i woła onCheckedChange", async () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="Zgoda" onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByRole("checkbox").getAttribute("aria-checked")).toBe("true");
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("Spacja przełącza z klawiatury", async () => {
    render(<Checkbox aria-label="Zgoda" />);
    await userEvent.tab();
    await userEvent.keyboard(" ");
    expect(screen.getByRole("checkbox").getAttribute("aria-checked")).toBe("true");
  });

  it("stan indeterminate to aria-checked=mixed", () => {
    render(<Checkbox aria-label="Wszystkie" checked="indeterminate" />);
    expect(screen.getByRole("checkbox").getAttribute("aria-checked")).toBe("mixed");
  });

  it("disabled blokuje przełączanie", async () => {
    render(<Checkbox aria-label="Zgoda" disabled />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByRole("checkbox").getAttribute("aria-checked")).toBe("false");
  });

  it("nie ma naruszeń dostępności (axe) w trzech stanach", async () => {
    const { container } = render(
      <>
        <Checkbox aria-label="A" />
        <Checkbox aria-label="B" defaultChecked />
        <Checkbox aria-label="C" checked="indeterminate" />
      </>,
    );
    expect((await axe(container)).violations).toEqual([]);
  });
});
