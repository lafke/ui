import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/400.css";
import "@lafke/ui/styles.css";
import type { Preview } from "@storybook/react-vite";

const preview: Preview = {
  parameters: {
    // The toolbar viewports follow Tailwind's breakpoints, so the responsive layouts (48rem and
    // 40rem) can be checked by switching between them.
    viewport: {
      options: {
        mobile: { name: "Mobile (375px)", styles: { width: "375px", height: "667px" } },
        sm: { name: "sm (640px)", styles: { width: "640px", height: "900px" } },
        md: { name: "md (768px)", styles: { width: "768px", height: "1024px" } },
        lg: { name: "lg (1024px)", styles: { width: "1024px", height: "768px" } },
        xl: { name: "xl (1280px)", styles: { width: "1280px", height: "800px" } },
      },
    },
    controls: { matchers: { color: /(background|color)$/i } },
  },
};

export default preview;
