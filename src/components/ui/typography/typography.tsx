import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

const TYPOGRAPHY_STYLES = {
  display: "type-display-lg font-heading font-medium",
  "display-md": "type-display-md font-heading font-medium",
  h1: "type-heading-1 font-heading font-medium",
  h2: "type-heading-2 font-heading font-medium",
  h3: "type-heading-3 font-heading font-medium",
  h4: "font-sans text-xl font-semibold tracking-heading",
  lead: "text-muted-foreground text-lg",
  body: "text-base",
  small: "text-sm",
  label: "text-sm font-semibold",
  "label-sm": "text-xs font-semibold",
  caption: "text-muted-foreground text-xs",
} as const;

const DEFAULT_ELEMENTS = {
  display: "h1",
  "display-md": "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  lead: "p",
  body: "p",
  small: "small",
  label: "span",
  "label-sm": "span",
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
