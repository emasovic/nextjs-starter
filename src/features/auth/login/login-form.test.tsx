import { screen, waitFor } from "@testing-library/react";
import { expect, it } from "vitest";
import messages from "@/messages/en.json";
import { authControllerMeQueryKey } from "@/modules/codegen/generated/auth/@tanstack/react-query.gen";
import { renderWithProviders } from "@/tests/render-with-providers";
import { server } from "@/tests/server";
import { createLoginMock } from "./login-form.mock";
import { LoginForm } from "./login-form";

it("posts credentials and clears account data before notifying the caller", async () => {
  const { handler, receiveCredentials } = createLoginMock();
  server.use(handler);

  const currentUser = authControllerMeQueryKey();
  const accountDataOnSuccess: unknown[] = [];
  const { queryClient, user } = renderWithProviders(
    <LoginForm
      onSuccess={() => {
        accountDataOnSuccess.push(queryClient.getQueryData(currentUser));
      }}
    />,
    { locale: "en", pathname: "/login" },
  );
  queryClient.setQueryData(currentUser, { id: "old-account" });

  const credentials = {
    email: "member@example.test",
    password: "Test-only password",
  };
  await user.type(
    screen.getByLabelText(messages.login["email-label"]),
    credentials.email,
  );
  await user.type(
    screen.getByLabelText(messages.login["password-label"], {
      selector: "input",
    }),
    credentials.password,
  );
  await user.click(screen.getByRole("button", { name: messages.login.submit }));

  await waitFor(() => expect(accountDataOnSuccess).toEqual([undefined]));
  expect(receiveCredentials).toHaveBeenCalledExactlyOnceWith(credentials);
});
