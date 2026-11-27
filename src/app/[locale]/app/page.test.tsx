import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderWithProviders } from "@/tests/render-with-providers";
import { server } from "@/tests/server";
import { expiredSessionHandler, signedInUserHandler } from "./page.mock";
import Home from "./page";

describe("Home", () => {
  it("shows the signed-in user's name and email", async () => {
    server.use(signedInUserHandler);
    renderWithProviders(<Home />, { locale: "en", pathname: "/app" });

    expect(
      await screen.findByRole("heading", {
        name: "Welcome back, Elvis",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Signed in as elvis@example.com"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Your experience space is taking shape",
      }),
    ).toBeInTheDocument();
  });

  it("redirects to the localized login page when the session expires", async () => {
    server.use(expiredSessionHandler);
    const { router } = renderWithProviders(<Home />, {
      locale: "en",
      pathname: "/app",
    });

    await waitFor(() =>
      expect(router.replace).toHaveBeenCalledWith("/en/login"),
    );
  });
});
