"use client";

import { useId } from "react";
import type { ReactNode } from "react";
import { type FieldValues, useFormContext } from "react-hook-form";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

type FormTextareaProps = Omit<
  React.ComponentProps<typeof Textarea>,
  | "aria-describedby"
  | "aria-invalid"
  | "defaultValue"
  | "id"
  | "name"
  | "onBlur"
  | "onChange"
  | "ref"
  | "value"
> & {
  name: string;
  label: ReactNode;
  description?: ReactNode;
};

export function FormTextarea({
  name,
  label,
  description,
  disabled,
  ...props
}: FormTextareaProps) {
  const id = useId();
  const { getFieldState, register, formState } = useFormContext<FieldValues>();
  const { error } = getFieldState(name, formState);
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(" ");

  return (
    <Field data-invalid={Boolean(error)} data-disabled={disabled}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Textarea
        {...register(name)}
        {...props}
        id={id}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
      />
      {description && (
        <FieldDescription id={descriptionId}>{description}</FieldDescription>
      )}
      <FieldError id={errorId} errors={[error]} />
    </Field>
  );
}
