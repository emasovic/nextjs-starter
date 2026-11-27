import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

const TYPOGRAPHY_STYLES = {
  display: "text-4xl font-semibold tracking-tight sm:text-6xl",
  h1: "text-3xl font-semibold tracking-tight sm:text-4xl",
  h2: "text-2xl font-semibold tracking-tight",
  h3: "text-xl font-semibold tracking-tight",
  lead: "text-lg text-muted-foreground",
  body: "text-base",
  small: "text-sm",
  caption: "text-muted-foreground text-xs",
} as const;

const DEFAULT_ELEMENTS = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  lead: "p",
  body: "p",
  small: "small",
  caption: "p",
} as const;

export type TypographyVariant = keyof typeof TYPOGRAPHY_STYLES;

export type TypographyProps<T extends ElementType = "p"> = {
  component?: T;
  componentProps?: Omit<ComponentPropsWithoutRef<T>, "component" | "children">;
  variant?: TypographyVariant;
  className?: string;
  children?: ReactNode;
} & Omit<
  ComponentPropsWithoutRef<T>,
  "as" | "children" | "className" | "variant"
>;

export function Typography<T extends ElementType = "p">({
  component,
  componentProps,
  variant = "body",
  className,
  children,
  ...props
}: TypographyProps<T>) {
  const Component = component ?? DEFAULT_ELEMENTS[variant];
  const componentClassName = (
    componentProps as { className?: string } | undefined
  )?.className;

  return (
    <Component
      {...componentProps}
      {...props}
      className={cn(TYPOGRAPHY_STYLES[variant], componentClassName, className)}
    >
      {children}
    </Component>
  );
}
