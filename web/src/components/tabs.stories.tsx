import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

const meta = {
  title: "Komponenty/Tabs",
  component: Tabs,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Tabs {...args} defaultValue="skale" className="w-80">
      <TabsList aria-label="Sekcje">
        <TabsTrigger value="skale">Skale</TabsTrigger>
        <TabsTrigger value="akordy">Akordy</TabsTrigger>
        <TabsTrigger value="rytm">Rytm</TabsTrigger>
      </TabsList>
      <TabsContent value="skale" className="text-sm text-fg">
        Panel skal
      </TabsContent>
      <TabsContent value="akordy" className="text-sm text-fg">
        Panel akordów
      </TabsContent>
      <TabsContent value="rytm" className="text-sm text-fg">
        Panel rytmu
      </TabsContent>
    </Tabs>
  ),
};

export const WithDisabled: Story = {
  render: (args) => (
    <Tabs {...args} defaultValue="skale" className="w-80">
      <TabsList aria-label="Sekcje">
        <TabsTrigger value="skale">Skale</TabsTrigger>
        <TabsTrigger value="akordy" disabled>
          Akordy
        </TabsTrigger>
        <TabsTrigger value="rytm">Rytm</TabsTrigger>
      </TabsList>
      <TabsContent value="skale" className="text-sm text-fg">
        Panel skal
      </TabsContent>
    </Tabs>
  ),
};
