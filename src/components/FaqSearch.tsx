"use client";

import { useMemo, useState } from "react";
import { FAQAccordion } from "@/components/FAQAccordion";
import { faqCategories, faqItems, type FaqItem } from "@/content/faq";

export function FaqSearch() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return faqItems.filter((item: FaqItem) => {
      const matchesCategory = category === "all" || item.category === category;
      const matchesQuery =
        !normalized ||
        item.question.toLowerCase().includes(normalized) ||
        item.answer.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div>
      <div className="surface-card p-4 sm:p-5">
        <label htmlFor="faq-search" className="block text-sm font-medium text-mist-200">
          Search FAQ
        </label>
        <input
          id="faq-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search questions or answers…"
          className="mt-2 w-full rounded-xl border border-violet-400/20 bg-ink-900 px-4 py-3 text-sm text-white placeholder:text-mist-400 focus-ring"
        />

        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="FAQ categories">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition focus-ring ${
              category === "all"
                ? "bg-violet-600 text-white"
                : "border border-violet-400/20 bg-ink-800 text-mist-200 hover:border-violet-400/40"
            }`}
          >
            All
          </button>
          {faqCategories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategory(item.id)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition focus-ring ${
                category === item.id
                  ? "bg-violet-600 text-white"
                  : "border border-violet-400/20 bg-ink-800 text-mist-200 hover:border-violet-400/40"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        {filtered.length > 0 ? (
          <FAQAccordion items={filtered} />
        ) : (
          <p className="surface-card px-5 py-8 text-center text-sm text-mist-300">
            No FAQ entries match your search. Try a different keyword or category.
          </p>
        )}
      </div>
    </div>
  );
}
