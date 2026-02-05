import { cn } from "@/lib/cn";
import type { HTMLAttributes, PropsWithChildren, ReactNode } from "react";

type SectionProps = PropsWithChildren<
  HTMLAttributes<HTMLElement> & {
    title?: string;
    eyebrow?: string;
    description?: ReactNode;
    id?: string;
    align?: "left" | "center";
  }
>;

export function Section({
  className,
  title,
  eyebrow,
  description,
  children,
  id,
  align = "left",
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-14 sm:py-16 lg:py-20", className)}
      {...props}
    >
      <div className="container-content">
        {(eyebrow || title || description) && (
          <header
            className={cn(
              "mb-8 max-w-2xl space-y-3",
              align === "center" && "mx-auto text-center"
            )}
          >
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-secondary">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-2xl sm:text-3xl leading-tight text-slate-900">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-sm sm:text-base leading-relaxed text-slate-700">
                {description}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

