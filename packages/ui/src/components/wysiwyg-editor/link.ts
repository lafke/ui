const protocols = ["http:", "https:", "mailto:"];

/**
 * Whether a link may stay in the document. Parsing with URL reads the scheme the way a browser
 * does, so `java\tscript:` and padded values cannot slip through. Relative links pass.
 */
export function isSafeHref(href: string): boolean {
  try {
    return protocols.includes(new URL(href, "https://relative.invalid").protocol);
  } catch {
    return false;
  }
}

/** Turns what a person typed into an address, or null when it must not become a link. */
export function toHref(input: string): string | null {
  const text = input.trim();
  if (!text || /\s/.test(text)) return null;
  let href = text;
  if (!/^(?:https?:\/\/|mailto:|\/|#|\?)/i.test(text)) {
    // A name before the colon is a scheme, unless a port number follows it.
    if (/^[a-z][a-z0-9+-]*:(?!\d)/i.test(text)) return null;
    href = /^[^/@:]+@[^/@:]+$/.test(text) ? `mailto:${text}` : `https://${text}`;
  }
  return isSafeHref(href) ? href : null;
}
