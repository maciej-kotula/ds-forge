import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./badge";

const meta = {
  title: "Komponenty/Badge",
  component: Badge,
  args: { children: "Nowe" },
  argTypes: { variant: { control: "inline-radio", options: ["neutral", "brand", "outline"] } },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = { args: { variant: "neutral" } };
export const Brand: Story = { args: { variant: "brand" } };
export const Outline: Story = { args: { variant: "outline" } };
