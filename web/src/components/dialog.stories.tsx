import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./dialog";
import { Input } from "./input";

const meta = {
  title: "Komponenty/Dialog",
  component: Dialog,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant="secondary">Usuń skalę</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Usunąć skalę?</DialogTitle>
          <DialogDescription>Tej operacji nie da się cofnąć.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Anuluj</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Usuń</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const WithForm: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button>Nowa skala</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Nowa skala</DialogTitle>
          <DialogDescription>Podaj nazwę, zmienisz ją później.</DialogDescription>
        </DialogHeader>
        <Input aria-label="Nazwa skali" placeholder="Np. dorycka" />
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Anuluj</Button>
          </DialogClose>
          <Button>Zapisz</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};
