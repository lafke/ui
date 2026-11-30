import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import "./dialog.css";

export interface DialogProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the dialog. Omit it to control `open` yourself. */
  trigger?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Footer content, usually a Cancel and a confirm Button. */
  actions?: ReactNode;
  children?: ReactNode;
}

export function Dialog({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  title,
  description,
  actions,
  children,
}: DialogProps) {
  return (
    <BaseDialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger ? (
        <BaseDialog.Trigger render={<span style={{ display: "contents" }} />}>
          {trigger}
        </BaseDialog.Trigger>
      ) : null}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="lafke-dialog__backdrop" />
        <BaseDialog.Popup className="lafke-dialog">
          <BaseDialog.Title className="lafke-dialog__title">{title}</BaseDialog.Title>
          <BaseDialog.Close className="lafke-dialog__close" aria-label="Close">
            <X size={14} aria-hidden="true" />
          </BaseDialog.Close>
          {description ? (
            <BaseDialog.Description className="lafke-dialog__description">
              {description}
            </BaseDialog.Description>
          ) : null}
          {children}
          {actions ? <div className="lafke-dialog__actions">{actions}</div> : null}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

/** Closes the surrounding Dialog. Use `render={<Button />}` to style it as a Button. */
export const DialogClose = BaseDialog.Close;
