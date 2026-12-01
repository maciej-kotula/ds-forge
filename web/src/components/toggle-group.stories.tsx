import type { Meta, StoryObj } from "@storybook/react-vite";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

const meta = {
  title: "Komponenty/ToggleGroup",
  component: ToggleGroup,
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
} satisfies Meta<typeof ToggleGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Jedna wybrana pozycja; tło przesuwa się sprężyną z tokenów motywu (przy reduced motion przeskakuje). */
export const Single: Story = {
  args: { type: "single", defaultValue: "week", "aria-label": "Widok" },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="day">Dzień</ToggleGroupItem>
      <ToggleGroupItem value="week">Tydzień</ToggleGroupItem>
      <ToggleGroupItem value="month">Miesiąc</ToggleGroupItem>
    </ToggleGroup>
  ),
};

export const Multiple: Story = {
  args: { type: "multiple", defaultValue: ["b"], "aria-label": "Formatowanie" },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="b">Pogrubienie</ToggleGroupItem>
      <ToggleGroupItem value="i">Kursywa</ToggleGroupItem>
      <ToggleGroupItem value="u">Podkreślenie</ToggleGroupItem>
    </ToggleGroup>
  ),
};

export const Sizes: Story = {
  args: { type: "single", defaultValue: "a" },
  render: (args) => (
    <div className="flex flex-col items-start gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <ToggleGroup key={size} {...args} size={size} aria-label={`Rozmiar ${size}`}>
          <ToggleGroupItem value="a">Pierwszy</ToggleGroupItem>
          <ToggleGroupItem value="b">Drugi</ToggleGroupItem>
          <ToggleGroupItem value="c">Trzeci</ToggleGroupItem>
        </ToggleGroup>
      ))}
    </div>
  ),
};
