"use client";

import { Button } from "@/components/ui/button";
import { useFormContext } from "react-hook-form";
import { Spinner } from "../ui/spinner";

type FormSubmitButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  "type"
> & {
  isPending?: boolean;
};

export function FormSubmitButton({
  children,
  disabled,
  isPending,
  ...props
}: FormSubmitButtonProps) {
  const {
    formState: { isSubmitting },
  } = useFormContext();
  const pending = isPending ?? isSubmitting;

  return (
    <Button
      {...props}
      type="submit"
      disabled={disabled || pending}
      aria-busy={pending}
    >
      {pending ? (
        <>
          {children} <Spinner />
        </>
      ) : (
        children
      )}
    </Button>
  );
}
