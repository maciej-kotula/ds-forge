import type { ComponentProps } from "react";
import { cn } from "../lib/cn";

// Natywny <input> ze stylem z tokenów. Nazwę dostępną daje <label> lub aria-label po stronie użycia.
export function Input({ className, type = "text", ...props }: ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      type={type}
      className={cn(
        "h-10 w-full min-w-0 rounded-control border border-border-strong bg-surface-card px-3 text-sm text-fg shadow-sm",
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
