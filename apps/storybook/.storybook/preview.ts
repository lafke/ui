import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/400.css";
import "@lafke/ui/styles.css";
import type { Preview } from "@storybook/react-vite";

const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i } },
  },
};

export default preview;
