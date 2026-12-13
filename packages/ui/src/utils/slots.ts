export const comboboxTriggerClasses =
  "lafke-combobox__trigger inline-flex flex-none items-center justify-center size-7 p-0 border-0 rounded-sm bg-transparent text-lafke-default cursor-pointer";

// Keep positioning independent of the enter and exit scale.
const surfaceMotion =
  "transition-[scale,opacity] duration-150 ease-out data-instant:duration-0 motion-reduce:transition-none " +
  "data-starting-style:opacity-0 data-ending-style:opacity-0 " +
  "motion-safe:data-starting-style:scale-95 motion-safe:data-ending-style:scale-95";

export const popupMotion = "origin-(--transform-origin) " + surfaceMotion;

// Only the anchored previews travel toward their trigger.
export const previewMotion =
  "transition-[scale,translate,opacity] motion-reduce:transition-opacity motion-reduce:duration-100 motion-reduce:data-instant:duration-0 motion-reduce:ease-in-out " +
  "data-[side=top]:[--slide:0_var(--offset)] data-[side=bottom]:[--slide:0_calc(-1*var(--offset))] " +
  "data-[side=left]:[--slide:var(--offset)_0] data-[side=right]:[--slide:calc(-1*var(--offset))_0] " +
  "motion-safe:data-starting-style:[translate:var(--slide)] motion-safe:data-ending-style:[translate:var(--slide)]";

export const dialogBackdropClasses =
  "lafke-dialog__backdrop fixed inset-0 bg-lafke-backdrop transition-opacity duration-150 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none";
export const dialogClasses =
  "lafke-dialog fixed -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 box-border w-[min(420px,_calc(100vw_-_32px))] p-6 border border-solid border-lafke-line rounded-md bg-lafke-surface text-lafke-default font-lafke-sans " +
  surfaceMotion;
export const dialogTitleClasses =
  "lafke-dialog__title m-0 mr-8 text-lg font-semibold tracking-tight";
export const dialogDescriptionClasses =
  "lafke-dialog__description m-0 mt-2 text-sm text-lafke-muted";
export const dialogActionsClasses = "lafke-dialog__actions flex justify-end gap-2 mt-6";
export const controlClasses =
  "lafke-control flex items-center gap-2 box-border w-full min-h-(--lafke-control-md) py-0 px-3 border border-solid border-lafke-line-strong contrast-more:border-lafke-control-line rounded-md bg-lafke-surface text-lafke-default font-lafke-sans font-normal text-sm text-left " +
  "appearance-none shadow-none [-webkit-tap-highlight-color:transparent] " +
  "focus-within:outline-2 focus-within:outline-solid focus-within:outline-lafke-focus focus-within:outline-offset-1 " +
  "data-popup-open:outline-2 data-popup-open:outline-solid data-popup-open:outline-lafke-focus data-popup-open:outline-offset-1 " +
  "group-data-invalid/field:border-lafke-danger group-data-invalid/field:focus-within:outline-lafke-danger group-data-invalid/field:data-popup-open:outline-lafke-danger " +
  "group-data-disabled/field:bg-lafke-surface-disabled group-data-disabled/field:border-lafke-line group-data-disabled/field:text-lafke-disabled group-data-disabled/field:cursor-not-allowed " +
  "data-disabled:bg-lafke-surface-disabled data-disabled:border-lafke-line data-disabled:text-lafke-disabled data-disabled:cursor-not-allowed";
export const controlInputClasses =
  "lafke-control__input flex-1 min-w-0 h-[calc(var(--lafke-control-md)-2px)] p-0 border-0 outline-none bg-transparent text-inherit " +
  "[font:inherit] appearance-none shadow-none placeholder:text-lafke-muted disabled:cursor-not-allowed " +
  "[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none " +
  "[&[type=time]::-webkit-calendar-picker-indicator]:hidden";
