import { WysiwygEditor, type WysiwygEditorProps } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const sample = [
  "<h2>Why this dependency is trusted</h2>",
  "<p>The release is <strong>signed</strong> and the diff was reviewed in ",
  '<a href="https://lafke.dev">the audit log</a>.</p>',
  "<ul><li><p>No install scripts</p></li><li><p>No new maintainers</p></li></ul>",
  "<blockquote><p>Review again at the next major version.</p></blockquote>",
  "<pre><code>lafke verify --offline</code></pre>",
].join("");

const meta = {
  title: "Forms/WYSIWYG editor",
  component: WysiwygEditor,
  tags: ["autodocs"],
  args: {
    label: "Review notes",
    placeholder: "What did you check?",
    description: "Shown to everyone who reviews this dependency.",
  },
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    error: { control: "text" },
    placeholder: { control: "text" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
  },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 640 }}>{Story()}</div>],
} satisfies Meta<typeof WysiwygEditor>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: sample } };
export const ShortToolbar: Story = {
  args: { toolbar: [["bold", "italic"], ["bulletList"], ["link"]] },
};
export const Invalid: Story = { args: { error: "Add a note before approving.", required: true } };
export const Disabled: Story = { args: { disabled: true, defaultValue: sample } };
export const ReadOnly: Story = { args: { readOnly: true, defaultValue: sample } };

function ControlledEditor(props: WysiwygEditorProps) {
  const [value, setValue] = useState("<p>Edit me.</p>");
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <WysiwygEditor {...props} value={value} onValueChange={setValue} />
      <code className="font-lafke-mono text-lafke-muted text-xs wrap-anywhere">
        {value || "(empty)"}
      </code>
    </div>
  );
}
export const Controlled: Story = { render: (args) => <ControlledEditor {...args} /> };
