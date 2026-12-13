import { Eye, EyeOff } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import { cn } from "../../utils/cn";
import {
  PasswordStrength,
  passwordRules,
  passwordRulesAttribute,
  type PasswordPolicy,
  type PasswordStrengthProps,
} from "../password-strength";
import { TextField, type TextFieldProps } from "../text-field";

export interface PasswordStrengthOptions extends Omit<
  PasswordStrengthProps,
  "value" | "rulesId" | "className"
> {
  /** `popover` floats the meter under the field while it has focus. */
  mode?: "inline" | "popover";
}

export type PasswordFieldProps = Omit<TextFieldProps, "type" | "endAdornment"> & {
  /** Shows which requirements a new password meets. Pass options to change the rules and text. */
  strength?: boolean | PasswordStrengthOptions;
  /**
   * What a new password must look like. Sets `passwordrules` for password managers, the
   * minimum length, and the requirement checklist. A rules string is not accepted.
   */
  passwordRules?: PasswordPolicy;
};

export function PasswordField({ strength, passwordRules: policy, ...rest }: PasswordFieldProps) {
  // Only a checked policy may write the attribute, so a string that slipped past the types goes.
  const props = Object.fromEntries(
    Object.entries(rest).filter(([name]) => name.toLowerCase() !== "passwordrules"),
  ) as typeof rest;
  const attribute = policy === undefined ? undefined : passwordRulesAttribute(policy);
  const [visible, setVisible] = useState(false);
  const [typed, setTyped] = useState(() => String(props.defaultValue ?? ""));
  const [dismissed, setDismissed] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const rulesId = useId();
  const metered = Boolean(strength);

  // A form reset restores an uncontrolled input without a change event.
  useEffect(() => {
    if (!metered) return;
    function reset(event: Event) {
      if (root.current && (event.target as Node).contains(root.current))
        setTyped(String(props.defaultValue ?? ""));
    }
    document.addEventListener("reset", reset);
    return () => document.removeEventListener("reset", reset);
  }, [metered, props.defaultValue]);

  const shared = {
    autoComplete: strength || policy ? "new-password" : "current-password",
    ...props,
    ...(policy && { passwordrules: attribute, minLength: policy.minLength ?? 8 }),
    type: visible ? "text" : "password",
    endAdornment: (
      <button
        type="button"
        className="lafke-password-toggle inline-flex flex-none items-center justify-center size-7 p-0 border-0 rounded-sm bg-transparent text-lafke-default cursor-pointer focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-lafke-focus disabled:text-lafke-disabled disabled:cursor-not-allowed"
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        disabled={props.disabled}
        onClick={() => setVisible((value) => !value)}
      >
        {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
      </button>
    ),
  };
  if (!strength) return <TextField {...shared} />;

  const { mode = "inline", ...meter } = strength === true ? {} : strength;
  const popover = mode === "popover";
  const value = props.value === undefined ? typed : String(props.value);
  const rules = meter.rules ?? passwordRules(policy);
  const panel = <PasswordStrength {...meter} rules={rules} value={value} rulesId={rulesId} />;

  return (
    <div
      ref={root}
      className={cn("lafke-password relative flex flex-col gap-3 group/password", props.className)}
      onBlur={(event: FocusEvent<HTMLDivElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setDismissed(false);
      }}
    >
      <TextField
        {...shared}
        className={undefined}
        aria-describedby={cn(
          props["aria-describedby"],
          meter.showRules === false ? undefined : rulesId,
        )}
        onChange={(event: ChangeEvent<HTMLInputElement>) => {
          setTyped(event.target.value);
          setDismissed(false);
          props.onChange?.(event);
        }}
        onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
          props.onKeyDown?.(event);
          if (!popover || dismissed || event.key !== "Escape") return;
          // Close the popover first, not a dialog around the field.
          event.preventDefault();
          event.stopPropagation();
          setDismissed(true);
        }}
      />
      {popover ? (
        <div
          className={cn(
            "lafke-password__popover absolute z-40 top-full inset-x-0 mt-1 box-border p-3 border border-solid border-lafke-line rounded-md bg-lafke-surface shadow-(--lafke-shadow-lg) invisible opacity-0 transition-[opacity,visibility] duration-150 motion-reduce:transition-none",
            !dismissed &&
              "group-focus-within/password:visible group-focus-within/password:opacity-100",
          )}
          data-dismissed={dismissed ? "" : undefined}
          // A click on the panel must not take focus from the input, which would close it.
          onMouseDown={(event) => event.preventDefault()}
        >
          {panel}
        </div>
      ) : (
        panel
      )}
    </div>
  );
}
