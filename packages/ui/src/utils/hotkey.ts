/**
 * Keyboard shortcuts written as "mod+k", "shift+/" or "ctrl+alt+p".
 *
 * `mod` is Cmd on Apple devices and Ctrl everywhere else. Other modifiers: `cmd` (or `meta`),
 * `ctrl`, `alt` (or `option`) and `shift`. The last part is the key, compared case-insensitively
 * with `KeyboardEvent.key`.
 */

export interface Hotkey {
  key: string;
  meta: boolean;
  ctrl: boolean;
  alt: boolean;
  shift: boolean;
}

export function isApplePlatform(): boolean {
  if (typeof navigator === "undefined") return false;
  const platform =
    (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ??
    navigator.platform ??
    "";
  return /mac|iphone|ipad|ipod/i.test(platform);
}

export function parseHotkey(input: string, apple = isApplePlatform()): Hotkey {
  const parts = input
    .split("+")
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean);
  // "ctrl++" would mean the plus key; a trailing empty part after splitting stands for it.
  const key = input.trim().endsWith("++") ? "+" : (parts.pop() ?? "");
  const hotkey: Hotkey = { key, meta: false, ctrl: false, alt: false, shift: false };
  for (const part of parts) {
    if (part === "mod") hotkey[apple ? "meta" : "ctrl"] = true;
    else if (part === "cmd" || part === "meta") hotkey.meta = true;
    else if (part === "ctrl" || part === "control") hotkey.ctrl = true;
    else if (part === "alt" || part === "option") hotkey.alt = true;
    else if (part === "shift") hotkey.shift = true;
  }
  return hotkey;
}

export function matchesHotkey(event: KeyboardEvent, hotkey: Hotkey): boolean {
  return (
    event.key.toLowerCase() === hotkey.key &&
    event.metaKey === hotkey.meta &&
    event.ctrlKey === hotkey.ctrl &&
    event.altKey === hotkey.alt &&
    event.shiftKey === hotkey.shift
  );
}

/** A hotkey without Cmd, Ctrl or Alt would fire while the person types, so it needs care. */
export function hasCommandModifier(hotkey: Hotkey): boolean {
  return hotkey.meta || hotkey.ctrl || hotkey.alt;
}

/** "mod+k" as it should read on this device: "⌘ K" on Apple devices, "Ctrl K" elsewhere. */
export function formatHotkey(input: string, apple = isApplePlatform()): string {
  const hotkey = parseHotkey(input, apple);
  const parts: string[] = [];
  if (hotkey.ctrl) parts.push(apple ? "⌃" : "Ctrl");
  if (hotkey.alt) parts.push(apple ? "⌥" : "Alt");
  if (hotkey.shift) parts.push(apple ? "⇧" : "Shift");
  if (hotkey.meta) parts.push(apple ? "⌘" : "Win");
  parts.push(hotkey.key.length === 1 ? hotkey.key.toUpperCase() : hotkey.key);
  return parts.join(" ");
}
