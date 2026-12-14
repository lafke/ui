import { useEffect, useRef, useState, type RefObject } from "react";

type ResetListener = (event: Event) => void;

// One listener on the document for every control, however many a page holds.
const resetListeners = new Set<ResetListener>();
const dispatchReset = (event: Event) => resetListeners.forEach((listener) => listener(event));

function onDocumentReset(listener: ResetListener) {
  if (resetListeners.size === 0) document.addEventListener("reset", dispatchReset);
  resetListeners.add(listener);
  return () => {
    resetListeners.delete(listener);
    if (resetListeners.size === 0) document.removeEventListener("reset", dispatchReset);
  };
}

/**
 * Runs after a reset of the form around the element. A reset only restores native inputs, so a
 * control that holds its own value follows it through this.
 */
export function useFormReset(ref: RefObject<Element | null>, onReset: () => void) {
  const latest = useRef(onReset);
  latest.current = onReset;
  useEffect(() => {
    let timer: number | undefined;
    function reset(event: Event) {
      const node = ref.current;
      if (!node) return;
      const form = (node as HTMLInputElement).form ?? node.closest("form");
      if (event.target !== form) return;
      // Native values are only restored after the event, and not at all if it is cancelled.
      timer = window.setTimeout(() => {
        if (!event.defaultPrevented) latest.current();
      });
    }
    const stop = onDocumentReset(reset);
    return () => {
      window.clearTimeout(timer);
      stop();
    };
  }, [ref]);
}

/**
 * For Base UI controls, which do not follow a reset: a key that changes with each one, so the
 * control mounts again with its default value. Put the ref on any element inside the form.
 */
export function useResetKey<T extends Element>() {
  const ref = useRef<T>(null);
  const [key, setKey] = useState(0);
  useFormReset(ref, () => setKey((count) => count + 1));
  return [ref, key] as const;
}

/**
 * Holds back the form while a `required` control is empty. The browser only validates native
 * inputs, so this one stands in for the control. It has no name and submits nothing.
 */
export function RequiredGuard({
  empty,
  disabled,
  onFocus,
}: {
  empty: boolean;
  disabled?: boolean;
  /** Called when the browser points at the missing value. Focus the real control. */
  onFocus: () => void;
}) {
  return (
    <input
      className="lafke-required sr-only"
      tabIndex={-1}
      aria-hidden="true"
      required
      disabled={disabled}
      value={empty ? "" : "filled"}
      onChange={() => {}}
      onFocus={onFocus}
    />
  );
}
