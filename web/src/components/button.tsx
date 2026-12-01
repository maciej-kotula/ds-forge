import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps, MouseEvent } from "react";
import { cn } from "../lib/cn";

// Wygląd wyłącznie z tokenów motywu (klasy Tailwinda na zmiennych --color-*, --radius-*, --shadow-*, --duration-*).
export const buttonVariants = cva(
  [
    "inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap font-medium",
    "transition-[background-color,box-shadow,transform] duration-(--duration-fast) ease-standard",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
    "active:scale-[0.98] motion-reduce:active:scale-100",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:cursor-default",
  ],
  {
    variants: {
      variant: {
        primary: "bg-brand text-on-brand hover:bg-brand/90",
        secondary: "border border-border bg-surface-card text-fg shadow-sm hover:bg-surface-sunken",
        ghost: "bg-transparent text-fg hover:bg-surface-sunken",
        /** Najwyższy kontrast: odwrócone barwy (tekst na tle koloru tekstu), do głównego wezwania na ekranie. */
        contrast: "bg-fg text-surface-page font-extrabold uppercase tracking-[0.14em] shadow-lg hover:bg-fg/90",
      },
      size: {
        sm: "h-8 rounded-control px-3 text-sm",
        md: "h-10 rounded-control px-4 text-sm",
        lg: "h-12 rounded-control-lg px-6 text-base",
        xl: "h-[58px] rounded-control-lg px-8 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

function Spinner() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-4 animate-spin motion-reduce:animate-none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export interface ButtonProps extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  /** Renderuje dziecko (np. link) zamiast przycisku, z tym samym wyglądem. */
  asChild?: boolean;
  /** Pokazuje spinner i blokuje kliknięcia, ale zostawia przycisk fokusowalnym. */
  loading?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  disabled,
  type,
  onClick,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  if (asChild) {
    return (
      <Slot.Root
        data-slot="button"
        className={classes}
        aria-disabled={disabled || loading || undefined}
        aria-busy={loading || undefined}
        {...props}
      >
        {children}
      </Slot.Root>
    );
  }

  return (
    <button
      data-slot="button"
      type={type ?? "button"}
      className={classes}
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      onClick={handleClick}
      {...props}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}
