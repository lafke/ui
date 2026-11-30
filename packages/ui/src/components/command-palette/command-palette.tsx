import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { CornerDownLeft, FileCode } from "lucide-react";
import {
  isValidElement,
  useEffect,
  useId,
  useMemo,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { hasCommandModifier, matchesHotkey, parseHotkey } from "../../utils/hotkey";
import { KeyboardKey } from "../keyboard-key";
import "../dialog/dialog.css";
import "./command-palette.css";

export interface Command {
  id: string;
  label: string;
  /**
   * A second line under the label, such as the summary of an article. A command with a
   * description is shown as a search result: a larger row with an icon, the label in blue and the
   * description below it.
   */
  description?: string;
  /** The icon of a search result. Defaults to a document icon. */
  icon?: ReactNode;
  /** Extra words that match the search. */
  keywords?: string[];
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  commands: Command[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /**
   * What opens the palette when clicked. Pass a single element, such as a Button, to make that
   * element the trigger. Omit it to control `open` yourself or to use only the hotkey.
   */
  trigger?: ReactNode;
  heading?: string;
  placeholder?: string;
  /**
   * A shortcut that opens the palette from anywhere on the page, and closes it when pressed
   * again: "mod+k" is Cmd+K on Apple devices and Ctrl+K elsewhere. See `parseHotkey` for the
   * syntax. A shortcut without Cmd, Ctrl or Alt is ignored while a text field has focus.
   */
  hotkey?: string;
}

export function CommandPalette({
  commands,
  trigger,
  heading = "Suggested",
  placeholder = "Search commands…",
  hotkey,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
}: CommandPaletteProps) {
  const [openState, setOpenState] = useState(defaultOpen);
  const open = openProp ?? openState;
  function changeOpen(next: boolean) {
    setOpenState(next);
    onOpenChange?.(next);
  }
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();

  useEffect(() => {
    if (!hotkey) return;
    const parsed = parseHotkey(hotkey);
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.isComposing || event.repeat || !matchesHotkey(event, parsed)) return;
      if (!hasCommandModifier(parsed)) {
        const target = event.target;
        if (
          target instanceof HTMLElement &&
          (target.isContentEditable || /^(input|textarea|select)$/i.test(target.tagName))
        ) {
          return;
        }
      }
      event.preventDefault();
      changeOpen(!open);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
    // changeOpen only reads props and state already listed here.
  }, [hotkey, open, onOpenChange]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return commands;
    return commands.filter((command) =>
      [command.label, command.description ?? "", ...(command.keywords ?? [])].some((text) =>
        text.toLowerCase().includes(needle),
      ),
    );
  }, [commands, query]);
  const current = Math.min(active, Math.max(0, results.length - 1));
  const detailed = commands.some((command) => command.description);

  function close() {
    setQuery("");
    setActive(0);
    changeOpen(false);
  }

  function choose(command: Command | undefined) {
    if (!command) return;
    command.onSelect?.();
    close();
  }

  return (
    <BaseDialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          setQuery("");
          setActive(0);
        }
        changeOpen(next);
      }}
    >
      {isValidElement(trigger) ? (
        // An element becomes the trigger itself, so a button or a SearchField button keeps its
        // own markup and focus behavior.
        <BaseDialog.Trigger render={trigger} />
      ) : trigger ? (
        <BaseDialog.Trigger render={<span style={{ display: "contents" }} />}>
          {trigger}
        </BaseDialog.Trigger>
      ) : null}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="lafke-dialog__backdrop" />
        <BaseDialog.Popup
          className="lafke-dialog lafke-command"
          aria-label="Command palette"
          data-detailed={detailed ? "" : undefined}
        >
          <div className="lafke-command__search">
            <input
              className="lafke-command__input"
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-activedescendant={results[current] ? `${listId}-${current}` : undefined}
              aria-label={placeholder}
              placeholder={placeholder}
              value={query}
              autoFocus
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
                if (event.key === "ArrowDown") setActive(Math.min(results.length - 1, current + 1));
                else if (event.key === "ArrowUp") setActive(Math.max(0, current - 1));
                else if (event.key === "Enter") choose(results[current]);
                else return;
                event.preventDefault();
              }}
            />
            <KeyboardKey bordered={false}>Esc</KeyboardKey>
          </div>
          {results.length === 0 ? (
            <div className="lafke-command__empty">
              <p className="lafke-command__empty-title">No commands found</p>
              <p>Try a different search term.</p>
            </div>
          ) : (
            <div className="lafke-command__group">
              <p className="lafke-command__heading">{heading}</p>
              <ul role="listbox" id={listId} className="lafke-command__list">
                {results.map((command, index) => (
                  <li
                    key={command.id}
                    id={`${listId}-${index}`}
                    role="option"
                    aria-selected={index === current}
                    className="lafke-command__item"
                    data-detailed={command.description ? "" : undefined}
                    onPointerMove={() => setActive(index)}
                    onClick={() => choose(command)}
                  >
                    {command.description ? (
                      <>
                        <span className="lafke-command__icon" aria-hidden="true">
                          {command.icon ?? <FileCode size={16} />}
                        </span>
                        <span className="lafke-command__text">
                          <span className="lafke-command__label">{command.label}</span>
                          <span className="lafke-command__description">{command.description}</span>
                        </span>
                        <CornerDownLeft
                          size={16}
                          className="lafke-command__enter"
                          aria-hidden="true"
                        />
                      </>
                    ) : (
                      <>
                        {command.label}
                        <CornerDownLeft size={14} aria-hidden="true" />
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="lafke-command__footer" aria-hidden="true">
            <span>↑ ↓ Navigate</span>
            <span>{detailed ? "↵ Open" : "↵ Select"}</span>
            <span>Esc Close</span>
          </div>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
