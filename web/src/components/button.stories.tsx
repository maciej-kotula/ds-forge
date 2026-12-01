import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";

const meta = {
  title: "Komponenty/Button",
  component: Button,
  args: { children: "Zapisz" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "ghost"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { variant: "primary" } };
export const Secondary: Story = { args: { variant: "secondary" } };
export const Ghost: Story = { args: { variant: "ghost" } };
export const Loading: Story = { args: { loading: true } };
export const Disabled: Story = { args: { disabled: true } };

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} size="sm">Mały</Button>
      <Button {...args} size="md">Średni</Button>
      <Button {...args} size="lg">Duży</Button>
    </div>
  ),
};

export const AsLink: Story = {
  render: (args) => (
    <Button {...args} asChild>
      <a href="#start">Przejdź dalej</a>
    </Button>
  ),
};

const variants = ["primary", "secondary", "ghost", "contrast"] as const;

/** Wszystkie warianty w stanach: zwykły, ładowanie, wyłączony. Do przeglądu wyglądu i kontrastu. */
export const Variants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="grid grid-cols-[auto_auto_auto_auto] items-center gap-4 rounded-lg bg-surface-card p-6 shadow-md">
      <span />
      <span className="text-xs text-fg-muted">zwykły</span>
      <span className="text-xs text-fg-muted">ładowanie</span>
      <span className="text-xs text-fg-muted">wyłączony</span>
      {variants.map((v) => (
        <div key={v} className="contents">
          <span className="text-xs text-fg-muted">{v}</span>
          <Button {...args} variant={v}>Zapisz</Button>
          <Button {...args} variant={v} loading>Zapisz</Button>
          <Button {...args} variant={v} disabled>Zapisz</Button>
        </div>
      ))}
    </div>
  ),
};
