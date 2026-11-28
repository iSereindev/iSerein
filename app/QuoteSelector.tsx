"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { saveQuote } from "@/lib/saved-quotes";

export default function QuoteSelector({
  articleId,
  articleTitle,
  children,
}: {
  articleId: number;
  articleTitle: string;
  children: ReactNode;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [selectedText, setSelectedText] = useState("");
  const [message, setMessage] = useState("");

  function checkSelection() {
    const selection = window.getSelection();
    const text = selection?.toString().trim() || "";

    if (
      !selection ||
      selection.isCollapsed ||
      !text ||
      text.length > 1000 ||
      !container.current?.contains(selection.anchorNode) ||
      !container.current?.contains(selection.focusNode)
    ) {
      setSelectedText("");
      return;
    }

    setSelectedText(text);
    setMessage("");
  }

  function handleSave() {
    if (!selectedText) return;

    const saved = saveQuote(articleId, articleTitle, selectedText);
    setMessage(saved ? "Quote saved" : "Already saved or unable to save");
    setSelectedText("");
    window.getSelection()?.removeAllRanges();
  }

  return (
    <div ref={container} onMouseUp={checkSelection} onTouchEnd={checkSelection}>
      {children}

      {selectedText && (
        <div className="my-5 flex justify-center">
          <button
            type="button"
            onClick={handleSave}
            className="rounded-full bg-[#33241D] px-6 py-3 text-sm font-medium text-[#FFF9F0] shadow-md"
          >
            ♡ Save quote
          </button>
        </div>
      )}

      {message && (
        <p role="status" className="my-4 text-center text-sm text-[#75665C]">
          {message}
        </p>
      )}
    </div>
  );
}
