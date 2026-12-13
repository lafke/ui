import { KeyValueInput } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
const meta = {
  title: "Forms/Key value input",
  component: KeyValueInput,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 620 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Request headers",
    defaultValue: [
      { key: "Accept", value: "application/json" },
      { key: "Cache-Control", value: "no-cache" },
    ],
  },
  argTypes: {
    label: { control: "text" },
    value: { control: "object" },
    defaultValue: { control: "object" },
    disabled: { control: "boolean" },
    onValueChange: { action: "change" },
    addLabel: { control: "text" },
    keyLabel: { control: "text" },
    valueLabel: { control: "text" },
  },
} satisfies Meta<typeof KeyValueInput>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Empty: Story = { args: { defaultValue: [] } };
export const Disabled: Story = { args: { disabled: true } };
