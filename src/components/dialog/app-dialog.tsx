"use client";

import type { ComponentProps, ReactElement, ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type RootProps = Omit<
  ComponentProps<typeof Dialog>,
  "children" | "open" | "onOpenChange"
>;
type TriggerProps = Omit<
  ComponentProps<typeof DialogTrigger>,
  "children" | "render"
>;
type ContentProps = Omit<ComponentProps<typeof DialogContent>, "children">;
type HeaderProps = Omit<ComponentProps<typeof DialogHeader>, "children">;
type TitleProps = Omit<ComponentProps<typeof DialogTitle>, "children">;
type DescriptionProps = Omit<
  ComponentProps<typeof DialogDescription>,
  "children"
>;
type FooterProps = Omit<ComponentProps<typeof DialogFooter>, "children">;

export type AppDialogProps = {
  trigger?: ReactElement;
  triggerProps?: TriggerProps;
  title: ReactNode;
  titleProps?: TitleProps;
  description?: ReactNode;
  descriptionProps?: DescriptionProps;
  children: ReactNode;
  footer?: ReactNode;
  footerProps?: FooterProps;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  dialogProps?: RootProps;
  contentProps?: ContentProps;
  contentClassName?: string;
  headerProps?: HeaderProps;
};

export function AppDialog({
  trigger,
  triggerProps,
  title,
  titleProps,
  description,
  descriptionProps,
  children,
  footer,
  open,
  onOpenChange,
  dialogProps,
  contentProps,
  contentClassName,
  headerProps,
  footerProps,
}: AppDialogProps) {
  return (
    <Dialog {...dialogProps} open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger {...triggerProps} render={trigger} />}
      <DialogContent
        {...contentProps}
        className={contentClassName ?? contentProps?.className}
      >
        <DialogHeader {...headerProps}>
          <DialogTitle {...titleProps}>{title}</DialogTitle>
          {description && (
            <DialogDescription {...descriptionProps}>
              {description}
            </DialogDescription>
          )}
        </DialogHeader>
        {children}
        {footer && <DialogFooter {...footerProps}>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}
