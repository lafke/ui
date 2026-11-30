import { Toast as BaseToast } from "@base-ui/react/toast";
import { CircleAlert, CircleCheck, Info, X } from "lucide-react";
import type { ReactNode } from "react";
import "./toast.css";

export type ToastTone = "info" | "success" | "warning" | "error";

const icons = {
  info: Info,
  success: CircleCheck,
  warning: CircleAlert,
  error: CircleAlert,
} satisfies Record<ToastTone, typeof Info>;

function ToastList() {
  const { toasts } = BaseToast.useToastManager();
  return (
    <>
      {toasts.map((toast) => {
        const tone = (toast.type as ToastTone | undefined) ?? "info";
        const Icon = icons[tone] ?? Info;
        return (
          <BaseToast.Root key={toast.id} toast={toast} className="lafke-toast" data-tone={tone}>
            <BaseToast.Content className="lafke-toast__content">
              <Icon className="lafke-toast__icon" size={20} aria-hidden="true" />
              <div className="lafke-toast__body">
                <BaseToast.Title className="lafke-toast__title" />
                <BaseToast.Description className="lafke-toast__description" />
              </div>
              {toast.actionProps ? <BaseToast.Action className="lafke-toast__action" /> : null}
              <BaseToast.Close className="lafke-toast__close" aria-label="Dismiss">
                <X size={14} aria-hidden="true" />
              </BaseToast.Close>
            </BaseToast.Content>
          </BaseToast.Root>
        );
      })}
    </>
  );
}

/** Wrap the app once. Call `useToast().add(...)` anywhere below it. */
export function ToastProvider({
  children,
  timeout = 5000,
}: {
  children: ReactNode;
  timeout?: number;
}) {
  return (
    <BaseToast.Provider timeout={timeout}>
      {children}
      <BaseToast.Portal>
        <BaseToast.Viewport className="lafke-toast-viewport">
          <ToastList />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

/**
 * `add({ title, description, type: "success", actionProps: { children: "Undo", onClick } })`.
 * `type` is one of info, success, warning and error.
 */
export const useToast = BaseToast.useToastManager;
