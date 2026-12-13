import { Popover as BasePopover } from "@base-ui/react/popover";
import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";
import type { Editor } from "@tiptap/core";
import { Placeholder } from "@tiptap/extensions";
import { Link } from "@tiptap/extension-link";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import { StarterKit } from "@tiptap/starter-kit";
import {
  Bold,
  Code,
  Heading2,
  Heading3,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Redo2,
  SquareCode,
  Strikethrough,
  TextQuote,
  Underline,
  Undo2,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "../../utils/cn";
import { RequiredGuard, useFormReset } from "../../utils/form";
import { formatHotkey, matchesHotkey, parseHotkey } from "../../utils/hotkey";
import { popoverClasses, popupPositionerClasses } from "../../utils/slots";
import { Button } from "../button";
import { Field, type FieldRenderProps } from "../field";
import { TextField } from "../text-field";
import { Tooltip } from "../tooltip";
import { isSafeHref, toHref } from "./link";

export type WysiwygEditorTool =
  | "bold"
  | "italic"
  | "underline"
  | "strike"
  | "code"
  | "heading2"
  | "heading3"
  | "bulletList"
  | "orderedList"
  | "blockquote"
  | "codeBlock"
  | "link"
  | "undo"
  | "redo";

export interface WysiwygEditorProps {
  label: ReactNode;
  /** Helper text under the editor. Replaced by `error` while the field is invalid. */
  description?: ReactNode;
  error?: ReactNode;
  /** HTML of a controlled editor. Anything outside the supported formatting is dropped. */
  value?: string;
  defaultValue?: string;
  /** Called with the document as HTML, or "" when it is empty. */
  onValueChange?: (html: string) => void;
  placeholder?: string;
  /** Submits the HTML with a form under this name. */
  name?: string;
  /** Groups of toolbar buttons. An empty array hides the toolbar. */
  toolbar?: readonly (readonly WysiwygEditorTool[])[];
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  id?: string;
  className?: string;
}

const defaultToolbar = [
  ["bold", "italic", "underline", "strike", "code"],
  ["heading2", "heading3"],
  ["bulletList", "orderedList", "blockquote", "codeBlock"],
  ["link"],
  ["undo", "redo"],
] as const satisfies readonly (readonly WysiwygEditorTool[])[];

interface Tool {
  label: string;
  icon: LucideIcon;
  hotkey?: string;
  /** Mark or node whose presence presses the button. */
  active?: [name: string, attributes?: Record<string, unknown>];
  run?: (chain: ReturnType<Editor["chain"]>) => ReturnType<Editor["chain"]>;
}

const tools = {
  bold: {
    label: "Bold",
    icon: Bold,
    hotkey: "mod+b",
    active: ["bold"],
    run: (chain) => chain.toggleBold(),
  },
  italic: {
    label: "Italic",
    icon: Italic,
    hotkey: "mod+i",
    active: ["italic"],
    run: (chain) => chain.toggleItalic(),
  },
  underline: {
    label: "Underline",
    icon: Underline,
    hotkey: "mod+u",
    active: ["underline"],
    run: (chain) => chain.toggleUnderline(),
  },
  strike: {
    label: "Strikethrough",
    icon: Strikethrough,
    hotkey: "mod+shift+s",
    active: ["strike"],
    run: (chain) => chain.toggleStrike(),
  },
  code: {
    label: "Inline code",
    icon: Code,
    hotkey: "mod+e",
    active: ["code"],
    run: (chain) => chain.toggleCode(),
  },
  heading2: {
    label: "Heading 2",
    icon: Heading2,
    hotkey: "mod+alt+2",
    active: ["heading", { level: 2 }],
    run: (chain) => chain.toggleHeading({ level: 2 }),
  },
  heading3: {
    label: "Heading 3",
    icon: Heading3,
    hotkey: "mod+alt+3",
    active: ["heading", { level: 3 }],
    run: (chain) => chain.toggleHeading({ level: 3 }),
  },
  bulletList: {
    label: "Bulleted list",
    icon: List,
    hotkey: "mod+shift+8",
    active: ["bulletList"],
    run: (chain) => chain.toggleBulletList(),
  },
  orderedList: {
    label: "Numbered list",
    icon: ListOrdered,
    hotkey: "mod+shift+7",
    active: ["orderedList"],
    run: (chain) => chain.toggleOrderedList(),
  },
  blockquote: {
    label: "Quote",
    icon: TextQuote,
    hotkey: "mod+shift+b",
    active: ["blockquote"],
    run: (chain) => chain.toggleBlockquote(),
  },
  codeBlock: {
    label: "Code block",
    icon: SquareCode,
    hotkey: "mod+alt+c",
    active: ["codeBlock"],
    run: (chain) => chain.toggleCodeBlock(),
  },
  link: { label: "Link", icon: LinkIcon, hotkey: "mod+k", active: ["link"] },
  undo: { label: "Undo", icon: Undo2, hotkey: "mod+z", run: (chain) => chain.undo() },
  redo: { label: "Redo", icon: Redo2, hotkey: "mod+shift+z", run: (chain) => chain.redo() },
} satisfies Record<WysiwygEditorTool, Tool>;

// Content can neither choose where a link opens nor give the new page access to this one.
const safeLink = () =>
  Link.extend({
    addAttributes() {
      const { href, title } = this.parent?.() ?? {};
      return { href, title };
    },
  }).configure({
    openOnClick: false,
    defaultProtocol: "https",
    isAllowedUri: isSafeHref,
    HTMLAttributes: { target: "_blank", rel: "noopener noreferrer nofollow", class: null },
  });

const toHtml = (editor: Editor) => (editor.isEmpty ? "" : editor.getHTML());

/** "mod+b" as aria-keyshortcuts names it on this device. */
function ariaShortcut(hotkey: string) {
  const { ctrl, alt, shift, meta, key } = parseHotkey(hotkey);
  return [ctrl && "Control", alt && "Alt", shift && "Shift", meta && "Meta", key.toUpperCase()]
    .filter(Boolean)
    .join("+");
}

const buttonClasses =
  "lafke-wysiwyg__button inline-flex flex-none items-center justify-center box-border size-(--lafke-control-sm) pointer-coarse:size-11 p-0 border-0 rounded-md bg-transparent text-lafke-default cursor-pointer [&_svg]:size-4 " +
  "not-data-disabled:hover:bg-lafke-surface-hover not-data-disabled:active:bg-lafke-surface-active " +
  "data-active:not-data-disabled:bg-lafke-surface-selected data-active:not-data-disabled:text-lafke-primary contrast-more:data-active:outline contrast-more:data-active:outline-solid contrast-more:data-active:outline-lafke-primary " +
  "data-disabled:text-lafke-disabled data-disabled:cursor-not-allowed " +
  "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:-outline-offset-2";

// prose.css styles the document, so it looks the same once published. The rest replaces the
// stylesheet the editor library would otherwise inject.
const contentClasses = cn(
  "lafke-prose lafke-wysiwyg__content relative box-border min-h-40 p-3 outline-none break-words whitespace-break-spaces [font-variant-ligatures:none]",
  "[&_.is-editor-empty:first-child]:before:content-[attr(data-placeholder)] [&_.is-editor-empty:first-child]:before:float-left [&_.is-editor-empty:first-child]:before:h-0 [&_.is-editor-empty:first-child]:before:pointer-events-none [&_.is-editor-empty:first-child]:before:text-lafke-muted",
  "[&_.ProseMirror-selectednode]:outline-2 [&_.ProseMirror-selectednode]:outline-solid [&_.ProseMirror-selectednode]:outline-lafke-focus",
  "[&_img.ProseMirror-separator]:inline! [&_img.ProseMirror-separator]:size-0! [&_img.ProseMirror-separator]:m-0! [&_img.ProseMirror-separator]:border-0!",
  "[&_.ProseMirror-gapcursor]:hidden [&_.ProseMirror-gapcursor]:absolute [&_.ProseMirror-gapcursor]:pointer-events-none [&.ProseMirror-focused_.ProseMirror-gapcursor]:block",
  "[&_.ProseMirror-gapcursor]:after:content-[''] [&_.ProseMirror-gapcursor]:after:block [&_.ProseMirror-gapcursor]:after:w-5 [&_.ProseMirror-gapcursor]:after:border-t [&_.ProseMirror-gapcursor]:after:border-solid [&_.ProseMirror-gapcursor]:after:border-current",
);

export function WysiwygEditor({
  label,
  description,
  error,
  required,
  disabled,
  readOnly,
  id,
  className,
  ...props
}: WysiwygEditorProps) {
  const focus = useRef<() => void>(undefined);
  return (
    <Field
      // A label element cannot focus editable content by itself.
      label={<span onClick={() => focus.current?.()}>{label}</span>}
      description={description}
      error={error}
      required={required}
      disabled={disabled}
      id={id}
      className={cn("lafke-wysiwyg min-w-0", className)}
    >
      {(field) => (
        <Surface
          {...props}
          field={field}
          focusRef={focus}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
        />
      )}
    </Field>
  );
}

function Surface({
  field,
  focusRef,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  name,
  toolbar = defaultToolbar,
  required,
  disabled,
  readOnly,
}: Omit<WysiwygEditorProps, "label" | "description" | "error" | "id" | "className"> & {
  field: FieldRenderProps;
  focusRef: { current: (() => void) | undefined };
}) {
  const editable = !disabled && !readOnly;
  const [linkOpen, setLinkOpen] = useState(false);
  // The extensions are built once, so they read the current placeholder from here.
  const placeholderRef = useRef(placeholder);
  placeholderRef.current = placeholder;
  const changeRef = useRef(onValueChange);
  changeRef.current = onValueChange;
  // The HTML the document was last set to or reported, to tell an outside change from an echo.
  const known = useRef(value);

  const [extensions] = useState(() => [
    StarterKit.configure({ heading: { levels: [1, 2, 3] }, link: false }),
    safeLink(),
    Placeholder.configure({ placeholder: () => placeholderRef.current ?? "" }),
  ]);

  const editor = useEditor({
    extensions,
    content: value ?? defaultValue ?? "",
    editable,
    // Server rendering has no document to mount into.
    immediatelyRender: false,
    // Styled with classes instead, so nothing global is added to the page.
    injectCSS: false,
    editorProps: {
      attributes: {
        id: field.id,
        class: cn(
          contentClasses,
          disabled && [
            "[&>:not(pre)]:text-lafke-disabled! [&>:not(pre)_*]:text-lafke-disabled!",
            // A code block has its own dark panel, so it fades instead.
            "text-lafke-disabled! [&>pre]:opacity-60",
          ],
        ),
        role: "textbox",
        "aria-multiline": "true",
        "aria-labelledby": field.labelId,
        ...(field.describedBy && { "aria-describedby": field.describedBy }),
        ...(field.invalid && { "aria-invalid": "true" }),
        ...(required && { "aria-required": "true" }),
        ...(readOnly && { "aria-readonly": "true", tabindex: "0" }),
        ...(disabled && { "aria-disabled": "true" }),
        ...(placeholder && { "aria-placeholder": placeholder }),
      },
    },
    onUpdate: ({ editor }) => {
      const html = toHtml(editor);
      known.current = html;
      changeRef.current?.(html);
    },
  });

  const state = useEditorState({
    editor,
    selector: ({ editor }) =>
      editor && {
        html: name ? toHtml(editor) : "",
        empty: editor.isEmpty,
        undo: editor.can().undo(),
        redo: editor.can().redo(),
        active: Object.fromEntries(
          Object.entries(tools).map(([key, tool]: [string, Tool]) => [
            key,
            tool.active ? editor.isActive(...tool.active) : false,
          ]),
        ),
      },
  });

  useEffect(() => {
    if (!editor) return;
    focusRef.current = () => {
      if (!disabled) editor.view.dom.focus();
    };
    if (editor.isEditable !== editable) editor.setEditable(editable, false);
  }, [editor, editable, disabled, focusRef]);

  useEffect(() => {
    if (!editor || value === undefined || value === known.current) return;
    known.current = value;
    editor.commands.setContent(value, { emitUpdate: false });
  }, [editor, value]);

  const frame = useRef<HTMLDivElement>(null);
  useFormReset(frame, () => {
    if (!editor || value !== undefined) return;
    editor.commands.setContent(defaultValue ?? "", { emitUpdate: false });
    known.current = toHtml(editor);
    setLinkOpen(false);
  });

  const openLink = (event: KeyboardEvent) => {
    if (
      editable &&
      // Only the platform's own modifier: Ctrl+K deletes to the end of the line on a Mac.
      matchesHotkey(event.nativeEvent, parseHotkey(tools.link.hotkey)) &&
      toolbar.some((group) => group.includes("link"))
    ) {
      event.preventDefault();
      setLinkOpen(true);
    }
  };

  const button = (key: WysiwygEditorTool) => {
    const tool: Tool = tools[key];
    const Icon = tool.icon;
    const unavailable =
      !editor || !editable || (key === "undo" && !state?.undo) || (key === "redo" && !state?.redo);
    const shared = {
      className: buttonClasses,
      disabled: unavailable,
      "aria-label": tool.label,
      // The link button opens a dialog, so it is not announced as a toggle.
      "aria-pressed": tool.active && key !== "link" ? Boolean(state?.active[key]) : undefined,
      "data-active": state?.active[key] ? "" : undefined,
      // The platform is only known once mounted, so the server does not render a guess.
      "aria-keyshortcuts": editor && tool.hotkey ? ariaShortcut(tool.hotkey) : undefined,
      // Keep the text selection while the pointer is on the toolbar.
      onMouseDown: (event: { preventDefault: () => void }) => event.preventDefault(),
    };
    const hint = tool.hotkey ? `${tool.label} (${formatHotkey(tool.hotkey)})` : tool.label;
    if (key === "link")
      return (
        <LinkButton
          key={key}
          editor={editor}
          open={linkOpen}
          onOpenChange={setLinkOpen}
          button={shared}
          hint={hint}
        >
          <Icon aria-hidden="true" />
        </LinkButton>
      );
    return (
      <Tooltip key={key} content={hint}>
        <BaseToolbar.Button
          {...shared}
          onClick={(event) => {
            if (!editor || !tool.run) return;
            // A keyboard user stays on the toolbar to apply more than one format.
            const chain = event.detail ? editor.chain().focus() : editor.chain();
            tool.run(chain).run();
          }}
        >
          <Icon aria-hidden="true" />
        </BaseToolbar.Button>
      </Tooltip>
    );
  };

  return (
    <div
      ref={frame}
      className={cn(
        "lafke-wysiwyg__frame relative box-border min-w-0 border border-solid border-lafke-line-strong contrast-more:border-lafke-control-line rounded-md bg-lafke-surface text-lafke-default",
        "has-[[role=textbox]:focus]:outline-2 has-[[role=textbox]:focus]:outline-solid has-[[role=textbox]:focus]:outline-lafke-focus has-[[role=textbox]:focus]:outline-offset-1",
        "group-data-invalid/field:border-lafke-danger group-data-invalid/field:has-[[role=textbox]:focus]:outline-lafke-danger",
        "group-data-disabled/field:border-lafke-line group-data-disabled/field:bg-lafke-surface-disabled group-data-disabled/field:cursor-not-allowed",
      )}
      onKeyDown={openLink}
    >
      {toolbar.length ? (
        <BaseToolbar.Root
          className="lafke-wysiwyg__toolbar flex flex-wrap items-center gap-0.5 box-border p-1 border-0 border-b border-solid border-lafke-line"
          aria-label="Formatting"
          aria-controls={field.id}
        >
          {toolbar.map((group, index) => (
            <BaseToolbar.Group key={index} className="lafke-wysiwyg__group flex gap-0.5">
              {group.map(button)}
              {/* After its group, so a wrapped row does not start with a line. */}
              {index < toolbar.length - 1 ? (
                <BaseToolbar.Separator
                  orientation="vertical"
                  className="lafke-wysiwyg__separator self-center w-px h-4 mx-1 bg-lafke-line"
                />
              ) : null}
            </BaseToolbar.Group>
          ))}
        </BaseToolbar.Root>
      ) : null}
      {/* Holds the height until the editor mounts, so the page does not move. */}
      <EditorContent
        editor={editor}
        className="lafke-wysiwyg__scroller min-h-40 max-h-128 overflow-y-auto"
      />
      {name ? (
        <input
          type="hidden"
          name={name}
          // The editor state lags behind the mount until the first change.
          value={state?.html ?? (editor ? toHtml(editor) : "")}
          disabled={disabled}
        />
      ) : null}
      {required && (
        <RequiredGuard
          empty={state?.empty ?? editor?.isEmpty ?? !(value ?? defaultValue)}
          // As with a native input, a read-only one is not checked.
          disabled={disabled || readOnly}
          onFocus={() => editor?.view.dom.focus()}
        />
      )}
    </div>
  );
}

function LinkButton({
  editor,
  open,
  onOpenChange,
  button,
  hint,
  children,
}: {
  editor: Editor | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  button: BaseToolbar.Button.Props;
  hint: string;
  children: ReactNode;
}) {
  return (
    <BasePopover.Root open={open} onOpenChange={onOpenChange}>
      <Tooltip content={hint}>
        <BasePopover.Trigger disabled={button.disabled} render={<BaseToolbar.Button {...button} />}>
          {children}
        </BasePopover.Trigger>
      </Tooltip>
      <BasePopover.Portal>
        <BasePopover.Positioner side="bottom" sideOffset={8} className={popupPositionerClasses}>
          <BasePopover.Popup
            className={popoverClasses}
            aria-label="Link"
            // Focus goes back to the text, with its selection, rather than to the toolbar.
            finalFocus={() => editor?.view.dom ?? true}
          >
            {editor ? <LinkForm editor={editor} close={() => onOpenChange(false)} /> : null}
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}

function LinkForm({ editor, close }: { editor: Editor; close: () => void }) {
  const current = String(editor.getAttributes("link").href ?? "");
  const [address, setAddress] = useState(current);
  const [error, setError] = useState<string>();

  const apply = () => {
    const href = toHref(address);
    if (!href) {
      setError("Enter a web or email address.");
      return;
    }
    const chain = editor.chain().focus().extendMarkRange("link");
    // With nothing selected there is no text to carry the link, so the address becomes it.
    if (editor.state.selection.empty && !editor.isActive("link"))
      chain
        .insertContent({
          type: "text",
          text: address.trim(),
          marks: [{ type: "link", attrs: { href } }],
        })
        .run();
    else chain.setLink({ href }).run();
    close();
  };

  return (
    // Not a form element: a submit event would bubble through the portal into the page's form.
    <div className="lafke-wysiwyg__link flex flex-col gap-3">
      <TextField
        label="Link address"
        type="url"
        inputMode="url"
        autoComplete="off"
        placeholder="https://example.com"
        value={address}
        error={error}
        onChange={(event) => {
          setAddress(event.target.value);
          setError(undefined);
        }}
        onKeyDown={(event) => {
          // Enter also confirms an input method composition, which must not apply the link.
          if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
          event.preventDefault();
          apply();
        }}
      />
      <div className="lafke-wysiwyg__link-actions flex justify-end gap-2">
        {current ? (
          <Button
            tone="ghost"
            size="small"
            onClick={() => {
              editor.chain().focus().extendMarkRange("link").unsetLink().run();
              close();
            }}
          >
            Remove link
          </Button>
        ) : null}
        <Button size="small" onClick={apply}>
          Apply
        </Button>
      </div>
    </div>
  );
}
