import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { expect, it } from "vitest";
import { Form } from "./form";

function PasswordForm() {
  const form = useForm<{ password: string }>();
  return (
    <Form methods={form} onSubmit={() => {}} aria-label="Sign in">
      <input type="password" {...form.register("password")} />
    </Form>
  );
}

it("uses POST for native form submissions before hydration", () => {
  render(<PasswordForm />);
  expect(screen.getByRole("form", { name: "Sign in" })).toHaveAttribute(
    "method",
    "post",
  );
});
