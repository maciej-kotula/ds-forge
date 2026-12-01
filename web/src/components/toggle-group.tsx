import { cva, type VariantProps } from "class-variance-authority";
import { motion } from "motion/react";
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import { createContext, useContext, useId, useState, type ComponentProps } from "react";
import { cn } from "../lib/cn";
import { useMotion } from "../lib/motion";

const groupVariants = cva("inline-flex items-center gap-1 rounded-control-lg bg-surface-sunken p-1 shadow-inset");

const itemVariants = cva(
  [
    "relative isolate inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-control font-medium text-fg-muted",
    "transition-colors duration-(--duration-fast) ease-standard hover:text-fg",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
  {
    variants: {
      size: {
        sm: "h-7 px-3 text-sm",
        md: "h-8 px-4 text-sm",
        lg: "h-10 px-5 text-base",
      },
    },
    defaultVariants: { size: "md" },
  },
);

type GroupContext = { single: boolean; value: string | undefined; id: string; size: VariantProps<typeof itemVariants>["size"] };
const Ctx = createContext<GroupContext>({ single: true, value: undefined, id: "", size: "md" });

type Common = Omit<ComponentProps<typeof ToggleGroupPrimitive.Root>, "type" | "value" | "defaultValue" | "onValueChange"> &
  VariantProps<typeof itemVariants>;

export type ToggleGroupProps = Common &
  (
    | { type?: "single"; value?: string; defaultValue?: string; onValueChange?: (value: string) => void }
    | { type: "multiple"; value?: string[]; defaultValue?: string[]; onValueChange?: (value: string[]) => void }
  );

/**
 * Grupa przełączników w formie segmentowej. Tryb "single" zawsze trzyma jedną wybraną pozycję
 * (ponowne kliknięcie nie odznacza) i przesuwa tło sprężyną z tokenów motywu; "multiple" pozwala wybrać kilka.
 */
export function ToggleGroup(props: ToggleGroupProps) {
  const id = useId();
  const { className, size, ...rest } = props;

  if (rest.type === "multiple") {
    const { type, value, defaultValue, onValueChange, ...domProps } = rest;
    return (
      <Ctx.Provider value={{ single: false, value: undefined, id, size }}>
        <ToggleGroupPrimitive.Root
          data-slot="toggle-group"
          type={type}
          value={value}
          defaultValue={defaultValue}
          onValueChange={onValueChange}
          className={cn(groupVariants(), className)}
          {...domProps}
        />
      </Ctx.Provider>
    );
  }

  const { type: _type, value, defaultValue, onValueChange, ...domProps } = rest;
  return (
    <SingleGroup
      id={id}
      size={size}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      className={className}
      domProps={domProps}
    />
  );
}

function SingleGroup({
  id,
  size,
  value: controlled,
  defaultValue,
  onValueChange,
  className,
  domProps,
}: {
  id: string;
  size: GroupContext["size"];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  domProps: Omit<ComponentProps<typeof ToggleGroupPrimitive.Root>, "type" | "value" | "defaultValue" | "onValueChange" | "className">;
}) {
  const [internal, setInternal] = useState(defaultValue);
  const value = controlled ?? internal;
  return (
    <Ctx.Provider value={{ single: true, value, id, size }}>
      <ToggleGroupPrimitive.Root
        data-slot="toggle-group"
        type="single"
        value={value ?? ""}
        onValueChange={(next) => {
          if (!next) return; // segmenty nie pozwalają odznaczyć wybranej pozycji
          setInternal(next);
          onValueChange?.(next);
        }}
        className={cn(groupVariants(), className)}
        {...domProps}
      />
    </Ctx.Provider>
  );
}

export type ToggleGroupItemProps = ComponentProps<typeof ToggleGroupPrimitive.Item>;

export function ToggleGroupItem({ className, children, value, ...props }: ToggleGroupItemProps) {
  const ctx = useContext(Ctx);
  const { spring } = useMotion();
  const selectedThumb = ctx.single && ctx.value === value;

  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      value={value}
      className={cn(
        itemVariants({ size: ctx.size }),
        // W trybie "single" tło wybranej pozycji rysuje przesuwany element; w "multiple" robi to sam stan.
        ctx.single ? "data-[state=on]:text-fg" : "data-[state=on]:bg-surface-card data-[state=on]:text-fg data-[state=on]:shadow-sm",
        className,
      )}
      {...props}
    >
      {selectedThumb && (
        <motion.span
          layoutId={`thumb-${ctx.id}`}
          transition={spring}
          aria-hidden="true"
          className="absolute inset-0 -z-10 rounded-control bg-surface-card shadow-sm"
        />
      )}
      {children}
    </ToggleGroupPrimitive.Item>
  );
}
