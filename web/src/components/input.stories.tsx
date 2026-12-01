import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./input";

const meta = {
  title: "Komponenty/Input",
  component: Input,
  parameters: { layout: "centered" },
  args: { "aria-label": "Nazwa skali", placeholder: "Np. pentatonika molowa", className: "w-72" },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithValue: Story = { args: { defaultValue: "Skala bluesowa" } };
export const Password: Story = { args: { type: "password", "aria-label": "Hasło", placeholder: "••••••••" } };
export const Disabled: Story = { args: { disabled: true } };
