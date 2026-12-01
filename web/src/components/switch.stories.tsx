import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch } from "./switch";

const meta = {
  title: "Komponenty/Switch",
  component: Switch,
  parameters: { layout: "centered" },
  args: { "aria-label": "Metronom" },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};
export const On: Story = { args: { defaultChecked: true } };
export const Disabled: Story = { args: { disabled: true } };
export const DisabledOn: Story = { args: { disabled: true, defaultChecked: true } };

export const WithLabel: Story = {
  render: () => (
    <label className="flex items-center gap-3 text-sm text-fg">
      <Switch />
      Metronom
    </label>
  ),
};
