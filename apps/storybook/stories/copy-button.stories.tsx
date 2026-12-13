import { CopyButton } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
const meta = {
  title: "Actions/Copy button",
  component: CopyButton,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
  args: { text: "npm install @lafke/ui" },
  argTypes: {
    showLabel: { control: "boolean" },
    variant: { control: "radio", options: ["default", "code"] },
    text: { control: "text" },
    label: { control: "text" },
    copiedLabel: { control: "text" },
    disabled: { control: "boolean" },
    tone: { options: ["primary", "secondary"], control: "radio" },
    size: { options: ["small", "medium"], control: "radio" },
  },
} satisfies Meta<typeof CopyButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Small: Story = { args: { size: "small" } };
export const Primary: Story = { args: { tone: "primary", size: "medium" } };
export const Disabled: Story = { args: { disabled: true } };
export const WithLabel: Story = {
  args: { showLabel: true, label: "Copy link", copiedLabel: "Link copied" },
};
