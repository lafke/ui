import { ScrollArea } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Layout/Scroll area",
  component: ScrollArea,
  tags: ["autodocs"],
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 400 }}>{Story()}</div>],
} satisfies Meta<typeof ScrollArea>;
export default meta;
type Story = StoryObj<typeof meta>;

const lines = Array.from({ length: 20 }, (_, i) => `Project activity ${i + 1}`);

export const Vertical: Story = {
  args: {
    children: lines.map((line) => (
      <p key={line} style={{ margin: "0 0 12px", fontSize: 13 }}>
        {line}
      </p>
    )),
  },
};
export const Horizontal: Story = {
  args: {
    orientation: "horizontal",
    children: (
      <p style={{ margin: 0, width: 900, fontSize: 13, whiteSpace: "nowrap" }}>
        {lines.join("  ·  ")}
      </p>
    ),
  },
};
