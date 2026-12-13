import { Eye, EyeOff } from "lucide-react";
import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type KeyboardEvent,
  type Ref,
} from "react";
import { cn } from "../../utils/cn";
import {
  PasswordStrength,
  passwordRules,
  passwordRulesAttribute,
  type PasswordPolicy,
  type PasswordRule,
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
  ref?: Ref<HTMLInputElement>;
  /**
   * Lists the requirements of a new password. A value that misses one makes the input invalid,
   * so its form does not submit. Pass options to add rules or change the text.
   */
  strength?: boolean | PasswordStrengthOptions;
  /**
   * What a new password must look like. Sets `passwordrules` for password managers, and is
   * checked like the `strength` list. A rules string is not accepted.
   */
  passwordRules?: PasswordPolicy;
};

/** The policy's checks cannot be replaced. A rule with the same id only renames its line. */
function checklist(policy: PasswordPolicy | undefined, extra: PasswordRule[] | undefined) {
  if (!policy) return extra ?? passwordRules();
  const own = passwordRules(policy);
  return [
    ...own.map((rule) => ({
      ...rule,
      label: extra?.find((other) => other.id === rule.id)?.label ?? rule.label,
    })),
    ...(extra?.filter((other) => !own.some((rule) => rule.id === other.id)) ?? []),
  ];
}

export function PasswordField({
  strength,
  passwordRules: policy,
  ref,
  ...rest
}: PasswordFieldProps) {
  // Only a checked policy may write the attribute, so a string that slipped past the types goes.
  // A policy also owns the length: the browser counts UTF-16 units and cuts a long paste short.
  const owned = ["passwordrules", ...(policy ? ["minlength", "maxlength"] : [])];
  const props = Object.fromEntries(
    Object.entries(rest).filter(([name]) => !owned.includes(name.toLowerCase())),
  ) as typeof rest;
  const attribute = policy === undefined ? undefined : passwordRulesAttribute(policy);
  const [visible, setVisible] = useState(false);
  const [typed, setTyped] = useState(() => String(props.defaultValue ?? ""));
  const [dismissed, setDismissed] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const rulesId = useId();
  const { mode = "inline", ...meter } = typeof strength === "object" ? strength : {};
  const metered = Boolean(strength);
  const rules = metered || policy ? checklist(policy, meter.rules) : [];
  // The message this component set, so that one set by the application is left alone.
  const refusal = useRef("");

  function validate(node: HTMLInputElement) {
    // An empty value is left to `required`.
    const missed = node.value ? rules.find((rule) => !rule.test(node.value)) : undefined;
    const message = !missed
      ? ""
      : typeof missed.label === "string"
        ? missed.label
        : "The password does not meet the requirements.";
    // A disabled input reports no message at all, so there is nothing to compare with.
    const ours =
      refusal.current && (!node.willValidate || node.validationMessage === refusal.current);
    if (message || ours) node.setCustomValidity(message);
    refusal.current = message;
  }

  useImperativeHandle(ref, () => input.current as HTMLInputElement, [metered]);

  // Covers a controlled value and rules that change. Typing is covered by onChange.
  useEffect(() => {
    if (input.current) validate(input.current);
  });

  // A form reset restores an uncontrolled input without a change event.
  const resettable = useRef(() => {});
  resettable.current = () => {
    const node = input.current;
    if (!node) return;
    validate(node);
    setTyped(node.value);
  };
  useEffect(() => {
    let timer: number | undefined;
    function reset(event: Event) {
      // The value is only restored after the event, and not at all if it is cancelled.
      if (input.current && event.target === input.current.form)
        timer = window.setTimeout(() => resettable.current());
    }
    document.addEventListener("reset", reset);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("reset", reset);
    };
  }, []);

  const shared = {
    autoComplete: strength || policy ? "new-password" : "current-password",
    ...props,
    ...(policy && { passwordrules: attribute }),
    ref: input,
    onChange: (event: ChangeEvent<HTMLInputElement>) => {
      validate(event.target);
      setTyped(event.target.value);
      setDismissed(false);
      props.onChange?.(event);
    },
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

  const popover = mode === "popover";
  const value = props.value === undefined ? typed : String(props.value);
  const panel = <PasswordStrength {...meter} rules={rules} value={value} rulesId={rulesId} />;

  return (
    <div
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
