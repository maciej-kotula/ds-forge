import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./badge";
import { Button } from "./button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./card";

const meta = {
  title: "Komponenty/Card",
  component: Card,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Pentatonika molowa</CardTitle>
        <CardDescription>Pozycja pierwsza, od A</CardDescription>
      </CardHeader>
      <CardContent>
        <Badge variant="brand">Nowe</Badge>
      </CardContent>
      <CardFooter>
        <Button size="sm">Ćwicz</Button>
        <Button size="sm" variant="ghost">
          Szczegóły
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const TextOnly: Story = {
  render: (args) => (
    <Card {...args} className="w-80">
      <CardContent>Sama treść, bez nagłówka i stopki.</CardContent>
    </Card>
  ),
};
