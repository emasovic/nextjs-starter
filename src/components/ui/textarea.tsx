import * as React from "react";
import { cn } from "cn";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "control-focus border-input bg-card text-foreground placeholder:text-muted-foreground disabled:bg-disabled disabled:text-disabled-foreground disabled:placeholder:text-disabled-foreground aria-invalid:border-destructive dark:bg-input/30 dark:disabled:bg-disabled flex field-sizing-content min-h-20 w-full rounded-sm border px-3 py-2 text-base transition-colors outline-none disabled:cursor-not-allowed motion-reduce:transition-none md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
