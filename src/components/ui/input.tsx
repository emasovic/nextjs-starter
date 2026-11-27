import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "control-focus border-input bg-card text-foreground file:text-foreground placeholder:text-muted-foreground disabled:bg-disabled disabled:text-disabled-foreground disabled:placeholder:text-disabled-foreground aria-invalid:border-destructive dark:bg-input/30 dark:disabled:bg-disabled h-11 w-full min-w-0 rounded-sm border px-3 py-2 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-semibold disabled:cursor-not-allowed motion-reduce:transition-none md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
