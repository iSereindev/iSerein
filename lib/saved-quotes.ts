export const QUOTES_KEY = "iserein-saved-quotes";
export const QUOTES_EVENT = "iserein-saved-quotes-changed";

export type SavedQuote = {
  id: string;
  articleId: number;
  articleTitle: string;
  text: string;
  savedAt: string;
};

export function getSavedQuotes(): SavedQuote[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(QUOTES_KEY);
    if (!stored) return [];

    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is SavedQuote =>
        item !== null &&
        typeof item === "object" &&
        typeof item.id === "string" &&
        typeof item.articleId === "number" &&
        typeof item.articleTitle === "string" &&
        typeof item.text === "string" &&
        typeof item.savedAt === "string"
    );
  } catch {
    return [];
  }
}

export function saveQuote(
  articleId: number,
  articleTitle: string,
  text: string
): boolean {
  const cleaned = text.trim().replace(/\s+/g, " ");
  if (!cleaned || cleaned.length > 1000) return false;

  const quotes = getSavedQuotes();

  if (quotes.some(
    (quote) => quote.articleId === articleId && quote.text === cleaned
  )) return false;

  const quote: SavedQuote = {
    id: crypto.randomUUID(),
    articleId,
    articleTitle,
    text: cleaned,
    savedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(QUOTES_KEY, JSON.stringify([quote, ...quotes]));
    window.dispatchEvent(new Event(QUOTES_EVENT));
    return true;
  } catch {
    return false;
  }
}

export function removeQuote(id: string): void {
  const quotes = getSavedQuotes().filter((quote) => quote.id !== id);
  localStorage.setItem(QUOTES_KEY, JSON.stringify(quotes));
  window.dispatchEvent(new Event(QUOTES_EVENT));
}
