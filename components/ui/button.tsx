import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
    size?: Size;
  }
>;

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full text-sm font-medium transition-colors transition-transform duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-secondary disabled:opacity-60 disabled:cursor-not-allowed hover:-translate-y-0.5 active:translate-y-0";

  const variantClasses: Record<Variant, string> = {
    primary:
      "bg-brand-primary text-white hover:bg-[#0a326d] shadow-sm hover:shadow-md px-5 py-2.5",
    secondary:
      "border border-brand-secondary text-brand-secondary hover:bg-[#e3f2fa] bg-white shadow-sm hover:shadow-md px-5 py-2.5",
    ghost: "text-brand-primary hover:bg-zinc-100 px-3 py-2"
  };

  const sizeClasses: Record<Size, string> = {
    sm: "text-xs h-9",
    md: "text-sm h-10",
    lg: "text-sm h-11"
  };

  return (
    <button
      className={cn(base, variantClasses[variant], sizeClasses[size], className)}
      {...props}
    />
  );
}


