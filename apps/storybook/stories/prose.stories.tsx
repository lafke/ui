import { Prose, ProsePre } from "@lafke/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Typography/Prose",
  component: Prose,
  tags: ["autodocs"],
  decorators: [(Story) => <div style={{ maxWidth: 760 }}>{Story()}</div>],
} satisfies Meta<typeof Prose>;
export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The React component. Put rendered Markdown inside it, and give code blocks a Copy button with
 * `components={{ pre: ProsePre }}` (or `proseComponents`) in react-markdown or MDX.
 */
export const Document: Story = {
  render: () => (
    <Prose>
      <h2>Install</h2>
      <p>
        Lafke records the <strong>trust decision</strong> for each dependency in{" "}
        <code>lafke.lock</code>. Read <a href="#">the trust model</a> before you start.
      </p>
      <ProsePre>
        <code className="language-sh">{`# Install the CLI\ncurl -fsSL https://lafke.sh/install | sh\n\n# Scan the current project\nlafke scan .`}</code>
      </ProsePre>
      <h3>What it checks</h3>
      <ul>
        <li>Vulnerabilities and malicious packages</li>
        <li>
          Drift against <code>lafke.lock</code>
        </li>
        <li>Secrets and unsafe infrastructure settings</li>
      </ul>
      <ol>
        <li>Run the scan</li>
        <li>Review the findings</li>
        <li>Record a decision</li>
      </ol>
      <blockquote>
        <p>Analysis runs locally. Your source code never leaves your device.</p>
        <p>Lafke privacy note</p>
      </blockquote>
      <hr />
      <table>
        <thead>
          <tr>
            <th>Command</th>
            <th>What it does</th>
            <th>Exit code</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>lafke verify</code>
            </td>
            <td>Fails CI when trust drifts from the lockfile.</td>
            <td>1 on drift</td>
          </tr>
          <tr>
            <td>
              <code>lafke scan</code>
            </td>
            <td>Analyzes dependencies and source code.</td>
            <td>1 on findings</td>
          </tr>
        </tbody>
      </table>
    </Prose>
  ),
};

const html = `
<h2>Plain HTML</h2>
<p>The same styles work without React: import <code>@lafke/tokens/prose.css</code> and add the class <code>lafke-prose</code>.</p>
<pre data-language="yaml"><code>name: ci
on: [push]</code></pre>
<ul><li>Works in Astro, Vue or static HTML</li><li>No JavaScript needed</li></ul>
`;

/** What it looks like with only the CSS: no React, no Copy button. */
export const CssOnly: Story = {
  render: () => <div className="lafke-prose" dangerouslySetInnerHTML={{ __html: html }} />,
};

/**
 * A quote is body text with a bar. Only a quote followed by its source, written as two paragraphs,
 * gets the large italic style from Figma. Add `class="lafke-quote"` in HTML to force it.
 */
export const Quotes: Story = {
  render: () => (
    <Prose>
      <p>A plain quote, one paragraph:</p>
      <blockquote>
        <p>Analysis runs locally. Your source code stays on your device.</p>
      </blockquote>
      <p>A quote with its source, two paragraphs:</p>
      <blockquote>
        <p>Good documentation helps people move forward with confidence.</p>
        <p>A principle for clear writing.</p>
      </blockquote>
      <p>A single paragraph that asks for the large style with a class:</p>
      <blockquote className="lafke-quote">
        <p>Lafke records the trust decision.</p>
      </blockquote>
    </Prose>
  ),
};
