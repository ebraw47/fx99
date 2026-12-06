"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/content/faq";

type FAQAccordionProps = {
  items: FaqItem[];
};

export function FAQAccordion({ items }: FAQAccordionProps) {
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div key={item.id} className="surface-card overflow-hidden">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-ring"
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span className="font-medium text-white">{item.question}</span>
                <span
                  aria-hidden
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-violet-400/20 bg-ink-700 text-violet-300 transition ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="border-t border-violet-500/10 px-5 pb-5 pt-3"
            >
              <p className="body-muted text-sm sm:text-base">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
