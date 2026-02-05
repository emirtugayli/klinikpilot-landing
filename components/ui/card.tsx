import { cn } from "@/lib/cn";
import type { HTMLAttributes, PropsWithChildren } from "react";

type CardProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-slate-200 bg-white/80 shadow-subtle transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/80 focus-within:-translate-y-1 focus-within:shadow-lg focus-within:shadow-slate-200/80",
        className
      )}
      {...props}
    />
  );
}

