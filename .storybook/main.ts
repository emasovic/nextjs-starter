import type { StorybookConfig } from "@storybook/nextjs-vite";
import tailwindcss from "@tailwindcss/vite";
import { mergeConfig } from "vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  framework: "@storybook/nextjs-vite",
  viteFinal(config) {
    return mergeConfig(config, {
      plugins: [tailwindcss()],
      server: { watch: { ignored: ["**/.next/**", "**/storybook-static/**"] } },
    });
  },
};

export default config;
