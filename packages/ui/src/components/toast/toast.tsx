import { cn } from "../../utils/cn";
import { Toast as BaseToast } from "@base-ui/react/toast";
import { CircleAlert, CircleCheck, Info, X } from "lucide-react";
import { useMemo, type ReactNode } from "react";

export type ToastTone = "info" | "success" | "warning" | "error";

const colors = {
  info: "text-lafke-info",
  success: "text-lafke-success",
  warning: "text-lafke-warning",
  error: "text-lafke-danger",
} satisfies Record<ToastTone, string>;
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
          <BaseToast.Root
            key={toast.id}
            toast={toast}
            className={cn(
              "lafke-toast box-border overflow-hidden h-[var(--toast-height,_auto)] mt-3 p-4 border border-solid border-lafke-line rounded-md bg-lafke-surface shadow-(--lafke-shadow-lg) font-lafke-sans",
              // Follows a swipe with translate alone: the inline transform would move it twice.
              "transform-none! translate-x-[var(--toast-swipe-movement-x,0px)] translate-y-[var(--toast-swipe-movement-y,0px)] transition-[opacity,translate,height,margin-top,padding,border-width] duration-200 ease-in-out",
              "data-starting-style:opacity-0 motion-safe:data-starting-style:translate-y-4",
              "data-ending-style:opacity-0 motion-safe:data-ending-style:translate-y-2 data-ending-style:h-0 data-ending-style:mt-0 data-ending-style:py-0 data-ending-style:border-0",
              // A swiped toast leaves the way it was thrown, from where it was let go.
              "motion-safe:data-ending-style:data-[swipe-direction=right]:translate-x-[calc(var(--toast-swipe-movement-x,0px)_+_100%)] motion-safe:data-ending-style:data-[swipe-direction=right]:translate-y-0",
              "motion-safe:data-ending-style:data-[swipe-direction=down]:translate-y-[calc(var(--toast-swipe-movement-y,0px)_+_2rem)]",
              "motion-reduce:transition-opacity motion-reduce:duration-150",
            )}
            data-tone={tone}
          >
            <BaseToast.Content className="lafke-toast__content flex items-start gap-3">
              <Icon
                className={cn("lafke-toast__icon flex-none", colors[tone] ?? colors.info)}
                size={20}
                aria-hidden="true"
              />
              <div className="lafke-toast__body flex-1 min-w-0">
                <BaseToast.Title className="lafke-toast__title m-0 text-lafke-default text-sm font-medium" />
                <BaseToast.Description className="lafke-toast__description m-0 mt-1 text-lafke-muted text-xs" />
              </div>
              {toast.actionProps ? (
                <BaseToast.Action className="lafke-toast__action focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus self-end p-0 border-0 bg-transparent text-lafke-primary font-lafke-sans font-normal text-xs cursor-pointer" />
              ) : null}
              <BaseToast.Close
                className="lafke-toast__close focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus inline-flex p-1 border-0 rounded-sm bg-transparent text-lafke-default cursor-pointer"
                aria-label="Dismiss"
              >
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
        <BaseToast.Viewport className="lafke-toast-viewport fixed right-4 bottom-4 z-50 flex flex-col w-[min(420px,_calc(100vw_-_32px))]">
          <ToastList />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

// A failure that fades by itself is easy to miss, so it stays and interrupts.
const failure = { timeout: 0, priority: "high" } as const;

/**
 * `add({ title, description, type: "success", actionProps: { children: "Undo", onClick } })`.
 * `type` is one of info, success, warning and error. An error stays until it is dismissed;
 * pass a `timeout` to change that.
 */
export function useToast() {
  const manager = BaseToast.useToastManager();
  return useMemo(() => {
    const add: typeof manager.add = (options) =>
      manager.add(options.type === "error" ? { ...failure, ...options } : options);
    const update: typeof manager.update = (id, options) =>
      manager.update(
        id,
        typeof options !== "function" && options.type === "error"
          ? { ...failure, ...options }
          : options,
      );
    return { ...manager, add, update };
  }, [manager]);
}
