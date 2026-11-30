import { Tab, TabPanel, Tabs, TabsList } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Navigation/Tabs",
  component: Tabs,
  tags: ["autodocs"],
} satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="overview">
      <TabsList>
        <Tab value="overview">Overview</Tab>
        <Tab value="dependencies">Dependencies</Tab>
        <Tab value="activity">Activity</Tab>
        <Tab value="archive" disabled>
          Archive
        </Tab>
      </TabsList>
      <TabPanel value="overview">Overview of the project.</TabPanel>
      <TabPanel value="dependencies">Dependencies and their trust decisions.</TabPanel>
      <TabPanel value="activity">Recent activity.</TabPanel>
    </Tabs>
  ),
};
