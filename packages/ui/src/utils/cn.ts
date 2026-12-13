import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Keep Lafke fonts and motion in their standard utility groups.
const merge = extendTailwindMerge({
  extend: {
    theme: {
      font: ["lafke-sans", "lafke-mono"],
      ease: ["lafke-sheet"],
      animate: ["lafke-progress", "lafke-marquee-x", "lafke-marquee-y"],
    },
  },
});
export function cn(...classes: ClassValue[]) {
  return merge(clsx(classes));
}
