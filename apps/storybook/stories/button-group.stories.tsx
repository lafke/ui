import { Button, ButtonGroup, IconButton } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AlignCenter, AlignLeft, AlignRight, ChevronDown } from "lucide-react";

const meta = {
  title: "Actions/Button group",
  component: ButtonGroup,
  tags: ["autodocs"],
  args: { "aria-label": "View" },
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    attached: { control: "boolean" },
  },
} satisfies Meta<typeof ButtonGroup>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Secondary: Story = {
  render: (args) => (
    <ButtonGroup {...args}>
      <Button tone="secondary">Day</Button>
      <Button tone="secondary">Week</Button>
      <Button tone="secondary">Month</Button>
    </ButtonGroup>
  ),
};

export const Primary: Story = {
  render: (args) => (
    <ButtonGroup {...args} aria-label="Save">
      <Button>Save</Button>
      <IconButton aria-label="More save options">
        <ChevronDown size={16} />
      </IconButton>
    </ButtonGroup>
  ),
};

export const IconButtons: Story = {
  render: (args) => (
    <ButtonGroup {...args} aria-label="Alignment">
      <IconButton tone="secondary" aria-label="Align left">
        <AlignLeft size={16} />
      </IconButton>
      <IconButton tone="secondary" aria-label="Align center">
        <AlignCenter size={16} />
      </IconButton>
      <IconButton tone="secondary" aria-label="Align right">
        <AlignRight size={16} />
      </IconButton>
    </ButtonGroup>
  ),
};

export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button tone="secondary">Profile</Button>
      <Button tone="secondary">Billing</Button>
      <Button tone="secondary">Team</Button>
    </ButtonGroup>
  ),
};

export const Detached: Story = {
  args: { attached: false },
  render: (args) => (
    <ButtonGroup {...args} aria-label="Confirm">
      <Button tone="secondary">Cancel</Button>
      <Button>Confirm</Button>
    </ButtonGroup>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 16, justifyItems: "start" }}>
      {(["small", "medium", "large"] as const).map((size) => (
        <ButtonGroup {...args} key={size}>
          <Button tone="secondary" size={size}>
            Day
          </Button>
          <Button tone="secondary" size={size}>
            Week
          </Button>
          <Button tone="secondary" size={size}>
            Month
          </Button>
        </ButtonGroup>
      ))}
    </div>
  ),
};
