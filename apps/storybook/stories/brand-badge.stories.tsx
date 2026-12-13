import { BrandBadge, type BrandBadgeVariant } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Brand/Badge",
  component: BrandBadge,
  tags: ["autodocs"],
  args: { kind: "powered-by", variant: "default" },
  argTypes: {
    kind: { control: "inline-radio", options: ["powered-by", "scanned-by"] },
    variant: {
      control: "select",
      options: ["default", "dark", "outline", "inline", "stacked", "stacked-tight"],
    },
    onDark: { control: "boolean" },
  },
} satisfies Meta<typeof BrandBadge>;
export default meta;

type Story = StoryObj<typeof meta>;

export const PoweredBy: Story = {};
export const ScannedBy: Story = { args: { kind: "scanned-by" } };

const variants: BrandBadgeVariant[] = [
  "default",
  "dark",
  "outline",
  "inline",
  "stacked",
  "stacked-tight",
];

export const Variants: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 24, justifyItems: "start" }}>
      {variants.map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 32, alignItems: "center" }}>
          <code style={{ fontFamily: "var(--lafke-font-mono)", width: 120, fontSize: 12 }}>
            {variant}
          </code>
          <BrandBadge {...args} kind="powered-by" variant={variant} />
          <BrandBadge {...args} kind="scanned-by" variant={variant} />
        </div>
      ))}
    </div>
  ),
};

/** The styles without a background have a light version for dark backgrounds. */
export const OnDark: Story = {
  render: (args) => (
    <div
      style={{
        display: "flex",
        gap: 40,
        alignItems: "center",
        padding: 32,
        background: "#0e2248",
      }}
    >
      {(["inline", "stacked", "stacked-tight"] as const).map((variant) => (
        <BrandBadge {...args} key={variant} variant={variant} onDark />
      ))}
    </div>
  ),
};
