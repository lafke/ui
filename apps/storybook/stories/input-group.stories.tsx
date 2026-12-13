import { InputGroup } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
const meta = {
  title: "Forms/Input group",
  component: InputGroup,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 400 }}>
        <Story />
      </div>
    ),
  ],
  args: { label: "Website", prefix: "https://", placeholder: "example.com" },
  argTypes: {
    label: { control: "text" },
    prefix: { control: "text" },
    suffix: { control: "text" },
    error: { control: "text" },
    disabled: { control: "boolean" },
  },
} satisfies Meta<typeof InputGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Prefix: Story = {};
export const Suffix: Story = {
  args: {
    label: "Timeout (seconds)",
    prefix: null,
    suffix: "sec",
    defaultValue: "30",
    placeholder: "",
  },
};
export const Both: Story = { args: { suffix: ".dev", defaultValue: "lafke" } };
export const Invalid: Story = { args: { error: "Enter a hostname." } };
export const Disabled: Story = { args: { disabled: true, defaultValue: "lafke.dev" } };
