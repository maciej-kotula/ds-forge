import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { Toggle } from "./toggle";

describe("Toggle", () => {
  it("jest przyciskiem z aria-pressed=false na starcie", () => {
    render(<Toggle>Pogrubienie</Toggle>);
    expect(screen.getByRole("button", { name: "Pogrubienie" }).getAttribute("aria-pressed")).toBe("false");
  });

  it("klik przełącza stan i woła onPressedChange", async () => {
    const onPressedChange = vi.fn();
    render(<Toggle onPressedChange={onPressedChange}>Pogrubienie</Toggle>);
    const button = screen.getByRole("button");
    await userEvent.click(button);
    expect(button.getAttribute("aria-pressed")).toBe("true");
    expect(button.getAttribute("data-state")).toBe("on");
    expect(onPressedChange).toHaveBeenCalledWith(true);
  });

  it("Enter i Spacja przełączają z klawiatury", async () => {
    render(<Toggle>Pogrubienie</Toggle>);
    const button = screen.getByRole("button");
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    expect(button.getAttribute("aria-pressed")).toBe("true");
    await userEvent.keyboard(" ");
    expect(button.getAttribute("aria-pressed")).toBe("false");
  });

  it("disabled blokuje przełączanie", async () => {
    render(<Toggle disabled>Pogrubienie</Toggle>);
    await userEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("button").getAttribute("aria-pressed")).toBe("false");
  });

  it("tryb kontrolowany: stan pochodzi z propsa", () => {
    render(<Toggle pressed>Pogrubienie</Toggle>);
    expect(screen.getByRole("button").getAttribute("aria-pressed")).toBe("true");
  });

  describe.each(["default", "outline"] as const)("wariant %s", (variant) => {
    it.each([false, true])("pressed=%s nie ma naruszeń dostępności (axe)", async (pressed) => {
      const { container } = render(
        <Toggle variant={variant} defaultPressed={pressed}>
          Pogrubienie
        </Toggle>,
      );
      expect((await axe(container)).violations).toEqual([]);
    });
  });
});
