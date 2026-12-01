import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";

const variants = ["primary", "secondary", "ghost"] as const;
const sizes = ["sm", "md", "lg"] as const;

describe("Button", () => {
  it("jest przyciskiem o nazwie z treści i domyślnie type=button", () => {
    render(<Button>Zapisz</Button>);
    const button = screen.getByRole("button", { name: "Zapisz" });
    expect(button.getAttribute("type")).toBe("button");
  });

  it("klik wywołuje onClick", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Zapisz</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("Enter i Spacja aktywują przycisk z klawiatury", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Zapisz</Button>);
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole("button"));
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("disabled blokuje klik i wyjmuje przycisk z kolejności tabulatora", async () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>Zapisz</Button>);
    await userEvent.click(screen.getByRole("button"));
    await userEvent.tab();
    expect(onClick).not.toHaveBeenCalled();
    expect(document.activeElement).not.toBe(screen.getByRole("button"));
  });

  it("loading: aria-busy, brak kliknięć, ale przycisk zostaje fokusowalny", async () => {
    const onClick = vi.fn();
    render(<Button loading onClick={onClick}>Zapisz</Button>);
    const button = screen.getByRole("button", { name: "Zapisz" });
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(button.getAttribute("aria-disabled")).toBe("true");
    await userEvent.tab();
    expect(document.activeElement).toBe(button);
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    expect(onClick).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(button);
  });

  it("spinner jest ukryty przed czytnikami ekranu", () => {
    const { container } = render(<Button loading>Zapisz</Button>);
    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
  });

  it("asChild renderuje link z wyglądem przycisku, bez atrybutu type", () => {
    render(
      <Button asChild>
        <a href="/start">Start</a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Start" });
    expect(link.getAttribute("data-slot")).toBe("button");
    expect(link.hasAttribute("type")).toBe(false);
  });

  it("className z zewnątrz wygrywa z konfliktującą klasą wariantu", () => {
    render(<Button className="h-20">Zapisz</Button>);
    const classes = screen.getByRole("button").className;
    expect(classes).toContain("h-20");
    expect(classes).not.toContain("h-10");
  });

  describe.each(variants)("wariant %s", (variant) => {
    it.each(sizes)("rozmiar %s nie ma naruszeń dostępności (axe)", async (size) => {
      const { container } = render(
        <Button variant={variant} size={size}>
          Zapisz
        </Button>,
      );
      expect((await axe(container)).violations).toEqual([]);
    });
  });
});
