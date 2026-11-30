import { Accordion, AccordionItem } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Data display/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 420 }}>{Story()}</div>],
} satisfies Meta<typeof Accordion>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Accordion defaultValue={["local"]}>
      <AccordionItem value="local" title="What happens to my source code?">
        Analysis runs locally. Your source code stays on your device and is never uploaded.
      </AccordionItem>
      <AccordionItem value="offline" title="Can Lafke run offline?">
        Yes. Dependency checks that need the network are skipped with a clear message.
      </AccordionItem>
      <AccordionItem value="archived" title="Archived projects" disabled>
        Not available.
      </AccordionItem>
    </Accordion>
  ),
};

const items = [
  <AccordionItem key="a" value="local" title="What happens to my source code?">
    Analysis runs locally. Your source code stays on your device and is never uploaded.
  </AccordionItem>,
  <AccordionItem key="b" value="offline" title="Can Lafke run offline?">
    Yes. Dependency checks that need the network are skipped with a clear message.
  </AccordionItem>,
  <AccordionItem key="c" value="open" title="Is Lafke open source?">
    The command-line tool is open source under the Apache License 2.0.
  </AccordionItem>,
];

export const Borderless: Story = {
  render: () => (
    <Accordion bordered={false} defaultValue={["local"]}>
      {items}
    </Accordion>
  ),
};

export const Multiple: Story = {
  render: () => (
    <Accordion multiple defaultValue={["local", "offline"]}>
      {items}
    </Accordion>
  ),
};

/** No cards, plus and minus. Medium text by default. */
export const Minimal: Story = {
  render: () => (
    <Accordion variant="minimal" multiple defaultValue={["local"]}>
      {items}
    </Accordion>
  ),
};

/** The size that matches the FAQ on the Lafke website. */
export const MinimalLarge: Story = {
  render: () => (
    <Accordion variant="minimal" size="large" multiple defaultValue={["local"]}>
      {items}
    </Accordion>
  ),
};

export const MinimalSmall: Story = {
  render: () => (
    <Accordion variant="minimal" size="small" multiple defaultValue={["local"]}>
      {items}
    </Accordion>
  ),
};

export const LargeCards: Story = {
  render: () => (
    <Accordion size="large" defaultValue={["local"]}>
      {items}
    </Accordion>
  ),
};
