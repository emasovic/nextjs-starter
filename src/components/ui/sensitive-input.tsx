"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type SensitiveInputProps = Omit<React.ComponentProps<typeof Input>, "type">;

export function SensitiveInput({
  className,
  disabled,
  ...props
}: SensitiveInputProps) {
  const t = useTranslations("common");
  const [isRevealed, setIsRevealed] = useState(false);

  function toggleVisibility() {
    setIsRevealed((isVisible) => !isVisible);
  }

  return (
    <div className="relative">
      <Input
        {...props}
        type={isRevealed ? "text" : "password"}
        disabled={disabled}
        className={cn("pr-10", className)}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        className="text-muted-foreground absolute top-1/2 right-1 -translate-y-1/2"
        aria-label={t(isRevealed ? "hide-password" : "show-password")}
        aria-pressed={isRevealed}
        disabled={disabled}
        onClick={toggleVisibility}
      >
        {isRevealed ? <EyeOffIcon /> : <EyeIcon />}
      </Button>
    </div>
  );
}
