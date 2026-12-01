import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "./select";

const meta = {
  title: "Komponenty/Select",
  component: Select,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Select {...args}>
      <SelectTrigger aria-label="Gryf">
        <SelectValue placeholder="Wybierz gryf" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="maple">Klon</SelectItem>
        <SelectItem value="rosewood">Palisander</SelectItem>
        <SelectItem value="ebony">Heban</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const WithGroups: Story = {
  render: (args) => (
    <Select {...args} defaultValue="rosewood">
      <SelectTrigger aria-label="Podstrunnica">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Klasyczne</SelectLabel>
          <SelectItem value="maple">Klon</SelectItem>
          <SelectItem value="rosewood">Palisander</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Egzotyczne</SelectLabel>
          <SelectItem value="ebony">Heban</SelectItem>
          <SelectItem value="pau-ferro" disabled>
            Pau ferro (niedostępne)
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
};

export const Disabled: Story = {
  render: (args) => (
    <Select {...args} disabled>
      <SelectTrigger aria-label="Gryf">
        <SelectValue placeholder="Wybierz gryf" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="maple">Klon</SelectItem>
      </SelectContent>
    </Select>
  ),
};
