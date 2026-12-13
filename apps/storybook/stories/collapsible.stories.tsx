import { Collapsible, TextField } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Data display/Collapsible",
  component: Collapsible,
  tags: ["autodocs"],
  args: {
    title: "Why is this dependency flagged?",
    children: "Its publisher changed since you last trusted it. Review the release first.",
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "plain"] },
    disabled: { control: "boolean" },
    keepMounted: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "100%", maxWidth: 420 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Collapsible>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
export const Plain: Story = { args: { variant: "plain", title: "Show details" } };
export const Disabled: Story = { args: { disabled: true } };
/** `keepMounted` keeps what was typed while the section is closed. */
export const Settings: Story = {
  args: {
    variant: "plain",
    title: "Advanced settings",
    keepMounted: true,
    defaultOpen: true,
    children: (
      <TextField label="Registry" name="registry" placeholder="https://registry.npmjs.org" />
    ),
  },
};
