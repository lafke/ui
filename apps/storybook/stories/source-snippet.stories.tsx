import { SourceSnippet } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const vulnerable = [
  "const name = req.query.name;",
  "const sql = `SELECT * FROM users",
  "  WHERE name = '${name}'`;",
  "await db.query(sql);",
].join("\n");

const meta = {
  title: "Security/Source snippet",
  component: SourceSnippet,
  tags: ["autodocs"],
  args: { code: vulnerable, startLine: 17, highlight: [18, 19], "aria-label": "Vulnerable code" },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 560 }}>{Story()}</div>],
} satisfies Meta<typeof SourceSnippet>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The offending lines are tinted from edge to edge. */
export const Vulnerable: Story = {};

export const Range: Story = { args: { highlight: [[18, 19]] } };

/** No line numbers: a plain block, such as a suggested fix. */
export const SuggestedFix: Story = {
  args: {
    code: [
      "const sql =",
      '  "SELECT * FROM users " +',
      '  "WHERE name = $1";',
      "await db.query(sql, [name]);",
    ].join("\n"),
    lineNumbers: false,
    highlight: undefined,
    "aria-label": "Suggested fix",
  },
};
