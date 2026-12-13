import { cn } from "../../utils/cn";
import { dialogBackdropClasses, dialogClasses } from "../../utils/slots";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { CornerDownLeft, FileCode } from "lucide-react";
import {
  isValidElement,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { hasCommandModifier, matchesHotkey, parseHotkey } from "../../utils/hotkey";
import { KeyboardKey } from "../keyboard-key";

export interface Command {
  id: string;
  label: string;
  /**
   * A description adds an icon and a second line under the command label.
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
  const list = useRef<HTMLUListElement>(null);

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

  function moveTo(index: number) {
    setActive(index);
    document.getElementById(`${listId}-${index}`)?.scrollIntoView?.({ block: "nearest" });
  }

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
        <BaseDialog.Backdrop className={dialogBackdropClasses} />
        <BaseDialog.Popup
          className={cn(
            dialogClasses,
            "lafke-command translate-y-0 top-1/5 p-0 w-[min(480px,calc(100vw_-_32px))] data-[detailed]:w-[min(640px,_calc(100vw_-_32px))]",
          )}
          aria-label="Command palette"
          data-detailed={detailed ? "" : undefined}
        >
          <div className="lafke-command__search flex items-center gap-3 m-2 py-0 px-3 border border-solid border-lafke-line rounded-md focus-within:border-lafke-primary">
            <input
              className="lafke-command__input box-content placeholder:text-lafke-muted py-px px-0.5 flex-1 h-10 border-0 outline-none bg-transparent text-lafke-default font-lafke-sans font-normal text-sm"
              role="combobox"
              aria-expanded={results.length > 0}
              aria-controls={results.length ? listId : undefined}
              aria-activedescendant={results[current] ? `${listId}-${current}` : undefined}
              aria-label={placeholder}
              placeholder={placeholder}
              value={query}
              autoFocus
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
                if (list.current) list.current.scrollTop = 0;
              }}
              onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
                // These keys belong to the input method while it is composing.
                if (event.nativeEvent.isComposing || event.keyCode === 229) return;
                if (event.key === "ArrowDown") moveTo(Math.min(results.length - 1, current + 1));
                else if (event.key === "ArrowUp") moveTo(Math.max(0, current - 1));
                else if (event.key === "Enter") choose(results[current]);
                else return;
                event.preventDefault();
              }}
            />
            <KeyboardKey bordered={false}>Esc</KeyboardKey>
          </div>
          <span className="lafke-command__status sr-only" role="status">
            {query ? `${results.length} ${results.length === 1 ? "result" : "results"}` : ""}
          </span>
          {results.length === 0 ? (
            <div className="lafke-command__empty py-10 px-4 border-0 border-t border-solid border-t-lafke-line text-lafke-muted text-sm text-center [&_p]:m-0">
              <p className="lafke-command__empty-title mb-2 text-lafke-default text-sm font-medium">
                No commands found
              </p>
              <p>Try a different search term.</p>
            </div>
          ) : (
            <div className="lafke-command__group">
              <p className="lafke-command__heading m-0 pt-3 pb-1 px-5 text-lafke-muted text-xs tracking-wider uppercase">
                {heading}
              </p>
              <ul
                ref={list}
                role="listbox"
                id={listId}
                className="lafke-command__list m-0 pt-1 pb-2 px-2 list-none max-h-[min(24rem,calc(80vh-10rem))] overflow-y-auto"
              >
                {results.map((command, index) => (
                  <li
                    key={command.id}
                    id={`${listId}-${index}`}
                    role="option"
                    aria-selected={index === current}
                    className="lafke-command__item flex items-center justify-between h-9 py-0 px-2 rounded-sm text-lafke-default text-sm cursor-pointer data-[detailed]:items-start data-[detailed]:gap-3 data-[detailed]:h-auto data-[detailed]:p-3.5 group/command aria-selected:bg-lafke-surface-selected aria-selected:text-lafke-primary [&_svg]:text-lafke-default"
                    data-detailed={command.description ? "" : undefined}
                    onPointerMove={() => setActive(index)}
                    onClick={() => choose(command)}
                  >
                    {command.description ? (
                      <>
                        <span
                          className="lafke-command__icon inline-flex flex-none items-center justify-center size-6 text-lafke-default"
                          aria-hidden="true"
                        >
                          {command.icon ?? <FileCode size={16} />}
                        </span>
                        <span className="lafke-command__text flex flex-1 flex-col gap-1 min-w-0">
                          <span className="lafke-command__label text-lafke-default text-sm font-medium group-aria-selected/command:text-lafke-primary">
                            {command.label}
                          </span>
                          <span className="lafke-command__description text-lafke-muted text-xs">
                            {command.description}
                          </span>
                        </span>
                        <CornerDownLeft
                          size={16}
                          className="lafke-command__enter flex-none mt-1 invisible group-aria-selected/command:visible"
                          aria-hidden="true"
                        />
                      </>
                    ) : (
                      <>
                        {command.label}
                        <CornerDownLeft
                          className="lafke-command__enter invisible group-aria-selected/command:visible"
                          size={14}
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div
            className="lafke-command__footer flex gap-4 py-2.5 px-5 border-0 border-t border-solid border-t-lafke-line text-lafke-muted text-xs"
            aria-hidden="true"
          >
            <span>↑ ↓ Navigate</span>
            <span>{detailed ? "↵ Open" : "↵ Select"}</span>
            <span>Esc Close</span>
          </div>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
