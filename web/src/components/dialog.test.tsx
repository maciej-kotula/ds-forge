import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./dialog";

function Example({ onOpenChange, closeLabel }: { onOpenChange?: (open: boolean) => void; closeLabel?: string }) {
  return (
    <Dialog onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <button type="button">Usuń skalę</button>
      </DialogTrigger>
      <DialogContent closeLabel={closeLabel}>
        <DialogHeader>
          <DialogTitle>Usunąć skalę?</DialogTitle>
          <DialogDescription>Tej operacji nie da się cofnąć.</DialogDescription>
        </DialogHeader>
        <input aria-label="Potwierdzenie" />
        <DialogFooter>
          <DialogClose asChild>
            <button type="button">Anuluj</button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

describe("Dialog", () => {
  it("jest zamknięty na starcie", () => {
    render(<Example />);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("otwiera się z nazwą z tytułu i opisem", async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole("button", { name: "Usuń skalę" }));
    const dialog = await screen.findByRole("dialog", { name: "Usunąć skalę?" });
    expect(dialog.getAttribute("aria-describedby")).toBeTruthy();
    expect(screen.getByText("Tej operacji nie da się cofnąć.")).toBeTruthy();
  });

  it("fokus trafia do okna, a po zamknięciu wraca na przycisk otwierający", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Usuń skalę" });
    await userEvent.click(trigger);
    const dialog = await screen.findByRole("dialog");
    expect(dialog.contains(document.activeElement)).toBe(true);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it("Tab nie wychodzi poza okno", async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole("button", { name: "Usuń skalę" }));
    const dialog = await screen.findByRole("dialog");
    for (let i = 0; i < 6; i++) {
      await userEvent.tab();
      expect(dialog.contains(document.activeElement)).toBe(true);
    }
  });

  it("przycisk zamknięcia ma domyślną i własną nazwę", async () => {
    const { unmount } = render(<Example />);
    await userEvent.click(screen.getByRole("button", { name: "Usuń skalę" }));
    expect(await screen.findByRole("button", { name: "Zamknij" })).toBeTruthy();
    unmount();
    render(<Example closeLabel="Close" />);
    await userEvent.click(screen.getByRole("button", { name: "Usuń skalę" }));
    expect(await screen.findByRole("button", { name: "Close" })).toBeTruthy();
  });

  it("DialogClose zamyka okno i woła onOpenChange(false)", async () => {
    const onOpenChange = vi.fn();
    render(<Example onOpenChange={onOpenChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Usuń skalę" }));
    await userEvent.click(await screen.findByRole("button", { name: "Anuluj" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it("nie ma naruszeń dostępności (axe) po otwarciu", async () => {
    render(<Example />);
    await userEvent.click(screen.getByRole("button", { name: "Usuń skalę" }));
    await screen.findByRole("dialog");
    expect((await axe(document.body, { rules: { region: { enabled: false } } })).violations).toEqual([]);
  });
});
