import { SecretField } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
const meta = {
  title: "Security/Secret field",
  component: SecretField,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 440 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: "API token",
    value: "example_token_for_preview",
    description: "Keep this token private.",
  },
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    value: { control: "text" },
    disabled: { control: "boolean" },
    allowCopy: { control: "boolean" },
  },
} satisfies Meta<typeof SecretField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const NoCopy: Story = { args: { allowCopy: false } };
export const Disabled: Story = { args: { disabled: true } };
