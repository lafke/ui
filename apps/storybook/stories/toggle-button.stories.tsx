import { ButtonGroup, ToggleButton } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bold, Italic, Underline, WrapText } from "lucide-react";

const meta = {
  title: "Actions/Toggle button",
  component: ToggleButton,
  tags: ["autodocs"],
  args: { children: <Bold aria-hidden="true" />, "aria-label": "Bold" },
} satisfies Meta<typeof ToggleButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};
export const On: Story = { args: { defaultPressed: true } };
export const WithLabel: Story = {
  args: {
    "aria-label": undefined,
    children: (
      <>
        <WrapText aria-hidden="true" />
        Wrap lines
      </>
    ),
  },
};
export const Grouped: Story = {
  render: () => (
    <ButtonGroup aria-label="Text style">
      <ToggleButton aria-label="Bold" defaultPressed>
        <Bold aria-hidden="true" />
      </ToggleButton>
      <ToggleButton aria-label="Italic">
        <Italic aria-hidden="true" />
      </ToggleButton>
      <ToggleButton aria-label="Underline">
        <Underline aria-hidden="true" />
      </ToggleButton>
    </ButtonGroup>
  ),
};
export const Disabled: Story = { args: { disabled: true } };
export const DisabledOn: Story = { args: { disabled: true, defaultPressed: true } };
