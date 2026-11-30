import { TreeView } from "@lafke/ui";
import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const nodes = [
  {
    id: "website",
    label: "website",
    children: [
      { id: "src", label: "src" },
      { id: "package", label: "package.json" },
      { id: "lock", label: "lafke.lock" },
    ],
  },
];

const meta = {
  title: "Navigation/Tree view",
  component: TreeView,
  tags: ["autodocs"],
  args: { "aria-label": "Files", nodes },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof TreeView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {};
export const Expanded: Story = { args: { defaultExpanded: ["website"] } };
export const Selectable: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<string | null>("lock");
    return (
      <TreeView
        {...args}
        defaultExpanded={["website"]}
        selectedId={selected}
        onSelect={setSelected}
      />
    );
  },
};
