import { Select as SelectPrimitive } from "@base-ui/react/select";
import { cn } from "cn";
import { ChevronDownIcon } from "lucide-react";

const Select = SelectPrimitive.Root;

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: SelectPrimitive.Trigger.Props & { size?: "sm" | "default" }) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "control-focus border-input bg-card text-foreground hover:bg-muted disabled:bg-disabled disabled:text-disabled-foreground aria-invalid:border-destructive data-placeholder:text-muted-foreground dark:bg-input/30 dark:hover:bg-input/50 dark:disabled:bg-disabled flex w-fit min-w-0 items-center justify-between gap-2 rounded-sm border px-3 py-2 text-sm leading-5 whitespace-nowrap transition-colors outline-none select-none disabled:cursor-not-allowed data-[size=default]:h-11 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon
            aria-hidden
            className="text-muted-foreground size-5 stroke-[1.75]"
          />
        }
      />
    </SelectPrimitive.Trigger>
  );
}

export { Select, SelectTrigger };
