import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "./select";

function Example({ onValueChange, defaultValue, disabled }: { onValueChange?: (v: string) => void; defaultValue?: string; disabled?: boolean }) {
  return (
    <Select onValueChange={onValueChange} defaultValue={defaultValue} disabled={disabled}>
      <SelectTrigger aria-label="Gryf">
        <SelectValue placeholder="Wybierz gryf" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Stratocaster</SelectLabel>
          <SelectItem value="maple">Klon</SelectItem>
          <SelectItem value="rosewood">Palisander</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectItem value="ebony" disabled>
          Heban
        </SelectItem>
      </SelectContent>
    </Select>
  );
}

describe("Select", () => {
  it("trigger ma rolę combobox, nazwę i placeholder", () => {
    render(<Example />);
    const trigger = screen.getByRole("combobox", { name: "Gryf" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(trigger.textContent).toContain("Wybierz gryf");
  });

  it("klik otwiera listę z opcjami w portalu", async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole("combobox"));
    const list = await screen.findByRole("listbox");
    expect(within(list).getAllByRole("option")).toHaveLength(3);
    // Otwarta lista ukrywa resztę strony przed czytnikami (modalność Radixa), więc trigger szukamy z hidden.
    expect(screen.getByRole("combobox", { hidden: true }).getAttribute("aria-expanded")).toBe("true");
  });

  it("wybór opcji klikiem zamyka listę, ustawia wartość i woła onValueChange", async () => {
    const onValueChange = vi.fn();
    render(<Example onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(await screen.findByRole("option", { name: "Palisander" }));
    expect(onValueChange).toHaveBeenCalledWith("rosewood");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(screen.getByRole("combobox").textContent).toContain("Palisander");
  });

  it("klawiatura: strzałka w dół otwiera, strzałki i Enter wybierają, fokus wraca na trigger", async () => {
    const onValueChange = vi.fn();
    render(<Example onValueChange={onValueChange} />);
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("combobox"));
    await userEvent.keyboard("{ArrowDown}");
    await screen.findByRole("listbox");
    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{Enter}");
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole("combobox"));
  });

  it("Escape zamyka listę bez zmiany wartości", async () => {
    const onValueChange = vi.fn();
    render(<Example onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("combobox"));
    await screen.findByRole("listbox");
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).toBeNull();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("wyłączona opcja nie daje się wybrać", async () => {
    const onValueChange = vi.fn();
    render(<Example onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(await screen.findByRole("option", { name: "Heban" }));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("disabled blokuje otwarcie", async () => {
    render(<Example disabled />);
    await userEvent.click(screen.getByRole("combobox"));
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  it("defaultValue pokazuje wybraną opcję w triggerze", () => {
    render(<Example defaultValue="maple" />);
    expect(screen.getByRole("combobox").textContent).toContain("Klon");
  });

  it("zamknięty nie ma naruszeń dostępności (axe)", async () => {
    const { container } = render(<Example />);
    expect((await axe(container)).violations).toEqual([]);
  });

  it("otwarty nie ma naruszeń dostępności (axe)", async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole("combobox"));
    await screen.findByRole("listbox");
    // Reguła "region" dotyczy układu całej strony (landmarki), nie komponentu, więc przy teście samego portalu jest wyłączona.
    expect((await axe(document.body, { rules: { region: { enabled: false } } })).violations).toEqual([]);
  });
});
