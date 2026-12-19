import { defineMain } from "@storybook/react-vite/node";

export default defineMain({
  core: {
    disableTelemetry: true,
    builder: {
      name: "@storybook/builder-vite",
      options: {
        viteConfigPath: "./.storybook/vite.config.ts",
      },
    },
  },
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  stories: ["../app/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-links", "@storybook/addon-docs"],
  staticDirs: ["../public"],
  features: {
    sidebarOnboardingChecklist: false,
  },
});
