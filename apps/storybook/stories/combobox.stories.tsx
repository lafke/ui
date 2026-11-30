import { Combobox } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Combobox",
  component: Combobox,
  tags: ["autodocs"],
  args: {
    label: "Repository",
    description: "Type to filter the list.",
    options: [
      { value: "website", label: "website" },
      { value: "playground", label: "playground" },
      { value: "engine-releases", label: "engine-releases" },
      { value: "brand-kit", label: "brand-kit" },
    ],
  },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof Combobox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Invalid: Story = { args: { error: "Please choose a repository." } };
export const Disabled: Story = { args: { disabled: true } };
