"use client";
// Wejście główne: komponenty z interakcją (klient). Funkcje pomocnicze bez hooków są w `@maciek/ds/utils` (bezpieczne w komponentach serwerowych).

export { Badge, badgeVariants, type BadgeProps } from "./components/badge";
export { Button, buttonVariants, type ButtonProps } from "./components/button";
export { cn } from "./lib/cn";
export { Toggle, toggleVariants, type ToggleProps } from "./components/toggle";
export { ToggleGroup, ToggleGroupItem, type ToggleGroupItemProps, type ToggleGroupProps } from "./components/toggle-group";
export { buildTransitions, readMotionTokens, useMotion } from "./lib/motion";
export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./components/select";
export { Input } from "./components/input";
export { Textarea } from "./components/textarea";
export { Checkbox } from "./components/checkbox";
export { Switch } from "./components/switch";
export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./components/card";
export { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/tabs";
export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./components/tooltip";
export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  type DialogContentProps,
} from "./components/dialog";
