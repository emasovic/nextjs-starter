"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "cn";

export function DialogOverlay({
  className,
  ...props
}: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-overlay"
      className={cn(
        "data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 bg-foreground/25 ease-standard fixed inset-0 isolate z-50 duration-300 supports-backdrop-filter:backdrop-blur-xs motion-reduce:animate-none! dark:bg-black/50",
        className,
      )}
      {...props}
    />
  );
}
