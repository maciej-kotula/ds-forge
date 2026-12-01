import type { Meta, StoryObj } from "@storybook/react-vite";
import { Textarea } from "./textarea";

const meta = {
  title: "Komponenty/Textarea",
  component: Textarea,
  parameters: { layout: "centered" },
  args: { "aria-label": "Notatka", placeholder: "Dopisz notatkę do ćwiczenia", className: "w-80" },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithValue: Story = { args: { defaultValue: "Zwolnij w taktach 5-8.\nPilnuj wyciszania strun." } };
export const Disabled: Story = { args: { disabled: true } };
