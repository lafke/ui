import { Logo } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Brand/Logo",
  component: Logo,
  tags: ["autodocs"],
  args: { width: 240 },
  argTypes: {
    variant: { control: "inline-radio", options: ["visual-center", "original"] },
    tone: { control: "inline-radio", options: ["blue", "white", "black"] },
  },
} satisfies Meta<typeof Logo>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The Logo / Visual Center version: the default. */
export const VisualCenter: Story = { args: { variant: "visual-center" } };

/** The wordmark with no adjustment. */
export const Original: Story = { args: { variant: "original" } };

export const White: Story = {
  args: { tone: "white" },
  decorators: [
    (Story) => <div style={{ padding: 32, background: "var(--lafke-brand-600)" }}>{Story()}</div>,
  ],
};

/** Both versions in a box of the same size, to show what "visual center" corrects. */
export const Compare: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 32 }}>
      {(["visual-center", "original"] as const).map((variant) => (
        <div key={variant} style={{ fontFamily: "var(--lafke-font-sans)", fontSize: 12 }}>
          <div
            style={{
              display: "grid",
              placeItems: "center",
              boxSizing: "content-box",
              width: 280,
              height: 200,
              border: "1px dashed var(--lafke-border)",
              background: "var(--lafke-brand-50)",
            }}
          >
            <Logo {...args} variant={variant} width={200} />
          </div>
          <p style={{ margin: "8px 0 0", color: "var(--lafke-text-muted)" }}>{variant}</p>
        </div>
      ))}
    </div>
  ),
};
