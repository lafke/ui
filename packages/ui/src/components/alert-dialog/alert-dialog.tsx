import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import { TriangleAlert } from "lucide-react";
import type { ReactElement, ReactNode } from "react";
import { Button } from "../button";
import "../dialog/dialog.css";
import "./alert-dialog.css";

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
        <BaseAlertDialog.Backdrop className="lafke-dialog__backdrop" />
        <BaseAlertDialog.Popup className="lafke-dialog lafke-alert-dialog" data-tone={tone}>
          <span className="lafke-alert-dialog__icon" aria-hidden="true">
            <TriangleAlert size={18} />
          </span>
          <BaseAlertDialog.Title className="lafke-dialog__title lafke-alert-dialog__title">
            {title}
          </BaseAlertDialog.Title>
          {description ? (
            <BaseAlertDialog.Description className="lafke-dialog__description">
              {description}
            </BaseAlertDialog.Description>
          ) : null}
          <div className="lafke-dialog__actions">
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
