"use client";

import { useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";

type FormSubmitButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  "type"
> & {
  pendingText?: string;
};

export function FormSubmitButton({
  children,
  disabled,
  pendingText,
  ...props
}: FormSubmitButtonProps) {
  const {
    formState: { isSubmitting },
  } = useFormContext();

  return (
    <Button
      {...props}
      type="submit"
      disabled={disabled || isSubmitting}
      aria-busy={isSubmitting}
    >
      {isSubmitting ? (pendingText ?? children) : children}
    </Button>
  );
}
