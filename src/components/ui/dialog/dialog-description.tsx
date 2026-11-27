"use client";

import { Typography } from "@/components/ui/typography";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "cn";

export function DialogDescription({
  className,
  children,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description data-slot="dialog-description" {...props}>
      <Typography
        component="span"
        variant="small"
        className={cn(
          "text-muted-foreground *:[a]:hover:text-foreground *:[a]:underline *:[a]:underline-offset-3",
          className,
        )}
      >
        {children}
      </Typography>
    </DialogPrimitive.Description>
  );
}
