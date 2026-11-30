import { useEffect, useRef, useState } from "react";

/**
 * Copies text to the clipboard and reports `copied` for a short while, so a button can confirm it.
 * Pass a function when the text is only known at the moment of the click.
 */
export function useCopy(text: string | (() => string), resetAfter = 2000) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(typeof text === "function" ? text() : text);
    } catch {
      // Clipboard access can be denied; the text stays selectable.
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), resetAfter);
  }

  return { copied, copy };
}
