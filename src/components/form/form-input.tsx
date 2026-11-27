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
import { Input } from "@/components/ui/input";
import { SensitiveInput } from "@/components/ui/sensitive-input";

type FormInputProps = Omit<
  React.ComponentProps<typeof Input>,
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

export function FormInput({
  name,
  label,
  description,
  disabled,
  ...props
}: FormInputProps) {
  const id = useId();
  const { getFieldState, register, formState } = useFormContext<FieldValues>();
  const { error } = getFieldState(name, formState);
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(" ");
  const { type, ...inputProps } = props;

  return (
    <Field data-invalid={Boolean(error)} data-disabled={disabled}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {type === "password" ? (
        <SensitiveInput
          {...register(name)}
          {...inputProps}
          id={id}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
        />
      ) : (
        <Input
          {...register(name)}
          {...inputProps}
          type={type}
          id={id}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
        />
      )}
      {description && (
        <FieldDescription id={descriptionId}>{description}</FieldDescription>
      )}
      <FieldError id={errorId} errors={[error]} />
    </Field>
  );
}
