 "use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

type Item = {
  question: string;
  answer: string;
};

type AccordionProps = {
  items: Item[];
};

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span className="font-medium text-slate-900">
                {item.question}
              </span>
              <span
                className={cn(
                  "inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-300 text-xs text-slate-600 transition-transform",
                  isOpen && "rotate-90"
                )}
                aria-hidden="true"
              >
                {isOpen ? "-" : "+"}
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-sm text-slate-700">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

