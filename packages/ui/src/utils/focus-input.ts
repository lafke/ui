import type { MouseEvent } from "react";

const controls = "input,textarea,select,button,a[href],label,[tabindex]";

/** The whole box is the field: a click on its padding or a decoration goes to the input. */
export function focusInput({ currentTarget: box, target }: MouseEvent<HTMLElement>) {
  // A menu opened from the box is outside it, though its events still arrive.
  if (!box.contains(target as Node)) return;
  const control = (target as Element).closest(controls);
  // Leave other controls, and someone selecting the text of a prefix, alone.
  if ((control && box.contains(control)) || window.getSelection()?.toString()) return;
  box.querySelector<HTMLInputElement>(":scope > input")?.focus();
}
