"use client";

import { useId } from "react";
import type { ReactNode } from "react";
import {
  type FieldValues,
  useController,
  useFormContext,
} from "react-hook-form";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type FormSelectOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};

type FormSelectProps = {
  name: string;
  label: ReactNode;
  description?: ReactNode;
  placeholder: ReactNode;
  options: FormSelectOption[];
  disabled?: boolean;
};

export function FormSelect({
  name,
  label,
  description,
  placeholder,
  options,
  disabled,
}: FormSelectProps) {
  const id = useId();
  const { control, getFieldState, formState } = useFormContext<FieldValues>();
  const {
    field: { name: fieldName, value, onChange, onBlur, ref: fieldRef },
  } = useController({ name, control });
  const { error } = getFieldState(name, formState);
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(" ");

  return (
    <Field data-invalid={Boolean(error)} data-disabled={disabled}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select
        name={fieldName}
        value={value || null}
        onValueChange={(nextValue) => onChange(nextValue ?? "")}
        disabled={disabled}
      >
        <SelectTrigger
          ref={fieldRef}
          id={id}
          onBlur={onBlur}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          className="w-full"
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {description && (
        <FieldDescription id={descriptionId}>{description}</FieldDescription>
      )}
      <FieldError id={errorId} errors={[error]} />
    </Field>
  );
}
