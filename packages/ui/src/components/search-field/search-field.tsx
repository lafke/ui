import { focusInput } from "../../utils/focus-input";
import {
  controlClasses,
  controlIconClasses,
  controlInputClasses,
  controlInputFillClasses,
} from "../../utils/slots";
import { Search } from "lucide-react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { formatHotkey } from "../../utils/hotkey";
import { CommandPalette, type CommandPaletteProps } from "../command-palette";
import { KeyboardKey } from "../keyboard-key";

export interface SearchFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "size"
> {
  /** The accessible name. A search box usually has no visible label. */
  "aria-label": string;
  /**
   * Keyboard shortcut shown at the end, such as "/". With `palette`, it defaults to the palette
   * hotkey as it reads on this device ("⌘ K" or "Ctrl K").
   */
  shortcut?: ReactNode;
  /**
   * Turns the field into the opener of a command palette: it looks the same, but clicking it (or
   * pressing Enter or Space on it) opens the palette, and typing happens inside the palette. Takes
   * the props of CommandPalette, including `commands` and `hotkey`.
   */
  palette?: Omit<CommandPaletteProps, "trigger">;
}

export function SearchField({ shortcut, palette, className, ...props }: SearchFieldProps) {
  const hint = shortcut ?? (palette?.hotkey ? formatHotkey(palette.hotkey) : undefined);
  const key = hint ? <KeyboardKey bordered={false}>{hint}</KeyboardKey> : null;

  if (palette) {
    const { placeholder, "aria-label": label, disabled } = props;
    return (
      <CommandPalette
        {...palette}
        trigger={
          <button
            type="button"
            className={cn(
              controlClasses,
              "lafke-search gap-3",
              "lafke-search--trigger cursor-pointer disabled:cursor-not-allowed group/search",
              className,
            )}
            aria-label={label}
            disabled={disabled}
          >
            <Search size={18} className={controlIconClasses} aria-hidden="true" />
            <span className="lafke-search__placeholder flex-1 min-w-0 overflow-hidden text-lafke-muted text-left text-ellipsis whitespace-nowrap group-disabled/search:text-lafke-disabled">
              {placeholder}
            </span>
            {key}
          </button>
        }
      />
    );
  }

  return (
    <div
      className={cn(controlClasses, "lafke-search gap-3", className)}
      role="search"
      onClick={focusInput}
    >
      <Search size={18} className={controlIconClasses} aria-hidden="true" />
      <input
        type="search"
        // This box has a wider gap than the other controls.
        className={cn(
          controlInputClasses,
          controlInputFillClasses,
          "not-first:-ms-3 not-first:ps-3 not-last:-me-3 not-last:pe-3",
        )}
        {...props}
      />
      {key}
    </div>
  );
}
