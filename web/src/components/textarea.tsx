import type { ComponentProps } from "react";
import { cn } from "../lib/cn";

// Natywny <textarea> ze stylem z tokenów (ten sam wygląd co Input, rośnie w pionie).
export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "min-h-20 w-full min-w-0 resize-y rounded-md border border-border-strong bg-surface-card px-3 py-2 text-sm text-fg shadow-sm",
        "placeholder:text-fg-muted",
        "transition-[border-color,box-shadow] duration-(--duration-fast) ease-standard motion-reduce:transition-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