// The input covers the box up to its border and neighbours, so the fill that autofill or a
// password manager paints on it has no white strips around it.
export const controlInputFillClasses =
  "first:-ms-3 first:ps-3 first:rounded-s-[calc(var(--lafke-radius-md)-1px)] " +
  "last:-me-3 last:pe-3 last:rounded-e-[calc(var(--lafke-radius-md)-1px)] " +
  "not-first:-ms-2 not-first:ps-2 not-last:-me-2 not-last:pe-2";
export const controlIconClasses =
  "lafke-control__icon flex-none text-lafke-default [&:not(svg)]:inline-flex items-center justify-center group-data-disabled/field:text-lafke-disabled";
export const popoverClasses =
  "lafke-popover box-border w-[320px] max-w-[calc(100vw_-_32px)] p-4 border border-solid border-lafke-line rounded-md bg-lafke-surface shadow-(--lafke-shadow-lg) text-lafke-default font-lafke-sans outline-none " +
  popupMotion;
export const popupPositionerClasses = "lafke-popup-positioner z-40";
export const comboboxEmptyClasses =
  "lafke-combobox__empty p-3 text-lafke-muted font-lafke-sans font-normal text-sm empty:hidden [&:not(:empty)+*]:hidden";
export const selectPopupClasses =
  "lafke-select__popup box-border min-w-[var(--anchor-width)] p-1 border border-solid border-lafke-line rounded-md bg-lafke-surface shadow-(--lafke-shadow-lg) font-lafke-sans";
export const selectItemClasses =
  "lafke-select__item flex items-center gap-2 py-1.5 pointer-coarse:py-3 pr-3 pl-2 rounded-md text-lafke-default text-sm cursor-pointer outline-none data-selected:text-lafke-primary data-[highlighted]:bg-lafke-surface-hover group/option";
export const selectCheckClasses =
  "lafke-select__check inline-flex w-3.5 text-lafke-primary invisible group-data-selected/option:visible";
// An inset marker keeps columns aligned and makes selection visible without the tint.
export const selectedRowMarker =
  "relative before:absolute before:inset-y-1 before:start-0 before:w-0.5 before:bg-lafke-primary before:content-[''] before:pointer-events-none";
export const skeletonClasses = "lafke-skeleton h-3 rounded-sm bg-lafke-surface-muted";
export const feedbackTones = {
  info: "bg-lafke-info-subtle text-lafke-info",
  success: "bg-lafke-success-subtle text-lafke-success",
  warning: "bg-lafke-warning-subtle text-lafke-warning",
  error: "bg-lafke-danger-subtle text-lafke-danger",
} as const;

export const buttonBase =
  "inline-flex items-center justify-center box-border border border-solid border-transparent rounded-md cursor-pointer gap-2 [&_svg]:shrink-0 duration-150 ease-in-out focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1 disabled:bg-lafke-surface-disabled disabled:border-transparent disabled:text-lafke-disabled disabled:cursor-not-allowed";
// The box of Checkbox, also drawn for the options of TransferList.
export const checkboxClasses =
  "inline-flex flex-none items-center justify-center box-border size-4 m-0 p-0 border border-solid border-lafke-line-strong contrast-more:border-lafke-control-line rounded-sm bg-lafke-surface text-lafke-on-primary " +
  "[cursor:inherit] data-unchecked:not-data-disabled:hover:bg-lafke-surface-hover focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1 " +
  "data-[disabled]:bg-lafke-surface-disabled data-[disabled]:border-lafke-line data-checked:border-lafke-primary data-checked:bg-lafke-primary " +
  "data-indeterminate:border-lafke-primary data-indeterminate:bg-lafke-primary group-data-invalid/check:border-lafke-danger group-data-invalid/check:focus-visible:outline-lafke-danger " +
  "data-disabled:data-checked:bg-lafke-disabled data-disabled:data-checked:border-lafke-disabled data-disabled:data-indeterminate:bg-lafke-disabled data-disabled:data-indeterminate:border-lafke-disabled";
