import { cva, type VariantProps } from "class-variance-authority";
import { Toggle as TogglePrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "../lib/cn";

export const toggleVariants = cva(
  [
    "inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap font-medium text-fg-muted",
    "transition-[background-color,color,transform] duration-(--duration-fast) ease-standard",
    "hover:bg-surface-sunken hover:text-fg",
    "data-[state=on]:bg-brand-soft data-[state=on]:text-brand-ink",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
    "active:scale-[0.98] motion-reduce:active:scale-100",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border border-border",
      },
      size: {
        sm: "h-8 rounded-control px-3 text-sm",
        md: "h-10 rounded-control px-4 text-sm",
        lg: "h-12 rounded-control-lg px-6 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export interface ToggleProps extends ComponentProps<typeof TogglePrimitive.Root>, VariantProps<typeof toggleVariants> {}

/** Przycisk z dwoma stanami (włączony/wyłączony); stan udostępnia aria-pressed i data-state. */
export function Toggle({ className, variant, size, ...props }: ToggleProps) {
  return <TogglePrimitive.Root data-slot="toggle" className={cn(toggleVariants({ variant, size }), className)} {...props} />;
}
