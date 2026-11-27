import type { Preview } from "@storybook/nextjs-vite";
import { NextIntlClientProvider } from "next-intl";
import { fontVariableClasses } from "../src/app/fonts/fonts";
import "../src/app/globals.css";
import messages from "../src/messages/en.json";

if (typeof document !== "undefined") {
  document.documentElement.classList.add(...fontVariableClasses.split(" "));
}

const preview: Preview = {
  parameters: {
    layout: "padded",
    nextjs: { appDirectory: true },
  },
  decorators: [
    (Story) => (
      <NextIntlClientProvider locale="en" messages={messages} timeZone="UTC">
        <Story />
      </NextIntlClientProvider>
    ),
  ],
};

export default preview;
