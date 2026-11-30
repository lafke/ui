import {
  FindingCard,
  FindingCardSection,
  FindingRow,
  FixCommand,
  SourceSnippet,
  VersionChange,
} from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const meta = {
  title: "Security/Finding card",
  component: FindingCard,
  tags: ["autodocs"],
  args: { title: "lodash · Command injection", severity: "high" },
  decorators: [(Story) => <div style={{ width: "100%", maxWidth: 760 }}>{Story()}</div>],
} satisfies Meta<typeof FindingCard>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A vulnerable dependency: the advisory, the versions, and the command that fixes it. */
export const Dependency: Story = {
  args: {
    reference: "CVE-2021-23337",
    link: {
      label: "View security advisory",
      href: "https://github.com/advisories/GHSA-35jh-r3h4-6jhm",
    },
    children: (
      <>
        <VersionChange from="4.17.20" to="4.17.21" />
        <FixCommand command="npm install lodash@4.17.21" />
      </>
    ),
  },
};

/** A problem in your own code: where it is, the lines, and a suggested fix. */
export const SourceCode: Story = {
  args: {
    title: "SQL injection",
    location: "src/routes/search.ts:18–19",
    link: { label: "CWE-89", href: "https://cwe.mitre.org/data/definitions/89.html" },
    children: (
      <>
        <SourceSnippet
          aria-label="Vulnerable code"
          startLine={17}
          highlight={[18, 19]}
          code={[
            "const name = req.query.name;",
            "const sql = `SELECT * FROM users",
            "  WHERE name = '${name}'`;",
            "await db.query(sql);",
          ].join("\n")}
        />
        <FindingCardSection title="Suggested fix">
          <SourceSnippet
            aria-label="Suggested fix"
            lineNumbers={false}
            code={[
              "const sql =",
              '  "SELECT * FROM users " +',
              '  "WHERE name = $1";',
              "await db.query(sql, [name]);",
            ].join("\n")}
          />
        </FindingCardSection>
      </>
    ),
  },
};

const findings = [
  {
    id: "lodash",
    title: "lodash",
    meta: "4.17.20 · Direct",
    severity: "high" as const,
    summary: "Command injection",
    fixedVersion: "4.17.21",
  },
  {
    id: "semver",
    title: "semver",
    meta: "7.5.1 · Transitive",
    severity: "moderate" as const,
    summary: "Regular expression denial of service",
    fixedVersion: "7.5.2",
  },
  {
    id: "postcss",
    title: "postcss",
    meta: "8.4.30 · Direct",
    severity: "moderate" as const,
    summary: "Line return parsing error",
    fixedVersion: "8.4.31",
  },
];

/** A list of findings. Clicking a row selects it. */
export const List: Story = {
  render: () => {
    const [selected, setSelected] = useState("lodash");
    return (
      <div style={{ display: "grid", gap: 8 }}>
        {findings.map(({ id, ...finding }) => (
          <FindingRow
            key={id}
            {...finding}
            selected={id === selected}
            onClick={() => setSelected(id)}
          />
        ))}
      </div>
    );
  },
};
