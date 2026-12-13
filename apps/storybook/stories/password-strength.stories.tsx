import { passwordRules, PasswordStrength } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Password strength",
  component: PasswordStrength,
  tags: ["autodocs"],
  args: { value: "lafke1" },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof PasswordStrength>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Partial: Story = {};
export const Empty: Story = { args: { value: "" } };
export const Complete: Story = { args: { value: "Lafke-2026!" } };
export const BarOnly: Story = { args: { showSummary: false, showRules: false } };
export const CustomRules: Story = {
  args: {
    value: "lafke@",
    title: "Passphrase requirements:",
    summary: (met, total) => `${total - met} left`,
    rules: [
      ...passwordRules({ minLength: 14, required: [] }),
      { id: "spaces", label: "At least two spaces", test: (value) => value.split(" ").length > 2 },
      { id: "name", label: "Not the product name", test: (value) => !/lafke/i.test(value) },
    ],
  },
};
