import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

function Example({ disabledSecond = false }: { disabledSecond?: boolean }) {
  return (
    <Tabs defaultValue="skale">
      <TabsList aria-label="Sekcje">
        <TabsTrigger value="skale">Skale</TabsTrigger>
        <TabsTrigger value="akordy" disabled={disabledSecond}>
          Akordy
        </TabsTrigger>
        <TabsTrigger value="rytm">Rytm</TabsTrigger>
      </TabsList>
      <TabsContent value="skale">Panel skal</TabsContent>
      <TabsContent value="akordy">Panel akordów</TabsContent>
      <TabsContent value="rytm">Panel rytmu</TabsContent>
    </Tabs>
  );
}

describe("Tabs", () => {
  it("ma tablist, zakładki i jeden widoczny panel", () => {
    render(<Example />);
    expect(screen.getByRole("tablist", { name: "Sekcje" })).toBeTruthy();
    expect(screen.getAllByRole("tab")).toHaveLength(3);
    expect(screen.getByRole("tab", { name: "Skale" }).getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel").textContent).toBe("Panel skal");
  });

  it("klik zmienia zakładkę i panel", async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole("tab", { name: "Akordy" }));
    expect(screen.getByRole("tab", { name: "Akordy" }).getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel").textContent).toBe("Panel akordów");
  });

  it("strzałki przesuwają fokus i aktywują zakładkę, Home i End skaczą na skraje", async () => {
    render(<Example />);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "Akordy" }));
    expect(screen.getByRole("tabpanel").textContent).toBe("Panel akordów");
    await userEvent.keyboard("{End}");
    expect(screen.getByRole("tab", { name: "Rytm" }).getAttribute("aria-selected")).toBe("true");
    await userEvent.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: "Skale" }).getAttribute("aria-selected")).toBe("true");
  });

  it("wyłączona zakładka jest pomijana", async () => {
    render(<Example disabledSecond />);
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Rytm" }).getAttribute("aria-selected")).toBe("true");
  });

  it("nie ma naruszeń dostępności (axe)", async () => {
    const { container } = render(<Example />);
    expect((await axe(container)).violations).toEqual([]);
  });
});
