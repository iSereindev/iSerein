"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  getSavedQuotes,
  removeQuote,
  QUOTES_EVENT,
  QUOTES_KEY,
  type SavedQuote,
} from "@/lib/saved-quotes";

export default function SavedQuotes() {
  const [quotes, setQuotes] = useState<SavedQuote[]>([]);

  useEffect(() => {
    const refresh = () => setQuotes(getSavedQuotes());

    refresh();

    const handleStorage = (event: StorageEvent) => {
      if (event.key === QUOTES_KEY || event.key === null) refresh();
    };

    window.addEventListener(QUOTES_EVENT, refresh);
    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener(QUOTES_EVENT, refresh);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  function handleRemove(id: string) {
    try {
      removeQuote(id);
    } catch {
      // Leave the existing collection untouched if storage fails.
    }
  }

  if (quotes.length === 0) {
    return (
      <div className="rounded-[1.75rem] border border-[#33241D]/10 bg-[#FFFDF9] px-8 py-16 text-center">
        <h3 className="font-serif text-3xl">No quotes saved yet.</h3>
        <p className="mx-auto mt-5 max-w-md leading-8 text-[#75665C]">
          Highlight a meaningful sentence while reading, then tap Save quote.
        </p>
        <Link
          href="/topics"
          className="iserein-primary mt-8 inline-flex rounded-full px-7 py-3.5 text-sm text-[#FFF9F0]"
        >
          Discover a reading →
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {quotes.map((quote) => (
        <article
          key={quote.id}
          className="rounded-2xl border border-[#33241D]/10 bg-[#FFFDF9] p-7 md:p-9"
        >
          <p className="font-serif text-xl leading-9 text-[#33241D] md:text-2xl">
            “{quote.text}”
          </p>

          <p className="mt-5 text-sm text-[#75665C]">
            From {quote.articleTitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Link
              href={`/reading/${quote.articleId}`}
              className="text-sm font-medium text-[#805334] underline underline-offset-4"
            >
              Open reading
            </Link>

            <button
              type="button"
              onClick={() => handleRemove(quote.id)}
              className="text-sm text-[#75665C] underline underline-offset-4 hover:text-[#33241D]"
            >
              Remove quote
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
