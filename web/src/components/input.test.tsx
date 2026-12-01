import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { Input } from "./input";

describe("Input", () => {
  it("jest polem tekstowym z nazwą z etykiety", () => {
    render(
      <>
        <label htmlFor="nazwa">Nazwa</label>
        <Input id="nazwa" />
      </>,
    );
    expect(screen.getByRole("textbox", { name: "Nazwa" })).toBeTruthy();
  });

  it("przyjmuje wpisywany tekst i woła onChange", async () => {
    const onChange = vi.fn();
    render(<Input aria-label="Szukaj" onChange={onChange} />);
    await userEvent.type(screen.getByRole("textbox"), "gryf");
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("gryf");
    expect(onChange).toHaveBeenCalledTimes(4);
  });

  it("przekazuje type i placeholder", () => {
    render(<Input aria-label="Hasło" type="password" placeholder="••••" />);
    const input = screen.getByLabelText("Hasło") as HTMLInputElement;
    expect(input.type).toBe("password");
    expect(input.placeholder).toBe("••••");
  });

  it("disabled blokuje wpisywanie", async () => {
    render(<Input aria-label="Szukaj" disabled />);
    await userEvent.type(screen.getByRole("textbox"), "x");
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("");
  });

  it("nie ma naruszeń dostępności (axe)", async () => {
    const { container } = render(
      <>
        <label htmlFor="a">Nazwa</label>
        <Input id="a" />
      </>,
    );
    expect((await axe(container)).violations).toEqual([]);
  });
});
