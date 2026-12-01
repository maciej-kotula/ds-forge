import type { ComponentProps } from "react";
import { cn } from "../lib/cn";

// Kontener powierzchni bez zachowania: tło, ramka, cień i promień z tokenów.
export interface CardProps extends ComponentProps<"div"> {
  /** `accent`: gradientowa obwódka (token `gradient-edge`), do karty z bieżącym zadaniem. */
  variant?: "default" | "accent";
}

export function Card({ className, variant = "default", ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      className={cn(
        "flex flex-col gap-4 rounded-lg border bg-surface-card p-5 text-fg shadow-md",
        variant === "accent"
          ? "border-[1.5px] border-transparent [background:linear-gradient(var(--color-surface-card),var(--color-surface-card))_padding-box,var(--gradient-edge)_border-box]"
          : "border-border",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-header" className={cn("flex flex-col gap-1", className)} {...props} />;
}

/** Domyślnie h3; poziom nagłówka dobiera użycie (`asChild` nie jest potrzebne, wystarczy zmienić znacznik w treści). */
export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return <h3 data-slot="card-title" className={cn("text-base font-semibold text-fg", className)} {...props} />;
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return <p data-slot="card-description" className={cn("text-sm text-fg-muted", className)} {...props} />;
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("text-sm", className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="card-footer" className={cn("flex items-center gap-2", className)} {...props} />;
}
