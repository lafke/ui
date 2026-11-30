import { Search } from "lucide-react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { formatHotkey } from "../../utils/hotkey";
import { CommandPalette, type CommandPaletteProps } from "../command-palette";
import { KeyboardKey } from "../keyboard-key";
import "../field/field.css";
import "./search-field.css";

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
            className={cx("lafke-control lafke-search lafke-search--trigger", className)}
            aria-label={label}
            disabled={disabled}
          >
            <Search size={18} className="lafke-control__icon" aria-hidden="true" />
            <span className="lafke-search__placeholder">{placeholder}</span>
            {key}
          </button>
        }
      />
    );
  }

  return (
    <div className={cx("lafke-control lafke-search", className)} role="search">
      <Search size={18} className="lafke-control__icon" aria-hidden="true" />
      <input type="search" className="lafke-control__input" {...props} />
      {key}
    </div>
  );
}
