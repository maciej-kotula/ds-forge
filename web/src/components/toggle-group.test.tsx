import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

type SingleProps = { value?: string; defaultValue?: string; onValueChange?: (value: string) => void };
const single = (props: SingleProps = {}) => (
  <ToggleGroup type="single" aria-label="Widok" {...props}>
    <ToggleGroupItem value="day">Dzień</ToggleGroupItem>
    <ToggleGroupItem value="week">Tydzień</ToggleGroupItem>
    <ToggleGroupItem value="month">Miesiąc</ToggleGroupItem>
  </ToggleGroup>
);

describe("ToggleGroup single", () => {
  it("klik wybiera pozycję i woła onValueChange", async () => {
    const onValueChange = vi.fn();
    render(single({ onValueChange }));
    await userEvent.click(screen.getByRole("radio", { name: "Tydzień" }));
    expect(screen.getByRole("radio", { name: "Tydzień" }).getAttribute("aria-checked")).toBe("true");
    expect(onValueChange).toHaveBeenCalledWith("week");
  });

  it("ponowne kliknięcie wybranej pozycji jej nie odznacza", async () => {
    render(single({ defaultValue: "day" }));
    await userEvent.click(screen.getByRole("radio", { name: "Dzień" }));
    expect(screen.getByRole("radio", { name: "Dzień" }).getAttribute("aria-checked")).toBe("true");
  });

  it("wybór przenosi tło: tylko wybrana pozycja ma element tła", async () => {
    const { container } = render(single({ defaultValue: "day" }));
    expect(container.querySelectorAll("span[aria-hidden]")).toHaveLength(1);
    await userEvent.click(screen.getByRole("radio", { name: "Miesiąc" }));
    const thumbs = container.querySelectorAll("span[aria-hidden]");
    expect(thumbs).toHaveLength(1);
    expect(screen.getByRole("radio", { name: "Miesiąc" }).contains(thumbs[0] as Node)).toBe(true);
  });

  it("strzałki przesuwają fokus między pozycjami (roving tabindex)", async () => {
    render(single({ defaultValue: "day" }));
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("radio", { name: "Dzień" }));
    await userEvent.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(screen.getByRole("radio", { name: "Tydzień" }));
  });

  it("tryb kontrolowany: wartość pochodzi z propsa", () => {
    render(single({ value: "month" }));
    expect(screen.getByRole("radio", { name: "Miesiąc" }).getAttribute("aria-checked")).toBe("true");
  });

  it("nie ma naruszeń dostępności (axe)", async () => {
    const { container } = render(single({ defaultValue: "week" }));
    expect((await axe(container)).violations).toEqual([]);
  });
});

describe("ToggleGroup multiple", () => {
  const multiple = (onValueChange?: (v: string[]) => void) => (
    <ToggleGroup type="multiple" aria-label="Formatowanie" onValueChange={onValueChange}>
      <ToggleGroupItem value="b">Pogrubienie</ToggleGroupItem>
      <ToggleGroupItem value="i">Kursywa</ToggleGroupItem>
    </ToggleGroup>
  );

  it("pozwala wybrać kilka pozycji i odznaczyć", async () => {
    const onValueChange = vi.fn();
    render(multiple(onValueChange));
    await userEvent.click(screen.getByRole("button", { name: "Pogrubienie" }));
    await userEvent.click(screen.getByRole("button", { name: "Kursywa" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["b", "i"]);
    await userEvent.click(screen.getByRole("button", { name: "Pogrubienie" }));
    expect(onValueChange).toHaveBeenLastCalledWith(["i"]);
  });

  it("nie rysuje przesuwanego tła", async () => {
    const { container } = render(multiple());
    await userEvent.click(screen.getByRole("button", { name: "Pogrubienie" }));
    expect(container.querySelectorAll("span[aria-hidden]")).toHaveLength(0);
  });

  it("nie ma naruszeń dostępności (axe)", async () => {
    const { container } = render(multiple());
    expect((await axe(container)).violations).toEqual([]);
  });
});
