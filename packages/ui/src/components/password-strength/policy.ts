import type { ReactNode } from "react";

export interface PasswordRule {
  id: string;
  label: ReactNode;
  test: (password: string) => boolean;
}

export type PasswordCharacterClass = "lower" | "upper" | "digit" | "special";

/** A named class, or your own set of ASCII letters, digits and symbols. */
export type PasswordCharacters = PasswordCharacterClass | { characters: string };

/** What a new password must look like. It drives the checklist and `passwordrules`. */
export interface PasswordPolicy {
  /** At least 8, the default. */
  minLength?: number;
  /** At least 64, so that long passphrases and generated passwords still fit. */
  maxLength?: number;
  /** One character from each entry is needed. Defaults to all four named classes. */
  required?: PasswordCharacters[];
  /** Limits passwords to these and the required characters. Omit to allow any character. */
  allowed?: PasswordCharacters[];
  /** How many times one character may repeat in a row. */
  maxConsecutive?: number;
}

const digits = "0123456789";
const lower = "abcdefghijklmnopqrstuvwxyz";
// The ASCII punctuation and the space, as password managers define "special".
const special = " !\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";

const classes = {
  lower: { id: "lowercase", label: "A lowercase letter", characters: lower },
  upper: { id: "uppercase", label: "An uppercase letter", characters: lower.toUpperCase() },
  digit: { id: "number", label: "A number", characters: digits },
  special: { id: "special", label: "A special character", characters: special },
} satisfies Record<PasswordCharacterClass, { id: string; label: string; characters: string }>;

// The fewest characters a restricted policy may draw from: digits or a PIN are not enough.
const smallestPool = 26;

function wholeNumber(value: number, name: string, lowest: number) {
  if (!Number.isInteger(value) || value < lowest)
    throw new RangeError(`Password policy: ${name} must be a whole number of ${lowest} or more.`);
}

function describe(entry: PasswordCharacters, index: number) {
  if (typeof entry === "string") {
    if (!Object.hasOwn(classes, entry))
      throw new TypeError(`Password policy: unknown character class "${entry}".`);
    return { ...classes[entry], token: entry };
  }
  const set: unknown = entry?.characters;
  // Printable ASCII without the space. Nothing else survives the attribute's syntax.
  if (typeof set !== "string" || !/^[!-~]+$/.test(set))
    throw new TypeError("Password policy: characters must be printable ASCII without spaces.");
  const unique = [...new Set(set)];
  // A hyphen is only read first and a closing bracket only last inside [...].
  const ordered = [
    ...unique.filter((c) => c === "-"),
    ...unique.filter((c) => c !== "-" && c !== "]"),
    ...unique.filter((c) => c === "]"),
  ].join("");
  return {
    id: `characters-${index}`,
    label: `One of these characters: ${ordered}`,
    characters: ordered,
    token: `[${ordered}]`,
  };
}

/** Rejects anything that would weaken or rewrite the rules, so mistakes do not pass silently. */
function resolve(policy: PasswordPolicy) {
  if (typeof policy !== "object" || policy === null || Array.isArray(policy))
    throw new TypeError("Password policy: pass an object, not a rules string.");
  const {
    minLength = 8,
    maxLength,
    required = ["lower", "upper", "digit", "special"],
    allowed,
    maxConsecutive,
  } = policy;
  wholeNumber(minLength, "minLength", 8);
  if (maxLength !== undefined) wholeNumber(maxLength, "maxLength", Math.max(64, minLength));
  if (maxConsecutive !== undefined) wholeNumber(maxConsecutive, "maxConsecutive", 1);
  if (!Array.isArray(required) || (allowed !== undefined && !Array.isArray(allowed)))
    throw new TypeError("Password policy: required and allowed must be arrays.");
  const needed = required.map(describe);
  const extra = allowed?.map(describe);
  const pool = extra && new Set([...needed, ...extra].flatMap((item) => [...item.characters]));
  if (pool && pool.size < smallestPool)
    throw new RangeError(
      `Password policy: allow at least ${smallestPool} different characters, or omit allowed.`,
    );
  return { minLength, maxLength, needed, extra, pool, maxConsecutive };
}

/**
 * The value of the `passwordrules` attribute, which tells password managers what to generate.
 * It is only ever built from a checked policy.
 */
export function passwordRulesAttribute(policy: PasswordPolicy): string {
  const { minLength, maxLength, needed, extra, maxConsecutive } = resolve(policy);
  return [
    `minlength: ${minLength}`,
    maxLength !== undefined && `maxlength: ${maxLength}`,
    ...needed.map((item) => `required: ${item.token}`),
    // Without this, password managers would generate from the required characters only.
    `allowed: ${extra ? [...needed, ...extra].map((item) => item.token).join(", ") : "ascii-printable"}`,
    maxConsecutive !== undefined && `max-consecutive: ${maxConsecutive}`,
  ]
    .filter(Boolean)
    .map((rule) => `${rule};`)
    .join(" ");
}

/** The checklist for a policy. Add your own `PasswordRule` objects to the result to extend it. */
export function passwordRules(policy: PasswordPolicy = {}): PasswordRule[] {
  const { minLength, maxLength, needed, pool, maxConsecutive } = resolve(policy);
  // Count characters, not UTF-16 units.
  const length = (password: string) => [...password].length;
  const rules: PasswordRule[] = [
    {
      id: "length",
      label: `At least ${minLength} characters`,
      test: (password) => length(password) >= minLength,
    },
    ...needed.map(({ id, label, characters }) => ({
      id,
      label,
      test: (password: string) => [...password].some((c) => characters.includes(c)),
    })),
  ];
  // Limits hold for an empty value too, so they only count once something is typed.
  if (maxLength !== undefined)
    rules.push({
      id: "max-length",
      label: `At most ${maxLength} characters`,
      test: (password) => password !== "" && length(password) <= maxLength,
    });
  if (pool)
    rules.push({
      id: "allowed",
      label: "Only allowed characters",
      test: (password) => password !== "" && [...password].every((c) => pool.has(c)),
    });
  if (maxConsecutive !== undefined)
    rules.push({
      id: "max-consecutive",
      label: `No character more than ${maxConsecutive} times in a row`,
      test: (password) =>
        password !== "" && !new RegExp(`(.)\\1{${maxConsecutive}}`, "su").test(password),
    });
  return rules;
}

export interface PasswordStrengthResult {
  /** Ids of the rules that pass. */
  passed: string[];
  score: number;
  total: number;
  complete: boolean;
}

/**
 * The same check the meter draws, for form validation. It counts met rules, which is not a
 * measure of how hard the password is to guess.
 */
export function passwordStrength(
  password: string,
  rules: PasswordRule[] = passwordRules(),
): PasswordStrengthResult {
  const passed = rules.filter((rule) => rule.test(password)).map((rule) => rule.id);
  return {
    passed,
    score: passed.length,
    total: rules.length,
    complete: rules.length > 0 && passed.length === rules.length,
  };
}
