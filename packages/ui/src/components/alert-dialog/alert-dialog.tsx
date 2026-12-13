import { cn } from "../../utils/cn";
import {
  dialogBackdropClasses,
  dialogClasses,
  dialogTitleClasses,
  dialogDescriptionClasses,
  dialogActionsClasses,
} from "../../utils/slots";
import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import { TriangleAlert } from "lucide-react";
import type { ReactElement, ReactNode } from "react";
import { Button } from "../button";

export interface AlertDialogProps {
  tone?: "warning" | "danger";
  title: ReactNode;
  description?: ReactNode;
  /** Element that opens the dialog. Omit it to control `open` yourself. */
  trigger?: ReactElement;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function AlertDialog({
  tone = "warning",
  title,
  description,
  trigger,
  confirmLabel,
  cancelLabel = "Cancel",
  onConfirm,
  ...state
}: AlertDialogProps) {
  return (
    <BaseAlertDialog.Root {...state}>
      {trigger ? <BaseAlertDialog.Trigger render={trigger} /> : null}
      <BaseAlertDialog.Portal>
        <BaseAlertDialog.Backdrop className={dialogBackdropClasses} />
        <BaseAlertDialog.Popup className={cn(dialogClasses, "lafke-alert-dialog")} data-tone={tone}>
          <BaseAlertDialog.Title
            className={cn(
              dialogTitleClasses,
              "lafke-alert-dialog__title flex items-center gap-2 mr-0",
            )}
          >
            <span
              className={cn(
                "lafke-alert-dialog__icon inline-flex items-center justify-center flex-none",
                tone === "danger" ? "text-lafke-danger" : "text-lafke-warning",
              )}
              aria-hidden="true"
            >
              <TriangleAlert size={18} />
            </span>
            {title}
          </BaseAlertDialog.Title>
          {description ? (
            <BaseAlertDialog.Description className={dialogDescriptionClasses}>
              {description}
            </BaseAlertDialog.Description>
          ) : null}
          <div className={dialogActionsClasses}>
            <BaseAlertDialog.Close render={<Button tone="secondary" />}>
              {cancelLabel}
            </BaseAlertDialog.Close>
            <BaseAlertDialog.Close
              render={<Button tone={tone === "danger" ? "danger" : "primary"} />}
              onClick={onConfirm}
            >
              {confirmLabel}
            </BaseAlertDialog.Close>
          </div>
        </BaseAlertDialog.Popup>
      </BaseAlertDialog.Portal>
    </BaseAlertDialog.Root>
  );
}
