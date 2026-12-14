# @lafke/ui

Lafke components for React 19. Install `@lafke/ui`, `react` and `react-dom`. Choose one CSS entry for the application.

## Tailwind CSS v4

Use the Tailwind Vite or PostCSS plugin with this stylesheet.

```css
@import "tailwindcss";
@import "@lafke/ui/styles/tailwind";
```

The second import includes [tokens](https://github.com/lafke/ui/tree/main/packages/tokens),
Markdown styles, and an explicit source path relative to the installed package.
No application `@source` entry is needed for Lafke. The scan includes all components so Portal
content and conditionally rendered states work. Use unprefixed Tailwind v4 utilities.
The first import includes Tailwind Preflight. For an existing reset, import
`tailwindcss/theme.css` and `tailwindcss/utilities.css` in their respective layers instead.

## Standalone

```tsx
import "@lafke/ui/styles/standalone";
import { Button, buttonVariants } from "@lafke/ui/components/button";
import { SeverityBadge, cn } from "@lafke/ui";

export function Scan({ pending }: { pending: boolean }) {
  return (
    <div className={cn("scan", pending && "scan-pending")}>
      <SeverityBadge severity="high" />
      <Button loading={pending}>{pending ? "Scanning…" : "Run scan"}</Button>
      <a href="/history" className={buttonVariants({ tone: "secondary" })}>
        History
      </a>
    </div>
  );
}
```

`@lafke/ui/styles.css` resolves to the same compiled file. Standalone omits Preflight and scopes
generated utilities to elements carrying a Lafke class. It includes the classes used by the
library. Supply your own CSS for custom classes. Both modes need Inter Variable and IBM Plex Mono
from the host if you want the Storybook fonts.

## Composition

- Import from the root or use the component folder name, for example
  `@lafke/ui/components/finding-card` for FindingCard and FindingRow. ESM entries share code.
  JavaScript tree shaking and the complete stylesheet are independent.
- Pass a string to `className`. `cn` accepts clsx inputs and resolves conflicting Tailwind classes
  in order, including Tailwind spacing, text sizes and radii and Lafke colors, fonts and shadows. Match the state
  modifier when changing a state. Prefer component props for tone, size and interaction.
- `buttonVariants` returns styling only. Use Button for an action. A link must still have an
  href and an accessible name. On Button, `loading` skips the supplied `onClick` handler and sets `aria-busy`. It does not disable native form submission. Use `disabled` to block it.
- Preserve `lafke-*` hooks and data attributes. Select hooks by class membership, since a class
  attribute also contains utilities. Keep application overrides in a later stylesheet.
- Set theme variables on the document root for overlays rendered through portals. The package
  supplies the original light theme. Applications can override semantic colors at runtime.

## Forms

Fields behave in a `<form>` as native inputs do.

- `name` submits the value. A disabled field is not submitted.
- `required` holds back the form while the field is empty, unless the form has `noValidate`. As with a native input, a read-only field is not checked.
- A reset button, `form.reset()` and the reset after a React form action restore `defaultValue`. A controlled field keeps its `value`, and no change callback runs.

This covers TextField and the other native inputs, Select, Combobox, MultiSelect, NumberInput, OtpInput, Slider, Checkbox, Switch, RadioGroup, TagInput, TransferList and WysiwygEditor. To follow a reset, the Base UI controls among them are mounted again, so one that had the focus loses it. DatePickerField follows `required` and reset but has no `name`, so submit its `value` yourself. ColorPickerField, Rating, FilterBuilder and KeyValueInput are not form fields.

## Shadows and motion

Reserve shadows for layers. Use `shadow-(--lafke-shadow-lg)` for floating panels and
toasts and `shadow-(--lafke-shadow-xl)` for drawers. Use a surface change on card hover.
Group related rows without gaps and use a single divider between items. Use FindingRow
for triage and FindingCard for details. See Product → Workspace in Storybook for six examples.

Use Inter Variable with `text-2xl font-semibold tracking-tight` for page headings,
`text-base font-semibold` or `text-lg font-semibold` for sections, `text-sm` for body
copy and `text-xs text-lafke-muted` for supporting information. Use `text-3xl font-semibold
proportional-nums` for the main statistic and `tabular-nums` for changes and table values.
Reserve IBM Plex Mono for code, paths and identifiers.

Anchored popups use the origin supplied by Base UI. Dialogs, menus and popovers
fade and scale over 150ms. Tooltip and HoverCard also move toward the trigger.
Instant transitions skip the animation. Reduced motion removes scaling and sliding from
previews, leaving a short fade. Keep custom animations such as indeterminate
progress in the token package and use the corresponding `animate-*` utility.

## Slider steps

Use `step` to snap values from `min` and `showSteps` to display ticks. Choose a step that divides
the range evenly. For more than 100 intervals the scale skips ticks without changing the step.
Use `largeStep` for Page Up, Page Down and Shift + Arrow. On a range, `minStepsBetweenValues`
sets the minimum gap in steps.

```tsx
<Slider label="Confidence threshold" min={0} max={100} step={10} showSteps defaultValue={60} />
<RangeSlider label="Scan window" min={0} max={24} step={2} showSteps defaultValue={[8, 18]} />
```

## Free-form tags

Use `TagInput` for free text, `MultiSelect` for a fixed set of options, and `Chip` for
a single removable label. Enter or comma commits a tag, as does leaving the box. Backspace in an empty input
removes the last tag. Paste comma-separated or multiline text to add several tags.
Whitespace is trimmed and duplicate additions are ignored (case-sensitive).

```tsx
<TagInput label="Tags" name="tags" defaultValue={["frontend", "production"]} />
```

Use `value` and `onValueChange` for controlled tags. Each committed tag contributes
one form value under `name`. Read them with `formData.getAll("tags")`.

## Workflow diagrams

Use `Flow` for connected steps and branches. Use Stepper for progress through a single sequence.

```tsx
<Flow aria-label="Build pipeline" align="center">
  <Flow.Node>Source</Flow.Node>
  <Flow.Parallel>
    <Flow.List>
      <Flow.Node>Build</Flow.Node>
      <Flow.Node>Test</Flow.Node>
    </Flow.List>
    <Flow.Node>Audit</Flow.Node>
  </Flow.Parallel>
  <Flow.Node>Release</Flow.Node>
</Flow>
```

Use `orientation="vertical"` for top-to-bottom layouts. Place `Flow.Anchor` inside a node
to align a connector with a label. Set its type to `start` or `end` to move one endpoint.
Use `render={<Button>Deploy</Button>}` for a custom node. A disabled node dims its connections.
Disable interactive children separately. Large diagrams scroll by touch, keyboard or mouse drag
on the canvas background. Set `canvas={false}` to manage overflow in a parent.

## CopyButton

Use `<CopyButton text={url} label="Copy URL" />` for an icon action. Set `size="small"` for compact layouts or `showLabel` for visible text. CodeBlock accepts `copyLabel` and `copiedLabel` to customize both states. The label and icon confirm a successful copy.

## StatusBadge

Use `<StatusBadge status="running" />` for workflow state. Pass children to localize the label. Use SeverityBadge for risk levels.

## DescriptionList

Use `<DescriptionList items={[{ term: "Package", value: "react" }]} />` for metadata. The default two-column layout stacks in narrow containers. Set `layout="stacked"` to keep labels above values.

## InputGroup

Use `<InputGroup label="Timeout" suffix="seconds" />` for text or controls separated from the input by a divider. Include units in the accessible label if they affect meaning. For inline icons use TextField adornments.

## KeyValueInput

Use `<KeyValueInput label="Headers" defaultValue={[{key:"Accept",value:"application/json"}]} />`. Rows stay ordered and allow duplicate keys. Validate keys in the application before saving.

## SeverityBar

Use `<SeverityBar counts={{ critical: 2, high: 4, low: 9 }} />` for a proportional breakdown. Missing, negative and non-finite counts are treated as zero. Keep the legend visible when space allows.

## SecretField

Use `<SecretField label="API token" value={token} />` for a read-only value. Use PasswordField for editing. Masking is visual only. Only send secrets the viewer may access. Copying writes the original value to the clipboard.

## FilterBuilder

Pass `fields` as an array of `{ value, label, options? }`. A field with options uses a Select. Other fields accept text. `onValueChange` receives `{ match, rules }` after each edit. Apply the rules in your application and validate incomplete rows before submitting.

## Sidebar

Pass `items` with `href`, `label` and a Lucide `icon`. Set `current` to the active href. Use `collapsed` with `onCollapsedChange` to control the rail, or `defaultCollapsed` for local state. Keep `collapsible={false}` for a fixed navigation list.

## AppShell

Use `AppShell` as the top-level layout. Pass Sidebar props to `navigation`, a page title to `header` and page content as children. Below 48rem, navigation opens in a Drawer and closes on link selection or Escape. The shell already includes a main landmark.

## Calendar and DatePickerField

Tab reaches one day in the grid. Arrow keys move by day and week, Home and End go to the start and end of the week, Page Up and Page Down change the month, and Shift with them changes the year. `DatePickerField` opens a dialog on the selected day, or today. Tab stays inside it, and Escape or a choice returns focus to the field.

## ChatBubble and ChatList

Wrap messages in `<ChatList aria-label="…">`, a log that announces new ones. Each `<ChatBubble author="…">` takes `avatar`, `time`, `status`, and `error`. Set `side="end"` for the reader's own messages, `continued` for a follow-up by the same author, and `typing` while a reply is being written. Long conversations scroll in the container you choose.

## Marquee

`<Marquee aria-label="…">` scrolls its children in a loop, with `orientation`, `reverse` and `duration` (seconds per pass). It fades out at both ends, pauses on hover, and lays the content out statically for keyboard focus and reduced motion.

### Children

To close the loop, the children are rendered twice and both copies are mounted. Pass presentational content: text, badges, logos, images and links. Do not pass `id`s, which would repeat, or components that fetch, track, play, take input or keep state. Each of those would run twice and the copies could drift apart. The second copy is hidden from screen readers and left out of the tab order, though its links can be clicked.

### Pausing

It has no pause button. Motion that starts by itself, lasts more than five seconds and sits beside other content needs a way to pause, stop or hide it (WCAG 2.2.2). Pausing on hover does not help on a touch screen, so put a button beside it that drives `paused`:

```tsx
const [paused, setPaused] = useState(false);

<Button onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</Button>
<Marquee aria-label="Trusted packages" paused={paused}>…</Marquee>
```

## PasswordField strength and PasswordStrength

`<PasswordField label="New password" strength />` adds a checklist of requirements with a bar that fills as they are met. Pass `strength={{ mode: "popover" }}` to show them only while the field has focus, or set `summary`, `title`, `showSummary` and `showRules`. `<PasswordStrength value={…} />` draws the same beside any input.

It shows whether requirements are met, not how hard a password is to guess: `Password1!` meets all the default rules. Do not present the result as strength.

### Password rules

`passwordRules` takes a policy object. It sets the [`passwordrules`](https://developer.apple.com/password-rules/) attribute that password managers read, and it is checked in the browser and shown by `strength`. A rules string is not accepted.

With `passwordRules` or `strength`, a value that misses a requirement makes the input invalid, so its form does not submit unless it has `noValidate`. Lengths count Unicode code points. `passwordRules` sets no `minlength` or `maxlength` and drops ones you pass, because those count UTF-16 units and silently cut a long paste short.

```tsx
<PasswordField
  label="New password"
  strength
  passwordRules={{ minLength: 12, required: ["upper", "digit", { characters: "-_!" }] }}
/>
```

| Option           | Rule                                                                                |
| ---------------- | ----------------------------------------------------------------------------------- |
| `minLength`      | 8 or more, the default                                                              |
| `maxLength`      | 64 or more. It does not truncate what is typed                                      |
| `required`       | `lower`, `upper`, `digit`, `special` or `{ characters }`. All four names by default |
| `allowed`        | Limits passwords to these and the required characters, at least 26 different in all |
| `maxConsecutive` | How many times one character may repeat in a row                                    |

An invalid or weaker policy throws, because password managers would otherwise ignore the mistake silently. Do not build a policy from input that a user controls. Classes are ASCII, and `special` includes the space. `strength.rules` adds `{ id, label, test }` objects to the policy's checklist; one with the id of a policy rule only changes its label. Without a policy it replaces the default rules. `passwordRulesAttribute(policy)` builds the attribute for other inputs. The browser check can be bypassed, so validate on the server too. In JavaScript, `passwordStrength(value, passwordRules(policy)).complete` runs the same check there; elsewhere, count code points and do not truncate. Add your own rules to that array.

The default rules do not follow [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html), which says not to require character classes, asks for at least 15 characters when the password is the only factor, and for a blocklist of common and leaked passwords. For such a sign-up use `passwordRules={{ minLength: 15, required: [] }}` and check the blocklist on the server.

## WysiwygEditor

`<WysiwygEditor label="…">` edits formatted text and reports it as HTML through `onValueChange`, or `""` when empty. It supports headings, bold, italic, underline, strikethrough, lists, quotes, inline code, code blocks, rules and links. It works controlled (`value`) or uncontrolled (`defaultValue`), and `name` submits the HTML with a form. `toolbar` chooses the buttons; keyboard shortcuts and Markdown input such as `## ` work either way. Render the result inside `.lafke-prose` to look as it did in the editor.

Content is parsed against a fixed list of elements, so scripts, event handlers, styles, images, frames and tables are dropped, including from `value` and pasted text. Links keep only `http`, `https`, `mailto` and relative addresses, and always open with `noopener noreferrer nofollow`. This is not a security boundary: anyone can send your server other HTML, so sanitize it there before storing or rendering it.

It is the only component built on [Tiptap](https://tiptap.dev). A bundler that tree-shakes leaves Tiptap and ProseMirror out of a page that does not import the editor, but installing `@lafke/ui` still downloads them.

## TransferList

`<TransferList label="…" items={…}>` moves items between an available list and a chosen one. `value` or `defaultValue` holds the chosen values in the order they were added, `searchable` adds a search box to each side, and `name` submits the values with a form. `items` is the whole list: a value without an item, such as one for something since deleted, is not shown, submitted or passed to `onValueChange`. Disabled items stay where they are, and items hidden by a search are never moved. The lists stack when the component is narrow.

Use it for long lists, roughly twenty items or more, where people compare what they chose with what is left. For a shorter list, use checkboxes or `MultiSelect`.

Each side is a multi-select listbox. Arrow keys, Home, End and letters move, Space selects, Shift with an arrow extends the selection, Ctrl or Cmd with A selects all, and Enter moves. Delete also moves items back from the chosen side.

## LogViewer

Use `<LogViewer aria-label="Scan log" lines={lines} />` for the output of a run. A line is a string
or `{ text, level, time }`, where `level` is `debug`, `info`, `success`, `warning` or `error`. The
search box keeps the matching lines and marks the match, and the copy button takes the lines that
are shown. The newest line stays in view until the reader scrolls up; `follow={false}` turns that
off. Set `defaultWrap`, `lineNumbers` and `maxHeight` to change the layout. Every line is in the
page, so pass the last few thousand lines of a very long log, and raise `startLine` as you drop
old ones.

## DiffViewer

Use `<DiffViewer aria-label="Changes to go.mod" filename="go.mod" before={before} after={after} />`
to compare two texts. It starts in one column. The Split button, `defaultView="split"` or
`view="split"` puts old and new side by side, and `onViewChange` reports the reader's choice.
Unchanged lines further than `context` lines, 3 by default, from a change are folded. The copy
button takes the new text. It reads two texts, not a patch, and does not highlight syntax. Use
DriftDiff for the fields that changed in `lafke.lock`.

## Collapsible

`<Collapsible title="Why is this flagged?">…</Collapsible>` shows and hides one piece of content.
Use Accordion for a list of them. `variant="plain"` drops the card. Use `defaultOpen`, or `open`
with `onOpenChange`. Closed content is removed from the page unless you set `keepMounted`, which
keeps what was typed into it and submits it with a form.

## OtpInput

`<OtpInput label="Verification code" />` takes a code of 6 digits, or of `length`. With
`clearAllOnDelete`, Backspace or Delete in the last cell empties every cell while the field has an
`error`, so a wrong code can be typed again. Ctrl or Cmd with Backspace empties it at any time.

```tsx
<OtpInput label="Verification code" error={error} clearAllOnDelete onValueChange={clearError} />
```

## DataTable

`checkable` adds a checkbox to every row and one in the header that checks all the rows shown.
It is controlled with `checkedIds` and `onCheckedIdsChange`, or left alone with
`defaultCheckedIds`. Ids that belong to no row shown are kept, so a selection survives paging.
The table has a rounded frame; `bordered={false}` removes it.

```tsx
<DataTable
  columns={columns}
  rows={rows}
  getRowId={(row) => row.id}
  checkable
  checkedIds={checked}
  onCheckedIdsChange={setChecked}
/>
```
