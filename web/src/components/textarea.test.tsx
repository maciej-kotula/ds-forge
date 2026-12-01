import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Textarea } from "./textarea";

describe("Textarea", () => {
  it("jest polem wieloliniowym z nazwą z etykiety", () => {
    render(
      <>
        <label htmlFor="n">Notatka</label>
        <Textarea id="n" />
      </>,
    );
    expect(screen.getByRole("textbox", { name: "Notatka" }).tagName).toBe("TEXTAREA");
  });

  it("przyjmuje tekst z nowymi liniami", async () => {
    render(<Textarea aria-label="Notatka" />);
    await userEvent.type(screen.getByRole("textbox"), "a{Enter}b");
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe("a\nb");
  });

  it("disabled blokuje wpisywanie", async () => {
    render(<Textarea aria-label="Notatka" disabled />);
    await userEvent.type(screen.getByRole("textbox"), "x");
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe("");
  });

  it("nie ma naruszeń dostępności (axe)", async () => {
    const { container } = render(
      <>
        <label htmlFor="t">Notatka</label>
        <Textarea id="t" />
      </>,
    );
    expect((await axe(container)).violations).toEqual([]);
  });
});
