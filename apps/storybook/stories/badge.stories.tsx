import { Badge, SeverityBadge } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Data display/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { children: "Pending" },
} satisfies Meta<typeof Badge>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};
export const Tones: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, max-content)", gap: 12 }}>
      {(["neutral", "info", "success", "warning", "error"] as const).flatMap((tone) =>
        (["subtle", "solid"] as const).map((variant) => (
          <Badge key={`${tone}-${variant}`} tone={tone} variant={variant}>
            {tone}
          </Badge>
        )),
      )}
    </div>
  ),
};
export const Severities: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12 }}>
      {(["critical", "high", "moderate", "low", "unreviewed"] as const).map((severity) => (
        <SeverityBadge key={severity} severity={severity} />
      ))}
    </div>
  ),
};

/** The text stays centered when the badge is wider than its text. */
export const FixedWidth: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 12, width: 96 }}>
      <Badge style={{ width: 96 }}>Pending</Badge>
      <Badge tone="info" style={{ width: 96 }}>
        Info
      </Badge>
      <Badge tone="error" variant="solid" style={{ width: 96 }}>
        Error
      </Badge>
    </div>
  ),
};
