"use client";

import { Typography } from "@/components/ui/typography";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "cn";

export function DialogTitle({
  className,
  children,
  ...props
}: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title data-slot="dialog-title" {...props}>
      <Typography
        component="span"
        variant="h2"
        className={cn("wrap-anywhere", className)}
      >
        {children}
      </Typography>
    </DialogPrimitive.Title>
  );
}
