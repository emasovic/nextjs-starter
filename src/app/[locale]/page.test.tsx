import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import messages from "@/messages/en.json";
import Home from "./page";

describe("Home", () => {
  it("introduces Plava Zona", () => {
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <Home />
      </NextIntlClientProvider>,
    );

    expect(
      screen.getByRole("heading", {
        name: "Find something worth experiencing.",
      }),
    ).toBeInTheDocument();
  });
});
