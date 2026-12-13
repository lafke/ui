import {
  dialogBackdropClasses,
  dialogClasses,
  dialogTitleClasses,
  dialogDescriptionClasses,
  dialogActionsClasses,
} from "../../utils/slots";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";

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
        <BaseDialog.Backdrop className={dialogBackdropClasses} />
        <BaseDialog.Popup className={dialogClasses}>
          <BaseDialog.Title className={dialogTitleClasses}>{title}</BaseDialog.Title>
          <BaseDialog.Close
            className="lafke-dialog__close absolute top-6.5 right-6 inline-flex items-center justify-center size-6 p-0 border-0 rounded-sm bg-transparent text-lafke-brand-900 cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus focus-visible:outline-offset-1"
            aria-label="Close"
          >
            <X size={14} aria-hidden="true" />
          </BaseDialog.Close>
          {description ? (
            <BaseDialog.Description className={dialogDescriptionClasses}>
              {description}
            </BaseDialog.Description>
          ) : null}
          {children}
          {actions ? <div className={dialogActionsClasses}>{actions}</div> : null}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

/** Closes the surrounding Dialog. Use `render={<Button />}` to style it as a Button. */
export const DialogClose = BaseDialog.Close;
