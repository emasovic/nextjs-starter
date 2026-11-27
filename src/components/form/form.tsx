"use client";

import type { ComponentProps, ReactNode } from "react";
import {
  FormProvider,
  type FieldValues,
  type SubmitHandler,
  type UseFormReturn,
} from "react-hook-form";

type FormProps<
  TInput extends FieldValues,
  TContext,
  TOutput extends FieldValues,
> = Omit<ComponentProps<"form">, "onSubmit"> & {
  methods: UseFormReturn<TInput, TContext, TOutput>;
  onSubmit: SubmitHandler<TOutput>;
  children: ReactNode;
  noValidate?: boolean;
};

export function Form<
  TInput extends FieldValues,
  TContext,
  TOutput extends FieldValues,
>({
  methods,
  onSubmit,
  children,
  method = "post",
  noValidate = true,
  ...props
}: FormProps<TInput, TContext, TOutput>) {
  return (
    <FormProvider {...methods}>
      <form
        {...props}
        method={method}
        noValidate={noValidate}
        onSubmit={methods.handleSubmit(onSubmit)}
      >
        {children}
      </form>
    </FormProvider>
  );
}
