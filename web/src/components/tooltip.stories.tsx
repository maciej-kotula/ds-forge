import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";

const meta = {
  title: "Komponenty/Tooltip",
  component: Tooltip,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <TooltipProvider>
      <Tooltip {...args}>
        <TooltipTrigger asChild>
          <Button variant="secondary">Metronom</Button>
        </TooltipTrigger>
        <TooltipContent>Ustaw tempo w uderzeniach na minutę</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};

export const OpenBottom: Story = {
  render: (args) => (
    <TooltipProvider>
      <Tooltip {...args} defaultOpen>
        <TooltipTrigger asChild>
          <Button variant="secondary">Skala</Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">Pokazuje się pod elementem</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};
